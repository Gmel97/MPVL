import { DeliveryInterlocks, SimulatedExposure } from './delivery.js'

const el = id => document.getElementById(id)

// Coordinates the fictional controls and observations. All readings still
// come from the same instruments as Laboratory, via acquire().
export function controlRoom({station, operating, pose, equipmentError, acquire, refresh, audio}) {
  let safety = new DeliveryInterlocks()
  let captureFailed = false
  const check = () => safety.startBlock(context())
  const exposure = new SimulatedExposure(check,acquire,() => {
    if (!exposure.on) safety.enabled = false
    refresh()
  })
  const views = [el('cameraA'),el('cameraB')]
  const stops = document.querySelectorAll('[data-emergency]')
  const door = el('door')
  const atConsole = () => station() === 'console'
  const atVault = () => ['bench','pendant'].includes(station())
  const pause = () => document.hidden || el('dialog').open || !document.hasFocus()
  const context = () => ({
    pose:pose(), operating:operating(), open:door.checked,
    hidden:pause() || !el('studio').hidden, error:equipmentError(),
  })
  function update() {
    if (exposure.on) exposure.stop()
    else refresh()
  }
  function interrupt() {
    const dirty = safety.camerasReady || safety.checked || exposure.on
    safety.setCameras(false)
    if (dirty) update()
  }
  function resume() {
    if (operating()) refresh()
  }
  window.addEventListener('blur',interrupt)
  window.addEventListener('focus',resume)
  window.addEventListener('pagehide',interrupt)
  window.addEventListener('pageshow',resume)
  document.addEventListener('visibilitychange',()=>document.hidden ? interrupt() : resume())
  door.addEventListener('change',interrupt,true)
  el('tools').addEventListener('click',interrupt)

  el('confirmClear').onclick = () => {
    if (exposure.on) return
    safety.confirm(context())
    refresh()
  }
  el('enableBeam').onclick = () => {
    if (exposure.on) return
    if (safety.enabled) safety.enabled = false
    else safety.enable(context())
    refresh()
  }
  el('startBeam').onclick = () => exposure.start()
  el('stopBeam').onclick = () => exposure.stop()
  el('cameraFault').onclick = () => {
    if (!operating()) return
    if (captureFailed) captureFailed = false
    else safety.toggleCameraFault()
    update()
  }
  function intercom(request,reply) {
    el('request').textContent = 'Control · '+request
    el('reply').textContent = reply
    audio.intercom()
  }
  el('intercomCheck').onclick = () => intercom('Radio check.',
    safety.staffInside ? 'Staff · I’m in the vault.' : 'Vault station · Signal received.')
  el('staffCall').onclick = () => {
    if (!operating() || !safety.changeOccupancy(door.checked)) return
    if (safety.staffInside) intercom('Please enter the vault.','Staff · Inside, by the couch.')
    else intercom('Please exit the vault.','Staff · Back in the corridor.')
    update()
  }

  function stopAt(source) {
    if (!safety.stops.has(source)) audio.emergency(source)
    safety.emergencyStop(source)
    update()
  }
  for (const button of stops) {
    const source = button.dataset.emergency
    button.onclick = () => {
      if (source === 'console' ? !atConsole() : !atVault()) return
      if (!safety.stops.has(source)) return stopAt(source)
      safety.release(source)
      refresh()
    }
  }
  document.addEventListener('keydown',event=>{
    if (event.key !== 'F8' || event.repeat || event.ctrlKey || event.altKey || event.metaKey ||
        el('dialog').open || (!atConsole() && !atVault())) return
    event.preventDefault()
    stopAt(atConsole() ? 'console' : 'vault')
  })
  el('resetStop').onclick = () => {
    if (atConsole() && safety.resetRequired && safety.resetStop()) refresh()
  }

  function sync() {
    const live = operating()
    if (!station() && el('watch').hidden) return
    document.body.classList.toggle('atDelivery',live)
    el('watch').hidden = !live
    if (!live) safety.setCameras(false)
    for (const b of stops) {
      b.hidden = b.dataset.emergency === 'vault' && !atVault()
      const stopped = safety.stops.has(b.dataset.emergency)
      b.textContent = stopped ? 'Release '+b.dataset.emergency+' stop' : 'Emergency stop'
      b.setAttribute('aria-pressed',stopped)
    }
    if (!atConsole()) return
    const lamp = el('consoleLamp')
    lamp.textContent = safety.resetRequired ? 'Stop latched' :
      exposure.on ? 'Beam on' : safety.enabled ? 'Enabled' : 'Beam off'
    lamp.classList.toggle('warning',safety.resetRequired || exposure.on)
    lamp.classList.toggle('armed',safety.enabled && !exposure.on)
    el('resetStop').hidden = !safety.resetRequired
    el('resetStop').disabled = !!safety.stops.size
    el('doorLabel').textContent = door.checked ? 'Door open' : 'Door closed'
    if (!live) return
    const current = context()
    el('cameraFault').textContent = captureFailed ? 'Retry cameras' : safety.cameraFault ? 'Restore camera B' : 'Test camera loss'
    el('staffCall').disabled = !current.open
    el('staffCall').textContent = safety.staffInside ? 'Request exit' : 'Call staff inside'
    el('staffCall').title = current.open ? '' : 'Open the door to move staff'
    el('watch').classList.toggle('signalLost',safety.cameraFault)
    el('watch').classList.toggle('waiting',captureFailed || (!safety.camerasReady && !safety.cameraFault))
    el('feedState').textContent = captureFailed ? 'Offline' : safety.cameraFault ? 'B offline' :
      safety.camerasReady ? 'Live' : 'Standby'
    el('confirmClear').disabled = !!safety.roomBlock(current) || safety.checked
    el('confirmClear').textContent = safety.checked ? 'Room checked' : 'Confirm room clear'
    el('enableBeam').disabled = !!safety.enableBlock(current) || exposure.on
    el('enableBeam').textContent = safety.enabled ? 'Disarm' : 'Enable beam'
    el('equipmentStatus').textContent = current.error || 'Equipment ready'
    el('equipmentStatus').classList.toggle('issue',!!current.error)
  }

  return {
    exposure,check,sync,interrupt,
    disarm() { safety.enabled = false },
    reset() {
      safety = new DeliveryInterlocks()
      captureFailed = false
      el('request').textContent = 'Control · Standby'
      el('reply').textContent = 'Open the door to invite staff.'
    },
    get monitor() {
      return {staffInside:safety.staffInside,enabled:safety.enabled,
        consoleStop:safety.stops.has('console'),vaultStop:safety.stops.has('vault')}
    },
    get cameras() {
      if (!operating() || pause() || captureFailed) return null
      return safety.cameraFault ? [views[0],null] : views
    },
    cameraStatus(ready) {
      if (ready === safety.camerasReady) return
      captureFailed = ready === null
      safety.setCameras(!!ready)
      update()
    },
  }
}
