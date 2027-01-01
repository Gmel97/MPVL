import test from 'node:test'
import assert from 'node:assert/strict'
import { initial, setupWaterScan, setupTank, mountChamber, setWaterDepth, align, waterSetup } from '../src/geometry.js'
import { sample, expose } from '../src/dosimetry.js'
import { surveyEdit, surveyPoint, surveyCsv, surveySeries } from '../src/survey.js'

const near = (a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' vs '+b)

test('Move the couch across the projected edge at 5 cm. A field survey never extends the depth curve.', () => {
  const s = initial()
  setupWaterScan(s)
  for (const [width,x,reading] of [[10,0,220],[20,10.5,116.6],[20,-10.5,116.6],
    [20,11,0],[20,10,233.2],[5,0,213.4],[15,0,226.6],[10,5.2,121]]) {
    assert.equal(surveyEdit(s,'width',width),true)
    assert.equal(surveyEdit(s,'position',x),true)
    const setup = waterSetup(s)
    near(setup.center.x,x)
    near(setup.ssd,100)
    near(setup.depth,5)
    near(surveyPoint(s).reading,reading)
    assert.equal(!!sample(s,setup).error, width!==10 || x!==0)
    assert.equal(!!expose(s,setup,100).error, width!==10 || x!==0)
  }
})

test('Field study needs actual geometry, clearance of the active field, level tank and live cable', () => {
  const s = initial()
  setupTank(s)
  mountChamber(s)
  s.objects.water.fill = 30
  align(s,'water')
  assert.match(surveyPoint(s).error,/cable/)
  s.objects.chamber.connected = true
  assert.equal(surveyPoint(s).reading,220)
  for (const edit of [
    s=>s.objects.water.riseY=.1, s=>s.objects.water.fill=25, s=>s.objects.ruler={},
    s=>s.leaves[0][0]=-10, s=>s.g=15, s=>s.rot=90, s=>s.c=12, s=>s.y=.5,
    s=>s.z-=.1, s=>s.x1=-4, s=>setWaterDepth(s,5.1), s=>s.x=13,
  ]) {
    const changed=structuredClone(s)
    edit(changed)
    assert.ok(surveyPoint(changed).error)
  }
  for (const [key,v] of [['position',NaN],['position',-13],['width',35],['width',0]]) {
    const before=structuredClone(s)
    assert.equal(surveyEdit(s,key,v),false)
    assert.deepEqual(s,before)
  }
})

test('Only measured center samples get output factors. A later 10 cm reference normalizes earlier centers.', () => {
  const log = [{width:5,x:0,reading:213.4},{width:10,x:.1,reading:220}]
  assert.deepEqual(surveySeries(log).map(p=>p.factor),[null,null])
  log.push({width:10,x:0,reading:220},{width:20,x:0,reading:233.2})
  const before = structuredClone(log)
  const points = surveySeries(log)
  near(points[0].factor,.97)
  assert.equal(points[1].factor,null)
  near(points[2].factor,1)
  near(points[3].factor,1.06)
  const csv = surveyCsv(log).split('\r\n')
  assert.equal(csv[1],'5,0.0,5,100,213.400,0.9700')
  assert.equal(csv[2],'10,0.1,5,100,220.000,')
  assert.deepEqual(log,before)
})

import { profileGauge, nextProfileStop, profileStops, profileRecord } from '../src/survey.js'
test('Profile gauge interpolates both descending edges independently and rejects under-sampling',()=>{
  const points = profileStops.map(x=>({x,width:10,reading:220*Math.max(0,Math.min(1,5.75-Math.abs(x)))}))
  assert.equal(nextProfileStop(points),undefined)
  assert.equal(nextProfileStop(points.slice(1)),0)
  assert.equal(profileGauge(points.slice(1),10),null)
  assert.equal(profileGauge(points.filter(p=>Math.abs(p.x)!==5.2),10).span,null)
  assert.equal(profileRecord(points.slice(0,5)),'')
  const g = profileGauge([...points,...points].reverse(),10)
  assert.equal(g.span,10.5)
  assert.equal(g.left.mid,-5.25)
  for (const edge of [g.left,g.right]) assert.ok(Math.abs(edge.penumbra-.6)<1e-8)
  assert.equal(profileGauge(points,5),null)
  assert.ok(profileRecord(points).includes('10.50 cm'))
})
