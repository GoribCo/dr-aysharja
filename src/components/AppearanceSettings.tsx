'use client'

import { useUiLang } from '@/components/UiLanguageProvider'
import { useContentLanguage } from '@/components/ContentLanguageProvider'
import { useFontSize } from '@/components/FontSizeProvider'
import { useTheme } from '@/components/ThemeProvider'
import { UI_LANGUAGES } from '@/lib/i18n/translations'

function Choices<T extends string>({ title, options, value, onSelect }: { title: string; options: [T, string][]; value: T; onSelect: (value: T) => void }) {
  return <section className="settings-group">
    <h3>{title}</h3>
    <div className="choices" role="group" aria-label={title}>
      {options.map(([key, label]) => <button key={key} type="button" className="choice" aria-pressed={value === key} onClick={() => onSelect(key)}>{label}</button>)}
    </div>
  </section>
}

/** Used by the header drawer and the Settings page. */
export default function AppearanceSettings() {
  const { t } = useUiLang()
  const { lang, availableLangs, setLang } = useContentLanguage()
  const { fontSize, setFontSize } = useFontSize()
  const { preference, setPreference } = useTheme()
  return <>
    {availableLangs.length > 1 && <Choices title={t.settings.language} value={lang} onSelect={setLang}
      options={UI_LANGUAGES.filter(item => availableLangs.includes(item.code)).map(item => [item.code, item.nativeName])} />}
    <Choices title={t.settings.fontSize} value={fontSize} onSelect={setFontSize}
      options={[['small', t.settings.fontSmall], ['medium', t.settings.fontMedium], ['large', t.settings.fontLarge]]} />
    <Choices title={t.settings.theme} value={preference} onSelect={setPreference}
      options={[['system', t.settings.themeSystem], ['light', t.settings.themeLight], ['dark', t.settings.themeDark]]} />
  </>
}
