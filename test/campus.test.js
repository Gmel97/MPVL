import test from 'node:test'
import assert from 'node:assert/strict'
import { annexStart, entrance, suites } from '../src/campus.js'
import { initial } from '../src/geometry.js'
import { approachStop, roomAt, transferBB } from '../src/route.js'
import { step, location } from '../src/walk.js'
import { LaserAssignment } from '../src/workboard.js'

test('The staff passage and assisted travel reach the same rooms through their openings',()=>{
  const s = initial()
  const p = {x:840,z:-380,yaw:0}
  for (const {id,z} of suites) {
    const target = approachStop(id,35.5)
    assert.equal(step(p,s,0,p.z-z,true),'')
    assert.equal(roomAt(p.x,p.z),'hall')
    assert.equal(step(p,s,target.x-p.x,0,true),'')
    assert.equal(roomAt(p.x,p.z),id)
    assert.equal(location(entrance,z+150,s,true),'Wall')
    assert.equal(location(entrance+372,z-132,s,true),'Staff')
    assert.equal(step(p,s,840-p.x,0,true),'')
  }
  assert.equal(location(1250,annexStart,s,false),'Wall')
})

test('Taking the BB, placing, recentering and returning produces distinct pairs from the same 5 mm observation',()=>{
  for (const example of ['laser','couch']) {
    const job = new LaserAssignment(example), s = initial()
    assert.equal(job.place(s),false)
    assert.equal(job.next(s)[2],'shelf')
    assert.ok(transferBB(s,'take'))
    assert.ok(job.place(s))
    assert.equal(job.recenter(s),false)
    s.laser = false
    job.observe(s)
    assert.equal(job.before,null)
    s.laser = true
    job.observe(s)
    assert.equal(job.before.distance,5)
    assert.equal(job.next(s)[2],'pendant')
    assert.ok(job.recenter(s))
    job.observe(s)
    assert.equal(job.before.distance,5)
    assert.equal(job.after.distance,example==='laser'?5:0)
    assert.equal(job.finish(s),false)
    assert.ok(transferBB(s,'collect'))
    assert.equal(job.finish(s),false)
    assert.ok(transferBB(s,'return'))
    assert.equal(job.next(s)[2],'office')
    assert.ok(job.finish(s))
    assert.equal(job.finish(s),false)
  }
})

import { section, startOffset } from '../src/sections.js'
test('The sphere section peaks at its own longitudinal plane and vanishes at tangency',()=>{
  const s = startOffset()
  assert.deepEqual(section({...s,slice:-8}),{inside:true,x:12,z:6,diameter:24,radius:12})
  assert.ok(Math.abs(section(s).diameter-2*Math.sqrt(80))<1e-10)
  assert.equal(section({...s,slice:4}).diameter,0)
  assert.equal(section({...s,slice:52}).inside,true)
  assert.equal(section({...s,slice:53}).inside,false)
})

import { fieldDefaults, fieldCopy, admits, sampleFields } from '../src/fieldStudy.js'
test('Beam projection includes divergence, gantry and collimator rotation and leaf clipping',()=>{
  const {slots:[a,b]} = fieldDefaults()
  assert.equal(admits(a)(4.8,10),false)
  assert.equal(admits(a)(4.8,-10),true)
  assert.equal(admits(b)(0,4),false)
  b.c = 90
  assert.equal(admits(b)(0,4),true)
  const copy = fieldCopy(a)
  copy.leaves[30] = [1,1]
  assert.equal(admits(copy)(0,0),false)
  assert.equal(admits(a)(0,0),true)
  const all = {...a,x1:-20,x2:20}, none = {...a,x1:0,x2:0}
  const r = sampleFields([all,none])
  assert.deepEqual([r.a,r.b,r.both],[100,0,0])
})

import { WaterStudy } from '../src/waterStudy.js'
import { transfer } from '../src/inventory.js'
import { expose } from '../src/dosimetry.js'
import { waterSetup } from '../src/geometry.js'

test('A water assignment needs the manual instruments and uses charge per MU across different MU settings',()=>{
  const s = initial(), lab = new WaterStudy()
  lab.start()
  for (const patch of [{g:90},{x2:3},{leaves:[[1,1]]}])
    assert.equal(lab.next({...s,...patch})[2],'planning')
  assert.equal(lab.next(s)[2],'shelf')
  for (const key of ['water','cable','chamber','detector','thermometer','barometer']) assert.ok(transfer(s,key,'take'))
  assert.equal(lab.next(s)[2],'pendant')
  for (const [k,a] of [['water','place'],['water','fill'],['water','align'],['chamber','mount'],
    ['cable','connect'],['detector','attach'],['detector','plug'],['thermometer','read']]) assert.ok(transfer(s,k,a))
  const atFive = expose(s,waterSetup(s),100)
  lab.observe(s,'charge',atFive)
  assert.deepEqual(lab.points,{})
  assert.ok(transfer(s,'barometer','read'))
  assert.equal(lab.next(s)[2],'console')
  lab.observe(s,'charge',atFive)
  lab.observe(s,'charge',{depth:2,mu:50,charge:10})
  assert.ok(Math.abs(lab.pdd-88)<1e-9)
  assert.ok(!lab.ready)
  lab.observe(s,'pair',{depth:5,corrected:220,reference:105,raw:231})
  assert.ok(lab.ready)
  s.objects.water.temperature = 22
  assert.equal(lab.points.deep.temperature,21.4)
  assert.equal(lab.next(s)[2],'dosimetry')
  lab.start()
  assert.equal(lab.pdd,null)
})

import { Vector3 } from 'three'
import { createVault } from '../src/vault.js'

test('Doorway visibility preserves the moving table, lab display and shared vault state across visits',()=>{
  const scene = createVault(), s = initial(), before = structuredClone(s)
  const table = scene.root.getObjectByName('simulation-table')
  const [,sim,,lab] = suites
  const view = (x,z,monitor)=>scene.update(s,new Vector3(x,35,z),0,0,false,true,monitor)
  const visible = name=>{
    let found = false
    scene.root.traverseVisible(o=>{ if (o.name===name) found=true })
    return found
  }
  view(840,sim.z)
  assert.ok(visible(table.name))
  assert.ok(!visible('dosimetry-contents'))
  view(entrance+200,lab.z,{lastCharge:17.6})
  assert.ok(!visible(table.name))
  assert.ok(visible('17.6'))
  view(entrance+200,sim.z,{simulation:{x:-18,y:17,z:21}})
  assert.ok(visible(table.name))
  const xyz = new Vector3().setFromMatrixPosition(table.matrixWorld)
  assert.ok(xyz.distanceTo(new Vector3(entrance+478+1.7,-13+2.1,sim.z-1.8))<1e-8)
  view(entrance+200,lab.z)
  assert.ok(!visible('17.6'))
  assert.deepEqual(s,before)
})
