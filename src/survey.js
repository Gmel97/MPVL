// A separate invented field survey at 5 cm. No MU, dose or calibration model.
import { clamp, SAD, waterSetup } from './geometry.js'
import { signal, waterBlock } from './dosimetry.js'

export const widths = [5,10,15,20]

export function fieldWidth(s) {
  return widths.find(w=>s.x1===-w/2 && s.y1===-w/2 && s.x2===w/2 && s.y2===w/2)
}

// Move the actual tabletop, not the chamber relative to its mount.
export function surveyEdit(s,setting,value) {
  if (!s.objects.chamber || !s.objects.water) return false
  if (setting === 'width' && widths.includes(value)) {
    s.x1 = s.y1 = -value/2
    s.x2 = s.y2 = value/2
  } else if (setting === 'position' && !s.rot && Number.isFinite(value) && Math.abs(value)<=12) {
    const travel = value - s.objects.chamber.x
    if (Math.abs(travel)>30) return false
    s.x = Math.round(travel*10)/10
  } else return false
  return true
}

export function surveyPoint(s,setup=waterSetup(s)) {
  const block = waterBlock(s,setup)
  if (block) return block
  if (s.rot || s.c%360) return {error:'Use zero couch and collimator angles.'}
  if (s.objects.ruler) return {error:'Remove the ruler.'}
  if (s.leaves.some(([a,b])=>a!==-20 || b!==20)) return {error:'Retract all leaves in Field.'}
  if (Math.abs(setup.center.z)>1e-7) return {error:'Align the chamber in Y.'}
  if (setup.ssd==null || Math.abs(setup.ssd-100)>1e-7) return {error:'Align the tank for 100 cm SSD.'}
  if (Math.abs(setup.depth-5)>1e-7) return {error:'Select a cavity depth of 5 cm.'}
  const width = fieldWidth(s)
  if (!width) return {error:'Select a square field for the survey.'}
  const x = Math.round(setup.center.x*10)/10
  if (Math.abs(x)>12 || Math.abs(x-setup.center.x)>1e-7) return {error:'Set chamber X between −12 and +12 cm in 0.1 cm steps.'}
  const half = width/2 * (SAD+5)/SAD
  const fraction = clamp(.5+half-Math.abs(x),0,1)
  return {width,x,reading:signal(5)*(1+.006*(width-10))*fraction}
}

export function surveySeries(log) {
  const reference = log.find(p=>p.width===10 && p.x===0)
  return log.map(p=>({...p,factor:p.x===0 && reference ? p.reading/reference.reading : null}))
}

export function surveyCsv(log) {
  return ['square_cm,chamber_x_cm,depth_cm,ssd_cm,synthetic_signal_au,synthetic_output_factor',
    ...surveySeries(log).map(p=>[p.width,p.x.toFixed(1),5,100,p.reading.toFixed(3),p.factor?.toFixed(4)??''].join(','))
  ].join('\r\n')+'\r\n'
}
