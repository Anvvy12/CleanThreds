// Монограма, поки немає файлу логотипа: перші літери слів назви
export function monogram(name) {
  const words = name.replace(/[«»"]/g, '').split(/[\s,]+/).filter((w) => /^\p{L}/u.test(w))
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}
