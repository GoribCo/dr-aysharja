'use client'

import { useUiLang } from './UiLanguageProvider'
import type { Weekday } from '@/lib/types'

const WEEK: Weekday[] = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri']

/** Visual week at a glance. The days are also written out beside it, so it is hidden from screen readers. */
export default function DayStrip({ days }: { days?: Weekday[] }) {
  const { t } = useUiLang()
  if (!days?.length) return null
  return <ul className="days" aria-hidden="true">
    {WEEK.map(day => <li key={day} data-open={days.includes(day)}>{t.doctor.days[day]}</li>)}
  </ul>
}
