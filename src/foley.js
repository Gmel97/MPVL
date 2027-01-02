// Distance in centimeters, independent of display frame rate and gamepad polling.
export class Footfalls {
  travel=0
  roll=0
  side=1
  advance(distance,cart=false) {
    if (!(distance>0)) return {}
    this.travel+=distance
    this.roll=cart?this.roll+distance:0
    const step=this.travel>=91, wheel=this.roll>=42
    if (step) { this.travel%=91; this.side*=-1 }
    if (wheel) this.roll%=42
    return {foot:step?this.side:0,wheel}
  }
}

// Original, short mono effects. Layer damped resonances with filtered friction.
// Each layer specifies onset, decay, frequency, tone level and noise level.
const effects={
  step:[[0,.044,113,.49,.31],[.068,.031,189,.22,.25]],
  wheel:[[0,.077,82,.16,.31],[.034,.018,491,.08,.25],[.086,.033,161,.12,.24]],
  brake:[[0,.02,435,.46,.55],[.058,.033,178,.45,.32]],
  slide:[[0,.035,205,.26,.21],[.025,.21,107,.21,.52],[.14,.12,159,.06,.25]],
  latch:[[0,.043,114,.55,.33],[.026,.025,333,.22,.34]],
  vault:[[0,.16,69,.38,.26],[.19,.08,103,.37,.22],[.34,.07,71,.51,.36]],
  drawer:[[0,.095,117,.18,.51],[.17,.05,172,.41,.3]],
  cabinet:[[0,.04,216,.22,.24],[.095,.07,102,.43,.28]],
  light:[[0,.012,874,.37,.5],[.018,.013,453,.27,.43]],
}
export function synthesize(name,rate=22050) {
  const layers=effects[name]
  const samples=new Float32Array(Math.ceil(rate*Math.max(...layers.map(([t,d])=>t+4*d))))
  let seed=31
  for (const [start,decay,freq,tone,noise] of layers) {
    let low=0
    const offset=Math.round(start*rate)
    const count=Math.min(samples.length-offset,Math.ceil(4*decay*rate))
    for (let j=0;j<count;j++) {
      const t=j/rate
      seed=Math.imul(1664525,seed)+1013904223|0
      low+=(seed/2147483648-low)*(freq>200?.7:.27)
      const env=Math.min(1,t*650)*Math.exp(-t/decay)*Math.min(1,(4*decay-t)*250)
      samples[offset+j]+=env*(tone*Math.sin(2*Math.PI*freq*t)+noise*low)
    }
  }
  return samples
}

export function effectsBus(context,destination,spatial,position) {
  const cache=new Map(), active=new Set()
  function play(name,point,level,pitch) {
    if (!level || active.size>=12) return
    if (!cache.has(name)) {
      const samples=synthesize(name)
      const buffer=context.createBuffer(1,samples.length,22050)
      buffer.getChannelData(0).set(samples)
      cache.set(name,buffer)
    }
    const node=context.createBufferSource(), gain=context.createGain()
    node.buffer=cache.get(name)
    node.playbackRate.value=pitch
    gain.gain.value=level
    node.connect(gain)
    const pan=spatial && point ? context.createPanner() : null
    if (pan) {
      position(pan,point)
      pan.panningModel='equalpower'
      pan.refDistance=2
      pan.rolloffFactor=.65
      gain.connect(pan)
      pan.connect(destination)
    } else gain.connect(destination)
    active.add(node)
    node.onended=()=>{
      active.delete(node)
      node.disconnect()
      gain.disconnect()
      pan?.disconnect()
    }
    node.start()
  }
  return {play,stop(){for (const node of active) node.stop()}}
}
