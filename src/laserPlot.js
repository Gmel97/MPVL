// Orthogonal room projections with identical scales. The grid center is mechanical iso.
export function laserPlot({ ball, laser }, visible, grid = 'qaGrid') {
  const extent = Math.max(5, ...ball.map(Math.abs), ...laser.map(Math.abs))
  const step = Math.ceil(extent / 5)
  const pos = (n) => 10 * n / step
  function view(title, axis, index, cx) {
    const x = pos(laser[0])
    const y = -pos(laser[index])
    return `<g transform="translate(${cx} 80)">
      <text y="-64">${title}</text>
      <rect x="-55" y="-55" width="110" height="110" fill="url(#${grid})" stroke="#344658"/>
      <path d="M-55 0H55 M0 -55V55" stroke="#8399ae"/>
      <text x="68" y="4">+X</text><text x="14" y="-42">+${axis}</text>
      <circle r="3" fill="#ffca73"/>
      <circle cx="${pos(ball[0])}" cy="${-pos(ball[index])}" r="6" fill="none" stroke="white"/>
      ${visible ? `<path transform="translate(${x} ${y})" d="M-10 0H10 M0 -10V10" stroke="#46ff9c"/>` : ''}
    </g>`
  }
  return `<svg viewBox="0 0 304 158" class="qaPlot" aria-hidden="true" text-anchor="middle">
    <defs><pattern id="${grid}" width="10" height="10" patternUnits="userSpaceOnUse">
      <path d="M10 0H0V10" fill="none" stroke="#293b4a" stroke-width="1"/>
    </pattern></defs>
    ${view('Front', 'Z', 2, 68)}
    ${view('Overhead', 'Y', 1, 222)}
    <text x="152" y="151">${step} mm per square</text>
  </svg>`
}
