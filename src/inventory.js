// The rack, cart and couch describe one experiment. Only the cart needs
// additional state. Attached parts live on their existing equipment objects.
import { align, items, mountChamber, setupTank, tankExercise, waterDepth, waterFill, waterSetup } from './geometry.js'
import { detectorHome } from './detector.js'
import { sample } from './dosimetry.js'
import { tilted } from './level.js'

// Bay coordinates are in the storage wing's local frame, at the shelf lip.
export const bays = {
  water:       { label:'Water tank',         code:'02', y:43,  z:-181 },
  chamber:     { label:'Farmer chamber',     code:'03', y:43,  z:-90 },
  cable:       { label:'Chamber cable',      code:'04', y:43,  z:1 },
  detector:    { label:'Reference detector', code:'05', y:-18, z:-181 },
  bb:          { label:'BB phantom',         code:'01', y:-18, z:-90 },
  ruler:       { label:'Ruler',              code:'06', y:-18, z:1 },
  thermometer: { label:'Thermometer',        code:'07', y:-64, z:-181 },
  slabs:       { label:'Solid water',        code:'08', y:-64, z:-90 },
  barometer:   { label:'Barometer',          code:'09', y:-64, z:1 },
}
export const kit = ['water','chamber','cable']
export const bases = ['water','slabs','bb']

export function whereabouts(s,key) {
  const placed = key === 'detector' ? s.objects.water?.detector :
    key === 'cable' ? s.objects.chamber?.connected : s.objects[key]
  return placed ? 'couch' : s.carried[key] ? 'carried' : 'shelf'
}

export function setFill(s,fill) {
  const tank = s.objects.water
  if (fill !== waterFill(s)) delete tank.temperature
  tank.fill = fill
}

export function connectCable(s,on) {
  if (on) delete s.carried.cable
  s.objects.chamber.connected = on
}

export function attachDetector(s,on) {
  const tank = s.objects.water
  if (on) {
    delete s.carried.detector
    tank.detector = { ...detectorHome, connected:false }
  } else delete tank.detector
  s.refDrift = 0
}

// Direct placement from the Laboratory tray. A base supports any loose tools.
export function placeFromTray(s,key) {
  delete s.carried[key]
  s.active = key
  if (s.objects[key]) return
  if (bases.includes(key)) {
    if (tankExercise(s) && s.objects.chamber) {
      delete s.objects.chamber.mounted
      delete s.objects.chamber.connected
    }
    for (const base of bases) delete s.objects[base]
    s.z = -items[key][4]
    for (const o of Object.values(s.objects)) o.h = items[key][4]
  }
  const base = bases.find(k=>s.objects[k])
  s.objects[key] = {x:0,y:0,h:base ? items[base][4] : 0,r:0}
}

export function removeFromCouch(s,key) {
  if (key === 'water' && s.objects.chamber) {
    delete s.objects.chamber.mounted
    delete s.objects.chamber.connected
  }
  delete s.objects[key]
  if (bases.includes(key)) for (const o of Object.values(s.objects)) o.h = 0
  if (s.active === key) s.active = Object.keys(s.objects)[0] ?? null
}

export function rackAction(s,key) {
  const loc = whereabouts(s,key)
  return loc === 'shelf' ? 'take' : loc === 'carried' ? 'return' : null
}

// The manual station permits only physical transitions. Laboratory presets
// remain available independently. The quick water preset has no modeled rail.
export function benchActions(s,key) {
  const loc = whereabouts(s,key)
  const {water,chamber,ruler} = s.objects
  const assembly = tankExercise(s)
  if (loc === 'shelf') return []
  if (loc === 'carried') {
    if (bases.includes(key)) return water || chamber || ruler ? [] : ['place']
    if (key === 'chamber') return assembly ? ['mount'] : []
    if (key === 'detector') return assembly ? ['attach'] : []
    if (key === 'cable') return chamber?.mounted ? ['connect'] : []
    if (key === 'thermometer') return assembly && waterFill(s) ? ['read'] : []
    if (key === 'barometer') return assembly ? ['read'] : []
    if (key === 'ruler') return ['place']
    return []
  }
  if (key === 'cable') return ['disconnect']
  if (key === 'detector') return water.detector.connected ? ['unplug'] : ['plug','detach']
  if (key === 'chamber') {
    if (chamber.connected) return []
    return assembly && !chamber.mounted ? ['mount','collect'] : ['collect']
  }
  if (key === 'water') {
    if (!assembly) return ['prepare']
    const actions = []
    if (waterFill(s) < waterDepth) actions.push('fill')
    if (waterFill(s)) actions.push('drain')
    else if (!chamber && !ruler && !water.detector) actions.push('collect')
    if (waterFill(s) && !tilted(s)) actions.push('align')
    return actions
  }
  if (bases.includes(key) && (chamber || ruler)) return []
  return ['collect']
}

export function transfer(s,key,action) {
  if (!Object.hasOwn(bays,key)) return false
  if (action === 'take' || action === 'return') {
    if (action !== rackAction(s,key)) return false
    if (action === 'take') s.carried[key] = true
    else delete s.carried[key]
    return true
  }
  if (!benchActions(s,key).includes(action)) return false
  const tank = s.objects.water
  switch (action) {
    case 'prepare':
      // Convert a quick preset to the same fill/rail model used in Laboratory.
      Object.assign(tank,{fill:0,riseX:0,riseY:0})
      s.refDrift = 0
      s.active = 'water'
      break
    case 'place':
      if (key === 'water') setupTank(s)
      else {
        placeFromTray(s,key)
        if (bases.includes(key)) align(s,key)
      }
      break
    case 'collect':
      removeFromCouch(s,key)
      s.carried[key] = true
      break
    case 'mount': mountChamber(s); s.active = 'water'; break
    case 'connect': connectCable(s,true); break
    case 'disconnect': connectCable(s,false); s.carried.cable = true; break
    case 'attach': attachDetector(s,true); break
    case 'detach': attachDetector(s,false); s.carried.detector = true; break
    case 'plug': case 'unplug': tank.detector.connected = action === 'plug'; break
    case 'fill': case 'drain': setFill(s,action === 'fill' ? waterDepth : 0); break
    case 'align': align(s,'water'); break
    case 'read':
      // Invented observations only. No temperature or pressure correction.
      if (key === 'thermometer') tank.temperature = 21.4
      else tank.pressure = 99.8
      break
    default: return false
  }
  return true
}

export function assemblyIssue(s) {
  if (!tankExercise(s)) return 'Prepare the empty tank at the couch.'
  return sample(s,waterSetup(s)).error || ''
}

export function assemblyStep(s) {
  const missing = kit.filter(k=>whereabouts(s,k)==='shelf')
  if (missing.length) return ['Storage','Collect ' + missing.map(k=>bays[k].label.toLowerCase()).join(', ') + ' from the rack.','shelf']
  if (!s.objects.water && (s.objects.ruler || s.objects.chamber))
    return ['Setup','Collect loose items before placing the tank.','pendant']
  const issue = assemblyIssue(s)
  const chamber = s.objects.chamber
  if (issue && chamber?.mounted && chamber.connected && waterFill(s)===waterDepth &&
      !tilted(s) && waterSetup(s).offset > 1e-7)
    return ['Setup','Use Align to move the couch and center the chamber on the beam axis.','pendant']
  return issue ? ['Setup',issue,'pendant'] : null
}
