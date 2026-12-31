'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { BackIcon } from '@/components/Icons'
import SettingsDrawer from '@/components/SettingsDrawer'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { text } from '@/lib/content/helpers'
import { UI_LANGUAGES } from '@/lib/i18n/translations'
import { currentScreen, headerNavigation, isGroupActive } from '@/lib/navigation/routes'

export default function SiteHeader() {
  const { lang, availableLangs, setLang, content } = useContentLanguage()
  const { t } = useUiLang()
  const pathname = usePathname()
  const router = useRouter()
  const screen = currentScreen(pathname, t)
  // Pages opened on this visit, so "back" never leaves the site.
  const trail = useRef<string[]>([])
  useEffect(() => {
    const pages = trail.current
    if (pages.at(-2) === pathname) pages.pop()
    else if (pages.at(-1) !== pathname) pages.push(pathname)
  }, [pathname])
  const next = availableLangs[(availableLangs.indexOf(lang) + 1) % availableLangs.length]
  const nextName = UI_LANGUAGES.find(item => item.code === next)?.nativeName

  return <header className="site-header" data-inner={Boolean(screen)}>
    <div className="wrap site-header-inner">
      {screen?.parent && <Link href={screen.parent} className="icon-btn app-back" aria-label={t.common.back} onClick={event => {
        if (trail.current.length < 2) return
        event.preventDefault()
        router.back()
      }}><BackIcon /></Link>}
      {screen && <span className="app-title" aria-hidden="true">{screen.title || text(content?.home, 'doctorName')}</span>}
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
