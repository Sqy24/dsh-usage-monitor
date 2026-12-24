/**
 * Pure usage analytics for DSH session logs.
 *
 * This module deliberately knows nothing about Cordis, HTTP, or the DOM: every
 * input is a plain session snapshot and every output is plain JSON. That keeps
 * the metric definitions testable and lets the Host scan logs without ever
 * storing derived data on disk.
 */

export const RANGE_IDS = Object.freeze(['24h', '7d', '30d', 'all'])
export const HOUR_MS = 60 * 60 * 1000
export const DAY_MS = 24 * HOUR_MS
/** Below this generation span the stream timestamps are too coarse for a useful tok/s value. */
export const TPS_MIN_GEN_MS = 50

export function emptyTokens() {
  return { input: 0, output: 0, reasoning: 0, cacheRead: 0, cacheWrite: 0, total: 0 }
}

function finiteCount(value) {
  const number = Number(value)
  return Number.isFinite(number) && number > 0 ? number : 0
}

function addUsage(target, usage) {
  if (!usage || typeof usage !== 'object') return
  const input = finiteCount(usage.inputTokens)
  const output = finiteCount(usage.outputTokens)
  const cacheRead = finiteCount(usage.cacheReadTokens)
  const cacheWrite = finiteCount(usage.cacheWriteTokens)
  target.input += input
  target.output += output
  target.reasoning += finiteCount(usage.reasoningTokens)
  target.cacheRead += cacheRead
  target.cacheWrite += cacheWrite
  target.total += input + output + cacheRead + cacheWrite
}

export function addTokenTotals(target, source) {
  target.input += source.input
  target.output += source.output
  target.reasoning += source.reasoning
  target.cacheRead += source.cacheRead
  target.cacheWrite += source.cacheWrite
  target.total += source.total
  return target
}

export function modelKey(provider, model) {
  return `${provider || ''}::${model || ''}`
}

function median(sorted, quantile) {
  if (sorted.length === 0) return null
  if (sorted.length === 1) return sorted[0]
  const position = (sorted.length - 1) * quantile
  const lower = Math.floor(position)
  const upper = Math.ceil(position)
  return sorted[lower] + (sorted[upper] - sorted[lower]) * (position - lower)
}

function average(numbers) {
  if (numbers.length === 0) return null
  let total = 0
  for (const number of numbers) total += number
  return total / numbers.length
}

