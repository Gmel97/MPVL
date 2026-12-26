import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, laserCheck, laserIntersection, setupLaserQA, source, align, measure } from '../src/geometry.js'

function nearVector(actual, expected) {
  expected.forEach((n, i) => assert.ok(Math.abs(actual[i] - n) < 1e-8))
}

test('Laser planes map room millimeters to renderer cm without moving machine or phantom', () => {
  const s = initial()
  assert.equal(laserCheck(s), null)
  setupLaserQA(s)
  const src = source(s)
  const odi = measure(s)
  s.laserMm = { x: 1.2, y: -2.3, z: -4.5 }
  nearVector(laserIntersection(s).toArray(), [0.12, -0.45, 0.23])
  nearVector(laserCheck(s).ball, [0, 0, 0])
  nearVector(laserCheck(s).residual, [1.2, -2.3, -4.5])
  assert.deepEqual(source(s), src)
  assert.deepEqual(measure(s), odi)
})

test('Identical 5 mm mismatches respond differently to BB alignment', () => {
  const s = initial()
  for (const example of ['laser', 'couch']) {
    setupLaserQA(s, example)
    nearVector(laserCheck(s).residual, [3, -4, 0])
    assert.equal(laserCheck(s).distance, 5)
    align(s, 'bb')
    assert.equal(laserCheck(s).distance, example === 'laser' ? 5 : 0)
  }
  setupLaserQA(s)
  assert.equal(laserCheck(s).distance, 0)
})

test('Room laser offset stays fixed under gantry, couch and phantom rotation', () => {
  const s = initial()
  setupLaserQA(s, 'laser')
  Object.assign(s, { g: 90, rot: 90, x: 1, y: 0.2, z: -5.2 })
  Object.assign(s.objects.bb, { x: -0.5, y: 0.1, h: 0.3, r: 47 })
  nearVector(laserCheck(s).ball, [-3, 5, 1])
  nearVector(laserCheck(s).residual, [6, -9, -1])
  assert.ok(Math.abs(laserCheck(s).distance - Math.sqrt(118)) < 1e-8)
  align(s, 'bb')
  nearVector(laserCheck(s).residual, [3, -4, 0])
})

test('Matching a shifted laser hides a ball offset from mechanical isocenter', () => {
  const s = initial()
  setupLaserQA(s, 'laser')
  s.x = 0.3
  s.y = -0.4
  assert.equal(laserCheck(s).distance, 0)
  nearVector(laserCheck(s).ball, [3, -4, 0])
})
