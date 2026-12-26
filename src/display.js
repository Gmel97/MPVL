// Keep pixel budgets independent of CSS size, display density and physical geometry.
export function displaySize(width, height, dpr, moving, webgl) {
  // Only CPU motion trades resolution for speed. Resizing the WebGL buffers on
  // every drag changes edge sampling and the apparent width of laser traces.
  const budget = webgl ? 1800000 : moving ? 300000 : 2300000
  const limit = webgl ? 1.5 : moving ? 0.78 : 2
  const scale = Math.min(limit, dpr * 1.3, Math.sqrt(budget / Math.max(1, width * height)))
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
    scale,
  }
}

// Only the source frame, tabletop and equipment affect first-surface visibility.
// The light aperture, camera and display overlays can change independently.
export function lightMaskKey(s) {
  return JSON.stringify([s.g, s.c, s.x, s.y, s.z, s.rot, s.objects])
}
