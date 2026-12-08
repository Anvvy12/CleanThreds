import { useCallback, useState } from 'react'
import { track } from '@/shared/analytics/analytics'
import { CallbackContext } from './callback-context'
import CallbackModal from './ui/CallbackModal'

// Стан модалки «Замовити дзвінок»: будь-яка кнопка відкриває її через useOpenCallback()
export default function CallbackProvider({ children }) {
  const [source, setSource] = useState(null)
  const open = useCallback((src) => {
    track('callback_open', { source: src })
    setSource(src)
  }, [])
  const close = useCallback(() => setSource(null), [])
  return (
    <CallbackContext.Provider value={open}>
      {children}
      {source && <CallbackModal source={source} onClose={close} />}
    </CallbackContext.Provider>
  )
}
