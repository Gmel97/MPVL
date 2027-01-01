import { assemblyStep, bays, kit, whereabouts } from './inventory.js'
import { tankExercise } from './geometry.js'
import { depthFieldError, exposureSeries } from './dosimetry.js'

const equipment = [...kit,'thermometer','barometer','detector']
export class WaterStudy {
  active = false
  points = {}
  start() {
    this.active = true
    this.points = {}
  }
  get ready() { return !!(this.points.peak && this.points.deep && this.points.pair) }
  get pdd() {
    const {peak,deep} = this.points
    return peak && deep ? exposureSeries([peak,deep])[1].pdd : null
  }
  setupHint(s) {
    if (s.g%360 || depthFieldError(s))
      return ['Field','Choose Restore water field in Planning to set the open 10 × 10 cm field at 0°.','planning']
    const missing = equipment.filter(k=>whereabouts(s,k)==='shelf')
    if (missing.length) return ['Storage','Take '+missing.map(k=>bays[k].label).join(', ')+'.','shelf']
    const setup = assemblyStep(s)
    if (setup) return setup
    const tank = s.objects.water
    if (!tank.detector?.connected) return ['Reference','Attach the reference detector and plug it in.','pendant']
    if (tank.temperature==null || tank.pressure==null)
      return ['Conditions','Read the thermometer and barometer at the couch.','pendant']
  }
  next(s) {
    if (this.ready) return ['Compare','Review the charge ratio and reference pair in Dosimetry.','dosimetry']
    return this.setupHint(s) || ['Water QA',!this.points.peak ? 'Electrometer · record a point at 2 cm.' :
      !this.points.deep ? 'Electrometer · record a point at 5 cm.' :
      'Reference pair · record at 5 cm. Try +5% output change.','console']
  }
  // Only called after a successful, manually initiated console sample.
  observe(s,mode,point) {
    if (!this.active || this.ready || !point || !tankExercise(s) || this.setupHint(s)) return
    const {temperature,pressure} = s.objects.water
    if (mode==='pair' && point.depth===5 && Number.isFinite(point.corrected))
      this.points.pair = {...point,temperature,pressure}
    if (mode==='charge' && [2,5].includes(point.depth) && point.mu>0)
      this.points[point.depth===2?'peak':'deep'] = {...point,temperature,pressure}
  }
}

const el = id=>document.getElementById(id)
const fmt = (n,d=1)=>n==null?'—':n.toFixed(d)
function pairText(pair) {
  return 'Moving '+fmt(pair.raw)+' · Fixed '+fmt(pair.reference)+' · Corrected '+fmt(pair.corrected)+' a.u.'
}
function plot(canvas,rows) {
  const ctx = canvas.getContext('2d')
  ctx.scale(2,2)
  const x = d=>40+d*13, y = n=>142-n*600
  ctx.fillStyle = '#091725'
  ctx.fillRect(0,0,450,172)
  ctx.font = '11px Inter, sans-serif'
  ctx.fillStyle = '#a9bccb'
  ctx.strokeStyle = '#2e4556'
  for (let i=0;i<=6;i++) {
    const u = x(i*5)
    ctx.fillText(i*5,u-4,158)
    ctx.beginPath(); ctx.moveTo(u,16); ctx.lineTo(u,142); ctx.stroke()
  }
  for (let i=0;i<=4;i++) {
    const v = y(.05*i)
    ctx.fillText((.05*i).toFixed(2),6,v+3)
    ctx.beginPath(); ctx.moveTo(40,v); ctx.lineTo(430,v); ctx.stroke()
  }
  const points = [...rows].sort((a,b)=>a.depth-b.depth)
  ctx.strokeStyle = '#5addce'
  ctx.lineWidth = 2
  ctx.beginPath()
  for (const p of points) ctx.lineTo(x(p.depth),y(p.reading))
  ctx.stroke()
  ctx.fillStyle = '#fdc77c'
  for (const p of points) {
    ctx.beginPath(); ctx.arc(x(p.depth),y(p.reading),3,0,Math.PI*2); ctx.fill()
  }
}

