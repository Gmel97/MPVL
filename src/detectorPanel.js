import { compareSignals } from './detector.js'

export function detectorPanel(s, slider, btn, row) {
  return `<section><details id="detectorPanel" ${s.objects.water.detector ? 'open' : ''}>
    <summary>Reference detector <span id="refState"></span></summary>
    <p id="refHint" role="status"></p>
    ${row(btn('attachRef','Mount detector'), btn('plugRef','Connect cable'))}
    <div id="refControls">
      <div class="line">Beam’s-eye X / Y <output id="refProjection"></output></div>
      ${row(btn('inspectRef','Inspect detector'), btn('homeRef','Reset position'))}
      ${slider('ref.x','Reference X',-12,-1)}
      ${slider('ref.y','Reference Y',-10,10)}
      ${slider('refDrift','Output change',-10,10,'%')}
      <div class="refValues">
        <div class="line"><span id="refDepth"></span><output id="refMoving"></output></div>
        <div class="line">Fixed reference <output id="refFixed"></output></div>
        <div class="line">Corrected signal <output id="refCorrected"></output></div>
      </div>
      <p>Corrected = moving × 100 ÷ reference. Output changes apply only to this comparison. The main scan and meter keep their original values.</p>
    </div>
    ${row(btn('savePair','Save pair'),btn('reviewPairs','Pairs'))}
  </details></section>`
}

export function syncDetector(s, locked, count) {
  const root = document.getElementById('detectorPanel')
  const el = id => document.getElementById(id)
  const detector = s.objects.water.detector
  const { error, projection, depth, raw, reference, corrected } = compareSignals(s)
  const action = (name, disabled, label) => {
    const button = root.querySelector('[data-act="' + name + '"]')
    button.disabled = disabled
    if (label) button.textContent = label
  }
  action('attachRef', locked, detector ? 'Remove' : 'Mount detector')
  action('plugRef', locked || !detector, detector?.connected ? 'Disconnect' : 'Connect cable')
  action('homeRef', locked)
  action('savePair', locked || !!error)
  action('reviewPairs', !count, 'Pairs (' + count + ')')
  el('refControls').hidden = !detector
  el('refState').textContent = !detector ? 'Optional' : !detector.connected ? 'Unplugged'
    : !projection?.open ? 'Outside field' : 'In field'
  const message = error || 'Move the chamber in depth. The violet detector stays fixed above the water.'
  if (el('refHint').textContent !== message) el('refHint').textContent = message
  if (!detector) return
  el('refProjection').textContent = projection
    ? projection.u.toFixed(2) + ' / ' + projection.v.toFixed(2) + ' cm' : '—'
  const value = n => n == null ? '—' : n.toFixed(2) + ' a.u.'
  el('refDepth').textContent = depth == null ? 'Moving chamber' : 'Moving at ' + depth.toFixed(1) + ' cm'
  el('refMoving').textContent = value(raw)
  el('refFixed').textContent = value(reference)
  el('refCorrected').textContent = value(corrected)
}

export function reviewPairs(log, btn, row) {
  return `<p>Each pair is a snapshot in arbitrary units. Corrected signal = moving signal × 100 ÷ fixed reference. The CSV includes detector positions in the tank and beam’s-eye view.</p>
    ${row(btn('exportPairs','Download CSV'),btn('clearPairs','Clear pairs'))}
    <table id="samples" class="paired">
      <thead><tr><th>Depth (cm)</th><th>Change</th><th>Moving</th><th>Fixed</th><th>Corrected</th></tr></thead>
      <tbody>${log.map(p => `<tr><td>${p.depth.toFixed(1)}</td><td>${p.drift.toFixed(1)}%</td>
        <td>${p.raw.toFixed(2)}</td><td>${p.reference.toFixed(2)}</td><td>${p.corrected.toFixed(2)}</td></tr>`).join('')}</tbody>
    </table>`
}
