/** Static delivery checks that do not require a running DSH instance. */
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { en, zh } from '../src/i18n.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const read = name => readFileSync(join(root, name), 'utf8')

assert.equal(pkg.name, '@local/dsh-usage-monitor')
assert.equal(pkg.type, 'module')
assert.equal(pkg.private, true)
assert.equal(pkg.version, '1.1.0')
assert.equal(pkg.engines?.dsh, '^0.3.0-rc.4 || ^0.4.0-rc.1')
assert.equal(pkg.exports?.['.'], './index.js')
assert.equal(pkg.exports?.['./client'], './client.js')
assert.equal(pkg.exports?.['./icon'], './icon.svg')
assert.equal(pkg.exports?.['./locale/*.json'], './locale/*.json')
assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml')
assert.equal(pkg.dsh?.client?.platform, 'web')
assert.ok(Array.isArray(pkg.dsh?.client?.inject))
assert.ok(!JSON.stringify(pkg).includes('@deepseek-ai/dsh-client-ui-primitives'), 'must not import the host primitive package')

const required = ['index.js', 'client.js', 'icon.svg', 'cordis.patch.yml', 'README.md', 'README.zh.md', 'locale/en.json', 'locale/zh.json', 'lib/usage-core.js', 'lib/monitor.js']
for (const file of required) assert.ok(existsSync(join(root, file)), `missing required file: ${file}`)
assert.ok(read('cordis.patch.yml').includes("name: '@local/dsh-usage-monitor'"))
assert.ok(read('index.js').includes('ctx.webServer.register'))
assert.ok(read('index.js').includes("inject = ['webServer', 'sessionQuery']"))

const client = read('client.js')
assert.ok(client.includes('window.__ModuleLoader__.load({'), 'client must use the module-loader format')
assert.ok(client.includes(`id: ${JSON.stringify(pkg.name)}`), 'client module id must equal the package name')
assert.ok(client.includes('require("react")'), 'bundled client must use the host React module')
assert.ok(!/https?:\/\//.test(client), 'client bundle must not contain remote URLs')
assert.ok(!/require\(["']@deepseek-ai\//.test(client), 'client must not import Harness Client packages')
assert.ok(!/\bimport\s*\(/.test(client), 'client must not add runtime dynamic imports')
for (const file of ['index.js', 'lib/usage-core.js', 'lib/monitor.js']) {
  assert.ok(!/\bfrom ['"](?:https?:|@deepseek-ai\/)/.test(read(file)), `${file} must not import remote or host packages`)
}

const icon = read('icon.svg')
assert.ok(statSync(join(root, 'icon.svg')).size <= 256 * 1024)
assert.match(icon, /<svg[^>]*width="36"[^>]*height="36"[^>]*viewBox="0 0 36 36"/)
assert.ok(!/<(?:script|style|image|foreignObject|text)\b/i.test(icon), 'icon must be self-contained geometry')
assert.ok(!/\son[a-z]+=/i.test(icon), 'icon must not have event handlers')

for (const locale of ['en', 'zh']) {
  const metadata = JSON.parse(read(`locale/${locale}.json`))
  assert.equal(typeof metadata.meta?.title, 'string')
  assert.ok(metadata.meta.title.length > 2)
  assert.equal(typeof metadata.meta?.description, 'string')
  assert.ok(metadata.meta.description.length > 40, `${locale} description should explain usage and limits`)
  const detailFile = locale === 'en' ? 'docs/DETAIL.md' : 'docs/DETAIL.zh.md'
  assert.equal(metadata.meta.detail, detailFile)
  const detail = read(detailFile).trim()
  assert.match(detail, /^!\[[^\]]+\]\(preview\.svg\)$/, 'detail document must contain exactly one image line')
  assert.ok(existsSync(join(root, 'docs', 'preview.svg')), 'missing detail illustration')
  const preview = read('docs/preview.svg')
  assert.match(preview, /<svg[^>]*width="640"[^>]*height="300"[^>]*viewBox="0 0 640 300"/)
  assert.ok(!/<(?:script|style|image|foreignObject|text)\b/i.test(preview), 'detail illustration must be self-contained, text-free geometry')
  assert.ok(!/\son[a-z]+=/i.test(preview), 'detail illustration must not have event handlers')
}
assert.equal(JSON.stringify(Object.keys(en).sort()), JSON.stringify(Object.keys(zh).sort()), 'client dictionaries must have identical key sets')

const usedLiteralKeys = [...read('src/client.jsx').matchAll(/\bt\('([^']+)'/g)].map(match => match[1])
for (const key of usedLiteralKeys) assert.ok(key in en && key in zh, `missing client dictionary key: ${key}`)
const dynamicKeyGroups = [
  Object.values({ '24h': 'range24h', '7d': 'range7d', '30d': 'range30d', all: 'rangeAll' }),
  Object.values({ time: 'sortTime', tokens: 'sortTokens', tps: 'sortTps', ttft: 'sortTtft', latency: 'sortLatency' }),
  Object.values({ hour: 'unitHour', day: 'unitDay', week: 'unitWeek', month: 'unitMonth' }),
  ['tokenCacheRead', 'tokenInput', 'tokenOutput', 'tokenCacheWrite', 'originSubagent', 'originSide', 'originRewind',
    'metricTokensNote', 'metricSpeedNote', 'metricTtftNote', 'metricCacheNote', 'metricResponseNote',
    'metricRangeNote', 'metricPrivacyNote', 'metricLimitNote'],
]
for (const key of dynamicKeyGroups.flat()) assert.ok(key in en && key in zh, `missing dynamic dictionary key: ${key}`)

const themeTokens = [
  '--dsw-alias-bg-base', '--dsw-alias-bg-layer-1', '--dsw-alias-bg-layer-2', '--dsw-alias-bg-overlay',
  '--dsw-alias-border-l1', '--dsw-alias-border-l2', '--dsw-alias-brand-primary',
  '--dsw-alias-label-primary', '--dsw-alias-label-secondary',
  '--dsw-alias-state-error-primary', '--dsw-alias-state-idle-primary',
  '--dsw-alias-state-success-primary', '--dsw-alias-state-warn-primary',
]
const css = read('src/styles.css')
const usedTokens = [...new Set([...css.matchAll(/var\((--dsw-[a-z0-9-]+)/g)].map(match => match[1]))]
for (const token of usedTokens) assert.ok(themeTokens.includes(token), `unapproved theme token in CSS: ${token}`)
assert.ok(!/#[0-9a-f]{3,8}\b/i.test(css), 'CSS must use theme tokens instead of literal hex colors')
assert.ok(!/\b(?:rgba?|hsla?)\(/i.test(css), 'CSS must use theme tokens instead of literal rgb/hsl colors')
assert.ok(css.includes('@container du'), 'responsive container rules are required')

console.log(`validation passed: ${pkg.name}@${pkg.version}, ${usedTokens.length} theme tokens, ${Object.keys(en).length} localized keys`)
