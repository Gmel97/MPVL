import { BenchRun, settings } from './bench.js'
import { environment } from './inventory.js'

const el=id=>document.getElementById(id)
const fmt=(v,n=4)=>v==null?'—':v.toFixed(n)
const pointLabel=p=>p.depth+' cm · '+p.mu+' MU · '+fmt(p.charge,3)+' nC'
function description(run) {
  return 'Chamber '+run.model+' · '+run.temperature+' °C · '+run.pressure+' kPa · kTP '+fmt(run.k,5)
}
function comparison(run) {
  const {response,reverse,loss}=run.result
  return 'Positive response '+fmt(response,5)+' nC/MU · Reversed magnitude change '+fmt(reverse,2)+'% · Lower bias loss '+fmt(loss,2)+'%'
}

export function instrumentBench({modal,water,shift,state,review}) {
  let run=null
  function open() {
    const points=water.logs.exposures, tank=state().objects.water
    const fromTank=tank?.temperature!=null && tank.pressure!=null
    const previous=shift.records.get('meter')
    const input=(key,label)=>`<label>${label}
      <input type="number" required id="bench-${key}" min="${environment[key].min}" max="${environment[key].max}"
        step="any" value="${fromTank?tank[key]:environment[key].start}"></label>`
    modal('Dosimetry · Instrument bench',`
      <section class="study" id="meterBench">
        <small>Sam · Replay a saved charge</small>
        <p>Investigate the meter zero, polarity and bias. This offline comparison uses a copy of one reading. It never starts a beam or changes the water log.</p>
        ${points.length?`<details id="benchSetup" ${run?'':'open'}>
          <summary>${run?'Set up another run':'Choose a water reading'}</summary>
          <form id="loadMeter">
            <label>Source<select id="benchSource">${points.map((p,i)=>`<option value="${i}">#${i+1} · ${pointLabel(p)}</option>`).reverse().join('')}</select></label>
            <label>Vented chamber<select id="benchModel"><option>A</option><option>B</option></select></label>
            <label>Electronics<select id="benchFault"><option value="offset">Offset example</option><option value="clean">Clean input</option></select></label>
            <p class="muted">Replay conditions · ${fromTank?'Copied from the current tank instruments':'Editable example values'}</p>
            <div class="row">${input('temperature','°C')}${input('pressure','kPa')}</div>
            <button type="submit" class="action" id="loadBench">${run?'Replace bench readings':'Load bench'}</button>
          </form></details>`:
          '<p>For a new run, save an Electrometer reading at the Department console or choose Expose &amp; log in Laboratory → Water scan.</p>'}
        ${run?`<div class="observations">
          <strong>${pointLabel(run.source)}</strong><p>${description(run)}</p>
          <output id="meterScreen" aria-live="polite">Select an input and read</output>
          <div class="row"><select id="benchInput" aria-label="Bench input">${settings.map(([id,label])=>`<option value="${id}">${label}</option>`).join('')}</select>
          <button class="action" id="benchRead">Read</button></div>
          <table><thead><tr><th>Input</th><th>Raw nC</th><th>Net × kTP</th></tr></thead>
          <tbody id="benchRows"></tbody></table>
          <p id="benchResult" aria-live="polite"></p>
        </div>
        <div class="row"><button class="border" id="benchCSV">Readings CSV</button>
          <button class="border" id="logBench">Save to shift</button></div>`:''}
        ${previous?'<details><summary>Compare with saved shift entry</summary><p id="previousMeter"></p></details>':''}
        <details><summary>Ask Sam · What changes sign?</summary>
          <p>With input off, measure the electronics offset. Subtract it from each signed reading, then multiply by kTP. Compare the two magnitudes at opposite polarity. How much response is lost at lower positive bias?</p>
          <p>kTP = [(T + 273.15) / 293.15] × (101.325 / P), with T in °C and P in kPa. Change pressure in a new run and compare raw and corrected results using the same source.</p>
        </details>
        <p class="muted">Fictional chamber gains, voltages, offset and bias response. These comparisons do not determine clinical correction factors or dose.</p>
        <button class="border" id="backWater">Water measurements</button>
      </section>`)
    el('backWater').onclick=review
    if (previous) el('previousMeter').textContent=previous
    if (run && points.length) {
      el('benchModel').value=run.model
      el('benchFault').value=run.zero?'offset':'clean'
      const index=points.findLastIndex(p=>p.depth===run.source.depth && p.mu===run.source.mu && p.charge===run.source.charge)
      if (index>=0) el('benchSource').value=index
    }
    if (points.length) el('loadMeter').onsubmit=e=>{
      e.preventDefault()
      run=new BenchRun(points[+el('benchSource').value],el('benchModel').value,
        el('bench-temperature').valueAsNumber,el('bench-pressure').valueAsNumber,el('benchFault').value==='offset')
      open()
      el('benchInput').focus()
    }
    if (!run) return
    function update() {
      el('benchRows').innerHTML=settings.map(([id,label])=>`<tr><td>${label}</td>
        <td>${fmt(run.readings[id])}</td><td>${fmt(run.net(id))}</td></tr>`).join('')
      const missing=settings.filter(([id])=>run.readings[id]==null)
      el('benchResult').textContent=run.result ? comparison(run) : 'Still needed · '+missing.map(([,label])=>label).join(' · ')
      el('logBench').disabled=!run.result
      el('benchCSV').disabled=missing.length===settings.length
      if (missing.length) el('benchInput').value=missing[0][0]
    }
    el('benchRead').onclick=()=>{
      const input=el('benchInput')
      el('meterScreen').textContent=input.selectedOptions[0].text+' · '+fmt(run.record(input.value))+' nC'
      update()
    }
    el('benchCSV').onclick=()=>water.exportBench(run.csv())
    el('logBench').onclick=()=>{
      shift.save('meter',[pointLabel(run.source),description(run),'Input off '+fmt(run.readings.dark)+' nC',comparison(run)].join('\n'))
      if (previous) el('previousMeter').textContent=shift.records.get('meter')
      el('logBench').textContent='Saved to shift'
    }
    update()
  }
  return {open,reset(){ run=null }}
}
