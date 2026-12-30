'use client'

import Link from 'next/link'
import CallButton from '@/components/CallButton'
import DayStrip from '@/components/DayStrip'
import DoctorPhoto from '@/components/DoctorPhoto'
import ProblemFinder from '@/components/home/ProblemFinder'
import SignboardHome from '@/components/home/SignboardHome'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useSpeciality } from '@/components/SpecialityProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { list, text } from '@/lib/content/helpers'
import { normalizePhone } from '@/lib/doctor/appointments'
import type { DoctorContent, ProfileContent } from '@/lib/types'

type VisitStep = { title: string; text: string }

export default function HomeClient({ doctorContent }: { doctorContent: DoctorContent }) {
  const { content: selected, lang } = useContentLanguage()
  const { t } = useUiLang()
  const { configuration } = useSpeciality()
  const content = selected ?? doctorContent
  const home = (content.home ?? {}) as Record<string, unknown>
  const profile = content.profile as unknown as ProfileContent | null
  const chamber = content.appointment?.chambers?.[0]
  const whatsapp = normalizePhone(content.site.contact?.whatsapp)?.replace('+', '')
  const doctorName = text(home, 'doctorName')
  const credentials = list(home, 'credentialItems').join(', ')
  // The finder follows the doctor's own speciality, never the visitor's color choice.
  const mode = configuration.specialities[configuration.defaultSpeciality].problemFinder
  const steps = (Array.isArray(home.visitSteps) ? home.visitSteps as VisitStep[] : []).filter(step => step.title)
  const number = new Intl.NumberFormat(lang)
  const facts = [
    [t.nav.qualifications, credentials],
    [t.doctor.workplace, profile?.affiliation],
    [t.doctor.speciality, profile?.specializationTags?.join(', ') || text(home, 'specialization')],
    [t.doctor.languagesSpoken, profile?.languages?.join(', ')],
  ].filter(([, value]) => value)

  if (content.site.design === 'signboard') return <SignboardHome content={content} />

  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">{doctorName}</h1>
        <p className="hero-role">{[profile?.designation, credentials].filter(Boolean).join(', ')}</p>
        {profile?.affiliation && <p>{profile.affiliation}</p>}
        <p className="hero-text">{text(home, 'heroDescription')}</p>
        <div className="hero-actions">
          <CallButton label={text(home, 'callToBook')} />
          {whatsapp && <a className="link" href={`https://wa.me/${whatsapp}`}>{text(home, 'whatsappCta')}</a>}
        </div>
      </div>
      <div className="hero-photo"><DoctorPhoto alt={doctorName} /></div>
    </section>

    {chamber && <section className="band" aria-label={t.doctor.visitDetails}>
      <div className="wrap band-grid">
        <DayStrip days={content.site.visitingDays} />
        <p><strong>{chamber.visitingDays}</strong>{chamber.visitingHours}</p>
        <p><strong>{chamber.name}</strong>{chamber.address}</p>
      </div>
    </section>}

    <ProblemFinder home={home} services={content.servicesList} mode={mode} />

    <section className="section section-tint" aria-labelledby="intro-title">
      <div className="wrap two-col">
        <div>
          <h2 id="intro-title">{text(home, 'introTitle')}</h2>
          <p className="section-intro mt-4 mb-5">{text(home, 'introText')}</p>
          <Link href="/profile/" className="link">{text(home, 'learnMore')}</Link>
        </div>
        <dl className="facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div>
    </section>

    {text(home, 'testimonial') && <section className="section wrap quote">
      <blockquote>“{text(home, 'testimonial')}”</blockquote>
      <cite>{text(home, 'testimonialAuthor')}</cite>
    </section>}

    {steps.length > 0 && <section className="section wrap" aria-labelledby="visit-title">
      <h2 id="visit-title">{text(home, 'visitTitle')}</h2>
      <ol className="steps">{steps.map((step, index) => <li key={step.title}>
        <strong>{number.format(index + 1)}. {step.title}</strong>{step.text}
      </li>)}</ol>
    </section>}
  </>
}
