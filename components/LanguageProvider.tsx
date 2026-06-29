'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { translations, supportedLanguages } from '@/lib/translations'

interface LanguageContextType {
  language: string
  setLanguage: (lang: string) => void
  t: (key: string) => string | undefined
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'English',
  setLanguage: () => {},
  t: (key: string) => undefined,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState('English')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Load from local storage on mount
    const savedLang = localStorage.getItem('meesho_language')
    if (savedLang && supportedLanguages.includes(savedLang)) {
      setLanguageState(savedLang)
    }
    setMounted(true)
  }, [])

  const setLanguage = (lang: string) => {
    if (supportedLanguages.includes(lang)) {
      setLanguageState(lang)
      localStorage.setItem('meesho_language', lang)
      document.cookie = `meesho_language=${lang}; path=/; max-age=31536000`
    }
  }

  const t = (key: string) => {
    if (!mounted) return key // Render raw key during SSR to prevent hydration mismatch (or we can use English as fallback)
    const dict = translations[language] || translations['English']
    return dict[key] || translations['English'][key] || undefined
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => useContext(LanguageContext)
