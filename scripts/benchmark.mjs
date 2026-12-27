// Repeatable scene graph workload. Does not rasterize or measure browser FPS.
import { Vector3 } from 'three'
import { createVault } from '../src/vault.js'
import { initial, setupWaterScan, setWaterDepth, setupTank, mountChamber, align } from '../src/geometry.js'
const scene = createVault()
const equipment = () => ({x:0,y:0,h:31,r:0})
for (const name of ['idle','orbit','gantry','collimator','couch + arms','MLC','water','loaded','reload','assembly','leveling','detector']) {
  const s = initial(), eye = new Vector3(-310,140,320)
  if (['water','loaded','reload'].includes(name)) setupWaterScan(s)
  if (['assembly','leveling','detector'].includes(name)) {
    setupTank(s)
    s.objects.water.fill = 30
    mountChamber(s)
    s.objects.chamber.connected = true
    align(s, 'water')
    if (name === 'detector') s.objects.water.detector = { x:-3, y:2, connected:true }
  }
  if (name === 'loaded') s.objects.ruler = equipment()
  const times = [], geometries = new Set()
  let peak = 0, triangles = 0
  for (let i = -60; i < 360; i++) {
    const j = Math.abs(i)
    let arms = 0
    if (name === 'orbit') eye.set(450*Math.sin(i*Math.PI/180),140,450*Math.cos(i*Math.PI/180))
    if (name === 'gantry') s.g = j
    if (name === 'collimator') s.c = j
    if (name === 'couch + arms') s.x = 25 * (arms = (j%60)/60)
    if (name === 'MLC') { s.cut = true; s.leaves[30][0] = -20 + j % 20 }
    if (name === 'water' || name === 'assembly') setWaterDepth(s,j%31)
    if (name === 'detector') s.objects.water.detector.x = -1 - j%111 / 10
    if (name === 'leveling') {
      s.objects.water.riseX = (j%61 - 30) / 10
      s.objects.water.riseY = 1.2
    }
    if (name === 'loaded') arms = 1
    if (name === 'reload') {
      if (j%2) s.objects.ruler = equipment()
      else delete s.objects.ruler
    }
    let count = 0, tris = 0
    const t = performance.now()
    scene.update(s,eye,arms,arms)
    scene.root.traverseVisible(o => {
      if (!o.isMesh) return
      count++
      geometries.add(o.geometry)
      tris += (o.geometry.index ?? o.geometry.attributes.position).count/3
    })
    if (i >= 0) times.push(performance.now()-t)
    peak = Math.max(peak,count)
    triangles = Math.max(triangles,tris)
  }
  times.sort((a,b)=>a-b)
  console.log(name, peak, triangles, geometries.size, times[179].toFixed(3), times[341].toFixed(3))
}
