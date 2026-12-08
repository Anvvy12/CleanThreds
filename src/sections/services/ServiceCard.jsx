import { useState } from 'react'
import { useLang } from '@/shared/i18n'
import { CheckIcon } from '@/shared/ui/icons'
import { useOpenCallback } from '@/features/callback'

export default function ServiceCard({ s }) {
  const { c } = useLang()
  const openCallback = useOpenCallback()
  const t = c.services
  const [open, setOpen] = useState(false)
  return (
    <article className="card">
      <div className="card__photo">
        <img src={s.photo} alt={s.title} style={{ objectPosition: s.pos }} loading="lazy" />
        {open && (
          <ul className="card__list">
            {s.list.map((i) => (
              <li key={i}>
                <CheckIcon />
                {i}
              </li>
            ))}
          </ul>
        )}
      </div>
      <h3>{s.title}</h3>
      <p className="card__note">{s.note}</p>
      <p className="card__price">
        {t.from} {s.price}
      </p>
      <div className="card__btns">
        <button className="btn btn--outline btn--sm" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? t.hide : t.included}
        </button>
        <button className="btn btn--blue btn--sm" onClick={() => openCallback(`card_${s.id}`)}>
          {t.calc}
        </button>
      </div>
    </article>
  )
}
