import { waterDepth } from './geometry.js'

// Use integer millimeters so the reference depth stays an exact Map key.
export function depthPlan(start, end, step) {
  if (![start, end, step].every(v => Number.isFinite(v) && Number.isInteger(v * 10)))
    return { error: 'Enter all three settings in increments of 0.1 cm.' }
  if (Math.min(start, end) < 0 || Math.max(start, end) > waterDepth)
    return { error: 'Choose depths from 0 to ' + waterDepth + ' cm.' }
  if (step <= 0 || step > waterDepth)
    return { error: 'Choose a step from 0.1 to ' + waterDepth + ' cm.' }
  if (start === end) return { error: 'Choose different start and end depths.' }

  const direction = Math.sign(end - start)
  const span = Math.abs(end * 10 - start * 10)
  const interval = step * 10
  const depths = []
  for (let mm = 0; mm < span; mm += interval)
    depths.push((start * 10 + direction * mm) / 10)
  depths.push(end)
  return { depths, shortLastStep: span % interval !== 0 }
}

// One acquisition per tick. Slow renders delay the next point without skipping depths.
export class DepthScan {
  status = 'idle'
  depths = []
  count = 0
  timer = null

  constructor(acquire, refresh) {
    this.acquire = acquire
    this.refresh = refresh
  }

  get active() {
    return this.status === 'running' || this.status === 'paused'
  }

  start(depths) {
    if (this.active || !depths?.length) return
    this.depths = depths
    this.count = 0
    this.status = 'running'
    this.tick()
  }

  tick() {
    if (this.status !== 'running') return
    if (!this.acquire(this.depths[this.count])) this.status = 'stopped'
    else if (++this.count === this.depths.length) this.status = 'complete'
    else this.timer = setTimeout(() => this.tick(), 350)
    this.refresh()
  }

  pause() {
    if (this.status !== 'running') return
    clearTimeout(this.timer)
    this.status = 'paused'
    this.refresh()
  }

  resume() {
    if (this.status !== 'paused') return
    this.status = 'running'
    this.tick()
  }

  stop() {
    clearTimeout(this.timer)
    this.status = 'stopped'
    this.refresh()
  }

  reset() {
    clearTimeout(this.timer)
    this.status = 'idle'
    this.depths = []
    this.count = 0
  }
}
