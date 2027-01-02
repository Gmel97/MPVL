import { effectsBus, Footfalls } from './foley.js'
import { doorX, roomAt, stations } from './route.js'
import { pendantPosition } from './pendant.js'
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

// Short, single reflections and filtered ventilation are deliberately
// illustrative. They do not model construction materials or shielding.
export const acoustics = {
  vault:   {delay:.045, mix:.16, air:420},
  maze:    {delay:.028, mix:.21, air:290},
  atrium:  {delay:.048, mix:.15, air:430},
  hall:    {delay:.035, mix:.12, air:360},
  storage: {delay:.017, mix:.07, air:240},
  simulation:{delay:.034, mix:.12, air:460},
  planning:{delay:.017, mix:.06, air:340},
  dosimetry:{delay:.024, mix:.08, air:380},
  office:  {delay:.018, mix:.05, air:320},
  control: {delay:.021, mix:.06, air:540},
}

export function behindDoor(listener,point,open) {
  return !open && point.x !== doorX && (listener.x < doorX) !== (point.x < doorX)
}

export function audioPanel() {
  const el = id => document.getElementById(id)
  const enabled = el('sound'), note = el('soundStatus')
  let effects, steps=new Footfalls(), variation=0
  let ctx, master, previous, last, hide, suspend
  let spatial = false, department = false, room = 'vault'
  const air = el('airLevel')
  let reflection, echo, fan, airFilter, airGain
  function setRoom() {
    const settings = acoustics[room]
    const t = ctx.currentTime
    reflection.delayTime.setTargetAtTime(settings.delay,t,.025)
    echo.gain.setTargetAtTime(settings.mix,t,.04)
    airFilter?.frequency.setTargetAtTime(settings.air,t,.1)
  }
  function scheduleIdle() {
    clearTimeout(suspend)
    if (!+air.value) suspend = setTimeout(()=>ctx.suspend().catch(()=>{}),1500)
  }
  function ventilation() {
    if (!enabled.checked || !ctx || document.hidden) return
    const level = +air.value / 100
    if (level && !fan) {
      // One reusable noise buffer. No animation loop or fetched recording.
      const noise = ctx.createBuffer(1,32000,16000)
      const samples = noise.getChannelData(0)
      for (let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1
      fan = ctx.createBufferSource()
      fan.buffer = noise
      fan.loop = true
      airFilter = ctx.createBiquadFilter()
      airFilter.frequency.value = acoustics[room].air
      airGain = ctx.createGain()
      airGain.gain.value = 0
      fan.connect(airFilter)
      airFilter.connect(airGain)
      airGain.connect(master)
      fan.start()
    }
    airGain?.gain.setTargetAtTime(level*.14,ctx.currentTime,.06)
    if (level) ctx.resume().catch(unavailable)
    scheduleIdle()
  }
  air.oninput = ventilation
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
    effects?.stop()
    if (ctx) {
      for (const {gain} of voices.values()) {
        gain.gain.cancelScheduledValues(0)
        gain.gain.value = 0
      }
      if (airGain) {
        airGain.gain.cancelScheduledValues(0)
        airGain.gain.value = 0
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
    ctx = fan = airFilter = airGain = null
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
    const shadow = !direct && (muffled(eye,pos) || (department && behindDoor(eye,pos,el('door').checked)))
    const cutoff = shadow ? 180 : group === 'instrumentLevel' ? 2500 : 650
    filter.frequency.setTargetAtTime(cutoff,time,.02)
    if (pan) position(pan,pos)
    osc.frequency.setTargetAtTime(frequency*(1+.6*speed),time,.03)
    gain.gain.cancelScheduledValues(time)
    gain.gain.setTargetAtTime(level*(shadow ? .12 : test ? .60 : .34),time,.009)
    gain.gain.setTargetAtTime(0,time+(test ? .75 : .10),.035)
    if (name === 'Intercom' || name === 'Emergency stop') {
      osc.frequency.setTargetAtTime(name === 'Intercom' ? 740 : 290,time+.18,.01)
      gain.gain.setTargetAtTime(level*.27,time+.22,.009)
      gain.gain.setTargetAtTime(0,time+.38,.035)
    }
    scheduleIdle()
    if (!level) return status('Raise the ' + (group === 'instrumentLevel' ? 'Instruments' : 'Equipment') + ' slider')
    if (direct) return status('Speaker test · direct output')
    status(name+' · '+(eye.distanceTo(pos)/100).toFixed(1)+' m'+(shadow?' · muffled':''))
  }
  function activate() {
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
        reflection = ctx.createDelay(.1)
        echo = ctx.createGain()
        echo.gain.value = 0
        master.connect(reflection)
        reflection.connect(echo)
        echo.connect(ctx.destination)
        build('Head drive','triangle',87,'motorLevel')
        build('Couch drive','triangle',66,'motorLevel')
        build('Imager drive','triangle',112,'motorLevel')
        effects=effectsBus(ctx,master,spatial,position)
        build('Connector','triangle',345,'instrumentLevel')
        build('Pump','triangle',96,'motorLevel')
        build('Placement','sine',175,'motorLevel')
        build('Simulated beam on','triangle',535,'instrumentLevel')
        build('Intercom','sine',610,'instrumentLevel')
        build('Emergency stop','triangle',380,'instrumentLevel')
        build('Reading','sine',720,'instrumentLevel')
        build('Speaker test','sine',490,'instrumentLevel')
        build('Check','sine',490,'instrumentLevel')
      }
      setRoom()
      ventilation()
      listen()
      note.textContent='Ready'
      ctx.resume().catch(unavailable)
    } catch (error) { unavailable(error) }
  }
  // Unlock silently within the first browser activation. Controller
  // discovery alone may not supply user activation in every browser.
  function unlock(event) {
    if (!event.isTrusted || document.hidden) return
    if (enabled.checked && !ctx) activate()
    for (const type of gestures) document.removeEventListener(type,unlock,true)
  }
  const gestures=['pointerdown','keydown','click']
  for (const type of gestures) document.addEventListener(type,unlock,true)
  enabled.onchange=activate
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
    else if (enabled.checked) { note.textContent = 'Ready'; ventilation() }
  })
  function listen() {
    if (!spatial) return
    position(ctx.listener,eye)
    orient(ctx.listener,forward,up)
  }
  function frame(camera,s,m,k,t,inDepartment) {
    eye.copy(camera.position)
    camera.getWorldDirection(forward)
    up.set(0,1,0).applyQuaternion(camera.quaternion)
    department = inDepartment
    const nextRoom = department ? roomAt(eye.x,eye.z) : 'vault'
    if (nextRoom !== room) {
      room = nextRoom
      if (ctx) setRoom()
    }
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
  function effect(name,point,volume=1,pitch=1) {
    if (!enabled.checked || !ctx || document.hidden) return
    const level=volume*+el('movementLevel').value/100
    if (!level) return
    const shadow=point && (muffled(eye,point) || (department && behindDoor(eye,point,el('door').checked)))
    if (ctx.state!=='running') ctx.resume().catch(unavailable)
    effects.play(name,point,level*(shadow ? .23 : 1),pitch)
    scheduleIdle()
  }
  function walking(distance,pose,cart) {
    const {foot,wheel}=steps.advance(distance,cart)
    if (foot) {
      const soft=['office','planning'].includes(room)
      variation=(variation+1)%5
      effect('step',null,(pose.crouch ? .4 : .84)*(soft ? .7 : 1),1+foot*.045-variation*.014-(soft ? .09 : 0))
    }
    if (wheel) effect('wheel',null,.8,.94+variation*.03)
  }
  return { frame, effect, walking, forget() { previous = null; steps=new Footfalls() },
    odi: s => sound('Reading',pendantPosition(s)),
    reading: s => sound('Reading',reference(s,'chamber')),
    door: () => effect('vault',stations.door),
    equipment(s,action) {
      if (action === 'take' || action === 'return') return sound('Placement',stations.shelf)
      const pos = s.objects.water ? reference(s,'water') : new Vector3()
      if (['connect','disconnect','plug','unplug'].includes(action))
        return sound('Connector',pos,action==='connect'||action==='plug' ? 1 : 0)
      if (action === 'fill' || action === 'drain') return sound('Pump',pos,action==='fill' ? 1 : 0)
      sound(action==='read' ? 'Reading' : 'Placement',pos)
    },
    transfer: action => sound('Placement', ['take','return'].includes(action) ? stations.shelf : new Vector3()),
    intercom: () => sound('Intercom',stations.console),
    emergency: where => sound('Emergency stop',where === 'console' ? stations.console : new Vector3(-68,-28,130)),
    beamStart: () => sound('Simulated beam on',stations.console),
    consoleReading: () => sound('Reading',stations.console),
    placement: s => sound('Placement',reference(s,s.active)),
  }
}
