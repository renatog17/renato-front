import { createContext, useContext, useEffect, useState } from 'react'
import { pt } from '../locales/pt'
import { en } from '../locales/en'

const Preferences = createContext(null)
const translations = { pt, en }

function savedLanguage() {
  try {
    return localStorage.getItem('ro-lang') === 'en' ? 'en' : 'pt'
  } catch {
    return 'pt'
  }
}

export function PreferencesProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage)
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#070b12' : '#f7fafc'
    document.querySelector('meta[name="description"]').content = t.description
    try {
      localStorage.setItem('ro-theme', theme)
      localStorage.setItem('ro-lang', lang)
    } catch {
      // The controls still work when the browser blocks storage.
    }
  }, [lang, theme, t])

  return (
    <Preferences.Provider value={{ lang, setLang, theme, setTheme, t }}>{children}</Preferences.Provider>
  )
}

export const usePreferences = () => useContext(Preferences)
