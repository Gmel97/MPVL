import test from 'node:test'
import assert from 'node:assert/strict'
import { PerspectiveCamera, Vector3 } from 'three'
import { StaffRoutes, suites, worldAt } from '../src/campus.js'
import { conversationView, greeting } from '../src/conversation.js'
import { lightMaskKey } from '../src/display.js'
import { floor, initial, measure } from '../src/geometry.js'
import { staffHeight } from '../src/portrait.js'
import { approachStop } from '../src/route.js'
import { shadowArea, sunProjection } from '../src/shadows.js'
import { speaker } from '../src/shift.js'
import { createVault } from '../src/vault.js'

test('Conversation views keep heads in the open part of the viewport and leave walking poses unchanged',()=>{
  const routes=new StaffRoutes()
  function check(id,pose,x,z) {
    const before=structuredClone(pose)
    for (const [w,h] of [[900,570],[1440,760],[770,840]]) {
      const view=conversationView(id,routes,pose,w,h)
      const camera=new PerspectiveCamera(view.fov,w/h,1,4200)
      camera.position.set(view.x,view.y,view.z)
      camera.rotation.set(view.pitch,-view.yaw,0,'YXZ')
      camera.updateMatrixWorld()
      for (const y of [144,158,176]) {
        const p=new Vector3(x,floor+y*staffHeight(id),z).project(camera)
        assert.ok(Math.abs(p.y)<1 && Math.abs(p.z)<1)
        assert.ok(p.x>-.75 && p.x<0)
      }
    }
    assert.deepEqual(pose,before)
  }
  for (const id of ['control',...suites.map(s=>s.id)]) {
    const pose=approachStop(id==='control'?'console':id,35)
    for (const t of [0,.5,1]) {
      routes.positions.fill(t)
      routes.control=t
      const {x,z}=speaker(id,routes).point
      check(id,pose,x,z)
    }
  }
  routes.send('office')
  const {x,z}=routes.visit
  check('office',{x:x+67,z:z+27},x,z)
})

test('The greeting ends, supports reduced motion and does not move or duplicate an actor',()=>{
  const g=greeting(null,'office',100,false)
  assert.equal(g.progress,0)
  assert.equal(greeting(g,'office',550,false).progress,.5)
  assert.equal(greeting(g,'office',1100,false).progress,1)
  assert.equal(greeting(g,'planning',600,true).progress,1)
  assert.equal(greeting(g,null,570,false),null)
  const scene=createVault(), routes=new StaffRoutes(), s=initial(), reading=measure(s)
  const jo=scene.root.getObjectByName('staff-office'), far=jo.getObjectByName('distant-office')
  const geometry=new Set()
  scene.root.traverse(o=>{if(o.isMesh) geometry.add(o.geometry)})
  for (let i=0;i<3;i++) {
    const eye=new Vector3(1655,33,-1615)
    scene.update(s,eye,0,0,false,true,{routes})
    assert.ok(far.visible && !jo.children[1].visible)
    const p=jo.getWorldPosition(new Vector3())
    const view=conversationView('office',routes,eye,900,570)
    routes.greeting=greeting(g,'office',550,false)
    scene.update(s,new Vector3(view.x,view.y,view.z),0,0,false,true,{routes})
    assert.ok(!far.visible && jo.children[1].visible)
    const nod=jo.children[1].rotation.x
    routes.greeting=greeting(g,'office',1200,false)
    scene.update(s,new Vector3(view.x,view.y,view.z),0,0,false,true,{routes})
    assert.ok(jo.children[1].rotation.x<nod)
    assert.ok(jo.getWorldPosition(new Vector3()).distanceTo(p)<1)
    routes.greeting=null
    scene.root.traverse(o=>{if(o.isMesh) assert.ok(geometry.has(o.geometry))})
    assert.deepEqual(measure(s),reading)
  }
})

test('Mira can take an independent local walk without sending anyone through the vault',()=>{
  const routes=new StaffRoutes()
  assert.equal(routes.routines,false)
  for (let t=0;t<=18000;t+=100) {
    routes.advanceRoutine(t,'control')
    routes.advance('control',approachStop('console',35),t)
  }
  assert.equal(routes.control,1)
  assert.equal(routes.visit,null)
  assert.equal(routes.trip,null)
})

test('Directional shadows follow equipment in world coordinates independently of the optical mask',()=>{
  const scene=createVault(), s=initial(), expected=measure(s), mask=lightMaskKey(s)
  const sun=shadowArea({},false,s,0,0,{})
  const project=sunProjection(sun)
  const high=new Vector3(-48,100,36).applyMatrix4(project)
  const low=new Vector3(0,0,0).applyMatrix4(project)
  assert.ok(Math.abs(high.x-low.x)<1e-8 && Math.abs(high.y-low.y)<1e-8 && high.z<low.z)
  assert.equal(shadowArea({x:222,z:-217},false,s,0,0,{}).key,sun.key)
  assert.notEqual(shadowArea({},false,s,.5,0,{}).key,sun.key)
  assert.notEqual(shadowArea({},false,{...s,rot:20},0,0,{}).key,sun.key)
  const casters=new Set()
  scene.root.traverse(o=>{if (o.userData.shadowArea) casters.add(o.userData.shadowArea)})
  for (const spot of ['atrium','console',...suites.map(r=>r.id)]) {
    const area=shadowArea(approachStop(spot,35),true,s,0,0,{})
    assert.ok(casters.has(area.id))
    assert.equal(area.id,spot==='console'?'control':spot)
  }
  const eye=worldAt(suites[1],300,0)
  assert.notEqual(shadowArea(eye,true,s,0,0,{simulation:{x:4}}).key,
    shadowArea(eye,true,s,0,0,{simulation:{x:5}}).key)
  assert.equal(lightMaskKey(s),mask)
  assert.deepEqual(measure(s),expected)
})

test('A saved handoff returns automatically even with independent rounds off',()=>{
  const routes=new StaffRoutes(), eye=approachStop('atrium',35)
  routes.send('office')
  let arrived=false, returning=false
  for (let time=0;time<75000;time+=100) {
    routes.advanceRoutine(time,'atrium')
    routes.advanceVisit(eye,time)
    if (routes.visit?.arrived) arrived=true
    if (routes.visit?.returning) returning=true
  }
  assert.ok(arrived && returning)
  assert.equal(routes.visit,null)
  assert.equal(speaker('office',routes).name,'Jo')
  assert.equal(routes.routines,false)
})
