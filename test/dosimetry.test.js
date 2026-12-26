import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, setupWaterScan, setWaterDepth, waterSetup } from '../src/geometry.js'
import { signal, sample, series, scanCsv } from '../src/dosimetry.js'

function scan() {
  const s = initial()
  setupWaterScan(s)
  return s
}

test('Synthetic profile interpolates only within its depth range', () => {
  assert.equal(signal(0), 50)
  assert.equal(signal(0.3), 125)
  assert.equal(signal(2), 250)
  assert.equal(signal(7.5), 195)
  assert.equal(signal(30), 59)
  for (const d of [-0.1, 30.1, NaN, Infinity]) assert.equal(signal(d), null)
  for (let i = 0; i <= 300; i++) {
    if (i !== 20) assert.ok(signal(i / 10) < 250)
  }
})

test('Acquisition uses cavity depth and tolerates rotated frames and roundoff', () => {
  const s = scan()
  s.g = 360
  s.rot = 40
  s.c = 90
  for (const [depth, reading] of [[0, 50], [0.1, 75], [5, 220], [30, 59]]) {
    setWaterDepth(s, depth)
    assert.deepEqual(sample(s, waterSetup(s)), { depth, reading })
  }
})

test('Unsupported geometry, obstruction and field edits have no simulated reading', () => {
  for (const change of [
    s => delete s.objects.water,
    s => s.g = 45,
    s => s.z -= 0.1,
    s => s.objects.chamber.y = 0.1,
    s => s.objects.chamber.h = 31,
    s => s.objects.water.x = 22,
    s => s.objects.ruler = { x: 0, y: 0, h: 31, r: 0 },
    s => s.x1 = -6,
    s => Object.assign(s, { y1: -4, y2: 6 }),
    s => s.leaves[30] = [0, 0],
  ]) {
    const s = scan()
    change(s)
    const point = sample(s, waterSetup(s))
    assert.ok(point.error)
    assert.equal(point.reading, undefined)
  }
})

test('Only the recorded reference enables normalization, including in CSV', () => {
  const points = new Map([[10, 170], [0, 50]])
  assert.deepEqual(series(points).map(p => p.pdd), [null, null])
  assert.match(scanCsv(series(points)), /10.0,170.00,,100,10,10/)
  points.set(2, 250)
  assert.deepEqual(series(points).map(p => [p.depth, p.pdd]), [[0, 20], [2, 100], [10, 68]])
  assert.match(scanCsv(series(points)), /10.0,170.00,68.00,100,10,10/)
  points.delete(2)
  assert.equal(series(points)[0].pdd, null)
})
