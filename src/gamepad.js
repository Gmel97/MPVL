// Browser-standard layout, plus a selectable separate-trigger axis layout.
// Apply a radial dead zone before scaling so diagonals cannot increase speed.
export function stick(x=0,y=0,zone=.18) {
  const r=Math.hypot(x,y)
  if (!Number.isFinite(r) || r<=zone) return [0,0]
  const k=(Math.min(1,r)-zone)/((1-zone)*r)
  return [x*k,y*k]
}

export function readPad(pad,layout='auto',zone=.18) {
  const separate=layout==='separate' || (layout==='auto' && pad.mapping!=='standard' && pad.axes.length>=6)
  const axes=pad.axes
  const buttons=pad.buttons.map(b=>b.pressed || b.value>.6)
  // Some USB drivers report the hat as the final pair of axes.
  if (!pad.mapping && axes.length>=8) {
    buttons[12]=axes[7]<-.6
    buttons[13]=axes[7]>.6
    buttons[14]=axes[6]<-.6
    buttons[15]=axes[6]>.6
  }
  const right=separate?3:2
  return {move:stick(axes[0],axes[1],zone),look:stick(axes[right],axes[right+1],zone),buttons}
}

const names=['×','○','□','△','L1','R1','L2','R2','Share','Options','L3','R3','↑','↓','←','→','PS','Touchpad']
const el=id=>document.getElementById(id)
const visible=node=>node && node.getClientRects().length && !node.disabled && !node.closest('[hidden]')
function changeValue(node,direction) {
  if (node.matches('select')) {
    const options=[...node.options].filter(o=>!o.disabled)
    const next=options[options.indexOf(node.selectedOptions[0])+direction]
    if (!next) return
    node.value=next.value
  } else if (node.matches('input[type=range],input[type=number]') && node.step!=='any') {
    if (direction>0) node.stepUp()
    else node.stepDown()
  } else return
  for (const event of ['input','change']) node.dispatchEvent(new Event(event,{bubbles:true}))
}

export function controller(walk,department) {
  const enabled=el('padEnabled'), status=el('padStatus')
  let frame=0, last, previous, index, selected
  function message(text) {
    if (status.textContent!==text) status.textContent=text
  }
  function focus(node) {
    selected?.classList.remove('padFocus')
    selected=node
    if (!node) return
    node.focus({preventScroll:true})
    node.scrollIntoView({block:'nearest'})
    node.classList.add('padFocus')
  }
  function stop() {
    cancelAnimationFrame(frame)
    frame=0
    previous=last=index=undefined
    focus(null)
  }
  function start() {
    stop()
    if (!enabled.checked) return message('Off')
    if (!navigator.getGamepads) return message('Gamepad API unavailable here.')
    if (document.hidden || !document.hasFocus()) return message('Paused · Focus the lab')
    frame=requestAnimationFrame(poll)
  }
  function poll(t) {
    let pad
    try { pad=Array.from(navigator.getGamepads()).find(p=>p?.connected && p.axes.length>=4 && p.buttons.length>=4) }
    catch { stop(); return message('Controller access blocked by the browser.') }
    if (!pad) {
      stop()
      return message('Waiting · Press a controller button')
    }
    frame=requestAnimationFrame(poll)
    const {move,look,buttons}=readPad(pad,el('padAxes').value,+el('padZone').value)
    const dialog=el('dialog').open, studio=!el('studio').hidden
    const test=el('padTest')
    if (studio && el('padSettings').open && !dialog) {
      const axes=pair=>pair.map(v=>v.toFixed(1)).join(' / ')
      const active=buttons.flatMap((down,i)=>down?[names[i]??String(i)]:[])
      message('Connected · '+(pad.mapping||'raw')+' · L '+axes(move)+' · R '+axes(look)+
        (test.checked?' · '+(active.join(' ')||'No buttons'):''))
    } else test.checked=false
    const dt=Math.min(.1,(t-(last??t))/1000)
    last=t
    const before=previous
    previous=buttons
    // Swallow the discovery press and any held button on focus recovery.
    if (!before || index!==pad.index) { index=pad.index; return }
    const pressed=n=>buttons[n] && !before[n]
    if (test.checked) {
      if (pressed(1)) test.checked=false
      return
    }
    const panel=dialog?el('dialog'):studio?el('studio'):walk.held?
      ['pendant','kitPanel','consolePanel'].map(el).find(visible):null
    if (selected && (!visible(selected) || !(panel??el('vaultTask')).contains(selected))) focus(null)
    if (pressed(1)) {
      focus(null)
      if (dialog) el('dialog').close()
      else if (studio) el('tools').click()
      else if (walk.held) department.back()
      return
    }
    if (!dialog && pressed(9)) { focus(null); el('tools').click(); return }
    if (!panel && !department.active && !walk.pose && pressed(0)) return el('departmentMode').click()
    if (pressed(12) || pressed(13)) {
      const root=panel??(department.active?el('vaultTask'):null)
      if (!root) return
      const options=[...root.querySelectorAll('button,summary,select,input,textarea')].filter(visible)
      if (!options.length) return
      const i=options.indexOf(selected)
      focus(options[(i<0?(pressed(13)?0:options.length-1):i+(pressed(13)?1:-1)+options.length)%options.length])
      return
    }
    if (pressed(14) || pressed(15)) {
      if (selected) changeValue(selected,pressed(15)?1:-1)
      return
    }
    if (selected && pressed(0)) {
      if (selected.matches('button,summary,input[type=checkbox]')) selected.click()
      return
    }
    if (panel) {
      if (look[1]) (panel.id==='consolePanel'?el('desk'):panel).scrollTop+=look[1]*dt*420
      return
    }
    if (department.active) {
      if (pressed(0)) return department.interact()
      if (pressed(3)) return el('map').click()
      if (pressed(4) && visible(el('shiftLog'))) return el('shiftLog').click()
      if (pressed(5) && visible(el('approach'))) return el('approach').click()
    }
    if (!walk.pose) return
    if (pressed(2)) el('stance').click()
    if (move.some(Boolean) || look.some(Boolean)) {
      focus(null)
      walk.drive(move,look,dt,+el('padSpeed').value)
    }
  }
  enabled.onchange=start
  for (const event of ['focus','gamepadconnected','gamepaddisconnected']) window.addEventListener(event,start)
  window.addEventListener('blur',stop)
  document.addEventListener('visibilitychange',start)
  document.addEventListener('pointerdown',()=>focus(null))
  document.addEventListener('keydown',()=>focus(null))
}
