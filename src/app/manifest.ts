import type { MetadataRoute } from 'next'
import { loadDoctorIdentity, loadDoctorName, loadSiteSettings } from '@/lib/content/loaders'
import { formatDoctorShortName } from '@/lib/doctor/name'
import { loadSpecialities } from '@/lib/appearance/specialities'
import { getDefaultLanguage } from '@/lib/site/config'
import { BASE_PATH } from '@/lib/site/deployment'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  const site = loadSiteSettings()
  const root = `${BASE_PATH}/`
  return {
    id: root,
    name: loadDoctorName(),
    short_name: site.branding?.shortName || formatDoctorShortName(loadDoctorIdentity()),
    description: site.seo?.defaultDescription,
    lang: getDefaultLanguage(),
    start_url: root,
    scope: root,
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: site.theme?.brand || loadSpecialities()[site.speciality ?? 'other'].brand,
    icons: [
      { src: `${BASE_PATH}${site.branding?.icon || '/icon.svg'}`, sizes: '192x192', type: 'image/svg+xml', purpose: 'any' },
      { src: `${BASE_PATH}${site.branding?.icon || '/icon.svg'}`, sizes: '512x512', type: 'image/svg+xml', purpose: 'maskable' },
    ],
  }
}
