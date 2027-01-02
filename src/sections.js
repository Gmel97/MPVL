// A direct geometric section through a cylinder and a spherical insert.
// Independent local millimeters. No CT reconstruction or imaging radiation.
export const startOffset = () => ({x:12,y:-8,z:6,slice:0})
export function section({x,y,z,slice}) {
  const delta = slice-y
  const radius = Math.sqrt(Math.max(0,12**2-delta**2))
  return {x,z,inside:Math.abs(delta)<=60,radius,diameter:2*radius}
}

export function buildScanner(parent,{box,cyl,mesh,group,batchMarks}) {
  const scanner = group(parent)
  scanner.userData.shadowArea='simulation'
  const base = group(scanner)
  for (const [r,t,color,d] of [[73,30,0xe6ebed,0],[73,29,0x629caa,-16],[48,4,0x168a94,14],[48,2,0x64ede2,19]]) {
    mesh(base,'torus',[r,t,12,64],color,0,0,d)
  }
  box(base,0x417986,0,-94,-4,161,44,71)
  box(base,0xdceaf0,0,-109,76,70,14,165)
  box(base,0x537682,0,-63,87,38,79,86)
  for (const side of [-1,1]) {
    box(base,0x142e3b,side*76,0,30,23,36,5)
    box(base,0x69e0d1,side*76,8,33,17,7,1)
    for (let i=0;i<3;i++) cyl(base,0xaccce0,side*76+6*(i-1),-7,33,2,2,'z')
  }
  batchMarks(base,0)
  const table = group(scanner)
  table.name = 'simulation-table'
  box(table,0xf6f7f8,0,-15,55,54,8,186,3)
  box(table,0x45617a,0,-11,55,52,1,182)
  cyl(table,0xc89957,0,-10,0,4,1)
  cyl(table,0xf7dc9b,0,0,0,10,12,'z')
  cyl(table,0x25455b,0,0,6,1.2,.4,'z')
  for (const axis of ['x','y']) {
    box(table,0x734319,0,0,6.3,axis==='x'?19:.32,axis==='y'?19:.32,.1)
    box(scanner,0x14f1ad,0,0,10,axis==='x'?39:.18,axis==='y'?39:.18,.12,0,'lit')
  }
  scanner.rotation.y = -Math.PI/2
  scanner.position.set(478,-13,0)
  return ({x,y,z}=startOffset())=>{
    table.position.set(x/10,z/10,-y/10)
    table.updateMatrixWorld(true)
  }
}

function drawSlice(canvas,s) {
  const {inside,radius,x,z} = section(s)
  const ctx = canvas.getContext('2d')
  ctx.setTransform(3,0,0,3,414,342)
  ctx.fillStyle = '#07131e'
  ctx.fillRect(-138,-114,276,228)
  function disk(cx,cy,r,color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(cx,-cy,r,0,2*Math.PI)
    ctx.fill()
  }
  if (inside) {
    disk(x,z,100,'#dedfd8')
    disk(x,z,97,'#9fabb8')
    for (const sign of [-1,1]) {
      disk(x+sign*68,z,8,'#53697c')
      disk(x,z+sign*68,8,'#d8e6e8')
    }
    if (radius) disk(x,z,radius,'#ffe88b')
  }
  ctx.fillStyle = '#92afc333'
  for (let t=-100;t<=100;t+=10) {
    ctx.fillRect(t,-110,.32,220)
    ctx.fillRect(-130,t,260,.32)
  }
  ctx.fillStyle = '#0afac4'
  ctx.fillRect(-130,-.32,260,.64)
  ctx.fillRect(-.32,-110,.64,220)
  ctx.fillStyle = '#fff'
  ctx.font = '6px Inter, sans-serif'
  ctx.fillText('+Z',4,-101)
  ctx.fillText('+X',121,-4)
  ctx.fillRect(-127,95,20,1)
  ctx.fillText('20 mm',-127,104)
  if (!inside) ctx.fillText('Outside phantom',-125,-99)
}

export function sectionStudy(s,modal,refresh,shift) {
  const el = id=>document.getElementById(id)
  modal('Simulation · Phantom alignment',`
    <div class="study" id="simulationView">
      <details><summary>Lea · Simulation technologist</summary>
        <p>Move the gold marker to the green cross. Sweep Y slices until the sphere looks widest. Its center is at that slice. Then move the phantom to center it on all three axes.</p>
      </details>
      <p>Ø 200 mm cylinder · Ø 24 mm central sphere · 10 mm grid</p>
      <canvas width="828" height="684" id="sectionView" aria-label="Geometric XZ section"></canvas>
      <p class="result" id="sectionResult" role="status"></p>
      <label>Slice Y (mm) <input type="range" min="-90" max="90" step="1" id="sliceY"><output id="sliceLabel"></output></label>
      ${['x','y','z'].map(k=>`<label class="line">Phantom ${k.toUpperCase()} (mm)<input type="number" data-axis="${k}" min="-25" max="25" step="1" required></label>`).join('')}
      <div class="row"><button class="border" id="offsetCase">Offset example</button><button class="action" id="centerSection">Center all</button></div>
      <button id="logSection" class="border">Save section to shift</button>
      <small>Geometric section · No X-rays or HU</small>
    </div>`)
  const inputs = el('simulationView').querySelectorAll('[data-axis]')
  function paint() {
    el('logSection').textContent = 'Save section to shift'
    drawSlice(el('sectionView'),s)
    const {inside,radius,diameter} = section(s)
    el('sectionResult').textContent = inside ?
      'Center X '+s.x+' · Z '+s.z+' mm · '+(radius?'Sphere Ø '+diameter.toFixed(1)+' mm':'No sphere in slice') :
      'Outside cylinder · move the slice toward the center.'
    el('sliceLabel').textContent = el('sliceY').value = s.slice
    for (const input of inputs) input.value = s[input.dataset.axis]
  }
  function move(values) {
    Object.assign(s,values)
    paint()
    refresh()
  }
  for (const input of inputs) input.onchange = ()=>{
    if (input.validity.valid) move({[input.dataset.axis]:input.valueAsNumber})
    else paint()
  }
  el('sliceY').oninput = e=>{ s.slice = +e.target.value; paint() }
  el('logSection').onclick = ()=>{
    const cut = section(s)
    shift.save('simulation','XYZ '+[s.x,s.y,s.z].join(' / ')+' mm · Slice Y '+s.slice+' mm · '+
      (cut.radius?'Sphere Ø '+cut.diameter.toFixed(1)+' mm':cut.inside?'No sphere in slice':'Outside cylinder'))
    el('logSection').textContent = 'Saved to shift'
  }
  el('offsetCase').onclick = ()=>move(startOffset())
  el('centerSection').onclick = ()=>move({x:0,y:0,z:0,slice:0})
  paint()
  refresh()
}
