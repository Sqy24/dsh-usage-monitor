/**
 * Incremental log scan, in-memory cache, and the read-only HTTP resource that
 * feeds the bundled Client panel. Nothing is persisted outside DSH's own logs.
 */

import {
  CALL_ORDERS,
  CALL_SORTS,
  RANGE_IDS,
  buildSnapshotFromEntries,
  parseSession,
  queryCalls,
} from './usage-core.js'

export const DEFAULT_API_PATH = '/dsh-usage-monitor/api'

function normalizeRefreshSeconds(value, fallback = 15) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(300, Math.max(5, Math.round(number)))
}

function messageOf(error) {
  const message = error instanceof Error ? error.message : String(error)
  return message.length > 240 ? `${message.slice(0, 237)}...` : message
}

function cloneWithRuntime(entry, record) {
  return { ...entry, live: Boolean(record.live), persisted: Boolean(record.persisted) }
}

/**
 * @param {object} options
 * @param {{ listSessions: () => Promise<any[]>, readSession: (id: string) => Promise<any> }} options.sessionQuery
 * @param {{ list?: () => Promise<any[]> } | null} [options.sessionPersistence]
 */
export function createUsageMonitor(options) {
  const { sessionQuery, sessionPersistence = null, now = () => Date.now(), concurrency = 4 } = options
  if (!sessionQuery || typeof sessionQuery.listSessions !== 'function' || typeof sessionQuery.readSession !== 'function') {
    throw new Error('The DSH Session query service is unavailable')
  }
  const refreshSeconds = normalizeRefreshSeconds(options.refreshSeconds)
  const callReuseMs = Math.max(15_000, refreshSeconds * 1000)
  let cache = new Map()
  let inflight = null
  let lastResult = null
  let lastCompletedAt = 0

  async function runScan() {
    const started = Date.now()
    const records = await sessionQuery.listSessions()
    if (!Array.isArray(records)) throw new Error('The Session query service returned an invalid list')
    let revisions = null
    if (sessionPersistence && typeof sessionPersistence.list === 'function') {
      try {
        const snapshots = await sessionPersistence.list()
        if (Array.isArray(snapshots)) revisions = new Map(snapshots.map(item => [String(item.header.id), item.revision]))
      } catch {
        // Persistence revisions are an optimization. Without them this scan
        // still works by reading every session in full.
        revisions = null
      }
    }

    const entries = new Array(records.length)
    const failures = []
    let cursor = 0
    let readNow = 0
    let reused = 0
    let readable = 0
    const nextCache = new Map()

    async function readOne(record, index) {
      const id = String(record.header.id)
      const revision = revisions ? revisions.get(id) : undefined
      const cached = cache.get(id)
      try {
        if (cached && cached.revision !== undefined && revision !== undefined && cached.revision === revision && !record.live) {
          reused += 1
          const entry = cloneWithRuntime(cached, record)
          entries[index] = entry
          nextCache.set(id, cached)
          readable += 1
          return
        }
        readNow += 1
        const snapshot = await sessionQuery.readSession(id)
        const parsed = parseSession(snapshot, {
          live: record.live,
          persisted: record.persisted,
          revision: revision === undefined ? undefined : String(revision),
        })
        if (!parsed.id) parsed.id = id
        entries[index] = parsed
        nextCache.set(id, parsed)
        readable += 1
      } catch (error) {
        failures.push({ sessionId: id, message: messageOf(error) })
      }
    }

    async function worker() {
      while (true) {
        const index = cursor
        cursor += 1
        if (index >= records.length) return
        await readOne(records[index], index)
      }
    }

    await Promise.all(Array.from({ length: Math.min(Math.max(1, concurrency), records.length || 1) }, () => worker()))
    cache = nextCache
    const present = entries.filter(Boolean)
    const scan = {
      sessions: records.length,
      readable,
      live: present.filter(entry => entry.live).length,
      readNow,
      reused,
      durationMs: Math.max(0, Date.now() - started),
    }
    const result = { entries: present, failures, scan }
    lastResult = result
    lastCompletedAt = Date.now()
    return result
  }

  async function ensureScan() {
    if (!inflight) {
      inflight = runScan().finally(() => {
        inflight = null
      })
    }
    return inflight
  }

  async function getSnapshot() {
    const result = await ensureScan()
    return buildSnapshotFromEntries(result.entries, now(), {
      refreshSeconds,
      failures: result.failures,
      scan: result.scan,
    })
  }

  async function getCalls(query) {
    // The panel fetches /snapshot on its poll timer and /calls on filter/page
    // changes. Reuse the snapshot's just-completed scan for the latter so a
    // user action does not immediately re-read every live session again.
    const result = lastResult && Date.now() - lastCompletedAt < callReuseMs
      ? lastResult
      : await ensureScan()
    return queryCalls(result.entries, now(), query)
  }

  return { getSnapshot, getCalls, refreshSeconds }
}

