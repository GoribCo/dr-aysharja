import test from 'node:test'
import assert from 'node:assert/strict'
import { currentScreen, mobileMoreNavigation, mobileTabs, navigation } from './routes'
import { translations } from '../i18n/translations'

test('every page is reachable on a phone: by tab, from the profile, or in the More sheet', () => {
  const about = navigation.primary.find(item => item.path === '/about/')!.children!
  const reachable = [...mobileTabs(null, translations.en), ...about, ...mobileMoreNavigation(null)].map(item => item.path)
  for (const item of navigation.primary.flatMap(entry => entry.children ?? [entry])) assert.ok(reachable.includes(item.path), item.path)
})

test('back leads to the page above, and tabs have no back button', () => {
  assert.equal(currentScreen('/', translations.en), null)
  assert.deepEqual(currentScreen('/services/', translations.en), { title: 'Services', parent: null })
  assert.deepEqual(currentScreen('/awards/', translations.en), { title: 'Awards', parent: '/profile/' })
  assert.deepEqual(currentScreen('/contact', translations.en), { title: 'Contact', parent: '/' })
})
