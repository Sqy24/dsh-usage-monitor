export const NOW = new Date(2026, 11, 23, 12, 0, 0).getTime()

function modelMessage(turn, step, provider, model) {
  return {
    role: 'assistant',
    source: { kind: 'model', provider, model },
    content: [{ type: 'text', text: 'useful answer' }],
  }
}

/**
 * A two-step session built from the real DSH event vocabulary: one step with
 * reasoning + two tools (one failed), and one step with plain text streaming.
 */
export function makeSessionFixture(overrides = {}) {
  const id = overrides.id || 'session-test-1'
  const events = [
    { seq: 0, time: NOW - 12000, type: 'session/title', data: { title: 'Initial title', messageSeqs: [], source: { kind: 'user' } } },
    { seq: 1, time: NOW - 10000, type: 'request/header', data: { header: { config: { provider: 'acme', model: 'model-a' } }, reason: 'initial' } },
    { seq: 2, time: NOW - 9990, type: 'request/context', data: { provider: 'acme', model: 'model-a', contextWindow: 1000 } },
    { seq: 3, time: NOW - 9000, type: 'turn/start', data: { turn: 1 } },
    { seq: 4, time: NOW - 5000, type: 'step/start', data: { turn: 1, step: 1 } },
    {
      seq: 5, time: NOW - 4200, type: 'assistant/message',
      data: {
        turn: 1, step: 1,
        message: modelMessage(1, 1, 'acme', 'model-a'),
        usage: { inputTokens: 100, outputTokens: 50, reasoningTokens: 20, cacheReadTokens: 300, cacheWriteTokens: 50, totalTokens: 500 },
        stream: [
          { type: 'reasoning-chunks', time0: NOW - 4800, index: 0, dt: [100, 300], texts: ['a', 'b', 'c'] },
          { type: 'chunk', time: NOW - 4400, chunk: { type: 'block-end', index: 0, block: { type: 'reasoning', text: 'a b c' } } },
        ],
      },
    },
    { seq: 6, time: NOW - 4190, type: 'tool/call', data: { turn: 1, step: 1, callId: 'c1', name: 'pwsh', arguments: '{}' } },
    { seq: 7, time: NOW - 4180, type: 'tool/call', data: { turn: 1, step: 1, callId: 'c2', name: 'read', arguments: '{}' } },
    {
      seq: 8, time: NOW - 4100, type: 'tool/result',
      data: {
        turn: 1, step: 1,
        message: { role: 'tool', source: { kind: 'tool', callId: 'c1' }, toolCallId: 'c1', content: [], isError: true },
        error: { name: 'ToolError', code: 'E_FAIL' },
      },
    },
    { seq: 9, time: NOW - 2000, type: 'step/start', data: { turn: 1, step: 2 } },
    {
      seq: 10, time: NOW - 1000, type: 'assistant/message',
      data: {
        turn: 1, step: 2,
        message: modelMessage(1, 2, 'acme', 'model-a'),
        usage: { inputTokens: 200, outputTokens: 100, cacheReadTokens: 0, cacheWriteTokens: 0, totalTokens: 300 },
        stream: [
          { type: 'text-chunks', time0: NOW - 1700, index: 0, dt: [200, 200], texts: ['one', 'two', 'three'] },
        ],
      },
    },
    { seq: 11, time: NOW - 900, type: 'step/end', data: { turn: 1, step: 2 } },
    { seq: 12, time: NOW - 800, type: 'turn/end', data: { turn: 1, reason: { kind: 'completed' } } },
    { seq: 13, time: NOW - 700, type: 'session/title', data: { title: 'Final title', messageSeqs: [], source: { kind: 'user' } } },
  ]
  const header = {
    id, version: 0, createdAt: NOW - 20000, cwd: 'D:\\projects\\demo', isSeeded: false, agentPreset: 'standard',
    ...(overrides.header || {}),
  }
  return { session: header, inheritedEventCount: overrides.inheritedEventCount || 0, events }
}

export function makeSnapshotWithTimes(calls, entries = []) {
  return calls.map(call => ({
    id: call.id || `call-${call.time}`,
    sessionId: call.sessionId || 's1',
    sessionTitle: call.sessionTitle || 'Test session',
    cwd: call.cwd || 'D:\\projects\\demo',
    time: call.time,
    turn: 1,
    step: 1,
    provider: 'acme',
    model: 'model-a',
    modelKey: 'acme::model-a',
    tokens: call.tokens,
    contextTokens: 100,
    contextWindow: 1000,
    latencyMs: 1000,
    ttftMs: 200,
    genMs: 800,
    tps: 100,
    toolCalls: 0,
    toolErrors: 0,
    tools: [],
    interrupted: false,
    usageMissing: false,
    hasStream: true,
    ...call,
  })).concat(entries)
}
