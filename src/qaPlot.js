import { pairs } from './geometry.js'

const mint = '#55e6d1', gold = '#ffcb77', grid = '#42556c'
const label = (x, y, text, color = '#baccdf') =>
  `<text x="${x}" y="${y}" fill="${color}">${text}</text>`
const line = (x, y, u, v, color = grid, width = 1) =>
  `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" stroke-width="${width}"/>`
const rect = (x, y, w, h, color) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${color}" fill="none" stroke-width="2"/>`
const dot = (x, y, c) => `<circle cx="${x}" cy="${y}" r="3" fill="${c}"/>`
const svg = (body, height = 150) =>
  `<svg class="instrument" aria-hidden="true" viewBox="0 0 300 ${height}" text-anchor="middle">${body}</svg>`

export function instrument(id, q, result) {
  const { plot: p, metrics, s } = result
  if (id === 'jaws' || id === 'coincidence') {
    const k = 104 / q.size
    const x = id === 'jaws' ? s.x1 : -q.size / 2 + q.dx / 10
    const y = id === 'jaws' ? s.y2 : q.size / 2 + q.dy / 10
    return svg(line(150, 5, 150, 124) + line(75, 65, 225, 65) +
      rect(150 + k * x, 65 - k * y, k * (s.x2 - s.x1), k * (s.y2 - s.y1), mint) +
      '<g stroke-dasharray="4 4">' + rect(98, 13, 104, 104, gold) + '</g>' +
      label(85, 142, id === 'jaws' ? 'Target' : 'Light', gold) +
      label(215, 142, id === 'jaws' ? 'Jaw edges' : 'Radiation', mint))
  }
  if (id === 'star') {
    const traces = p.lines.map(({ nx, ny, b, angle }) => {
      const x = 150 + nx * b * 7, y = 65 - ny * b * 7
      return line(x - ny * 61, y - nx * 61, x + ny * 61, y + nx * 61,
        angle === q.view ? mint : '#8199b6', angle === q.view ? 2 : 1)
    })
    return svg(traces.join('') + (p.lines.length===6 ? dot(150 + p.x * 7, 65 - p.y * 7, gold) : '') +
      label(76, 143, 'Selected axis', mint) + label(216, 143, p.lines.length===6?'Fitted center':'Fit after 6', gold))
  }
  if (id === 'fence') {
    const strips = p.shots.map(shot => shot.tips.map(([a, b], i) => {
      const [lo, hi] = pairs[i]
      return `<rect x="${150 + a * 13}" y="${72 - hi * 3.3}" width="${(b - a) * 13}"
        height="${(hi - lo) * 3.3}" fill="${i + 1 === q.pair ? gold : shot.x === q.picket ? mint : '#9fb2c6'}"/>`
    }).join('')).join('')
    const [a, b] = pairs[q.pair - 1]
    return svg(strips + label(17, 76 - (a + b) * 1.65, q.pair, gold) +
      label(150, 155, p.shots.length+' / 5 pickets · selected pair below') +
      rect(90, 165, 120, 13, grid) +
      line(90 + q.bias * 30, 171, 210, 171, gold, 7) + label(150, 195, 'Gold gap vs 4 mm reference'), 203)
  }
  if (id === 'wl') {
    return svg(rect(17, 15, 120, 120, gold) +
      `<circle cx="${77 + p.u * 6}" cy="${75 - p.v * 6}" r="27" fill="#536d85" stroke="white"/>` +
      line(77, 13, 77, 137) + line(15, 75, 139, 75) + dot(77 + p.u * 6, 75 - p.v * 6, mint) +
      label(219, 22, 'Miss (mm)') + p.views.map((v, i) =>
        label(185, 48 + 24 * i, i * 90 + '°') + label(248, 48 + 24 * i, v.distance.toFixed(2), mint)).join(''))
  }
  if (id === 'profile') {
    const points = p.points.map(([x, v]) => [150 + 300 * x / q.size, 64 - (v - 100) * 4])
    return svg(line(30, 64, 270, 64) + line(150, 6, 150, 122) +
      `<polyline points="${points.map(pt => pt.join(',')).join(' ')}" stroke="${mint}" stroke-width="2" fill="none"/>` +
      label(15, 58, '100') + label(150, 142, 'Lateral (cm)') +
      label(30, 142, (-q.size * 0.4).toFixed(1)) + label(270, 142, (q.size * 0.4).toFixed(1)))
  }
  // Deviation scale for single-axis checks. The center tick is the ideal value.
  const [name, error] = Object.entries(metrics).at(-1)
  const limit = { output: 100, odi: 5, angles: 5, couch: 10 }[id]
  const x = 150 + 125 * error / limit
  return svg(label(150, 16, name) + line(25, 42, 275, 42) + line(150, 26, 150, 55, gold) +
    line(150, 42, x, 42, mint, 4) + dot(x, 42, mint) +
    label(25, 68, -limit) + label(150, 68, 0) + label(275, 68, '+' + limit), 78)
}
