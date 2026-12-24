import test from 'node:test'
import assert from 'node:assert/strict'
import { NOW, makeSessionFixture } from './helpers.mjs'
import {
  HOUR_MS,
  buildSnapshotFromEntries,
  computeRangeWindows,
  emptyTokens,
  parseSession,
  queryCalls,
  readStreamTiming,
  summarizeCalls,
} from '../lib/usage-core.js'

function close(actual, expected, epsilon = 0.01) {
  assert.ok(Math.abs(actual - expected) <= epsilon, `expected ${actual} to be within ${epsilon} of ${expected}`)
}

test('stream timing understands batched chunks and individual chunk records', () => {
  const batches = readStreamTiming([
    { type: 'text-chunks', time0: 1000, dt: [50, 25, 25], texts: ['a', 'b', 'c', 'd'] },
    { type: 'chunk', time: 1200, chunk: { type: 'block-end', index: 0, block: { type: 'text', text: '' } } },
  ])
  assert.deepEqual(batches, { firstTokenTime: 1000, lastTokenTime: 1200 })

  const chunks = readStreamTiming([
    { type: 'chunk', time: 4000, chunk: { type: 'reasoning-delta', index: 0, text: 'a' } },
    { type: 'chunk', time: 4200, chunk: { type: 'usage', usage: {} } },
    { type: 'chunk', time: 4500, chunk: { type: 'text-delta', index: 1, text: 'b' } },
  ])
  assert.deepEqual(chunks, { firstTokenTime: 4000, lastTokenTime: 4500 })
  assert.equal(readStreamTiming([]), null)
  assert.equal(readStreamTiming([{ type: 'chunk', time: 1, chunk: { type: 'usage', usage: {} } }]), null)
})

test('parseSession reads real usage, speed, TTFT, tools, context, and title', () => {
  const parsed = parseSession(makeSessionFixture())
  assert.equal(parsed.id, 'session-test-1')
  assert.equal(parsed.title, 'Final title')
  assert.equal(parsed.cwd, 'D:\\projects\\demo')
  assert.equal(parsed.turns, 1)
  assert.equal(parsed.calls.length, 2)
  assert.equal(parsed.calls[1].sessionTitle, 'Final title')

  const first = parsed.calls[0]
  assert.deepEqual(first.tokens, { input: 100, output: 50, reasoning: 20, cacheRead: 300, cacheWrite: 50, total: 500 })
  assert.equal(first.ttftMs, 200)
  assert.equal(first.latencyMs, 800)
  assert.equal(first.genMs, 400)
  assert.equal(first.tps, 125)
  assert.equal(first.toolCalls, 2)
  assert.equal(first.toolErrors, 1)
  assert.deepEqual(first.tools.sort(), ['pwsh', 'read'])
  assert.equal(first.contextTokens, 450)
  assert.equal(first.contextWindow, 1000)
  assert.equal(first.model, 'model-a')
  assert.equal(first.modelKey, 'acme::model-a')

  const second = parsed.calls[1]
  assert.equal(second.ttftMs, 300)
  assert.equal(second.genMs, 400)
  assert.equal(second.tps, 250)
  assert.equal(second.toolCalls, 0)
  assert.deepEqual(parsed.latestContext, { used: 200, window: 1000, ratio: 0.2, model: 'model-a' })
})

test('reasoning tokens stay inside output and are never double counted', () => {
  const parsed = parseSession(makeSessionFixture())
  const summary = summarizeCalls(parsed.calls)
  assert.equal(summary.tokens.reasoning, 20)
  assert.equal(summary.tokens.total, 800)
  assert.equal(summary.toolCalls, 2)
  assert.equal(summary.toolErrors, 1)
  assert.equal(summary.requests, 2)
  assert.equal(summary.sessions, 1)
  assert.equal(summary.turns, 1)
  close(summary.cacheHitRate, 300 / 650, 0.0001)
  close(summary.avgTps, 187.5, 0.001)
  close(summary.avgTtftMs, 250, 0.01)
  assert.equal(summary.ttftP50Ms, 250)
  close(summary.ttftP95Ms, 295, 0.01)
  assert.equal(summary.avgLatencyMs, 900)
})

test('fork-inherited events are excluded from usage', () => {
  const fixture = makeSessionFixture()
  const inherited = {
    seq: 0, time: NOW - 50000, type: 'assistant/message',
    data: {
      turn: 0, step: 0,
      message: { role: 'assistant', source: { kind: 'model', provider: 'acme', model: 'old-model' }, content: [] },
      usage: { inputTokens: 9999, outputTokens: 9999, cacheReadTokens: 9999 },
      stream: [],
    },
  }
  const own = fixture.events.map(event => ({ ...event, seq: event.seq + 1 }))
  const snapshot = { session: { ...fixture.session, isSeeded: true, parentSession: 'parent' }, inheritedEventCount: 1, events: [inherited, ...own] }
  const parsed = parseSession(snapshot)
  assert.equal(parsed.calls.length, 2)
  assert.equal(parsed.turns, 1)
  assert.equal(summarizeCalls(parsed.calls).tokens.total, 800)
  assert.equal(parsed.parentSession, 'parent')
})

test('missing usage is preserved as zero-token call without fabricating a speed', () => {
  const fixture = makeSessionFixture()
  const call = fixture.events.find(event => event.seq === 5)
  delete call.data.usage
  const parsed = parseSession(fixture)
  assert.equal(parsed.calls[0].usageMissing, true)
  assert.equal(parsed.calls[0].tokens.total, 0)
  assert.equal(parsed.calls[0].tps, null)
  assert.equal(parsed.calls[0].contextTokens, null)
  const summary = summarizeCalls(parsed.calls)
  assert.equal(summary.missingUsage, 1)
  assert.equal(summary.requests, 2)
})

