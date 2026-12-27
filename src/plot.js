import { peakResponse } from './dosimetry.js'

// All plots use the same depth scale. Only explicitly recorded samples are joined.
export function plot(points, cursor = null) {
  const normalized = points[0]?.pdd != null
  const charge = points[0]?.mu != null
  const label = normalized ? 'PDD (%)' : charge ? 'Charge (nC/MU)' : 'Signal (a.u.)'
  const max = normalized ? 100 : charge ? peakResponse : 250
  const x = (depth) => 32 + 8.5 * depth
  const y = (value) => 129 - 100 * value / max
  // Repeated exposures at one depth share a response in this ideal model.
  const curve = charge
    ? [...new Map(points.map(p => [p.depth, p])).values()].sort((a, b) => a.depth - b.depth)
    : points
  const marks = curve.map(({ depth, reading, pdd }) => {
    const value = pdd ?? reading
    return { x: x(depth), y: y(value), title: depth.toFixed(1) + ' cm · ' + value.toFixed(charge && !normalized ? 5 : 1) }
  })
  return `<svg class="plot" viewBox="0 0 302 168" role="img" aria-label="Synthetic ${label} by depth, ${marks.length} recorded depths">
    <text x="10" y="16">${label}</text>
    <text x="159" y="162" text-anchor="middle">Depth (cm)</text>
    ${[0, 0.5, 1].map(f => `
      <path d="M32 ${y(f * max)}h255" stroke="#35485b"/>
      <text x="26" y="${y(f * max) + 4}" text-anchor="end">${f * max}</text>`).join('')}
    ${[0, 5, 10, 15, 20, 25, 30].map(d => `
      <text x="${x(d)}" y="144" text-anchor="middle">${d}</text>`).join('')}
    ${cursor == null ? '' : `<path d="M${x(cursor)} 23v106" stroke="#ffca73" stroke-dasharray="4 3"/>`}
    <polyline points="${marks.map(p => p.x + ',' + p.y).join(' ')}" fill="none" stroke="currentColor" stroke-width="2"/>
    ${marks.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.3" fill="currentColor" stroke="#0c1722"><title>${p.title}</title></circle>`).join('')}
  </svg>`
}
