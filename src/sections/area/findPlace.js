import { cityPlaces, regionPlaces } from '@/shared/config/area'

// Вирівнює регістр, апострофи та схожі українські й російські літери: «Бровары» = «Бровари»
export const fold = (s) =>
  s
    .toLowerCase()
    .replace(/[’'ʼ`ьъ]/g, '')
    .replace(/[іїы]/g, 'и')
    .replace(/[єёэ]/g, 'е')
    .replace(/ґ/g, 'г')
    .replace(/[-\s]+/g, ' ')
    .trim()

// Список місць: назви всіма мовами сайту + варіанти з config/area.js
export function buildPlaces(locales, lang) {
  const merge = (group, extra) =>
    locales[lang].area.groups[group].places.map((name, i) => ({
      name,
      km: extra[i]?.km,
      keys: [...Object.values(locales).map((l) => l.area.groups[group].places[i]), ...(extra[i]?.also ?? [])].map(fold),
    }))
  const kyiv = { name: locales[lang].area.check.kyiv, keys: ['Київ', 'Киев', 'Kyiv', 'Kiev'].map(fold) }
  return [kyiv, ...merge(0, cityPlaces), ...merge(1, regionPlaces)]
}

// → { found } — одне місце, { options } — кілька підказок, { none: true } — немає у списку, {} — замало літер
export function findPlace(places, query) {
  const q = fold(query)
  if (!q) return {}
  const exact = places.find((p) => fold(p.name) === q)
  if (exact) return { found: exact }
  const options = places.filter((p) => p.keys.some((k) => k.startsWith(q) || k.includes(' ' + q)))
  if (options.length === 1 && q.length > 2) return { found: options[0] }
  if (options.length) return { options: options.slice(0, 6) }
  return q.length > 2 ? { none: true } : {}
}
