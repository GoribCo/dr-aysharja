import { doctorFile, getSpecialityKey, readRequiredData } from '../content/sources'
import { DESIGNS } from '../appearance/designs'
import { assertThemeColor } from '../appearance/specialities'
import type { ContentLanguage, SiteSettings } from '../types'

/** Server-only site configuration; the doctor's site.md owns identity and deployment defaults. */
export function loadSiteConfiguration(): SiteSettings {
  const file = doctorFile('site.md')
  const data = readRequiredData(file)
  const defaultLanguage = data.defaultLanguage ?? 'en'
  if (!['en', 'bn', 'hi'].includes(String(defaultLanguage))) throw new Error(`${file}: defaultLanguage must be en, bn or hi.`)
  const settings = readRequiredData('settings.md')
  // The doctor's own choice is fixed; everyone else follows defaultDesign.
  const design = data.design ?? settings.defaultDesign ?? 'classic'
  const designs: unknown[] = [...DESIGNS, 'dynamic']
  if (!designs.includes(design)) throw new Error(`${data.design === undefined ? 'settings.md: defaultDesign' : `${file}: design`} must be ${designs.join(', ')}.`)
  const theme = data.theme as { brand?: unknown; accent?: unknown } | undefined
  if (theme?.brand !== undefined) assertThemeColor(theme.brand, `${file}: theme.brand`)
  if (theme?.accent !== undefined) assertThemeColor(theme.accent, `${file}: theme.accent`)
  const branding = data.branding as { icon?: unknown } | undefined
  if (branding?.icon && (typeof branding.icon !== 'string' || !branding.icon.startsWith('/') || branding.icon.startsWith('//'))) throw new Error(`${file}: branding.icon must be a local path starting with /.`)
  const measurementId = (data.analytics as { measurementId?: unknown } | undefined)?.measurementId
  if (measurementId !== undefined && (typeof measurementId !== 'string' || !/^G-[A-Z0-9]+$/.test(measurementId))) throw new Error(`${file}: analytics.measurementId must be a valid Google Analytics measurement ID.`)
  return {
    ...data, defaultLanguage, design, speciality: getSpecialityKey(), maker: settings.maker,
    websiteInquiry: data.showWebsiteInquiry === true ? settings.websiteInquiry : undefined,
  } as SiteSettings
}

export function getDefaultLanguage(): ContentLanguage {
  return loadSiteConfiguration().defaultLanguage ?? 'en'
}

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL || loadSiteConfiguration().url || 'http://localhost:3000'
  const url = new URL(configured)
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('site.md: url must use http or https.')
  if (url.search || url.hash || url.username || url.password) throw new Error('site.md: url must not include a query, fragment or credentials.')
  return url.href.replace(/\/$/, '')
}
