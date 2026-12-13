import { renderToString } from 'react-dom/server'
import App from '@/app/App'

// Готовий HTML сторінки (українською) для scripts/prerender.mjs
export const render = () => renderToString(<App />)
