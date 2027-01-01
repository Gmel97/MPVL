// One stored water reading drives all inputs in a run. Chamber gains,
// bias response and zero offsets are fictional. No dose conversion.
import { environment } from './inventory.js'

export const chambers = {
  A:{gain:1, reverse:.99, low:.975},
  B:{gain:.4, reverse:1.015, low:.94},
}
export const settings = [
  ['dark','Input off'],['positive','+200 V'],['negative','−200 V'],['low','+100 V'],
]
export function airCorrection(temperature,pressure) {
  return (temperature+273.15)/293.15 * (101.325/pressure)
}

export class BenchRun {
  readings = {}
  constructor(point,model,temperature,pressure,offset) {
    if (!(point?.charge>0 && Number.isFinite(point.charge) && Number.isInteger(point.mu) &&
        point.mu>0 && Number.isFinite(point.depth) && Object.hasOwn(chambers,model) &&
        temperature>=environment.temperature.min && temperature<=environment.temperature.max &&
        pressure>=environment.pressure.min && pressure<=environment.pressure.max &&
        Number.isFinite(temperature) && Number.isFinite(pressure) && typeof offset==='boolean'))
      throw new RangeError('Invalid bench setup')
    this.source = {...point}
    this.model = model
    this.temperature = temperature
    this.pressure = pressure
    this.k = airCorrection(temperature,pressure)
    this.zero = offset ? .03 : 0
  }
  record(key) {
    const {gain,reverse,low} = chambers[this.model]
    const response = {dark:0,positive:1,negative:-reverse,low}
    if (!Object.hasOwn(response,key)) throw new RangeError('Unknown input')
    return this.readings[key] = this.zero + this.source.charge*gain*response[key]/this.k
  }
  net(key) {
    const q=this.readings[key], dark=this.readings.dark
    return q==null || dark==null ? null : (q-dark)*this.k
  }
  get result() {
    const a=this.net('positive'), b=this.net('negative'), c=this.net('low')
    if (a==null || b==null || c==null) return null
    return {response:a/this.source.mu, reverse:100*(Math.abs(b)/a-1), loss:100*(1-c/a)}
  }
  csv() {
    const {depth,mu,charge} = this.source
    const rows = ['source_depth_cm,source_mu,source_nC,chamber,temperature_C,pressure_kPa,kTP,input,bias_V,raw_nC,dark_subtracted_air_corrected_nC']
    for (const [key] of settings) {
      if (this.readings[key]==null) continue
      rows.push([depth,mu,charge,this.model,this.temperature,this.pressure,this.k,key,
        {dark:'',positive:200,negative:-200,low:100}[key],this.readings[key],this.net(key)??''].join(','))
    }
    return rows.join('\r\n')+'\r\n'
  }
}
