import test from 'node:test'
import assert from 'node:assert/strict'
import { NOW, makeSessionFixture } from './helpers.mjs'
import { createUsageMonitor, createUsageResource, parseCallQuery } from '../lib/monitor.js'

function fakeServices(sessions) {
  const reads = []
  let revisions = new Map(sessions.map(session => [session.id, session.revision || 'rev-1']))
  const records = sessions.map(session => ({
    header: { id: session.id, createdAt: NOW },
    live: Boolean(session.live),
    persisted: true,
  }))
  return {
    reads,
    setRevision(id, revision) { revisions.set(id, revision) },
    query: {
      async listSessions() { return records },
      async readSession(id) {
        reads.push(id)
        const session = sessions.find(item => item.id === id)
        if (!session || session.fail) throw new Error('could not read session')
        return session.snapshot
      },
    },
    persistence: { async list() { return sessions.map(session => ({ header: { id: session.id }, revision: revisions.get(session.id) })) } },
  }
}

test('monitor reuses persisted sessions until their revision changes', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([{ id: 'session-test-1', snapshot: fixture, revision: 'rev-1' }])
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: service.persistence, now: () => NOW, refreshSeconds: 15 })
  const first = await monitor.getSnapshot()
  const second = await monitor.getSnapshot()
  assert.equal(service.reads.length, 1)
  assert.equal(first.scan.readNow, 1)
  assert.equal(first.scan.reused, 0)
  assert.equal(second.scan.readNow, 0)
  assert.equal(second.scan.reused, 1)
  assert.equal(second.ranges.all.summary.tokens.total, 800)
  assert.equal(first.generatedAt, NOW)

  service.setRevision('session-test-1', 'rev-2')
  // Replace what the fake readSession returns by mutating the shared fixture.
  fixture.events.find(event => event.seq === 10).data.usage.outputTokens = 150
  const third = await monitor.getSnapshot()
  assert.equal(service.reads.length, 2)
  assert.equal(third.scan.readNow, 1)
  assert.equal(third.ranges.all.summary.tokens.total, 850)
})

test('live sessions are re-read on every scan even when their persistence revision is unchanged', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([{ id: 'session-test-1', snapshot: fixture, live: true, revision: 'rev-1' }])
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: service.persistence, now: () => NOW })
  await monitor.getSnapshot()
  await monitor.getSnapshot()
  assert.equal(service.reads.length, 2)
})

test('one unreadable session is reported without dropping the healthy ones', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([
    { id: 'session-test-1', snapshot: fixture, revision: 'r1' },
    { id: 'broken', fail: true, revision: 'r1' },
  ])
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: null, now: () => NOW })
  const snapshot = await monitor.getSnapshot()
  assert.equal(snapshot.scan.sessions, 2)
  assert.equal(snapshot.scan.readable, 1)
  assert.equal(snapshot.failures.length, 1)
  assert.equal(snapshot.failures[0].sessionId, 'broken')
  assert.equal(snapshot.ranges.all.summary.requests, 2)
})

test('concurrent snapshot requests share one scan', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([{ id: 'session-test-1', snapshot: fixture }])
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: service.persistence, now: () => NOW })
  const [first, second] = await Promise.all([monitor.getSnapshot(), monitor.getCalls({ range: 'all' })])
  assert.equal(service.reads.length, 1)
  assert.equal(first.ranges.all.summary.requests, 2)
  assert.equal(second.total, 2)
})

test('a call-detail query reuses the freshly completed snapshot scan', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([{ id: 'session-test-1', snapshot: fixture, live: true }])
  let listCount = 0
  const listSessions = service.query.listSessions
  service.query.listSessions = async () => {
    listCount += 1
    return listSessions()
  }
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: service.persistence, now: () => NOW })
  const snapshot = await monitor.getSnapshot()
  const calls = await monitor.getCalls({ range: 'all', sort: 'tokens', order: 'desc', limit: 50 })
  assert.equal(listCount, 1)
  assert.equal(service.reads.length, 1)
  assert.equal(snapshot.ranges.all.summary.requests, 2)
  assert.equal(calls.total, 2)
})

test('HTTP resource serves snapshot/calls and rejects bad queries', async () => {
  const fixture = makeSessionFixture()
  const service = fakeServices([{ id: 'session-test-1', snapshot: fixture }])
  const monitor = createUsageMonitor({ sessionQuery: service.query, sessionPersistence: service.persistence, now: () => NOW, refreshSeconds: 15 })
  const resource = createUsageResource(monitor)
  const base = 'http://localhost/dsh-usage-monitor/api'

  const snapshot = await resource(new Request(`${base}/snapshot`))
  assert.equal(snapshot.status, 200)
  assert.match(snapshot.headers.get('content-type'), /application\/json/)
  assert.equal(snapshot.headers.get('cache-control'), 'no-store')
  const body = await snapshot.json()
  assert.equal(body.ranges['24h'].summary.requests, 2)
  assert.equal(body.refreshSeconds, 15)

  const callsResponse = await resource(new Request(`${base}/calls?range=all&sort=tokens&order=desc&limit=1`))
  assert.equal(callsResponse.status, 200)
  const calls = await callsResponse.json()
  assert.equal(calls.total, 2)
  assert.equal(calls.limit, 1)
  assert.equal(calls.items.length, 1)
  assert.equal(calls.items[0].tokens.total, 500)
  assert.equal(calls.items[0].sessionTitle, 'Final title')
  assert.equal('content' in calls.items[0], false)

  const bad = await resource(new Request(`${base}/calls?range=year`))
  assert.equal(bad.status, 400)
  assert.equal((await bad.json()).error.code, 'bad-request')
  assert.equal((await resource(new Request(`${base}/calls?limit=0`))).status, 400)
  assert.equal((await resource(new Request(`${base}/calls?limit=999`))).status, 400)
  assert.equal((await resource(new Request(`${base}/calls?offset=abc`))).status, 400)
  assert.equal((await resource(new Request(`${base}/nope`))).status, 404)
  assert.equal((await resource(new Request(`${base}/snapshot`, { method: 'POST' }))).status, 405)
  const head = await resource(new Request(`${base}/snapshot`, { method: 'HEAD' }))
  assert.equal(head.status, 200)
  assert.equal(await head.text(), '')
})

test('parseCallQuery defaults and bounds', () => {
  const defaults = parseCallQuery(new URLSearchParams())
  assert.deepEqual(defaults, { range: '7d', sort: 'time', order: 'desc', offset: 0, limit: 50, sessionId: '', modelKey: '' })
  const selected = parseCallQuery(new URLSearchParams('range=30d&sort=tps&order=asc&limit=200&offset=10&sessionId=s&modelKey=a%3A%3Ab'))
  assert.equal(selected.modelKey, 'a::b')
  assert.equal(selected.limit, 200)
  assert.equal(selected.offset, 10)
  assert.throws(() => parseCallQuery(new URLSearchParams('sort=invalid')), /sort must be/)
})
