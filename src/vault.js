import {
  Group,
  Mesh,
  BoxGeometry,
  CylinderGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector3,
} from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { floor, pairs, gantry, beamFrame, couch, equipment, rad, items, waterDepth, waterWidth } from './geometry.js'
const white = 0xe5ecf2,
  silver = 0x9baebb,
  gray = 0x647582,
  dark = 0x283847,
  black = 0x101b26,
  teal = 0x168e9b,
  aqua = 0x51ffef
const pi = Math.PI,
  half = pi / 2,
  cache = new Map()
function group(p, x = 0, y = 0, z = 0) {
  let g = new Group()
  p.add(g)
  g.position.set(x, y, z)
  return g
}
function mesh(p, kind, params, c, x, y, z, tag) {
  let key = kind + ':' + params
  if (!cache.has(key))
    cache.set(
      key,
      kind === 'cyl'
        ? new CylinderGeometry(...params)
        : kind === 'round'
          ? new RoundedBoxGeometry(...params)
          : kind === 'box'
            ? new BoxGeometry(...params)
            : kind === 'sphere'
              ? new SphereGeometry(...params)
              : new TorusGeometry(...params),
    )
  let o = new Mesh(cache.get(key), null)
  o.userData = { c, tag }
  p.add(o)
  o.position.set(x, y, z)
  return o
}
function box(p, c, x, y, z, w, h, d, r = 0, tag) {
  return mesh(p, r ? 'round' : 'box', r ? [w, h, d, r >= 5 ? 3 : 1, r] : [w, h, d], c, x, y, z, tag)
}
function cyl(p, c, x, y, z, r, h, axis = 'y', rt = r, tag) {
  let m = mesh(p, 'cyl', [rt, r, h, r > 18 ? 64 : 24], c, x, y, z, tag)
  if (axis === 'z') m.rotation.x = half
  if (axis === 'x') m.rotation.z = -half
  return m
}
function ring(p, c, x, y, z, r, t, axis = 'z') {
  let o = mesh(p, 'torus', [r, t, 8, 80], c, x, y, z)
  if (axis === 'y') o.rotation.x = half
  return o
}
const frame = (o, m) => {
  o.matrixAutoUpdate = false
  o.matrix.copy(m)
  o.matrixWorldNeedsUpdate = true
}
function room(root) {
  box(root, 0x526477, 0, floor - 1, 60, 850, 2, 950, 0, 'floor')
  let walls = []
  for (let i = 0; i < 4; i++) {
    let w = group(root)
    w.rotation.y = i * half
    let d = [300, 405, 495, 405][i]
    walls.push([w, d])
    box(w, 0x273648, 0, 55, -d - 3, 1000, 420, 5)
    for (let j = -6; j <= 6; j++) {
      let x = j * 85
      box(w, 0x485b70, x, 53, -d, 84.4, 350, 1)
      box(w, 0x34465a, x, -70, -d + 1, 84.5, 99, 2)
      box(w, dark, x, -124, -d + 2, 85, 11, 3)
      box(w, 0xabbecb, x, 151, -d + 1, 85, 2, 2)
      if (Math.abs(j) % 3 === 2) {
        box(w, dark, x, 55, -d + 1, 6, 142, 2)
        box(w, 0xe0faff, x, 56, -d + 2.1, 2.8, 136, 0.4, 0, 'lit')
      }
    }
    box(w, black, 0, 0, -d + 3, 12, 23, 5, 1)
    box(w, 0x48ff99, 0, 0, -d + 6, 6, 1.2, 1, 0, 'lit')
    box(w, 0x48ff99, 0, 0, -d + 6, 1.2, 6, 1, 0, 'lit')
  }
  // Rotating base and flush tracks
  cyl(root, 0x283847, 0, floor + 0.2, 0, 178, 0.6)
  cyl(root, 0x677988, 0, floor + 0.55, 0, 176, 0.4)
  cyl(root, 0x516172, 0, floor + 0.8, 0, 173, 0.3)
  for (let r of [132, 133, 164, 170])
    ring(root, r === 133 ? silver : dark, 0, floor + 1, 0, r, 0.26, 'y')
  for (let i = 0; i < 120; i++) {
    let a = group(root)
    a.rotation.y = (i * pi) / 60
    box(a, i % 5 ? gray : silver, 0, floor + 1.1, 167, 0.45, 0.1, i % 5 ? 1.7 : 4)
  }
  return walls
}
function accelerator(root) {
  let back = group(root)
  box(back, dark, 0, -119, -156, 171, 20, 118, 6)
  box(back, silver, 0, -45, -162, 164, 142, 98, 16)
  box(back, white, 0, 0, -175, 155, 194, 81, 24)
  for (let sign of [-1, 1]) {
    box(back, gray, sign * 80, -62, -162, 5, 70, 69, 2)
    for (let i = 0; i < 12; i++) box(back, dark, sign * 83, -90 + i * 3, -160, 1, 1.2, 49)
  }
  cyl(back, dark, 0, 0, -132, 105, 31, 'z')
  let g = group(root)
  cyl(g, gray, 0, 0, -111, 112, 30, 'z', 115)
  cyl(g, white, 0, 0, -93, 115, 9, 'z', 114)
  cyl(g, silver, 0, 0, -87, 114, 4, 'z', 111)
  cyl(g, white, 0, 0, -83, 111, 5, 'z', 106)
  cyl(g, dark, 0, 0, -80, 93, 2, 'z')
  ring(g, 0x37d4cf, 0, 0, -78.6, 92, 1)
  cyl(g, 0x546979, 0, 0, -78, 89, 3, 'z', 87)
  cyl(g, 0x364958, 0, 0, -76, 79, 3, 'z')
  cyl(g, 0x213443, 0, 0, -74, 60, 3, 'z')
  ring(g, gray, 0, 0, -72, 53, 0.6)
  for (let i = 0; i < 72; i++) {
    let a = group(g)
    a.rotation.z = (i * pi) / 36
    box(a, i % 3 ? silver : dark, 0, 100, -80.1, i % 3 ? 0.43 : 1, 0.5 + (i % 3 ? 2 : 5), 1)
  }
  // Counterweight and service covers
  box(g, silver, 0, -86, -75, 74, 38, 27, 10)
  box(g, white, 0, -84, -70, 67, 35, 28, 8)
  box(g, gray, 0, -85, -55, 45, 12, 3, 1)
  for (let k = -1; k <= 1; k++) box(g, black, 0, -85 + k * 3, -53, 39, 1, 1)
  // Overhead arm with separate treatment head and an independently rotating lower collimator
  box(g, silver, 0, 73, -60, 78, 81, 52, 15)
  box(g, white, 0, 93, -38, 80, 53, 130, 15)
  box(g, 0xb8c7d1, 0, 83, -22, 81, 39, 100, 12)
  box(g, dark, 0, 79, -23, 79, 36, 96, 10)
  box(g, white, 0, 98, -13, 82, 42, 102, 14)
  box(g, white, 0, 90, 1, 82, 52, 78, 14)
  box(g, silver, 0, 83, 1, 83, 40, 79, 12)
  box(g, white, 0, 85, 2, 83.4, 38, 79, 12)
  box(g, dark, 0, 89, 40.8, 49, 20, 3, 1.4)
  box(g, 0x121f2a, 0, 89, 42.4, 45, 17, 0.7)
  box(g, aqua, 0, 76.7, 41.7, 33, 0.9, 0.6, 0, 'lit')
  for (let s of [-1, 1]) {
    box(g, dark, s * 41.6, 87, 1, 1.5, 17, 34, 0.7)
    box(g, teal, s * 42.45, 87, 1, 0.4, 14, 31)
    for (let j = 0; j < 7; j++) box(g, silver, s * 42.7, 87, -10 + j * 3.3, 0.4, 9, 0.65)
    for (let j = 0; j < 10; j++) box(g, gray, s * 40, 96, -47 + j * 2, 0.7, 11, 0.85)
    cyl(g, dark, s * 30, 84, 40, 2, 2, 'z')
  }
  // Small display elements
  for (let j = 0; j < 3; j++) {
    box(g, aqua, -14 + j * 14, 91, 42.9, 8, 1, 0.2, 0, 'lit')
    box(g, silver, -14 + j * 14, 86, 42.9, 5, 1.1, 0.2)
  }
  cyl(g, dark, 0, 67, 0, 34, 8, 'y', 38)
  cyl(g, silver, 0, 63, 0, 33, 4)
  let housing = g.children.slice(g.children.findIndex((a) => a.position.y === 73))
  let col = group(root)
  cyl(col, white, 0, 58, 0, 30, 8, 'y', 33)
  cyl(col, gray, 0, 53, 0, 28, 3)
  cyl(col, black, 0, 50, 0, 26, 4)
  cyl(col, 0x8b9ca4, 0, 48, 0, 22, 1)
  box(col, black, 0, 47.3, 0, 21, 0.8, 21)
  for (let j = 0; j < 36; j++) {
    let a = group(col)
    a.rotation.y = (j * pi) / 18
    box(a, j === 0 ? teal : gray, 0, 57, 31.5, j === 0 ? 2.7 : 0.65, j % 3 ? 2 : 5, 1)
  }
  let lamp = box(col, 0xffedaf, 0, 46.8, 0, 5, 0.2, 5, 0, 'lit')
  let internals = group(root)
  // Divergent scaling is defined at each idealized device midplane.
  let jaws = ['y1', 'y2', 'x1', 'x2'].map((key, i) => {
    let along = i > 1,
      d = along ? 36 : 29,
      side = i % 2 ? 1 : -1
    let part = box(
      internals,
      along ? 0x7491a8 : 0xb4cadd,
      0,
      100 - d,
      0,
      along ? 12 : 32,
      5,
      along ? 32 : 12,
      0.3,
    )
    return (s) => {
      part.position[along ? 'x' : 'z'] = (along ? 1 : -1) * ((s[key] * d) / 100 + side * 6)
    }
  })
  let leaves = pairs.flatMap(([a, b], i) =>
    [0, 1].map((j) => {
      let part = box(
        internals,
        j ? 0x6acbc2 : 0xd4b87e,
        0,
        57,
        -(a + b) * 0.215,
        12,
        5,
        (b - a) * 0.43 - 0.015,
      )
      return (s) => {
        part.position.x = s.leaves[i][j] * 0.43 + (j ? 6 : -6)
      }
    }),
  )
  function cut(s) {
    col.visible = !s.cut
    for (let o of housing) o.visible = !s.cut
    internals.visible = !!s.cut
    if (s.cut) {
      frame(internals, beamFrame(s))
      for (let set of [...jaws, ...leaves]) set(s)
    }
  }
  return { g, col, lamp, cut }
}
function imager(g, kind) {
  let tube = kind === 'tube',
    mv = kind === 'mv'
  let p = group(g)
  p.rotation.z = mv ? 0 : tube ? -half : half
  let x = tube ? 100 : 50
  box(p, gray, 0, -75, -71, 28, 31, 18, 5)
  let rail = group(p)
  box(rail, dark, 0, -78, -46, 13, 15, 54, 4)
  box(rail, silver, 0, -78, -49, 15, 16, 42, 3)
  let slide = group(p)
  box(slide, white, 0, -78, -22, 12, 12, 49, 3)
  cyl(slide, gray, 0, -78, -4, 9, 15, 'x')
  cyl(slide, dark, 0, -78, -4, 6, 16, 'x')
  box(slide, silver, 0, (-78 - x) / 2, -4, 11, Math.abs(78 - x), 11, 3)
  if (tube) {
    box(slide, white, 0, -107, 0, 34, 24, 37, 7)
    box(slide, dark, 0, -95, 0, 26, 6, 24, 2)
    cyl(slide, gray, 0, -91, 0, 9, 5)
    box(slide, black, 0, -88, 0, 12, 2, 12)
  } else {
    box(slide, gray, 0, -57, 0, 51, 9, 47, 4)
    box(slide, white, 0, -53.5, 0, 55, 7, 51, 3)
    box(slide, black, 0, -50, 0, 47, 0.5, 43)
    box(slide, 0x394b5c, 0, -49.7, 0, 44, 0.3, 40)
    box(slide, teal, 0, -53, 25.5, 26, 1.4, 0.5)
  }
  return (t) => {
    slide.position.z = -49 * (1 - t)
    rail.position.z = -21 * (1 - t)
    slide.position.y = (tube ? 9 : -14) * (1 - t)
  }
}
function table(root) {
  let lower = group(root),
    lift = group(lower),
    top = group(root)
  cyl(lower, dark, 0, -126, 115, 40, 6)
  box(lower, silver, 0, -119, 115, 64, 13, 71, 6)
  box(lower, white, 0, -99, 115, 54, 38, 57, 8)
  box(lower, gray, 0, -80, 115, 51, 5, 54, 2)
  let stem = box(lower, 0x869aa9, 0, 0, 115, 43, 1, 47)
  box(lift, dark, 0, -25, 115, 47, 24, 56, 4)
  box(lift, white, 0, -18, 115, 56, 21, 68, 6)
  box(lift, gray, 0, -8, 115, 51, 6, 65, 2)
  for (let s of [-1, 1]) {
    box(lift, dark, s * 28, -17, 115, 2, 10, 41, 0.9)
    box(lift, teal, s * 29, -17, 115, 0.8, 7, 19)
    for (let i = 0; i < 4; i++) box(lift, silver, s * 29.2, -17, 126 + i * 2, 0.85, 3, 0.8)
  }
  box(top, 0x111c27, 0, -2.6, 52, 52, 4.8, 228, 1.7)
  box(top, 0x324352, 0, -0.45, 52, 51.8, 0.9, 227, 0.4)
  for (let s of [-1, 1]) {
    box(top, silver, s * 26, -2, 77, 0.25, 1.4, 170)
    for (let j = 0; j < 16; j++) box(top, black, s * 26.2, -2, 5 + j * 10, 0.3, 1, 2.8)
    box(top, teal, s * 24, 0.01, 58, 0.3, 0.05, 204)
  }
  return (s) => {
    lower.rotation.y = s.rot * rad
    lift.position.y = s.z
    stem.scale.y = s.z + 65
    stem.position.y = -80 + stem.scale.y / 2
    frame(top, couch(s))
  }
}
function equipmentModels(root) {
  let models = {}
  for (let key in items) models[key] = group(root)
  let { slabs, bb, chamber, water, ruler } = models
  for (let j = 0; j < 5; j++) {
    box(slabs, j % 2 ? 0xc6d9e2 : 0xe8eef1, 0, 1 + j * 2, 0, 30, 1.99, 30, 0.19, 'target')
    box(slabs, teal, 0, 1 + j * 2, 15, 0.3, 1.8, 0.08)
  }
  box(bb, 0x8daabc, 0, 5, 0, 10, 10, 10, 0.4, 'glass')
  mesh(bb, 'sphere', [0.45, 16, 12], 0xb0bac4, 0, 5, 0)
  for (let j = 0; j < 2; j++) {
    let a = group(bb, 0, 5, 0)
    a.rotation.y = j * half
    box(a, dark, 0, 0, 5, 0.07, 9, 0.05)
    box(a, dark, 0, 0, 5, 9, 0.07, 0.05)
  }
  box(water, white, 0, 0.5, 0, 42, 1, 42)
  box(water, 0x42c4e3, 0, items.water[4] - waterDepth / 2, 0, waterWidth, waterDepth, waterWidth, 0, 'water')
  for (let s of [-1, 1]) {
    box(water, silver, s * 20.8, 16, s * 20.8, 0.6, 32, 0.6)
    box(water, silver, s * 20.8, 16, -s * 20.8, 0.6, 32, 0.6)
    box(water, white, s * 20.8, 31.7, 0, 0.6, 0.6, 42)
    box(water, white, 0, 31.7, s * 20.8, 42, 0.6, 0.6)
    for (let j = 0; j < 30; j++)
      box(water, black, 18, 1 + j, s * 20.55, j % 5 ? 0.7 : 1.5, 0.12, 0.1)
  }
  cyl(chamber, black, 0, 0.4, 0, 0.32, 4, 'x')
  cyl(chamber, white, 5, 0.4, 0, 0.4, 6, 'x')
  cyl(chamber, teal, 2, 0.4, 0, 0.42, 0.5, 'x')
  cyl(chamber, dark, 11.5, 0.4, 0, 0.16, 7, 'x')
  box(ruler, 0xffce61, 0, 0.15, 0, 30, 0.3, 3, 0, 'target')
  for (let i = 0; i < 301; i++)
    box(ruler, black, -15 + i * 0.1, 0.31, -1, 0.034, 0.025, i % 10 ? (i % 5 ? 0.5 : 0.8) : 1.5)
  return models
}
export function createVault() {
  let root = new Group(),
    walls = room(root),
    { g, col, lamp, cut } = accelerator(root)
  let mv = imager(g, 'mv'),
    tube = imager(g, 'tube'),
    panel = imager(g, 'panel')
  let setup = group(root),
    updateTable = table(setup),
    models = equipmentModels(setup)
  return {
    root,
    setup,
    update(s, eye, m, k) {
      for (let [w, d] of walls)
        w.visible = eye.clone().applyAxisAngle(new Vector3(0, 1, 0), -w.rotation.y).z > -d
      cut(s)
      frame(g, gantry(s))
      frame(col, beamFrame(s))
      lamp.visible = s.light
      lamp.scale.set(((s.x2 - s.x1) * 0.532) / 5, 1, ((s.y2 - s.y1) * 0.532) / 5)
      lamp.position.set((s.x2 + s.x1) * 0.266, 46.8, -(s.y2 + s.y1) * 0.266)
      mv(m)
      tube(k)
      panel(k)
      updateTable(s)
      for (let key in models) {
        models[key].visible = !!s.objects[key]
        if (s.objects[key]) frame(models[key], equipment(s, key))
      }
      root.updateMatrixWorld(true)
    },
  }
}
