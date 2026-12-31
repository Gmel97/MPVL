import { beamFrame, initial, pairs, SAD } from './geometry.js'

// Only geometric controls cross the workstation boundary. No couch, QA,
// acquisition or equipment state is stored in the two comparison slots.
export function fieldCopy({g,c,x1,x2,y1,y2,leaves}) {
  return {g,c,x1,x2,y1,y2,leaves:leaves.map(pair=>pair.slice())}
}
export function fieldDefaults() {
  const a = fieldCopy(initial())
  const b = {...fieldCopy(a),g:90,x1:-3,x2:3}
  return {slots:[a,b],selected:0}
}

// Project a point in the room XZ plane at Y=0 back to the aperture.
// Both the jaws and the intersected leaf pair must admit the ray.
export function admits(field) {
  const m = beamFrame(field).invert().elements
  return (x,z)=>{
    const depth = SAD-(m[1]*x+m[5]*z)
    if (depth<=0) return false
    const u = (m[0]*x+m[4]*z)*SAD/depth
    const v = -(m[2]*x+m[6]*z)*SAD/depth
    if (u<field.x1 || u>=field.x2 || v<field.y1 || v>=field.y2) return false
    const index = Math.floor(v < -10 ? v+20 : v < 10 ? 30+2*v : v+40)
    const tips = field.leaves[index]
    return !!tips && u>=tips[0] && u<tips[1]
  }
}

export function sampleFields(fields) {
  const [a,b] = fields.map(admits)
  const grid = new Uint8Array(300*300), counts = [0,0,0,0]
  for (let j=0;j<300;j++) {
    const z = (149.5-j)/10
    for (let i=0;i<300;i++) {
      const x = (i-149.5)/10
      const hit = +a(x,z)+2*b(x,z)
      grid[j*300+i] = hit
      if ((x-3)**2+z*z<=16) counts[hit]++
    }
  }
  const total = counts.reduce((a,b)=>a+b,0)
  const [onlyA,onlyB,both] = counts.slice(1).map(n=>100*n/total)
  return {grid,a:onlyA+both,b:onlyB+both,both}
}

const colors = [[21,37,53],[26,135,130],[61,109,183],[165,220,222]]
function paint(canvas,result) {
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(300,300)
  for (let i=0;i<result.grid.length;i++) {
    const color = colors[result.grid[i]]
    for (let k=0;k<3;k++) image.data[i*4+k] = color[k]
    image.data[i*4+3] = 255
  }
  ctx.putImageData(image,0,0)
  ctx.fillStyle='#ffffff45'
  for (let j=0;j<300;j+=50) {
    ctx.fillRect(j,0,1,300)
    ctx.fillRect(0,j,300,1)
  }
  ctx.beginPath()
  ctx.arc(180,150,40,0,Math.PI*2)
  ctx.strokeStyle='#ffd682'
  ctx.lineWidth=2
  ctx.stroke()
  ctx.fillStyle='white'
  ctx.fillRect(141,149,18,2)
  ctx.fillRect(149,141,2,18)
  ctx.fillText('+X',280,143)
  ctx.fillText('+Z',156,15)
  ctx.fillText('5 cm',12,292)
}

export function fieldStudy(study,modal,state,rebuild) {
  const el = id=>document.getElementById(id)
  const current = ()=>study.slots[study.selected]
  modal('Planning room · Light fields',`
    <section class="study" id="fieldsView">
      <details><summary>Ask Eli · Dosimetrist</summary><p>Compare two light fields through a 30 cm phantom. The gold disk has a 4 cm radius and sits 3 cm to the right of isocenter. How does changing one jaw affect the shared region?</p></details>
      <div class="geometryStudy">
        <div>
          <canvas id="fieldSection" width="300" height="300" aria-label="XZ plane at Y zero. Gold disk, 5 cm grid."></canvas>
          <p>Disk area in each field</p>
          <div class="fieldKey" id="fieldKey" role="status"></div>
        </div>
        <div>
          <div class="row"><button class="border" id="fieldA">A</button><button class="border" id="fieldB">B</button></div>
          ${['g','c','x1','x2','y1','y2'].map((k,i)=>`<label class="line">${i===0?'Gantry °':i===1?'Collimator °':k.toUpperCase()+' cm'} <input type="number" data-edge="${k}" min="${i<2?0:-20}" max="${i<2?360:20}" step="0.1" required></label>`).join('')}
          <button class="border" id="resetLeaves">Retract leaves</button>
        </div>
      </div>
      <p id="fieldNote" class="result" role="status"></p>
      <div class="row"><button class="border" id="captureField">Read vault field</button><button class="action" id="applyField">Use in vault</button></div>
      <p>Use in vault replaces the gantry, collimator, jaws and leaves with the selected field and turns on the light. The simulated beam stays off.</p>
      <button class="border" id="restoreWaterField">Restore water field</button>
      <p>Return the vault to 0° gantry and collimator with open 10 × 10 cm jaws and retracted leaves. Keep both study fields.</p>
      <small>Geometric projection · No dose or optimization</small>
    </section>`)
  const inputs = el('fieldsView').querySelectorAll('[data-edge]')
  function draw(message='') {
    for (const input of inputs) input.value = current()[input.dataset.edge]
    const result = sampleFields(study.slots)
    paint(el('fieldSection'),result)
    el('fieldKey').innerHTML = ['a','b','both'].map((key,i)=>
      '<span>'+['A','B','Both'][i]+' '+result[key].toFixed(1)+'%</span>').join('')
    el('fieldA').setAttribute('aria-pressed',study.selected===0)
    el('fieldB').setAttribute('aria-pressed',study.selected===1)
    const shaped = current().leaves.some(([a,b])=>a!==-20 || b!==20)
    el('resetLeaves').disabled = !shaped
    el('fieldNote').textContent = message || (shaped ? 'Using the imported leaf openings.' : 'All leaf pairs retracted.')
  }
  for (const input of inputs) input.onchange = ()=>{
    const field = {...current(),[input.dataset.edge]:input.valueAsNumber}
    if (!input.validity.valid || field.x1>field.x2 || field.y1>field.y2)
      return draw('Check the range and keep each lower jaw ≤ its upper jaw.')
    study.slots[study.selected] = field
    draw()
  }
  el('fieldA').onclick = ()=>{ study.selected = 0; draw() }
  el('fieldB').onclick = ()=>{ study.selected = 1; draw() }
  el('resetLeaves').onclick = ()=>{ current().leaves = pairs.map(()=>[-20,20]); draw() }
  el('captureField').onclick = ()=>{ study.slots[study.selected] = fieldCopy(state()); draw('Vault field copied.') }
  el('restoreWaterField').onclick = ()=>{
    Object.assign(state(),fieldCopy(initial()))
    rebuild()
    draw('Vault set for water measurements. Fields A and B are unchanged.')
  }
  el('applyField').onclick = ()=>{
    Object.assign(state(),fieldCopy(current()),{light:true})
    rebuild()
    draw('Light field '+(study.selected?'B':'A')+' set in the vault. Inspect it in Laboratory → Field.')
  }
  draw()
}
