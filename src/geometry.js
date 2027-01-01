// cm, degrees. Renderer axes are room X, Z, -Y respectively.
import { tankFloor, waterWidth, tilted, tiltFrame, surfaceRise } from './level.js'
import { Vector3, Matrix4, Box3, Ray } from 'three'
export const rad = Math.PI / 180,
  SAD = 100,
  floor = -129.5
export const items = {
  slabs: ['Solid water', 30, 10, 30, 10],
  water: ['Water phantom', 42, 32, 42, 31],
  chamber: ['Farmer chamber', 17, 0.8, 0.8, 0.4],
  bb: ['Ball-bearing phantom', 10, 10, 10, 5],
  ruler: ['Ruler', 30, 0.3, 3, 0.3],
}
// Count travels with the kit even when it is on the rack or cart.
export const slabCount = s => s.slabCount ?? 5
export const refHeight = (s,key) => key==='slabs' ? 2*slabCount(s) : items[key][4]
export function slabLimit(s) {
  const base = s.objects.slabs?.h ?? 0
  const top = base+refHeight(s,'slabs')
  const supportsTool = ['ruler','chamber'].some(k=>s.objects[k]?.h===top)
  return Math.min(10,Math.floor(((supportsTool?59:60)-base)/2))
}
export function setSlabs(s,count) {
  if (!s.objects.slabs || !Number.isInteger(count) || count<1 || count>slabLimit(s)) return false
  const top = s.objects.slabs.h+refHeight(s,'slabs')
  for (const key of ['ruler','chamber']) {
    const tool=s.objects[key]
    if (tool?.h===top) tool.h=s.objects.slabs.h+count*2
  }
  s.slabCount=count
  return true
}
// Inner water volume, excluding the rim and the 1 cm tank floor.
export { waterWidth }
export const waterDepth = 30
export const pairs = Array.from({ length: 60 }, (_, i) => {
  let y = i < 10 ? i - 20 : i < 50 ? (i - 30) / 2 : i - 40
  return [y, y + (i < 10 || i >= 50 ? 1 : 0.5)]
})
export function initial() {
  return {
    g: 0,
    c: 0,
    rot: 0,
    x: 0,
    y: 0,
    z: -10,
    x1: -5,
    x2: 5,
    y1: -5,
    y2: 5,
    leaves: pairs.map(() => [-20, 20]),
    pair: 30,
    laser: true,
    laserMm: { x: 0, y: 0, z: 0 },
    light: true,
    beam: true,
    markers: false,
    cut: false,
    mv: false,
    kv: false,
    carried: {},
    objects: { slabs: { x: 0, y: 0, h: 0, r: 0 } },
    active: 'slabs',
  }
}
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export function aperture(s) {
  return pairs
    .map(([a, b], i) => [
      Math.max(s.x1, s.leaves[i][0]),
      Math.min(s.x2, s.leaves[i][1]),
      Math.max(s.y1, a),
      Math.min(s.y2, b),
    ])
    .filter(([l, r, a, b]) => l < r && a < b)
}
const v = (...p) => new Vector3(...p)
export const gantry = (s) => new Matrix4().makeRotationZ(-rad * s.g)
export const beamFrame = (s) => gantry(s).multiply(new Matrix4().makeRotationY(-rad * s.c))
export const couch = (s) =>
  new Matrix4().makeRotationY(rad * s.rot).multiply(new Matrix4().makeTranslation(s.x, s.z, -s.y))
export const equipment = (s, key) => {
  let o = s.objects[key]
  if (key === 'chamber' && o.mounted && tilted(s))
    return equipment(s, 'water').multiply(new Matrix4().makeTranslation(0, o.h - s.objects.water.h, 0))
  const frame = couch(s)
    .multiply(new Matrix4().makeTranslation(o.x, o.h, -o.y))
    .multiply(new Matrix4().makeRotationY(rad * o.r))
  return key === 'water' && tilted(s) ? frame.multiply(tiltFrame(o)) : frame
}
export const tankExercise = s => s.objects.water?.fill != null
export const waterFill = s => s.objects.water ? s.objects.water.fill ?? waterDepth : 0
export function reference(s, key) {
  const frame = equipment(s, key)
  if (key !== 'water') return v(0, refHeight(s,key), 0).applyMatrix4(frame)
  const point = v(0, tankFloor, 0).applyMatrix4(frame)
  point.y += tilted(s) ? surfaceRise(s.objects.water) : waterFill(s)
  return point
}

export function align(s, key) {
  const o = s.objects[key]
  if (tilted(s) && (key === 'water' || (key === 'chamber' && o.mounted))) {
    const p = reference(s, key).applyMatrix4(couch(s).invert())
    s.x = -p.x
    s.y = p.z
    s.z = -p.y
    return
  }
  s.x = -o.x
  s.y = -o.y
  s.z = -o.h - (key === 'water' ? tankFloor + waterFill(s) : refHeight(s,key))
}
export function source(s) {
  return v(0, SAD, 0).applyMatrix4(gantry(s))
}
// First CAX entry in idealized rectangular setup volumes. The tank reference is the water surface.
export function measure(s) {
  let src = source(s)
  if (Math.abs(src.x) < 1e-10) src.x = 0
  if (Math.abs(src.y) < 1e-10) src.y = 0
  let ray = new Ray(src, src.clone().normalize().negate()),
    distance = Infinity,
    name = ''
  function hit(frame, min, max, label, ceiling = Infinity) {
    const p = ray.clone().applyMatrix4(frame.clone().invert()).intersectBox(new Box3(min, max), v())
    if (!p) return
    p.applyMatrix4(frame)
    if (p.y > ceiling) {
      if (ray.direction.y >= 0) return
      ray.at((ceiling - src.y) / ray.direction.y, p)
      if (!new Box3(min, max).containsPoint(p.clone().applyMatrix4(frame.clone().invert()))) return
    }
    let d = p.distanceTo(src)
    if (d < distance) {
      distance = d
      name = label
    }
  }
  hit(couch(s), v(-26, -5, -62), v(26, 0, 166), 'Couch')
  for (let key in s.objects) {
    let [label, w, h, d] = items[key]
    if (key==='slabs') h = refHeight(s,key)
    if (key === 'water') {
      h = tankFloor + waterFill(s)
      if (tilted(s)) {
        const frame = equipment(s, key)
        const min = v(-w/2, 0, -d/2)
        hit(frame, min, v(w/2, tankFloor, d/2), label)
        if (waterFill(s)) hit(frame, min, v(w/2, items.water[2], d/2), label, reference(s, key).y)
        continue
      }
    }
    let l = key === 'chamber' ? -2 : -w / 2
    hit(equipment(s, key), v(l, 0, -d / 2), v(l + w, h, d / 2), label)
  }
  return { distance, name }
}

