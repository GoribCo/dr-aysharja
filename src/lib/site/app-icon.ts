import { loadSpecialities } from '../appearance/specialities'
import { loadSiteSettings } from '../content/loaders'
import { BASE_PATH } from './deployment'

/** Home-screen icon sizes; iPhones need a PNG and use 180. */
export const APP_ICON_SIZES = [180, 192, 512]

export function getBrandColor(): string {
  const site = loadSiteSettings()
  return site.theme?.brand || loadSpecialities()[site.speciality ?? 'other'].brand
}

/** The doctor's own icon when site.md names one, otherwise a generated one in their brand color. */
export function getAppIcon(size: number): string {
  return `${BASE_PATH}${loadSiteSettings().branding?.icon || `/icons/icon-${size}.png`}`
}
