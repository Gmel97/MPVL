import assert from 'node:assert/strict'
import { lstatSync, readFileSync, readdirSync } from 'node:fs'

const files = [
  'index.html', 'style.css', 'lab.js', 'inter.woff2', 'LINAC-Vault.html',
  'LICENSE.txt', 'DISCLAIMER.txt', 'THIRD_PARTY_NOTICES.txt',
  'feather.txt', 'lucide.txt', 'inter.txt', 'three.txt',
]
assert.deepEqual(readdirSync('dist').sort(), files.sort(), 'Unexpected Pages file list')
for (const name of files) {
  const stat = lstatSync('dist/' + name)
  assert.ok(stat.isFile() && stat.nlink === 1 && stat.size > 0, 'Invalid site file ' + name)
}
const read = name => readFileSync('dist/' + name, 'utf8')
const html = read('index.html')
assert.ok(html.includes('href="style.css"') && html.includes('src="lab.js"'))
assert.ok(read('style.css').includes('url(inter.woff2)'))
const offline = read('LINAC-Vault.html')
assert.ok(offline.includes(read('lab.js')) && offline.includes('data:font/woff2;base64,'))
console.log('Verified site files and standalone bundle')
