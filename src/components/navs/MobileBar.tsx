'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import CallButton from '@/components/CallButton'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { headerNavigation, isGroupActive, isNavigationItemActive, navigationLabel, visibleNavigation } from '@/lib/navigation/routes'

export default function MobileBar() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const bar = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const outside = (event: MouseEvent) => { if (!bar.current?.contains(event.target as Node)) setOpen(false) }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); toggle.current?.focus() } }
    document.addEventListener('mousedown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('mousedown', outside); document.removeEventListener('keydown', escape) }
  }, [open])

  const tabs = headerNavigation(content, t).filter(item => item.path !== '/contact/')
  const more = visibleNavigation(content).flatMap(item => item.children ?? [item]).filter(item => !tabs.some(tab => tab.path === item.path))

  return <nav ref={bar} className="mobile-bar" aria-label={t.nav.more}>
    {open && <div id="more-menu" className="more-menu">
      {more.map(item => <Link key={item.path} href={item.path} onClick={() => setOpen(false)}
        aria-current={isNavigationItemActive(pathname, item.path) ? 'page' : undefined}>{navigationLabel(item, t)}</Link>)}
    </div>}
    <div className="mobile-bar-inner">
      {tabs.map(item => <Link key={item.path} href={item.path} className="tab"
        aria-current={isGroupActive(pathname, item.path) ? 'page' : undefined}>{item.label}</Link>)}
      <button ref={toggle} type="button" className="tab" aria-expanded={open} aria-controls="more-menu" onClick={() => setOpen(value => !value)}>{t.nav.more}</button>
      <CallButton />
    </div>
  </nav>
}
