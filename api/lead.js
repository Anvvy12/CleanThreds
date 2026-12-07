// Serverless-функція для Vercel: пересилає заявку менеджеру в Telegram.
// Змінні середовища на хостингу: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { name = '', phone = '', lang = '', source = '', page = '' } = req.body || {}
  const digits = String(phone).replace(/\D/g, '')
  if (!/^380\d{9}$/.test(digits)) return res.status(400).json({ error: 'Invalid phone' })

  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return res.status(500).json({ error: 'Not configured' })

  const text = [
    'Нова заявка з сайту',
    `Імʼя: ${String(name).slice(0, 80) || '—'}`,
    `Телефон: +${digits}`,
    `Мова: ${String(lang).slice(0, 5)}, кнопка: ${String(source).slice(0, 40)}`,
    `Сторінка: ${String(page).slice(0, 200)}`,
  ].join('\n')

  try {
    const tg = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
    })
    if (!tg.ok) {
      console.error('Telegram error', tg.status, await tg.text())
      return res.status(502).json({ error: 'Telegram error' })
    }
  } catch (err) {
    console.error('Telegram request failed', err)
    return res.status(502).json({ error: 'Telegram unreachable' })
  }
  return res.status(200).json({ ok: true })
}
