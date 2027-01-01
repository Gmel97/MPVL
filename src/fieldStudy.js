import { insertDefaults, insertSection, wireframe } from './phantom.js'
import { beamFrame, initial, pairs, SAD } from './geometry.js'

// Only geometric controls cross the workstation boundary. No couch, QA,
// acquisition or equipment state is stored in the two comparison slots.
export function fieldCopy({g,c,x1,x2,y1,y2,leaves}) {
  return {g,c,x1,x2,y1,y2,leaves:leaves.map(pair=>pair.slice())}
}
export function fieldDefaults() {
  const a = fieldCopy(initial())
  const b = {...fieldCopy(a),g:90,x1:-3,x2:3}
  return {slots:[a,b],selected:0,insert:insertDefaults(),leaf:31,azimuth:30}
}

// Project a point in the room XZ plane at the selected Y back to the aperture.
// Both the jaws and the intersected leaf pair must admit the ray.
export function admits(field) {
  const m = beamFrame(field).invert().elements
  return (x,z,y=0)=>{
    const depth = SAD-(m[1]*x+m[5]*z-m[9]*y)
    if (depth<=0) return false
    const u = (m[0]*x+m[4]*z-m[8]*y)*SAD/depth
    const v = -(m[2]*x+m[6]*z-m[10]*y)*SAD/depth
    if (u<field.x1 || u>=field.x2 || v<field.y1 || v>=field.y2) return false
    const index = Math.floor(v < -10 ? v+20 : v < 10 ? 30+2*v : v+40)
    const tips = field.leaves[index]
    return !!tips && u>=tips[0] && u<tips[1]
  }
}