export function waterStudy(study,modal,s,water,shift,bench,choose) {
  const {peak,deep,pair} = study.points
  const {exposures,pairs} = water.logs
  const rows = exposureSeries(exposures)
  const summary = (label,p)=>'<div class="line">'+label+'<output>'+
    (p ? fmt(p.charge,3)+' nC / '+p.mu+' MU' : 'Pending')+'</output></div>'+
    (p?'<small>'+fmt(p.temperature)+' °C · '+fmt(p.pressure)+' kPa</small>':'')
  modal('Dosimetry · Water measurements',`
    <section class="study">
      <small>Manual assignment · Compare two depths</small>
      <details><summary>Ask Sam · Lab physicist</summary>
        <p>Assemble the tank and chamber. Connect both detectors. Record temperature and pressure, take charge readings at 2 and 5 cm, then take a reference pair at 5 cm. Use the same open 10 × 10 cm field. Why divide each charge by its MU before comparing depths?</p>
      </details>
      ${study.active || study.ready?`<div class="observations">
        ${summary('2 cm',peak)}${summary('5 cm',deep)}
        <p>${pair?pairText(pair):'Reference pair at 5 cm pending'}</p>
        <strong>5 cm relative to 2 cm · ${fmt(study.pdd)}${study.pdd===null?'':'%'}</strong>
      </div>`:''}
      ${study.active ? '<p id="waterNext">'+study.next(s)[1]+'</p>' :
      '<p>Start with a manual kit or continue an existing setup. Only new Department samples with both instruments read and both detectors connected count toward this assignment.</p>'}
      <div class="row">${study.active && !study.ready?'<button class="border" id="endWater">End assignment</button>':''}
        <button class="action" id="waterJob">${study.active ? study.ready?'Finish review':'Resume in Department' : study.ready?'Repeat in Department':'Start in Department'}</button>
      </div>
      <small>Shared session · Both modes</small>
      <button class="border" id="openMeterBench">Instrument bench · Bias and polarity</button>
      ${rows.length?'<p>Chamber response (nC/MU) by depth (cm)</p><canvas id="responsePlot" width="900" height="344" aria-label="Charge per MU against water depth"></canvas>':'<p>No charge samples yet.</p>'}
      ${pairs.length?'<p>Last saved pair · '+fmt(pairs.at(-1).depth)+' cm<br>'+pairText(pairs.at(-1))+'</p>':''}
      <div class="row">
        <button class="border" id="labCharge" ${rows.length?'':'disabled'}>Charge CSV · ${rows.length}</button>
        <button class="border" id="labPairs" ${pairs.length?'':'disabled'}>Pair log · ${pairs.length}</button>
      </div>
      <p class="muted">PDD = 100 × (Q₅ / MU₅) ÷ (Q₂ / MU₂). The ideal model leaves response unchanged by temperature and pressure. Repeat with different conditions to compare. Assignment snapshots stay separate from the editable logs.</p>
    </section>`)
  if (rows.length) plot(el('responsePlot'),rows)
  el('openMeterBench').onclick = bench
  el('labCharge').onclick = ()=>water.exportCharge()
  el('labPairs').onclick = ()=>water.review('pair')
  if (el('endWater')) el('endWater').onclick = ()=>{
    study.active = false
    study.points = {}
    el('dialog').close()
  }
  el('waterJob').onclick = ()=>{
    if (study.active && study.ready) {
      const point = p=>p.depth+' cm · '+fmt(p.charge,3)+' nC / '+p.mu+' MU · '+fmt(p.temperature)+' °C · '+fmt(p.pressure)+' kPa'
      shift.save('dosimetry',[point(peak),point(deep),'5 / 2 cm · '+fmt(study.pdd)+'% · '+pairText(pair)].join('\n'))
      study.active = false
      el('dialog').close()
      return
    }
    if (!study.active) study.start()
    el('dialog').close()
    choose()
  }
}
