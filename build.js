import { mkdirSync, readFileSync as read, writeFileSync as write } from 'node:fs'
mkdirSync('dist', { recursive: true })
import { build } from 'esbuild'
import { copyFileSync as copy } from 'node:fs'
copy('LICENSE', 'dist/LICENSE.txt')
copy('notices/feather.txt', 'dist/feather.txt')
copy('THIRD_PARTY_NOTICES.md', 'dist/THIRD_PARTY_NOTICES.txt')
copy('DISCLAIMER.md', 'dist/DISCLAIMER.txt')
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  outfile: 'dist/lab.js',
  banner: { js: '/*!\n' + read('LICENSE', 'utf8') + '*/' },
})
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
const asset = (f) => read('dist/' + f, 'utf8')
const css = asset('style.css').replace(
  'inter.woff2',
  'data:font/woff2;base64,' + read('dist/inter.woff2').toString('base64'),
)
const license = ['THIRD_PARTY_NOTICES', 'three', 'inter', 'lucide', 'feather']
  .map(n => asset(n + '.txt')).join('\n')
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
