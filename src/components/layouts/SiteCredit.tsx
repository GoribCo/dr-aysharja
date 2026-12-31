'use client'

import { useContentLanguage } from '../ContentLanguageProvider'

/** Shown in the footer, and in the "More" sheet on phones, where the footer is hidden. */
export default function SiteCredit() {
  const { maker, repository } = useContentLanguage().content?.site ?? {}
  if (!maker && !repository) return null
  return <p className="site-credit">© {new Date().getFullYear()}{' '}
    {maker && <a href={maker.url} target="_blank" rel="noopener">{maker.name}</a>}
    {maker && repository && ', '}
    {repository && <a href={repository} target="_blank" rel="noopener">GitHub</a>}
  </p>
}