function jsonResponse(data, method = 'GET', status = 200) {
  return new Response(method === 'HEAD' ? null : JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

function badRequest(message) {
  const error = new Error(message)
  error.code = 'bad-request'
  return error
}

/**
 * Parse the public call-query contract. The handler answers 400 for unknown
 * filters instead of silently changing what the user asked to see.
 */
export function parseCallQuery(searchParams) {
  const range = searchParams.get('range') || '7d'
  if (!RANGE_IDS.includes(range)) throw badRequest('range must be one of 24h, 7d, 30d, all')
  const sort = searchParams.get('sort') || 'time'
  if (!CALL_SORTS.includes(sort)) throw badRequest('sort must be one of time, tokens, tps, ttft, latency')
  const order = searchParams.get('order') || 'desc'
  if (!CALL_ORDERS.includes(order)) throw badRequest('order must be asc or desc')
  const integer = (name, fallback, minimum, maximum) => {
    const raw = searchParams.get(name)
    if (raw === null || raw === '') return fallback
    if (!/^\d+$/.test(raw)) throw badRequest(`${name} must be a non-negative integer`)
    const value = Number(raw)
    if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
      throw badRequest(`${name} must be between ${minimum} and ${maximum}`)
    }
    return value
  }
  return {
    range,
    sort,
    order,
    offset: integer('offset', 0, 0, 10_000_000),
    limit: integer('limit', 50, 1, 200),
    sessionId: (searchParams.get('sessionId') || '').trim(),
    modelKey: (searchParams.get('modelKey') || '').trim(),
  }
}

/**
 * Build the Fetch resource registered on DSH's webServer. The route keeps the
 * webServer default `required` auth policy; it never adds an anonymous route.
 */
export function createUsageResource(monitor, apiPath = DEFAULT_API_PATH) {
  const cleanBase = apiPath.endsWith('/') ? apiPath.slice(0, -1) : apiPath
  return async function usageResource(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(JSON.stringify({ error: { code: 'method-not-allowed', message: 'Only GET and HEAD are supported' } }), {
        status: 405,
        headers: { 'content-type': 'application/json; charset=utf-8', allow: 'GET, HEAD', 'cache-control': 'no-store' },
      })
    }
    const url = new URL(request.url, 'http://localhost')
    const relative = url.pathname.startsWith(cleanBase) ? url.pathname.slice(cleanBase.length) : ''
    try {
      if (relative === '/snapshot' || relative === '/snapshot/') {
        return jsonResponse(await monitor.getSnapshot(), request.method)
      }
      if (relative === '/calls' || relative === '/calls/') {
        const query = parseCallQuery(url.searchParams)
        return jsonResponse(await monitor.getCalls(query), request.method)
      }
      return jsonResponse({ error: { code: 'not-found', message: 'Unknown usage monitor endpoint' } }, request.method, 404)
    } catch (error) {
      const status = error && error.code === 'bad-request' ? 400 : 500
      return jsonResponse({
        error: {
          code: status === 400 ? 'bad-request' : 'scan-failed',
          message: messageOf(error),
        },
      }, request.method, status)
    }
  }
}
