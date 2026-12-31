'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { isNavigationItemActive } from '@/lib/navigation/routes'

export default function SectionTabs({ label, items }: { label: string; items: { href: string; label: string }[] }) {
  const pathname = usePathname()
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const active = ref.current?.querySelector<HTMLElement>('[aria-current="page"]')
    if (ref.current && active) ref.current.scrollLeft += active.getBoundingClientRect().left - ref.current.getBoundingClientRect().left - 20
  }, [pathname])

  if (items.length < 2) return null
  return <nav ref={ref} className="tabs" aria-label={label}>
    <ul>{items.map(item => <li key={item.href}>
      <Link href={item.href} aria-current={isNavigationItemActive(pathname, item.href) ? 'page' : undefined}>{item.label}</Link>
    </li>)}</ul>
  </nav>
}
