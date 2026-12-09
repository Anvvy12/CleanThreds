import { useEffect, useState } from 'react'
import { LangContext, locales, readLang } from '@/shared/i18n'

// Поточна мова: синхронізує <html lang>, <title>, meta description і localStorage
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang
    const { title, description } = locales[lang].meta
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}
