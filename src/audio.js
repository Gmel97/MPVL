// Original procedural equipment cues. Audio observes movement, never drives it.
import { Vector3 } from 'three'
import { source, reference, couch } from './geometry.js'

export function motion(s, m, k) {
  return [s.g,s.c,s.rot,s.x,s.y,s.z,m*60,k*60]
}

export function motorEvent(before, after, elapsed) {
  if (!before) return null
  const diffs = after.map((v,i) => Math.abs(v-before[i]))
  const delta = Math.max(...diffs)
  if (delta < 1e-6) return null
  const i = diffs.indexOf(delta)
  return { name:i<2?'Head drive':i<6?'Couch drive':'Imager drive',
    speed:Math.min(1,delta/Math.max(1,elapsed)*7) }
}

// Coarse acoustic shadow behind the rear pedestal. Units are centimeters.
export function muffled(a,b) {
  if ((a.z+140)*(b.z+140)>=0) return false
  const t = (-140-a.z)/(b.z-a.z)
  return Math.abs(a.x+(b.x-a.x)*t)<85 && a.y+(b.y-a.y)*t<90
}

// Some browsers expose only the older vector setters on AudioListener.
export function position(node, point) {
  const {x,y,z} = point
  if (!node.positionX) return node.setPosition(x/100,y/100,z/100)
  node.positionX.value = x/100
  node.positionY.value = y/100
  node.positionZ.value = z/100
}

export function orient(listener, forward, up) {
  if (!listener.forwardX || !listener.upX)
    return listener.setOrientation(forward.x,forward.y,forward.z,up.x,up.y,up.z)
  for (const axis of ['X','Y','Z']) {
    const key = axis.toLowerCase()
    listener['forward'+axis].value = forward[key]
    listener['up'+axis].value = up[key]
  }
}

