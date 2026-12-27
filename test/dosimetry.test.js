import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, setupWaterScan, setWaterDepth, waterSetup } from '../src/geometry.js'
import { signal, sample, series, scanCsv, expose, exposureSeries, exposureCsv } from '../src/dosimetry.js'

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

test('Ideal charge is linear in delivered MU and holds the exposed depth', () => {
  const s = scan()
  const first = expose(s, waterSetup(s), 100)
  assert.equal(first.depth, 5)
  assert.equal(first.mu, 100)
  assert.ok(Math.abs(first.charge - 17.6) < 1e-12)
  assert.equal(expose(s, waterSetup(s), 50).charge, first.charge / 2)
  setWaterDepth(s, 2)
  assert.equal(expose(s, waterSetup(s), 500).charge, 100)
  setWaterDepth(s, 30)
  assert.ok(Math.abs(expose(s, waterSetup(s), 1).charge - 0.0472) < 1e-12)
  assert.equal(first.depth, 5)
})

test('Electrometer rejects invalid MU and unsupported scan geometry', () => {
  const s = scan()
  for (const mu of [-1, 0, 1.1, 501, Infinity, NaN, '100', null])
    assert.ok(expose(s, waterSetup(s), mu).error)
  s.z -= 5
  assert.match(expose(s, waterSetup(s), 50).error, /SSD/)
  setupWaterScan(s)
  s.x1 = -10
  assert.match(expose(s, waterSetup(s), 50).error, /jaw/)
  assert.ok(expose(s, null, 50).error)
})

test('Mixed MU and repeat exposures preserve order and normalize only with a recorded peak', () => {
  const s = scan()
  const log = [expose(s, waterSetup(s), 100), expose(s, waterSetup(s), 50)]
  assert.match(exposureCsv(exposureSeries(log)), /2,5.0,50,8.800000,0.176000,,100,10,10/)
  setWaterDepth(s, 2)
  log.push(expose(s, waterSetup(s), 25), expose(s, waterSetup(s), 200))
  const points = exposureSeries(log)
  assert.deepEqual(points.map(p => p.mu), [100, 50, 25, 200])
  assert.deepEqual(points.map(p => Math.round(p.pdd)), [88, 88, 100, 100])
  assert.match(exposureCsv(points), /1,5.0,100,17.600000,0.176000,88.00,100,10,10/)
  log.pop()
  assert.ok(Math.abs(exposureSeries(log)[0].pdd - 88) < 1e-12)
  log.pop()
  assert.deepEqual(exposureSeries(log).map(p => p.pdd), [null, null])
})

test('Charge per MU reproduces the original PDD curve across the full input grid', () => {
  const s = scan()
  const log = []
  for (let i = 0; i <= 300; i++) {
    setWaterDepth(s, i / 10)
    log.push(expose(s, waterSetup(s), i + 1))
  }
  for (const { depth, pdd } of exposureSeries(log))
    assert.ok(Math.abs(pdd - signal(depth) * 0.4) < 1e-10)
})
