import test from 'node:test'
import assert from 'node:assert/strict'
import { walkMode } from '../src/walk.js'
import { initial } from '../src/geometry.js'

// Exercise the actual station, dialog, focus and movement event handlers.
// Real browser checks still cover the browser's user-activation policy.
test('Stations borrow mouse lock, preserve drag mode and respect a deliberate release', t => {
  const elements = new Map()
  const el = id => {
    if (!elements.has(id)) elements.set(id,{
      value:id === 'layout' ? 'adws' : '70', classList:{toggle(){},contains(){return false}},
      querySelectorAll:()=>[], closest:()=>({}), setAttribute(){}, focus(){},
    })
    return elements.get(id)
  }
  const canvas = el('scene')
  const doc = Object.assign(new EventTarget(),{
    body:el('body'), getElementById:el, querySelectorAll:()=>[], querySelector:()=>null,
    hasFocus:()=>true, pointerLockElement:null,
  })
  function lock(target) {
    doc.pointerLockElement = target
    doc.dispatchEvent(new Event('pointerlockchange'))
  }
  canvas.requestPointerLock = () => lock(canvas)
  doc.exitPointerLock = () => lock(null)
  globalThis.document = doc
  globalThis.window = new EventTarget()
  t.after(()=>{ delete globalThis.document; delete globalThis.window })
  const walk = walkMode(canvas,initial,()=>{})
  walk.department(true)
  walk.hold('pendant')
  walk.hold('')
  assert.equal(doc.pointerLockElement,null)
  lock(canvas)
  for (const id of ['pendant','rack','bench','console']) {
    walk.hold(id)
    assert.equal(doc.pointerLockElement,null)
    walk.suspend()
    walk.resume()
    assert.equal(doc.pointerLockElement,null)
    walk.hold('')
    assert.equal(doc.pointerLockElement,canvas)
  }
  walk.suspend()
  walk.resume()
  assert.equal(doc.pointerLockElement,canvas)
  walk.hold('bench')
  window.dispatchEvent(new Event('blur'))
  walk.hold('')
  assert.equal(doc.pointerLockElement,null)

  const move = () => doc.dispatchEvent(Object.assign(new Event('keydown'),{key:'w'}))
  lock(canvas)
  walk.hold('pendant')
  const request = canvas.requestPointerLock
  canvas.requestPointerLock = () => { throw new Error('Activation required') }
  walk.hold('')
  assert.equal(doc.pointerLockElement,null)
  canvas.requestPointerLock = request
  move()
  assert.equal(doc.pointerLockElement,canvas)
  doc.exitPointerLock()
  move()
  assert.equal(doc.pointerLockElement,null)
  lock(canvas)
  walk.hold('console')
  walk.hold('',false)
  walk.department(false)
  move()
  assert.equal(doc.pointerLockElement,null)
})
