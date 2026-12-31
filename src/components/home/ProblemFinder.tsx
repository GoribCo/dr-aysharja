'use client'

import Link from 'next/link'
import BodyMap from './BodyMap'
import { splitByBodyPoint } from '@/lib/doctor/body-map'
import { text } from '@/lib/content/helpers'
import type { DoctorService } from '@/lib/types'

/** Homepage services: on the body map or as a list of problems, as the doctor's speciality chooses. */
export default function ProblemFinder({ home, services, mode }: {
  home: Record<string, unknown>
  services: DoctorService[]
  mode: 'body-map' | 'list'
}) {
  if (!services.length) return null
  const { mapped, others } = splitByBodyPoint(services)
  const useMap = mode === 'body-map' && mapped.length > 0
  const wording = useMap ? 'bodyMap' : 'problemList'
  const all = <Link href="/services/" className="link">{text(home, 'viewServices')}</Link>

  return <section className="section wrap" aria-labelledby="finder-title">
    <h2 id="finder-title">{text(home, `${wording}Title`)}</h2>
    <p className="section-intro">{text(home, `${wording}Intro`)}</p>
    {useMap ? <>
      <BodyMap items={mapped} />
      <div className="more-services">
        {others.map(service => <Link key={service.id} href={`/services/#${service.id}`}>{service.title}</Link>)}
        {all}
      </div>
    </> : <>
      <div className="problem-list">
        {services.map(service => <Link key={service.id} href={`/services/#${service.id}`}>
          <strong>{service.problem || service.title}</strong>{service.problem ? service.title : service.shortDescription}
        </Link>)}
      </div>
      <p className="mt-6">{all}</p>
    </>}
  </section>
}
