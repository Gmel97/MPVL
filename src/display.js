import { DynamicDrawUsage } from 'three'

// Only cull the color pass. An offscreen mesh can still block the optical
// source. Deforming geometry cannot rely on a cached bounding sphere.
export function inView(mesh,frustum) {
  return mesh.geometry.attributes.position.usage === DynamicDrawUsage ||
    frustum.intersectsObject(mesh)
}

// Keep pixel budgets independent of CSS size, display density and physical geometry.
export function displaySize(width, height, dpr, moving, webgl, profile = 'standard') {
  // Only CPU motion trades resolution for speed. Resizing the WebGL buffers on
  // every drag changes edge sampling and the apparent width of laser traces.
  const cap = profile === 'low' ? 921600 : profile === 'high' ? 3686400 : 1800000
  const budget = webgl ? cap : moving ? 300000 : profile === 'low' ? cap : 2300000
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
  return JSON.stringify([s.g, s.c, s.x, s.y, s.z, s.rot, s.objects, s.objects.slabs ? s.slabCount ?? 5 : null])
}

// Clip in world space before perspective division. A point behind the eye
// otherwise projects onto the opposite side of the screen.
export function clipFace(vertices, planes) {
  for (const plane of planes) {
    if (!vertices.length) break
    const next = []
    let a = vertices.at(-1), da = plane.distanceToPoint(a)
    for (const b of vertices) {
      const db = plane.distanceToPoint(b)
      if ((da < 0) !== (db < 0)) next.push(a.clone().lerp(b, da / (da - db)))
      if (db >= 0) next.push(b)
      a = b
      da = db
    }
    vertices = next
  }
  return vertices
}

export function clipGuide(a, b, planes) {
  let start = 0, end = 1
  for (const plane of planes) {
    const da = plane.distanceToPoint(a), db = plane.distanceToPoint(b)
    if (da < 0 && db < 0) return null
    if (da < 0) start = Math.max(start, da / (da - db))
    if (db < 0) end = Math.min(end, da / (da - db))
    if (start >= end) return null
  }
  return [start ? a.clone().lerp(b, start) : a, end < 1 ? a.clone().lerp(b, end) : b]
}
