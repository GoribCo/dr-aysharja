import test from 'node:test'
import assert from 'node:assert/strict'
import { splitByBodyPoint } from './body-map'
import { loadDoctorServices } from '../content/loaders'
import type { DoctorService } from '../types'

const service = (id: string, bodyPoint?: DoctorService['bodyPoint']): DoctorService =>
  ({ id, bodyPoint, title: id, shortDescription: '', content: '', isVisible: true })

test('body points are ordered top to bottom and no service is lost', () => {
  const { mapped, others } = splitByBodyPoint([service('a', 'knee'), service('b', 'shoulder'), service('c', 'knee'), service('d')])
  assert.deepEqual(mapped.map(item => item.point), ['shoulder', 'knee'])
  assert.deepEqual(others.map(item => item.id), ['c', 'd'])
})

test('both languages place the same orthopaedic services on the figure', () => {
  const points = (lang: 'en' | 'bn') => splitByBodyPoint(loadDoctorServices(lang)).mapped.map(({ point, service }) => [point, service.id])
  assert.equal(points('en').length, 6)
  assert.deepEqual(points('en'), points('bn'))
})
