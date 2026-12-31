'use client'

import { preferenceKey } from '@/lib/site/deployment'
import { createContext, useContext, useEffect, useState } from 'react'
import type { SpecialityContextValue, SpecialityConfiguration } from '@/lib/types'

type SpecialityProviderProps = { children: React.ReactNode; configuration: SpecialityConfiguration }

const STORAGE_KEY = preferenceKey('speciality')
const SpecialityContext = createContext<SpecialityContextValue | null>(null)

export function useSpeciality() {
  const context = useContext(SpecialityContext)
  if (!context) throw new Error('useSpeciality must be used within SpecialityProvider')
  return context
}

export default function SpecialityProvider({ children, configuration }: SpecialityProviderProps) {
  const { specialities, defaultSpeciality, override } = configuration
  const [speciality, setSpecialityState] = useState(defaultSpeciality)
  const theme = specialities[speciality]

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored && Object.hasOwn(specialities, stored)) setSpecialityState(stored)
    else if (stored) localStorage.removeItem(STORAGE_KEY)
  }, [specialities])

  useEffect(() => {
    // The doctor's own colors apply until the visitor picks another palette.
    const colors = speciality === defaultSpeciality ? { ...theme, ...override } : theme
    document.documentElement.style.setProperty('--site-brand', colors.brand)
    document.documentElement.style.setProperty('--site-accent', colors.accent)
  }, [speciality, theme, defaultSpeciality, override])

  function setSpeciality(next: string) {
    setSpecialityState(next)
    if (next === defaultSpeciality) localStorage.removeItem(STORAGE_KEY)
    else localStorage.setItem(STORAGE_KEY, next)
  }

  return <SpecialityContext.Provider value={{ speciality, theme, setSpeciality, configuration }}>
    {children}
  </SpecialityContext.Provider>
}
