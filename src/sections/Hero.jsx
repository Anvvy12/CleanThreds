import { useLang } from '@/shared/i18n'
import { CheckIcon, LineIcon } from '@/shared/ui/icons'
import { CallButton } from '@/features/callback'

const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function Hero() {
  const { c } = useLang()
  const h = c.hero
  return (
    <section className="hero" id="top">
      <div className="hero__blob" aria-hidden="true" />
      <div className="wrap hero__grid">
        <div>
          <h1>
            {h.title1} <br className="br-lg" />
            {h.title2} <span className="mark">{h.mark}</span>
          </h1>
          <p className="hero__lead">{h.lead}</p>
          <p className="hero__sub">{h.sub}</p>
          <ul className="hero__facts">
            {h.facts.map(([b, t]) => (
              <li key={t}>
                <b>{b}</b> {t}
              </li>
            ))}
          </ul>
          <div className="hero__btns">
            <CallButton source="hero" />
            <a href="#prices" className="btn btn--outline">
              {h.prices}
            </a>
          </div>
        </div>
        <div className="hero__media">
          <div className="hero__photo">
            {/* Відео без звуку, по колу. При «зменшити анімацію» в системі — лише кадр-постер */}
            <video
              src="video/hero.mp4"
              poster="video/hero-poster.jpg"
              autoPlay={!reducedMotion}
              muted
              loop
              playsInline
              preload="auto"
              aria-label={h.alt}
            />
          </div>
          <div className="badge badge--top">
            <span className="badge__icon">
              <CheckIcon />
            </span>
            <div>
              <b>{h.badge1[0]}</b>
              <small>{h.badge1[1]}</small>
            </div>
          </div>
          <div className="badge badge--bottom">
            <span className="badge__icon badge__icon--blue">
              <LineIcon name="drop" />
            </span>
            <div>
              <b>{h.badge2[0]}</b>
              <small>{h.badge2[1]}</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
