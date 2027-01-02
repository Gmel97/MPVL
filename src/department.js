import { parkCart, parkingPads } from './cart.js'
import { instrumentBench } from './benchPanel.js'
import { patternPanel, assignments, factorSummary } from './patternPanel.js'
import { BallSeries, angles, ballIssue, ballSetup, prepareBall } from './cardinal.js'
import { roomPanel, nearEntrance } from './fittings.js'
import { Vector3 } from 'three'
import { greeting } from './conversation.js'
import { speaker, shiftPanel, people } from './shift.js'
import { nextProfileStop } from './survey.js'
import { waterStudy, WaterStudy } from './waterStudy.js'
import { fieldStudy, fieldDefaults } from './fieldStudy.js'
import { startOffset, sectionStudy } from './sections.js'
import { workBoard, comparison as jobComparison } from './workboard.js'
import { worldAt, StaffRoutes, suites, suiteById } from './campus.js'
import { compareSignals } from './detector.js'
import { surveyPoint } from './survey.js'
import { surveyControls, syncSurvey } from './surveyPanel.js'
import { placeBase, KitHistory, environment, assemblyIssue, assemblyStep, bays, benchActions, rackAction } from './inventory.js'
import { conditions, kitPanel } from './kit.js'
import { controlRoom } from './controlRoom.js'
import { sample } from './dosimetry.js'
import { bbLocation, destination, roomAt, rooms, stations, tripStep } from './route.js'
import { laserPlot } from './laserPlot.js'
import { clamp, items, slabCount, slabLimit, SAD, laserCheck, tankExercise, waterSetup } from './geometry.js'
import { distanceExercise, pendantReach, verticalTravel } from './pendant.js'

const fmt = n => n.toFixed(1)
const el = id => document.getElementById(id)

function instruction(stage, distance) {
  if (stage === 2) return 'Compare both distances in Notes. Did SAD change?'
  const goal = stage ? 105 : 100
  if (Math.abs(distance - goal) < 1e-7)
    return stage ? 'Record the new distance of 105.0 cm.' : 'Record 100.0 cm over solid water.'
  const direction = distance < goal ? 'Lower' : 'Raise'
  return direction + ' the couch to reach ' + fmt(goal) + ' cm.'
}

