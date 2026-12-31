'use client'

import Link from 'next/link'
import AppearanceSettings from '@/components/AppearanceSettings'
import Sheet from '@/components/Sheet'
import { useUiLang } from '@/components/UiLanguageProvider'
import { SettingsIcon } from '@/components/Icons'

export default function SettingsDrawer() {
  const { t } = useUiLang()
  return <Sheet id="display-settings" title={t.settings.panelTitle} description={t.settings.panelDescription}
    trigger={(open, show) => <button type="button" className="icon-btn" aria-label={t.settings.panelTitle}
      title={t.settings.panelTitle} aria-haspopup="dialog" aria-expanded={open} aria-controls="display-settings" onClick={show}>
      <SettingsIcon />
    </button>}>
    {close => <>
      <AppearanceSettings />
      <Link href="/settings/" onClick={close} className="link">{t.settings.allSettings}</Link>
    </>}
  </Sheet>
}
