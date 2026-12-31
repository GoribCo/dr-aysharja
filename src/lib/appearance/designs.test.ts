import test from 'node:test'
import assert from 'node:assert/strict'
import { DESIGNS, designPickerScript } from './designs'

function load(localStorage: { getItem(key: string): string | null; setItem(key: string, value: string): void }) {
  let design = ''
  const document = { documentElement: { setAttribute: (_: string, value: string) => { design = value } } }
  new Function('document', 'localStorage', designPickerScript('site:design'))(document, localStorage)
  return design
}

test('a dynamic site moves to the next design on every page load', () => {
  const saved = new Map<string, string>()
  const storage = { getItem: (key: string) => saved.get(key) ?? null, setItem: (key: string, value: string) => { saved.set(key, value) } }
  const first = DESIGNS.indexOf(load(storage) as typeof DESIGNS[number])
  assert.ok(first >= 0)
  for (let i = 1; i <= DESIGNS.length * 2; i++) assert.equal(load(storage), DESIGNS[(first + i) % DESIGNS.length])
})

test('a design is still shown when the browser blocks storage', () => {
  const blocked = () => { throw new Error('blocked') }
  assert.ok(DESIGNS.includes(load({ getItem: blocked, setItem: blocked }) as typeof DESIGNS[number]))
})
