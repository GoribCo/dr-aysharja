'use client'

import Link from 'next/link'
import { useContentLanguage } from '../ContentLanguageProvider'
import { useUiLang } from '../UiLanguageProvider'
import CallButton from '../CallButton'
import { text } from '@/lib/content/helpers'
import { navigationLabel, visibleNavigation } from '@/lib/navigation/routes'

export default function SiteFooter() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const home = content?.home
  const { maker, repository } = content?.site ?? {}
  const links = visibleNavigation(content).flatMap(item => item.children && item.path === '/about/' ? [item.children[0]] : item.children ?? [item])

  return <footer className="site-footer">
    <div className="wrap">
      <div className="site-footer-top">
        <div><strong>{text(home, 'doctorName')}</strong>{text(home, 'consultationDays')}</div>
        <CallButton showNumber className="btn btn-on-band" />
      </div>
      <nav aria-label={t.nav.more}>{links.map(item => <Link key={item.path} href={item.path}>{navigationLabel(item, t)}</Link>)}</nav>
      {(maker || repository) && <p className="site-credit">© {new Date().getFullYear()}{' '}
        {maker && <a href={maker.url} target="_blank" rel="noopener">{maker.name}</a>}
        {maker && repository && ', '}
        {repository && <a href={repository} target="_blank" rel="noopener">GitHub</a>}
      </p>}
    </div>
  </footer>
}
