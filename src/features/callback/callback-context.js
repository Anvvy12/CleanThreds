import { createContext, useContext } from 'react'

export const CallbackContext = createContext(() => {})

// Відкрити модалку «Замовити дзвінок»: const openCallback = useOpenCallback(); openCallback('hero')
// source — звідки натиснули (потрапляє в подію callback_open і в заявку)
export function useOpenCallback() {
  return useContext(CallbackContext)
}
