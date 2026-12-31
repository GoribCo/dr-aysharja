'use client'

import Link from 'next/link'
import CallButton from '@/components/CallButton'
import DayStrip from '@/components/DayStrip'
import DoctorPhoto from '@/components/DoctorPhoto'
import QuickActions from '@/components/home/QuickActions'
import { useUiLang } from '@/components/UiLanguageProvider'
import { list, text } from '@/lib/content/helpers'
import { formatPhone, getAppointmentAction } from '@/lib/doctor/appointments'
import type { DoctorContent } from '@/lib/types'

/** Home page of the "signboard" design: the sign outside a chamber, with the phone number on it. */
export default function SignboardHome({ content }: { content: DoctorContent }) {
  const { t } = useUiLang()
  const { home, profile, site, servicesList } = content
  const chamber = content.appointment?.chambers?.[0]
  const { phone } = getAppointmentAction(site.appointment ?? {})
  const doctorName = text(home, 'doctorName')
  const complaints = servicesList.filter(service => service.complaint || service.problem)
  const others = servicesList.filter(service => !complaints.includes(service))

  return <div className="sign-home">
    <section className="wrap" aria-labelledby="sign-title">
      <div className="sign">
        <div className="sign-copy">
          <h1 id="sign-title">{doctorName}</h1>
          <p className="sign-role">{text(home, 'plainRole') || text(profile, 'designation')}</p>
          <p className="sign-role">{list(home, 'credentialItems').join(', ')}</p>
          <p className="sign-place">{text(profile, 'affiliation')}</p>
          {phone
            ? <a href={`tel:${phone}`} className="btn sign-call"><small>{t.doctor.call}</small> {formatPhone(phone)}</a>
            : <CallButton className="btn sign-call" />}
        </div>
        <div className="sign-photo"><DoctorPhoto alt={doctorName} /></div>
      </div>
    </section>

    <QuickActions content={content} />

    {chamber && <section className="wrap sign-chamber" aria-label={t.doctor.visitDetails}>
      <DayStrip days={site.visitingDays} />
      <p><strong>{chamber.name}</strong>{[chamber.visitingDays, chamber.visitingHours].filter(Boolean).join(', ')}<br />{chamber.address}</p>
    </section>}

    {servicesList.length > 0 && <section className="wrap sign-problems" aria-labelledby="problems-title">
      <h2 id="problems-title">{text(home, 'problemListTitle')}</h2>
      <ul>{complaints.map(service => <li key={service.id}><Link href={`/services/#${service.id}`}>
        <strong>{service.complaint || service.problem}</strong>{service.title}
      </Link></li>)}</ul>
      <div className="more-services">
        {others.map(service => <Link key={service.id} href={`/services/#${service.id}`}>{service.title}</Link>)}
        <Link href="/services/" className="link">{text(home, 'viewServices')}</Link>
      </div>
    </section>}

    {text(home, 'testimonial') && <section className="section wrap quote">
      <blockquote>“{text(home, 'testimonial')}”</blockquote>
      <cite>{text(home, 'testimonialAuthor')}</cite>
    </section>}

    {text(home, 'bringNote') && <p className="sign-note"><span className="wrap">{text(home, 'bringNote')}</span></p>}
  </div>
}
