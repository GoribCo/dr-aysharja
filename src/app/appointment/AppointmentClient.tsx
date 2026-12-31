'use client'

import ReactMarkdown from 'react-markdown'
import ChamberDetails from '@/components/ChamberDetails'
import { PhoneIcon } from '@/components/Icons'
import PageHeader from '@/components/layouts/PageHeader'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { formatPhone, getAppointmentAction } from '@/lib/doctor/appointments'

export default function AppointmentClient() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const appointment = content?.appointment
  const { phone, url } = getAppointmentAction(content?.site.appointment ?? {})

  if (!appointment?.isVisible) return <><PageHeader title={t.nav.appointment} /><div className="wrap page-body"><p>{t.common.unavailable}</p></div></>

  return <>
    <PageHeader title={appointment.title || t.doctor.bookAppointment} intro={appointment.description} />
    <div className="wrap page-body grid gap-14">
      <div className="two-col">
        <section aria-labelledby="booking-title">
          <h2 id="booking-title">{phone ? t.doctor.phoneBookingHeading : t.doctor.onlineBooking}</h2>
          {phone && <>
            <p className="mt-3">{t.doctor.phoneBookingText}</p>
            <a href={`tel:${phone}`} className="phone-number">{formatPhone(phone)}</a>
            <a href={`tel:${phone}`} className="btn"><PhoneIcon />{t.doctor.call}</a>
          </>}
          {url && <div className="mt-6">
            <p className="mb-4">{t.doctor.onlineBookingText}</p>
            <a href={url} className={phone ? 'btn btn-quiet' : 'btn'}>{t.doctor.onlineBooking}</a>
          </div>}
          {!phone && !url && <p className="mt-3">{t.doctor.bookingUnavailable}</p>}
        </section>
        <section aria-labelledby="prepare-title">
          <h2 id="prepare-title">{t.doctor.beforeVisit}</h2>
          <div className="copy mt-3"><ReactMarkdown>{appointment.content}</ReactMarkdown></div>
        </section>
      </div>
      <ChamberDetails chamber={appointment.chambers?.[0]} site={content?.site} />
    </div>
  </>
}
