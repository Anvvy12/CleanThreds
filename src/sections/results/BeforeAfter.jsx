import { useState } from 'react'
import { useLang } from '@/shared/i18n'

export default function BeforeAfter({ item }) {
  const { c } = useLang()
  const r = c.results
  const [pos, setPos] = useState(50)
  // Демо: одне фото, «до» імітується фільтром і плямами
  const demo = !item.before
  return (
    <figure className="ba">
      <div className="ba__frame">
        <img src={item.after || item.photo} alt={`${item.title} — ${r.after}`} loading="lazy" />
        <div
          className={`ba__before ${demo ? 'ba__before--demo' : ''}`}
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img src={item.before || item.photo} alt={`${item.title} — ${r.before}`} loading="lazy" />
          {demo && <span className="ba__dirt" />}
        </div>
        <span className="ba__tag ba__tag--l">{r.before}</span>
        <span className="ba__tag ba__tag--r">{r.after}</span>
        <div className="ba__line" style={{ left: `${pos}%` }}>
          <span className="ba__knob">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
              <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
        <input
          className="ba__range"
          type="range"
          min="0"
          max="100"
          value={pos}
          onChange={(e) => setPos(+e.target.value)}
          aria-label={`${r.compare}: ${item.title}`}
        />
      </div>
      <figcaption>
        {item.title}
        {demo && <small className="ba__demo"> ({r.demo})</small>}
      </figcaption>
    </figure>
  )
}
