import test from 'node:test'
import assert from 'node:assert/strict'
import { Vector3 } from 'three'
import { initial, setupTank, mountChamber, equipment, measure, waterSetup, align, setWaterDepth } from '../src/geometry.js'
import { sample, expose } from '../src/dosimetry.js'
import { lightMaskKey } from '../src/display.js'
import { surfaceRise } from '../src/level.js'
import { createVault } from '../src/vault.js'

const near = (a,b,tol=1e-8) => assert.ok(Math.abs(a-b) < tol, a + ' ≠ ' + b)
function assembly() {
  const s = initial()
  setupTank(s)
  s.objects.water.fill = 30
  mountChamber(s)
  s.objects.chamber.connected = true
  align(s,'water')
  return s
}

test('Paired screw heights rotate a mounted chamber around the floor with the tank and couch', () => {
  const s = assembly()
  s.rot = 30
  const { water, chamber } = s.objects
  water.r = chamber.r = 60
  const before = lightMaskKey(s)
  Object.assign(water, { riseX:2.4, riseY:-1.8 })
  assert.notEqual(lightMaskKey(s), before)
  const frame = equipment(s,'water')
  const height = (x,y) => new Vector3(x,1,-y).applyMatrix4(frame).y
  near(height(20,0)-height(-20,0), 0.24)
  near(height(0,20)-height(0,-20), -0.18)
  const { center, ssd, depth, offset } = waterSetup(s)
  // The 25 cm arm leans opposite the rise, then turns through 90 degrees.
  const cosine = Math.sqrt(1-(3/400)**2)
  near(center.x, -25*1.8/400)
  near(center.z, 25*2.4/400)
  near(offset, 0.1875)
  near(ssd, 130 - 30*cosine)
  near(depth, 5*cosine)
  near(measure(s).distance, ssd)
  assert.match(sample(s,waterSetup(s)).error, /Level/)
  assert.match(expose(s,waterSetup(s),100).error, /Level/)
  setWaterDepth(s, 10)
  near(waterSetup(s).depth, depth)
  align(s,'chamber')
  near(waterSetup(s).center.length(),0)
  assert.match(sample(s,waterSetup(s)).error, /Level/)
  Object.assign(water, { riseX:0, riseY:0 })
  align(s,'water')
  assert.equal(sample(s,waterSetup(s)).reading,220)
})

test('At a shallow fill one wet wedge conserves volume and the dry edge exposes the floor', () => {
  const s = assembly()
  const { water } = s.objects
  Object.assign(water, { fill:0.1, riseX:3 })
  const sine = 3/400, cosine = Math.sqrt(1-sine**2)
  // One-axis tilt gives a triangular cross-section of area 41 × 0.1 cm².
  const height = Math.sqrt(2*41*0.1*sine*cosine) - 20.5*sine
  near(surfaceRise(water), height)
  near(waterSetup(s).ssd, 130-height)
  s.x = -19
  assert.equal(waterSetup(s).ssd, null)
  near(measure(s).distance, 130-19*sine/cosine)
  s.x = 19
  near(measure(s).distance, 130-height)
  water.fill = 0
  assert.equal(waterSetup(s).ssd, null)
  near(measure(s).distance, 130+19*sine/cosine)
})

test('The shared water mesh stays horizontal and conserves volume across repeated tilt and fill changes', () => {
  const scene = createVault(), s = assembly()
  s.rot = 54
  let geometry
  for (const fill of [30,0.1,0.2,0.3,15.2,30]) {
    for (const riseY of [-3,0,3]) {
      Object.assign(s.objects.water, {fill,riseX:3,riseY})
      const before = structuredClone(s)
      scene.update(s,new Vector3(200,30,20),0,0)
      let water
      scene.root.traverseVisible(o => { if (o.userData.tag === 'water') water = o })
      geometry ??= water.geometry
      assert.equal(water.geometry, geometry)
      const { position } = geometry.attributes
      const surface = waterSetup(s).surface.y
      let volume = 0
      for (let i=0; i<position.count; i+=3) {
        const [a,b,c] = [0,1,2].map(j => new Vector3().fromBufferAttribute(position, i+j))
        for (const p of [a,b,c]) {
          if (p.y > 1) near(p.clone().applyMatrix4(water.matrixWorld).y, surface, 2e-6)
        }
        volume += a.dot(b.cross(c))/6
      }
      near(volume, 41*41*fill, 0.003)
      assert.deepEqual(s,before)
      const version = position.version
      scene.update(s,new Vector3(-100,10,50),0,0)
      assert.equal(position.version,version)
    }
  }
})
