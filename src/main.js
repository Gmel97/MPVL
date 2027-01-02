import { surveyEdit, surveyPoint, surveyCsv } from './survey.js'
import { profileRecord } from './survey.js'
import { Shift } from './shift.js'
import { surveyReview, surveyPanel, syncSurvey } from './surveyPanel.js'
import { setCondition, environment, attachDetector, connectCable, placeFromTray, removeFromCouch, setFill, transfer as moveEquipment } from './inventory.js'
import { laserRecord, transferBB } from './route.js'
import { departmentMode, notebook } from './department.js'
import { odiReading, odiCsv, verticalTravel } from './pendant.js'
import { compareSignals, comparisonCsv, detectorHome, detectorPosition, detectorProjection } from './detector.js'
import { detectorPanel, reviewPairs, syncDetector } from './detectorPanel.js'
import { maxRise, tilted, tankSlope, vialCenter } from './level.js'
import { audioPanel } from './audio.js'
import { positionTool } from './placement.js'
import { controller } from './gamepad.js'
import { walkMode } from './walk.js'
import { diagnostics } from './diagnostics.js'
import { Vector3 } from 'three'
import {
  Box,
  BookOpen,
  Footprints,
  NotebookPen,
  RotateCcw,
  ChevronDown,
  Scan,
  Expand,
  Plus,
  Minus,
  Maximize,
  Orbit,
  Move,
  Mouse,
  CircleAlert,
  Rotate3d,
  ScanLine,
  Bed,
  Boxes,
  RotateCw,
  Monitor,
  Eye,
  PanelTop,
  ScanFace,
  Crosshair,
  Sun,
  Cone,
  MapPin,
  Layers,
  Droplets,
  PenTool,
  Target,
  Ruler,
  X,
  SlidersHorizontal,
  Grid2x2,
  Focus,
  LocateFixed,
  Trash2,
} from 'lucide'
import {
  items, slabCount, setSlabs, slabLimit, refHeight,
  initial,
  pairs,
  aperture,
  measure,
  setupWaterScan,
  setupTank,
  mountChamber,
  indexTank,
  updateMount,
  tankExercise,
  waterFill,
  waterWidth,
  setupLaserQA,
  laserCheck,
  waterSetup,
  waterDepth,
  setWaterDepth,
  reference,
  equipment,
  align,
  clamp,
  rad,
} from './geometry.js'
import { depthPlan, DepthScan } from './depthScan.js'
import { peakDepth, sample, series, scanCsv, maxMU, expose, exposureSeries, exposureCsv } from './dosimetry.js'
import { checks, defaults, applyFault, hiddenFault, runCheck, practiceStation, stations } from './qa.js'
import { qaMenu, benchPanel, readingsPanel, snapshot, logPanel, logCsv } from './qaPanel.js'
import { laserPlot } from './laserPlot.js'
import { plot } from './plot.js'
import { renderer } from './render.js'
const icons = {
  cut: Layers,
  box: Box,
  book: BookOpen,
  walk: Footprints,
  notebook: NotebookPen,
  reset: RotateCcw,
  down: ChevronDown,
  focus: Scan,
  expand: Expand,
  plus: Plus,
  minus: Minus,
  wide: Maximize,
  orbit: Orbit,
  move: Move,
  mouse: Mouse,
  info: CircleAlert,
  Machine: Rotate3d,
  Field: ScanLine,
  Couch: Bed,
  Equipment: Boxes,
  QA: Target,
  rotation: RotateCw,
  imaging: Monitor,
  eye: Eye,
  mv: PanelTop,
  kv: ScanFace,
  laser: Crosshair,
  light: Sun,
  beam: Cone,
  markers: MapPin,
  slabs: Layers,
  water: Droplets,
  chamber: PenTool,
  bb: Target,
  ruler: Ruler,
  close: X,
  slider: SlidersHorizontal,
  mlc: Grid2x2,
  iso: Focus,
  locate: LocateFixed,
  remove: Trash2,
}
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)]
const icon = (k) => '<b data-icon="' + k + '"></b>'
function decorate() {
  for (let el of all('b[data-icon]:empty')) {
    let [tag, attrs, children] = icons[el.dataset.icon]
    el.innerHTML =
      '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      children
        .map(
          ([name, a]) =>
            '<' +
            name +
            ' ' +
            Object.entries(a)
              .map(([k, v]) => k + '="' + v + '"')
              .join(' ') +
            '/>',
        )
        .join('') +
      '</svg>'
  }
}
const scene = $('#scene'),
  render = renderer(scene, () => {
    updateRendererStatus()
    invalidate()
  }),
  panel = $('#panel'),
  dialog = $('dialog')
const readings = new Map()
const exposures = []
const detectorLog = [], surveyLog = []
const odiNotes = [], qaLog = []
let electrometer = false, mu = 100, held = null
const defaultScan = { start: 0, end: waterDepth, step: 1 }
let scanSettings = { ...defaultScan }
const scanner = new DepthScan(depth => {
  if (tab !== 'Equipment' || sample(s, waterSetup(s)).error) return false
  setWaterDepth(s, depth)
  return recordDepth()
}, () => sync())
let s = initial(),
  tab = 'Machine',
  unknownShift = null,
  cam = {},
  request = 0,
  timer = 0,
  m = 0,
  k = 0,
  then = 0,
  fast = false
const num = (v) => +v.toFixed(2),
  fmt = (v) => v.toFixed(1)
