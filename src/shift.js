import { assignments } from './patternPanel.js'
import { suites, handoff, worldAt, suiteById, staffX, staffZ } from './campus.js'
import { Vector3 } from 'three'

const schedule = [
  ['office','08:00','Investigate a laser discrepancy','Hand off the two measurements on the Work board.'],
  ['simulation','09:30','Inspect the sphere','Find its widest section and save an observation.'],
  ['planning','11:00','Compare apertures','Change field B and log the shared area. Restore the water field before leaving.'],
  ['dosimetry','13:00','Check chamber response','Finish the water assignment with two charges and a reference pair.'],
  ['meter','14:30','Investigate a meter offset','Use the instrument bench in Dosimetry. Read the dark input and three bias settings.'],
  ['profile','15:30','Measure the field edges','Collect a 10 cm square profile at 5 cm depth. Review the field survey.'],
]

const shiftRoom = id=>({profile:'console',meter:'dosimetry'})[id] ?? id
export const people = {
  control:['Mira','Radiation therapist','I saw a 5 mm gap between the ball and the room lasers.',
    'What did you move?', 'I left the room lasers alone. Check the ball against the mechanical reference before changing anything.',
    'Where do I record it?', 'Start the investigation in Physics. Record each reading at this console with the beam off.'],
  office:['Jo','Supervising physicist','We have two possible explanations for the same gap. I need a before and after measurement.',
    'What is fixed?', 'Use mechanical isocenter as the independent reference. BB to iso moves the ball with the couch.',
    'What goes in the handoff?', 'Compare the signed XYZ residuals. Describe what changed when you recentered the ball.'],
  simulation:['Lea','Simulation technologist','A sphere can look too small if you section it off center.',
    'How do I find the middle?', 'Slide the section along Y without moving the phantom. Look for the largest circle, then check the slices on either side.',
    'What moves the marker?', 'Phantom X and Z move the table across the crosshair. Phantom Y moves the sphere along the bore.'],
  planning:['Eli','Dosimetrist','Try shaping one opening and watch where the two light fields overlap.',
    'What is the gold outline?', 'It is the section through the geometric insert. Both counts only the area inside both apertures on this slice.',
    'Why change slices?', 'An aperture can illuminate the middle and miss another section. Compare the same fields at different Y positions.'],
  dosimetry:['Sam','Lab physicist','I need two different measurements from the water setup.',
    'How do I compare charge?', 'Divide each charge by its MU first. Compare the result at 5 cm with the result at 2 cm.',
    'How do I measure the edges?', 'Use Field survey at the console. Measure the center, then sample both sides near half the central signal. Review the interpolated positions.'],
}

export function speaker(room,routes) {
  const suite = suiteById[room]
  if (!people[room]) return null
  if (routes.visit?.home===room) return null
  const t = suite ? routes.position(room) : 0
  const {x,z} = suite ? worldAt(suite,staffX(t),staffZ(t)) : {x:1104,z:139}
  return {name:people[room][0], point:new Vector3(x,-15,z)}
}

export class Shift {
  records = new Map()
  note = ''
  get nextRound() { return schedule.find(([id])=>!this.records.has(id)) }
  get time() { return this.nextRound?.[1] ?? '17:00' }
  get minutes() {
    const [h,m]=this.time.split(':').map(Number)
    return h*60+m
  }
  save(id,text) {
    const first=!this.records.has(id)
    this.records.set(id,text)
    if (first && handoff[id]) this.onHandoff?.(id)
  }
  reset() { this.records.clear(); this.note='' }
  report() {
    return ['MPVL · Synthetic equipment observations',
      ...schedule.map(([id,time,title])=>time+'  '+title+'\n'+(this.records.get(id)??'—')),
      ...assignments.filter(([id])=>this.records.has(id)).map(([id,title])=>title+'\n'+this.records.get(id)),
      'Shift notes\n'+this.note].join('\n\n')
  }
}

