import fs from 'node:fs'
import { contentPath, readRequiredData } from '../content/sources'
import type { SpecialityTheme } from '../types'

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map(start => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Both theme colors sit behind white text, so they must reach WCAG AA contrast. */
export function assertThemeColor(value: unknown, location: string): asserts value is string {
  if (typeof value !== 'string' || !/^#[\da-f]{6}$/i.test(value)) throw new Error(`${location} must be a quoted six-digit hex color.`)
  if (1.05 / (luminance(value) + 0.05) < 4.5) throw new Error(`${location}: ${value} is too light for white text. Choose a darker color.`)
}

/** Read on the server; pass the result to SpecialityProvider for browser use. */
export function loadSpecialities(): Record<string, SpecialityTheme> {
  const root = contentPath('specialities')
  const keys = fs.readdirSync(root).filter(name => fs.existsSync(contentPath('specialities', name, 'speciality.md'))).sort()
  return Object.fromEntries(keys.map(key => {
    const file = `specialities/${key}/speciality.md`
    const { brand, accent, icon, problemFinder, labels } = readRequiredData(file)
    assertThemeColor(brand, `${file}: brand`)
    assertThemeColor(accent, `${file}: accent`)
    if (typeof icon !== 'string' || !icon) throw new Error(`${file}: icon must be text.`)
    if (problemFinder !== 'body-map' && problemFinder !== 'list') throw new Error(`${file}: problemFinder must be body-map or list.`)
    for (const lang of ['en', 'bn', 'hi']) {
      const label = (labels as Record<string, unknown> | undefined)?.[lang]
      if (typeof label !== 'string' || !label.trim()) throw new Error(`${file}: labels.${lang} must be text.`)
    }
    return [key, { brand, accent, icon, problemFinder, labels } as SpecialityTheme]
  }))
}
