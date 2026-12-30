'use client'

import { useContentLanguage } from './ContentLanguageProvider'
import { BASE_PATH } from '@/lib/site/deployment'

export default function DoctorPhoto({ alt }: { alt: string }) {
  const { content } = useContentLanguage()
  if (!content?.site.profileImage) return null
  return <img src={`${BASE_PATH}${content.site.profileImage}`} alt={alt} style={{ objectPosition: content.site.photoPosition ?? 'center top' }} />
}
