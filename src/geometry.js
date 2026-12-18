// cm, degrees. Renderer axes are room X, Z, -Y respectively.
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
    light: true,
    beam: true,
    markers: false,
    cut: false,
    mv: false,
    kv: false,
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
  return couch(s)
    .multiply(new Matrix4().makeTranslation(o.x, o.h, -o.y))
    .multiply(new Matrix4().makeRotationY(rad * o.r))
}
export const reference = (s, key) => v(0, items[key][4], 0).applyMatrix4(equipment(s, key))
export function align(s, key) {
  let o = s.objects[key]
  s.x = -o.x
  s.y = -o.y
  s.z = -o.h - items[key][4]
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
  function hit(frame, min, max, label) {
    const p = ray.clone().applyMatrix4(frame.clone().invert()).intersectBox(new Box3(min, max), v())
    if (!p) return
    let d = p.applyMatrix4(frame).distanceTo(src)
    if (d < distance) {
      distance = d
      name = label
    }
  }
  hit(couch(s), v(-26, -5, -62), v(26, 0, 166), 'Couch')
  for (let key in s.objects) {
    let [label, w, h, d] = items[key]
    if (key === 'water') h = 31
    let l = key === 'chamber' ? -2 : -w / 2
    hit(equipment(s, key), v(l, 0, -d / 2), v(l + w, h, d / 2), label)
  }
  return { distance, name }
}
