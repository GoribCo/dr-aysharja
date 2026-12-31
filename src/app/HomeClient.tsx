'use client'

import ClassicHome from '@/components/home/ClassicHome'
import SignboardHome from '@/components/home/SignboardHome'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { DESIGNS } from '@/lib/appearance/designs'
import type { DoctorContent, SiteDesign } from '@/lib/types'

const HOMES: Record<SiteDesign, React.ComponentType<{ content: DoctorContent; lang: string }>> = {
  classic: ClassicHome,
  signboard: SignboardHome,
}

export default function HomeClient({ doctorContent }: { doctorContent: DoctorContent }) {
  const { content: selected, lang } = useContentLanguage()
  const content = selected ?? doctorContent
  const design = content.site.design ?? 'classic'

  // A dynamic site carries every home page; globals.css shows the one matching <html data-design>.
  if (design === 'dynamic') return <>{DESIGNS.map(name => {
    const Home = HOMES[name]
    return <div key={name} className="design-home" data-for={name}><Home content={content} lang={lang} /></div>
  })}</>
  const Home = HOMES[design]
  return <Home content={content} lang={lang} />
}
