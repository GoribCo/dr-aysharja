import type { MetadataRoute } from 'next'
import { loadDoctorIdentity, loadDoctorName, loadSiteSettings } from '@/lib/content/loaders'
import { formatDoctorShortName } from '@/lib/doctor/name'
import { getDefaultLanguage } from '@/lib/site/config'
import { getAppIcon, getBrandColor } from '@/lib/site/app-icon'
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
    theme_color: getBrandColor(),
    icons: site.branding?.icon
      ? [{ src: getAppIcon(512), sizes: 'any', purpose: 'any' }]
      : [192, 512].flatMap(size => (['any', 'maskable'] as const).map(purpose => ({ src: getAppIcon(size), sizes: `${size}x${size}`, type: 'image/png', purpose }))),
  }
}
