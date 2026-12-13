import { useEffect } from 'react'
import { initAnalytics, observeSections } from '@/shared/analytics/analytics'
import { CallbackProvider } from '@/features/callback'
import CallFab from '@/shared/ui/CallFab'
import { Header, Hero, Services, Prices, Results, Clients, Chemicals, Area, Faq, Contacts, Footer } from '@/sections'
import LangProvider from './providers/LangProvider'

// Збирає сторінку: провайдери → секції. Логіки секцій тут немає.
export default function App() {
  useEffect(() => {
    initAnalytics()
    return observeSections()
  }, [])

  return (
    <LangProvider>
      <CallbackProvider>
        <Header />
        <main>
          <Hero />
          <Services />
          <Prices />
          <Results />
          <Clients />
          <Chemicals />
          <Area />
          <Faq />
          <Contacts />
        </main>
        <Footer />
        <CallFab />
      </CallbackProvider>
    </LangProvider>
  )
}
