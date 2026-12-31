// A timed, atomic synthetic sample. This teaching state machine does not
// represent machine controls, a dose rate, or a clinical clearance procedure.
import { roomAt, stations } from './route.js'

export function beamBlock({pose,operating,open,hidden,error}) {
  const atConsole = pose?.department && roomAt(pose.x,pose.z)==='control' &&
    Math.hypot(pose.x-stations.console.x,pose.z-stations.console.z) <= 185
  if (!operating || !atConsole) return 'Use the delivery console outside the vault.'
  if (hidden) return 'Return to the active console.'
  if (open) return 'Close the vault door before starting.'
  return error || ''
}

export class SimulatedExposure {
  timer = null
  message = ''
  constructor(check, acquire, refresh) {
    this.check = check
    this.acquire = acquire
    this.refresh = refresh
  }
  get on() { return this.timer !== null }
  start() {
    if (this.on || this.check()) return
    this.message = ''
    const timer = setTimeout(() => {
      if (this.timer !== timer) return
      if (this.check()) return this.stop()
      this.timer = null
      this.message = this.acquire() || 'Setup changed. No reading saved.'
      this.refresh()
    },2500)
    this.timer = timer
    this.refresh()
  }
  stop() {
    if (!this.on) return
    clearTimeout(this.timer)
    this.timer = null
    this.message = 'Interrupted. No reading saved. Start again when ready.'
    this.refresh()
  }
}

// Fictional training controls. The observation is a manual acknowledgement,
// never a conclusion inferred from rendered pixels or an intercom reply.
export class DeliveryInterlocks {
  staffInside = false
  cameraFault = false
  camerasReady = false
  checked = false
  enabled = false
  stops = new Set()
  resetRequired = false

  revoke() {
    this.checked = this.enabled = false
  }

  setCameras(ready) {
    this.camerasReady = ready
    if (!ready) this.revoke()
  }

  changeOccupancy(open) {
    if (!open) return false
    this.staffInside = !this.staffInside
    this.setCameras(false)
    return true
  }

  toggleCameraFault() {
    this.cameraFault = !this.cameraFault
    this.setCameras(false)
  }

  emergencyStop(station) {
    this.stops.add(station)
    this.resetRequired = true
    this.revoke()
  }

  release(station) {
    this.stops.delete(station)
  }

  resetStop() {
    if (!this.resetRequired || this.stops.size) return false
    this.resetRequired = false
    this.revoke()
    return true
  }

  roomBlock(context) {
    if (this.stops.size) return 'Release the stop at the '+[...this.stops].join(' and ')+' first.'
    if (this.resetRequired) return 'Reset the emergency stop at the console.'
    if (this.staffInside) return context.open ? 'Ask staff to exit over the intercom.' : 'Staff inside. Open the door and request exit.'
    if (this.cameraFault) return 'Restore camera B and check both views.'
    const access = beamBlock({...context,error:''})
    if (access) return access
    if (!this.camerasReady) return 'Waiting for both vault cameras.'
    return ''
  }

  confirm(context) {
    this.checked = !this.roomBlock(context)
    this.enabled = false
  }

  enableBlock(context) {
    return this.roomBlock(context) || (!this.checked && 'Inspect both views and confirm the room is clear.') ||
      context.error || ''
  }

  enable(context) {
    this.enabled = !this.enableBlock(context)
  }

  startBlock(context) {
    return this.enableBlock(context) || (!this.enabled && 'Enable the beam for one sample.') || ''
  }
}
