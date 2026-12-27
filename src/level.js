// Local renderer axes are (X, vertical, -Y). Opposite screw pairs move
// equally in opposite directions. Rise is in mm across a 400 mm span.
import { Matrix4, Quaternion, Vector3 } from 'three'

export const waterWidth = 41, tankFloor = 1, screwSpan = 400, maxRise = 3
export const vialCenter = [-16, 32.6, 19]
export const tilted = s => !!(s.objects.water?.riseX || s.objects.water?.riseY)

export function tankSlope(water) {
  const x = water.riseX / screwSpan, z = -water.riseY / screwSpan
  return { x, y: Math.sqrt(1 - x*x - z*z), z }
}

// Map room up, expressed in tank coordinates, back onto room up.
// The center of the inner floor stays fixed.
export function tiltFrame(water) {
  const { x, y, z } = tankSlope(water)
  const turn = new Quaternion().setFromUnitVectors(new Vector3(x,y,z), new Vector3(0,1,0))
  return new Matrix4().makeTranslation(0,tankFloor,0)
    .multiply(new Matrix4().makeRotationFromQuaternion(turn))
    .multiply(new Matrix4().makeTranslation(0,-tankFloor,0))
}

// Clip the footprint against the wet side of the floor. Heights are along
// the tank normal, so integrating over this polygon gives actual volume.
function footprint(up, height) {
  const r = waterWidth / 2, wet = []
  const corners = [[-r,-r],[-r,r],[r,r],[r,-r]].map(([x,z]) =>
    ({ x, z, h: (height - up.x*x - up.z*z) / up.y }))
  let a = corners.at(-1)
  for (const b of corners) {
    if (a.h * b.h < 0) {
      const t = a.h / (a.h - b.h)
      wet.push({ x:a.x + t*(b.x-a.x), z:a.z + t*(b.z-a.z), h:0 })
    }
    if (b.h >= 0) wet.push(b)
    a = b
  }
  return wet
}

function volume(wet) {
  const a = wet[0]
  let sum = 0
  for (let i = 2; i < wet.length; i++) {
    const b = wet[i-1], c = wet[i]
    const twiceArea = (b.z-a.z)*(c.x-a.x) - (b.x-a.x)*(c.z-a.z)
    sum += twiceArea * (a.h+b.h+c.h) / 6
  }
  return sum
}

// Vertical free-surface height above the pivot. At shallow fills the high
// corners can be dry, so solve the monotone volume equation only in that case.
export function surfaceRise(water) {
  if (!water.fill) return 0
  const up = tankSlope(water)
  let hi = water.fill * up.y
  const span = (Math.abs(up.x) + Math.abs(up.z)) * waterWidth / 2
  if (hi >= span) return hi
  let lo = -span
  const target = waterWidth ** 2 * water.fill
  for (let i = 0; i < 36; i++) {
    const mid = (lo + hi) / 2
    if (volume(footprint(up, mid)) < target) lo = mid
    else hi = mid
  }
  return hi
}

export function wetFootprint(water) {
  return water.fill ? footprint(tankSlope(water), surfaceRise(water)) : []
}
