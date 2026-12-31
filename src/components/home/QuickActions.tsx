'use client'

import Link from 'next/link'
import { NavIcon } from '../Icons'
import { useUiLang } from '../UiLanguageProvider'
import { getMapLink, normalizePhone } from '@/lib/doctor/appointments'
import type { DoctorContent } from '@/lib/types'

/** Phone home screen shortcuts, shown under the doctor's name in every design. */
export default function QuickActions({ content }: { content: DoctorContent }) {
  const { t } = useUiLang()
  const whatsapp = normalizePhone(content.site.contact?.whatsapp)?.replace('+', '')
  const map = getMapLink(content.appointment?.chambers?.[0], content.site)
  return <div className="quick-actions wrap">
    {content.appointment?.isVisible && <Link href="/appointment/"><NavIcon path="/appointment/" />{t.nav.appointment}</Link>}
    {map && <a href={map} target="_blank" rel="noopener noreferrer"><NavIcon path="map" />{t.doctor.map}</a>}
    {whatsapp && <a href={`https://wa.me/${whatsapp}`}><NavIcon path="chat" />WhatsApp</a>}
  </div>
}
