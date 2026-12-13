import { analytics } from '../config/company'

// Google Analytics 4. ID основного сайту — у config/company.js.
// VITE_GA_ID у .env вмикає аналітику на будь-якій адресі (напр. для перевірки).
const getGaId = () =>
  import.meta.env.VITE_GA_ID || (analytics.hosts.includes(window.location.hostname) ? analytics.gaId : '')

export function initAnalytics() {
  const GA_ID = getGaId()
  if (!GA_ID || window.gtag) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// Події: generate_lead, callback_open, phone_click, telegram_click, viber_click, whatsapp_click, section_view
export function track(event, params = {}) {
  if (window.gtag) window.gtag('event', event, params)
  if (import.meta.env.DEV) console.info('[analytics]', event, params)
}

// Перегляд секцій (один раз на секцію)
export function observeSections() {
  const seen = new Set()
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting && !seen.has(e.target.id)) {
          seen.add(e.target.id)
          track('section_view', { section: e.target.id })
        }
      }
    },
    { threshold: 0.35 },
  )
  document.querySelectorAll('section[id]').forEach((s) => io.observe(s))
  return () => io.disconnect()
}
