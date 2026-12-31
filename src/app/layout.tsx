import { BASE_PATH, preferenceKey } from '@/lib/site/deployment'
import { getAppIcon } from '@/lib/site/app-icon'
import { getDefaultLanguage, getSiteUrl } from '@/lib/site/config'
import type { Metadata, Viewport } from 'next'
import type { CSSProperties } from 'react'
import { Anek_Bangla, Baloo_Da_2 } from 'next/font/google'
import './globals.css'
import ThemeProvider from '@/components/ThemeProvider'
import FontSizeProvider from '@/components/FontSizeProvider'
import UiLanguageProvider from '@/components/UiLanguageProvider'
import SpecialityProvider from '@/components/SpecialityProvider'
import { DESIGNS, designPickerScript } from '@/lib/appearance/designs'
import { loadSpecialities } from '@/lib/appearance/specialities'
import ContentLanguageProvider from '@/components/ContentLanguageProvider'
import MobileBar from '@/components/navs/MobileBar'
import ServiceWorkerRegistrar from '@/components/ServiceWorkerRegistrar'
import SiteFooter from '@/components/layouts/SiteFooter'
import SiteHeader from '@/components/layouts/SiteHeader'
import SignAside from '@/components/layouts/SignAside'
import { loadDoctorContentByLanguage, loadSiteSettings } from '@/lib/content/loaders'
import { loadDoctorName } from '@/lib/content/loaders'
import Script from 'next/script'

type RootLayoutProps = {
  children: React.ReactNode
}

// One family per design covers Bengali and Latin, so both languages share the same look.
// Not preloaded: a page uses one of them, and preloading would download all.
const siteFont = Anek_Bangla({
  subsets: ['bengali', 'latin'],
  variable: '--font-classic',
  display: 'swap',
  preload: false,
})
const signFont = Baloo_Da_2({
  subsets: ['bengali', 'latin'],
  variable: '--font-signboard',
  display: 'swap',
  preload: false,
})

export async function generateMetadata(): Promise<Metadata> {
  const doctorName = loadDoctorName();
  const site = loadSiteSettings()
  const SITE_URL = getSiteUrl()
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: doctorName,
    icons: {
      icon: `${BASE_PATH}${site.branding?.icon || '/icon.svg'}`,
      apple: getAppIcon(180),
    },
    title: {
      default: `${doctorName} - Professional Profile`,
      template: `%s | ${doctorName}`,
    },
    description: site.seo?.defaultDescription,
    keywords: ['doctor', 'medical', doctorName],
    authors: [{ name: doctorName }],
    creator: doctorName,
    openGraph: {
      title: `${doctorName} - Professional Profile`,
      description: site.seo?.defaultDescription,
      url: SITE_URL,
      siteName: doctorName,
      locale: { en: 'en_US', bn: 'bn_BD', hi: 'hi_IN' }[getDefaultLanguage()],
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${doctorName} - Professional Profile`,
      description: site.seo?.defaultDescription,
    },
    alternates: {
      canonical: SITE_URL,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  }
}

export function generateViewport(): Viewport {
  return {
    width: 'device-width',
    initialScale: 1,
    // Lets the app bar and tab bar reach the edges of phones with a notch.
    viewportFit: 'cover',
    themeColor: [
      { media: '(prefers-color-scheme: light)', color: '#ffffff' },
      { media: '(prefers-color-scheme: dark)', color: '#0c1118' },
    ],
  }
}

export default function RootLayout({
  children,
}: RootLayoutProps) {
  const contentByLanguage = loadDoctorContentByLanguage()
  const site = loadSiteSettings()
  const defaultLanguage = getDefaultLanguage()
  const gaMeasurementId = site.analytics?.measurementId
  const specialities = loadSpecialities()
  const defaultSpeciality = site.speciality ?? 'other'
  const colors = { ...specialities[defaultSpeciality], ...site.theme }
  const specialityConfiguration = { specialities, defaultSpeciality, override: site.theme }

  return (
    <html lang={defaultLanguage} data-design={site.design === 'dynamic' ? DESIGNS[0] : site.design} className={`${siteFont.variable} ${signFont.variable}`} style={{ '--site-brand': colors.brand, '--site-accent': colors.accent } as CSSProperties} suppressHydrationWarning>
      <head>
        {site.design === 'dynamic' && <script dangerouslySetInnerHTML={{ __html: designPickerScript(preferenceKey('design')) }} />}
        <link rel="manifest" href={`${BASE_PATH}/manifest.webmanifest`} />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <FontSizeProvider>
          <ContentLanguageProvider contentByLanguage={contentByLanguage} defaultLanguage={defaultLanguage}>
            <SpecialityProvider configuration={specialityConfiguration}>
              <UiLanguageProvider>
                <ServiceWorkerRegistrar />
                <SiteHeader />
                <div className="page-shell">
                  <SignAside />
                  <main>{children}</main>
                </div>
                <SiteFooter />
                <MobileBar />
              </UiLanguageProvider>
            </SpecialityProvider>
          </ContentLanguageProvider>
          </FontSizeProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
