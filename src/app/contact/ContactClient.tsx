'use client'

import ReactMarkdown from 'react-markdown'
import ChamberDetails from '@/components/ChamberDetails'
import { PhoneIcon } from '@/components/Icons'
import PageHeader from '@/components/layouts/PageHeader'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { formatPhone, normalizePhone } from '@/lib/doctor/appointments'

export default function ContactClient() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const contact = content?.contact
  const site = content?.site
  const phone = normalizePhone(site?.contact?.phone) ?? normalizePhone(site?.appointment?.phone)
  const whatsapp = normalizePhone(site?.contact?.whatsapp)?.replace('+', '')
  const email = site?.contact?.email

  if (!contact?.isVisible) return <><PageHeader title={t.nav.contact} /><div className="wrap page-body"><p>{t.common.unavailable}</p></div></>

  return <>
    <PageHeader title={contact.title || t.nav.contact} intro={contact.description} />
    <div className="wrap page-body grid gap-14">
      <div>
        <div className="copy mb-6"><ReactMarkdown>{contact.content}</ReactMarkdown></div>
        <div className="flex flex-wrap gap-3">
          {phone && <a href={`tel:${phone}`} className="btn"><PhoneIcon />{formatPhone(phone)}</a>}
          {whatsapp && <a href={`https://wa.me/${whatsapp}`} className="btn btn-quiet">WhatsApp</a>}
          {email && <a href={`mailto:${email}`} className="btn btn-quiet">{t.doctor.email}</a>}
        </div>
      </div>
      <ChamberDetails chamber={contact.chambers?.[0]} site={site} />
    </div>
  </>
}
