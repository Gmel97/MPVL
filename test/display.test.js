import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, setupWaterScan, setWaterDepth } from '../src/geometry.js'
import { displaySize, lightMaskKey } from '../src/display.js'

test('WebGL keeps identical sampling during motion and at rest, including high DPI', () => {
  for (const [w, h] of [[3840, 2160], [920, 690], [400, 300]]) {
    for (const dpr of [0.8, 1, 1.25, 3]) {
      const detail = displaySize(w, h, dpr, false, true)
      assert.deepEqual(displaySize(w, h, dpr, true, true), detail)
      assert.ok(detail.width * detail.height < 1802000)
      assert.ok(detail.scale <= 1.5)
    }
  }
  assert.equal(displaySize(920, 690, 1, true, true).scale, 1.3)
  assert.equal(displaySize(0, 0, 1, false, true).width, 1)
})

test('CPU still reduces resolution while moving and restores it at rest', () => {
  const moving = displaySize(1920, 1080, 2, true, false)
  const detail = displaySize(1920, 1080, 2, false, false)
  assert.ok(moving.width * moving.height < 301000)
  assert.ok(detail.width * detail.height > 2298000)
  assert.ok(moving.scale < detail.scale)
})

test('First-surface mask is independent of display and aperture, sensitive to moving frames', () => {
  const s = initial()
  const baseline = lightMaskKey(s)
  s.laserMm.x = 3
  s.x1 = -1
  s.leaves[30][0] = 0
  s.cut = s.mv = true
  assert.equal(lightMaskKey(s), baseline)
  for (const key of ['g', 'c', 'rot', 'x', 'y', 'z']) {
    assert.notEqual(lightMaskKey({ ...s, [key]: 1 }), baseline)
  }
  setupWaterScan(s)
  const tank = lightMaskKey(s)
  assert.notEqual(tank, baseline)
  setWaterDepth(s, 10)
  assert.notEqual(lightMaskKey(s), tank)
})
