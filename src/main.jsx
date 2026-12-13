import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@/styles/index.css'
import App from '@/app/App'
import { DEFAULT_LANG, readLang } from '@/shared/i18n'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Після збірки в #root уже є готовий HTML українською (scripts/prerender.mjs) — «оживляємо» його.
// Для англійської та режиму «зменшити анімацію» розмітка інша, тому малюємо з нуля.
const sameMarkup =
  root.hasChildNodes() &&
  readLang() === DEFAULT_LANG &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (sameMarkup) hydrateRoot(root, app)
else createRoot(root).render(app)
