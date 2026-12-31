'use client'

import PageHeader from './PageHeader'
import SectionTabs from '../navs/SectionTabs'
import { useContentLanguage } from '../ContentLanguageProvider'
import { useUiLang } from '../UiLanguageProvider'

const pages = ['profile', 'qualifications', 'experience', 'awards', 'memberships', 'publications'] as const
export type AboutPageKey = typeof pages[number]

export default function AboutPageLayout({ page, title, intro, header, children }: {
  page: AboutPageKey
  title: string
  intro?: string
  header?: React.ReactNode
  children: React.ReactNode
}) {
  const { t } = useUiLang()
  const { content } = useContentLanguage()

  return <>
    {header ?? <PageHeader title={title} intro={intro} />}
    <div className="wrap">
      <SectionTabs label={t.nav.about} items={pages.filter(key => key === page || content?.[key]?.isVisible)
        .map(key => ({ href: `/${key}/`, label: t.nav[key] }))} />
      <div className="page-body">{children}</div>
    </div>
  </>
}
