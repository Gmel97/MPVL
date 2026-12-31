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

import { Frustum, PerspectiveCamera, Vector3 } from 'three'
import { clipFace, clipGuide } from '../src/display.js'

test('Walk beam faces and guides clip at the eye and screen edges before projection', () => {
  const camera = new PerspectiveCamera(66, 1, 1, 2400)
  const { planes } = new Frustum().setFromProjectionMatrix(camera.projectionMatrix)
  const a = new Vector3(-.2, 0, -2), b = new Vector3(.2, 0, -2)
  const c = new Vector3(.2, .2, 1), d = new Vector3(-.2, .2, 1)
  assert.deepEqual(clipFace([c,d,new Vector3(0,0,2)], planes), [])
  assert.equal(clipGuide(c,d,planes), null)
  const face = clipFace([a,b,c,d],planes)
  assert.equal(face.length,4)
  const segment = clipGuide(a,d,planes)
  assert.ok(Math.abs(segment[1].z + 1) < 1e-9)
  assert.equal(d.z,1)
  const wide = clipGuide(new Vector3(-300,0,-2),new Vector3(300,0,-2),planes)
  for (const vertex of [...face,...segment,...wide]) {
    assert.ok(vertex.clone().project(camera).toArray().every(v => Math.abs(v) <= 1+1e-9))
  }
})

test('Color culling keeps partially visible geometry, ignores stale dynamic bounds and follows motion', async () => {
  const { inView } = await import('../src/display.js')
  const { BoxGeometry, DynamicDrawUsage, Frustum, Matrix4, Mesh } = await import('three')
  const box = new Mesh(new BoxGeometry(2,2,2))
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().makePerspective(-1,1,1,-1,1,100))
  for (const [x,z,expected] of [[0,5,false],[0,-10,true],[10.5,-10,true],[15,-10,false],[0,-101,true],[0,-103,false]]) {
    box.position.set(x,0,z)
    box.updateMatrixWorld()
    assert.equal(inView(box,frustum),expected)
  }
  box.geometry.attributes.position.setUsage(DynamicDrawUsage)
  assert.equal(inView(box,frustum),true)
})
