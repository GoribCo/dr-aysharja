'use client'

import Link from 'next/link'
import { useContentLanguage } from '../ContentLanguageProvider'
import { useUiLang } from '../UiLanguageProvider'
import CallButton from '../CallButton'
import SiteCredit from './SiteCredit'
import { text } from '@/lib/content/helpers'
import { navigationLabel, visibleNavigation } from '@/lib/navigation/routes'

export default function SiteFooter() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const home = content?.home
  const links = visibleNavigation(content).flatMap(item => item.children && item.path === '/about/' ? [item.children[0]] : item.children ?? [item])

  return <footer className="site-footer">
    <div className="wrap">
      <div className="site-footer-top">
        <div><strong>{text(home, 'doctorName')}</strong>{text(home, 'consultationDays')}</div>
        <CallButton showNumber className="btn btn-on-band" />
      </div>
      <nav aria-label={t.nav.more}>{links.map(item => <Link key={item.path} href={item.path}>{navigationLabel(item, t)}</Link>)}</nav>
      <SiteCredit />
    </div>
  </footer>
}
