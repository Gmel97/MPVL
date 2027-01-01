// The same geometric projection as Laboratory QA. Only an explicit,
// completed console acquisition can contribute a view in Department.
import { ballProjection } from './qa.js'
import { align, laserCheck } from './geometry.js'
import { bbLocation, transferBB } from './route.js'

export const angles=[0,90,180,270]
export function prepareBall(s,offsets) {
  if (!Array.isArray(offsets) || offsets.length!==3 ||
    offsets.some(n=>!Number.isFinite(n) || Math.abs(n)>5)) return false
  if (bbLocation(s)==='shelf') return false
  if (bbLocation(s)==='carried' && !transferBB(s,'place')) return false
  s.objects={bb:{x:0,y:0,h:0,r:0,cardinal:true}}
  Object.assign(s,{active:'bb',rot:0,c:0,g:0,x1:-1,x2:1,y1:-1,y2:1,
    kv:false,mv:true,beam:false,light:false,cut:false})
  s.leaves=s.leaves.map(()=>[-20,20])
  align(s,'bb')
  s.x+=offsets[0]/10
  s.y+=offsets[1]/10
  s.z+=offsets[2]/10
  return true
}
function validSetup(s) {
  if (!s.objects.bb?.cardinal || Object.keys(s.objects).length!==1 ||
      !s.mv || s.kv || s.rot || s.c || s.x1!==-1 || s.x2!==1 || s.y1!==-1 || s.y2!==1 ||
      s.leaves.some(([a,b])=>a!==-20 || b!==20) ||
      laserCheck(s).ball.some(n=>Math.abs(n)>5.000001))
    return false
  return true
}
export function ballIssue(s) {
  if (!validSetup(s)) return 'Prepare the four-view setup at the pendant.'
  if (!angles.includes(s.g)) return 'Select a cardinal gantry angle.'
  return ''
}
const signature=s=>laserCheck(s).ball.map(n=>n.toFixed(4)).join(' / ')
const fmt=n=>(Math.abs(n)<.005?0:n).toFixed(2)
export class BallSeries {
  points=new Map()
  reset() { this.points.clear() }
  current(s,log) {
    if (!s.objects.bb?.cardinal) return []
    const key=signature(s)
    return angles.map(g=>this.points.get(g)).filter(p=>p?.key===key && log.includes(p.record))
  }
  acquire(s,record) {
    if (ballIssue(s)) return
    const key=signature(s), g=s.g
    const {u,v,distance}=ballProjection(s)
    const entry=record({title:'Winston–Lutz · Single view',setup:'Gantry '+g+'° · BB XYZ (mm) '+key,
      metrics:{'Ball U (mm)':u,'Ball V (mm)':v,'Miss (mm)':distance}})
    if (!entry) return
    if ([...this.points.values()].some(p=>p.key!==key)) this.reset()
    this.points.set(g,{key,g,u,v,distance,record:entry})
    return g+'° · U '+fmt(u)+' · V '+fmt(v)+' · Miss '+fmt(distance)+' mm'
  }
  next(s,log) {
    const loc=bbLocation(s)
    if (loc==='shelf') return ['Storage','Take the BB phantom from bay 01.','shelf']
    if (loc==='carried' || !validSetup(s))
      return ['Setup','Prepare Winston–Lutz at the pendant. Choose a ball offset.','pendant']
    const rows=this.current(s,log)
    const next=angles.find(a=>!rows.some(p=>p.g===a))
    return next==null ? ['4 of 4','Compare the four projections in Control or review the QA log.','console'] :
      [rows.length+' of 4','At Control, select '+next+'° and request a separate sample for each view.','console']
  }
  table(s,log) {
    const points=this.current(s,log)
    if (!points.length) return 'No projections saved for this setup.'
    const worst=Math.max(...points.map(p=>p.distance))
    return `<table><thead><tr><th>Gantry</th><th>U</th><th>V</th><th>Miss</th></tr></thead>
      <tbody>${points.map(p=>`<tr><td>${p.g}°</td><td>${fmt(p.u)}</td><td>${fmt(p.v)}</td><td>${fmt(p.distance)}</td></tr>`).join('')}</tbody></table>
      ${points.length===4?'Maximum of four · '+fmt(worst)+' mm':points.length+' / 4 views · mm'}`
  }
}

export function ballSetup(modal,apply) {
  modal('Winston–Lutz · Prepare BB',`<section class="study">
    <small>Four geometric projections</small>
    <p>Replace the couch setup with the BB, set a 2 × 2 cm field, retract leaves, deploy the MV panel and reset angles. Keep existing QA records. Start a fresh series.</p>
    <form id="ballSetup">
    ${['X','Y','Z'].map((a,i)=>`<label class="line">Ball ${a} (mm)<input type="number" value="${[3,1,-2][i]}" min="-5" max="5" step="1" required></label>`).join('')}
    <button class="action">Prepare four views</button></form>
    <p>Use zero offsets for a centered example. Each reading requires a new simulated exposure in Control. No image acquisition or dose calculation.</p>
  </section>`)
  const form=document.getElementById('ballSetup')
  form.onsubmit=e=>{
    e.preventDefault()
    apply([...form.querySelectorAll('input')].map(el=>el.valueAsNumber))
  }
}
