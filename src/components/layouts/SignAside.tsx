'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import DoctorPhoto from '../DoctorPhoto'
import { useContentLanguage } from '../ContentLanguageProvider'
import { useUiLang } from '../UiLanguageProvider'
import { list, text } from '@/lib/content/helpers'
import { isNavigationItemActive } from '@/lib/navigation/routes'
import { formatPhone, getAppointmentAction } from '@/lib/doctor/appointments'

/** Signboard design: on inner pages the doctor's sign stays beside the content. The home page has the full sign. */
export default function SignAside() {
  const { content } = useContentLanguage()
  const { t } = useUiLang()
  const pathname = usePathname()
  if (!content || pathname === '/' || content.site.design === 'classic') return null
  const { home, profile } = content
  const chamber = content.appointment?.chambers?.[0]
  const { phone } = getAppointmentAction(content.site.appointment ?? {})

  return <aside className="sign-aside" data-profile={isNavigationItemActive(pathname, '/profile/')}>
    <DoctorPhoto alt="" />
    <div>
      <Link href="/" className="sign-aside-name">{text(home, 'doctorName')}</Link>
      <p>{text(home, 'plainRole') || text(profile, 'designation')}</p>
      <p>{list(home, 'credentialItems').join(', ')}</p>
      <div className="sign-aside-visit">
        {phone && <a href={`tel:${phone}`} className="btn"><small>{t.doctor.call}</small> {formatPhone(phone)}</a>}
        {chamber && <p><strong>{[chamber.visitingDays, chamber.visitingHours].filter(Boolean).join(', ')}</strong>{chamber.name}</p>}
      </div>
    </div>
  </aside>
}
