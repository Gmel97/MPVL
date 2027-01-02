// Rotate equipment requests by local calendar day, independent of the shift
// clock. Reports store observations, never judgments about the learner.
const briefs=[
  ['coincidence','simulation','Field edges','The marked field and the projected square appear to disagree. Can you repeat the comparison?',
    'Which edges moved and by how many millimeters? Describe the direction of the change.'],
  ['star','office','Slit alignment','One line looks displaced on the composite. I need the same six angles on both runs.',
    'Compare the fitted centers and largest misses. Which angle would you revisit?'],
  ['fence','planning','Leaf positions','A narrow stripe looks uneven. Check the same leaf pair across all five pickets.',
    'Record the pair number and compare the gap and center error for that pair.'],
]

export function localDay(now=new Date()) {
  return Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000)
}

export class Briefing {
  constructor(day) {
    this.day=day
    this.date=new Date(day*86400000).toISOString().slice(0,10)
    const [task,room,title,request,question]=briefs[day%briefs.length]
    Object.assign(this,{task,room,title,request,question})
    this.seed=1+(day*7919)%999999
    if (task==='fence') {
      this.pair=1+(17*this.seed)%60
      this.request+=' Start with pair '+this.pair+' and compare its neighbors.'
    }
  }
  started=false
  sent=false
  note=''
  samples=[]
  get next() { return [0,this.seed][this.samples.length] }
  get stage() {
    return this.sent?'Handed off':['Baseline','Hidden fault · Set '+this.seed,'Compare and hand off'][this.samples.length]
  }
  add(task,seed,text) {
    if (!this.started || this.sent || this.samples.length>=2 || task!==this.task || seed!==this.next) return false
    this.samples.push(text)
    return true
  }
  finish() {
    if (this.samples.length!==2 || !this.note.trim()) return false
    this.sent=true
    return true
  }
  report() {
    return [this.date+' · '+this.title+' · '+this.stage,...this.samples,this.note].filter(Boolean).join('\n')
  }
}

export class DailyRounds {
  history=new Map()
  constructor(day=localDay()) {
    this.today=day
    this.select(day)
  }
  select(day) {
    if (!Number.isInteger(day) || day<1 || day>99999) return
    if (!this.history.has(day)) this.history.set(day,new Briefing(day))
    this.current=this.history.get(day)
  }
  report() {
    return [...this.history.values()].filter(job=>job.started).map(job=>job.report())
  }
}

export function briefingCard(job,name,dates=true) {
  return `<div class="briefing">
    <small>Daily investigation · ${job.date} · Optional</small>
    <h3>${job.title} · ${name}</h3>
    <p>${job.sent?'Thanks for the comparison. Both runs and your note are in the shift handoff.':job.request}</p>
    <b>${job.stage}</b>
    <output id="dayEntries"></output>
    ${job.samples.length===2?`<p>${job.question}</p>
      <label>Your comparison<textarea maxlength="600" id="dayNote" rows="2" ${job.sent?'readonly':''}></textarea></label>
      ${job.sent?'':'<button class="action" id="sendDay" disabled>Hand off to '+name+'</button>'}`:
      `<p>${job.samples.length?'Return to the pendant, prepare the suggested fault and save the second composite.':'Prepare solid water at the pendant. Save a complete baseline, then repeat with the assigned fault. Return here to compare both.'}</p>
      <button class="action" id="takeDay">${job.started?'Continue':'Start'} · ${job.task==='coincidence'?'Field coincidence':job.task==='star'?'Star shot':'Picket fence'}</button>`}
    ${dates?'<div class="row"><button class="border" id="prevDay">Previous day</button><button class="border" id="todayDay">Today</button><button class="border" id="nextDay">Next day</button></div>':''}
  </div>`
}

export function bindBriefing(days,workspaces,reopen) {
  const job=days.current
  const el=id=>document.getElementById(id)
  el('dayEntries').textContent=job.samples.join('\n')
  for (const [key,date] of [['prevDay',job.day-1],['todayDay',days.today],['nextDay',job.day+1]]) {
    if (el(key)) el(key).onclick=()=>{days.select(date);reopen()}
  }
  if (el('takeDay')) el('takeDay').onclick=()=>{
    job.started=true
    workspaces[job.task]()
  }
  const note=el('dayNote'), send=el('sendDay')
  if (note) note.value=job.note
  if (send) {
    note.oninput=()=>{
      job.note=note.value
      send.disabled=!job.note.trim()
    }
    note.oninput()
    send.onclick=()=>{if (job.finish()) reopen()}
  }
}
