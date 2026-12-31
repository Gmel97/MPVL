// The four direction keys use the same order as walk.step. Escape, arrows
// and browser modifier shortcuts remain available with every layout.
export function keyMap(layout) {
  const value = layout.toLowerCase()
  if (!/^[a-z0-9]{6}$/.test(value) || new Set(value).size !== 6) return null
  const [left,right,forward,back,crouch,interact] = value
  return {move:[left,right,forward,back],crouch,interact,
    label:(forward+left+back+right).toUpperCase()}
}

export function walkKeys(stop) {
  const el = id => document.getElementById(id)
  const layout = el('layout')
  const fields = [...el('customKeys').querySelectorAll('input')]
  let map = keyMap('adwsce')
  function apply() {
    stop()
    const custom = layout.value === 'custom'
    el('customKeys').hidden = !custom
    const next = keyMap(custom ? fields.map(f=>f.value).join('') : layout.value+'ce')
    el('keyStatus').textContent = next ? 'Changes apply for this session.' :
      'Use six different letters or digits. Your last valid keys are still active.'
    if (!next) return
    map = next
    el('walkKeys').textContent = map.label
    const interact = map.interact.toUpperCase()
    for (const node of document.querySelectorAll('.stationTarget kbd, #actionKey')) node.textContent = interact
    el('stance').title = 'Toggle crouch (' + map.crouch.toUpperCase() + ')'
    if (document.body.classList.contains('department'))
      el('scene').setAttribute('aria-label','Department. Walk or select a station on the map. Press '+interact+' to interact.')
  }
  layout.onchange = apply
  for (const f of fields) {
    f.onfocus = () => f.select()
    f.oninput = apply
  }
  apply()
  return () => map
}
