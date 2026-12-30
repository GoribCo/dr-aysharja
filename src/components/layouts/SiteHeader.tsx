'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import SettingsDrawer from '@/components/SettingsDrawer'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { text } from '@/lib/content/helpers'
import { UI_LANGUAGES } from '@/lib/i18n/translations'
import { headerNavigation, isGroupActive } from '@/lib/navigation/routes'

export default function SiteHeader() {
  const { lang, availableLangs, setLang, content } = useContentLanguage()
  const { t } = useUiLang()
  const pathname = usePathname()
  const next = availableLangs[(availableLangs.indexOf(lang) + 1) % availableLangs.length]
  const nextName = UI_LANGUAGES.find(item => item.code === next)?.nativeName

  return <header className="site-header" data-home={pathname === '/'}>
    <div className="wrap site-header-inner">
      <Link href="/" className="site-name">
        <strong>{text(content?.home, 'doctorName')}</strong>
        <small>{text(content?.profile, 'designation')}</small>
      </Link>
      <nav className="site-nav" aria-label={t.nav.home}>
        {headerNavigation(content, t).map(item => <Link key={item.path} href={item.path}
          aria-current={isGroupActive(pathname, item.path) ? 'page' : undefined}>{item.label}</Link>)}
      </nav>
      {next !== lang && <button type="button" className="lang-switch" lang={next} onClick={() => setLang(next)}>{nextName}</button>}
      <SettingsDrawer />
      <Link href="/appointment/" className="btn">{t.nav.appointment}</Link>
    </div>
  </header>
}
