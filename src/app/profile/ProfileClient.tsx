'use client'

import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import DoctorPhoto from '@/components/DoctorPhoto'
import AboutPageLayout from '@/components/layouts/AboutPageLayout'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useUiLang } from '@/components/UiLanguageProvider'
import { list } from '@/lib/content/helpers'
import type { DoctorSection, ProfileContent } from '@/lib/types'

export default function ProfileClient({ initialProfile }: { initialProfile: DoctorSection | null }) {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const profile = (content ? content.profile : initialProfile) as (DoctorSection & ProfileContent) | null

  if (!profile?.isVisible) return <AboutPageLayout page="profile" title={t.nav.profile}><p>{t.common.unavailable}</p></AboutPageLayout>

  const qualifications = list(profile, 'qualifications')
  return <AboutPageLayout page="profile" title={profile.title} header={
    <header className="page-head page-head-photo">
      <div className="page-head-inner">
        {/* The signboard already shows the name beside the page, so its title names the page instead. */}
        <h1><span className="not-signboard">{profile.doctorName}</span><span className="only-signboard">{t.nav.profile}</span></h1>
        <p className="hero-role not-signboard">{profile.designation}</p>
        {profile.affiliation && <p className="not-signboard">{profile.affiliation}</p>}
      </div>
      <DoctorPhoto alt={profile.doctorName} />
    </header>
  }>
    <div className="rows">
      {profile.bio && <section><h2>{t.nav.about}</h2><div className="copy"><ReactMarkdown>{profile.bio}</ReactMarkdown></div></section>}
      {profile.specializationSummary && <section><h2>{t.doctor.speciality}</h2><div className="copy">
        <ReactMarkdown>{profile.specializationSummary}</ReactMarkdown>
        <p><Link href="/services/">{t.doctor.viewServices}</Link></p>
      </div></section>}
      {qualifications.length > 0 && <section><h2>{t.nav.qualifications}</h2>
        <ul>{qualifications.map(item => <li key={item}><strong>{item}</strong></li>)}</ul></section>}
      {(profile.role || profile.affiliation) && <section><h2>{t.doctor.currentPosition}</h2><p><strong className="block">{profile.role}</strong>{profile.affiliation}</p></section>}
      {profile.languages?.length > 0 && <section><h2>{t.doctor.languagesSpoken}</h2><p><strong>{profile.languages.join(', ')}</strong></p></section>}
    </div>
  </AboutPageLayout>
}
