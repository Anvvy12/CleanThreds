import { createContext, useContext } from 'react'
import { content } from './content'

export const LangContext = createContext({ lang: 'uk', setLang: () => {} })

export function readLang() {
  try {
    const v = localStorage.getItem('lang')
    if (v === 'uk' || v === 'en') return v
  } catch {
    /* storage unavailable */
  }
  return 'uk'
}

export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return { lang, setLang, c: content[lang] }
}
