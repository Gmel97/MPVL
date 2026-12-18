import { mkdirSync } from 'node:fs'
mkdirSync('dist', { recursive: true })
import { build } from 'esbuild'
import { copyFileSync as copy } from 'node:fs'
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, outfile: 'dist/lab.js' })
for (let f of ['index.html', 'style.css']) copy('src/' + f, 'dist/' + f)
copy(
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  'dist/inter.woff2',
)
for (let [dir, file] of [
  ['three', 'LICENSE'],
  ['lucide', 'LICENSE'],
  ['@fontsource-variable/inter', 'LICENSE'],
])
  copy('node_modules/' + dir + '/' + file, 'dist/' + dir.split('/').pop() + '.txt')
// Offline export has no runtime dependency on hosting, browser storage or network.
import { readFileSync as read, writeFileSync as write } from 'node:fs'
const asset = (f) => read('dist/' + f, 'utf8')
const css = asset('style.css').replace(
  'inter.woff2',
  'data:font/woff2;base64,' + read('dist/inter.woff2').toString('base64'),
)
const license = ['three', 'inter', 'lucide'].map((n) => asset(n + '.txt')).join('\n')
const html = asset('index.html')
  .replace(
    /<link rel="stylesheet" href="style\.css"\s*\/?>/,
    () => '<style>' + css + '.offline{display:none}</style>',
  )
  .replace(
    '<script src="lab.js"></script>',
    () => '<script>' + asset('lab.js') + '</script>\n<!--\n' + license + '\n-->',
  )
write('dist/LINAC-Vault.html', html)
