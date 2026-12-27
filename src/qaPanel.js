import { checks } from './qa.js'
import { instrument } from './qaPlot.js'

const fmt = n => (Math.abs(n) < 0.005 ? 0 : n).toFixed(2)
const option = (key, title, current) =>
  `<option value="${key}" ${key === current ? 'selected' : ''}>${title}</option>`

export function qaMenu(id, count) {
  return `<div class="qaMenu"><select id="procedure" aria-label="QA procedure">
    ${option('laser', 'Room laser check', id)}
    ${Object.entries(checks).map(([key, item]) => option(key, item.title, id)).join('')}
    </select><button class="border" data-act="logQA">Log (${count})</button></div>`
}

export function benchPanel({ id, values, hidden, seed }, slider, btn, row) {
  const { inputs, task } = checks[id]
  function input([key, field]) {
    if (field.options)
      return `<label class="line setting">${field.label}<select data-setting="${key}">${field.options
        .map(value => option(value, value, values[key])).join('')}</select></label>`
    return slider('test.' + key, field.label, field.min, field.max, field.unit, false, field.step)
  }
  const entries = Object.entries(inputs)
  return `<section class="bench">
    <p class="qaNote">Practice setup · Leave QA to restore your vault.</p>
    <p>${task}</p>
    <div id="instrument"></div>
    ${row(btn('saveQA', 'Record'), hidden ? btn('revealQA', 'Reveal') : seed ? '' : btn('faultQA', 'Add fault'), seed ? '' : btn('resetQA', 'Reset test'))}
    ${hidden ? '<p>One error is hidden. Change the setup to investigate, then reveal the setting.</p>' : ''}
    ${entries.filter(([, f]) => f.fault == null).map(input).join('')}
    ${hidden ? '' : (seed ? '' : btn('hiddenQA', 'Try a hidden error', 'action')) + '<h3>Simulated errors</h3>' +
      entries.filter(([, f]) => f.fault != null).map(input).join('')}
  </section>`
}

export function readingsPanel({ id, values, result }) {
  return `<div class="qaNote">Synthetic QA · Training only</div>
    ${instrument(id, values, result)}
    ${Object.entries(result.metrics).map(([name, value]) =>
      `<div class="line">${name}<output>${fmt(value)}</output></div>`).join('')}`
}

export function snapshot({ id, values, result, hidden, seed, index }) {
  const { title, inputs } = checks[id]
  const settings = Object.entries(values).filter(([key]) => !hidden || inputs[key].fault == null)
    .map(([key, value]) => [inputs[key].label, value, inputs[key].unit].filter(v => v !== undefined).join(' '))
  if (seed) settings.unshift('Set ' + seed + ' station ' + (index+1))
  if (hidden) settings.push('Hidden error')
  const setup = settings.join(' · ')
  return { title, setup, metrics: { ...result.metrics } }
}

export function logPanel(log, btn, row) {
  if (!log.length) return '<p>Record a reading in a QA exercise to compare setups here.</p>'
  return row(btn('csvQA', 'Download CSV'), btn('clearQA', 'Clear log')) +
    log.map(({ title, setup, metrics }, i) =>
      `<article><h3>${i + 1}. ${title}</h3><p>${setup}</p>${Object.entries(metrics).map(([label, value]) =>
        `<div class="line">${label}<output>${fmt(value)}</output></div>`).join('')}</article>`).reverse().join('')
}

export function logCsv(log) {
  const rows = ['record,synthetic_procedure,setup,metric,value']
  log.forEach(({ title, setup, metrics }, i) => {
    for (const [name, value] of Object.entries(metrics))
      rows.push([i + 1, title, setup, name, fmt(value)].map(v => '"' + String(v).replaceAll('"', '""') + '"').join(','))
  })
  return rows.join('\r\n') + '\r\n'
}
