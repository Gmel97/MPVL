import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import {
  initial,
  source,
  gantry,
  beamFrame,
  couch,
  align,
  reference,
  aperture,
  measure,
  items,
  pairs,
} from '../src/geometry.js'
import { readFileSync } from 'node:fs'
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-7, a + ' differs from ' + b)
const area = (s) => aperture(s).reduce((v, [l, r, a, b]) => v + (r - l) * (b - a), 0)
test('Gantry rotation preserves source distance, MV/kV orthogonality and fixed pivot', () => {
  let s = initial()
  for (let angle of [0, 17.3, 90, 180, 270, 359.9, 360]) {
    s.g = angle
    let src = source(s),
      kv = new Vector3(-100, 0, 0).applyMatrix4(gantry(s))
    near(src.length(), 100)
    near(kv.dot(src), 0)
    near(src.distanceTo(new Vector3(0, -50, 0).applyMatrix4(gantry(s))), 150)
    near(new Vector3().applyMatrix4(gantry(s)).length(), 0)
    for (let col of [25, 90, 180, 257]) {
      s.c = col
      let m = beamFrame(s)
      near(src.distanceTo(new Vector3(0, 100, 0).applyMatrix4(m)), 0)
      near(new Vector3(1, 0, 0).applyMatrix4(m).dot(src), 0)
    }
  }
})
test('Signed cardinal axes and clockwise collimator convention', () => {
  let s = initial()
  s.g = 90
  near(source(s).x, 100)
  s.g = 0
  s.c = 90
  near(new Vector3(1, 0, 0).applyMatrix4(beamFrame(s)).z, 1)
  s.rot = 90
  s.x = 3
  near(new Vector3().applyMatrix4(couch(s)).z, -3)
})
test('ODI tracks first entry in setup, or no hit', () => {
  let s = initial()
  near(measure(s).distance, 100)
  s.z = -15
  near(measure(s).distance, 105)
  s.g = 180
  near(measure(s).distance, 80)
  s.g = 90
  s.z = -5
  near(measure(s).distance, 85)
  s.g = 0
  s.x = 30
  assert.equal(measure(s).distance, Infinity)
})
test('Couch and independent references in rotated frames', () => {
  for (let key in items) {
    let s = initial()
    s.rot = 67
    s.objects = { [key]: { x: 13, y: -17, r: 43, h: 2 } }
    align(s, key)
    near(reference(s, key).length(), 0)
    s.z += 5
    near(reference(s, key).y, 5)
  }
})
test('Leaf pitch, independent tips, asymmetric jaw clipping and full closure', () => {
  let s = initial()
  assert.equal(pairs.length, 60)
  assert.equal(pairs.filter(([a, b]) => b - a === 0.5).length, 40)
  near(area(s), 100)
  s.leaves[30][0] = 0
  near(area(s), 97.5)
  near(s.leaves[31][0], -20)
  s.x2 = 3
  near(area(s), 77.5)
  s.y1 = -0.2
  s.y2 = 0.2
  near(area(s), 2.2)
  s.x1 = s.x2
  near(area(s), 0)
})
test('Offline build has a single executable script and embedded fonts', () => {
  let html = readFileSync('dist/LINAC-Vault.html', 'utf8')
  assert.equal(html.match(/<\/script>/g).length, 1)
  assert.ok(html.includes('data:font/woff2;base64,'))
  assert.ok(!html.includes('src="lab.js"'))
  new Function(html.split('<script>')[1].split('</script>')[0])
})

test('Published builds include the project license and standalone third-party notices', () => {
  const license = readFileSync('LICENSE', 'utf8')
  assert.equal(readFileSync('dist/LICENSE.txt', 'utf8'), license)
  const html = readFileSync('dist/LINAC-Vault.html', 'utf8')
  for (const build of [readFileSync('dist/lab.js', 'utf8'), html]) {
    assert.ok(build.includes(license))
    assert.ok(build.includes('Required Notice: Copyright 2026 Gabriel Melendez-Corres (MPVL)'))
  }
  for (const name of ['three', 'lucide', 'inter'])
    assert.ok(html.includes(readFileSync('dist/' + name + '.txt', 'utf8')))
})

test('Both builds carry upstream notices and the clinical disclaimer', () => {
  const offline = readFileSync('dist/LINAC-Vault.html', 'utf8')
  const script = readFileSync('dist/lab.js', 'utf8')
  for (const [file, origin] of [
    ['three', 'node_modules/three/LICENSE'],
    ['lucide', 'node_modules/lucide/LICENSE'],
    ['inter', 'node_modules/@fontsource-variable/inter/LICENSE'],
    ['feather', 'notices/feather.txt'],
    ['THIRD_PARTY_NOTICES', 'THIRD_PARTY_NOTICES.md'],
  ]) {
    const text = readFileSync(origin, 'utf8')
    assert.equal(readFileSync('dist/' + file + '.txt', 'utf8'), text)
    assert.ok(offline.includes(text))
  }
  const disclaimer = readFileSync('DISCLAIMER.md', 'utf8')
  assert.equal(readFileSync('dist/DISCLAIMER.txt', 'utf8'), disclaimer)
  for (const paragraph of disclaimer.trim().split('\n\n').slice(1)) {
    for (const build of [script, offline]) assert.ok(build.includes(paragraph.replaceAll('\n', ' ')))
  }
})
