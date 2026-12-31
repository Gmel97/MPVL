import { compareSignals } from './detector.js'
import { surveyPoint } from './survey.js'
import { surveyControls, syncSurvey } from './surveyPanel.js'
import { assemblyIssue, assemblyStep, bays, benchActions, rackAction } from './inventory.js'
import { conditions, kitPanel } from './kit.js'
import { beamBlock, SimulatedExposure } from './delivery.js'
import { sample } from './dosimetry.js'
import { bbLocation, destination, roomAt, rooms, stations, tripStep } from './route.js'
import { laserPlot } from './laserPlot.js'
import { clamp, items, SAD, laserCheck, tankExercise, waterSetup } from './geometry.js'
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
      <thead><tr><th>Surface</th><th>Gantry</th><th>Z (cm)</th><th>ODI (cm)</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${r.name}</td><td>${fmt(r.gantry)}°</td>
        <td>${fmt(r.z)}</td><td>${fmt(r.distance)}</td></tr>`).join('')}</tbody>
    </table>`
}

const names = {pendant:'pendant', door:'door', shelf:'storage', console:'console', hall:'corridor', maze:'maze'}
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
    <div class="floorPlan">${links.map(([id,room,label,detail])=>
      `<button data-stop="${id}" aria-current="${current===room ? 'location' : 'false'}"><strong>${label}</strong><small>${detail}</small></button>`).join('')}</div>
    <p>Select a station for assisted travel or walk there. At a closed door, click the marker or press ${key.toUpperCase()} to open it. Continue on foot or select the destination again.</p>
    <p>This fictional staff area illustrates access and sightlines. The door interlock is illustrative. No shielding calculation or clinical delivery is simulated.</p>`
}

// The application owns the experiment, physical transfers and QA records.
// Only activity selection and the learner's current interaction live here.
export function departmentMode({ walk, state, pause, refresh, edit, notes, modal, transfer, equipment, record, log, review, water }) {
  const pad = el('pendant'), scene = el('scene'), consolePanel = el('consolePanel')
  const activity = el('activity'), door = el('door'), doorStatus = el('doorStatus')
  const targets = ['pendant','door','shelf','console']
  const targetsByRoom = {vault:'pendant',maze:'door',hall:'door',storage:'shelf',control:'console'}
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
  const waterTask = () => activity.value === 'water' || assembly()
  const usingKit = () => held === 'rack' || held === 'bench'
  const station = kitPanel(handleEquipment, (key,value) => {
    if (held === 'bench' && !blocked) edit(key,value)
  })
  function handleEquipment(key,action) {
    function move() {
      if (blocked || !active || !usingKit() || !assembly()) return
      if (held === 'rack' ? rackAction(state(),key) !== action : !benchActions(state(),key).includes(action)) return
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
    if (assembly() && !tankExercise(s)) return assemblyIssue(s)
    if (comparison === 'survey') return surveyPoint(s).error
    if (comparison === 'pair') return compareSignals(s).error
    return sample(s,waterSetup(s)).error
  }
  const check = () => beamBlock({
    pose:walk.pose, operating:active && held === 'console' && waterTask() && !blocked,
    open:door.checked, hidden:document.hidden || el('dialog').open,
    error:measurementError(state()),
  })
  const exposure = new SimulatedExposure(check,()=>water.acquire(comparison),refresh)
  const interrupt = () => exposure.stop()
  window.addEventListener('blur',interrupt)
  window.addEventListener('pagehide',interrupt)
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) interrupt() })
  door.addEventListener('change',interrupt,true)
  el('tools').addEventListener('click',interrupt)
  el('startBeam').onclick = () => exposure.start()
  el('stopBeam').onclick = interrupt
  el('waterLog').onclick = () => water.review(comparison)
  el('consoleSurvey').innerHTML = surveyControls()
  el('consoleSurvey').onchange = e => {
    const input = e.target
    if (held !== 'console' || exposure.on || comparison !== 'survey' || !input.validity.valid) return refresh()
    exposure.message = ''
    edit(input.dataset.survey,+input.value)
  }
  el('consoleMU').max = water.maxMU
  el('consoleMode').onchange = e => {
    if (exposure.on || held !== 'console' || blocked) return refresh()
    exposure.message = ''
    comparison = ['pair','survey'].includes(e.target.value) ? e.target.value : ''
    if (comparison) refresh()
    else water.setMeter(e.target.value === 'charge')
  }
  for (const [id,key] of [['consoleDepth','depth'],['consoleMU','mu'],['consoleDrift','refDrift']]) {
    el(id).onchange = e => {
      const input = e.target
      if (held !== 'console' || exposure.on || !input.validity.valid || !Number.isFinite(input.valueAsNumber)) return refresh()
      exposure.message = ''
      edit(key,input.valueAsNumber)
    }
  }
  el('waterPreset').onclick = () => {
    if (held !== 'pendant' || blocked) return
    modal('Set up water scan?',
      '<p>Replace the couch setup with the tank and chamber, set gantry to 0°, align the surface and set the chamber to 5 cm. Keep field settings and saved readings.</p>' +
      '<div class="row"><button id="placeTank">Set up tank</button><button id="cancelTank">Cancel</button></div>')
    el('cancelTank').onclick = () => el('dialog').close()
    el('placeTank').onclick = () => {
      el('dialog').close()
      exposure.message = comparison = ''
      water.setup()
    }
  }
  function hideTargets() {
    available = ''
    for (const id of targets) byId(id).hidden = true
  }
  function hold(id) {
    interrupt()
    held = id
    walk.hold(id)
    station.show(usingKit())
    pad.hidden = id !== 'pendant'
    consolePanel.hidden = id !== 'console'
    document.body.classList.toggle('operating',!!id)
    hideTargets()
    if (id) {
      const panel = usingKit() ? station.panel : id === 'pendant' ? pad : consolePanel
      panel.scrollTop = 0
      panel.querySelector('button').focus({preventScroll:true})
    } else scene.focus({preventScroll:true})
    refresh()
  }
  function select(on) {
    if (active === on) return
    if (on) pause()
    if (held) hold('')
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
    if (id !== available) return walk.approach(id)
    if (id === 'door') return toggleDoor()
    if (assembly() && id === 'shelf') return hold('rack')
    if (assembly() && id === 'pendant') return hold('bench')
    if (id === 'shelf') {
      if (location() === 'couch') return
      activity.value = 'bb'
      const action = location() === 'carried' ? 'return' : 'take'
      returned = action === 'return' && !!lastRecord
      if (action === 'take') lastRecord = recordedBB = null
      transfer(action)
      return
    }
    if (id === 'console' && !waterTask()) activity.value = waterSetup(state()) ? 'water' : 'bb'
    hold(id)
  }
  el('labMode').onclick = () => select(false)
  el('departmentMode').onclick = () => select(true)
  el('approach').onclick = () => {
    if (available === 'door' && destination(next,walk.pose.x,door.checked) === 'door') toggleDoor()
    else walk.approach(next)
  }
  el('leaveKit').onclick = el('putDown').onclick = el('leaveConsole').onclick = () => hold('')
  el('consoleDoor').onclick = toggleDoor
  el('tripLog').onclick = () => review()
  activity.onchange = () => {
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
    activity.value = 'bb'
    if (location() === 'couch') transfer('collect')
    else if (location() === 'carried') {
      modal('Place BB at isocenter?',
        '<p>Replace the current couch setup and center the BB. Keep the laser offsets and all saved readings.</p>' +
        '<div class="row"><button id="placeBB">Place BB</button><button id="cancelBB">Cancel</button></div>')
      el('cancelBB').onclick = () => el('dialog').close()
      el('placeBB').onclick = () => {
        el('dialog').close()
        lastRecord = recordedBB = null
        transfer('place')
      }
    }
  }
  el('consoleRecord').onclick = () => {
    if (held !== 'console' || blocked) return
    const row = record()
    if (!row) return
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
    if (e.key.toLowerCase() === walk.interact && !e.target.matches?.('input,select,textarea')) use(available)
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
    el('consoleMode').value = comparison || (water.meter ? 'charge' : 'signal')
    el('consoleMUrow').hidden = !!comparison || !water.meter
    el('driftRow').hidden = comparison !== 'pair'
    el('consoleDrift').value = fmt(s.refDrift ?? 0)
    el('consoleDrift').disabled = on || !s.objects.water?.detector
    el('consoleSurvey').hidden = comparison !== 'survey'
    if (comparison === 'survey') syncSurvey(el('consoleSurvey'),s,on)
    el('consoleMU').value = water.mu
    el('consoleDepth').value = setup?.depth == null ? '' : fmt(setup.depth)
    el('consoleDepth').disabled = on || !setup
    el('consoleMode').disabled = el('consoleMU').disabled = on
    const reason = check()
    el('startBeam').disabled = !!reason
    el('startBeam').hidden = on
    el('stopBeam').hidden = !on
    el('conditions').textContent = conditions(s) ? 'Simulated · ' + conditions(s) : ''
    el('tankMonitor').textContent = setup
      ? 'Water SSD ' + (setup.ssd == null ? '—' : fmt(setup.ssd)+' cm') + ' · Gantry ' + fmt(s.g) + '°'
      : 'No water setup'
    el('exposureStatus').textContent = on ? 'Simulated beam on' : reason || 'Beam off · Door closed'
    el('exposureResult').textContent = exposure.message
  }

  function consoleView(s) {
    el('delivery').hidden = !waterTask()
    el('laserStation').hidden = waterTask()
    el('stationTitle').textContent = waterTask() ? 'Delivery · Water phantom' : 'Room laser check'
    el('consoleDoor').textContent = door.checked ? 'Close door' : 'Open door'
    if (waterTask()) return deliveryView(s)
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
    if (exposure.on && check()) return interrupt()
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
    const stage = distanceExercise(notes)
    const exercise = s.g % 360 === 0 && surface === items.slabs[0]
    const trip = activity.value === 'bb'
    const setup = waterTask() && waterSetup(s)
    const waterStep = !setup ? ['Setup','Use the pendant to set up the water phantom and chamber.','pendant'] :
      exposure.on ? ['Beam on','Simulated exposure in progress. Stop to interrupt.','console'] :
      ['Delivery', held === 'console' ? (door.checked ? 'Close the door before starting a simulated exposure.' :
        measurementError(s) || 'Start the simulated beam to log a reading. Stop cancels it.') :
        'Leave the vault and use the delivery console in Control.','console']
    // A valid off-axis survey need not pass the on-axis depth check.
    const comparing = comparison && (held === 'console' || !measurementError(s))
    const manual = assembly() && !comparing && assemblyStep(s)
    const [progress,hint,goal] = manual || (waterTask() ? waterStep : trip ? tripStep(loc,lastRecord,returned,s.laser) :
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
    el('waterPreset').hidden = activity.value !== 'water'
    el('tripLog').hidden = !trip || !!blocked
    el('tripLog').textContent = 'QA log ' + log.length
    el('vaultTask').querySelector('[data-act=odiBook]').hidden = trip || waterTask()
    el('approach').hidden = !!blocked
    if (usingKit()) return station.sync(s,held,blocked || (goal === 'pendant' && held === 'rack' ?
      'Kit ready. Leave the rack and go to the couch.' : goal === 'console' ?
      'Ready. Leave the vault and use the control console.' : hint))
    if (held === 'console') return consoleView(s)
    if (held !== 'pendant') return
    el('bbTransfer').hidden = loc === 'shelf' || waterTask()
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
    for (const id of targets) {
      const target = byId(id)
      if (targetsByRoom[room] !== id || (blocked && id !== 'door') || (id === 'door' && walk.inDoorway)) {
        target.hidden = true
        continue
      }
      const reach = id === 'pendant' ? pendantReach(pose,s) : null
      const point = reach?.point ?? stations[id].clone()
      const distance = Math.hypot(point.x-pose.x,point.z-pose.z)
      const near = reach ? reach.near : distance <= (id==='console' ? 185 : 135)
      point.project(camera)
      target.hidden = Math.abs(point.x)>=1 || Math.abs(point.y)>=1 || Math.abs(point.z)>=1
      if (target.hidden) continue
      if (near) available = id
      target.style.left = clamp((1+point.x)*w/2, 98, w-98) + 'px'
      target.style.top = clamp((1-point.y)*h/2, 60, h-12) + 'px'
      target.classList.toggle('near',near)
      const label = {pendant:assembly() ? 'Set up equipment' : 'Use pendant',door:door.checked ? 'Close door' : 'Open door',
        shelf:assembly() ? 'Open rack' : {carried:'Return BB',couch:'BB on couch',shelf:'Take BB'}[location()],console:'Use console'}[id]
      target.disabled = !assembly() && id === 'shelf' && location() === 'couch'
      const title = {pendant:'Couch pendant',door:'Vault door',shelf:'Equipment rack',console:'Console'}[id]
      write(target.lastElementChild,near ? label : title+' · '+fmt(distance/100)+' m')
    }
    const stop = destination(next,pose.x,door.checked)
    write(el('approach'),stop === 'door' && available === 'door' ? 'Open door' : 'Go to ' + (assembly() && stop==='pendant' ? 'couch' : names[stop]))
  }
  function reset() {
    select(false)
    recordedBB = lastRecord = null
    returned = false
    comparison = ''
    activity.value = 'odi'
    exposure.message = ''
  }
  return { draw, sync, reset, interrupt, get beamOn() { return exposure.on }, get active() { return active } }
}