export function audioPanel() {
  const el = id => document.getElementById(id)
  const enabled = el('sound'), note = el('soundStatus')
  let ctx, master, previous, last, hide, suspend
  let spatial = false
  const voices = new Map()
  const eye = new Vector3(), forward = new Vector3(), up = new Vector3()
  const cue = el('audioCue')
  function status(text) {
    note.textContent = spatial ? text : text + ' · basic audio'
    cue.textContent = text
    cue.hidden = false
    clearTimeout(hide)
    hide = setTimeout(()=>{ cue.hidden = true },800)
  }
  function build(name, type, frequency, group) {
    const osc = ctx.createOscillator(), filter = ctx.createBiquadFilter()
    const gain = ctx.createGain()
    let pan
    if (spatial && name !== 'Speaker test') {
      pan = ctx.createPanner()
      pan.panningModel = 'equalpower'
      pan.refDistance = 3
      pan.rolloffFactor = .4
      pan.connect(master)
    }
    gain.gain.value = 0
    filter.frequency.value = 850
    osc.type = type
    osc.frequency.value = frequency
    osc.connect(filter)
    filter.connect(gain)
    gain.connect(pan ?? master)
    osc.start()
    voices.set(name,{osc,filter,gain,pan,frequency,group})
  }
  function off() {
    clearTimeout(suspend)
    clearTimeout(hide)
    previous = null
    if (ctx) {
      for (const {gain} of voices.values()) {
        gain.gain.cancelScheduledValues(0)
        gain.gain.value = 0
      }
      ctx.suspend().catch(()=>{})
    }
    cue.hidden = true
    note.textContent = enabled.checked ? 'Suspended' : 'Muted'
  }
  function unavailable(error) {
    enabled.checked = false
    off()
    console.warn('MPVL sound initialization failed', error)
    ctx?.close().catch(()=>{})
    ctx = null
    voices.clear()
    note.textContent = error.name === 'NotAllowedError'
      ? 'Playback blocked. Allow audio in your browser and try again.'
      : 'Audio unavailable · ' + error.message
  }
  function sound(name, pos, speed = 0) {
    if (!enabled.checked || !ctx || document.hidden) return
    clearTimeout(suspend)
    const context = ctx
    if (context.state !== 'running') {
      note.textContent = 'Starting audio…'
      context.resume().then(() => {
        if (ctx === context && context.state === 'running') play(name,pos,speed)
      }).catch(unavailable)
    } else play(name,pos,speed)
  }
  function play(name, pos, speed) {
    if (!enabled.checked || document.hidden) return
    const {osc,filter,gain,pan,frequency,group} = voices.get(name)
    const direct = name === 'Speaker test'
    const test = direct || name === 'Check'
    const level = +el(group).value/100
    const time = ctx.currentTime
    const shadow = !direct && muffled(eye,pos)
    const cutoff = shadow ? 180 : group === 'instrumentLevel' ? 2500 : 650
    filter.frequency.setTargetAtTime(cutoff,time,.02)
    if (pan) position(pan,pos)
    osc.frequency.setTargetAtTime(frequency*(1+.6*speed),time,.03)
    gain.gain.cancelScheduledValues(time)
    gain.gain.setTargetAtTime(level*(shadow ? .12 : test ? .60 : .34),time,.009)
    gain.gain.setTargetAtTime(0,time+(test ? .75 : .10),.035)
    clearTimeout(suspend)
    suspend = setTimeout(()=>ctx.suspend().catch(()=>{}),1500)
    if (!level) return status('Raise the ' + (group === 'instrumentLevel' ? 'Instruments' : 'Equipment') + ' slider')
    if (direct) return status('Speaker test · direct output')
    status(name+' · '+(eye.distanceTo(pos)/100).toFixed(1)+' m'+(shadow?' · muffled':''))
  }
  enabled.onchange = () => {
    if (!enabled.checked) return off()
    try {
      if (!ctx) {
        const Context = window.AudioContext || window.webkitAudioContext
        if (!Context) throw new Error('Web Audio is disabled or unsupported.')
        ctx = new Context()
        const l = ctx.listener
        spatial = !!(ctx.createPanner && l && (l.positionX || l.setPosition) &&
          ((l.forwardX && l.upX) || l.setOrientation))
        master = ctx.createGain()
        master.gain.value = .45
        master.connect(ctx.destination)
        build('Head drive','triangle',87,'motorLevel')
        build('Couch drive','triangle',66,'motorLevel')
        build('Imager drive','triangle',112,'motorLevel')
        build('Door','triangle',55,'motorLevel')
        build('Placement','sine',175,'motorLevel')
        build('Reading','sine',720,'instrumentLevel')
        build('Speaker test','sine',490,'instrumentLevel')
        build('Check','sine',490,'instrumentLevel')
      }
      listen()
      sound('Speaker test',new Vector3())
    } catch (error) { unavailable(error) }
  }
  el('speakerTest').onclick = () => {
    if (enabled.checked) sound('Speaker test',new Vector3())
    else note.textContent = 'Enable sound to test'
  }
  el('testSound').onclick = () => {
    if (enabled.checked) sound('Check',new Vector3())
    else note.textContent = 'Enable sound to test'
  }
  document.addEventListener('visibilitychange',()=> {
    if (document.hidden) off()
    else if (enabled.checked) note.textContent = 'Ready'
  })
  function listen() {
    if (!spatial) return
    position(ctx.listener,eye)
    orient(ctx.listener,forward,up)
  }
  function frame(camera,s,m,k,t) {
    eye.copy(camera.position)
    camera.getWorldDirection(forward)
    up.set(0,1,0).applyQuaternion(camera.quaternion)
    if (!enabled.checked || !ctx || document.hidden) return
    listen()
    const next = motion(s,m,k)
    const event = motorEvent(previous,next,t-last)
    previous = next
    last = t
    if (!event) return
    const pos = event.name === 'Head drive' ? source(s) :
      event.name === 'Couch drive' ? new Vector3(0,-10,100).applyMatrix4(couch(s)) :
      new Vector3(0,0,-65)
    sound(event.name,pos,event.speed)
  }
  return { frame, forget() { previous = null },
    reading: s => sound('Reading',reference(s,'chamber')),
    door: () => sound('Door',new Vector3(395,0,212)),
    placement: s => sound('Placement',reference(s,s.active)),
  }
}
