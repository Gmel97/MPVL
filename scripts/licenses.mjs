// Report even non-installed platform variants. No dependency code is loaded.
import { readFileSync, appendFileSync } from 'node:fs'
const json = name => JSON.parse(readFileSync(name, 'utf8'))
const packages = json('package-lock.json').packages
const manifest = json('package.json')
const reviewed = new Map([
  ['three', ['0.180.0', 'MIT']],
  ['lucide', ['0.468.0', 'ISC']],
  ['@fontsource-variable/inter', ['5.2.8', 'OFL-1.1']],
  ['esbuild', ['0.25.11', 'MIT']],
])
const report = ['MPVL dependency declarations (screening only, not legal clearance)']
let warnings = 0
for (const [path, pkg] of Object.entries(packages)) {
  if (!path) continue
  const name = path.split('node_modules/').at(-1)
  const expected = reviewed.get(name) ??
    (name.startsWith('@esbuild/') && pkg.optional && pkg.dev ? reviewed.get('esbuild') : null)
  const review = !expected || expected[0] !== pkg.version || expected[1] !== pkg.license ||
    !pkg.integrity || !pkg.resolved?.startsWith('https://registry.npmjs.org/')
  const row = [review ? 'REVIEW' : 'listed', path, pkg.version, pkg.license || 'UNKNOWN',
    pkg.dev ? 'build' : 'runtime', pkg.optional ? 'optional' : ''].join(' ')
  report.push(row.replace(/[\r\n`]/g, ' '))
  if (review) warnings++
}
for (const group of ['dependencies','devDependencies','optionalDependencies','peerDependencies']) {
  for (const [name, version] of Object.entries(manifest[group] ?? {})) {
    if (!packages['node_modules/' + name] || packages[''][group]?.[name] !== version) {
      warnings++
      report.push('REVIEW manifest and lockfile mismatch in ' + group)
    }
  }
}
if (warnings) console.log('::warning::Dependency changes or missing declarations require human license review.')
const output = report.join('\n')
console.log(output)
if (process.env.GITHUB_STEP_SUMMARY)
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, '\n```text\n' + output + '\n```\n')
