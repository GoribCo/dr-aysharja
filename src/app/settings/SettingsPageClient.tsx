'use client'

import AppearanceSettings from '@/components/AppearanceSettings'
import ResourcePageLayout from '@/components/layouts/ResourcePageLayout'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useSpeciality } from '@/components/SpecialityProvider'
import { useUiLang } from '@/components/UiLanguageProvider'

export default function SettingsPageClient() {
  const { t, lang } = useUiLang()
  const { content } = useContentLanguage()
  const { speciality, setSpeciality, configuration } = useSpeciality()
  const inquiry = content?.resources.settings
  return <ResourcePageLayout title={t.nav.settings} intro={t.settings.panelDescription}>
    <div className="grid max-w-3xl gap-9">
      <AppearanceSettings />
      <section className="settings-group">
        <h3>{t.settings.speciality}</h3>
        <p>{t.settings.specialityDesc}</p>
        <div className="choices">{Object.entries(configuration.specialities).map(([key, theme]) =>
          <button key={key} type="button" className="choice" aria-pressed={speciality === key} onClick={() => setSpeciality(key)}>
            <span className="swatch" style={{ background: theme.accent }} aria-hidden="true" />{theme.labels[lang]}
          </button>)}</div>
      </section>
      {inquiry && <section className="settings-group border-t pt-8" style={{ borderColor: 'var(--line)' }} lang="en">
        <h3>{inquiry.heading}</h3>
        <p>{inquiry.description}</p>
        <div className="flex flex-wrap gap-3">
          <a href={inquiry.emailHref} target="_blank" rel="noreferrer" className="btn btn-quiet">{inquiry.emailLabel}</a>
          <a href={inquiry.phoneHref} className="btn btn-quiet">{inquiry.phoneLabel}</a>
        </div>
      </section>}
    </div>
  </ResourcePageLayout>
}
