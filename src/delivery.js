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