const audio = audioPanel()
const placement = positionTool(() => s, quick => {
  scanner.reset()
  updateMount(s)
  sync(quick)
  if (quick) audio.placement(s)
})
const walk = walkMode(scene, () => s, invalidate, render.monitor, audio.walking)
const shift = new Shift()
const department = departmentMode({
  shift,
  audio, walk, state: () => savedVault?.state ?? s, pause: () => scanner.pause(), refresh: sync, rebuild: show, notes: odiNotes,
  modal, log:qaLog, review: () => act('logQA'),
  water: {
    logs:{exposures,pairs:detectorLog,survey:surveyLog},
    exportBench(csv) { downloadCsv('mpvl-instrument-bench.csv',csv) },
    exportCharge() { downloadCsv('mpvl-synthetic-charge.csv', exposureCsv(exposureSeries(exposures))) },
    get meter() { return electrometer },
    get mu() { return mu },
    count(mode) {
      if (mode === 'survey') return surveyLog.length
      if (mode === 'pair') return detectorLog.length
      return electrometer ? exposures.length : readings.size
    },
    maxMU, review(mode) {
      if (mode === 'survey') return act('surveyReview')
      if (mode === 'pair') return act('reviewPairs')
      reviewScan()
    },
    setup() {
      if (bench || unknownShift || scanner.active) return
      setupWaterScan(s)
      electrometer = true
      show()
    },
    setMeter(value) { electrometer = value; sync() },
    acquire(mode) {
      if (!department.active || scanner.active || bench || unknownShift) return
      if (mode === 'survey') return recordSurvey()
      if (mode === 'pair') {
        const pair = recordPair()
        if (pair) return 'Saved pair · Moving '+fmt(pair.raw)+' · Fixed '+fmt(pair.reference)+' · Corrected '+fmt(pair.corrected)+' a.u.'
        return
      }
      if (!recordDepth()) return
      const depth = sample(s,waterSetup(s)).depth
      return 'Saved at ' + fmt(depth) + ' cm · ' +
        (electrometer ? held.charge.toFixed(3) + ' nC' : fmt(readings.get(depth)) + ' a.u.')
    },
  },
  transfer(action,assignment) {
    if (bench || unknownShift || scanner.active) return
    if (assignment ? !assignment.place(s) : !transferBB(s,action)) return
    audio.transfer(action)
    show()
  },
  restoreKit(setup,meter) {
    s = setup
    electrometer = meter
    show()
  },
  equipment(key,action) {
    if (bench || unknownShift || scanner.active || !moveEquipment(s,key,action)) return
    if (key === 'water' && ['place','prepare'].includes(action)) electrometer = true
    audio.equipment(s,action)
    show()
  },
  record(entry) {
    if (bench || unknownShift || scanner.active) return
    const row = saveQA(entry)
    if (row) audio.consoleReading()
    return row
  },
  edit(key,value) {
    if (bench || scanner.active || !walk.held) return
    if (key === 'width' || key === 'position') return editSurvey(key,value)
    if (Object.hasOwn(environment,key)) {
      setCondition(s,key,value)
      return sync()
    }
    if (key === 'slabs') {
      if (setSlabs(s,value)) audio.placement(s)
      return sync()
    }
    if (key === 'index') {
      if (!indexTank(s,value)) return
      audio.placement(s)
      return show()
    }
    if (['z','depth','mu','riseX','riseY','refDrift'].includes(key)) change(key,value)
    else s[key] = value
    sync()
  },
})
const report = diagnostics(scene, render.stats, invalidate)
controller(walk,department)
$('#lighting').onchange = e => { render.stats.lighting = +e.target.value; invalidate() }
$('#door').onchange = e => {
  if (!e.target.checked && walk.inDoorway) {
    e.target.checked = true
    return
  }
  render.stats.door = e.target.checked
  sync()
  audio.door()
}
function updateRendererStatus() {
  $('#rendererStatus').textContent = scene.dataset.renderer
}
$('#rendererMode').onchange = e => {
  render.setMode(e.target.value)
  updateRendererStatus()
  invalidate()
}
updateRendererStatus()
function fit(view = 'Perspective') {
  let aspect = scene.clientWidth / scene.clientHeight
  let [az, el, dist, z] = {
    Perspective: [-48, 18, 635, 7],
    Front: [0, 5, 640, 0],
    Side: [-90, 4, 608, 0],
    Overhead: [0, 89.99, 655, 0],
    Isocenter: [-35, 25, 145, 0],
    Head: [-25, -19, 125, 0],
  }[view] || [-48, 18, 635, 7]
  cam = {
    az: az * rad,
    el: el * rad,
    dist: dist * Math.max(1, 1.19 / aspect),
    target: new Vector3(0, view === 'Perspective' ? -9 : view === 'Head' ? 65 : 0, z),
  }
  $('#view').value = view
  invalidate()
}
function invalidate(quick = false) {
  fast = quick
  clearTimeout(timer)
  if (!request) request = requestAnimationFrame(draw)
}
function draw(t) {
  // Avoid submitting a frame at every tick on high-refresh displays.
  if (t - then < 15) {
    request = requestAnimationFrame(draw)
    return
  }
  if ($('#view').value === 'Head') {
    cam.target.set(65 * Math.sin(s.g * rad), 65 * Math.cos(s.g * rad), 0)
    cam.az = Math.atan2(-0.41 * Math.cos(s.g * rad) - 0.33 * Math.sin(s.g * rad), 0.85)
    cam.el = Math.asin(0.41 * Math.sin(s.g * rad) - 0.33 * Math.cos(s.g * rad))
  }
  request = 0
  const delta = Math.min(0.18, (t - then) / 470)
  then = t
  m += clamp(+s.mv - m, -delta, delta)
  k += clamp(+s.kv - k, -delta, delta)
  let moving = m !== +s.mv || k !== +s.kv
  const walking = walk.advance(t)
  const staffMoving = department.advanceStaff(t)
  moving ||= staffMoving
  const start = performance.now()
  const targets = department.cameras
  let ready = !!targets?.[1]
  try {
    render.capture(targets,s,m,k,t)
  } catch (error) {
    console.warn('Vault camera unavailable',error)
    render.capture(null)
    ready = null
  }
  if (targets) department.cameraStatus(ready)
  let camera = render(s, cam, m, k, fast || moving, walk.view)
  audio.frame(camera,s,m,k,t,department.active)
  if (department.active) department.draw(camera)
  else {
    placement.draw(camera)
    axis(camera)
  }
  report(t, performance.now() - start)
  if (walking) invalidate(true)
  else if (moving) invalidate()
  else if (fast && scene.dataset.renderer === 'CPU') {
    // Only the CPU renderer needs a full-detail frame after interaction.
    timer = setTimeout(() => invalidate(), 240)
  }
}
function axis(camera) {
  let ctx = $('#axis').getContext('2d')
  ctx.clearRect(0, 0, 210, 210)
  ctx.save()
  ctx.translate(105, 105)
  const dirs = [
    [1, 0, 0, 'X', '#ff797c'],
    [0, 0, -1, 'Y', '#61e2a8'],
    [0, 1, 0, 'Z', '#75b5ff'],
  ]
  for (let [x, y, z, name, c] of dirs) {
    let v = new Vector3(x, y, z).transformDirection(camera.matrixWorldInverse),
      a = v.x * 64,
      b = -v.y * 64
    ctx.beginPath()
    ctx.moveTo(-a * 0.6, -b * 0.6)
    ctx.lineTo(0, 0)
    ctx.lineWidth = 4
    ctx.strokeStyle = c + '66'
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(a, b)
    ctx.strokeStyle = c
    ctx.stroke()
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(a, b, 18, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#112130'
    ctx.font = 'bold 23px Inter, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(name, a, b + 8)
  }
  ctx.restore()
}
function field(canvas, edit = false) {
  let ctx = canvas.getContext('2d'),
    w = canvas.width,
    t = w / 46
  ctx.save()
  ctx.fillStyle = '#0a1320'
  ctx.fillRect(0, 0, w, w)
  ctx.translate(w / 2, w / 2)
  ctx.scale(t, -t)
  if (!edit) ctx.rotate(s.c * rad)
  if (!edit && s.c % 90 !== 0) ctx.scale(0.76, 0.76)
  const rect = (x, y, a, b, c) => {
    ctx.fillStyle = c
    ctx.fillRect(x, y, a, b)
  }
  if (edit) {
    pairs.forEach(([y, z], i) => {
      let [l, r] = s.leaves[i],
        on = i === s.pair
      rect(-20, y, l + 20, z - y - 0.04, on ? '#21978b' : '#355564')
      rect(r, y, 20 - r, z - y - 0.04, on ? '#21978b' : '#46556b')
      if (on) rect(-20, y, 40, z - y, '#5eeeda44')
    })
  }
  for (let [l, r, a, b] of aperture(s)) rect(l, a, r - l, b - a, '#f4c96799')
  for (let i = -20; i <= 20; i += edit ? 1 : 5) {
    let color = i === 0 ? '#b3d5e8aa' : i % 5 ? '#7499ba1a' : '#7499ba40'
    rect(i, -20, 1.5 / t, 40, color)
    rect(-20, i, 40, 1.5 / t, color)
  }
  ctx.strokeStyle = '#ffda83'
  ctx.lineWidth = edit ? 0.105 : 0.31
  ctx.strokeRect(s.x1, s.y1, s.x2 - s.x1, s.y2 - s.y1)
  ctx.fillStyle = '#f9fbff'
  ctx.beginPath()
  ctx.arc(0, 0, edit ? 0.14 : 0.46, 0, Math.PI * 2)
  ctx.fill()
  const detector = detectorProjection(s)
  if (detector) {
    ctx.beginPath()
    ctx.arc(detector.u, detector.v, edit ? 0.42 : 0.93, 0, Math.PI * 2)
    ctx.fillStyle = '#ce97ff'
    ctx.fill()
    ctx.lineWidth = edit ? 0.12 : 0.3
    ctx.strokeStyle = '#241434'
    ctx.stroke()
  }
  ctx.scale(1, -1)
  ctx.font = '600 ' + (edit ? 1.05 : 3.1) + 'px Inter, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillStyle = '#adbfce'
  for (let [text, x, y] of [
    ['Y', 0, -20.2],
    ['X', 21, 1],
  ])
    ctx.fillText(text, x, y)
  if (edit)
    for (let i = -20; i <= 20; i += 5) {
      ctx.fillText(i, i, 21.6)
      ctx.fillText(i, -21.5, -i + 0.3)
    }
  ctx.restore()
}
function sync(quick = false) {
  let { distance, name } = measure(s)
  const testODI = bench?.id === 'odi'
  render.indicate(bench ? null : distance)
  if (testODI) distance = bench.result.indicated
  if (bench) $('#instrument').innerHTML = readingsPanel(bench)
  $('#bev').disabled = !!bench
  $('#bev').title = bench ? 'Field controlled by QA setup' : 'Expand beam’s-eye view'
  $('#odi').innerHTML = Number.isFinite(distance) ? distance.toFixed(testODI ? 2 : 1) + ' <em>cm</em>' : '—'
  $('#odiRow').title = name
    ? 'Optical distance to ' + name
    : 'Central axis misses all setup surfaces'
  $('#dims').innerHTML = num(s.x2 - s.x1) + ' × ' + num(s.y2 - s.y1) + ' <em>cm</em>'
  if (!department.active) field($('#field'))
  if ($('#editor')) field($('#editor'), true)
  for (let el of all('[data-key]')) {
    let key = el.dataset.key,
      v = get(key)
    if (key === 'slabs') el.max = slabLimit(s)
    if (key === 'o.h' && s.active==='slabs') el.max = 60-refHeight(s,'slabs')
    if (key === 'depth') el.max = waterFill(s) || waterDepth
    if (el.type === 'range') {
      el.value = v
      el.style.setProperty('--val', ((v - el.min) / (el.max - el.min)) * 100 + '%')
    } else if (el.type === 'number' && document.activeElement !== el)
      el.value = el.step === '1' ? v : fmt(v)
    else if (el.getAttribute('role') === 'switch') el.setAttribute('aria-checked', v)
  }
  $('#laserWarning').hidden = tab === 'QA' || !Object.values(s.laserMm).some(Boolean)
  if ($('#qaReadout')) syncQA()
  if ($('#scan')) syncScan()
  if ($('#tankSetup')) {
    syncTank()
    syncDetector(s, scanner.active, detectorLog.length)
  }
  if ($('#surveyPanel')) syncSurvey($('#surveyPanel'),s,scanner.active,surveyLog.length)
  if ($('#tankReference')) $('#tankReference').textContent = waterFill(s) ? 'water surface' : 'tank floor'
  if (department.beamOn && !render.monitor.beamOn) audio.beamStart()
  render.monitor.beamOn = department.beamOn
  Object.assign(render.monitor,department.monitor)
  render.monitor.inventory = savedVault?.state ?? s
  render.monitor.water = !!s.objects.water
  render.monitor.reading = bench || unknownShift || scanner.active ? null :
    s.objects.water ? waterSetup(s)?.depth : s.laser ? laserCheck(s)?.distance : null
  department.sync(distance, name, unknownShift ? 'Finish the unknown shift in Laboratory to use the equipment.'
    : bench ? 'Temporary QA station. Return to Laboratory to operate it.'
    : scanner.active ? 'Scan paused. Return to Laboratory to resume or stop it.' : '')
  placement.sync(scanner.active)
  if ($('#offset')) {
    let p = reference(s, s.active)
    $('#offset').textContent = [p.x, -p.z, p.y].map(fmt).join(' / ') + ' cm'
  }
  for (let info of all('.rowInfo'))
    info.textContent = 'Y from ' + pairs[s.pair].join(' to ') + ' cm'
  invalidate(quick)
}
function get(key) {
  if (key==='slabs') return slabCount(s)
  if (key.startsWith('ref.')) return (s.objects.water.detector ?? detectorHome)[key.slice(4)]
  if (key === 'riseX' || key === 'riseY') return s.objects.water[key]
  if (key === 'fill') return waterFill(s)
  if (key === 'mu') return mu
  if (key.startsWith('test.')) return bench.values[key.slice(5)]
  if (key.startsWith('laser.')) return s.laserMm[key.slice(6)]
  if (key === 'depth') return num(waterSetup(s).depth ?? 0)
  if (key === 'pair') return s.pair + 1
  if (key === 'A' || key === 'B') return s.leaves[s.pair][+(key === 'B')]
  if (key.startsWith('o.')) return s.objects[s.active][key.slice(2)]
  return s[key]
}
function change(key, v) {
  scanner.reset()
  v = Math.round(v * 10) / 10
  if (key.startsWith('o.')) placement.reset()
  if (key === 'slabs') setSlabs(s,Math.round(v))
  else if (key === 'mu') mu = Math.round(v)
  else if (key.startsWith('test.')) {
    const name = key.slice(5)
    bench.values[name] = checks[bench.id].inputs[name].step === 1 ? Math.round(v) : v
    refreshBench()
  } else if (key.startsWith('laser.')) s.laserMm[key.slice(6)] = v
  else if (key === 'riseX' || key === 'riseY') s.objects.water[key] = v
  else if (key.startsWith('ref.')) s.objects.water.detector[key.slice(4)] = v
  else if (key === 'fill') setFill(s,v)
  else if (key === 'depth') setWaterDepth(s, v)
  else if (key === 'pair') s.pair = Math.round(v) - 1
  else if (key === 'A' || key === 'B') {
    let a = s.leaves[s.pair]
    if (key === 'A') a[0] = Math.min(a[1], v)
    else a[1] = Math.max(a[0], v)
  } else if (key.startsWith('o.')) {
    const object = s.objects[s.active]
    const lift = key === 'o.h' ? v - object.h : 0
    object[key.slice(2)] = v
    updateMount(s, lift)
  } else if (/^[xy][12]$/.test(key))
    s[key] = key[1] === '1' ? Math.min(v, s[key[0] + '2']) : Math.max(v, s[key[0] + '1'])
  else s[key] = v
}
function slider(key, label, min, max, unit = 'cm', ticks = false, step = 0.1) {
  let attrs =
    ' data-key="' +
    key +
    '" aria-label="' +
    label +
    '" min="' +
    min +
    '" max="' +
    max +
    '" step="' +
    (key === 'pair' ? 1 : step) +
    '"'
  return (
    '<div class="control"><div class="line">' +
    label +
    '<div class="numbers"><input type="number"' +
    attrs +
    '><em>' +
    unit +
    '</em></div></div><input type="range"' +
    attrs +
    '>' +
    (ticks
      ? '<div class="ticks">' +
        [0, 90, 180, 270, 360].map((n) => '<span>' + n + '°</span>').join('') +
        '</div>'
      : '') +
    '</div>'
  )
}
const sw = (key, label) =>
  '<button class="switch" role="switch" data-key="' + key + '">' + icon(key) + label + '</button>'
const section = (key, title, body) =>
  '<section><h2>' + icon(key) + title + '</h2>' + body + '</section>'
const btn = (act, title, cls = '') =>
  '<button class="' + cls + '" data-act="' + act + '">' + title + '</button>'
const row = (...buttons) => '<div class="row">' + buttons.join('') + '</div>'
function leafControls() {
  return (
    slider('pair', 'Leaf pair', 1, 60, '/ 60') +
    '<p class="rowInfo"></p>' +
    slider('A', 'Bank A tip', -20, 20) +
    slider('B', 'Bank B tip', -20, 20) +
    row(btn('open', 'Retract all'), btn('round', 'Circle'), btn('close', 'Close all'))
  )
}
function scanPreset() {
  return section(
    'water',
    'Chamber depth in water',
    '<p>Replace the couch setup. Start with an empty tank or jump to a full tank at 5 cm depth and 100 cm water SSD.</p>' +
      btn('buildTank', 'Build water setup', 'action') +
      btn('scan', 'Set up water scan', 'action'),
  )
}
function tankPanel() {
  return `<section><details id="tankSetup" open>
    <summary>Tank setup <span id="volume"></span></summary>
    <p id="tankHint" role="status"></p>
    <details id="tankLevel"${tilted(s) ? ' open' : ''}>
      <summary>Leveling <span id="levelStatus"></span></summary>
      <div class="vialPanel">
        <svg viewBox="-50 -50 100 100" aria-hidden="true">
          <circle r="45" fill="#173837" stroke="#5b9287"/>
          <path d="M0 -44V44M-44 0H44" stroke="#4a776f"/>
          <circle r="11" fill="none" stroke="#96cebc"/>
          <circle id="bubble" r="7" fill="#daff9c"/>
          <text y="-33">+Y</text><text x="36" y="-4">+X</text>
        </svg>
        <div>High side<br><strong id="highSide"></strong><br><span id="levelOffset"></span></div>
      </div>
      ${row(btn('inspectLevel', 'Inspect vial'), btn('tank', 'Tank view'))}
      <p>Center the bubble. Each screw pair sets the height difference across 40 cm in the tank’s own axes.</p>
      ${slider('riseX', 'X screw pair', -maxRise, maxRise, 'mm')}
      ${slider('riseY', 'Y screw pair', -maxRise, maxRise, 'mm')}
      ${row(btn('tiltTank', 'Add tilt'), btn('levelTank', 'Auto level'))}
    </details>
    ${slider('fill', 'Water column', 0, waterDepth)}
    ${row(btn('drain', 'Drain'), btn('fillTank', 'Fill to 30 cm'))}
    ${row(btn('mount', 'Mount chamber'), btn('plug', 'Connect cable'))}
    ${btn('alignTank', 'Align surface to iso', 'action')}
    ${s.objects.chamber ? '' : row(btn('tank', 'Inspect tank'), btn('scan', 'Quick setup'))}
  </details></section>`
}

function syncTank() {
  const fill = waterFill(s)
  const chamber = s.objects.chamber
  const mounted = chamber?.mounted, connected = mounted && chamber.connected
  $('#volume').textContent = fmt(waterWidth ** 2 * fill / 1000) + ' L'
  const action = (name, blocked, label) => {
    const button = $('#tankSetup [data-act="' + name + '"]')
    button.disabled = scanner.active || !!blocked
    if (label) button.textContent = label
  }
  const { riseX, riseY } = s.objects.water
  const angle = Math.acos(tankSlope(s.objects.water).y) / rad
  $('#levelStatus').textContent = tilted(s) ? angle.toFixed(3) + '° tilt' : 'Level'
  $('#levelStatus').classList.toggle('warning', tilted(s))
  $('#bubble').setAttribute('cx', 8 * riseX)
  $('#bubble').setAttribute('cy', -8 * riseY)
  const high = (rise, axis) => rise ? (rise > 0 ? '+' : '−') + axis : ''
  $('#highSide').textContent = [high(riseX, 'X'), high(riseY, 'Y')].filter(Boolean).join(' and ') || 'None'
  const setup = waterSetup(s)
  $('#levelOffset').textContent = setup?.offset != null
    ? 'Axis offset ' + (Math.round(setup.offset * 1000 + 1e-8) / 100).toFixed(2) + ' mm'
    : 'Bubble moves uphill'
  action('tiltTank', false)
  action('levelTank', !tilted(s))
  action('drain', !fill)
  action('fillTank', fill === waterDepth)
  action('mount', false, mounted ? 'Unmount' : 'Mount chamber')
  action('plug', !mounted, connected ? 'Disconnect' : 'Connect cable')
  action('alignTank', !fill || tilted(s))
  const { error } = sample(s, setup)
  const hint = $('#tankHint')
  const message = error || 'Ready to measure. Adjust cavity depth below.'
  if (hint.textContent !== message) hint.textContent = message
}

function readingCue() {
  if (department.active) audio.consoleReading()
  else audio.reading(s)
}

function recordPair() {
  const pair = compareSignals(s)
  if (pair.error) return
  detectorLog.push(pair)
  readingCue()
  return pair
}

function recordSurvey() {
  const point = surveyPoint(s)
  if (point.error) return
  surveyLog.push(point)
  readingCue()
  return 'Saved '+point.width+' × '+point.width+' cm · X '+fmt(point.x)+' cm · '+point.reading.toFixed(2)+' a.u.'
}

function editSurvey(key,value) {
  if (!scanner.active && !bench && !unknownShift && surveyEdit(s,key,value)) scanner.reset()
  sync()
}

function recordDepth() {
  const setup = waterSetup(s)
  const point = electrometer ? expose(s, setup, mu) : sample(s, setup)
  if (point.error) return false
  if (electrometer) {
    held = point
    exposures.push(point)
  } else readings.set(point.depth, point.reading)
  readingCue()
  return true
}

function autoPanel() {
  const setting = (key, label) => `
    <label>${label} (cm)
      <input type="number" data-scan="${key}" min="${key === 'step' ? 0.1 : 0}"
        max="${waterDepth}" step="0.1" value="${scanSettings[key] ?? ''}" required>
    </label>`
  return `<details id="autoScan">
    <summary>Auto scan <span id="runState"></span></summary>
    <div class="scanInputs">
      ${setting('start', 'Start')}${setting('end', 'End')}${setting('step', 'Step')}
    </div>
    <p id="planHint"></p>
    <progress id="scanProgress" aria-label="Depths sampled" hidden></progress>
    ${row(btn('runScan', 'Start scan'), btn('stopScan', 'Stop'))}
  </details>`
}

function currentPlan() {
  return depthPlan(scanSettings.start, scanSettings.end, scanSettings.step)
}

function syncAutoScan(error, points) {
  const { depths, shortLastStep, error: invalid } = currentPlan()
  const { active, status, count } = scanner
  for (const input of all('#autoScan input, #panel [data-key]')) input.disabled = active
  const run = $('[data-act="runScan"]')
  run.disabled = !!(invalid || error)
  run.textContent = status === 'running' ? 'Pause' : status === 'paused' ? 'Resume' : 'Start scan'
  $('[data-act="stopScan"]').hidden = !active
  const progress = $('#scanProgress')
  progress.hidden = status === 'idle'
  progress.max = depths?.length || 1
  progress.value = count
  const labels = { running: 'Running', paused: 'Paused', complete: 'Complete', stopped: 'Stopped' }
  $('#runState').textContent = status === 'idle' ? '' : labels[status] + ' · ' + count + ' / ' + scanner.depths.length

  const hint = $('#planHint')
  hint.classList.toggle('warning', !!(invalid || error))
  if (invalid || error) {
    hint.textContent = invalid || error
    return
  }
  if (count) {
    const depth = scanner.depths[count - 1]
    const point = electrometer ? points.at(-1) : points.find(p => p.depth === depth)
    const info = [fmt(depth) + ' cm']
    if (point.pdd != null) info.push(fmt(point.pdd) + '% PDD')
    else info.push(electrometer ? point.charge.toFixed(3) + ' nC' : fmt(point.reading) + ' a.u.')
    if (electrometer) info.push(count * mu + ' MU logged')
    hint.textContent = info.join(' · ')
    return
  }

  const info = [depths.length + ' depths']
  if (electrometer) info.push(depths.length * mu + ' MU total')
  if (shortLastStep) info.push('shorter final step')
  if (points[0]?.pdd == null && !depths.includes(peakDepth)) info.push('no 2 cm point for PDD')
  hint.textContent = info.join(' · ')
}

function meterPanel() {
  return `<div id="meter">
    <div class="row" role="group" aria-label="Measurement mode">
      <button data-act="signalMode">Signal</button>
      <button data-act="chargeMode">Electrometer</button>
    </div>
    <div id="liveSignal" class="line"><strong>Synthetic signal</strong><output id="signal"></output></div>
    <div id="electrometer" hidden>
      ${slider('mu', 'Monitor units', 1, maxMU, 'MU', false, 1)}
      <div class="chargeDisplay" aria-live="polite">
        <div class="line"><strong>Simulated charge</strong><output id="charge"></output></div>
        <div id="held"></div>
      </div>
      ${row(btn('expose', 'Expose & log'), btn('zeroMeter', 'Zero display'))}
    </div>
    ${row(btn('record', 'Record point'), btn('review', 'Review'))}
    <p id="recordHint"></p>
    ${autoPanel()}
    <div id="trace"></div>
  </div>`
}

function syncMeter(setup) {
  const { error, depth, reading } = sample(s, setup)
  const points = electrometer ? exposureSeries(exposures) : series(readings)
  for (const [mode, active] of [['chargeMode', electrometer], ['signalMode', !electrometer]]) {
    const button = $('[data-act="' + mode + '"]')
    button.disabled = scanner.active
    button.classList.toggle('on', active)
    button.setAttribute('aria-pressed', active)
  }
  $('#electrometer').hidden = !electrometer
  $('#liveSignal').hidden = electrometer
  const record = $('[data-act="record"]')
  record.hidden = electrometer
  const normalized = points[0]?.pdd != null
  let hint
  if (electrometer) {
    $('#charge').textContent = (held?.charge ?? 0).toFixed(3) + ' nC'
    $('#held').textContent = held
      ? 'Held · ' + fmt(held.depth) + ' cm · ' + held.mu + ' MU · ' + (held.charge / held.mu).toFixed(5) + ' nC/MU'
      : 'Each exposure starts at zero.'
    $('[data-act="expose"]').disabled = scanner.active || !!error
    $('[data-act="zeroMeter"]').disabled = scanner.active || !held
    hint = normalized
      ? 'PDD uses charge per MU. Try doubling the monitor units at the same depth.'
      : 'Expose at 2 cm to normalize charge per MU to 100%.'
  } else {
    $('#signal').textContent = error ? '—' : fmt(reading) + ' a.u.'
    const recorded = readings.has(depth)
    record.disabled = scanner.active || !!error || recorded
    record.textContent = recorded ? 'Recorded ✓' : 'Record point'
    hint = normalized
      ? 'PDD normalized at 2 cm. Try depths of 0, 1, 5, 10, 20 and 30 cm.'
      : 'Record the peak at 2 cm to normalize your readings to 100%.'
  }
  const review = $('[data-act="review"]')
  review.disabled = !points.length
  review.textContent = 'Review (' + points.length + ')'
  $('#recordHint').textContent = error || hint
  $('#recordHint').hidden = scanner.active
  syncAutoScan(error, points)
  $('#trace').innerHTML = points.length ? plot(points, depth) : ''
}

function reviewScan() {
  const points = electrometer ? exposureSeries(exposures) : series(readings)
  const description = electrometer
    ? 'Each row is a separate exposure. The plot combines repeats at the same depth. PDD uses charge per MU relative to 2 cm.'
    : 'PDD (%) = 100 × signal at depth / signal at 2 cm.'
  modal(
    electrometer ? 'Simulated electrometer log' : 'Synthetic depth scan',
    `<p>100 cm water SSD · 10 × 10 cm field · On axis<br>
      ${description}
      ${points[0]?.pdd == null ? 'Record the peak at 2 cm to calculate PDD.' : ''}</p>
    ${plot(points)}
    ${row(btn('export', 'Download CSV'), btn('clear', 'Clear readings'))}
    <table id="samples">
      <thead><tr><th>Depth (cm)</th>
        ${electrometer ? '<th>MU</th><th>nC</th><th>nC/MU</th>' : '<th>Signal (a.u.)</th>'}
        <th>PDD (%)</th><th></th></tr></thead>
      <tbody>${points.map(({ depth, reading, pdd, mu, charge }, i) => `
        <tr><td>${fmt(depth)}</td>
          ${electrometer
            ? `<td>${mu}</td><td>${charge.toFixed(3)}</td><td>${reading.toFixed(5)}</td>`
            : `<td>${fmt(reading)}</td>`}
          <td>${pdd == null ? '—' : fmt(pdd)}</td>
          <td><button data-act="drop-${electrometer ? i : depth}" aria-label="Delete reading ${i + 1} at ${depth} cm">${icon('remove')}</button></td></tr>`).join('')}
      </tbody>
    </table>`,
  )
}

function downloadScan() {
  if (electrometer) return downloadCsv('mpvl-synthetic-charge.csv', exposureCsv(exposureSeries(exposures)))
  downloadCsv('mpvl-synthetic-depth-scan.csv', scanCsv(series(readings)))
}
function downloadCsv(name, csv) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

function scanPanel() {
  return section(
    'water',
    'Chamber depth in water',
    `<div id="scan">
      <div class="line">Water SSD <output id="ssd"></output></div>
      <div class="line">Central axis offset <output id="axisOffset"></output></div>
      <p id="scanStatus"></p>
      <div id="depthControl">${slider('depth', 'Cavity depth', 0, waterDepth)}</div>
      ${btn('immerse', 'Move cavity to 5 cm depth', 'action')}
      ${meterPanel()}
      ${row(btn('tank', 'Inspect tank'), btn('scan', 'Reset scan'))}
    </div>`,
  )
}
function syncScan() {
  const setup = waterSetup(s)
  syncMeter(setup)
  const { vertical, ssd, offset, depth, submerged } = setup
  const distance = (d) => (d == null ? '—' : fmt(d) + ' cm')
  $('#ssd').textContent = distance(ssd)
  $('#axisOffset').textContent = distance(offset)
  $('#depthControl').hidden = !submerged || tilted(s)
  const fill = waterFill(s)
  const immerse = $('[data-act="immerse"]')
  immerse.hidden = submerged || depth == null || tilted(s)
  if (!immerse.hidden) immerse.textContent = 'Move cavity to ' + Math.min(5, fill) + ' cm depth'
  if (!fill) {
    $('#scanStatus').textContent = 'Tank empty. The chamber stays at its current height during filling.'
    return
  }
  if (tilted(s)) {
    $('#scanStatus').textContent = 'Water stays horizontal. Vertical depth = ' + distance(depth) +
      '. Level the tank to use the depth control.'
    return
  }
  let messages = []
  if (!vertical) messages.push('Set gantry to 0° for the fixed-SSD exercise. Depth is vertical.')
  else if (ssd == null) messages.push('The central axis misses the water surface.')
  if (depth == null) messages.push('Cavity outside the tank footprint. Adjust X or Y.')
  else if (!submerged)
    messages.push(
      depth < 0
        ? distance(-depth) + ' above water.'
        : distance(depth - fill) + ' below the water volume.',
    )
  else if (offset > 1e-7) messages.push('Cavity off axis. Check the chamber and couch offsets.')
  else if (vertical && ssd != null)
    messages.push('On axis. Source to cavity = water SSD + depth = ' + distance(ssd + depth) + '.')
  $('#scanStatus').textContent = messages.join(' ')
}
// Non-laser procedures borrow the viewport without overwriting the learner's setup.
let bench = null, savedVault = null
function refreshBench() {
  bench.result = runCheck(bench.id, bench.values)
  s = bench.result.s
}
function leaveBench() {
  if (!bench) return
  s = savedVault.state
  cam = savedVault.camera
  $('#view').value = savedVault.view
  bench = savedVault = null
}
function chooseProcedure(id, station) {
  unknownShift = null
  if (id === 'laser') leaveBench()
  else {
    if (!savedVault) savedVault = { state: s, camera: cam, view: $('#view').value }
    bench = station ?? { id, values: defaults(id) }
    refreshBench()
    fit(['angles', 'wl'].includes(id) ? 'Perspective' : 'Isocenter')
    if (id === 'output') {
      cam.target.y = -15
      cam.el = 12 * rad
    }
  }
  show()
  panel.scrollTop = 0
}
function practicePanel() {
  if (!bench?.seed) return `<details id="practice">
    <summary>Repeatable QA practice</summary>
    <p>Investigate one hidden fault at each of ${stations.length} stations. Share the set number to repeat the same sequence.</p>
    <label class="line">Set number <span class="numbers"><input id="setNumber" type="number" min="1" max="999999" step="1" required value="${1+Math.floor(Math.random()*999999)}"></span></label>
    ${btn('startSet','Start practice','action')}
  </details>`
  return `<div id="practice">Set ${bench.seed} · Station ${bench.index+1} / ${stations.length}
    ${row(btn('retrySet','Retry'),btn('endSet','End set'),
      !bench.hidden && bench.index+1 < stations.length ? btn('nextSet','Next →','on') : '')}
    ${bench.hidden ? 'Investigate the reading, then reveal the error.' :
      'Record the result before leaving this station.'}
  </div>`
}
function saveQA(entry) {
  const record = entry ?? (bench ? snapshot(bench) : laserRecord(s))
  if (!record) return
  qaLog.push(record)
  const button = $('[data-act="logQA"]')
  if (button) button.textContent = 'Log (' + qaLog.length + ')'
  return record
}

function qaPanel() {
  const examples = row(btn('qa-couch', 'Couch shift'), btn('qa-laser', 'Laser shift')) +
    btn('qa-unknown', 'Try an unknown shift', 'action')
  if (!s.objects.bb)
    return section('QA', 'Room laser check',
      '<p>Compare the room lasers with the center of a ball-bearing (BB) phantom at mechanical isocenter.</p>' +
      '<p>Replace the couch setup with the BB phantom. Start centered or choose a 5 mm mismatch to investigate.</p>' +
      btn('qa-baseline', 'Set up laser check', 'action') + examples) +
      laserControls()
  return section('QA', 'Room laser check',
    `<div id="qaReadout">
      <div class="line">Laser to BB distance <output id="qaDistance"></output></div>
      <div id="qaViews"></div>
      <div class="qaLegend"><span>＋ Lasers</span><span>○ BB center</span><span>● Iso</span></div>
      <table id="qaVectors">
        <thead><tr><th>Room (mm)</th><th>X</th><th>Y</th><th>Z</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>
    <p id="qaHint"></p>
    ${unknownShift ? '' : btn('saveQA', 'Record laser check', 'action')}
    ${row(btn('bbIso', 'BB to iso'), btn('inspectBB', 'Inspect BB'))}
    ${unknownShift
      ? row(btn('guess-couch', 'Couch moved'), btn('guess-laser', 'Lasers moved'))
      : '<p class="qaNote">Each example replaces the couch setup and resets the lasers.</p>' + examples}`) +
    (unknownShift ? '' : laserControls())
}
function laserControls() {
  return section('laser', 'Laser offsets from iso',
    sw('laser', 'Room lasers') +
    '<p>Shift the simulated laser planes in room coordinates. Offsets stay active across tabs.</p>' +
    slider('laser.x', 'Lateral · X', -5, 5, 'mm') +
    slider('laser.y', 'Longitudinal · Y', -5, 5, 'mm') +
    slider('laser.z', 'Vertical · Z', -5, 5, 'mm') +
    btn('zeroLasers', 'Zero laser offsets', 'action'))
}
function syncQA() {
  const check = laserCheck(s)
  if (!unknownShift) $('[data-act="saveQA"]').disabled = !s.laser
  const { ball, laser, residual, distance } = check
  $('#qaViews').innerHTML = laserPlot(check, s.laser)
  $('#qaDistance').textContent = s.laser ? fmt(distance) + ' mm' : '—'
  const vectorRow = (label, vector) => {
    const cells = vector.map(v => {
      const value = Math.round(v * 10) / 10
      return '<td>' + (value > 0 ? '+' : '') + fmt(value) + '</td>'
    })
    return '<tr><th>' + label + '</th>' + cells.join('') + '</tr>'
  }
  if (unknownShift) {
    $('#qaVectors tbody').innerHTML = vectorRow('Laser − BB', residual)
    $('#qaHint').textContent = 'What shifted at the start? Choose BB to iso to test whether recentering removes the mismatch.'
    return
  }
  $('#qaVectors tbody').innerHTML = vectorRow('BB − iso', ball) +
    (s.laser ? vectorRow('Laser − iso', laser) + vectorRow('Laser − BB', residual) : '')
  const displaced = Math.hypot(...ball) > 1e-8
  let hint = 'All three centers coincide. Compare the two 5 mm examples below.'
  if (!s.laser) hint = 'Turn on Room lasers below to compare the centers.'
  else if (displaced && distance < 1e-8)
    hint = 'The lasers meet the ball away from isocenter. Choose BB to iso to expose the offset.'
  else if (displaced)
    hint = 'The ball is off isocenter. Choose BB to iso and check whether the mismatch remains.'
  else if (distance > 1e-8)
    hint = 'The ball is at isocenter. The remaining difference comes from the lasers. Try zeroing their offsets below.'
  $('#qaHint').textContent = hint
}

const tabs = ['Machine', 'Field', 'Couch', 'Equipment', 'QA']
function show() {
  audio.forget()
  placement.reset()
  scanner.reset()
  $('nav').innerHTML = tabs
    .map((t) => btn(t, icon(t) + t, tab === t ? 'on' : ''))
    .join('')
  if (tab === 'QA') {
    panel.innerHTML = qaMenu(bench?.id ?? 'laser', qaLog.length) + practicePanel() +
      (bench ? benchPanel(bench, slider, btn, row) : qaPanel())
    $('#procedure').onchange = e => chooseProcedure(e.target.value)
  }
  if (tab === 'Machine')
    panel.innerHTML =
      section(
        'rotation',
        'Rotation',
        slider('g', 'Gantry', 0, 360, '°', true) + slider('c', 'Collimator', 0, 360, '°', true),
      ) +
      section('imaging', 'Imaging', sw('mv', 'MV EPID') + sw('kv', 'kV source & detector')) +
      section(
        'eye',
        'Visualization',
        sw('laser', 'Room lasers') +
          sw('light', 'Light field') +
          sw('beam', 'Beam path') +
          sw('markers', 'Source & isocenter'),
      )
  if (tab === 'Field')
    panel.innerHTML =
      section(
        'slider',
        'Jaw positions',
        sw('cut', 'Head cutaway') +
          row(...[5, 10, 20, 40].map((n) => btn('jaw' + n, n + ' × ' + n))) +
          ['x1', 'x2', 'y1', 'y2'].map((k) => slider(k, k.toUpperCase(), -20, 20)).join('') +
          '<p>Signed edges at isocenter in cm.</p>',
      ) +
      section(
        'mlc',
        'Multileaf collimator',
        btn('edit', icon('expand') + 'Open leaf editor', 'action') + leafControls(),
      )
  if (tab === 'Couch')
    panel.innerHTML =
      section(
        'move',
        'Couch position',
        slider('x', 'Lateral · X', -30, 30) +
          slider('y', 'Longitudinal · Y', -100, 100) +
          slider('z', 'Vertical · Z', ...verticalTravel) +
          slider('rot', 'Rotation', -90, 90, '°') +
          row(btn('home', 'Home couch'), btn('surface', 'Top to iso')) +
          row(btn('saveODI', 'Record ODI'), btn('odiBook', 'Notes <span class="noteCount"></span>')) +
          '<p>Z is the tabletop height relative to isocenter. Positive Y moves toward the gantry at 0°.</p>',
      ) +
      section(
        'locate',
        'Alignment',
        '<p>' +
          (s.active
            ? items[s.active][0] + ' · X / Y / Z<br><span id="offset"></span>'
            : 'Place equipment to track a reference point.') +
          '</p>' +
          (s.active ? btn('align', 'Align with isocenter', 'action') : '') +
          btn('iso', 'Inspect isocenter', 'action'),
      )
  if (tab === 'Equipment') {
    let key = s.active,
      o = s.objects[key]
    const assembly = tankExercise(s)
    const placed = s.objects.water && s.objects.chamber
    panel.innerHTML =
      (key ? placement.panel() : '') +
      (assembly ? tankPanel() + detectorPanel(s, slider, btn, row)
        : detectorLog.length ? btn('reviewPairs', 'Reference pairs (' + detectorLog.length + ')', 'action') : '') +
      (placed ? scanPanel() + surveyPanel(btn,row)
        : surveyLog.length ? btn('surveyReview','Field survey ('+surveyLog.length+')','action') : '') +
      section(
        'Equipment',
        'Equipment tray',
        Object.entries(items)
          .map(([k, [label]]) =>
            btn(
              'add-' + k,
              icon(k) +
                label +
                '<span>' +
                (s.carried[k] ? 'Carried · place' : k === key
                  ? 'Selected'
                  : s.objects[k]
                    ? 'On couch'
                    : ['slabs', 'bb', 'water'].includes(k) &&
                        ['slabs', 'bb', 'water'].some((m) => s.objects[m])
                      ? 'Replace'
                      : '+ Add') +
                '</span>',
              'equip ' + (key === k ? 'on' : ''),
            ),
          )
          .join(''),
      ) +
      (assembly ? '' : placed ? btn('buildTank', 'Build water setup', 'action') : scanPreset()) +
      (o
        ? section(
            'move',
            items[key][0],
            '<p>Room X / Y / Z at ' +
              {
                water: '<span id="tankReference"></span>',
                slabs: 'top center',
                bb: 'ball center',
                chamber: 'cavity center',
                ruler: 'top center',
              }[key] +
              '<br><span id="offset"></span></p>' +
              row(
                btn('align', 'Align to iso'),
                btn('center', 'Center'),
                btn('remove', icon('remove') + 'Remove'),
              ) +
              (key==='slabs' ? slider('slabs','Solid water · 2 cm each',1,slabLimit(s),'slabs',false,1) : '') +
              slider('o.x', 'Lateral offset', -25, 25) +
              slider('o.y', 'Longitudinal offset', -100, 50) +
              slider('o.h', 'Base above couch', 0, 60 - refHeight(s,key)) +
              slider('o.r', 'Rotation', -180, 180, '°') +
              btn('iso', 'Inspect isocenter', 'action'),
          )
        : '')
  }
  const auto = $('#autoScan')
  if (auto) auto.ontoggle = () => {
    if (!auto.open && auto.isConnected) scanner.pause()
  }
  decorate()
  sync()
}
function modal(title, html) {
  department.interrupt()
  scanner.pause()
  walk.suspend()
  $('#content').innerHTML =
    '<h2>' +
    title +
    '<div class="push"></div><button id="dismiss" aria-label="Close">' +
    icon('close') +
    '</button></h2>' +
    html
  $('#dismiss').onclick = () => dialog.close()
  decorate()
  dialog.showModal()
  dialog.scrollTop = 0
  invalidate()
}
dialog.onclose = () => {
  // The browser can deliver an earlier close after another panel has opened.
  if (dialog.open) return
  $('#content').innerHTML = ''
  walk.resume()
  sync()
}
function editor() {
  modal(
    'Beam’s eye view',
    '<canvas width="1024" height="1024" id="editor"></canvas><p>Collimator coordinates at isocenter (cm). Click a row to select it. Drag from the left or right half to move that bank’s tip. Gold outlines the jaws.</p>' +
      leafControls(),
  )
  let el = $('#editor'),
    start = null
  function move(e) {
    let r = el.getBoundingClientRect(),
      size = Math.min(r.height, r.width),
      x = ((e.clientX - r.left - r.width / 2) * 46) / size,
      y = ((r.top + r.height / 2 - e.clientY) * 46) / size
    if (e.type === 'pointerdown') {
      let i = pairs.findIndex(([a, b]) => y >= a && y < b)
      if (i < 0) return
      s.pair = i
      start = { x, key: x < 0 ? 'A' : 'B' }
      el.setPointerCapture(e.pointerId)
    } else if (start && Math.abs(start.x - x) > 0.06) change(start.key, clamp(x, -20, 20))
    else return
    sync(true)
  }
  el.onpointerdown = el.onpointermove = move
  el.onlostpointercapture = () => (start = null)
  sync()
}
function act(a) {
  if (a === 'saveODI') {
    if (bench || scanner.active) return
    const reading = odiReading(s)
    if (reading) {
      odiNotes.push(reading)
      audio.odi(s)
    }
  }
  if (a === 'odiBook') return modal('Optical distance notes', notebook(odiNotes,row,btn))
  if (a === 'exportODI') return downloadCsv('mpvl-optical-distance.csv',odiCsv(odiNotes))
  if (a === 'clearODI') return modal('Clear optical distance notes?',
    '<p>Keep the current couch position and all other records.</p>' + btn('confirmODI','Clear notes','action'))
  if (a === 'confirmODI') {
    odiNotes.length = 0
    dialog.close()
  }
  if (a === 'endSet') return chooseProcedure('laser')
  if (['startSet','retrySet','nextSet'].includes(a)) {
    const input = $('#setNumber')
    if (input && !input.reportValidity()) return
    const seed = input ? input.valueAsNumber : bench.seed
    const index = input ? 0 : bench.index + Number(a === 'nextSet')
    return chooseProcedure(stations[index], practiceStation(seed,index))
  }
  if (a === 'saveQA') return saveQA()
  if (a === 'logQA') return modal('Synthetic QA log', logPanel(qaLog, btn, row))
  if (a === 'csvQA') return downloadCsv('mpvl-synthetic-qa.csv', logCsv(qaLog))
  if (a === 'clearQA') return modal('Clear all QA records?', btn('confirmClearQA', 'Clear records', 'action'))
  if (a === 'confirmClearQA') {
    qaLog.length = 0
    dialog.close()
    show()
    return
  }
  if (a === 'resetQA') return chooseProcedure(bench.id)
  if (a === 'hiddenQA' || a === 'revealQA') {
    bench.hidden = a === 'hiddenQA'
    if (bench.hidden) hiddenFault(bench.id, bench.values)
    refreshBench()
    show()
    panel.scrollTop = 0
    return
  }
  if (a === 'faultQA') {
    applyFault(bench.id, bench.values, true)
    refreshBench()
  }
  if (tabs.includes(a)) {
    if (a !== 'QA') {
      leaveBench()
      unknownShift = null
    }
    tab = a
    show()
    panel.scrollTop = 0
    return
  }
  if (a.startsWith('qa-')) {
    unknownShift = a === 'qa-unknown' ? (Math.random() < 0.5 ? 'couch' : 'laser') : null
    setupLaserQA(s, unknownShift ?? a.slice(3))
    show()
    panel.scrollTop = 0
  }
  if (a.startsWith('guess-') && unknownShift) {
    const correct = a.slice(6) === unknownShift
    const explanation = unknownShift === 'couch'
      ? 'The couch moved the ball −3 mm in X and +4 mm in Y. Returning the ball to isocenter removes the full 5 mm mismatch.'
      : 'The lasers moved +3 mm in X and −4 mm in Y. The ball started at isocenter, so recentering leaves the 5 mm mismatch unchanged.'
    unknownShift = null
    show()
    modal(correct ? 'Correct diagnosis' : 'Review the shift', '<p>' + explanation + '</p>')
    return
  }
  if (a === 'bbIso') align(s, 'bb')
  if (a === 'zeroLasers') s.laserMm = { x: 0, y: 0, z: 0 }
  if (a === 'inspectBB' || a.startsWith('qa-')) {
    fit('Custom')
    cam.target = reference(s, 'bb')
    cam.az = 33 * rad
    cam.el = 21 * rad
    cam.dist = 34 * Math.max(1, scene.clientHeight / scene.clientWidth)
  }
  if (a.startsWith('jaw')) {
    let h = +a.slice(3) / 2
    s.x1 = s.y1 = -h
    s.x2 = s.y2 = h
  }
  if (a === 'edit') {
    editor()
    return
  }
  if (a === 'runScan') {
    if (scanner.status === 'running') scanner.pause()
    else if (scanner.status === 'paused') scanner.resume()
    else {
      scanner.start(currentPlan().depths)
      $('#autoScan').scrollIntoView({ block: 'center' })
    }
    return
  }
  if (a === 'stopScan') return scanner.stop()
  if (['chargeMode', 'signalMode', 'align', 'center', 'immerse', 'clearConfirmed'].includes(a) ||
      a.startsWith('drop-')) scanner.reset()
  if (a === 'chargeMode' || a === 'signalMode') electrometer = a === 'chargeMode'
  if (a === 'zeroMeter') held = null
  if (a === 'expose' || a === 'record') {
    scanner.reset()
    recordDepth()
  }
  if (a === 'surveySave' && !scanner.active) recordSurvey()
  if (a === 'surveyReview') {
    modal('Profiles &amp; output factors',surveyReview(surveyLog,btn,row))
    const save = $('#logProfile')
    if (save) save.onclick = ()=>{
      shift.save('profile',profileRecord(surveyLog))
      save.textContent = 'Saved to shift'
    }
    return
  }
  if (a === 'surveyExport') return downloadCsv('mpvl-synthetic-survey.csv',surveyCsv(surveyLog))
  if (a === 'surveyClear') return modal('Clear the field survey?',btn('clearSurveyConfirmed','Clear survey','action'))
  if (a === 'clearSurveyConfirmed') {
    surveyLog.length = 0
    dialog.close()
    if (!$('#surveyPanel')) show()
  }
  if (a === 'reviewPairs') return modal('Reference detector pairs', reviewPairs(detectorLog, btn, row))
  if (a === 'exportPairs') return downloadCsv('mpvl-synthetic-reference.csv', comparisonCsv(detectorLog))
  if (a === 'clearPairs') return modal('Clear reference pairs?',
    '<p>The signal and exposure logs will stay unchanged.</p>' + btn('confirmPairs', 'Clear pairs', 'action'))
  if (a === 'confirmPairs') {
    detectorLog.length = 0
    dialog.close()
    if (!tankExercise(s)) show()
  }
  if (a === 'review') return reviewScan()
  if (a === 'export') return downloadScan()
  if (a.startsWith('drop-')) {
    const key = Number(a.slice(5))
    if (electrometer) {
      if (exposures[key] === held) held = null
      exposures.splice(key, 1)
    } else readings.delete(key)
    if (electrometer ? exposures.length : readings.size) return reviewScan()
    dialog.close()
  }
  if (a === 'clear') {
    modal(electrometer ? 'Clear electrometer log?' : 'Clear signal readings?',
      '<p>The other measurement mode and tank setup will stay unchanged.</p>' +
      btn('clearConfirmed', 'Clear readings', 'action'))
    return
  }
  if (a === 'clearConfirmed') {
    if (electrometer) {
      exposures.length = 0
      held = null
    } else readings.clear()
    dialog.close()
  }
  if (['attachRef', 'plugRef', 'homeRef', 'savePair'].includes(a)) {
    if (scanner.active) return
    const water = s.objects.water
    if (a === 'attachRef') attachDetector(s,!water.detector)
    if (a === 'plugRef') water.detector.connected = !water.detector.connected
    if (a === 'homeRef') Object.assign(water.detector, detectorHome)
    if (a === 'savePair') recordPair()
  }
  if (['drain', 'fillTank', 'mount', 'plug', 'alignTank', 'tiltTank', 'levelTank'].includes(a)) {
    if (scanner.active) return
    scanner.reset()
    if (a === 'drain' || a === 'fillTank') change('fill', a === 'drain' ? 0 : waterDepth)
    if (a === 'tiltTank' || a === 'levelTank') {
      const fault = a === 'tiltTank'
      Object.assign(s.objects.water, { riseX: fault ? 2.4 : 0, riseY: fault ? -1.8 : 0 })
    }
    if (a === 'alignTank') align(s, 'water')
    if (a === 'plug') connectCable(s,!s.objects.chamber.connected)
    if (a === 'mount') {
      if (s.objects.chamber?.mounted) delete s.objects.chamber
      else mountChamber(s)
      s.active = 'water'
      show()
    }
  }
  if (a === 'scan' || a === 'buildTank') {
    if (a === 'scan') setupWaterScan(s)
    else setupTank(s)
    show()
    panel.scrollTop = 0
  }
  if (a === 'inspectRef' || a === 'inspectLevel' || a === 'tank') walk.exit()
  if (a === 'inspectRef') {
    fit('Custom')
    cam.target = detectorPosition(s)
    cam.az = (s.rot + s.objects.water.r - 20) * rad
    cam.el = 29 * rad
    cam.dist = 72 * Math.max(1, scene.clientHeight / scene.clientWidth)
  }
  if (a === 'inspectLevel') {
    fit('Custom')
    cam.target = new Vector3(...vialCenter).applyMatrix4(equipment(s, 'water'))
    cam.az = (s.rot + s.objects.water.r) * rad
    cam.el = 85 * rad
    cam.dist = 24 * Math.max(1, scene.clientHeight / scene.clientWidth)
  }
  if (a === 'scan' || a === 'buildTank' || a === 'tank') {
    fit('Custom')
    cam.target = reference(s, 'water')
    cam.target.y += waterDepth / 2 - waterFill(s)
    cam.az = -18 * rad
    cam.el = 12 * rad
    cam.dist = (tankExercise(s) ? 138 : 118) * Math.max(1, scene.clientHeight / scene.clientWidth)
  }
  if (a === 'immerse') setWaterDepth(s, 5)
  if (a === 'iso') fit('Isocenter')
  if (a === 'home') Object.assign(s, { x: 0, y: 0, z: -10, rot: 0 })
  if (a === 'surface') s.z = 0
  if (a === 'align') {
    align(s, s.active)
  }
  if (a === 'center') {
    placement.reset()
    Object.assign(s.objects[s.active], { x:0, y:0, r:0 })
    updateMount(s)
  }
  if (a === 'remove') {
    removeFromCouch(s,s.active)
    show()
  }
  if (a.startsWith('add-')) {
    placeFromTray(s,a.slice(4))
    show()
  }
  if (['round', 'open', 'close'].includes(a)) {
    s.leaves = pairs.map(([lo, hi]) => {
      let half =
        a === 'open'
          ? 20
          : a === 'close'
            ? 0
            : Math.round(10 * Math.sqrt(Math.max(0, 25 - ((lo + hi) / 2) ** 2))) / 10
      return [-half, half]
    })
  }
  if (a === 'confirm') {
    dialog.close()
    readings.clear()
    exposures.length = 0
    surveyLog.length = 0
    detectorLog.length = 0
    held = null
    mu = 100
    scanSettings = { ...defaultScan }
    electrometer = false
    qaLog.length = 0
    odiNotes.length = 0
    department.reset()
    leaveBench()
    unknownShift = null
    $('#door').checked = render.stats.door = false
    $('#lighting').value = render.stats.lighting = 1
    walk.reset()
    s = initial()
    tab = 'Machine'
    show()
    fit()
    panel.scrollTop = 0
  }
  sync()
}
document.addEventListener('click', (e) => {
  let b = e.target.closest('button')
  if (!b) return
  if (b.dataset.place) {
    placement.act(b.dataset.place)
    if (b.dataset.place !== 'toggle') audio.placement(s)
    return
  }
  if (b.dataset.act) act(b.dataset.act)
  if (b.dataset.key) {
    s[b.dataset.key] = !s[b.dataset.key]
    if (b.dataset.key === 'cut') fit(s.cut ? 'Head' : 'Perspective')
    sync()
  }
})
document.addEventListener('input', (e) => {
  let el = e.target
  if (el.dataset.scan) {
    scanner.reset()
    scanSettings[el.dataset.scan] = Number.isFinite(el.valueAsNumber) ? el.valueAsNumber : null
    syncMeter(waterSetup(s))
    return
  }
  if (el.type !== 'range' || !el.dataset.key) return
  change(el.dataset.key, +el.value)
  sync(true)
})
document.addEventListener('change', (e) => {
  let el = e.target
  if (el.dataset.survey && el.closest('#surveyPanel'))
    return editSurvey(el.dataset.survey,el.value === '' ? NaN : +el.value)
  if (el.dataset.setting) {
    const name = el.dataset.setting
    bench.values[name] = checks[bench.id].inputs[name].options[el.selectedIndex]
    refreshBench()
    sync()
    return
  }
  if (el.type !== 'number' || !el.dataset.key) return
  if (el.value !== '') change(el.dataset.key, clamp(+el.value, +el.min, +el.max))
  el.value = get(el.dataset.key)
  sync()
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.type === 'number') e.target.blur()
  if (!department.active && e.key === 'Escape' && !dialog.open) document.body.classList.remove('wide')
})
$('#laserWarning').onclick = () => act('QA')
$('#help').onclick = () =>
  modal(
    'Lab guide',
    `
<h3>Educational and clinical disclaimer</h3>
<p>MPVL is an independent educational and research project. It is not affiliated with, endorsed by, or sponsored by any medical equipment manufacturer or commercial simulation provider.</p>
<p>All equipment representations are illustrative.</p>
<p>The software is not intended for clinical treatment, patient-specific decision-making, clinical commissioning, clinical quality assurance, or any other activity requiring a validated medical device.</p>
<p>Simulation results may contain approximations and must not be relied upon for patient care.</p>
<p>Explore a generic C-arm LINAC. Drag to orbit, right-drag or Shift-drag to pan, and scroll to zoom. Use the camera menu for a close view. Type a value and press Enter for precise motion.</p>
<p><a href="LINAC-Vault.html" download="LINAC-Vault.html" class="offline">Download offline lab</a></p>
<h3>Try the couch pendant</h3>
<p>Laboratory opens with the camera menu and full controls. Choose Department for a first-person view of the same experiment. Walk up to the couch pendant or select Go to pendant. Click Use pendant or press E. Record the initial optical distance (ODI), then lower the couch 5 cm with the buttons or enter −15 cm for Couch Z. Record again. How does ODI compare with the source-to-axis distance (SAD)?</p>
<p>Click the close button or press E again to put the pendant down. If the mouse was locked, it locks again when you leave. After Escape, a movement key may be needed to resume mouse look. Open Notes here or under Laboratory → Couch to compare readings and download a CSV. Switching modes keeps your setup and notes. A running scan pauses until you resume it in Laboratory. Temporary QA stations are view-only in Department.</p>
<h3>USB controller and sound</h3>
<p>In Studio open Controller, enable it and press a button. The left stick moves and the right stick looks. Use × to interact, ○ to back out, □ to crouch and △ for Map. D-pad up and down highlights controls. Left and right adjust values. L1 opens Shift log, R1 approaches the next stop and Options opens Studio. Sound starts enabled. Click or press a key to activate browser audio. The Movement &amp; doors slider adjusts shoes, carts, switches and doors.</p>
<h3>Explore the department</h3>
<p>Choose BB phantom round trip in the activity list. Follow the maze to the door. Click its prompt or press E to open it, then follow the signs to Storage. Map and Go to offer assisted travel. If stopped at the closed vault door, open it and choose your destination again.</p>
<p>Take the BB from its shelf and place it using the couch pendant. Compare the ball center with the room lasers at the control console and record the difference in the QA log. The beam stays off. Collect the phantom at the pendant and return it to storage.</p>
<p>When carrying equipment, look down or open Cart to check the load. With solid water on the couch, use the pendant to add a 2 cm slab at fixed couch height. At the default setup the ODI drops from 100 to 98 cm.</p>
<p>For Winston–Lutz · Four views, take the BB and choose Prepare Winston–Lutz at the pendant. In Control, close the door, inspect both feeds and confirm room clearance. At each cardinal angle enable and start a separate simulated exposure. Compare the U and V offsets in mm. Review opens the shared QA log.</p>
<p>For star shot, picket fence or field coincidence, prepare solid water at the pendant. Mark the light field for coincidence. In Control, select each aperture and request a separate exposure. Inspect the composite and save it to your shift. Compare a baseline with a repeatable hidden fault.</p>
<p>For Output factors, prepare the water setup. At Control, use the suggested square sizes with the chamber centered. Review the ratios to the 10 cm square and save them to the shift.</p>
<h3>Daily investigation</h3>
<p>Open Shift log or the lounge rounds board. Start the daily request, then choose Prepare pattern at the pendant. Collect and save the whole baseline at Control. Repeat from the pendant with the suggested fault, then enter a comparison in Shift log or talk to the requesting colleague. Browse other dates without losing these observations during the session.</p>
<h3>Follow a physics shift</h3>
<p>Studio → Start shift in Physics opens the office from either mode with staff visits enabled. If stopped at the vault door, open it and repeat the shortcut. In rooms 04–07, use Room controls to try the lights, storage and door. Staff will wait at a closed door. Shift log shows who is visiting. Guests return on their own.</p>
<p>At the lounge board, press E and choose Start shift. Review the six tasks, then walk to the next room or select Visit. Department → Shift log shows the same observations. Its clock points to the first unsaved round. Click Talk to or face a colleague and use the indicated interaction key. Staff move around their own work areas as you explore. Give them room to pass.</p>
<p>Hand off the laser comparison, save a section in Simulation and save the field comparison in Planning. Finish the water review, investigate a meter offset and save a profile from Field survey → Review. Download the shift notes before reset or reload.</p>
<h3>Visit the staff wing</h3>
<p>Walk past Storage and turn right into the atrium or select a room on the Map. At 04 · Physics office, choose Start investigation on the Work board. Record the laser mismatch, use BB to iso at the pendant and repeat the measurement. Return the BB and compare the signed offsets before handing off.</p>
<p>At 05 · Simulation, move the slice to Y = −8 mm to see the full 24 mm sphere in a geometric section. At 06 · Planning, narrow one jaw of field B and compare the overlap. Use in vault copies the selected light field. Restore water field returns the vault to an open 10 × 10 cm field at 0°.</p>
<p>At 07 · Dosimetry, start a manual water assignment. Record charge at 2 and 5 cm and a reference pair at 5 cm, then return to compare the response per MU. Studio → Phantom workstations also opens the simulation, planning and dosimetry activities.</p>
<h3>Assemble water kit</h3>
<p>Open the storage rack and take the water tank, chamber and cable. Leave with Esc. At the couch, place and fill the tank, mount the chamber, connect the cable and align the surface. Try Tilt and zero both screw rises. Use Undo and Redo while at the rack or bench. For the assignment, attach and plug in the reference detector. Adjust Simulated conditions and use Read on the thermometer and barometer. The synthetic response stays fixed. Leave the vault to take a sample in Control. Disconnect the cable and collect the chamber before packing up the drained tank.</p>
<h3>Compare water readings</h3>
<p>Readout → Reference pair needs the optional rim detector and cable. Vary Output change and compare the two channels. Field survey uses 5 cm depth and 100 cm SSD. Record X = 0 at 10 × 10 cm first. Change the square size and sample both sides of the field. Review plots each width separately. Restore X = 0 and 10 × 10 cm for a depth scan.</p>
<p>Try Set 10 × 10 · Next X to position the couch. Enable and start each sample separately. At X = 0 and ±4.9, ±5.2 and ±5.6 cm, Review gives a 10.50 cm width and a 0.60 cm penumbra on each side.</p>
<h3>Make a simulated exposure</h3>
<p>Choose Water exposure. Use the pendant to set up the water scan or keep an existing tank and chamber. Leave the vault and operate the console in Control. With the default field, select Electrometer, 5 cm depth and 100 MU.</p>
<p>Close the door, inspect both camera views and select Confirm room clear. Choose Enable beam, then Start simulated beam. Review the completed 17.600 nC reading here or in Laboratory. Enable each new point separately.</p>
<h3>Try the simulated interlocks</h3>
<p>With the door open, call staff inside. Find the staff member on camera A. Try closing the door. To continue, reopen the door and request exit. The intercom shows both sides of each exchange. Sound adds optional cues.</p>
<p>Try Test camera loss or Emergency stop during a sample. Restore camera B or release each stop where it was pressed. After releasing all stops, reset at the console. F8 presses the local stop at the console, pendant or couch bench. Check the room again before enabling.</p>
<p>Opening the door, pressing Stop beam, leaving the console or losing focus interrupts the reading. Nothing restarts automatically. These controls are fictional. MPVL does not model shielding or establish safe clinical procedures.</p>
<h3>Walk through the vault</h3>
<p>Choose Walk and use WASD or the step buttons. Drag or use the arrows to look. C toggles crouching. Mouse lock is optional. Press Escape to unlock. Exit walk returns to your orbit view. Walking speed is 2.7 m/s. Studio adjusts eye height, keyboard layout, field of view, illumination, display budget, sound and diagnostics. Movement → Custom accepts six unique letters or digits. The station markers show the current interaction key. Navigation limits are approximate.</p>
<p>In Equipment choose Position in vault. Drag the handle or focus it and press the arrows. Shift steps by 1 cm. Center, rotate and undo changes within the positioning session. Use the numeric controls for height. The vault door and procedural sounds are illustrative.</p>
<h3>Try a surface setup</h3>
<p>Reset the lab. The 10 cm stack starts with its top at isocenter. Lower the couch from −10 to −15 cm. ODI should change from 100 to 105 cm. The 10 cm jaw opening projects to 10.5 cm there. Turn off room lasers to inspect the light field.</p>
<h3>Move a chamber at fixed water SSD</h3>
<p>In Equipment choose Set up water scan. The preset replaces the couch setup, sets gantry to 0° and centers the water surface at isocenter. Reset scan repeats this setup. Change cavity depth from 5 to 15 cm. The gold marker moves down 10 cm while water SSD stays at 100 cm. Depth is measured vertically from the water surface to the nominal cavity center.</p>
<p>Try a 2 cm lateral chamber offset. The central axis offset should become 2 cm. Center the chamber, then lower couch Z to −36 cm. Water SSD increases to 105 cm while depth stays fixed. ODI can differ if another object is above the water. </p>
<h3>Build a synthetic depth curve</h3>
<p>Use 100 cm water SSD, the 10 × 10 cm jaw preset and fully retracted leaves. Remove the ruler. Record a point at 5 cm, then at 2 cm. The plot switches from arbitrary signal units to percentage depth dose (PDD) when you record the 2 cm peak. The gold line tracks current depth. Only recorded points form the curve.</p>
<p>Try 0, 1, 10, 20 and 30 cm. Choose Review to inspect or delete points, clear the series or download CSV. Reset scan restores positioning and keeps the readings. Reset lab clears them. These invented values teach normalization and represent no particular beam or detector.</p>
<h3>Compare charge at different monitor units</h3>
<p>In the water scan select Electrometer. At 5 cm, choose Expose &amp; log for 100 MU, then 50 MU. The simulated charge halves from 17.600 to 8.800 nanocoulombs (nC). The response stays at 0.176 nC/MU. The display holds the last exposure as you move. Zero display keeps the log. Each new exposure starts at zero.</p>
<p>Expose at 2 cm to normalize the plot. Review both 5 cm readings at 88% PDD. Signal and Electrometer have separate logs and CSV exports. The ideal chamber response of 0.200 nC/MU at the peak is invented for this exercise. No clinical calibration is implied.</p>
<h3>Check a meter on the bench</h3>
<p>After logging a charge, open Studio → Phantom workstations → Instrument bench or visit Dosimetry. Choose a chamber and load the reading. Measure the input with the signal off, then replay the same signal at each bias. Which reading changes sign? Compare raw and air-corrected charges after changing pressure in a second run. Save the readings before replacing the run.</p>
<h3>Run an automated depth scan</h3>
<p>In either measurement mode, open Auto scan. Try 0 to 30 cm in 1 cm steps and choose Start scan. Watch the chamber and the plot. Each step uses the same setup checks as a manual reading. Electrometer uses the selected MU at every depth. For a reverse scan, enter a larger start than end. The final step shortens if needed to reach the end.</p>
<p>Pause and Resume continue from the next depth. Stop keeps acquired readings. Changing tabs or the setup ends the run. Signal keeps one value per depth and Electrometer logs every exposure. Review and export include earlier readings too. Clear the current log first for an isolated run.</p>
<h3>Run a QA exercise</h3>
<p>Choose Repeatable QA practice and enter a set number to investigate ten hidden faults. Record observations, reveal the fault and retry or advance. Share a set number with another learner using the same version to reproduce the faults.</p>
<p>Open QA and choose a procedure at the top. The laser check uses your vault. Other tests load a temporary setup and restore your vault when you leave. Use the controls inside QA to change the apparatus.</p>
<p>Record a baseline, choose Add fault and record again. Or try a hidden error and vary the controls before selecting Reveal. The log keeps earlier readings when you reset a test. Export CSV before reloading or resetting the lab.</p>
<p>For star shots and pickets, the vault shows one exposure and the diagram combines all exposures. Winston–Lutz uses four cardinal projections plus the selected gantry angle. These are geometric teaching diagrams. Signals are synthetic. No clinical tolerances are applied.</p>
<h3>Investigate a laser mismatch</h3>
<p>Open QA and choose Couch shift. Compare the green laser cross with the white ball-bearing (BB) ring in the two projections. The gold dot marks mechanical isocenter. Choose BB to iso, then repeat with Laser shift. Both cases start 5 mm apart. Which mismatch survives recentering? Choose Try an unknown shift to identify a random case. Leaving QA ends the question and keeps the physical setup.</p>
<p>Laser − BB gives the signed displacement from the ball center to the laser intersection in room millimeters. The distance combines all three axes. The dark disk marks the internal ball. The green traces fall on the phantom faces, so use the two projections to compare centers. The examples are synthetic and carry no clinical tolerance. Zero laser offsets before returning to other exercises.</p>
<h3>Shape the opening</h3>
<p>Choose Field and try Head cutaway to see the jaw and leaf banks. Set 10 × 10 cm. Use Circle for a 10 cm diameter MLC aperture, then select a leaf pair and adjust either bank. The inset follows collimator rotation. Click the inset for a larger editor with fixed leaf axes.</p>
<h3>Coordinate conventions</h3>
<p>Viewed from the foot at zero, +X points right, +Y toward the gantry and +Z up. Gantry 90° places the source on +X. Collimator angles increase clockwise looking from the source. Positive couch rotation is counterclockwise viewed from above. Offsets use the rotated tabletop axes.</p>
<h3>Build a water setup</h3>
<p>In Equipment, choose Build water setup. Fill to 30 cm, mount the chamber and connect its cable. Check the 105 cm water SSD before aligning the surface to isocenter. Move the cavity with the depth control. Try draining 2 cm and observe the change in depth without moving the chamber. Restore a full tank before recording.</p>
<p>With the chamber mounted, open Leveling and choose Add tilt. The bubble points uphill. The water stays horizontal while the rail and chamber tilt. Compare the axis offset before and after centering the bubble with both screw pairs. Auto level sets both differences to zero.</p>
<h3>Compare the two detectors</h3>
<p>After building and aligning the tank, open Reference detector and choose Mount detector, then Connect cable. The violet dot in the beam’s-eye view marks the fixed point above the water. Try moving it outside the jaws. Choose Reset position, change output by +5% and save a pair. Compare the moving and fixed readings as you change depth. Output variation affects only the paired exercise. Open Pairs for its separate CSV.</p>
<h3>Equipment and readouts</h3>
<p>Selecting a new phantom replaces the previous phantom and sets the couch height for its reference. Add a chamber or ruler afterward. Offsets and base height are independent. A gold dot marks the chamber cavity when hidden. Align to iso moves the couch to put the selected reference at room zero.</p>
<p>SAD stays fixed. ODI reports the first central-axis intersection with the idealized couch or equipment, including the entry side at oblique angles. A dash means no intersection. The yellow field dimensions are jaw widths at isocenter.</p>
<h3>Model limits</h3>
<p>Training only. No dose calculation, image acquisition, mechanical interlocks or collision testing. Equipment can overlap. Laser traces and beam guides are illustrative. The light field is a geometric projection onto the setup. Internal device positions and travel limits are illustrative. ODI uses rectangular envelopes. A full tank has a 30 cm column above a 1 cm floor.</p>
<h3>License and third-party notices</h3>
<p class="offline"><a href="LICENSE.txt">Project license</a> · <a href="THIRD_PARTY_NOTICES.txt">Component notices</a> · <a href="three.txt">Three.js</a> · <a href="lucide.txt">Lucide</a> · <a href="feather.txt">Feather</a> · <a href="inter.txt">Inter</a></p>
<p>The standalone HTML includes the project license and third-party notices in its source.</p>
<p>Required Notice: Copyright 2026 Gabriel Melendez-Corres (MPVL)</p>
<p>MPVL is available under the <a href="https://polyformproject.org/licenses/noncommercial/1.0.0" target="_blank" rel="noopener">PolyForm Noncommercial License 1.0.0</a>. Free for noncommercial learning and use. Three.js, Lucide, Feather and Inter retain their own licenses.</p>
<h3>Geometry references</h3>
<p><a target="_blank" rel="noopener" href="https://building-files.com/bf-projects/NH%20-%20File%20Share/LX%20Replacement/Design%20RFP/3.%20Varian%20DDR.pdf">Varian Designers’ Desk Reference</a> · layout and 129.5 cm isocenter height<br>
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9559520/">Combined kV/MV imaging</a> · 100 cm SAD and 150 cm deployed SID<br>
<a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5651554/">Millennium 120 leaf geometry</a> · 40 inner 5 mm pairs and 20 outer 10 mm pairs at isocenter</p>`,
  )