function round(value, digits = 3) {
  if (value === null || value === undefined || !Number.isFinite(value)) return null
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

/**
 * DSH records streamed token chunks as batches: time0 is the first chunk time
 * and each dt entry is the delay before the next chunk (so dt.length is
 * texts.length - 1). `chunk` records are the fallback for logs whose adapter
 * streamed through individual chunks instead.
 */
export function readStreamTiming(stream) {
  if (!Array.isArray(stream)) return null
  let first = Infinity
  let last = -Infinity
  for (const record of stream) {
    if (!record || typeof record !== 'object') continue
    if (record.type === 'text-chunks' || record.type === 'reasoning-chunks' || record.type === 'tool-call-chunks') {
      if (!Number.isFinite(record.time0)) continue
      let end = record.time0
      if (Array.isArray(record.dt)) {
        for (const delay of record.dt) {
          if (Number.isFinite(delay) && delay > 0) end += delay
        }
      }
      first = Math.min(first, record.time0)
      last = Math.max(last, end)
      continue
    }
    if (record.type === 'chunk' && Number.isFinite(record.time)) {
      const chunkType = record.chunk && typeof record.chunk === 'object' ? record.chunk.type : undefined
      if (typeof chunkType === 'string' && (chunkType.endsWith('-delta') || chunkType === 'block-end')) {
        first = Math.min(first, record.time)
        last = Math.max(last, record.time)
      }
    }
  }
  if (!Number.isFinite(first) || !Number.isFinite(last)) return null
  return { firstTokenTime: first, lastTokenTime: last }
}

/**
 * Turn one `sessionQuery.readSession()` snapshot into a session summary plus
 * its individual model calls. Inherited fork prefixes are excluded so a forked
 * session never gets billed twice.
 */
export function parseSession(snapshot, extras = {}) {
  const header = (snapshot && (snapshot.session || snapshot.header)) || {}
  const id = String(header.id || extras.id || '')
  const inherited = Number.isFinite(Number(snapshot && snapshot.inheritedEventCount))
    ? Number(snapshot.inheritedEventCount)
    : 0
  const allEvents = Array.isArray(snapshot && snapshot.events) ? snapshot.events : []
  const own = allEvents.filter(event => !(typeof (event && event.seq) === 'number' && event.seq < inherited))
  const cwd = typeof header.cwd === 'string' && header.cwd ? header.cwd : null

  let title = null
  // Titles are stored as events. A fork can inherit the source title, so use
  // the latest title over the whole log rather than only its own suffix.
  for (const event of allEvents) {
    if (event && event.type === 'session/title' && typeof event.data?.title === 'string' && event.data.title.trim()) {
      title = event.data.title.trim()
    }
  }

  let firstActivityAt = null
  let lastActivityAt = null
  let contextWindow = null
  let contextModel = null
  let contextProvider = null
  let headerModel = null
  let headerProvider = null
  let callIndex = 0
  const calls = []
  const turns = new Set()
  const stepStarts = new Map()
  const stepTools = new Map()

  for (const event of own) {
    if (!event || typeof event !== 'object') continue
    const type = event.type
    const data = event.data && typeof event.data === 'object' ? event.data : {}
    const time = Number(event.time)
    if (Number.isFinite(time)) {
      if (firstActivityAt === null || time < firstActivityAt) firstActivityAt = time
      if (lastActivityAt === null || time > lastActivityAt) lastActivityAt = time
    }
    if (Number.isFinite(Number(data.turn))) turns.add(Number(data.turn))

    if (type === 'request/header') {
      const config = data.header && data.header.config
      if (config && typeof config === 'object') {
        headerModel = typeof config.model === 'string' ? config.model : headerModel
        headerProvider = typeof config.provider === 'string' ? config.provider : headerProvider
      }
      continue
    }
    if (type === 'request/context') {
      if (typeof data.provider === 'string') contextProvider = data.provider
      if (typeof data.model === 'string') contextModel = data.model
      if (Number.isFinite(Number(data.contextWindow)) && Number(data.contextWindow) > 0) contextWindow = Number(data.contextWindow)
      continue
    }
    if (type === 'step/start') {
      const key = `${data.turn}:${data.step}`
      stepStarts.set(key, Number.isFinite(time) ? time : null)
      continue
    }
    if (type === 'tool/call') {
      const key = `${data.turn}:${data.step}`
      const entry = stepTools.get(key) || { count: 0, errors: 0, names: new Set() }
      entry.count += 1
      const name = typeof data.name === 'string' ? data.name : typeof data.toolName === 'string' ? data.toolName : ''
      if (name) entry.names.add(name)
      stepTools.set(key, entry)
      continue
    }
    if (type === 'tool/result') {
      const key = `${data.turn}:${data.step}`
      const entry = stepTools.get(key) || { count: 0, errors: 0, names: new Set() }
      if (data.error || data.isError || data.message?.isError) entry.errors += 1
      stepTools.set(key, entry)
      continue
    }
    if (type !== 'assistant/message') continue

    const source = data.message && data.message.source
    const provider = typeof source?.provider === 'string' && source.provider
      ? source.provider
      : (contextProvider || headerProvider || '')
    const model = typeof source?.model === 'string' && source.model
      ? source.model
      : (contextModel || headerModel || '')
    const usage = data.usage && typeof data.usage === 'object' ? data.usage : null
    const tokens = emptyTokens()
    if (usage) {
      const input = finiteCount(usage.inputTokens)
      const output = finiteCount(usage.outputTokens)
      const cacheRead = finiteCount(usage.cacheReadTokens)
      const cacheWrite = finiteCount(usage.cacheWriteTokens)
      tokens.input = input
      tokens.output = output
      tokens.reasoning = finiteCount(usage.reasoningTokens)
      tokens.cacheRead = cacheRead
      tokens.cacheWrite = cacheWrite
      tokens.total = input + output + cacheRead + cacheWrite
    }

    const key = `${data.turn}:${data.step}`
    const stepStart = stepStarts.get(key)
    const timing = readStreamTiming(data.stream)
    const latencyMs = Number.isFinite(stepStart) && Number.isFinite(time) && time >= stepStart ? time - stepStart : null
    const ttftMs = timing && Number.isFinite(stepStart) && timing.firstTokenTime >= stepStart
      ? timing.firstTokenTime - stepStart
      : null
    const genMs = timing ? Math.max(0, timing.lastTokenTime - timing.firstTokenTime) : null
    const tps = genMs !== null && genMs >= TPS_MIN_GEN_MS && tokens.output > 0
      ? round(tokens.output / (genMs / 1000), 3)
      : null
    const toolInfo = stepTools.get(key)
    const promptTokens = tokens.input + tokens.cacheRead + tokens.cacheWrite
    const ctxWindow = Number.isFinite(contextWindow) ? contextWindow : null

    calls.push({
      id: `${id}:${Number.isFinite(Number(event.seq)) ? event.seq : `n${callIndex}`}`,
      sessionId: id,
      sessionTitle: title,
      cwd,
      time: Number.isFinite(time) ? time : null,
      turn: Number.isFinite(Number(data.turn)) ? Number(data.turn) : null,
      step: Number.isFinite(Number(data.step)) ? Number(data.step) : null,
      provider,
      model,
      modelKey: modelKey(provider, model),
      tokens,
      contextTokens: usage ? promptTokens : null,
      contextWindow: usage ? ctxWindow : null,
      latencyMs,
      ttftMs,
      genMs,
      tps,
      toolCalls: toolInfo ? toolInfo.count : 0,
      toolErrors: toolInfo ? toolInfo.errors : 0,
      tools: toolInfo ? [...toolInfo.names].slice(0, 12) : [],
      interrupted: Boolean(data.interrupted),
      usageMissing: !usage,
      hasStream: Boolean(timing),
    })
    callIndex += 1
  }

  for (const call of calls) {
    call.sessionTitle = title
    const toolInfo = call.turn !== null && call.step !== null ? stepTools.get(`${call.turn}:${call.step}`) : undefined
    if (toolInfo) {
      call.toolCalls = toolInfo.count
      call.toolErrors = toolInfo.errors
      call.tools = [...toolInfo.names].slice(0, 12)
    }
  }
  const latestCall = calls.length ? calls[calls.length - 1] : null
  const latestContext = latestCall
    ? {
        used: latestCall.contextTokens || 0,
        window: latestCall.contextWindow || null,
        ratio: latestCall.contextWindow && latestCall.contextTokens !== null
          ? latestCall.contextTokens / latestCall.contextWindow
          : null,
        model: latestCall.model || null,
      }
    : null

  return {
    id,
    title,
    cwd,
    createdAt: Number.isFinite(Number(header.createdAt)) ? Number(header.createdAt) : firstActivityAt,
    firstActivityAt,
    lastActivityAt,
    isSeeded: Boolean(header.isSeeded),
    origin: typeof header.origin === 'string' ? header.origin : null,
    parentSession: typeof header.parentSession === 'string' ? header.parentSession : null,
    agentPreset: typeof header.agentPreset === 'string' ? header.agentPreset : null,
    live: Boolean(extras.live),
    persisted: Boolean(extras.persisted),
    revision: extras.revision,
    turns: turns.size,
    models: [...new Set(calls.map(call => call.model).filter(Boolean))],
    calls,
    latestContext,
  }
}

/** Aggregate individual calls into the headline metrics shown in the panel. */
export function summarizeCalls(calls) {
  const tokens = emptyTokens()
  const sessionIds = new Set()
  const turnIds = new Set()
  let toolCalls = 0
  let toolErrors = 0
  let missingUsage = 0
  let interrupted = 0
  const ttfts = []
  const latencies = []
  const tpsValues = []
  let weightedOutput = 0
  let weightedGenMs = 0

  for (const call of calls) {
    addTokenTotals(tokens, call.tokens)
    sessionIds.add(call.sessionId)
    if (call.turn !== null && call.turn !== undefined) turnIds.add(`${call.sessionId}:${call.turn}`)
    toolCalls += call.toolCalls || 0
    toolErrors += call.toolErrors || 0
    if (call.usageMissing) missingUsage += 1
    if (call.interrupted) interrupted += 1
    if (Number.isFinite(call.ttftMs)) ttfts.push(call.ttftMs)
    if (Number.isFinite(call.latencyMs)) latencies.push(call.latencyMs)
    if (Number.isFinite(call.tps)) {
      tpsValues.push(call.tps)
      weightedOutput += call.tokens.output
      weightedGenMs += call.genMs
    }
  }

  ttfts.sort((a, b) => a - b)
  latencies.sort((a, b) => a - b)
  tpsValues.sort((a, b) => a - b)
  const promptTokens = tokens.input + tokens.cacheRead + tokens.cacheWrite
  return {
    requests: calls.length,
    sessions: sessionIds.size,
    turns: turnIds.size,
    toolCalls,
    toolErrors,
    missingUsage,
    interrupted,
    timedCalls: tpsValues.length,
    ttftSamples: ttfts.length,
    tokens,
    cacheHitRate: promptTokens > 0 ? round(tokens.cacheRead / promptTokens, 5) : null,
    avgTps: weightedGenMs > 0 ? round(weightedOutput / (weightedGenMs / 1000), 3) : null,
    tpsP50: round(median(tpsValues, 0.5), 3),
    avgTtftMs: round(average(ttfts), 2),
    ttftP50Ms: round(median(ttfts, 0.5), 2),
    ttftP95Ms: round(median(ttfts, 0.95), 2),
    avgLatencyMs: round(average(latencies), 2),
    latencyP50Ms: round(median(latencies, 0.5), 2),
    latencyP95Ms: round(median(latencies, 0.95), 2),
  }
}

function summarizeModels(calls) {
  const groups = new Map()
  for (const call of calls) {
    if (!groups.has(call.modelKey)) groups.set(call.modelKey, { key: call.modelKey, provider: call.provider, model: call.model, calls: [] })
    groups.get(call.modelKey).calls.push(call)
  }
  return [...groups.values()]
    .map(group => ({ key: group.key, provider: group.provider, model: group.model, ...summarizeCalls(group.calls) }))
    .sort((a, b) => b.tokens.total - a.tokens.total || a.key.localeCompare(b.key))
}

function summarizeWorkspaces(calls) {
  const groups = new Map()
  for (const call of calls) {
    const key = call.cwd || ''
    if (!groups.has(key)) groups.set(key, { key, calls: [] })
    groups.get(key).calls.push(call)
  }
  return [...groups.values()]
    .map(group => {
      const summary = summarizeCalls(group.calls)
      let lastActivityAt = null
      for (const call of group.calls) {
        if (call.time !== null && (lastActivityAt === null || call.time > lastActivityAt)) lastActivityAt = call.time
      }
      return {
        key: group.key,
        cwd: group.key || null,
        requests: summary.requests,
        sessions: summary.sessions,
        tokens: summary.tokens,
        toolCalls: summary.toolCalls,
        lastActivityAt,
      }
    })
    .sort((a, b) => b.tokens.total - a.tokens.total || a.key.localeCompare(b.key))
}

function summarizeSessions(entries, calls) {
  const byId = new Map()
  for (const call of calls) {
    if (!byId.has(call.sessionId)) byId.set(call.sessionId, [])
    byId.get(call.sessionId).push(call)
  }
  const entryById = new Map(entries.map(entry => [entry.id, entry]))
  return [...byId.entries()].map(([sessionId, sessionCalls]) => {
    const entry = entryById.get(sessionId)
    const summary = summarizeCalls(sessionCalls)
    const models = []
    const seenModel = new Set()
    for (const call of sessionCalls) {
      if (!seenModel.has(call.modelKey)) {
        seenModel.add(call.modelKey)
        models.push({ key: call.modelKey, provider: call.provider, model: call.model })
      }
    }
    let lastActivityAt = null
    let lastModel = ''
    for (const call of sessionCalls) {
      if (call.time !== null && (lastActivityAt === null || call.time >= lastActivityAt)) {
        lastActivityAt = call.time
        lastModel = call.model
      }
    }
    return {
      id: sessionId,
      title: entry?.title || null,
      cwd: entry?.cwd || null,
      live: Boolean(entry?.live),
      persisted: Boolean(entry?.persisted),
      origin: entry?.origin || null,
      parentSession: entry?.parentSession || null,
      agentPreset: entry?.agentPreset || null,
      createdAt: entry?.createdAt ?? null,
      lastActivityAt,
      lastModel,
      models,
      context: entry?.latestContext || null,
      ...summary,
    }
  }).sort((a, b) => (b.lastActivityAt || 0) - (a.lastActivityAt || 0) || b.tokens.total - a.tokens.total)
}

function startOfLocalDay(value) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
}

