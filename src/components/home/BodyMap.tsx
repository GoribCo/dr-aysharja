'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { JOINTS } from '@/lib/doctor/body-map'
import type { BodyPoint, DoctorService } from '@/lib/types'

type MappedService = { point: BodyPoint; service: DoctorService }

// Label side and top (within the 1200 × 610 wide drawing) for each body part.
const WIDE: Record<BodyPoint, ['left' | 'right', number]> = {
  shoulder: ['right', 104], wrist: ['right', 248], knee: ['right', 404],
  spine: ['left', 208], hip: ['left', 330], ankle: ['left', 498],
}
const OFFSET = { x: 390, y: 20 }
const ROW = 92 // px per row in the narrow drawing, equal to the 5.75rem list rows
const NARROW = { scale: 0.62, x: -46, y: 50 }

function Limb({ points, width, kind }: { points: string; width: number; kind: 'front' | 'back' | 'bone' }) {
  return <polyline points={points} className={`figure-${kind}`} fill="none" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
}

function Figure() {
  return <>
    <Limb kind="back" width={34} points="207,148 146,218 112,290" />
    <Limb kind="back" width={42} points="198,322 172,428 98,520 112,550" />
    <Limb kind="bone" width={6} points="196,330 172,428 98,520" />
    <Limb kind="bone" width={5} points="203,152 148,216 114,284" />
    <Limb kind="front" width={30} points="212,100 207,160" />
    <Limb kind="front" width={78} points="207,158 199,310" />
    <Limb kind="front" width={46} points="198,322 262,424 262,538 304,546" />
    <ellipse cx="220" cy="56" rx="37" ry="42" className="figure-head" />
    {Array.from({ length: 13 }, (_, i) => <rect key={i} x={201 - i * 0.95} y={104 + i * 16} width="20" height="10" rx="4" className="figure-vertebra" />)}
    <Limb kind="bone" width={7} points="200,326 262,426 262,532 298,541" />
    <Limb kind="front" width={36} points="207,146 258,222 322,268" />
    <Limb kind="bone" width={6} points="210,150 257,220 318,264" />
  </>
}

/** Each label links to the service; the dots repeat the same link for pointer users. */
export default function BodyMap({ items }: { items: MappedService[] }) {
  const router = useRouter()
  const [active, setActive] = useState<BodyPoint | null>(null)
  const href = (service: DoctorService) => `/services/#${service.id}`
  const highlight = (point: BodyPoint) => ({
    onMouseEnter: () => setActive(point), onMouseLeave: () => setActive(null),
    onFocus: () => setActive(point), onBlur: () => setActive(null),
  })
  const label = (service: DoctorService) => <><strong>{service.problem || service.title}</strong>{service.problem && <span>{service.title}</span>}</>
  const dots = items.map(({ point, service }) => <circle key={point} cx={JOINTS[point][0]} cy={JOINTS[point][1]} r={11}
    className="map-dot" data-active={active === point} onClick={() => router.push(href(service))}
    onMouseEnter={() => setActive(point)} onMouseLeave={() => setActive(null)} />)

  return <>
    <div className="map-wide">
      <svg viewBox="0 0 1200 610" aria-hidden="true">
        <g transform={`translate(${OFFSET.x} ${OFFSET.y})`}><Figure /></g>
        {items.map(({ point }) => {
          const [side, top] = WIDE[point]
          const [bend, end] = side === 'right' ? [780, 832] : [425, 372]
          return <path key={point} className="map-line" d={`M${JOINTS[point][0] + OFFSET.x} ${JOINTS[point][1] + OFFSET.y}L${bend} ${top + 20}H${end}`} />
        })}
        <g transform={`translate(${OFFSET.x} ${OFFSET.y})`}>{dots}</g>
      </svg>
      {items.map(({ point, service }) => <Link key={point} href={href(service)} {...highlight(point)}
        className={`map-label map-${WIDE[point][0]}`} style={{ top: `${WIDE[point][1] / 6.1}%` }}>{label(service)}</Link>)}
    </div>
    <div className="map-narrow">
      <svg viewBox={`0 0 208 ${Math.max(items.length * ROW, 410)}`} aria-hidden="true">
        <g transform={`translate(${NARROW.x} ${NARROW.y}) scale(${NARROW.scale})`}><Figure /></g>
        {items.map(({ point }, row) => <path key={point} className="map-line"
          d={`M${JOINTS[point][0] * NARROW.scale + NARROW.x} ${JOINTS[point][1] * NARROW.scale + NARROW.y}L162 ${row * ROW + 13}H176`} />)}
        <g transform={`translate(${NARROW.x} ${NARROW.y}) scale(${NARROW.scale})`}>{dots}</g>
      </svg>
      <ul style={{ minHeight: '26rem' }}>
        {items.map(({ point, service }) => <li key={point}><Link href={href(service)} className="map-label" {...highlight(point)}>{label(service)}</Link></li>)}
      </ul>
    </div>
  </>
}
