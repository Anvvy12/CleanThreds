import { useMemo, useState } from 'react'
import { locales, useLang } from '@/shared/i18n'
import PhoneLink from '@/shared/ui/PhoneLink'
import { buildPlaces, findPlace } from './findPlace'

// «Чи приїдемо до вас?»: людина пише місто або район і одразу бачить відповідь
export default function AreaCheck() {
  const { c, lang } = useLang()
  const t = c.area.check
  const [query, setQuery] = useState('')
  const places = useMemo(() => buildPlaces(locales, lang), [lang])
  const { found, options, none } = findPlace(places, query)
  const names = query.trim() ? options?.map((p) => p.name) : t.examples

  return (
    <div className="area__check">
      <label htmlFor="area-q">{t.label}</label>
      <input
        id="area-q"
        type="text"
        autoComplete="off"
        enterKeyHint="search"
        placeholder={t.placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="area__answer" aria-live="polite">
        {names && (
          <>
            <p>{query.trim() ? t.choose : t.example}</p>
            <div className="area__options">
              {names.map((n) => (
                <button type="button" key={n} onClick={() => setQuery(n)}>
                  {n}
                </button>
              ))}
            </div>
          </>
        )}
        {(found || none) && (
          <>
            <b>{found ? t.yes.replace('{place}', found.name) : t.none}</b>
            <p>{none ? t.noneText : found.km ? t.region.replace('{km}', found.km) : t.city}</p>
            <PhoneLink className="btn btn--blue" place="area_check">
              {c.callNow}
            </PhoneLink>
          </>
        )}
      </div>
    </div>
  )
}