function addLocalDays(value, days) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days).getTime()
}

function startOfLocalMonth(value) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth(), 1).getTime()
}

function addLocalMonths(value, months) {
  const date = new Date(value)
  return new Date(date.getFullYear(), date.getMonth() + months, 1).getTime()
}

export function computeRangeWindows(now = Date.now()) {
  const today = startOfLocalDay(now)
  return {
    '24h': {
      id: '24h',
      start: now - 24 * HOUR_MS,
      endExclusive: now + 1,
      previousStart: now - 48 * HOUR_MS,
      previousEndExclusive: now - 24 * HOUR_MS,
    },
    '7d': {
      id: '7d',
      start: addLocalDays(today, -6),
      endExclusive: now + 1,
      previousStart: addLocalDays(today, -13),
      previousEndExclusive: addLocalDays(today, -6),
    },
    '30d': {
      id: '30d',
      start: addLocalDays(today, -29),
      endExclusive: now + 1,
      previousStart: addLocalDays(today, -59),
      previousEndExclusive: addLocalDays(today, -29),
    },
    all: {
      id: 'all',
      start: null,
      endExclusive: now + 1,
      previousStart: null,
      previousEndExclusive: null,
    },
  }
}

function lowerBound(values, target) {
  let low = 0
  let high = values.length
  while (low < high) {
    const middle = (low + high) >>> 1
    if (values[middle] <= target) low = middle + 1
    else high = middle
  }
  return low - 1
}

