/** Host half of the DSH Usage Monitor bundle: a read-only local telemetry API. */
import { createUsageMonitor, createUsageResource, DEFAULT_API_PATH } from './lib/monitor.js'

export const name = 'dsh-usage-monitor'
export const inject = ['webServer', 'sessionQuery']

export function apply(ctx, config = {}) {
  const options = config && typeof config === 'object' ? config : {}
  const monitor = createUsageMonitor({
    sessionQuery: ctx.sessionQuery,
    sessionPersistence: typeof ctx.get === 'function' ? ctx.get('sessionPersistence') : undefined,
    refreshSeconds: options.refreshSeconds,
  })
  const resource = createUsageResource(monitor, DEFAULT_API_PATH)
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: DEFAULT_API_PATH,
    resource,
  }), 'dsh-usage-monitor: read-only usage API')
}