export function notebook(rows, row, btn) {
  const controls = row(btn('exportODI','Download CSV'), btn('clearODI','Clear notes'))
  return `<p>The optical distance indicator (ODI) measures from the source to the first surface on the central axis. Record a reading from the pendant or Laboratory → Couch.</p>
    <p>With the gantry overhead and solid water on the couch, record 100.0 cm. Lower the couch 5 cm and record again. Which distance stayed fixed, SAD or ODI?</p>
    ${rows.length ? controls : '<p>No readings yet.</p>'}
    <table id="odiNotes">
      <thead><tr><th>Surface</th><th>Gantry</th><th>Slabs</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${r.name}</td><td>${fmt(r.gantry)}°</td>
        <td>${r.slabs??'—'}</td><td>${fmt(r.z)}</td><td>${fmt(r.distance)}</td></tr>`).join('')}</tbody>
    </table>`
}

const names = {pendant:'pendant', door:'door', shelf:'storage', console:'console', hall:'corridor', atrium:'atrium', maze:'maze'}
const bbLabel = {carried:'Carrying BB', shelf:'BB in storage', couch:'BB on couch'}
const byId = id => el(id+'Target')

function mapView(current,s,open,key) {
  const carried = Object.keys(s.carried).map(k=>bays[k].label)
  const links = [
    ['pendant','vault','01 · Vault','Couch pendant'],['maze','maze','Maze','Turn toward exit'],
    ['door','access','Access door',open ? 'Open' : 'Closed'],['hall','hall','Staff corridor','Directory'],
    ['shelf','storage','02 · Storage','Equipment rack'],['console','control','03 · Control','Delivery console'],
  ]
  return `<p>${rooms[current]} · ${bbLabel[bbLocation(s)]} · Beam off</p>
    ${carried.length ? '<p>On cart · '+carried.join(' · ')+'</p>' : ''}
    <div class="workspaceMap">
      <button data-stop="atrium" aria-current="${current==='atrium'?'location':'false'}" style="--accent:#a8e7ba"><strong>Staff atrium</strong><small>Tree bench</small></button>
      <button data-stop="rounds" style="--accent:#f3ce91"><strong>Lounge · Rounds board</strong></button>
      ${suites.map(r=>`<button data-stop="${r.id}" aria-current="${current===r.id?'location':'false'}" style="--accent:${r.accent}"><strong>${r.number} · ${r.name}</strong><small>${r.action}</small></button>`).join('')}</div>
    <div class="floorPlan">${links.map(([id,room,label,detail])=>
      `<button data-stop="${id}" aria-current="${current===room ? 'location' : 'false'}"><strong>${label}</strong><small>${detail}</small></button>`).join('')}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${key.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`
}

// The application owns the experiment, physical transfers and QA records.
// Only activity selection and the learner's current interaction live here.
export function departmentMode({ shift, audio, walk, state, pause, refresh, rebuild, edit, notes, modal, transfer, equipment, restoreKit, record, log, review, water }) {
  const pad = el('pendant'), scene = el('scene'), consolePanel = el('consolePanel')
  const activity = el('activity'), door = el('door'), doorStatus = el('doorStatus')
  const targets = ['pendant','door','shelf','console']
  const targetsByRoom = {vault:'pendant',maze:'door',hall:'door',storage:'shelf',control:'console'}
  for (const {id,name} of [...suites,{id:'rounds',name:'Rounds board'}]) {
    const target = byId('console').cloneNode(true)
    target.id = id+'Target'
    byId('console').after(target)
    targets.push(id)
    targetsByRoom[id==='rounds'?'atrium':id] = id
    names[id] = name
  }
  const height = el('pendantZ')
  const jogs = pad.querySelectorAll('[data-jog]')
  const guides = pad.querySelectorAll('[data-guide]')
  const [low, high] = verticalTravel
  height.min = low
  height.max = high
  let active = false, blocked = '', available = '', held = '', next = 'pendant'
  let lastRecord = null, recordedBB = null, returned = false
  const labLabel = scene.getAttribute('aria-label')
  const currentRoom = () => roomAt(walk.pose.x,walk.pose.z)
  const location = () => bbLocation(state())
  const assembly = () => activity.value === 'assembly'
  const ball=new BallSeries()
  const wl=()=>activity.value==='wl'
  const patterns=patternPanel({modal,shift,state,refresh,rebuild,log,activity,
    ready:id=>active && held===id && !blocked && !exposure.on,
    disarm(){control.disarm(); exposure.message=''},
  })
  const pattern=patterns.current
  const factors=()=>activity.value==='factors'
  const projection=()=>wl() || !!pattern()
  const delivery=()=>projection() || waterTask()
  const waterTask = () => activity.value === 'water' || factors() || assembly()
  const usingKit = () => held === 'rack' || held === 'bench'
  let lab = new WaterStudy()
  const board = workBoard({shift,modal,state,waterLab:()=>workspaces.dosimetry(),blocked:()=>blocked,choose(){
    activity.value = 'bb'
    lastRecord = recordedBB = null
    returned = false
    refresh()
  }})
  const simulation = startOffset(), fields = fieldDefaults()
  const meter = instrumentBench({modal,water,shift,state,review:()=>workspaces.dosimetry()})
  const workspaces = {
    meter:meter.open,
    office:board.open,
    dosimetry:()=>waterStudy(lab,modal,state(),water,shift,meter.open,()=>{
      activity.value = 'assembly'
      comparison = ''
      if (!active) select(true)
      else refresh()
    }),
    planning:()=>fieldStudy(fields,modal,state,rebuild,shift),
    simulation:()=>sectionStudy(simulation,modal,refresh,shift),
  }
  for (const [id] of assignments) workspaces[id]=()=>{
    el('dialog').close()
    activity.value=id
    activity.onchange()
  }
  const fold=el('foldTask')
  function foldTask(small) {
    el('vaultTask').classList.toggle('folded',small)
    fold.setAttribute('aria-expanded',String(!small))
    fold.title=small?'Expand activity panel':'Collapse activity panel'
    fold.setAttribute('aria-label',fold.title)
  }
  fold.onclick=()=>foldTask(fold.getAttribute('aria-expanded')==='true')
  const routes = new StaffRoutes()
  routes.onFitting=(id,part)=>{
    const [u,v]={cabinet:[225,-219],drawer:[536,89],light:[8,143]}[part]??[0,0]
    audio.effect(part,{...worldAt(suiteById[id],u,v),y:-22})
  }
  const rounds = shiftPanel(shift,modal,workspaces,id=>walk.approach(id),routes,()=>{
    modal('Afternoon · Measure a field profile',`
      <section class="study"><small>Sam · Dosimetry lab</small>
      <p>Use a connected, centered chamber in a full, level tank at 100 cm SSD. Use zero couch and collimator angles and retracted leaves.</p>
      <p>In Control choose Field survey at 5 cm. Use the next X button for a 10 × 10 cm square. Each move changes the couch position. Enable and start each sample separately.</p>
      <p>Review the 50% width and the 80–20% penumbra on each side. Save the results to your shift. Return X to 0 before a depth measurement.</p>
      <button class="action" id="profileStart">Select water exposure</button>
      <button class="border" id="profileReview" ${water.logs.survey.length?'':'disabled'}>Review survey</button></section>`)
    el('profileStart').onclick = ()=>{
      activity.value = 'water'
      comparison = 'survey'
      el('dialog').close()
      refresh()
    }
    el('profileReview').onclick = ()=>water.review('survey')
  })
  el('shiftLog').onclick = rounds.open
  el('cartButton').onclick = ()=>{
    const s=state(), keys=Object.keys(s.carried).sort((a,b)=>bays[a].code.localeCompare(bays[b].code))
    const parked=routes.parked, room=currentRoom()
    if (held || (!keys.length && !parked)) return
    const pad=parkCart(room,walk.pose)
    const canMove=parked ? parkingPads[room]===parked : !!pad
    modal('Equipment cart',`<section class="study" id="cartContents">
      <small>${keys.length} on cart · Bay numbers</small>
      ${keys.map(k=>'<p>'+bays[k].code+' · '+bays[k].label+(k==='slabs'?' · '+slabCount(s)+' plates':'')+'</p>').join('')}
      <button class="action" id="parkCart" ${canMove?'':'disabled'}>${parked?'Collect cart':'Park in this room'}</button>
      <p>${parked?'Parked in '+parked.label+'. Return there to collect it.':!pad?'Use a clear parking spot in Storage or the vault.':walk.cart()?'The cart follows you. Turn or look down to see the handle while walking.':'Cart tucked away. Step into a wider space to see it.'}</p>
      <p class="muted">Use the rack to return cases or the pendant to unload. Close views move the cart out of sight.</p>
    </section>`)
    el('parkCart').onclick=()=>{
      if (!canMove) return
      routes.parked=parked?null:pad
      audio.effect('brake',null,1,parked?1.15:.94)
      el('dialog').close()
      refresh()
    }
    refresh()
  }
  const staff = el('staffTarget'), guest=el('visitorTarget')
  const roomButton=el('roomButton'), wallKey=el('wallKey')
  wallKey.onclick=()=>{
    const id=currentRoom()
    if (!active || held || blocked || !suiteById[id] || wallKey.hidden) return
    if (!routes.dim.delete(id)) routes.dim.add(id)
    routes.onFitting(id,'light')
    refresh()
  }
  guest.onclick=()=>{
    if (!guest.hidden && routes.visit && !held) rounds.talk(routes.visit.home)
  }
  roomButton.onclick=()=>{
    if (!active || held || blocked) return
    const id=currentRoom()
    if (suiteById[id]) return roomPanel(id,routes,walk.pose,modal,refresh)
    const entry=nearEntrance(walk.pose)
    if (entry) {
      if (!routes.slide(entry.id,walk.pose)) el('walkInfo').textContent='Clear the doorway first'
      refresh()
    }
  }
  let visited=false
  el('startShift').onclick=()=>{
    el('tools').click()
    if (held) hold('',false)
    const first=!visited
    if (first) walk.startShift()
    select(true)
    if (!first) {
      const stop=destination('office',walk.pose.x,door.checked)
      walk.approach('office')
      if (stop==='door') {
        modal('Vault door closed','<p>Open the vault door with the interaction key or door prompt, then choose Studio → Start shift in Physics again.</p>')
        return
      }
    }
    shift.onHandoff=id=>routes.send(id)
  }
  staff.onclick = ()=>{ if (!blocked && !held && !staff.hidden) rounds.talk(currentRoom()) }
  el('studies').onclick = () => {
    el('tools').click()
    modal('Phantom workstations','<div class="study"><p>Open an experiment directly or visit its room in Department.</p>'+
      suites.slice(1).map(r=>'<button class="border" data-study="'+r.id+'">'+r.name+' · '+r.action+'</button>').join('')+
      '<button class="border" data-study="meter">Instrument bench · Bias and polarity</button></div>')
    for (const button of document.querySelectorAll('[data-study]')) button.onclick = workspaces[button.dataset.study]
  }
  el('workBoard').onclick = () => lab.active && assembly() ? workspaces.dosimetry() : board.open()
  el('recenterBB').onclick = () => {
    if (held === 'pendant' && !blocked && board.job?.recenter(state())) rebuild()
  }
  const history = new KitHistory()
  const snapshot = () => ({setup:state(),meter:water.meter,activity:activity.value,comparison,returned})
  function restore(redo) {
    if (blocked || !usingKit()) return
    const saved = history.move(snapshot(),redo)
    if (!saved) return
    activity.value = saved.activity
    comparison = saved.comparison
    returned = saved.returned
    recordedBB = saved.setup.objects.bb
    exposure.message = ''
    restoreKit(saved.setup,saved.meter)
  }
  el('kitUndo').onclick = () => restore(false)
  el('kitRedo').onclick = () => restore(true)
  const station = kitPanel(handleEquipment, (key,value) => {
    if (held !== 'bench' || blocked) return
    history.save(snapshot())
    if (['lead','x','y'].includes(key)) {
      placeBase(state(),key,value)
      exposure.message=''
      return rebuild()
    }
    if (Object.hasOwn(environment,key)) exposure.message = ''
    edit(key,value)
  })
  function stackControls(id) {
    const container=el(id)
    container.className='stackControl'
    container.innerHTML='<button aria-label="Remove one slab">−</button><output></output><button aria-label="Add one slab">+</button>'
    const [minus,plus]=container.querySelectorAll('button')
    function adjust(delta) {
      if (blocked || held!==(id==='kitStack'?'bench':'pendant') || !state().objects.slabs) return
      if (held==='bench') history.save(snapshot())
      edit('slabs',slabCount(state())+delta)
    }
    minus.onclick=()=>adjust(-1)
    plus.onclick=()=>adjust(1)
    return s=>{
      container.hidden=!s.objects.slabs || (id==='kitStack' && held!=='bench')
      if (container.hidden) return
      const n=slabCount(s)
      container.querySelector('output').textContent=n+' × 2 cm · '+2*n+' cm'
      minus.disabled=n<=1
      plus.disabled=n>=slabLimit(s)
    }
  }
  const pendantStack=stackControls('pendantStack'), kitStack=stackControls('kitStack')
  function handleEquipment(key,action) {
    function move() {
      if (blocked || !active || !usingKit() || (held === 'bench' && !assembly())) return
      if (held === 'rack' ? rackAction(state(),key) !== action : !benchActions(state(),key).includes(action)) return
      history.save(snapshot())
      if (held === 'rack') {
        if (key === 'bb') returned = action === 'return' && !!lastRecord
        if (action === 'take' && !assembly() && !(wl() && key==='bb') && !(pattern() && key==='slabs')) activity.value = key === 'bb' ? 'bb' : 'assembly'
      }
      if (key === 'bb' && ['take','place'].includes(action)) lastRecord = recordedBB = null
      exposure.message = ''
      if (key==='water' && ['place','prepare'].includes(action)) comparison = ''
      equipment(key,action)
    }
    const base = ['slabs','bb'].find(k=>state().objects[k])
    if (action !== 'place' || !base || key === 'ruler') return move()
    modal('Replace the couch setup?',
      '<p>Return '+bays[base].label+' to storage and place '+bays[key].label+
      ' on the couch. Keep your readings.</p><div class="row"><button id="replaceBase">Replace</button><button id="keepBase">Cancel</button></div>')
    el('keepBase').onclick = () => el('dialog').close()
    el('replaceBase').onclick = () => { el('dialog').close(); move() }
  }

  // Signal and charge follow the Laboratory meter. The two comparison
  // modes select independent logs without changing the meter.
  let comparison = ''
  function measurementError(s) {
    if (pattern()) return pattern().issue(s)
    if (wl()) return ballIssue(s)
    if (factors()) {
      const point=surveyPoint(s)
      return point.error || (point.x!==0?'Set chamber X to zero.':'')
    }
    if (assembly() && !tankExercise(s)) return assemblyIssue(s)
    if (comparison === 'survey') return surveyPoint(s).error
    if (comparison === 'pair') return compareSignals(s).error
    return sample(s,waterSetup(s)).error
  }
  const operating = () => active && held === 'console' && delivery() && !blocked
  const control = controlRoom({
    station:()=>held, operating, refresh, audio,
    pose:()=>walk.pose, equipmentError:()=>measurementError(state()),
    acquire() {
      if (pattern()) return pattern().acquire(state(),record)
      if (wl()) return ball.acquire(state(),record)
      const result = water.acquire(comparison)
      if (result && assembly() && lab.active) {
        if (comparison==='pair') lab.observe(state(),'pair',water.logs.pairs.at(-1))
        else if (!comparison && water.meter) lab.observe(state(),'charge',water.logs.exposures.at(-1))
      }
      return result
    },
  })
  const {exposure,check,interrupt} = control
  el('waterLog').onclick = el('consoleReview').onclick = () => projection()?review():water.review(comparison)
  const editingWater = () => operating() && waterTask() && !exposure.on
  el('consoleSurvey').innerHTML = surveyControls()
  el('consoleSurvey').onchange = e => {
    const input = e.target
    if (!editingWater() || comparison !== 'survey') return refresh()
    control.disarm()
    if (!input.validity.valid) return refresh()
    exposure.message = ''
    edit(input.dataset.survey,+input.value)
  }
  el('nextProfile').onclick = ()=>{
    if (!editingWater() || comparison!=='survey') return
    const x = nextProfileStop(water.logs.survey) ?? 0
    control.disarm()
    exposure.message = ''
    edit('width',10)
    edit('position',x)
  }
  el('nextFactor').onclick=()=>{
    if (!factors() || !editingWater()) return
    control.disarm()
    exposure.message=''
    edit('width',factorSummary(water.logs.survey).next??10)
    edit('position',0)
  }
  el('saveFactors').onclick=()=>{
    const {next,text}=factorSummary(water.logs.survey)
    if (!factors() || !editingWater() || next) return
    shift.save('factors',text)
    refresh()
  }
  el('consoleMU').max = water.maxMU
  el('consoleMode').onchange = e => {
    if (!editingWater()) return refresh()
    control.disarm()
    exposure.message = ''
    comparison = ['pair','survey'].includes(e.target.value) ? e.target.value : ''
    if (comparison) refresh()
    else water.setMeter(e.target.value === 'charge')
  }
  for (const [id,key] of [['consoleDepth','depth'],['consoleMU','mu'],['consoleDrift','refDrift']]) {
    el(id).onchange = e => {
      const input = e.target
      if (!editingWater()) return refresh()
      control.disarm()
      if (!input.validity.valid || !Number.isFinite(input.valueAsNumber)) return refresh()
      exposure.message = ''
      edit(key,input.valueAsNumber)
    }
  }
  const angle=el('ballAngle')
  for (const g of angles) angle.add(new Option(g+'°',g))
  angle.onchange=()=>{
    if (!wl() || held!=='console' || exposure.on || blocked || !angles.includes(+angle.value)) return refresh()
    control.disarm()
    exposure.message=''
    edit('g',+angle.value)
  }
  el('prepareBall').onclick=()=>{
    if (held!=='pendant' || !wl() || blocked) return
    ballSetup(modal,offsets=>{
      if (held!=='pendant' || !wl() || blocked || !prepareBall(state(),offsets)) return
      ball.reset()
      exposure.message=''
      el('dialog').close()
      rebuild()
    })
  }
  el('waterPreset').onclick = () => {
    if (held !== 'pendant' || blocked) return
    modal('Set up water scan?',
      (factors()?'<p>Reset the field to 10 × 10 cm, retract leaves and reset couch and collimator angles.</p>':'')+
      '<p>Replace the couch setup with the tank and chamber, set gantry to 0°, align the surface and set the chamber to 5 cm. Keep saved readings.</p>' +
      '<div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>')
    el('cancelTank').onclick = () => el('dialog').close()
    el('placeTank').onclick = () => {
      el('dialog').close()
      exposure.message=''
      comparison=factors()?'survey':''
      if (factors()) Object.assign(state(),{c:0,rot:0,x1:-5,x2:5,y1:-5,y2:5,leaves:state().leaves.map(()=>[-20,20])})
      water.setup()
    }
  }
  function hideTargets() {
    available = ''
    staff.hidden = guest.hidden = wallKey.hidden = roomButton.hidden = true
    for (const id of targets) byId(id).hidden = true
  }
  function hold(id,restore = true) {
    interrupt()
    history.clear()
    held = id
    walk.hold(id,restore)
    station.show(usingKit())
    pad.hidden = id !== 'pendant'
    consolePanel.hidden = id !== 'console'
    document.body.classList.toggle('operating',!!id)
    hideTargets()
    if (id) {
      const panel = usingKit() ? station.panel : id === 'pendant' ? pad : consolePanel
      panel.scrollTop = 0
      if (id === 'console') el('watch').scrollTop = el('desk').scrollTop = 0
      const close = id === 'console' ? el('leaveConsole') : panel.querySelector('button')
      close.focus({preventScroll:true})
    } else scene.focus({preventScroll:true})
    refresh()
  }
  function select(on) {
    if (active === on) return
    if (on) { pause(); visited=true }
    if (held) hold('',false)
    active = on
    hideTargets()
    el('departmentHud').hidden = !on
    document.body.classList.toggle('department',on)
    el('labMode').setAttribute('aria-pressed',!on)
    el('departmentMode').setAttribute('aria-pressed',on)
    scene.setAttribute('aria-label',on
      ? 'Department. Walk or select a station on the map. Press '+walk.interact.toUpperCase()+' to interact.'
      : labLabel)
    walk.department(on)
    refresh()
  }
  function toggleDoor() {
    if (!walk.inDoorway) door.click()
  }
  function use(id) {
    if (!active || held || !id || (blocked && id !== 'door')) return
    if (id === 'switch') return wallKey.click()
    if (id === 'visitor') return guest.click()
    if (id === 'suiteDoor') return roomButton.click()
    if (id === 'staff') return staff.click()
    if (id !== available && !byId(id).classList.contains('near')) return walk.approach(id)
    if (id === 'door') return toggleDoor()
    if (id === 'rounds') return rounds.board()
    if (workspaces[id]) return workspaces[id]()
    if (routes.parked && ['pendant','shelf'].includes(id) && parkingPads[currentRoom()]!==routes.parked) {
      return modal('Cart parked','<p>Collect the cart in '+routes.parked.label+' before handling equipment here. Use Cart → Collect cart in that room.</p>')
    }
    if (id === 'shelf') return hold('rack')
    if (assembly() && id === 'pendant') return hold('bench')
    if (id === 'console' && !delivery()) activity.value = waterSetup(state()) ? 'water' : 'bb'
    hold(id)
  }
  el('labMode').onclick = () => select(false)
  el('departmentMode').onclick = () => select(true)
  el('approach').onclick = () => {
    if (next==='compare') return rounds.open()
    if (available === 'door' && destination(next,walk.pose.x,door.checked) === 'door') toggleDoor()
    else walk.approach(next)
  }
  el('leaveKit').onclick = el('putDown').onclick = el('leaveConsole').onclick = () => hold('')
  el('consoleDoor').onclick = toggleDoor
  el('tripLog').onclick = () => review()
  activity.onchange = () => {
    if (factors()) comparison='survey'
    exposure.message=''
    if (held) hold('')
    else refresh()
    scene.focus({preventScroll:true})
  }
  el('map').onclick = () => {
    modal('Department map',mapView(currentRoom(),state(),door.checked,walk.interact))
    for (const b of document.querySelectorAll('[data-stop]')) b.onclick = () => {
      el('dialog').close()
      walk.approach(b.dataset.stop)
    }
  }
  for (const id of targets) byId(id).onclick = () => use(id)
  el('bbTransfer').onclick = () => {
    if (held !== 'pendant' || blocked) return
    if (!wl()) activity.value = 'bb'
    if (location() === 'couch') transfer('collect')
    else if (location() === 'carried') {
      const assignment = board.job && !board.job.after ? board.job : null
      modal(assignment ? 'Load the reported setup?' : 'Place BB at isocenter?',
        (assignment ? '<p>Replace the couch setup and laser offsets with the reported 5 mm mismatch. Start a fresh comparison and keep your QA log.</p>' :
          '<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>') +
        '<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>')
      el('cancelBB').onclick = () => el('dialog').close()
      el('placeBB').onclick = () => {
        el('dialog').close()
        lastRecord = recordedBB = null
        transfer('place',assignment)
      }
    }
  }
  el('consoleRecord').onclick = () => {
    if (held !== 'console' || blocked) return
    const row = record()
    if (!row) return
    board.job?.observe(state())
    lastRecord = row
    recordedBB = state().objects.bb
    refresh()
  }
  document.addEventListener('keydown', e => {
    if (!active || e.repeat || e.ctrlKey || e.metaKey || e.altKey || el('dialog').open) return
    if (e.key === 'Escape' && held) {
      e.preventDefault()
      hold('')
    }
    if (e.key.toLowerCase() === walk.interact && !e.target.matches?.('input,select,textarea')) {
      if (held) hold('')
      else use(available)
    }
  })
  for (const button of jogs) button.onclick = () => {
    edit('z',clamp(state().z + Number(button.dataset.jog), low, high))
  }
  for (const button of guides) button.onclick = () => {
    const key = button.dataset.guide
    edit(key,!state()[key])
  }
  height.onchange = () => {
    if (Number.isFinite(height.valueAsNumber)) edit('z',clamp(height.valueAsNumber, low, high))
    height.value = fmt(state().z)
  }

  function deliveryView(s) {
    const setup = waterSetup(s), on = exposure.on
    el('ballControls').hidden=!wl()
    el('waterControls').hidden=projection()
    el('consoleMode').disabled=factors() || on
    el('factorControls').hidden=!factors()
    if (factors()) {
      const {next,text}=factorSummary(water.logs.survey)
      el('factorText').textContent='Relative to 10 × 10 · '+text
      el('nextFactor').disabled=on || !setup
      el('nextFactor').textContent=next?'Set '+next+' × '+next+' cm · X = 0':'Restore 10 × 10 cm'
      el('saveFactors').disabled=!!next || on
      el('saveFactors').textContent=shift.records.get('factors')===text?'Saved to shift':'Save factors to shift'
    }
    if (wl()) {
      angle.value=s.g
      angle.disabled=on
      el('ballTable').innerHTML=ball.table(s,log)
    }
    el('consoleMode').value = comparison || (water.meter ? 'charge' : 'signal')
    el('consoleMUrow').hidden = !!comparison || !water.meter
    el('driftRow').hidden = comparison !== 'pair'
    el('consoleDrift').value = fmt(s.refDrift ?? 0)
    el('consoleDrift').disabled = on || !s.objects.water?.detector
    el('consoleSurvey').hidden = comparison !== 'survey'
    el('nextProfile').hidden = factors() || comparison !== 'survey'
    if (waterTask() && comparison === 'survey') {
      syncSurvey(el('consoleSurvey'),s,on)
      const x = nextProfileStop(water.logs.survey)
      el('nextProfile').disabled = on || !setup || !!s.rot
      el('nextProfile').textContent = x==null ? 'Return to 10 × 10 · X = 0' : 'Set 10 × 10 · Next X = '+fmt(x)+' cm'
    }
    el('consoleMU').value = water.mu
    el('consoleDepth').value = setup?.depth == null ? '' : fmt(setup.depth)
    el('consoleDepth').disabled = on || !setup
    el('consoleMU').disabled = on
    const reason = check()
    el('startBeam').disabled = !!reason
    el('startBeam').hidden = on
    el('stopBeam').hidden = !on
    el('waterGuide').hidden = !assembly() || !lab.active
    if (!el('waterGuide').hidden) el('waterGuide').textContent = lab.next(s)[1]
    el('conditions').textContent = conditions(s) ? 'Simulated · ' + conditions(s) : ''
    el('tankMonitor').textContent = setup
      ? 'Water SSD ' + (setup.ssd == null ? '—' : fmt(setup.ssd)+' cm') + ' · Gantry ' + fmt(s.g) + '°'
      : 'No water setup'
    el('exposureStatus').textContent = on ? 'Simulated beam on' : reason || 'Beam off · Door closed'
    el('exposureResult').textContent = exposure.message
    const count = projection()?log.length:water.count(comparison)
    el('consoleReview').disabled = !count || on
    el('consoleReview').textContent = 'Review ' + count
  }

  function consoleView(s) {
    el('delivery').hidden = !delivery()
    el('laserStation').hidden = delivery()
    el('stationTitle').textContent = pattern()?.spec.title || (wl() ? 'Winston–Lutz · mm' : waterTask() ? 'Delivery · Water phantom' : 'Room laser check')
    el('consoleDoor').textContent = door.checked ? 'Close door' : 'Open door'
    if (delivery()) return deliveryView(s)
    el('laserBrief').hidden = !board.job
    if (board.job) {
      el('jobReadings').innerHTML = jobComparison(board.job)
      el('jobNext').textContent = board.job.next(s)[1]
    }
    const check = laserCheck(s)
    const ready = check && s.laser && !blocked
    el('consoleViews').innerHTML = check ? laserPlot(check,s.laser,'consoleGrid') : ''
    el('consoleDistance').textContent = ready ? fmt(check.distance)+' mm' : '—'
    el('consoleVector').textContent = !check ? 'Place the BB on the couch first.' :
      !s.laser ? 'Room lasers are off. Turn them on at the pendant.' :
      'Laser − BB (X, Y, Z) · ' + check.residual.map(fmt).join(' / ') + ' mm'
    el('consoleRecord').disabled = !ready
    el('consoleSaved').textContent = lastRecord
      ? 'Saved to QA log · ' + fmt(lastRecord.metrics['Distance (mm)']) + ' mm' : 'Esc to leave console'
  }
  function sync(distance, surface, reason) {
    blocked = reason
    el('studies').disabled = !!blocked || !!held
    if (exposure.on && check()) return interrupt()
    control.sync()
    document.body.classList.toggle('beamOn',exposure.on)
    el('beamStatus').textContent = exposure.on ? 'Simulated beam on' : 'Beam off'
    activity.disabled = exposure.on
    const valid = Number.isFinite(distance) && !blocked
    for (const b of document.querySelectorAll('[data-act=saveODI]')) b.disabled = !valid
    for (const counter of document.querySelectorAll('.noteCount')) counter.textContent = notes.length
    if (!active) return
    const s = state(), loc = location()
    if (lastRecord && (!log.includes(lastRecord) || (s.objects.bb && s.objects.bb !== recordedBB)))
      lastRecord = recordedBB = null
    if (loc !== 'shelf' || !lastRecord) returned = false
    const stage = distanceExercise(notes,slabCount(s))
    const exercise = s.g % 360 === 0 && surface === items.slabs[0]
    const trip = activity.value === 'bb'
    const setup = waterTask() && waterSetup(s)
    patterns.sync(s,exposure.on)
    const waterStep = !setup ? ['Setup','Use the pendant to set up the water phantom and chamber.','pendant'] :
      exposure.on ? ['Beam on','Simulated exposure in progress. Stop to interrupt.','console'] :
      ['Delivery', held === 'console' ? check() || 'Start the simulated beam to log a reading.' :
        'Leave the vault and use the delivery console in Control.','console']
    // A valid off-axis survey need not pass the on-axis depth check.
    const comparing = assembly() && comparison && (held === 'console' || !measurementError(s))
    const manual = assembly() && (lab.active ? lab.next(s) : !comparing && assemblyStep(s))
    const job = trip && board.job
    el('workBoard').textContent = lab.active && assembly() ? 'Notebook · Water QA' : board.job ? 'Notebook · Morning QA' : 'Work board'
    const cartCount=Object.keys(s.carried).length
    el('cartButton').hidden=!!held || !!blocked || (!cartCount && !routes.parked)
    el('cartButton').textContent=routes.parked?'Parked · '+cartCount:'Cart · '+cartCount
    el('shiftLog').hidden = el('workBoard').hidden = !!held || !!blocked
    const [progress,hint,goal] = patterns.guide(s) || (factors() && setup && ['Factors','At Control, sample 10, 5, 15 and 20 cm fields at X = 0. Save the ratios.','console']) || (wl() && ball.next(s,log)) || (job && job.next(s)) || manual || (waterTask() ? waterStep : trip ? tripStep(loc,lastRecord,returned,s.laser) :
      [exercise ? ['1 of 2','2 of 2','Recorded'][stage] : 'Explore',
       exercise ? instruction(stage,distance) : 'Explore this setup or select solid water with the gantry overhead in Laboratory.', 'pendant'])
    next = goal
    el('taskStage').textContent = blocked ? 'Inspection' : progress
    el('taskHint').textContent = blocked || hint
    el('bbStatus').textContent = assembly() ? Object.keys(s.carried).length+' on cart' : bbLabel[loc]
    el('waterLog').hidden = !waterTask() || !!blocked
    const count = water.count(comparison)
    el('waterLog').disabled = !count || exposure.on
    el('waterLog').textContent = 'Review ' + count
    el('waterPreset').hidden = activity.value !== 'water' && !factors()
    el('tripLog').hidden = !(trip || projection()) || !!blocked || exposure.on
    el('tripLog').textContent = 'QA log ' + log.length
    el('vaultTask').querySelector('[data-act=odiBook]').hidden = trip || delivery()
    el('approach').hidden = !!blocked
    if (usingKit()) {
      kitStack(s)
      el('kitUndo').disabled = !history.past.length
      el('kitRedo').disabled = !history.future.length
    }
    if (held === 'rack' && !assembly()) return station.sync(s,held,blocked || (projection() ? hint :
      'Select a case or use the list. Take the BB for the laser check or other equipment for manual setup.'))
    if (usingKit()) return station.sync(s,held,blocked || (goal === 'pendant' && held === 'rack' ?
      'Kit ready. Leave the rack and go to the couch.' : goal === 'console' ?
      'Ready. Leave the vault and use the control console.' : hint))
    if (held === 'console') return consoleView(s)
    if (held !== 'pendant') return
    pendantStack(s)
    el('recenterBB').hidden = !(job && job.before && s.objects.bb?.morningCheck)
    el('prepareBall').hidden = !wl() || loc==='shelf'
    el('bbTransfer').hidden = !!pattern() || loc === 'shelf' || waterTask() || (wl() && loc==='carried')
    el('bbTransfer').textContent = loc === 'carried' ? 'Place BB on couch' : 'Collect BB from couch'
    el('pendantODI').textContent = valid ? fmt(distance) + ' cm' : '—'
    el('hitSurface').textContent = (surface || 'No surface on axis') + ' · SAD ' + fmt(SAD) + ' cm'
    if (document.activeElement !== height) height.value = fmt(s.z)
    for (const b of jogs) b.disabled = +b.dataset.jog < 0 ? s.z <= low : s.z >= high
    for (const b of guides) b.setAttribute('aria-checked', s[b.dataset.guide])
    const last = notes.at(-1)
    el('recordStatus').textContent = last ? 'Last saved · ' + fmt(last.distance) + ' cm' : 'Esc to put down'
  }

  function draw(camera) {
    if (!active) return
    const pose = walk.pose, room = currentRoom(), s = state()
    const write = (node,text) => { if (node.textContent !== text) node.textContent = text }
    write(el('vaultTask').querySelector('.zone'), rooms[room])
    write(doorStatus,walk.inDoorway ? 'Clear doorway' : door.checked ? 'Door open' : 'Door closed')
    if (usingKit()) return station.draw(camera)
    if (held) return
    available = ''
    const w = scene.clientWidth, h = scene.clientHeight
    const entry=room==='atrium' && nearEntrance(pose)
    roomButton.hidden=!!blocked || (!suiteById[room] && !entry)
    if (!roomButton.hidden) {
      write(roomButton,entry ? (routes.closed.has(entry.id)?'Open ':'Close ')+entry.name+' door' : 'Room controls')
      if (entry && routes.closed.has(entry.id)) available='suiteDoor'
    }
    wallKey.hidden=true
    if (suiteById[room] && !blocked) {
      const sw=worldAt(suiteById[room],13,143)
      if (Math.hypot(sw.x-pose.x,sw.z-pose.z)<165) {
        const p=new Vector3(sw.x,0,sw.z).project(camera)
        if (Math.abs(p.x)<1 && Math.abs(p.y)<1 && Math.abs(p.z)<1) {
          available='switch'
          wallKey.hidden=false
          wallKey.style.left=clamp((1+p.x)*w/2,85,w-85)+'px'
          wallKey.style.top=clamp((1-p.y)*h/2,62,h-45)+'px'
          write(wallKey.lastElementChild,routes.dim.has(room)?'Brighten lights':'Dim lights')
        }
      }
    }
    let nearest = Infinity
    for (const id of targets) {
      const target = byId(id)
      if (targetsByRoom[room] !== id || (blocked && id !== 'door') || (id === 'door' && walk.inDoorway)) {
        target.hidden = true
        continue
      }
      const reach = id === 'pendant' ? pendantReach(pose,s) : null
      const point = reach?.point ?? stations[id].clone()
      const distance = Math.hypot(point.x-pose.x,point.z-pose.z)
      const near = reach ? reach.near : distance <= (suiteById[id] ? 245 : id==='console' || id==='rounds' ? 185 : 135)
      if (id==='rounds' && distance>370) { target.hidden=true; continue }
      point.project(camera)
      target.hidden = Math.abs(point.x)>=1 || Math.abs(point.y)>=1 || Math.abs(point.z)>=1
      if (target.hidden) continue
      if (near) { available = id; nearest = Math.hypot(point.x,point.y) }
      target.style.left = clamp((1+point.x)*w/2, 98, w-98) + 'px'
      target.style.top = clamp((1-point.y)*h/2, 60, h-12) + 'px'
      target.classList.toggle('near',near)
      const label = suiteById[id]?.action ?? {pendant:assembly() ? 'Set up equipment' : 'Use pendant',door:door.checked ? 'Close door' : 'Open door',
        shelf:'Open rack',console:'Use console',rounds:'Today’s rounds'}[id]
      const title = suiteById[id]?.name ?? {pendant:'Couch pendant',door:'Vault door',shelf:'Equipment rack',console:'Console',rounds:'Rounds board'}[id]
      write(target.lastElementChild,near ? label : title+' · '+fmt(distance/100)+' m')
    }
    const person = !blocked && speaker(room,routes)
    staff.hidden = true
    if (person && Math.hypot(person.point.x-pose.x,person.point.z-pose.z)<335) {
      const p = person.point.project(camera)
      if (Math.abs(p.x)<1 && Math.abs(p.y)<1 && Math.abs(p.z)<1) {
        const selected = Math.hypot(p.x,p.y)<nearest
        if (selected) { available = 'staff'; nearest=Math.hypot(p.x,p.y) }
        staff.hidden = false
        staff.classList.toggle('near',selected)
        staff.style.left = clamp((1+p.x)*w/2,68,w-68)+'px'
        staff.style.top = clamp((1-p.y)*h/2+36,58,h-40)+'px'
        write(staff.lastElementChild,'Talk to '+person.name)
      }
    }
    guest.hidden=true
    const visitor=routes.visit
    if (visitor && !blocked && roomAt(visitor.x,visitor.z)===room && Math.hypot(visitor.x-pose.x,visitor.z-pose.z)<335) {
      const p=new Vector3(visitor.x,-15,visitor.z).project(camera)
      if (Math.abs(p.x)<1 && Math.abs(p.y)<1 && Math.abs(p.z)<1) {
        const selected=Math.hypot(p.x,p.y)<nearest
        if (selected) {
          available='visitor'
          staff.classList.remove('near')
        }
        guest.hidden=false
        guest.classList.toggle('near',selected)
        guest.style.left=clamp((1+p.x)*w/2,68,w-68)+'px'
        guest.style.top=clamp((1-p.y)*h/2+36,58,h-40)+'px'
        write(guest.lastElementChild,'Talk to '+people[visitor.home][0])
      }
    }
    wallKey.classList.toggle('near',available==='switch')
    el('departmentHud').classList.toggle('talkingRange',available==='staff' || available==='visitor')
    if (next==='compare') return write(el('approach'),'Compare runs')
    const stop = destination(next,pose.x,door.checked)
    write(el('approach'),stop === 'door' && available === 'door' ? 'Open door' : 'Go to ' + (assembly() && stop==='pendant' ? 'couch' : names[stop]))
  }
  function reset() {
    select(false)
    control.reset()
    ball.reset()
    patterns.reset()
    foldTask(false)
    routes.reset()
    shift.reset()
    shift.onHandoff=null
    visited=false
    meter.reset()
    board.reset()
    lab = new WaterStudy()
    Object.assign(simulation,startOffset())
    Object.assign(fields,fieldDefaults())
    recordedBB = lastRecord = null
    returned = false
    comparison = ''
    activity.value = 'odi'
    exposure.message = ''
  }
  function advanceStaff(time) {
    if (!active || document.hidden) return false
    const doors=routes.advanceDoors(time)
    const id=el('dialog').open && el('dialog').querySelector('.staffChat')?.dataset.speaker
    routes.greeting=greeting(routes.greeting,id,time,id && matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (held || el('dialog').open) {
      routes.lastTick=null
      return doors || routes.greeting?.progress<1
    }
    const room=currentRoom()
    if (suiteById[room] || room==='atrium' || room==='control') routes.advanceRoutine(time,room)
    else routes.lastTick=null
    const trip=routes.trip
    const walking=routes.advance(room,walk.pose,time)
    if (trip?.room===room) {
      const step=Math.floor(Math.abs(trip.from-routes.position(room))*2.1)
      if (step>(trip.step??0)) {
        const person=speaker(room,routes)
        if (person) audio.effect('step',{...person.point,y:-120},.38,1.04)
        trip.step=step
      }
    }
    const visitor=routes.visit, previousTravel=visitor?.travel
    const handoff=(suiteById[room] || room==='atrium') && routes.advanceVisit(walk.pose,time)
    if (visitor && Math.floor(visitor.travel/57)>Math.floor(previousTravel/57) &&
        Math.hypot(visitor.x-walk.pose.x,visitor.z-walk.pose.z)<750)
      audio.effect('step',{x:visitor.x,y:-120,z:visitor.z},.45,1.09)
    return doors || walking || handoff
  }
  return {
    interact(){ if (active && !held) use(available) },
    back(){ if (held) hold('') },
    draw, sync, reset, advanceStaff, interrupt, cameraStatus:control.cameraStatus,
    get cameras() { return control.cameras }, get monitor() { return {...control.monitor,simulation,routes,shiftMinutes:shift.minutes,lastCharge:water.logs.exposures.at(-1)?.charge} },
    get beamOn() { return exposure.on }, get active() { return active } }
}