function makeBuckets(rangeId, start, endExclusive, now) {
  const buckets = []
  if (rangeId === '24h') {
    for (let index = 0; index < 24; index += 1) {
      buckets.push({ start: start + index * HOUR_MS, end: start + (index + 1) * HOUR_MS })
    }
    buckets[buckets.length - 1].end = endExclusive
    return { unit: 'hour', buckets }
  }

  if (rangeId === '7d' || rangeId === '30d') {
    let cursor = start
    let guard = 0
    while (cursor < endExclusive && guard < 40) {
      const next = addLocalDays(cursor, 1)
      buckets.push({ start: cursor, end: Math.min(next, endExclusive) })
      cursor = next
      guard += 1
    }
    return { unit: 'day', buckets }
  }

  const earliestDay = startOfLocalDay(start)
  const spanDays = Math.max(1, Math.floor((startOfLocalDay(now) - earliestDay) / DAY_MS) + 1)
  if (spanDays <= 45) {
    let cursor = earliestDay
    let guard = 0
    while (cursor < endExclusive && guard < 60) {
      const next = addLocalDays(cursor, 1)
      buckets.push({ start: cursor, end: Math.min(next, endExclusive) })
      cursor = next
      guard += 1
    }
    return { unit: 'day', buckets }
  }
  if (spanDays <= 365) {
    let cursor = earliestDay
    let guard = 0
    while (cursor < endExclusive && guard < 70) {
      const next = addLocalDays(cursor, 7)
      buckets.push({ start: cursor, end: Math.min(next, endExclusive) })
      cursor = next
      guard += 1
    }
    return { unit: 'week', buckets }
  }
  let cursor = startOfLocalMonth(earliestDay)
  let guard = 0
  while (cursor < endExclusive && guard < 600) {
    const next = addLocalMonths(cursor, 1)
    buckets.push({ start: cursor, end: Math.min(next, endExclusive) })
    cursor = next
    guard += 1
  }
  return { unit: 'month', buckets }
}

