/**
 * Bundle the JSX Client half into the module-loader format DSH expects.
 * React is external: the host's module table provides the one shared instance.
 */
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
const temporary = join(root, '.client-build.cjs')
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const args = [
  '--yes', 'esbuild@0.25.10',
  'src/client.jsx',
  '--bundle',
  '--platform=browser',
  '--format=cjs',
  '--external:react',
  '--loader:.css=text',
  '--jsx-factory=React.createElement',
  '--jsx-fragment=React.Fragment',
  '--target=es2020',
  '--log-level=warning',
  `--outfile=${temporary}`,
]

try {
  // Node on Windows cannot spawn a .cmd shim directly (EINVAL); let the shell
  // resolve npx.cmd while keeping every argument in the fixed array above.
  execFileSync(npx, args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' })
  const compiled = readFileSync(temporary, 'utf8').trimEnd()
  const indented = compiled.split('\n').map(line => `      ${line}`).join('\n')
  const output = [
    '/* Built from src/client.jsx by scripts/build-client.mjs. Do not edit directly. */',
    'window.__ModuleLoader__.load({',
    `  id: ${JSON.stringify(pkg.name)},`,
    '  factory(require) {',
    '    const module = { exports: {} };',
    '    const exports = module.exports;',
    '    (function (require, module, exports) {',
    indented,
    '    })(require, module, module.exports);',
    '    return module.exports.default;',
    '  },',
    '});',
    '',
  ].join('\n')
  writeFileSync(join(root, 'client.js'), output, 'utf8')
  console.log(`built client.js (${output.length} bytes) for ${pkg.name}`)
} finally {
  try { unlinkSync(temporary) } catch {}
}
