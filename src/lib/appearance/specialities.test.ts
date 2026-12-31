import test from 'node:test'
import assert from 'node:assert/strict'
import { assertThemeColor, loadSpecialities } from './specialities'

test('every speciality folder has readable colors, a finder and translated labels', () => {
  const specialities = loadSpecialities()
  assert.ok(Object.keys(specialities).length >= 9)
  assert.equal(specialities.orthopaedic.problemFinder, 'body-map')
  assert.equal(specialities.dental.problemFinder, 'list')
  for (const speciality of Object.values(specialities)) assert.ok(speciality.labels.en && speciality.labels.bn && speciality.labels.hi)
})

test('malformed colors and colors too light for white text are rejected with their location', () => {
  assert.doesNotThrow(() => assertThemeColor('#17324f', 'x'))
  assert.throws(() => assertThemeColor('navy', 'site.md: theme.brand'), /site.md: theme.brand must be/)
  assert.throws(() => assertThemeColor('#f59e0b', 'site.md: theme.accent'), /too light for white text/)
})
