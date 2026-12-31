'use client'

import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { useUiLang } from './UiLanguageProvider'
import { useContentLanguage } from './ContentLanguageProvider'
import AboutPageLayout, { type AboutPageKey } from './layouts/AboutPageLayout'

interface ContentPageProps {
  sectionKey: Exclude<AboutPageKey, 'profile'>
  title: string
}

export default function ContentPage({ sectionKey, title }: ContentPageProps) {
  const { t } = useUiLang()
  const { content } = useContentLanguage()
  const section = content?.[sectionKey]

  return <AboutPageLayout page={sectionKey} title={section?.title || t.nav[sectionKey] || title} intro={section?.description}>
    {section?.isVisible
      ? <div className="copy"><ReactMarkdown remarkPlugins={[remarkGfm]}>{section.content}</ReactMarkdown></div>
      : <p>{t.common.unavailable}</p>}
  </AboutPageLayout>
}
