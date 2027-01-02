import test from 'node:test'
import assert from 'node:assert/strict'
import { Footfalls, synthesize } from '../src/foley.js'
import { StaffRoutes, suiteById, worldAt } from '../src/campus.js'
import { Briefing, DailyRounds, localDay } from '../src/briefing.js'
import { Shift } from '../src/shift.js'
import { Pattern } from '../src/pattern.js'
import { initial, measure } from '../src/geometry.js'
import { createVault } from '../src/vault.js'
import { surfaceTags, finishFor } from '../src/finishes.js'
import { Vector3 } from 'three'

test('Only actual travel produces footfalls and a moving cart rolls independently',()=>{
  const steps=new Footfalls()
  assert.deepEqual(steps.advance(0,true),{})
  assert.equal(steps.advance(41,true).wheel,false)
  assert.equal(steps.advance(1,true).wheel,true)
  assert.equal(steps.advance(41,false).wheel,false)
  assert.deepEqual(steps.advance(8,true),{foot:-1,wheel:false})
  assert.equal(Array.from({length:7},()=>steps.advance(13)).at(-1).foot,1)
})
test('Room effects are finite, distinct and short enough for idle suspension',()=>{
  const names=['step','wheel','brake','slide','latch','vault','drawer','cabinet','light']
  for (const name of names) {
    const sound=synthesize(name)
    assert.ok(sound.length<22050)
    assert.ok(sound.every(n=>Math.abs(n)<1))
    assert.ok(sound.some(n=>Math.abs(n)>.1))
  }
  const routes=new StaffRoutes(), events=[]
  routes.onFitting=(id,part)=>events.push(part)
  routes.slide('office',suiteById.office)
  assert.equal(events.length,0)
  routes.slide('office',worldAt(suiteById.office,210,0))
  routes.advanceDoors(10)
  routes.advanceDoors(530)
  assert.deepEqual(events,['slide','latch'])
})

test('Daily requests rotate, reproduce the fault and require two separately prepared composites',()=>{
  assert.equal(localDay(new Date(2025,0,2,23))-localDay(new Date(2025,0,1,1)),1)
  const log=new Shift(), days=log.days=new DailyRounds(20001)
  const tasks=new Set()
  for (let d=20001;d<20004;d++) {
    days.select(d)
    const job=days.current
    tasks.add(job.task)
    assert.equal(job.seed,new Briefing(d).seed)
    assert.equal(job.add(job.task,0,'unrequested'),false)
    job.started=true
    assert.equal(job.add(job.task,job.seed,'wrong order'),false)
    assert.equal(job.add('factors',0,'wrong task'),false)
    for (const seed of [0,job.seed]) {
      const run=new Pattern(job.task,job.next), s=initial(), rows=[]
      assert.equal(run.seed,seed)
      assert.ok(run.prepare(s,2,-3))
      if (job.task==='fence') {
        run.pair=job.pair
        if (seed) assert.equal(run.params.pair,job.pair)
      }
      if (job.task==='coincidence') assert.ok(run.mark(s))
      for (const view of run.spec.views) {
        run.setView(s,view)
        run.acquire(s,row=>{rows.push(row);return row})
      }
      assert.ok(run.inspect(rows).full)
      assert.ok(job.add(job.task,run.seed,run.inspect(rows).summary))
      assert.equal(job.add(job.task,run.seed,'duplicate'),false)
    }
    assert.notEqual(job.samples[0],job.samples[1])
    assert.equal(job.finish(),false)
    job.note='Comparison '+d
    assert.ok(job.finish())
  }
  assert.equal(tasks.size,3)
  days.select(20001)
  assert.ok(days.current.sent)
  assert.match(log.report(),/Comparison 20001[\s\S]*Comparison 20003/)
  assert.equal(log.time,'08:00')
  log.reset()
  assert.doesNotMatch(log.report(),/Comparison 20001/)
})
test('Workroom routines take a local walk before the first scheduled visit',()=>{
  const routes=new StaffRoutes(), eye=worldAt(suiteById.office,220,0)
  routes.routines=true
  for (let t=0;t<=8800;t+=100) {
    routes.advanceRoutine(t,'office')
    routes.advance('office',eye,t)
  }
  assert.equal(routes.position('office'),1)
  assert.equal(routes.trip,null)
  for (let t=8900;t<=15100;t+=100) routes.advanceRoutine(t,'office')
  assert.equal(routes.visit.home,'office')
  assert.equal(routes.visit.travel,0)
})

test('Surface finishes and batched foliage preserve optical setup across workroom visits',()=>{
  const s=initial(), expected=measure(s), scene=createVault(), routes=new StaffRoutes()
  const tags=new Set(), blades=new Set()
  for (const x of [1945,1140,1945,-230]) {
    scene.update(s,new Vector3(x,35,x<0?230:-1480),0,0,false,true,{routes})
    scene.root.traverse(o=>{
      if (!o.isMesh || !o.userData.tag) return
      tags.add(o.userData.tag)
      if (o.userData.tag==='foliage') blades.add(o.geometry)
    })
    assert.deepEqual(measure(s),expected)
  }
  for (const name of ['floor','lit','timber','alloy','enamel','foliage','plaster','upholstery']) {
    assert.ok(tags.has(name),name)
    assert.ok(surfaceTags[name])
  }
  assert.equal(blades.size,4)
  assert.equal(finishFor(0xe2b98b),'timber')
})