function bucketize(calls, buckets) {
  const starts = buckets.map(bucket => bucket.start)
  const points = buckets.map(bucket => ({
    start: bucket.start,
    end: bucket.end,
    requests: 0,
    tokens: emptyTokens(),
  }))
  for (const call of calls) {
    if (call.time === null) continue
    const index = lowerBound(starts, call.time)
    if (index < 0) continue
    if (call.time >= buckets[index].end) continue
    const point = points[index]
    point.requests += 1
    addTokenTotals(point.tokens, call.tokens)
  }
  return points
}

function buildRange(entries, allCalls, windows, rangeId, now) {
  const window = windows[rangeId]
  const actualStart = window.start !== null
    ? window.start
    : (allCalls.length ? Math.min(...allCalls.map(call => call.time).filter(Number.isFinite)) : startOfLocalDay(now))
  const calls = allCalls.filter(call => call.time !== null && call.time >= actualStart && call.time < window.endExclusive)
  const previousCalls = window.previousStart !== null && window.previousEndExclusive !== null
    ? allCalls.filter(call => call.time !== null && call.time >= window.previousStart && call.time < window.previousEndExclusive)
    : null
  const { unit, buckets } = makeBuckets(rangeId, actualStart, window.endExclusive, now)
  return {
    id: rangeId,
    since: actualStart,
    until: now,
    seriesUnit: unit,
    series: bucketize(calls, buckets),
    summary: summarizeCalls(calls),
    previous: previousCalls ? summarizeCalls(previousCalls) : null,
    models: summarizeModels(calls),
    workspaces: summarizeWorkspaces(calls),
    sessions: summarizeSessions(entries, calls),
  }
}

