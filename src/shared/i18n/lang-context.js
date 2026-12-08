import { createContext, useContext } from 'react'
import { DEFAULT_LANG, locales } from './locales'

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} })

// Збережена мова з localStorage (або мова за замовчуванням)
export function readLang() {
  try {
    const v = localStorage.getItem('lang')
    if (v in locales) return v
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG
}

// { lang, setLang, c } — c: тексти поточної мови
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return { lang, setLang, c: locales[lang] }
}
