'use client'

import ReactMarkdown from 'react-markdown'
import PageHeader from '@/components/layouts/PageHeader'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'

export default function ServicesClient() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const section = content?.services
  const services = content?.servicesList ?? []

  if (!section?.isVisible) return <><PageHeader title={t.nav.services} /><div className="wrap page-body"><p>{t.common.unavailable}</p></div></>

  return <>
    <PageHeader title={section.title} intro={section.description} />
    <div className="wrap page-body">
      {section.content.trim() && <div className="copy mb-8"><ReactMarkdown>{section.content}</ReactMarkdown></div>}
      {!services.length && <p>{t.common.unavailable}</p>}
      <div className="rows service-rows">
        {services.map(service => <article key={service.id} id={service.id}>
          <div><h2>{service.title}</h2><p className="mt-2">{service.shortDescription}</p></div>
          {service.content.trim() && <div className="copy"><h3 className="sr-only">{t.doctor.discussHeading}</h3><ReactMarkdown>{service.content}</ReactMarkdown></div>}
        </article>)}
      </div>
    </div>
  </>
}
