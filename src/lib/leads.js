// Заявка «Замовити дзвінок»: POST на /api/lead (serverless-функція api/lead.js пересилає її в Telegram).
// Інший endpoint можна задати у .env: VITE_LEAD_ENDPOINT=https://...
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || '/api/lead'

// Український номер: +380XXXXXXXXX або 0XXXXXXXXX (пробіли, дужки, дефіси дозволені)
export function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, '')
  if (/^380\d{9}$/.test(digits)) return '+' + digits
  if (/^0\d{9}$/.test(digits)) return '+38' + digits
  return null
}

export async function sendLead({ name, phone, lang, source }) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, lang, source, page: window.location.href }),
  })
  if (!res.ok) throw new Error(`Lead request failed: ${res.status}`)
}
