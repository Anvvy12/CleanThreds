// Український номер: +380XXXXXXXXX або 0XXXXXXXXX (пробіли, дужки, дефіси дозволені).
// Повертає +380XXXXXXXXX або null.
export function normalizePhone(raw) {
  const digits = raw.replace(/\D/g, '')
  if (/^380\d{9}$/.test(digits)) return '+' + digits
  if (/^0\d{9}$/.test(digits)) return '+38' + digits
  return null
}
