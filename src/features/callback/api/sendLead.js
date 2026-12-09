// Заявка «Замовити дзвінок»: POST на lead.php (public/lead.php на хостингу Namecheap пересилає її в Telegram).
// Інший endpoint можна задати у .env: VITE_LEAD_ENDPOINT=/api/lead (Vercel) або https://...
const ENDPOINT = import.meta.env.VITE_LEAD_ENDPOINT || 'lead.php'

export async function sendLead({ name, phone, lang, source }) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, lang, source, page: window.location.href }),
  })
  if (!res.ok) throw new Error(`Lead request failed: ${res.status}`)
}
