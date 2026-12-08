import { useEffect, useState } from 'react'
import { LangContext, locales, readLang } from '@/shared/i18n'

// Поточна мова: синхронізує <html lang>, <title> і localStorage
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = locales[lang].meta.title
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}
