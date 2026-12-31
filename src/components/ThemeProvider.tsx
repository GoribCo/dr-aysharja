'use client'

import { preferenceKey } from '@/lib/site/deployment'
import { createContext, useContext, useEffect, useState } from 'react'

import type { Theme, ThemePreference, ThemeContextValue } from '@/lib/types'

type ThemeProviderProps = { children: React.ReactNode }

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  preference: 'system',
  setPreference: () => {},
  toggleTheme: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const [preference, setPreferenceState] = useState<ThemePreference>('system')
  const [systemTheme, setSystemTheme] = useState<Theme>('light')
  const theme = preference === 'system' ? systemTheme : preference

  useEffect(() => {
    const stored = localStorage.getItem(preferenceKey('theme'))
    if (stored === 'light' || stored === 'dark' || stored === 'system') setPreferenceState(stored)
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemTheme(media.matches ? 'dark' : 'light')
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
    // The phone's status bar follows the chosen theme.
    const background = getComputedStyle(document.body).backgroundColor
    document.querySelectorAll('meta[name="theme-color"]').forEach(meta => meta.setAttribute('content', background))
  }, [theme])

  function setPreference(next: ThemePreference) {
    localStorage.setItem(preferenceKey('theme'), next)
    setPreferenceState(next)
  }

  return (
    <ThemeContext.Provider value={{ theme, preference, setPreference, toggleTheme: () => setPreference(theme === 'dark' ? 'light' : 'dark') }}>
      {children}
    </ThemeContext.Provider>
  )
}
