# DSH Usage Monitor

A local, read-only usage dashboard for **DeepSeek Harness (DSH)**, inspired by [Antigravity Usage Monitor](https://github.com/yuhuan-dev/antigravity-usage-monitor). It turns DSH's own session log into a compact analytics panel: tokens, cache savings, generation speed, first-token latency, context pressure, and per-call records.

The bundle is installed in this desktop profile and adds **Usage monitor** (Chinese: **用量监控**) between Code Review and SSH in the sidebar.

## What it shows

- **Overview** for 24 hours, 7 days, 30 days, or all time: four headline metrics with previous-period changes, request/session/turn/tool counters, a stacked token trend, token mix, and model/workspace rankings. The trend supports pointer hover, keyboard focus plus ←/→/Home/End, and an equivalent screen-reader table.
- **Sessions**: searchable and sortable by recent activity, tokens, calls, or context use. Expand a session for its latest context gauge, average speed, median TTFT, cache hit rate, tool errors, session ID, a shortcut to its call list, and **Open session**.
- **Call details**: filter by session and model, sort by newest, tokens, speed, TTFT, or model response time, and page through the result. Each row exposes its token split, first-token latency, generation speed, model response time, and tool count/errors. Click a session name to focus that session.
- **Transparent feedback**: live scan counters, data-source and calculation notes, missing-token markers, and a warning when a session could not be read. Updates run in the background every 15 seconds; **Refresh** forces a new scan.

## Install

This checkout was installed through DSH's Plugin Manager. To add it to another profile:

1. Clone or download this repository into a folder, then run its tests/build if you changed it.
2. In DSH open **Plugins → Add plugin** and choose that local directory, or point the Plugin Manager at the directory.
3. Open **Usage monitor** from the sidebar.

Supports DSH `^0.3.0-rc.4` and `^0.4.0-rc.1`; the current release is verified on `0.4.0-rc.1`. The Client is web-only (`dsh.client.platform: web`).

## Metric definitions

| Metric | Definition used by the panel |
| --- | --- |
| Total tokens | uncached input + cache read + cache write + output |
| Reasoning tokens | reported separately inside output; never added a second time |
| Cache hit rate | cache-read tokens ÷ all prompt tokens (uncached input + cache read + cache write) |
| TTFT | `step/start` → first recorded streamed token (or streamed `chunk` fallback) |
| Generation speed (tok/s) | output tokens ÷ elapsed time between first and last recorded stream chunks. Calls whose generation span is below 50 ms are excluded from the average. |
| Model response time | `step/start` → final `assistant/message`; it covers the model call, not subsequent tool execution time |
| Context usage | latest request's prompt tokens (input + cache read + cache write) ÷ the `request/context` context window |
| 7 days / 30 days | local calendar days including today |
| 24 hours | rolling 24-hour window |

Only events owned by a session are counted. If a session was forked, its inherited prefix (`inheritedEventCount`) is skipped so parent history is not billed twice. Subagent sessions appear as separate sessions; their usage is real usage and is included in totals. Calls without a recorded usage object remain visible but contribute zero tokens and are flagged instead of being estimated.

DSH does not provide a universal local quota pool, so this panel does **not** show subscription quotas or invent cost estimates. There is no network pricing sync.

## Privacy and safety

- Reads through DSH's `sessionQuery` service and stores derived statistics only in process memory.
- Serves only read-only GET/HEAD JSON from an authenticated `webServer` route; no mutation endpoints.
- Sends no outbound requests and does not read credentials, accounts, or message text for analytics. Titles and workspace paths are displayed from session metadata.
- Leaves DSH's built-in session data untouched. Removing the bundle leaves only DSH's normal profile package metadata.

## Configuration

The bundle patch sets `refreshSeconds: 15`. Allowed values are 5–300 seconds. To change it, override the row config through a Cordis patch layer (for example `refreshSeconds: 30`) and let the profile recompose. The value is shown in the panel header and controls both automatic refresh and the 24-hour range label context.

## Development

```powershell
cd dsh-usage-monitor
node --test test/*.test.mjs
node scripts/build-client.mjs   # JSX + CSS → client.js; fetches esbuild 0.25.10 via npx
node scripts/validate.mjs       # manifest, resources, locale keys, token and isolation checks
```

Files:

- [index.js](./index.js) — Host plugin entry, route registration.
- [lib/usage-core.js](./lib/usage-core.js) — pure session parsing, metric definitions, range/series/query logic.
- [lib/monitor.js](./lib/monitor.js) — incremental scan cache and authenticated HTTP resource.
- [src/client.jsx](./src/client.jsx) / [src/styles.css](./src/styles.css) — React UI and theme-token styling.
- [src/i18n.js](./src/i18n.js) — in-panel English/Chinese dictionaries.
- [client.js](./client.js) — compiled module-loader artifact loaded by DSH.
- [tests](./test) — fixture-based metric, range, query, cache, and HTTP tests.

## Limitations

- Only sessions visible through the current DSH profile's session query service are counted. Sessions in other profiles or remote machines are outside this panel.
- The first scan reads each session in full. Later polls re-read only changed persisted sessions and in-memory live sessions; a very large history can take a moment to index the first time.
- TTFT and tok/s are estimates derived from recorded stream timestamps, not provider-side billing telemetry.
- Theme styling uses DSH alias tokens only. Rendered light/dark behavior follows the host theme; artwork carries its own colors.

## License

MIT. The implementation and icon are original to this bundle; the linked project informed the feature direction only.