// The depth exercise uses a vertical central axis. All poses share the couch frame.
export function setWaterDepth(s, depth) {
  if (tilted(s)) return
  const surface = s.objects.water.h + tankFloor + waterFill(s)
  s.objects.chamber.h = surface - clamp(depth, 0, waterFill(s)) - items.chamber[4]
}

function placeTank(s) {
  delete s.carried.water
  s.g = 0
  s.objects = { water: { x: 0, y: 0, h: 0, r: 0 } }
  align(s, 'water')
}

export function setupWaterScan(s) {
  placeTank(s)
  delete s.carried.chamber
  s.objects.chamber = { x: 0, y: 0, h: 0, r: 0 }
  s.active = 'chamber'
  setWaterDepth(s, 5)
}

// In the assembly exercise, the carriage moves independently of the water level.
export function setupTank(s) {
  placeTank(s)
  s.active = 'water'
  s.refDrift = 0
  Object.assign(s.objects.water, { fill: 0, riseX: 0, riseY: 0 })
  s.z -= 5
}

export function mountChamber(s) {
  delete s.carried.chamber
  const { x, y, h, r } = s.objects.water
  s.objects.chamber = { x, y, h: h + items.water[4] - 5 - items.chamber[4], r,
    mounted: true, connected: false }
}

// Tank edits carry the assembly. Moving the chamber off the rail releases the plug.
export function updateMount(s, lift = 0) {
  const { water, chamber } = s.objects
  if (water?.fill == null || !chamber?.mounted) return
  if (s.active === 'water') {
    Object.assign(chamber, { x: water.x, y: water.y, r: water.r, h: chamber.h + lift })
  }
  const height = chamber.h + items.chamber[4] - water.h
  if (height < tankFloor - 1e-9 || height > items.water[4] + 1e-9 ||
      ['x', 'y', 'r'].some(k => chamber[k] !== water[k])) {
    chamber.mounted = chamber.connected = false
  }
}

export function waterSetup(s) {
  if (!s.objects.water || !s.objects.chamber) return null
  const fill = waterFill(s)
  const surface = reference(s, 'water')
  const center = reference(s, 'chamber')
  const toTank = equipment(s, 'water').invert()
  const local = center.clone().applyMatrix4(toTank)
  function overWater(p) {
    return Math.max(Math.abs(p.x), Math.abs(p.z)) <= waterWidth / 2 + 1e-9
  }
  const vertical = s.g % 360 === 0
  const entry = v(0, surface.y, 0).applyMatrix4(toTank)
  const depth = fill && overWater(local) ? surface.y - center.y : null
  return {
    vertical,
    ssd: fill && vertical && overWater(entry) && entry.y >= tankFloor - 1e-9 ? SAD - surface.y : null,
    offset: vertical ? Math.hypot(center.x, center.z) : null,
    depth,
    submerged: depth != null && depth >= -1e-9 && local.y >= tankFloor - 1e-9,
    center,
    surface,
  }
}

// QA controls and residuals use room millimeters. Rendering uses (X, Z, -Y) cm.
export function laserIntersection(s) {
  const { x, y, z } = s.laserMm
  return v(x / 10, z / 10, -y / 10)
}

export function laserCheck(s) {
  if (!s.objects.bb) return null
  const center = reference(s, 'bb')
  const ball = [center.x * 10, -center.z * 10, center.y * 10]
  const { x, y, z } = s.laserMm
  const laser = [x, y, z]
  const residual = laser.map((value, i) => value - ball[i])
  return { ball, laser, residual, distance: Math.hypot(...residual) }
}

// Two independent perturbations give the same initial laser-minus-ball vector.
export function setupLaserQA(s, example = 'baseline') {
  delete s.carried.bb
  s.objects = { bb: { x: 0, y: 0, h: 0, r: 0 } }
  s.active = 'bb'
  s.rot = 0
  align(s, 'bb')
  Object.assign(s, { laser: true, beam: false, light: false, markers: false, cut: false })
  s.laserMm = { x: 0, y: 0, z: 0 }
  if (example === 'laser') s.laserMm = { x: 3, y: -4, z: 0 }
  if (example === 'couch') {
    s.x = -0.3
    s.y = 0.4
  }
}

// Ten modeled indexing slots on each rail. Positive local renderer Z runs
// toward the foot of the table, opposite the equipment Y coordinate.
export const railSlots = Array.from({length:10},(_,i)=>5+10*i)
export function indexTank(s,slot) {
  if (!tankExercise(s) || (slot !== 0 && !railSlots.includes(slot))) return false
  s.active = 'water'
  s.objects.water.y = slot ? -slot : 0
  updateMount(s)
  return true
}
