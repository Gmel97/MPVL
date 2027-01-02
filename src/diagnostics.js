export function summary(samples) {
  if (!samples.length) return 'Move camera to sample'
  const sorted = [...samples].sort((a,b) => a-b)
  const mean = samples.reduce((a,b) => a+b,0) / samples.length
  const pct = p => sorted[Math.ceil(p * sorted.length)-1].toFixed(1)
  return (1000/mean).toFixed(1) + ' FPS · ' + mean.toFixed(1) + ' ms avg\nP95 / P99  ' + pct(.95) + ' / ' + pct(.99) + ' ms'
}

export function diagnostics(scene, stats, invalidate) {
  const el = id => document.getElementById(id)
  const panel = el('studio'), output = el('stats')
  let previous, idle, frames = 0, last = 0
  const samples = []
  function reset() {
    samples.length = frames = last = 0
    previous = undefined
    clearTimeout(idle)
    stats.enabled = el('diagnostics').checked && !panel.hidden
    output.hidden = !stats.enabled
    invalidate()
  }
  el('tools').onclick = () => {
    panel.hidden = !panel.hidden
    el('tools').setAttribute('aria-expanded', !panel.hidden)
    reset()
  }
  el('surfaceDetail').onchange=e=>{ stats.detail=e.target.checked; reset() }
  el('profile').onchange = e => { stats.profile = e.target.value; reset() }
  el('diagnostics').onchange = reset
  el('rendererMode').addEventListener('change', reset)
  return (t, cpu) => {
    if (!stats.enabled) return
    frames++
    if (t > previous && t - previous < 500) samples.push(t - previous)
    if (samples.length > 120) samples.shift()
    previous = t
    function paint(state) {
      const hardware = stats.textures
      output.textContent = [
        scene.dataset.renderer + ' · ' + stats.profile + ' · ' + scene.width + '×' + scene.height,
        state + ' · ' + frames + ' frames', summary(samples),
        'CPU draw  ' + cpu.toFixed(1) + ' ms',
        'GPU       ' + (stats.gpu == null ? '—' : stats.gpu.toFixed(1) + ' ms'),
        stats.calls + (hardware ? ' calls' : ' batches') + ' · ' + stats.triangles + ' triangles',
        stats.visible + ' meshes · ' + stats.geometries + ' geometries',
        stats.textures + ' textures' + (hardware ? ' · ~' + (stats.bytes / 1048576).toFixed(1) + ' MiB GPU*' : ''),
        ...(stats.feedFrames ? ['Vault cameras · '+stats.feedFrames+' views drawn (CPU)'] : []),
        ...(hardware ? ['* Mesh buffers + depth maps'] : []),
      ].join('\n')
    }
    if (!last || t - last > 200) { paint('Active'); last = t }
    clearTimeout(idle)
    idle = setTimeout(() => paint('Idle'), 500)
  }
}