test('range windows respect local calendar days and produce previous periods', () => {
  const windows = computeRangeWindows(NOW)
  assert.equal(windows['24h'].start, NOW - 24 * HOUR_MS)
  assert.equal(new Date(windows['7d'].start).getHours(), 0)
  assert.equal(new Date(windows['30d'].start).getHours(), 0)
  assert.equal(windows.all.start, null)
  assert.equal(windows['24h'].previousStart, windows['24h'].start - 24 * HOUR_MS)
  assert.equal(windows['7d'].previousEndExclusive, windows['7d'].start)
  assert.ok(windows['30d'].previousStart < windows['30d'].start)
})

test('snapshot totals, series, and previous periods agree', () => {
  const call = (time, total) => {
    const tokens = emptyTokens()
    tokens.input = total
    tokens.total = total
    return {
      id: `c${time}`, sessionId: 's1', sessionTitle: 'S', cwd: 'D:\\p', time, tokens, ttftMs: 100,
      latencyMs: 1000, genMs: 800, tps: 100, turn: 1, provider: 'acme', model: 'model-a', modelKey: 'acme::model-a',
    }
  }
  const day = (d, hour = 12) => new Date(2026, 11, d, hour).getTime()
  const calls = [
    call(day(23, 11), 100),
    call(day(22, 11), 50),
    call(day(18), 25),
    call(day(15), 20),
    call(day(3), 10),
    call(new Date(2026, 10, 15, 12).getTime(), 5),
    call(new Date(2026, 9, 1, 12).getTime(), 1),
  ]
  const entry = { id: 's1', title: 'S', cwd: 'D:\\p', createdAt: NOW, live: false, persisted: true, latestContext: { used: 100, window: 1000, ratio: 0.1 }, calls }
  const snapshot = buildSnapshotFromEntries([entry], NOW, { refreshSeconds: 15 })
  assert.equal(snapshot.ranges['24h'].summary.tokens.total, 100)
  assert.equal(snapshot.ranges['24h'].previous.tokens.total, 50)
  assert.equal(snapshot.ranges['7d'].summary.tokens.total, 175)
  assert.equal(snapshot.ranges['7d'].previous.tokens.total, 20)
  assert.equal(snapshot.ranges['30d'].summary.tokens.total, 205)
  assert.equal(snapshot.ranges['30d'].previous.tokens.total, 5)
  assert.equal(snapshot.ranges.all.summary.tokens.total, 211)
  assert.equal(snapshot.ranges.all.previous, null)
  assert.equal(snapshot.ranges['24h'].seriesUnit, 'hour')
  assert.equal(snapshot.ranges['24h'].series.length, 24)
  assert.equal(snapshot.ranges['7d'].seriesUnit, 'day')
  assert.equal(snapshot.ranges['7d'].series.length, 7)
  assert.equal(snapshot.ranges['7d'].series.reduce((sum, point) => sum + point.tokens.total, 0), 175)
  assert.equal(snapshot.ranges['30d'].series.length, 30)
  assert.equal(snapshot.ranges['30d'].series.reduce((sum, point) => sum + point.tokens.total, 0), 205)
  assert.equal(snapshot.ranges.all.seriesUnit, 'week')
  assert.equal(snapshot.ranges.all.series.reduce((sum, point) => sum + point.tokens.total, 0), 211)
  assert.equal(snapshot.ranges['7d'].sessions.length, 1)
  assert.equal(snapshot.ranges['7d'].sessions[0].tokens.total, 175)
  assert.equal(snapshot.ranges['7d'].sessions[0].context.ratio, 0.1)
  assert.equal(snapshot.ranges['7d'].models[0].key, 'acme::model-a')
  assert.equal(snapshot.ranges['7d'].workspaces[0].cwd, 'D:\\p')
})

test('queryCalls filters, sorts with nulls last, and pages', () => {
  const parsed = parseSession(makeSessionFixture())
  const entries = [parsed]
  const all = queryCalls(entries, NOW, { range: 'all', sort: 'tokens', order: 'desc', limit: 1, offset: 0 })
  assert.equal(all.total, 2)
  assert.equal(all.items.length, 1)
  assert.equal(all.items[0].tokens.total, 500)
  assert.equal(all.limit, 1)
  const second = queryCalls(entries, NOW, { range: 'all', sort: 'tokens', order: 'desc', limit: 1, offset: 1 })
  assert.equal(second.items[0].tokens.total, 300)
  const filtered = queryCalls(entries, NOW, { range: 'all', modelKey: 'missing::model', limit: 50 })
  assert.equal(filtered.total, 0)
  assert.deepEqual(filtered.items, [])
  const bySession = queryCalls(entries, NOW, { range: 'all', sessionId: 'session-test-1' })
  assert.equal(bySession.total, 2)

  const one = { ...parsed.calls[1], tps: null, ttftMs: null }
  const withNull = queryCalls([{ ...parsed, calls: [one, parsed.calls[0]] }], NOW, { range: 'all', sort: 'tps', order: 'desc', limit: 50 })
  assert.equal(withNull.items[0].tps, 125)
  assert.equal(withNull.items[1].tps, null)
  const ascendingNull = queryCalls([{ ...parsed, calls: [one, parsed.calls[0]] }], NOW, { range: 'all', sort: 'ttft', order: 'asc', limit: 50 })
  assert.equal(ascendingNull.items[0].ttftMs, 200)
  assert.equal(ascendingNull.items[1].ttftMs, null)
})