/** Build every range summary the panel can display from one scan. */
export function buildSnapshotFromEntries(entries, now = Date.now(), extras = {}) {
  const allCalls = []
  for (const entry of entries) allCalls.push(...entry.calls)
  const windows = computeRangeWindows(now)
  const ranges = {}
  for (const rangeId of RANGE_IDS) ranges[rangeId] = buildRange(entries, allCalls, windows, rangeId, now)
  return {
    generatedAt: now,
    refreshSeconds: extras.refreshSeconds ?? 15,
    scan: extras.scan ?? {
      sessions: entries.length,
      readable: entries.length,
      live: entries.filter(entry => entry.live).length,
      readNow: extras.readNow ?? entries.length,
      reused: extras.reused ?? 0,
      durationMs: extras.durationMs ?? 0,
    },
    failures: extras.failures ?? [],
    ranges,
  }
}

export const CALL_SORTS = Object.freeze(['time', 'tokens', 'tps', 'ttft', 'latency'])
export const CALL_ORDERS = Object.freeze(['asc', 'desc'])

/**
 * Filter, sort, and page calls using the same windows as the snapshot. The
 * caller validates the query; unknown range ids simply return an empty result.
 */
export function queryCalls(entries, now, options = {}) {
  const rangeId = RANGE_IDS.includes(options.range) ? options.range : '7d'
  const windows = computeRangeWindows(now)
  const window = windows[rangeId]
  const allCalls = []
  for (const entry of entries) allCalls.push(...entry.calls)
  const actualStart = window.start !== null
    ? window.start
    : (allCalls.length ? Math.min(...allCalls.map(call => call.time).filter(Number.isFinite)) : startOfLocalDay(now))
  let calls = allCalls.filter(call => call.time !== null && call.time >= actualStart && call.time < window.endExclusive)
  if (options.sessionId) calls = calls.filter(call => call.sessionId === options.sessionId)
  if (options.modelKey) calls = calls.filter(call => call.modelKey === options.modelKey)

  const sort = CALL_SORTS.includes(options.sort) ? options.sort : 'time'
  const order = CALL_ORDERS.includes(options.order) ? options.order : 'desc'
  const direction = order === 'asc' ? 1 : -1
  const valueOf = call => {
    switch (sort) {
      case 'tokens': return call.tokens.total
      case 'tps': return Number.isFinite(call.tps) ? call.tps : null
      case 'ttft': return Number.isFinite(call.ttftMs) ? call.ttftMs : null
      case 'latency': return Number.isFinite(call.latencyMs) ? call.latencyMs : null
      default: return call.time
    }
  }
  const sorted = calls.slice().sort((a, b) => {
    const first = valueOf(a)
    const second = valueOf(b)
    if (first === null && second === null) return (b.time || 0) - (a.time || 0)
    if (first === null) return 1
    if (second === null) return -1
    if (first !== second) return (first < second ? -1 : 1) * direction
    return (b.time || 0) - (a.time || 0)
  })

  const total = sorted.length
  const rawLimit = Number(options.limit)
  const limit = Number.isInteger(rawLimit) ? Math.min(200, Math.max(1, rawLimit)) : 50
  const rawOffset = Number(options.offset)
  const offset = Number.isInteger(rawOffset) && rawOffset >= 0 ? Math.min(rawOffset, total) : 0
  return {
    range: rangeId,
    sort,
    order,
    total,
    offset,
    limit,
    items: sorted.slice(offset, offset + limit),
  }
}
