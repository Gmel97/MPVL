import { Pattern, patterns } from './pattern.js'
import { widths, surveySeries } from './survey.js'

const el=id=>document.getElementById(id)
export const assignments=[
  ['star','Star shot','Collect six slit axes and inspect their common center.'],
  ['fence','Picket fence','Capture five pickets. Inspect individual leaf pairs for an uneven gap.'],
  ['coincidence','Field coincidence','Mark the light field, then compare it with a synthetic radiation outline.'],
  ['factors','Output factors','Use water at 5 cm depth. Sample the central axis at four field sizes.'],
]

export function factorSummary(log) {
  const rows=surveySeries(log)
  const readings=widths.map(w=>rows.findLast(p=>p.x===0 && p.width===w))
  const next=[10,5,15,20].find(w=>!readings.some(p=>p?.width===w))
  const text=widths.map((w,i)=>w+' cm · '+(readings[i]?.factor?.toFixed(3)??'—')).join(' / ')
  return {next,text}
}

export function patternPanel({modal,shift,state,refresh,rebuild,log,activity,ready,disarm}) {
  const series=new Map()
  const current=()=>{
    const id=activity.value
    if (!Object.hasOwn(patterns,id)) return null
    if (!series.has(id)) series.set(id,new Pattern(id))
    return series.get(id)
  }
  el('preparePattern').onclick=()=>{
    const run=current()
    if (!run || !ready('pendant')) return
    const job=shift.days.current
    const assigned=job.started && job.task===run.id && job.next!==undefined
    modal(run.spec.title+' · Setup',`<section class="study">
      <small>01 · Solid water</small>
      <p>Place the stack, align its top at isocenter and reset the field. This replaces the couch setup and starts this pattern again. Previous QA log entries stay available.</p>
      ${assigned?'<p class="briefing">Daily investigation · '+job.date+' · '+job.stage+'. Save the complete composite to add this observation.</p>':''}
      <form id="patternSetup">
      ${['X','Y'].map(k=>`<label class="line">Stack ${k} on couch (cm)<input type="number" required min="-10" max="10" step=".1" value="0"></label>`).join('')}
      <label class="line">Exercise<select id="patternMode"><option value="baseline">Baseline</option><option value="fault">Hidden fault</option></select></label>
      <label class="line">Fault set<input type="number" required min="1" max="999999" step="1" value="${run.seed||1}" disabled></label>
      <p>Use the same set number to repeat a fault. Inspect the pattern before revealing the setting.</p>
      <button class="action">Place and align</button></form></section>`)
    const form=el('patternSetup'), [x,y,seed]=form.querySelectorAll('input')
    el('patternMode').onchange=()=>{seed.disabled=el('patternMode').value==='baseline'}
    if (assigned) {
      el('patternMode').value=job.next?'fault':'baseline'
      el('patternMode').onchange()
      seed.value=job.seed
    }
    form.onsubmit=e=>{
      e.preventDefault()
      if (!ready('pendant') || run!==current()) return
      const fresh=new Pattern(run.id,seed.disabled?0:seed.valueAsNumber)
      if (!fresh.prepare(state(),x.valueAsNumber,y.valueAsNumber)) return
      if (assigned && fresh.seed===job.next) {
        fresh.brief=job
        if (run.id==='fence') fresh.pair=job.pair
      }
      series.set(run.id,fresh)
      el('dialog').close()
      disarm()
      rebuild()
    }
  }
  el('markField').onclick=()=>{
    if (ready('pendant') && current()?.mark(state())) refresh()
  }
  function select(value) {
    if (!ready('console') || !current()?.setView(state(),value)) return
    disarm()
    rebuild()
  }
  el('patternView').onchange=e=>select(+e.target.value)
  el('restoreView').onclick=()=>select(current().view)
  el('inspectPattern').onclick=()=>{
    const run=current()
    if (!run || !ready('console')) return
    const rows=run.saved(log), full=run.inspect(log).full
    modal(run.spec.title+' · Composite',`<section class="study" id="patternSheet">
      <small>${run.label} · ${rows.length} / ${run.spec.views.length} · Isocenter plane</small>
      <p>${assignments.find(([id])=>id===run.id)[2]}</p>
      <div id="composite"></div>
      ${run.id==='fence'?'<label class="line">Inspect leaf pair<input id="inspectPair" type="number" min="1" max="60" step="1" required value="'+run.pair+'"></label>':''}
      <p>${rows.map(f=>f.v+run.spec.unit).join(' · ')}</p>
      <p>Geometric projection across the full plane. No film response or dose calculation.</p>
      ${full?`<label>What did you observe?<textarea id="patternNote" maxlength="400"></textarea></label>
        <div class="row"><button id="savePattern" class="action">Save to shift</button>
        ${run.seed?'<button id="revealPattern" class="border">Reveal setting</button>':''}</div>
        <output id="patternAnswer"></output>`:'<p>Collect all views to save this assignment.</p>'}
    </section>`)
    const paint=()=>{el('composite').innerHTML=run.inspect(log).html}
    paint()
    if (el('inspectPair')) el('inspectPair').oninput=e=>{
      if (!e.target.validity.valid) return
      run.pair=e.target.valueAsNumber
      paint()
    }
    if (!full) return
    const note=el('patternNote')
    note.value=run.note??''
    note.oninput=()=>{run.note=note.value}
    if (run.seed) el('revealPattern').onclick=()=>{el('patternAnswer').textContent=run.explanation()}
    el('savePattern').onclick=()=>{
      const text=[run.label,run.id==='fence'?'Pair '+run.pair:'',run.inspect(log).summary,note.value].filter(Boolean).join(' · ')
      shift.save(run.id,text)
      const job=run.brief
      if (job && !job.sent) {
        if (run.slot===undefined && job.add(run.id,run.seed,text)) run.slot=job.samples.length-1
        if (run.slot!==undefined) job.samples[run.slot]=text
      }
      el('savePattern').textContent=run.slot===undefined?'Saved to shift':
        job.samples.length===1?'Saved · Prepare the fault at the pendant':'Saved · Compare in Shift log'
    }
  }
  function sync(s,on) {
    const run=current()
    el('patternControls').hidden=!run
    el('preparePattern').hidden=!run
    el('markField').hidden=run?.id!=='coincidence'
    if (!run) return
    el('preparePattern').disabled=!s.objects.slabs && !s.carried.slabs
    el('markField').disabled=!run.positioned(s) || !s.light || !!s.objects.slabs?.marked || run.issue(s).startsWith('Restore')
    el('markField').textContent=s.objects.slabs?.marked?'Light field marked':'Mark light field'
    const views=el('patternView'), rows=run.saved(log)
    const options=run.spec.views.map(v=>'<option value="'+v+'">'+v+run.spec.unit+(rows.some(f=>f.v===v)?' · saved':'')+'</option>').join('')
    if (views.innerHTML!==options) views.innerHTML=options
    views.value=run.view
    views.disabled=on || !run.positioned(s)
    el('restoreView').hidden=!run.issue(s).startsWith('Restore')
    el('inspectPattern').disabled=on || !rows.length
    el('inspectPattern').textContent='Inspect composite · '+rows.length+' / '+run.spec.views.length
  }
  function guide(s) {
    const run=current()
    if (!run) return
    const job=shift.days.current
    if (run.brief===job && run.slot!==undefined && !job.sent) {
      if (job.samples.length===2)
        return ['Handoff','Compare both observations in Shift log or with the requesting colleague.','compare']
      if (s.objects.slabs || s.carried.slabs)
        return ['Repeat','Prepare the assigned fault at the pendant for the second run.','pendant']
    }
    return run.next(s,log)
  }
  return {current,sync,guide,reset:()=>series.clear()}
}
