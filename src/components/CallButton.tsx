'use client'

import Link from 'next/link'
import { useContentLanguage } from './ContentLanguageProvider'
import { useUiLang } from './UiLanguageProvider'
import { NavIcon, PhoneIcon } from './Icons'
import { formatPhone, getAppointmentAction } from '@/lib/doctor/appointments'

/** Calls the chamber; doctors who only take online bookings get that link, others the Appointment page. */
export default function CallButton({ label, showNumber = false, className = 'btn' }: { label?: string; showNumber?: boolean; className?: string }) {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const { phone, url } = getAppointmentAction(content?.site.appointment ?? {})
  if (phone) return <a href={`tel:${phone}`} className={className}><PhoneIcon />{showNumber ? formatPhone(phone) : label ?? t.doctor.call}</a>
  if (url) return <a href={url} className={className}><NavIcon path="/appointment/" />{t.doctor.onlineBooking}</a>
  return <Link href="/appointment/" className={className}><NavIcon path="/appointment/" />{t.nav.appointment}</Link>
}
