import { finishFor } from './finishes.js'
import { buildCart } from './cart.js'
import { lettering } from './signs.js'
import { landscape } from './interior.js'
import { buildMaze, buildWing, buildSafety } from './wing.js'
import { doorX, throughMaze } from './route.js'
import { pendantMount } from './pendant.js'
import { detectorHeight } from './detector.js'
import {
  Group,
  Mesh,
  BoxGeometry,
  BufferGeometry,
  BufferAttribute,
  DynamicDrawUsage,
  CylinderGeometry,
  SphereGeometry,
  TorusGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
} from 'three'
import { tankFloor, tilted, wetFootprint, tankSlope, vialCenter } from './level.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { floor, pairs, gantry, beamFrame, couch, equipment, rad, items, slabCount, railSlots, waterDepth, waterWidth, tankExercise, waterFill } from './geometry.js'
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
  o.userData = { c, tag:tag ?? finishFor(c) }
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
// Bake only static markings into their parent's frame. Keep material groups separate.
function batchMarks(parent, start) {
  const groups = new Map()
  for (const child of parent.children.slice(start)) {
    child.updateMatrixWorld(true)
    child.traverse(o => {
      if (!o.isMesh) return
      const { c, tag } = o.userData
      const key = c + (tag ?? "") + (o.geometry.index ? "i" : "v")
      if (!groups.has(key)) groups.set(key,{c,tag,parts:[]})
      groups.get(key).parts.push(o.geometry.clone().deleteAttribute("uv").applyMatrix4(o.matrixWorld))
    })
    child.removeFromParent()
  }
  for (const {c,tag,parts} of groups.values()) {
    const marks = new Mesh(mergeGeometries(parts), null)
    marks.userData = {c,tag}
    parent.add(marks)
  }
}
function room(root) {
  box(root, 0x99b0ba, -30, floor - 1, 97, 880, 2, 975, 0, 'floor')
  const ceiling = group(root)
  box(ceiling, 0xe6eff4, -30, 212, 97, 872, 8, 968)
  for (let x = -4; x <= 3; x++) {
    box(ceiling, gray, x*108, 207, 97, 1, 2, 968)
    box(ceiling, gray, -30, 207, 97+x*108, 872, 2, 1)
    for (let z of [-224, -10, 204, 418]) {
      box(ceiling, silver, x*108+45, 206, z, 42, 3, 95)
      box(ceiling, 0xffffff, x*108+45, 204, z, 38, 2, 91, 0, 'fixture')
    }
  }
  batchMarks(ceiling, 0)
  let door, beacon, entrance
  let walls = []
  for (let i = 0; i < 4; i++) {
    let w = group(root)
    w.rotation.y = i * half
    let d = [385, 465, 580, 405][i]
    walls.push([w, d])
    if (i === 3) {
      box(w,0x273648,-186.25,55,-d-3,627.5,420,5)
      box(w,0x273648,448.75,55,-d-3,302.5,420,5)
    } else box(w, 0x273648, 0, 55, -d - 3, 1250, 420, 5)
    for (let j = -7; j <= 7; j++) {
      let x = j * 85
      const alcove = i === 3 && (j === 2 || j === 3)
      if (alcove) {
        box(w, 0xb0c5d2, x, 166, -d, 85, 120, 1)
        continue
      }
      box(w, 0xc2d2da, x, 53, -d, 84.4, 350, 1)
      box(w, 0x7d9dad, x, -70, -d + 1, 84.5, 99, 2)
      box(w, dark, x, -124, -d + 2, 85, 11, 3)
      box(w, 0xabbecb, x, 151, -d + 1, 85, 2, 2)
      box(w, silver, x, -19, -d + 2, 85, 3, 2)
      box(w, teal, x, 105, -d + 1, 85, 5, 1)
      if (Math.abs(j) % 3 === 2) {
        box(w, dark, x, 55, -d + 1, 6, 142, 2)
        box(w, 0xe0faff, x, 56, -d + 2.1, 2.8, 136, 0.4, 0, 'lit')
      }
    }
    // A ribbed timber recess frames the gantry against the end wall.
    if (i===0) {
      box(w,dark,0,14,-d+5,316,302,6)
      for (let j=-13;j<=13;j++) {
        box(w,j%3?0xc5936b:0xd3a579,j*11,16,-d+10,8,293,6)
      }
      for (const side of [-1,1]) {
        box(w,white,side*153,13,-d+10,6,298,6)
        box(w,0xfff3d9,side*148,13,-d+13,3,293,3,0,'fixture')
      }
      box(w,dark,0,146,-d+14,180,23,4)
      const name=group(w,0,146,-d+17)
      name.rotation.y=half
      lettering(name,[['01  VAULT',0,0,0,2.35]])
    }
    // A recessed linear fixture above the wall panels.
    box(w,dark,0,184,-d+5,1160,10,8)
    box(w,0xfff3d9,0,181,-d+10,1160,4,3,0,'fixture')
    // High level air return, recessed utility sockets and a cable rail.
    for (const x of [-85,85]) {
      box(w, dark, x, 125, -d+2, 57, 16, 2)
      for (let slot=-2; slot<=2; slot++) box(w, gray, x,125+slot*3,-d+3,55,1,1)
      box(w, white, x,-48,-d+3,26,10,2)
      for (let j=-1;j<=1;j++) box(w, dark, x+8*j,-48,-d+4,5,6,2)
    }
    if (i === 0 || i === 2) {
      for (const x of [-310,-255,-200]) {
        box(w, 0x273746, x,-83,-d+29,55,92,54)
        for (const y of [-106,-72,-48]) {
          box(w, y===-48 ? silver : 0x71899d, x,y,-d+57,54,y===-106?42:22,2)
          box(w, black,x,y+6,-d+59,23,2,3)
        }
        box(w,white,x,-35,-d+31,55,4,60)
        box(w,dark,x,40,-d+4,53,80,6)
        box(w,0x678a91,x,40,-d+9,52,78,5)
        box(w,silver,x,8,-d+13,24,2,3)
      }
      for (let j=0;j<6;j++) {
        const x = -302+j*6
        box(w,silver,x,-28,-d+36,5,12,19)
        box(w,j%2 ? teal : dark,x,-26,-d+46,4,5,2)
      }
      box(w,0xfff3d9,-255,-2,-d+11,162,2,7,0,'fixture')
      box(w,black,-238,-31,-d+24,9,8,16)
      box(w,dark,-238,-8,-d+19,42,29,4)
      box(w,0x173543,-238,-8,-d+22,39,26,2)
      for (let j=0;j<4;j++) box(w,teal,-248+j*2,-2-j*4,-d+24,12+j*4,1,1)
    }
    batchMarks(w, 0)
    if (i===3) landscape(w,{box,cyl,group,batchMarks},-233,41,-d+10,0,212)
    if (i === 3) {
      entrance = group(w)
      box(entrance, black,212.5,-12,-d+1,172,236,2)
      box(entrance, silver,212.5,108,-d+5,185,9,12)
      door = group(entrance,0,0,-d+9)
      box(door,dark,212.5,-12,0,170,232,8)
      box(door,0x8ba5b5,212.5,-10,5,165,220,2)
      box(door,teal,212.5,42,7,165,10,2)
      box(door,gray,212.5,-97,7,165,46,2)
      box(door,black,145,-13,9,5,42,5,1)
      box(entrance,dark,212.5,123,-d+4,48,14,8)
      beacon = box(entrance,aqua,212.5,123,-d+9,40,7,2,0,'lit')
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
  const ticks = root.children.length
  for (let i = 0; i < 120; i++) {
    let a = group(root)
    a.rotation.y = (i * pi) / 60
    box(a, i % 5 ? gray : silver, 0, floor + 1.1, 167, 0.45, 0.1, i % 5 ? 1.7 : 4)
  }
  batchMarks(root, ticks)
  return (eye, open, department) => {
    entrance.visible = !department
    // From the maze you can still look up through the vault opening.
    ceiling.visible = eye.y < 203 && (department ||
      (eye.x > -465 && eye.x < 405 && eye.z > -385 && eye.z < 580))
    for (const [w,d] of walls)
      w.visible = eye.x*Math.sin(w.rotation.y) + eye.z*Math.cos(w.rotation.y) > -d
    door.position.x = open ? 172 : 0
    beacon.userData.c = open ? 0xffbc64 : aqua
  }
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
  batchMarks(back,0)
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
  const ticks = g.children.length
  for (let i = 0; i < 72; i++) {
    let a = group(g)
    a.rotation.z = (i * pi) / 36
    box(a, i % 3 ? silver : dark, 0, 100, -80.1, i % 3 ? 0.43 : 1, 0.5 + (i % 3 ? 2 : 5), 1)
  }
  batchMarks(g, ticks)
  // Counterweight and service covers
  box(g, silver, 0, -86, -75, 74, 38, 27, 10)
  box(g, white, 0, -84, -70, 67, 35, 28, 8)
  box(g, gray, 0, -85, -55, 45, 12, 3, 1)
  for (let k = -1; k <= 1; k++) box(g, black, 0, -85 + k * 3, -53, 39, 1, 1)
  batchMarks(g,0)
  const housingStart=g.children.length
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
  // Paired service panels and inset control pads on the rotating shroud.
  for (const side of [-1,1]) {
    const x=side*30
    box(g,gray,x,91,39.8,9,16,2)
    box(g,dark,x,91,41,8,15,1)
    for (const y of [89,94]) {
      cyl(g,silver,x,y,42,1.65,1,'z')
      cyl(g,y===94?aqua:teal,x,y,42.6,1.18,.4,'z',1.18,'lit')
    }
    box(g,gray,side*40,105,-21,1,2,72)
    box(g,teal,side*40.6,103,-21,1,1,72)
    for (let j=0;j<5;j++) box(g,dark,side*22,116,-40+j*5,10,2,1.6)
  }
  batchMarks(g,housingStart)
  // Live gantry and collimator readouts on the rotating head.
  const angles = [-10.4,10.4].map(x=>{
    const dial = group(g,x,80,41)
    dial.scale.setScalar(1.72)
    return pendantDisplay(dial)
  })
  const labels = group(g,0,0,43.2)
  labels.rotation.y = half
  lettering(labels,[['G',0,95,-15,.67],['C',0,95,5,.67]])
  box(g,gray,0,89,43,.6,12,.5)
  for (const x of [-19,2]) {
    box(g,teal,x+10,95,43,6,1,.5,0,'lit')
    cyl(g,aqua,x+16,92,43,.8,.3,'z',.8,'lit')
  }
  cyl(g, dark, 0, 67, 0, 34, 8, 'y', 38)
  cyl(g, silver, 0, 63, 0, 33, 4)
  const housing = g.children.slice(housingStart)
  let col = group(root)
  cyl(col, white, 0, 58, 0, 30, 8, 'y', 33)
  cyl(col, gray, 0, 53, 0, 28, 3)
  cyl(col, black, 0, 50, 0, 26, 4)
  cyl(col, 0x8b9ca4, 0, 48, 0, 22, 1)
  box(col, black, 0, 47.3, 0, 21, 0.8, 21)
  const scale = col.children.length
  for (let j = 0; j < 36; j++) {
    let a = group(col)
    a.rotation.y = (j * pi) / 18
    box(a, j === 0 ? teal : gray, 0, 57, 31.5, j === 0 ? 2.7 : 0.65, j % 3 ? 2 : 5, 1)
  }
  batchMarks(col, scale)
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
    angles[0](s.g)
    angles[1](s.c)
    col.visible = !s.cut
    for (let o of housing) o.visible = !s.cut
    internals.visible = !!s.cut
    if (s.cut) {
      frame(internals, beamFrame(s))
      for (let set of [...jaws, ...leaves]) set(s)
    }
  }
  for (const part of [back,g,col]) part.userData.shadowArea='vault'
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
// Four seven-segment digits and a decimal in one mesh. Rewrite the existing
// position buffer only when the displayed text changes, never as the eye moves.
function pendantDisplay(pad) {
  const geometry = new BufferGeometry()
  const position = new BufferAttribute(new Float32Array(29 * 6 * 3), 3).setUsage(DynamicDrawUsage)
  const normal = new BufferAttribute(new Float32Array(position.array.length), 3)
  for (let i=0; i<normal.count; i++) normal.setZ(i,1)
  geometry.setAttribute('position',position)
  geometry.setAttribute('normal',normal)
  const screen = new Mesh(geometry,null)
  screen.userData = { c:aqua, tag:'lit' }
  screen.position.set(0,5,2.72)
  pad.add(screen)
  const segments = [
    [0, 2, 1.8, .36], [.86, 1, .36, 1.9], [.86, -1, .36, 1.9],
    [0, -2, 1.8, .36], [-.86, -1, .36, 1.9], [-.86, 1, .36, 1.9], [0, 0, 1.8, .36],
  ]
  const digits = [63,6,91,79,102,109,125,7,127,111]
  return distance => {
    const value = Number.isFinite(distance) ? distance.toFixed(distance >= 999.95 ? 0 : 1) : ''
    if (screen.name === value) return
    screen.name = value
    position.array.fill(0)
    let i = 0
    function bar(x,y,w,h) {
      for (const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])
        position.setXYZ(i++,x+u*w/2,y+v*h/2,0)
    }
    if (value) {
      const text = value.replace('.', '').padStart(4)
      for (let j=0; j<4; j++) {
        const center = [-4.2,-1.6,1,4.2][j]
        segments.forEach(([x,y,w,h], bit) => {
          if (digits[text[j]] & (1 << bit)) bar(center+x,y,w,h)
        })
      }
      if (value.includes('.')) bar(2.6,-2,.53,.53)
    }
    position.needsUpdate = true
  }
}
function couchPendant(base) {
  const [x,y,z] = pendantMount
  // Short support from the pedestal, a cradle and a sloped hand control.
  box(base, dark, (x-25)/2, -99, z, -25-x, 5, 7)
  cyl(base, silver, x, -60, z, 1.9, 82)
  cyl(base, dark, x, -26, z, 2.7, 14)
  const pad = group(base)
  box(pad, dark, 0, 0, 0, 15, 24, 4, 1.5)
  box(pad, 0x43596b, 0, 0, 1.85, 13.8, 22.5, 1, 0.45)
  box(pad, black, 0, 5, 2.4, 11.8, 8, 0.4)
  for (const side of [-1,1]) {
    box(pad, teal, side*3, -3, 2.6, 5, 4.2, 0.8)
    box(pad, white, side*3, -3, 3.05, 2.5, 0.45, 0.12)
  }
  box(pad, white, 3, -3, 3.05, 0.45, 2.5, 0.12)
  box(pad, aqua, 0, -8, 2.6, 10.5, 2, 0.6)
  batchMarks(pad, 2)
  pad.position.set(x,y,z)
  pad.rotation.set(-0.55,-1.05,0,'YXZ')
  return pendantDisplay(pad)
}
function table(root) {
  let lower = group(root),
    lift = group(lower),
    top = group(root)
  const indicate = couchPendant(lower)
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
  const rail = group(top), tabs = group(top)
  for (let side of [-1,1]) {
    for (const z of railSlots) box(rail, silver, side*24, .06, z, 2.7,.08,.5)
    box(tabs,0xffb54e,side*24,.25,0,4.2,.4,1.8)
  }
  batchMarks(rail,0)
  batchMarks(tabs,0)
  for (let s of [-1, 1]) {
    box(top, silver, s * 26, -2, 77, 0.25, 1.4, 170)
    for (let j = 0; j < 16; j++) box(top, black, s * 26.2, -2, 5 + j * 10, 0.3, 1, 2.8)
    box(top, teal, s * 24, 0.01, 58, 0.3, 0.05, 204)
  }
  function updateTable(s) {
    lower.rotation.y = s.rot * rad
    lift.position.y = s.z
    stem.scale.y = s.z + 65
    stem.position.y = -80 + stem.scale.y / 2
    tabs.visible = tankExercise(s) && railSlots.includes(-s.objects.water.y)
    if (tabs.visible) tabs.position.z = -s.objects.water.y
    frame(top, couch(s))
  }
  return { updateTable, indicate }
}
// One reusable assembly. The rail sits beside the beam and the pointer
// follows the cavity on the front face, even behind opaque water.
function scanningRail(water) {
  const kit = group(water)
  box(kit, silver, 15, 33, 0, 2.5, 2, 43)
  box(kit, dark, 15, 17, 0, 1, 32, 1)
  box(kit, gray, 15, 17, 21.5, 1.2, 34, 0.7)
  const carriage = group(kit, 15)
  box(carriage, teal, 0, 0, 0, 3, 1.3, 2)
  box(carriage, silver, -3.5, 0, 0, 7, 0.6, 0.7)
  cyl(carriage, teal, -7.4, 0, 0, 0.7, 1, 'x')
  box(carriage, 0xffca73, 1, 0, 22, 3.4, 0.5, 0.6)

  box(kit, dark, 15, 35, 19, 9, 5, 5, 0.45)
  box(kit, black, 14, 35, 21.54, 5, 2.6, 0.12)
  const lamp = box(kit, gray, 14, 35, 21.64, 4, 0.65, 0.12)
  cyl(kit, silver, 18, 35, 21.6, 0.75, 0.4, 'z')
  const cable = group(kit)
  const lead = cyl(cable, black, 16, 0, 0, 0.25, 1)
  const path = new CatmullRomCurve3([
    [16, 34, 0], [16, 36, 3], [16, 36, 10], [17, 39, 17],
    [18, 39, 23], [18, 35.5, 24.5], [18, 35, 22.5],
  ].map(point => new Vector3(...point)))
  const loop = new Mesh(new TubeGeometry(path, 24, 0.25, 6), null)
  loop.userData = { c: black }
  cable.add(loop)
  const outer=new Mesh(new TubeGeometry(new CatmullRomCurve3([
    [16,34,0],[23,36,1],[26,31,10],[26,30,22],[21,35,26],[18,35,22.5],
  ].map(p=>new Vector3(...p))),24,.28,6),null)
  outer.name='outer-cable'
  outer.userData={c:black}
  cable.add(outer)
  for (const z of [4,10]) box(kit,silver,16,35.5,z,1.8,1.8,.65)
  cyl(cable, teal, 18, 35, 22.3, 0.45, 1.6, 'z')
  return s => {
    const { water, chamber } = s.objects
    kit.visible = tankExercise(s)
    if (!kit.visible) return
    carriage.visible = !!chamber?.mounted
    cable.visible = carriage.visible && chamber.connected
    outer.visible=!!chamber?.sideLoop
    loop.visible=!outer.visible
    lamp.userData.c = cable.visible ? aqua : 0xffae53
    if (!carriage.visible) return
    const height = chamber.h + items.chamber[4] - water.h
    carriage.position.y = height
    lead.position.y = (34 + height) / 2
    lead.scale.y = 34 - height
  }
}

// A single mutable mesh covers up to five wet corners, including the two
// intersections with a partially dry floor. Keep the flat preset on its box.
function tiltedLiquid(water) {
  const geometry = new BufferGeometry()
  const position = new BufferAttribute(new Float32Array(16 * 9), 3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('position', position)
  const mesh = new Mesh(geometry, null)
  mesh.userData = { c: 0x42c4e3, tag: 'water' }
  water.add(mesh)
  let previous
  return s => {
    mesh.visible = tilted(s) && waterFill(s) > 0
    if (!mesh.visible) return
    const w = s.objects.water
    const key = [w.fill, w.riseX, w.riseY].join()
    if (key === previous) return
    previous = key
    const wet = wetFootprint(w)
    const top = wet.map(p => [p.x, tankFloor + p.h, p.z])
    const bottom = wet.map(p => [p.x, tankFloor, p.z])
    let n = 0
    const tri = (a, b, c) => {
      position.setXYZ(n++, ...a)
      position.setXYZ(n++, ...b)
      position.setXYZ(n++, ...c)
    }
    for (let i = 0; i < wet.length; i++) {
      const j = (i + 1) % wet.length
      if (i >= 2) {
        tri(top[0], top[i-1], top[i])
        tri(bottom[0], bottom[i], bottom[i-1])
      }
      tri(bottom[i], bottom[j], top[j])
      tri(bottom[i], top[j], top[i])
    }
    // Unused triangles collapse to a point within the tank.
    while (n < position.count) position.setXYZ(n++, ...bottom[0])
    position.needsUpdate = true
    geometry.computeVertexNormals()
    geometry.attributes.normal.setUsage(DynamicDrawUsage)
  }
}

function levelingHardware(water) {
  const kit = group(water)
  // A bull's-eye vial on the front left corner, read from above.
  const vial = group(kit, ...vialCenter)
  mesh(vial, 'cyl', [3.7,3.7,1,48], dark, 0,-0.6,0)
  mesh(vial, 'cyl', [3.2,3.2,0.15,48], 0x9acf73, 0,-0.05,0)
  cyl(vial, black, 0, 0.04, 0, 1, 0.06)
  cyl(vial, 0x9acf73, 0, 0.075, 0, 0.89, 0.025)
  for (const side of [-1,1]) {
    box(vial, dark, side*2.5, 0.05, 0, 1.4, 0.04, 0.065)
    box(vial, dark, 0, 0.05, side*2.5, 0.065, 0.04, 1.4)
  }
  const bubble = mesh(vial, 'sphere', [0.7,24,12], 0xf8ffd2, 0,0.11,0)
  bubble.scale.y = 0.32
  const feet = []
  for (const x of [-20, 20]) for (const z of [-20, 20]) {
    const foot = cyl(kit, dark, x, 0, z, 0.95, 1)
    feet.push(foot)
  }
  return s => {
    kit.visible = tankExercise(s)
    if (!kit.visible) return
    const w = s.objects.water
    bubble.position.x = 0.55*w.riseX
    bubble.position.z = -0.55*w.riseY
    const up = tankSlope(w)
    for (const foot of feet) {
      const { x, z } = foot.position
      const bottom = tankFloor - (tankFloor + x*up.x + z*up.z) / up.y
      foot.scale.y = 0.45 - bottom
      foot.position.y = bottom + foot.scale.y / 2
    }
  }
}

// Telescoping reference arm. The clamp slides on the opposite rim from
// the scanning rail and the sensitive point stays fixed during depth scans.
function referenceArm(water) {
  const arm = group(water)
  const violet = 0xbc85ff
  box(arm, dark, -20.7, 32, 0, 2.6, 1.9, 2.8)
  box(arm, silver, -20.7, 33.7, 0, 1.3, 3.6, 1.6)
  const stem = cyl(arm, dark, 0, detectorHeight, 0, 0.26, 1, 'x')
  const tip = group(arm, 0, detectorHeight)
  cyl(tip, white, -1.35, 0, 0, 0.43, 1.8, 'x')
  cyl(tip, violet, -2.25, 0, 0, 0.48, 0.4, 'x')
  mesh(tip, 'sphere', [0.65,16,10], violet, 0,0,0, 'lit')
  cyl(arm, black, -21.55, detectorHeight, 0, 0.42, 0.6, 'x')
  const plug = group(arm)
  cyl(plug, violet, -22.4, detectorHeight, 0, 0.52, 1.4, 'x')
  const path = new CatmullRomCurve3([
    [-23,35,0],[-25,34,0],[-25,29,0],[-23,29,0],[-22,32,0],
  ].map(p => new Vector3(...p)))
  const cable = new Mesh(new TubeGeometry(path, 16, 0.21, 6), null)
  cable.userData = { c: black }
  plug.add(cable)
  return s => {
    const detector = s.objects.water?.detector
    arm.visible = !!detector
    if (!detector) return
    arm.position.z = -detector.y
    tip.position.x = detector.x
    stem.scale.y = detector.x + 20.7
    stem.position.x = (detector.x - 20.7) / 2
    plug.visible = detector.connected
  }
}

function phantom(bb) {
  box(bb, 0x8daabc, 0, 5, 0, 10, 10, 10, 0.4, 'glass')
  mesh(bb, 'sphere', [0.45, 16, 12], 0xb0bac4, 0, 5, 0)
  for (let j = 0; j < 2; j++) {
    let a = group(bb, 0, 5, 0)
    a.rotation.y = j * half
    box(a, dark, 0, 0, 5, 0.07, 9, 0.05)
    box(a, dark, 0, 0, 5, 9, 0.07, 0.05)
  }
}
function equipmentModels(root) {
  let models = {}
  for (let key in items) models[key] = group(root)
  let { slabs, bb, chamber, water, ruler } = models
  const layers = Array.from({length:10},(_,j)=>{
    const layer=group(slabs)
    layer.name="slab-"+(j+1)
    box(layer, j % 2 ? 0xc6d9e2 : 0xe8eef1, 0, 1 + j * 2, 0, 30, 1.99, 30, 0.19, 'target')
    box(layer, teal, 0, 1 + j * 2, 15, 0.3, 1.8, 0.08)
    return layer
  })
  const marks=group(slabs)
  marks.name='field-marks'
  for (const side of [-5,5]) {
    box(marks,0xffb133,side,.045,0,.14,.09,10.2)
    box(marks,0xffb133,0,.045,side,10.2,.09,.14)
  }
  batchMarks(marks,0)
  phantom(bb)
  const base = box(water, white, 0, 0.5, 0, 42, 1, 42)
  const updateLevel = levelingHardware(water)
  const updateLiquid = tiltedLiquid(water)
  const updateRail = scanningRail(water)
  const updateReference = referenceArm(water)
  const liquid = box(water, 0x42c4e3, 0, items.water[4] - waterDepth / 2, 0, waterWidth, waterDepth, waterWidth, 0, 'water')
  for (let s of [-1, 1]) {
    box(water, silver, s * 20.8, 16.3, s * 20.8, 0.6, 31.4, 0.6)
    box(water, silver, s * 20.8, 16.3, -s * 20.8, 0.6, 31.4, 0.6)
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
  batchMarks(ruler, 1)
  return s => {
    const fill = waterFill(s)
    marks.visible=!!s.objects.slabs?.marked
    marks.position.y=2*slabCount(s)
    layers.forEach((layer,j)=>{layer.visible=j<slabCount(s)})
    base.scale.y = tankExercise(s) ? 0.55 : 1
    base.position.y = tankFloor - base.scale.y / 2
    updateLevel(s)
    updateLiquid(s)
    liquid.visible = fill > 0 && !tilted(s)
    liquid.scale.y = fill / waterDepth
    liquid.position.y = 1 + fill / 2
    updateRail(s)
    updateReference(s)
    for (let key in models) {
      models[key].visible = !!s.objects[key]
      if (s.objects[key]) frame(models[key], equipment(s, key))
    }
  }
}
export function createVault() {
  const root = new Group(), vault = group(root)
  const builders = {group,box,cyl,mesh,batchMarks,phantom,display:pendantDisplay}
  const updateCart = buildCart(root,builders)
  const extension = group(root)
  const updateSafety = buildSafety(vault,builders)
  const updateMaze = buildMaze(extension,builders)
  // Bake the staff wing once. Moving props update their own matrices.
  const annex = group(root)
  const updateWing = buildWing(annex,builders)
  annex.updateMatrixWorld(true)
  const updateRoom = room(vault), { g, col, lamp, cut } = accelerator(vault)
  let mv = imager(g, 'mv'),
    tube = imager(g, 'tube'),
    panel = imager(g, 'panel')
  let setup = group(vault),
    { updateTable, indicate } = table(setup),
    updateEquipment = equipmentModels(setup)
  setup.userData.shadowArea='vault'
  return {
    root,
    setup,
    indicate,
    update(s, eye, m, k, open = false, department = false, monitor = {}, frustum, cart) {
      updateCart(department && cart,monitor.inventory ?? s)
      const inside = eye.x < doorX
      const across = department && open && throughMaze(eye)
      vault.visible = !department || inside || across
      extension.visible = department
      annex.visible = department && (!inside || across)
      if (department) {
        updateMaze(open,inside,monitor.beamOn)
        if (annex.visible) updateWing(monitor.inventory ?? s,open,monitor,eye,frustum)
        extension.updateMatrixWorld()
      }
      if (!vault.visible) return
      updateRoom(eye, open, department)
      updateSafety(s,department,monitor)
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
      updateEquipment(s)
      vault.updateMatrixWorld(true)
    },
  }
}
