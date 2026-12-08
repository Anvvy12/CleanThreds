// Заявка «Замовити дзвінок»: POST на /api/lead (serverless-функція api/lead.js пересилає її в Telegram).
// Інший endpoint можна задати у .env: VITE_LEAD_ENDPOINT=https://...
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || '/api/lead'

export async function sendLead({ name, phone, lang, source }) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, lang, source, page: window.location.href }),
  })
  if (!res.ok) throw new Error(`Lead request failed: ${res.status}`)
}
