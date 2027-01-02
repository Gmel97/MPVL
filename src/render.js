import { shadowArea } from './shadows.js'
import { surfaceTags as tags } from './finishes.js'
import { interiorLight } from './lighting.js'
import { VaultFeeds } from './feeds.js'
import { detectorPosition } from './detector.js'
import { mouthX, doorX } from './route.js'
// Shared camera, optical guides and labels with a CPU rasterizer fallback.
// The scene graph and all setup mathematics are independent of this renderer.
import { Frustum, Matrix4, Vector3, PerspectiveCamera } from 'three'
import {
  reference,
  laserIntersection,
  waterSetup,
  equipment,
  beamFrame,
  aperture,
  measure,
  source,
  rad,
  clamp,
  SAD,
  floor,
} from './geometry.js'
import { webglRenderer } from './webgl.js'
import { inView, clipFace, clipGuide, displaySize, lightMaskKey } from './display.js'
import { createVault } from './vault.js'
const vec = (...p) => new Vector3(...p)
const sat = (x) => Math.max(0, Math.min(1, x))
export function renderer(canvas, onLoss, feedScene) {
  const ctx = canvas.getContext('2d'),
    scene = feedScene ?? createVault(),
    camera = new PerspectiveCamera(33, 1, 1, 2400)
  // A separate layer keeps the original canvas usable for labels, input and
  // fallback, even if creation of a WebGL context fails or the context is lost.
  let layer = document.createElement('canvas')
  if (!feedScene) {
    layer.id = 'vaultGL'
    layer.setAttribute('aria-hidden', 'true')
    canvas.before(layer)
  }
  const geometries = new Set()
  scene.root.traverse(o => { if (o.isMesh) geometries.add(o.geometry) })
  const stats = { lighting: 1, geometries: geometries.size, profile: 'standard', enabled: false }
  let gpu = null, failed = false

  function contextLost() {
    failed = true
    gpu = null
    setMode('cpu')
    onLoss()
  }

  function setMode(mode) {
    stats.gpu = null
    const smooth = mode === 'smooth'
    if (mode !== 'cpu' && !failed && gpu?.smooth !== smooth) {
      // Antialiasing is fixed at context creation. Swap only the WebGL canvas
      // and keep the existing renderer alive until its replacement is ready.
      const next = layer.cloneNode(false)
      let gl
      try {
        gl = next.getContext('webgl2', {
          alpha: false,
          antialias: smooth,
          powerPreference: 'low-power',
          failIfMajorPerformanceCaveat: true,
        })
        if (!gl) throw new Error('WebGL 2 unavailable')
        const renderer = webglRenderer(gl, scene, tags, stats)
        const aa = gl.getContextAttributes().antialias
        layer.removeEventListener('webglcontextlost', contextLost)
        layer.replaceWith(next)
        layer = next
        layer.addEventListener('webglcontextlost', contextLost)
        gpu?.gl.getExtension('WEBGL_lose_context')?.loseContext()
        gpu = { ...renderer, gl, smooth, aa }
      } catch (error) {
        gl?.getExtension('WEBGL_lose_context')?.loseContext()
        failed = !gpu
        console.warn('Unable to initialize requested WebGL mode.', error)
      }
    }
    layer.hidden = mode === 'cpu' || !gpu
    canvas.dataset.renderer = layer.hidden ? 'CPU' : gpu.aa ? 'WebGL 2 + AA' : 'WebGL 2'
  }
  setMode(feedScene ? 'cpu' : 'auto')
  let facing,
    W,
    H,
    f,
    zbuf,
    shade,
    colors,
    types,
    pixels,
    im,
    scratch = new Float32Array(30000)
  let view = new Matrix4(),
    world,
    eye = camera.position
  function size(w, h) {
    if (w === W && h === H && (layer.hidden ? im : !im)) return
    W = canvas.width = w
    H = canvas.height = h
    if (!layer.hidden) {
      layer.width = w
      layer.height = h
      im = pixels = facing = zbuf = colors = types = shade = null
      return
    }
    im = ctx.createImageData(w, h)
    pixels = im.data
    facing = new Uint8Array(w * h)
    zbuf = new Float32Array(w * h)
    colors = new Uint32Array(w * h)
    types = new Uint8Array(w * h)
    shade = new Float32Array(w * h)
  }
  let transform = camera.matrixWorldInverse
  function draw(mesh) {
    let { position, normal } = mesh.geometry.attributes,
      idx = mesh.geometry.index?.array
    stats.calls++
    stats.triangles += (idx?.length ?? position.count) / 3
    if (scratch.length < position.count * 4 + 8) scratch = new Float32Array(position.count * 4 + 8)
    let P = position.array,
      N = normal.array,
      M = mesh.matrixWorld.elements,
      V = view.multiplyMatrices(transform, mesh.matrixWorld).elements
    let color = mesh.userData.c,
      tag = tags[mesh.userData.tag] || 0
    let q = scratch
    for (let i = 0, j = 0; i < P.length; i += 3, j += 4) {
      let x = P[i],
        y = P[i + 1],
        z = P[i + 2],
        d = -(V[2] * x + V[6] * y + V[10] * z + V[14])
      if (Math.abs(d) < 0.00001) d = -0.00001
      q[j] = W / 2 + (f * (V[0] * x + V[4] * y + V[8] * z + V[12])) / d
      q[j + 1] = H / 2 - (f * (V[1] * x + V[5] * y + V[9] * z + V[13])) / d
      q[j + 2] = 1 / d
      x = N[i]
      y = N[i + 1]
      z = N[i + 2]
      let a = M[0] * x + M[4] * y + M[8] * z,
        b = M[1] * x + M[5] * y + M[9] * z,
        c = M[2] * x + M[6] * y + M[10] * z
      let l = 1 / (Math.sqrt(a * a + b * b + c * c) || 1)
      a *= l
      b *= l
      c *= l
      let key = Math.max(0, -0.45 * a + 0.81 * b + 0.37 * c),
        rim = Math.max(0, 0.7 * a + 0.44 * b - 0.55 * c)
      let highlight = Math.max(0, -0.65 * a + 0.62 * b + 0.44 * c)
      q[j + 3] = tag === 2 ? 1 : 0.70 + 0.115 * b + 0.35 * key + 0.27 * rim + 0.26 * highlight ** 20
    }
    const end = idx ? idx.length : position.count
    for (let i = 0; i < end; i += 3) {
      let a = idx ? idx[i] * 4 : i * 4,
        b = idx ? idx[i + 1] * 4 : a + 4,
        c = idx ? idx[i + 2] * 4 : b + 4
      if (behind(a) && behind(b) && behind(c)) continue
      let ia = (a / 4) * 3,
        ib = (b / 4) * 3,
        ic = (c / 4) * 3
      let lx = P[ib] - P[ia],
        ly = P[ib + 1] - P[ia + 1],
        lz = P[ib + 2] - P[ia + 2],
        ux = P[ic] - P[ia],
        dy2 = P[ic + 1] - P[ia + 1],
        uz = P[ic + 2] - P[ia + 2]
      let nx = ly * uz - lz * dy2,
        ny = lz * ux - lx * uz,
        nz = lx * dy2 - ly * ux
      let ax = Math.abs(M[0] * nx + M[4] * ny + M[8] * nz),
        ay = Math.abs(M[1] * nx + M[5] * ny + M[9] * nz),
        az = Math.abs(M[2] * nx + M[6] * ny + M[10] * nz)
      let face = ax > 100 * (ay + az) ? 1 : ay > 100 * (ax + az) ? 2 : az > 100 * (ax + ay) ? 3 : 0
      if (!behind(a) && !behind(b) && !behind(c)) {
        raster(a, b, c, face)
        continue
      }
      // Clip near-plane crossings in view space before the perspective divide.
      let poly = [],
        n = position.count * 4
      for (let [u, v] of [
        [a, b],
        [b, c],
        [c, a],
      ]) {
        if (!behind(u)) poly.push(u)
        if (behind(u) === behind(v)) continue
        let d0 = 1 / q[u + 2],
          d1 = 1 / q[v + 2],
          t = (1 - d0) / (d1 - d0)
        q[n] = q[u] * d0 * (1 - t) + q[v] * d1 * t
        q[n + 1] = q[u + 1] * d0 * (1 - t) + q[v + 1] * d1 * t
        q[n + 2] = 1
        q[n + 3] = q[u + 3] * (1 - t) + q[v + 3] * t
        poly.push(n)
        n += 4
      }
      for (let j = 2; j < poly.length; j++) raster(poly[0], poly[j - 1], poly[j], face)
    }
    function behind(i) {
      return q[i + 2] < 0 || q[i + 2] > 1
    }
    function raster(a, b, c, face) {
      let x = q[a],
        y = q[a + 1],
        bx = q[b],
        by = q[b + 1],
        cx = q[c],
        cy = q[c + 1]
      let area = (cx - x) * (by - y) - (cy - y) * (bx - x)
      if (area <= 0.00001) return
      let x0 = Math.max(0, Math.ceil(Math.min(x, bx, cx))),
        x1 = Math.min(W - 1, Math.max(x, bx, cx))
      let y0 = Math.max(0, Math.ceil(Math.min(y, by, cy))),
        y1 = Math.min(H - 1, Math.max(y, by, cy))
      if (x0 > x1 || y0 > y1) return
      let du = (y - cy) / area,
        dv = (by - y) / area,
        uy = (cx - x) / area,
        vy = (x - bx) / area
      let za = q[a + 2],
        zb = q[b + 2] - za,
        zc = q[c + 2] - za,
        sa = q[a + 3],
        sb = q[b + 3] - sa,
        sc = q[c + 3] - sa
      for (let j = y0; j <= y1; j++) {
        let u = du * (x0 - x) + uy * (j - y),
          v = dv * (x0 - x) + vy * (j - y),
          p = j * W + x0
        for (let k = x0; k <= x1; k++, p++, u += du, v += dv) {
          if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue
          let depth = za + zb * u + zc * v
          if (depth <= zbuf[p]) continue
          zbuf[p] = depth
          if (zbuf === shadow) continue
          facing[p] = face
          types[p] = tag
          shade[p] = sa + sb * u + sc * v
          colors[p] = color
        }
      }
    }
  }
  // Render the setup from the target to mask geometric light behind the first surface.
  const R = feedScene ? 192 : 768
  let lastMask, shadow
  function depthMap(key, sourceView) {
    if (lastMask === key) return
    lastMask = key
    shadow ??= new Float32Array(R * R)
    const saved = [W, H, f, zbuf, transform]
    W = H = R
    f = R / 0.42
    zbuf = shadow
    shadow.fill(0)
    transform = sourceView
    scene.setup.traverseVisible((o) => {
      if (o.isMesh) draw(o)
    })
    ;[W, H, f, zbuf, transform] = saved
  }
  function paint(s, quick) {
    const laser = laserIntersection(s)
    const { x: ex, y: ey, z: ez } = eye,
      m = world
    const inv = beamFrame(s).invert().elements,
      rows = aperture(s)
    const span = Math.min(1.5, W / 1000),
      d1 = Math.max(1, Math.round(3 * span)),
      d2 = Math.round(11 * span) || 2
    const taps = [d1, -d1, d1 * W, -d1 * W, d2, -d2, d2 * W, -d2 * W]
    const cc = Math.cos(s.rot * rad),
      ss = Math.sin(s.rot * rad)
    for (let y = 0, p = 0; y < H; y++) {
      let ry = (H / 2 - y) / f
      for (let x = 0; x < W; x++, p++) {
        let j = p * 4,
          iz = zbuf[p]
        pixels[j + 3] = 255
        if (!iz) {
          pixels[j] = 38
          pixels[j + 1] = 51
          pixels[j + 2] = 69
          continue
        }
        let d = 1 / iz,
          rx = (x - W / 2) / f
        let X = ex + d * (m[0] * rx + m[4] * ry - m[8]),
          Y = ey + d * (m[1] * rx + m[5] * ry - m[9]),
          Z = ez + d * (m[2] * rx + m[6] * ry - m[10])
        let tag = types[p],
          color = colors[p],
          light = shade[p] * stats.lighting
        let occ = 0
        if (!quick && tag !== 2) {
          for (let t = 0; t < 8; t++) {
            let delta = (zbuf[p + taps[t]] - iz) * d * d
            if (delta > 0 && delta < 60)
              occ += Math.min(1, delta / (t < 4 ? 4 : 12)) * (1 - delta / 60)
          }
          light *= 1 - occ * 0.087
        }
        if (Y < floor + 2) {
          let u = X * cc - Z * ss,
            v = X * ss + Z * cc - 114
          let body = X * X * 0.00006 + (Z + 119) * (Z + 119) * 0.0001
          let base = (u * u + v * v) * 0.00026
          light *=
            1 -
            0.54 / (1 + body * body) -
            0.56 / (1 + base * base) -
            0.14 / (1 + (u * u + v * v * 0.1) * 0.00032)
          light *= 1 - 0.10 * sat((X * X + Z * Z) / 120000)
          if (tag === 1) {
            light *= interiorLight(X,Z,render.monitor.routes?.positions,render.monitor.routes?.visit,render.monitor.routes?.control)
            let grid = Math.min(
              Math.abs(X - Math.round(X / 60) * 60),
              Math.abs(Z - Math.round(Z / 60) * 60),
            )
            light *= 1 - 0.095 * sat(1 - grid / (0.25 + (0.9 * d) / f))
          }
        }
        let edge = rx * rx + ry * ry
        light *= 1 - Math.min(.13, .065 * edge)
        if (tag === 6 || tag === 14) light = stats.lighting
        else if (Y>148 && Y<212) {
          const a = sat((Y-148)/37)
          light += .21*stats.lighting*a*a*(3-2*a)
        }
        let r = (color >> 16) * light,
          g = ((color >> 8) & 255) * light,
          b = (color & 255) * light
        if (tag === 2) {
          r = color >> 16
          g = (color >> 8) & 255
          b = color & 255
        }
        if (tag === 3 || tag === 4) {
          let h = tag === 3 ? 0.56 : 0.65
          r += h * 74
          g += h * 36
          b += h * 42
        }
        if (s.light) {
          let D = SAD - (inv[1] * X + inv[5] * Y + inv[9] * Z)
          if (D > 54 && D < 220) {
            let u = ((inv[0] * X + inv[4] * Y + inv[8] * Z) * 100) / D,
              v = (-(inv[2] * X + inv[6] * Y + inv[10] * Z) * 100) / D
            if (
              u >= s.x1 &&
              u <= s.x2 &&
              v >= s.y1 &&
              v <= s.y2 &&
              shadow[Math.round(R * (0.5 - v / 42)) * R + Math.round(R * (0.5 + u / 42))] *
                (D - 0.23) <=
                1
            ) {
              let i = Math.min(59, Math.floor(v < -10 ? v + 20 : v < 10 ? 30 + v * 2 : v + 40))
              if (i >= 0 && u >= s.leaves[i][0] && u <= s.leaves[i][1]) {
                let k =
                  Math.min(Math.abs(u), Math.abs(v)) < Math.max(0.05, (0.48 * d) / f) ? 0.52 : 1
                r = (r * 0.35 + 210) * k
                g = (g * 0.32 + 128) * k
                b = (b * 0.23 + 10) * k
              }
            }
          }
        }
        if (s.laser && X <= mouthX && Y > floor + 2 && tag !== 2) {
          let face = facing[p],
            l = Math.min(
              face === 1 ? 1000 : Math.abs(X - laser.x),
              face === 2 ? 1000 : Math.abs(Y - laser.y),
              face === 3 ? 1000 : Math.abs(Z - laser.z),
            )
          let px = Math.max(0.055, d / f)
          if (l < px * 5) {
            let a = sat(1.22 - l / px),
              glow = 0.55 / (1 + 2 * (l / px) ** 2)
            r = r * (1 - 0.86 * a) + 12 * a
            g += 200 * (a + glow)
            b = b * (1 - 0.45 * a) + 88 * (a + glow)
          }
        }
        pixels[j] = r
        pixels[j + 1] = g
        pixels[j + 2] = b
      }
    }
    ctx.putImageData(im, 0, 0)
  }
  const frustum = new Frustum(), projectionView = new Matrix4()
  function point(p) {
    let v = p.clone().applyMatrix4(camera.matrixWorldInverse)
    return [W / 2 - (f * v.x) / v.z, H / 2 + (f * v.y) / v.z, -v.z]
  }
  // Depth test line segments against the solid model
  function line(a, b, color, width = 1, dash = false, through = false) {
    const segment = clipGuide(a, b, frustum.planes)
    if (!segment) return
    const [x, y, z] = point(segment[0]),
      [u, v, d] = point(segment[1])
    if (!layer.hidden && !through) return gpu.line(x, y, z, u, v, d, color, width, dash)
    let n = Math.min(2500, Math.ceil(Math.hypot(u - x, v - y) / 2)) || 1
    ctx.beginPath()
    ctx.lineWidth = width
    ctx.strokeStyle = color
    let last = false
    for (let j = 0; j <= n; j++) {
      let t = j / n,
        X = x + (u - x) * t,
        Y = y + (v - y) * t,
        D = (1 - t) / z + t / d
      let on = through || D * 1.002 >= zbuf[Math.round(Y) * W + Math.round(X)]
      if (on && last) ctx.lineTo(X, Y)
      else ctx.moveTo(X, Y)
      last = on
    }
    if (dash) ctx.setLineDash([5, 5])
    ctx.stroke()
    ctx.setLineDash([])
  }
  function detectorMarker(x, y, scale, color) {
    ctx.strokeStyle = '#182631'
    ctx.lineWidth = 2 * scale
    ctx.beginPath()
    ctx.arc(x, y, 6 * scale, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(x, y, 4.5 * scale, 0, Math.PI * 2)
    ctx.fill()
  }
  function overlay(s, scale) {
    if (s.laser) {
      const { x, y, z } = laserIntersection(s)
      for (let [a, b] of [
        [vec(-405, y, z), vec(405, y, z)],
        [vec(x, y, 495), vec(x, y, -300)],
        [vec(x, 250, z), vec(x, y, z)],
      ]) {
        line(a, b, '#39ff9320', 4 * scale)
        line(a, b, '#46ff9caa', 1.15 * scale)
      }
    }
    let M = beamFrame(s),
      src = source(s),
      { distance } = measure(s)
    let depth = Math.min(155, distance),
      beam = (x, y, d) => vec((x * d) / 100, 100 - d, (-y * d) / 100).applyMatrix4(M)
    if (s.beam) {
      let rows = aperture(s),
        edges = []
      for (let i = 0; i < rows.length; i++) {
        let [l, r, a, b] = rows[i],
          prev = rows[i - 1],
          next = rows[i + 1]
        for (let [k, x] of [
          [0, l],
          [1, r],
        ]) {
          let start = !prev || prev[3] !== a || prev[k] !== x
          if (start) edges.push([x, a])
          if (!next || next[2] !== b || next[k] !== x) edges.push([x, b])
        }
        line(beam(l, a, depth), beam(l, b, depth), '#ffe29a', 1.2 * scale)
        line(beam(r, a, depth), beam(r, b, depth), '#ffe29a', 1.2 * scale)
        if (!prev || prev[3] !== a)
          line(beam(l, a, depth), beam(r, a, depth), '#ffe29a', 1.2 * scale)
        if (!next || next[2] !== b)
          line(beam(l, b, depth), beam(r, b, depth), '#ffe29a', 1.2 * scale)
      }
      let rays = edges
      if (edges.length > 8) {
        rays = []
        for (let j = 0; j < 8; j++) {
          let angle = (j * Math.PI) / 4,
            proj = ([x, y]) => x * Math.cos(angle) + y * Math.sin(angle)
          let tip = edges.reduce((a, b) => (proj(a) > proj(b) ? a : b))
          if (!rays.includes(tip)) rays.push(tip)
        }
      }
      for (let [x, y] of rays)
        line(beam(x, y, s.cut ? 0 : 53.3), beam(x, y, depth), '#ffcf69aa', scale)
      if (edges.length === 4 && depth > 53.3 && !s.cut) {
        let corners = [edges[0], edges[1], edges[3], edges[2]]
        ctx.fillStyle = '#ffcb5620'
        for (let i = 0; i < 4; i++) {
          let a = corners[i],
            b = corners[(i + 1) % 4]
          const face = clipFace([
            beam(...a, 53.3), beam(...b, 53.3), beam(...b, depth), beam(...a, depth),
          ], frustum.planes)
          if (face.length < 3) continue
          ctx.beginPath()
          for (const vertex of face) {
            const [x, y] = point(vertex)
            ctx.lineTo(x, y)
          }
          ctx.fill()
        }
      }
      line(src, beam(0, 0, 164), '#ffda85', 1.35 * scale, true)
    }
    if (s.objects.chamber) {
      const scan = waterSetup(s)
      const center = scan?.center ?? reference(s, 'chamber')
      const submerged = scan?.submerged
      if (submerged) {
        // The software renderer draws opaque water. Trace the chamber through it.
        const top = center.clone().setY(scan.surface.y)
        line(top, center, '#132839', 3 * scale, false, true)
        line(top, center, '#f7faff', 1.5 * scale, true, true)
        const axis = vec(1, 0, 0).transformDirection(equipment(s, 'chamber'))
        const along = (x) => center.clone().addScaledVector(axis, x)
        line(along(-2), along(15), '#182631', 4 * scale, false, true)
        line(along(2), along(8), '#edf3fb', 2.5 * scale, false, true)
      }
      let [x, y, d] = point(center)
      if (d > 0 && (submerged || !layer.hidden || d * zbuf[Math.round(y) * W + Math.round(x)] > 1.01)) {
        detectorMarker(x, y, scale, '#ffca73')
      }
    }
    const fixed = detectorPosition(s)
    if (fixed && frustum.containsPoint(fixed)) {
      const [x, y] = point(fixed)
      detectorMarker(x, y, scale, '#ce97ff')
    }
    if (s.objects.bb) {
      let [x, y, d] = point(reference(s, 'bb'))
      if (d > 0) {
        ctx.fillStyle = '#253344'
        ctx.strokeStyle = '#f8fafa'
        ctx.lineWidth = scale
        ctx.beginPath()
        ctx.arc(x, y, Math.max(2, (f * 0.45) / d), 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()
      }
    }
    if (s.markers || s.cut) {
      line(src, vec(), '#ffce71', 1.4 * scale, true, true)
      for (let [p, label, c] of [
        [src, 'MV source', '#ffd580'],
        [vec(), 'Isocenter', '#7dfbe9'],
      ]) {
        let [x, y, d] = point(p)
        if (d < 1) continue
        ctx.save()
        ctx.translate(x, y)
        ctx.scale(scale, scale)
        ctx.strokeStyle = c
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(0, 0, 6, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = c
        ctx.beginPath()
        ctx.arc(0, 0, 2, 0, Math.PI * 2)
        ctx.fill()
        ctx.beginPath()
        ctx.moveTo(5, -5)
        ctx.lineTo(32, -28)
        ctx.lineTo(42, -28)
        ctx.stroke()
        ctx.fillStyle = '#0a1727e6'
        ctx.fillRect(42, -41, 87, 26)
        ctx.fillStyle = c
        ctx.font = '600 13px Inter, sans-serif'
        ctx.fillText(label, 50, -23)
        ctx.restore()
      }
    }
  }
  function render(s, cam, m, k, quick, walk) {
    let { clientWidth: w, clientHeight: h } = canvas
    stats.calls = stats.triangles = stats.visible = 0
    stats.textures = layer.hidden ? 0 : 2
    const { width, height, scale } = feedScene ? canvas :
      displaySize(w, h, devicePixelRatio, quick, !layer.hidden, stats.profile)
    size(width, height)
    camera.fov = walk?.fov ?? 33
    camera.aspect = W / H
    camera.far = walk?.department && walk.x >= doorX ? 4200 : 2400
    camera.updateProjectionMatrix()
    f = H / (2 * Math.tan(camera.fov * rad * 0.5))
    if (walk) {
      eye.set(walk.x,walk.y,walk.z)
      camera.rotation.set(walk.pitch,-walk.yaw,0,'YXZ')
    } else {
      const { az, el, dist, target } = cam
      eye.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el))
        .multiplyScalar(dist).add(target)
      camera.lookAt(target)
    }
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(projectionView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
    world = camera.matrixWorld.elements
    stats.shiftMinutes = render.monitor.shiftMinutes
    stats.control = render.monitor.routes?.control
    stats.steps = render.monitor.routes?.positions
    stats.visitor = render.monitor.routes?.visit
    scene.update(s, eye, m, k, stats.door, walk?.department, render.monitor, frustum, walk?.cart)
    // Suppress beam and laser overlays beyond the outer access door.
    const outside = walk?.department && eye.x >= doorX
    if (outside) s = {...s, light:false, laser:false}
    const maskKey = s.light && lightMaskKey(s)
    const sourceView = s.light && beamFrame(s)
      .multiply(new Matrix4().makeTranslation(0, SAD, 0))
      .multiply(new Matrix4().makeRotationX(-Math.PI / 2))
      .invert()
    if (layer.hidden) {
      if (s.light) depthMap(maskKey, sourceView)
      zbuf.fill(0)
      scene.root.traverseVisible((o) => {
        if (o.isMesh && inView(o,frustum)) { stats.visible++; draw(o) }
      })
      paint(s, quick)
    } else {
      ctx.clearRect(0, 0, W, H)
      const area=stats.detail===false ? null : shadowArea(eye,outside,s,m,k,render.monitor)
      gpu.render(s, camera, f, maskKey, sourceView, frustum, area)
    }
    if (feedScene) return
    if (!walk?.department) overlay(s,scale)
    else if (eye.x < mouthX) overlay({...s,beam:false},scale)
    if (!layer.hidden) gpu.flush()
    return camera
  }
  if (!feedScene) {
    // Reuse one small CPU buffer and the existing scene. Capture first so
    // the primary render restores visibility and transforms for the operator.
    let preview, surface
    const feeds = new VaultFeeds((target,pose,s,m,k,monitor,lighting,door) => {
      if (!preview) {
        surface = document.createElement('canvas')
        surface.width = target.width
        surface.height = target.height
        preview = renderer(surface,null,scene)
      }
      Object.assign(preview.stats,{lighting,door})
      preview.monitor = monitor
      preview(s,null,m,k,true,pose)
      target.getContext('2d').drawImage(surface,0,0)
    })
    render.capture = (targets,s,m,k,t) => {
      feeds.update(targets,s,m,k,render.monitor,stats.lighting,stats.door,t)
      stats.feedFrames = feeds.frames
    }
  }
  render.monitor = {}
  render.indicate = scene.indicate
  render.stats = stats
  render.setMode = setMode
  return render
}
