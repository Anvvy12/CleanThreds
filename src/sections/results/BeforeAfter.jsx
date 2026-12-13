import { useState } from 'react'
import { useLang } from '@/shared/i18n'

export default function BeforeAfter({ item }) {
  const { c } = useLang()
  const r = c.results
  const [pos, setPos] = useState(50)
  return (
    <figure className="ba">
      <div className="ba__frame">
        <img src={item.after} alt={`${item.title} — ${r.after}`} loading="lazy" />
        <div className="ba__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={item.before} alt={`${item.title} — ${r.before}`} loading="lazy" />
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
        {item.stock && <small className="ba__stock"> ({r.stock})</small>}
      </figcaption>
    </figure>
  )
}
