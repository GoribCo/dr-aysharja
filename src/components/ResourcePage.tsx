'use client'

import Link from 'next/link'
import ResourcePageLayout from './layouts/ResourcePageLayout'
import { useUiLang } from './UiLanguageProvider'
import { useContentLanguage } from './ContentLanguageProvider'
import { navigation, navigationLabel } from '@/lib/navigation/routes'
import type { ResourcePage as ResourcePageKind } from '@/lib/types'

export default function ResourcePage({ page }: { page: ResourcePageKind }) {
  const { t } = useUiLang()
  const { content: doctorContent } = useContentLanguage()
  const content = doctorContent?.resources[page]
  if (!content) return <ResourcePageLayout title={t.nav[page]} intro=""><p>{t.common.unavailable}</p></ResourcePageLayout>

  const link = (href?: string) => {
    const item = navigation.primary.flatMap(entry => entry.children ?? [entry]).find(entry => entry.path === href)
    return href && <p className="mt-3"><Link className="link" href={href}>{item ? navigationLabel(item, t) : t.nav.contact}</Link></p>
  }
  return <ResourcePageLayout title={t.nav[page]} intro={content.intro}>
    {page === 'faq'
      ? <div className="max-w-3xl">{content.sections.map(section => <details key={section.title} className="answer">
          <summary>{section.title}</summary><div><p>{section.body}</p>{link(section.href)}</div>
        </details>)}</div>
      : <div className="rows">{content.sections.map(section => <section key={section.title}>
          <h2>{section.title}</h2><div className="copy"><p>{section.body}</p>{link(section.href)}</div>
        </section>)}</div>}
  </ResourcePageLayout>
}
