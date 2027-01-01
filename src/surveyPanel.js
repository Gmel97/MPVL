import { profileRecord, profileGauge, fieldWidth, surveyPoint, surveySeries, widths } from './survey.js'
import { waterSetup } from './geometry.js'

export function surveyControls() {
  return `<div class="fieldSurvey">
    <label class="line">Square at iso (cm)<select data-survey="width">
      <option value="" disabled>Custom</option>
      ${widths.map(n=>'<option value="'+n+'">'+n+' × '+n+'</option>').join('')}
    </select></label>
    <label class="line">Chamber X (cm)<input type="number" min="-12" max="12" step="0.1" data-survey="position" required></label>
    <p>Use 5 cm depth. Changing X moves the couch. Record each field at X = 0. Restore X = 0 and 10 × 10 for depth scans.</p>
  </div>`
}

export function surveyPanel(btn,row) {
  return `<section><details id="surveyPanel"><summary>Profiles &amp; output factors</summary>
    ${surveyControls()}<p role="status" id="surveyHint"></p>
    ${row(btn('surveySave','Record point'),btn('surveyReview','Review'))}
  </details></section>`
}

export function syncSurvey(root,s,locked,count) {
  const width = root.querySelector('[data-survey=width]')
  const position = root.querySelector('[data-survey=position]')
  const setup = waterSetup(s)
  width.value = fieldWidth(s) ?? ''
  position.value = setup ? setup.center.x.toFixed(1) : ''
  width.disabled = locked || !setup
  position.disabled = locked || !setup || !!s.rot
  const record = root.querySelector('[data-act=surveySave]')
  if (!record) return
  const point = surveyPoint(s,setup)
  root.querySelector('#surveyHint').textContent = point.error || 'Synthetic signal · '+point.reading.toFixed(2)+' a.u.'
  record.disabled = locked || !!point.error
  const review = root.querySelector('[data-act=surveyReview]')
  review.disabled = !count
  review.textContent = 'Review '+count
}

export function surveyReview(log,btn,row) {
  const points = surveySeries(log)
  const x = n=>30+(n+12)*10, y = n=>122-n*.4
  const colors = ['#ffca73','#5ae8d0','#9ac3ff','#edacff']
  const curves = widths.map((w,i)=>{
    const series = points.filter(p=>p.width===w).sort((a,b)=>a.x-b.x)
    if (!series.length) return ''
    const gauge = profileGauge(series,w)
    const midpoints = gauge?.span==null ? '' : [gauge.left.mid,gauge.right.mid].map(mid=>{
      const half = y(series.findLast(p=>p.x===0).reading/2)
      return '<path d="M'+x(mid)+' '+half+'V122" stroke="currentColor" stroke-dasharray="2 2"/>'+
        '<circle cx="'+x(mid)+'" cy="'+half+'" r="4" fill="none" stroke="currentColor"/>'
    }).join('')
    return `<g fill="${colors[i]}" color="${colors[i]}">${midpoints}<text x="${30+64*i}" y="14">${w} cm</text>
      <polyline fill="none" stroke="${colors[i]}" points="${series.map(p=>x(p.x)+','+y(p.reading)).join(' ')}"/>
      ${series.map(p=>'<circle cx="'+x(p.x)+'" cy="'+y(p.reading)+'" r="2.5"/>').join('')}</g>`
  }).join('')
  return `<p>5 cm depth · 100 cm SSD. Each line joins recorded signals in a.u. for one square field. Output factor uses only central readings divided by the 10 × 10 cm center.</p>
    <svg class="plot" viewBox="0 0 302 161" role="img" aria-label="Synthetic signal by chamber X and field size">
      ${[0,125,250].map(v=>'<path stroke="#384963" d="M30 '+y(v)+'h240"/><text x="26" text-anchor="end" y="'+(y(v)+3)+'">'+v+'</text>').join('')}
      ${[-12,-6,0,6,12].map(v=>'<text text-anchor="middle" x="'+x(v)+'" y="137">'+v+'</text>').join('')}
      <text text-anchor="middle" x="150" y="156">Chamber X (cm)</text>${curves}
    </svg>
    ${gaugePanel(points)}
    ${row(btn('surveyExport','Download CSV'),btn('surveyClear','Clear survey'))}
    <table id="samples"><thead><tr><th>Side (cm)</th><th>X (cm)</th><th>a.u.</th><th>Factor</th></tr></thead><tbody>
    ${points.map(p=>'<tr><td>'+p.width+'</td><td>'+p.x.toFixed(1)+'</td><td>'+p.reading.toFixed(2)+'</td><td>'+(p.factor?.toFixed(4)??'—')+'</td></tr>').join('')}
    </tbody></table>`
}

function gaugePanel(points) {
  const value = n=>n==null?'—':n.toFixed(2)
  const series = widths.filter(w=>points.some(p=>p.width===w))
  return `<section class="gauge"><strong>Profile gauge · cm</strong>
    <table><thead><tr><th>Square</th><th>50% L / R</th><th>Width</th><th>80–20% L / R</th></tr></thead>
    <tbody>${series.map(w=>{
      const g = profileGauge(points,w)
      return '<tr><td>'+w+'</td><td>'+value(g?.left.mid)+' / '+value(g?.right.mid)+'</td><td>'+value(g?.span)+
        '</td><td>'+value(g?.left.penumbra)+' / '+value(g?.right.penumbra)+'</td></tr>'
    }).join('')}</tbody></table>
    <p>Measure X = 0 first. Bracket 80%, 50% and 20% of the center signal on each side. Rings mark the paired 50% crossings on the plot. The gauge uses linear interpolation over gaps up to 0.5 cm and the latest reading at each X. A dash means more samples are needed.</p>
    <p>Try 10 × 10 at X = 0 and ±4.9, ±5.2, ±5.6 cm.</p>
    ${profileRecord(points)?'<button id="logProfile" class="border">Save 10 cm profile to shift</button>':''}
  </section>`
}
