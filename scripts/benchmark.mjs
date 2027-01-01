// Repeatable scene graph workload. Does not rasterize or measure browser FPS.
import { bays } from '../src/inventory.js'
import { cartPose } from '../src/cart.js'
import { location } from '../src/walk.js'
import { suites, StaffRoutes } from '../src/campus.js'
import { approachStop, stops } from '../src/route.js'
import { kitView } from '../src/kit.js'
import { vaultCameras } from '../src/feeds.js'
import { inView } from '../src/display.js'
import { Frustum, Matrix4, PerspectiveCamera, Vector3 } from 'three'
import { createVault } from '../src/vault.js'
import { initial, setupWaterScan, setWaterDepth, setupTank, mountChamber, align, measure } from '../src/geometry.js'
const scene = createVault()
const equipment = () => ({x:0,y:0,h:31,r:0})
for (const name of ['idle','orbit','gantry','collimator','couch + arms','MLC','water','loaded','reload','assembly','leveling','detector','pendant','maze','control','rack','rack culled','vault cameras','corridor',...suites.map(r=>r.id),'atrium culled','office culled','cart culled','visitor culled']) {
  const s = initial(), eye = new Vector3(-310,140,320)
  const preview = name === 'vault cameras'
  const station = suites.find(r=>r.id===name)
  const monitor = preview ? {staffInside:true,water:true,reading:5} : {lastCharge:17.6}
  if (station) eye.set(stops[name][0],35,stops[name][1])
  if (preview || ['water','loaded','reload'].includes(name)) setupWaterScan(s)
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
  const rack = name.startsWith('rack'), culled = name.endsWith(' culled')
  const frustum = new Frustum()
  const cart = name==='cart culled', visitor = name==='visitor culled'
  if (cart) {
    s.objects={}
    s.active=null
    s.carried=Object.fromEntries(Object.keys(bays).map(k=>[k,true]))
  }
  if (visitor) monitor.routes=new StaffRoutes()
  let view
  if (rack || culled) {
    const stop = cart || visitor ? 'atrium' : name.split(' ')[0]
    view = rack ? kitView('rack',s,1080,686) : {...approachStop(stop,35.5),y:35.5,fov:72}
    if (cart) view.pitch=-.69
    eye.copy(view)
    const camera = new PerspectiveCamera(view.fov,1080/686,1,rack?2400:4200)
    camera.position.copy(eye)
    camera.rotation.set(view.pitch,-view.yaw,0,'YXZ')
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  }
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
    if (name === 'corridor') eye.set(840+Math.max(0,j-60)*5,35,-755-Math.min(60,j)*4)
    if (name === 'simulation') monitor.simulation = {x:10,y:j%51-25,z:6}
    if (name === 'maze') eye.set(540,35,212-j)
    if (name === 'control') eye.set(stops.console[0],35,stops.console[1])
    if (preview) eye.copy(vaultCameras[j%2])
    if (name === 'pendant') s.z = -10 - j%51 / 10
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
    if (name === 'pendant') scene.indicate(measure(s).distance)
    const open = rack || name==='maze' || preview
    if (visitor) {
      if (i===-60 || i===0) {
        monitor.routes.reset()
        monitor.routes.send('office')
      }
      if (monitor.routes.visit?.arrived) monitor.routes.recall()
      monitor.routes.advanceVisit(eye,i*100)
    }
    const spot = cart ? cartPose(view,(x,z)=>location(x,z,s,false)) : null
    scene.update(s,eye,arms,arms,open,open || name==='control' || name==='corridor' || !!station || culled,monitor,culled?frustum:null,spot)
    scene.root.traverseVisible(o => {
      if (!o.isMesh || (culled && !inView(o,frustum))) return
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