$('#reset').onclick = () =>
  modal(
    'Reset lab?',
    '<p>Clear all readings, optical distance notes and QA records and restore the initial machine, field, camera and solid water setup.</p>' +
      btn('confirm', 'Reset lab', 'action'),
  )
$('#bev').onclick = editor
$('#fit').onclick = () => fit()
$('#view').onchange = (e) => fit(e.target.value)
$('#full').onclick = () => {
  if (document.body.classList.toggle('wide')) scanner.pause()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) scanner.pause()
})
function zoom(v) {
  if (walk.held) return
  if (walk.pose) {
    $('#walkFov').value = Math.round(walk.pose.fov * v)
    $('#walkFov').oninput()
    return
  }
  cam.dist = clamp(cam.dist * v, 24, 1480)
  invalidate(true)
}
$('#plus').onclick = () => zoom(0.8)
$('#minus').onclick = () => zoom(1.25)
scene.onwheel = (e) => {
  e.preventDefault()
  zoom(Math.exp(clamp(e.deltaY, -180, 180) * 0.0014))
}
scene.oncontextmenu = (e) => e.preventDefault()
let last
scene.onpointerdown = (e) => {
  if (document.pointerLockElement) return
  scene.setPointerCapture(e.pointerId)
  last = e
}
scene.onlostpointercapture = () => (last = null)
scene.onpointermove = (e) => {
  if (!last || !(e.buttons & 3)) return
  let x = e.clientX - last.clientX,
    y = e.clientY - last.clientY
  if (walk.pose) {
    last = e
    return walk.drag(x,y)
  }
  if (e.buttons === 2 || e.shiftKey) {
    let scale = (cam.dist * 0.59) / scene.clientHeight
    cam.target.addScaledVector(new Vector3(Math.cos(cam.az), 0, -Math.sin(cam.az)), -x * scale)
    cam.target.addScaledVector(
      new Vector3(
        -Math.sin(cam.el) * Math.sin(cam.az),
        Math.cos(cam.el),
        -Math.sin(cam.el) * Math.cos(cam.az),
      ),
      y * scale,
    )
  } else {
    cam.az -= x * 0.008
    cam.el = clamp(cam.el + y * 0.008, -0.23, 1.569)
  }
  last = e
  $('#view').value = 'Custom'
  invalidate(true)
}
// Hiding the lab panel temporarily widens the canvas. Only refit presets
// when the laboratory viewport itself changes shape, preserving manual zoom.
let labAspect = scene.clientWidth / scene.clientHeight
new ResizeObserver(() => {
  if (department.active) return invalidate()
  const aspect = scene.clientWidth / scene.clientHeight
  if (aspect !== labAspect && $('#view').value !== 'Custom') fit($('#view').value)
  else invalidate()
  labAspect = aspect
}).observe(scene)
fit()
show()
