import { align, laserCheck, setupLaserQA } from './geometry.js'
import { bbLocation } from './route.js'

// Assignment entries are independent snapshots. The ordinary optical QA
// log remains available even after the learner hands off or cancels a task.
export class LaserAssignment {
  constructor(example) {
    this.example = example
    this.note = ''
    this.before = this.after = null
    this.centered = false
    this.done = false
  }

  place(s) {
    if (this.done || this.after || bbLocation(s)!=='carried') return false
    setupLaserQA(s,this.example)
    s.objects.bb.morningCheck = true
    this.before = null
    this.centered = false
    return true
  }

  recenter(s) {
    if (!s.objects.bb?.morningCheck || !this.before || this.done) return false
    align(s,'bb')
    this.centered = true
    return true
  }

  observe(s) {
    if (this.done || !s.objects.bb?.morningCheck || !s.laser) return
    const check = laserCheck(s)
    if (this.centered) this.after = check
    else this.before = check
  }

  next(s) {
    const loc = bbLocation(s)
    if (this.after) {
      if (loc==='shelf') return ['Handoff','Compare both readings on the work board and leave a handoff note.','office']
      return loc==='couch' ? ['Pack up','Collect the BB at the pendant.','pendant'] :
        ['Return','Return the BB to bay 01 in Storage.','shelf']
    }
    if (loc==='shelf') return ['Morning QA','Open Storage and take the BB from bay 01.','shelf']
    if (loc==='carried') return ['Setup','Place the BB at the pendant to load the reported setup.','pendant']
    if (!s.objects.bb.morningCheck) return ['Setup','Collect the BB and place it again to load this exercise.','pendant']
    if (this.before && !this.centered) return ['Recenter','Use BB to iso at the pendant. Leave the lasers fixed.','pendant']
    if (!s.laser) return ['Lasers','Switch the lasers on at the pendant.','pendant']
    return [this.before ? 'Repeat' : 'Observe','Record the signed offset at the laser console.','console']
  }

  finish(s) {
    if (!this.after || bbLocation(s)!=='shelf' || this.done) return false
    this.done = true
    return true
  }
}

const el = id => document.getElementById(id)
const vector = row => row ? row.residual.map(n=>(n>0?'+':'')+n.toFixed(1)).join(' / ') : '—'
export function comparison(job) {
  return '<div class="observations"><strong>Laser − BB · XYZ (mm)</strong>'+
    ['before','after'].map(key=>'<div class="line">'+(key==='before'?'As found':'After BB to iso')+
      '<output>'+vector(job[key])+'</output></div>').join('')+'</div>'
}

export function workBoard({modal,state,choose,blocked,waterLab,shift}) {
  let job, last
  function open() {
    const current = job ?? last
    const ready = job?.after && bbLocation(state())==='shelf'
    const report = current?.done ? (current.example==='couch'?'couch displacement':'laser displacement') : ''
    const canStart = !blocked() && bbLocation(state())==='shelf'
    modal('Physics office · Work board',`
      <section class="study">
        <small>Morning QA · Optical check</small>
        <h3>Why does the laser cross miss the ball?</h3>
        <p><b>Mira · Therapist</b> I saw a 5 mm gap. I returned the phantom to storage. Can you reproduce it and check what moves?</p>
        <details><summary>Ask Jo · Supervising physicist</summary>
          <p>The centered baseline is 0 / 0 / 0 mm. Record the signed difference, center the ball at the mechanical reference, then repeat. Which component stayed displaced?</p>
        </details>
        ${current ? comparison(current) : ''}
        ${job ? '<p>'+job.next(state())[1]+'</p>' : ''}
        ${current ? '<label for="handoff">Handoff note · local to this session</label><textarea id="handoff" maxlength="800" rows="3" placeholder="What changed after recentering?"></textarea>' : ''}
        ${report ? '<p class="result">Handoff saved · Jo received both observations. The example used a '+report+'.</p>' : ''}
        ${job ? '<div class="row"><button id="resumeJob" class="border">Resume</button><button id="handOff" class="action" '+(ready?'':'disabled')+'>Hand off</button></div><button id="endJob">End exercise</button>' :
          '<p>Take the BB from Storage. Confirming placement at the pendant will replace the couch setup and laser offsets with the exercise. Keep existing logs.</p>'+
          (canStart ? '<button id="startJob" class="action">'+(last?'Try the other setup':'Start investigation')+'</button>' :
          '<p>Finish any temporary QA or scan and return the BB to Storage to begin.</p>')}
        <button class="border" id="openWaterLab">Dosimetry · Water assignment</button>
        <p class="muted">Beam off · Scripted exchanges · No scoring. Ending keeps your current equipment settings.</p>
      </section>`)
    el('openWaterLab').onclick = waterLab
    if (current) {
      const note = el('handoff')
      note.value = current.note
      note.readOnly = current.done
      note.oninput = () => { current.note = note.value }
    }
    if (el('startJob')) el('startJob').onclick = () => {
      job = new LaserAssignment(last?.example==='couch'?'laser':'couch')
      el('dialog').close()
      choose()
    }
    if (!job) return
    el('resumeJob').onclick = () => { el('dialog').close(); choose() }
    el('endJob').onclick = () => {
      job = null
      el('dialog').close()
    }
    el('handOff').onclick = () => {
      if (!job.finish(state())) return
      shift.save('office','Laser − BB (mm) · '+vector(job.before)+' → '+vector(job.after)+'\n'+job.note)
      last = job
      job = null
      open()
    }
  }
  return {open,get job(){return job},reset(){ job = last = null }}
}
