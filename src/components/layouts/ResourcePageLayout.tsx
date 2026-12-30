'use client'

import PageHeader from './PageHeader'
import SectionTabs from '../navs/SectionTabs'
import { useUiLang } from '../UiLanguageProvider'
import { useContentLanguage } from '../ContentLanguageProvider'

export default function ResourcePageLayout({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  const { t } = useUiLang()
  const { content } = useContentLanguage()
  const items = [
    { key: 'faq', label: t.nav.faqShort }, { key: 'help', label: t.nav.help },
    { key: 'privacy', label: t.nav.privacyShort }, { key: 'terms', label: t.nav.termsShort },
  ] as const
  return <>
    <PageHeader title={title} intro={intro} />
    <div className="wrap">
      <SectionTabs label={t.nav.resources} items={[
        ...items.filter(({ key }) => content?.resources[key]).map(({ key, label }) => ({ href: `/${key}/`, label })),
        { href: '/settings/', label: t.nav.settings },
      ]} />
      <div className="page-body">{children}</div>
    </div>
  </>
}
