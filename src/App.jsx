import { useCallback, useEffect, useState } from 'react'
import { LangContext, readLang } from './i18n'
import { initAnalytics, observeSections, track } from './lib/analytics'
import {
  Header,
  Hero,
  Services,
  Prices,
  Results,
  Clients,
  Chemicals,
  Contacts,
  Footer,
  MobileBar,
} from './components/Sections'
import CallbackModal from './components/CallbackModal'

const TITLES = {
  uk: 'Хімчистка ковроліну та меблів — Clean Threads',
  en: 'Carpet and furniture cleaning — Clean Threads',
}

export default function App() {
  const [lang, setLang] = useState(readLang)
  const [modal, setModal] = useState(null)

  useEffect(() => {
    initAnalytics()
    return observeSections()
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = TITLES[lang]
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])

  const openModal = useCallback((source) => {
    track('callback_open', { source })
    setModal(source)
  }, [])
  const closeModal = useCallback(() => setModal(null), [])

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <Header onCall={openModal} />
      <main>
        <Hero onCall={openModal} />
        <Services onCall={openModal} />
        <Prices onCall={openModal} />
        <Results />
        <Clients />
        <Chemicals />
        <Contacts />
      </main>
      <Footer />
      <MobileBar onCall={openModal} />
      {modal && <CallbackModal source={modal} onClose={closeModal} />}
    </LangContext.Provider>
  )
}
