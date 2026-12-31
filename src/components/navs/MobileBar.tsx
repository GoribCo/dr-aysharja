'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import CallButton from '@/components/CallButton'
import Sheet from '@/components/Sheet'
import { NavIcon } from '@/components/Icons'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import SiteCredit from '@/components/layouts/SiteCredit'
import { isGroupActive, isNavigationItemActive, mobileMoreNavigation, mobileTabs, navigationLabel } from '@/lib/navigation/routes'

/** The phone's app-style tab bar: main pages around the call button, everything else in the "More" sheet. */
export default function MobileBar() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const pathname = usePathname()
  const tabs = mobileTabs(content, t).map(item => <Link key={item.path} href={item.path} className="tab"
    aria-current={isGroupActive(pathname, item.path) ? 'page' : undefined}><NavIcon path={item.path} />{item.label}</Link>)
  const more = mobileMoreNavigation(content)

  return <nav className="mobile-bar" aria-label={t.nav.home}>
    <div className="mobile-bar-inner">
      {tabs.slice(0, 2)}
      <CallButton className="tab tab-call" />
      {tabs.slice(2)}
      <Sheet id="more-menu" title={t.nav.more}
        trigger={(open, show) => <button type="button" className="tab" aria-haspopup="dialog" aria-expanded={open} aria-controls="more-menu"
          data-active={more.some(item => isNavigationItemActive(pathname, item.path))} onClick={show}><NavIcon path="more" />{t.nav.more}</button>}>
        {close => <>
          <div className="app-grid">{more.map(item => <Link key={item.path} href={item.path} onClick={close}
            aria-current={isNavigationItemActive(pathname, item.path) ? 'page' : undefined}><NavIcon path={item.path} />{navigationLabel(item, t)}</Link>)}</div>
          <SiteCredit />
        </>}
      </Sheet>
    </div>
  </nav>
}