const el = id=>document.getElementById(id)
export function shiftPanel(log,modal,workspaces,visit,routes,profile) {
  function open(board=false) {
    const next=log.nextRound?.[0]
    const completed=schedule.filter(([id])=>log.records.has(id)).length
    const roomName=id=>id==='profile'?'Control':suiteById[shiftRoom(id)].name
    const courier=routes.visit
    modal(board?'Today’s rounds':'Physics shift',`
      <section class="study" id="shiftSheet">
        <small>Equipment rounds · Lounge clock ${log.time}</small>
        ${board?`<p role="status">${completed} of ${schedule.length} saved · ${next?'Next up · '+roomName(next):'Ready for handoff'}</p>
        ${next && !log.onHandoff?`<button class="action" id="beginRounds">${completed?'Resume':'Start'} shift</button>
          <p>Stay at the board and enable staff visits. Walk to your first task or choose Visit below.</p>`:''}`:`<p>The clock shows the earliest unsaved round or 17:00 at handoff. Work in any order. Visit a room on foot or open the activity here. At a closed vault door, open it and choose Visit again. Assisted travel opens workroom doors.</p>`}
        <label><input type="checkbox" id="autoVisits" ${log.onHandoff?'checked':''}> Send staff to the next workroom after a first saved room observation</label>
        <label><input type="checkbox" id="staffRoutines" ${routes.routines?'checked':''}> Independent staff rounds while exploring</label>
        <p>${routes.routines?'Next departure · '+people[suites[routes.worker].id][0]+' · '+Math.ceil(Math.max(0,routes.nextErrand-routes.elapsed)/1000)+' s of active exploration, once the route is free.':'Optional visits run independently of saved observations.'}</p>
        ${courier?`<p>${people[courier.home][0]} · ${courier.blocked || (courier.returning?'Returning to '+suiteById[courier.home].name:
          (courier.arrived?'Visiting ':'Walking to ')+suiteById[handoff[courier.home]].name)}</p>
          ${courier.returning?'':'<button class="border" id="recallStaff">Return to home room</button>'}`:''}
        ${schedule.map(([id,time,title,hint])=>`<article>
          <time>${time}</time><div><small>${roomName(id)} · ${log.records.has(id)?'Saved':id===next?'Next up':'Pending'}</small><br><b>${title}</b>
          <p>${hint}</p><output data-entry="${id}"></output>
          <div class="row"><button class="border" data-visit="${id}">Visit ${id==='profile'?'03':suiteById[shiftRoom(id)].number}</button>
          <button class="border" data-open="${id}">${id==='profile'?'Profile guide':'Open activity'}</button></div></div>
        </article>`).join('')}
        <h3>Equipment QA · Optional</h3>
        <p>Prepare each setup at the vault pendant. Take individual readings at Control. Choose Hidden fault during pattern setup for troubleshooting.</p>
        ${assignments.map(([id,title,hint])=>`<div class="extraRound"><b>${title}</b>
          <p>${hint}</p><output data-entry="${id}"></output>
          <button class="border" data-open="${id}">${log.records.has(id)?'Repeat':'Select'} · ${title}</button></div>`).join('')}
        <label>Shift notes · This session<textarea id="shiftNotes" rows="3" maxlength="2000" placeholder="Equipment observations only"></textarea></label>
        <button class="action" id="saveShift">Download handoff · TXT</button>
        <p class="muted">The latest saved observation for each activity stays here until you reset or reload the lab. Times are illustrative.</p>
      </section>`)
    if (el('beginRounds')) el('beginRounds').onclick=()=>{
      log.onHandoff=id=>routes.send(id)
      open(true)
    }
    el('staffRoutines').onchange=e=>{
      routes.routines=e.target.checked
      routes.lastTick=null
      if (!routes.routines && routes.visit?.routine) routes.recall()
      open(board)
    }
    el('autoVisits').onchange=e=>{
      log.onHandoff=e.target.checked ? id=>routes.send(id) : null
      if (!log.onHandoff) routes.queue.length=0
      if (board) open(true)
    }
    if (el('recallStaff')) el('recallStaff').onclick=()=>{routes.recall();el('dialog').close()}
    el('shiftNotes').value = log.note
    el('shiftNotes').oninput = e=>{ log.note=e.target.value }
    for (const label of el('shiftSheet').querySelectorAll('output')) label.textContent = log.records.get(label.dataset.entry) ?? ''
    for (const b of el('shiftSheet').querySelectorAll('[data-visit]')) b.onclick = ()=>{
      el('dialog').close()
      visit(shiftRoom(b.dataset.visit))
    }
    for (const b of el('shiftSheet').querySelectorAll('[data-open]')) b.onclick = b.dataset.open==='profile'?profile:workspaces[b.dataset.open]
    el('saveShift').onclick = ()=>{
      const link = document.createElement('a')
      link.href = URL.createObjectURL(new Blob([log.report()],{type:'text/plain;charset=utf-8'}))
      link.download = 'mpvl-shift.txt'
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),1000)
    }
  }
  function talk(room) {
    const [name,role,intro,q1,a1,q2,a2] = people[room]
    const id = room==='control'?'office':room
    const [task,advice]={
      office:['star','One slit alone cannot locate the common center. Look for the axis that misses the others.'],
      simulation:['coincidence','Record the light edges before leaving the room. Compare each direction separately.'],
      planning:['fence','Compare the gold gap across pairs. Does the same leaf stand out in every picket?'],
      dosimetry:['factors','Use the same chamber position for each square. The 10 cm reading supplies the denominator.'],
      control:['coincidence','Inspect the marked outline and the projected edges together. You can repeat a fault with its set number.'],
    }[room]
    modal(name+' · '+role,`<section class="study staffChat">
      <small>Department · Staff conversation</small>
      <p>${intro}</p>
      <details><summary>What equipment QA can I try?</summary><p>${advice}</p>
        <button class="border" id="staffPattern">Select ${assignments.find(([key])=>key===task)[1]}</button></details>
      <output id="staffResult"></output>
      <details><summary>${q1}</summary><p>${a1}</p></details>
      <details><summary>${q2}</summary><p>${a2}</p></details>
      ${suiteById[room] && !routes.visit ? '<button class="border" id="sendStaff">Walk to '+suiteById[handoff[room]].name+'</button>':''}
      ${suiteById[room] && routes.visit?.home!==room ? '<button class="border" id="staffMove">'+(routes.position(room)<.5?'Walk over to the equipment':'Step back from the equipment')+'</button>' : ''}
      ${room==='dosimetry'?'<button class="border" id="staffMeter">Investigate a meter offset</button>':''}
      <div class="row"><button class="action" id="staffTask">${suiteById[id].action}</button>
      <button class="border" id="staffShift">Shift log</button></div>
    </section>`)
    el('staffResult').textContent = log.records.has(id)?'Your last entry · '+log.records.get(id):''
    if (el('sendStaff')) el('sendStaff').onclick=()=>{routes.send(room);el('dialog').close()}
    if (el('staffMove')) el('staffMove').onclick = ()=>{
      routes.start(room)
      el('dialog').close()
    }
    if (el('staffMeter')) el('staffMeter').onclick=workspaces.meter
    el('staffPattern').onclick=workspaces[task]
    el('staffTask').onclick = workspaces[id]
    el('staffShift').onclick = ()=>open()
  }
  return {open:()=>open(),board:()=>open(true),talk}
}
