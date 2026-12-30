'use client'

import DayStrip from './DayStrip'
import { useUiLang } from './UiLanguageProvider'
import type { Chamber, SiteSettings } from '@/lib/types'

/** Address, days and map, shared by the Appointment and Contact pages. */
export default function ChamberDetails({ chamber, site }: { chamber?: Chamber; site?: SiteSettings }) {
  const { t } = useUiLang()
  const { latitude, longitude } = site?.contact ?? {}
  const located = latitude != null && longitude != null
  const mapLink = chamber?.googleMapsUrl || (located ? `https://www.google.com/maps?q=${latitude},${longitude}` : '')
  if (!chamber && !located) return null

  return <section className="two-col" aria-labelledby="chamber-title">
    <div>
      <h2 id="chamber-title">{chamber?.name ?? t.doctor.visitDetails}</h2>
      {chamber && <>
        <div className="mt-6"><DayStrip days={site?.visitingDays} /></div>
        <dl className="facts mt-4">
          <div><dt>{t.doctor.consultationDays}</dt><dd>{chamber.visitingDays}</dd></div>
          <div><dt>{t.doctor.hours}</dt><dd>{chamber.visitingHours}</dd></div>
          <div><dt>{t.doctor.address}</dt><dd>{chamber.address}</dd></div>
        </dl>
      </>}
      {mapLink && <p className="mt-4"><a className="link" href={mapLink} target="_blank" rel="noopener noreferrer">{t.doctor.openMap}</a></p>}
    </div>
    <div className="map-frame">
      {located
        ? <iframe title={`${t.doctor.map}: ${chamber?.name ?? ''}`} src={`https://www.google.com/maps?q=${latitude},${longitude}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        : <p>{t.doctor.mapMissing}</p>}
    </div>
  </section>
}
