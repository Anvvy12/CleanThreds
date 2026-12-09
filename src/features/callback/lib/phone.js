// Початкове значення поля телефону
export const PHONE_PREFIX = '+38'

// Український номер: +380XXXXXXXXX або 0XXXXXXXXX (пробіли, дужки, дефіси дозволені).
// Повертає +380XXXXXXXXX або null.
export function normalizePhone(raw) {
  // «+38» у полі стоїть за замовчуванням — якщо поверх вставили повний номер (+38+380…), прибираємо дубль
  const digits = raw.replace(/\D/g, '').replace(/^38(?=380\d{9}$)/, '')
  if (/^380\d{9}$/.test(digits)) return '+' + digits
  if (/^0\d{9}$/.test(digits)) return '+38' + digits
  return null
}