export function sampleFields(fields,insert=insertDefaults()) {
  const section = insertSection(insert)
  const [a,b] = fields.map(admits)
  const grid = new Uint8Array(300*300), counts = [0,0,0,0]
  for (let j=0;j<300;j++) {
    const z = (149.5-j)/10
    for (let i=0;i<300;i++) {
      const x = (i-149.5)/10
      const hit = +a(x,z,insert.y)+2*b(x,z,insert.y)
      grid[j*300+i] = hit
      if (section.inside(x,z)) counts[hit]++
    }
  }
  const total = counts.reduce((a,b)=>a+b,0)
  if (!total) return {grid,section,a:null,b:null,both:null}
  const [onlyA,onlyB,both] = counts.slice(1).map(n=>100*n/total)
  return {grid,section,a:onlyA+both,b:onlyB+both,both}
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
  const {x,z,w,h,angle} = result.section
  if (w) ctx.ellipse(150+x*10,150-z*10,w*10,h*10,-angle*Math.PI/180,0,Math.PI*2)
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

export function fieldStudy(study,modal,state,rebuild,shift) {
  const el = id=>document.getElementById(id)
  const current = ()=>study.slots[study.selected]
  modal('Planning room · Light fields',`
    <section class="study" id="fieldsView">
      <details><summary>Ask Eli · Dosimetrist</summary><p>Compare two light fields through a 30 cm phantom. The gold insert starts as a sphere of radius 4 cm, centered 3 cm to the right of isocenter. How does changing one jaw affect the shared region?</p></details>
      <div class="geometryStudy">
        <div>
          <canvas id="fieldSection" width="300" height="300" aria-label="XZ slice. Gold insert, 5 cm grid."></canvas>
          <p>Insert area in each field</p>
          <div class="fieldKey" id="fieldKey" role="status"></div>
          <label class="line">Slice Y (cm)<input id="fieldPlane" type="range" min="-10" max="10" step=".1"><output id="planeValue"></output></label>
          <output id="insertArea"></output>
        </div>
        <div>
          <div class="row"><button class="border" id="fieldA">A</button><button class="border" id="fieldB">B</button></div>
          ${['g','c','x1','x2','y1','y2'].map((k,i)=>`<label class="line">${i===0?'Gantry °':i===1?'Collimator °':k.toUpperCase()+' cm'} <input type="number" data-edge="${k}" min="${i<2?0:-20}" max="${i<2?360:20}" step="0.1" required></label>`).join('')}
          <label class="line">Leaf pair<input id="leafIndex" type="number" min="1" max="60" required></label>
          <span id="leafRange"></span>
          ${['Left','Right'].map((name,i)=>`<label class="line">${name} tip (cm)<input type="number" data-tip="${i}" min="-20" max="20" step=".1" required></label>`).join('')}
          <button class="border" id="resetLeaves">Retract leaves</button>
        </div>
      </div>
      <details id="shapeControls">
        <summary>3D geometry · Shape and move the insert</summary>
        <div class="geometryStudy">
          <div><canvas id="fieldVolume" width="600" height="388" aria-label="Oblique view of jaw boundaries and slice"></canvas>
          <label class="line">View °<input type="range" id="volumeAngle" min="-180" max="180"><output id="angleLabel"></output></label>
          <p>White marks the section. Teal and blue outline the divergent jaws of A and B. Leaf clipping is shown in the section above.</p></div>
          <div>${[['x','X center',-6,6],['z','Z center',-6,6],['rx','X radius',1,8],['ry','Y radius',1,8],['rz','Z radius',1,8],['angle','Rotation',0,180]].map(([k,label,min,max])=>`<label class="line">${label} ${k==='angle'?'°':'cm'}<input type="number" data-insert="${k}" min="${min}" max="${max}" step="0.1" required></label>`).join('')}
          <button class="border" id="resetInsert">Reset insert</button></div>
        </div>
      </details>
      <button id="logField" class="border">Save comparison to shift</button>
      <p id="fieldNote" class="result" role="status"></p>
      <div class="row"><button class="border" id="captureField">Read vault field</button><button class="action" id="applyField">Use in vault</button></div>
      <p>Use in vault replaces the gantry, collimator, jaws and leaves with the selected field and turns on the light. The simulated beam stays off.</p>
      <button class="border" id="restoreWaterField">Restore water field</button>
      <p>Return the vault to 0° gantry and collimator with open 10 × 10 cm jaws and retracted leaves. Keep both study fields.</p>
      <small>Geometric projection · No dose or optimization</small>
    </section>`)
  const root = el('fieldsView')
  const inputs = root.querySelectorAll('[data-edge]')
  const leaves = root.querySelectorAll('[data-tip]')
  const shape = root.querySelectorAll('[data-insert]')
  function preview() {
    el('volumeAngle').value = study.azimuth
    el('angleLabel').textContent = study.azimuth
    wireframe(el('fieldVolume'),study.slots,study.insert,study.azimuth)
  }
  el('volumeAngle').oninput = e=>{ study.azimuth=e.target.valueAsNumber; preview() }
  function draw(message='') {
    for (const input of inputs) input.value = current()[input.dataset.edge]
    const p = study.insert
    const tips = current().leaves[study.leaf-1]
    el('leafIndex').value = study.leaf
    el('leafRange').textContent = 'Leaf Y '+pairs[study.leaf-1].join(' to ')+' cm'
    for (const input of leaves) input.value=tips[input.dataset.tip]
    for (const input of shape) input.value=p[input.dataset.insert]
    el('fieldPlane').value = p.y
    el('planeValue').textContent = p.y.toFixed(1)
    const result = sampleFields(study.slots,p)
    preview()
    el('insertArea').textContent = result.section.area ? 'Section area '+result.section.area.toFixed(2)+' cm²' : 'No insert area on this slice'
    el('logField').disabled = result.both==null
    el('logField').textContent = 'Save comparison to shift'
    el('logField').onclick = ()=>{
      const fields = ['A','B','Both'].map(key=>key+' '+result[key.toLowerCase()].toFixed(1)+'%')
      const shapeText = 'Center X/Z '+p.x+'/'+p.z+' cm · Radii '+[p.rx,p.ry,p.rz].join('/')+' cm · '+p.angle+'°'
      shift.save('planning','Slice Y '+p.y+' cm · Section '+result.section.area.toFixed(2)+' cm² · '+
        fields.join(' · ')+'\n'+shapeText)
      el('logField').textContent = 'Saved to shift'
    }
    paint(el('fieldSection'),result)
    el('fieldKey').innerHTML = ['a','b','both'].map((key,i)=>
      '<span>'+['A','B','Both'][i]+' '+(result[key]==null?'—':result[key].toFixed(1)+'%')+'</span>').join('')
    el('fieldA').setAttribute('aria-pressed',study.selected===0)
    el('fieldB').setAttribute('aria-pressed',study.selected===1)
    const shaped = current().leaves.some(([a,b])=>a!==-20 || b!==20)
    el('resetLeaves').disabled = !shaped
    el('fieldNote').textContent = message || (shaped ? 'Leaf shaping active in this field.' : 'All leaf pairs retracted.')
  }
  el('fieldPlane').oninput = e=>{ study.insert.y=e.target.valueAsNumber; draw() }
  el('resetInsert').onclick = ()=>{ study.insert=insertDefaults(); draw() }
  for (const input of [...leaves,...shape,el('leafIndex')]) input.onchange = ()=>{
    if (!input.validity.valid) return draw('Check the input range.')
    const value = input.valueAsNumber
    if (input.id==='leafIndex') study.leaf=value
    else if (input.dataset.insert) study.insert[input.dataset.insert]=value
    else {
      const pair = current().leaves[study.leaf-1].slice()
      pair[input.dataset.tip]=value
      if (pair[0]>pair[1]) return draw('The left tip cannot cross the right tip.')
      current().leaves[study.leaf-1]=pair
    }
    draw()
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
