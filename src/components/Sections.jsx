import { useEffect, useRef, useState } from 'react'
import { company, clientLogos, prices } from '../content'
import { useLang } from '../i18n'
import { track } from '../lib/analytics'
import LeadForm from './LeadForm'
import { PhoneIcon, TgIcon, ViberIcon, CheckIcon, LineIcon, Logo } from './icons'

const YEAR = new Date().getFullYear()

function Title({ text, mark, light }) {
  return (
    <h2 className="title">
      {text} <span className={`mark ${light ? 'mark--light' : ''}`}>{mark}</span>
    </h2>
  )
}

export function CallButton({ onClick, className = '' }) {
  const { c } = useLang()
  return (
    <button className={`btn btn--blue btn--pulse ${className}`} onClick={onClick}>
      <span className="btn__ring">
        <PhoneIcon />
      </span>
      {c.call}
    </button>
  )
}

function PhoneLink({ className = '', place, children }) {
  return (
    <a className={className} href={company.phoneHref} onClick={() => track('phone_click', { place })}>
      {children || company.phone}
    </a>
  )
}

function Messengers({ place, big }) {
  return (
    <div className={`msgs ${big ? 'msgs--big' : ''}`}>
      <a
        className="msg msg--tg"
        href={company.telegram}
        target="_blank"
        rel="noreferrer"
        aria-label="Telegram"
        onClick={() => track('telegram_click', { place })}
      >
        <TgIcon />
        {big && 'Telegram'}
      </a>
      <a className="msg msg--viber" href={company.viber} aria-label="Viber" onClick={() => track('viber_click', { place })}>
        <ViberIcon />
        {big && 'Viber'}
      </a>
    </div>
  )
}

export function Header({ onCall }) {
  const { c, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header__row">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {c.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <button className="btn btn--outline nav__lang" onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}>
            {lang === 'uk' ? 'English' : 'Українська'}
          </button>
          <button
            className="btn btn--blue nav__call"
            onClick={() => {
              setOpen(false)
              onCall('menu')
            }}
          >
            {c.call}
          </button>
        </nav>
        <div className="header__right">
          <div className="phone-pill">
            <PhoneLink className="phone-pill__num" place="header" />
            <a
              href={company.telegram}
              aria-label="Telegram"
              target="_blank"
              rel="noreferrer"
              onClick={() => track('telegram_click', { place: 'header' })}
            >
              <TgIcon />
            </a>
            <a href={company.viber} aria-label="Viber" onClick={() => track('viber_click', { place: 'header' })}>
              <ViberIcon />
            </a>
          </div>
          <button
            className="lang"
            onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}
            aria-label={lang === 'uk' ? 'Switch to English' : 'Українською'}
          >
            {lang === 'uk' ? 'EN' : 'UA'}
          </button>
          <button className="burger" aria-label={c.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}

export function Hero({ onCall }) {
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
          <p className="hero__sub">{h.sub}</p>
          <ul className="hero__facts">
            {h.facts.map(([b, t]) => (
              <li key={t}>
                <b>{b}</b> {t}
              </li>
            ))}
          </ul>
          <div className="hero__btns">
            <CallButton onClick={() => onCall('hero')} />
            <a href="#prices" className="btn btn--outline">
              {h.prices}
            </a>
          </div>
        </div>
        <div className="hero__media">
          <div className="hero__photo">
            <img src="photos/hero.jpg" alt={h.alt} fetchPriority="high" />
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
            <span className="badge__dot" />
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

function ServiceCard({ s, onCall }) {
  const { c } = useLang()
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
        <button className="btn btn--blue btn--sm" onClick={() => onCall(`card_${s.id}`)}>
          {t.calc}
        </button>
      </div>
    </article>
  )
}

export function Services({ onCall }) {
  const { c } = useLang()
  return (
    <section className="services" id="services">
      <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70C240 10 480 0 720 40s480 80 720 20V120H0Z" />
      </svg>
      <div className="band band--mint">
        <div className="wrap">
          <Title text={c.services.title} mark={c.services.mark} light />
          <div className="cards">
            {c.services.items.map((s) => (
              <ServiceCard key={s.id} s={s} onCall={onCall} />
            ))}
          </div>
        </div>
      </div>
      <svg className="wave wave--bottom" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1440V50C1200 110 960 120 720 80S240 20 0 60Z" />
      </svg>
    </section>
  )
}

function PriceTable({ icon, title, cols, rows }) {
  return (
    <div className="ptable">
      <h3 className="ptable__title">
        <span className="ptable__icon">
          <LineIcon name={icon} />
        </span>
        {title}
      </h3>
      <table>
        <thead>
          <tr>
            <th scope="col">{cols[0]}</th>
            <th scope="col">{cols[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, price, unit]) => (
            <tr key={label}>
              <td>{label}</td>
              <td className="ptable__price">
                <b>{price}</b> {unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Prices({ onCall }) {
  const { c } = useLang()
  const p = c.prices
  const carpet = p.carpet.rows.map((label, i) => [label, prices.carpet[i], p.carpet.unit])
  const furniture = p.furniture.rows.map(([label, unit], i) => [label, prices.furniture[i], unit])
  return (
    <section className="band" id="prices">
      <div className="wrap">
        <Title text={p.title} mark={p.mark} />
        <div className="ptables">
          <PriceTable icon="area" title={p.carpet.title} cols={p.carpet.cols} rows={carpet} />
          <PriceTable icon="sofa" title={p.furniture.title} cols={p.furniture.cols} rows={furniture} />
        </div>
        <div className="pinfo">
          <div className="pinfo__item">
            <span className="pinfo__icon">
              <LineIcon name="drop" />
            </span>
            <div>
              <h3>{p.minTitle}</h3>
              <p>{p.minText}</p>
            </div>
          </div>
          <div className="pinfo__item">
            <span className="pinfo__icon">
              <LineIcon name="wave" />
            </span>
            <div>
              <h3>{p.estTitle}</h3>
              <p>{p.estText}</p>
            </div>
          </div>
          <CallButton onClick={() => onCall('prices')} className="pinfo__btn" />
        </div>
      </div>
    </section>
  )
}

function Slider({ item }) {
  const { c } = useLang()
  const r = c.results
  const [pos, setPos] = useState(50)
  return (
    <figure className="ba">
      <div className="ba__frame">
        <img src={item.photo} alt={`${item.title} — ${r.after}`} loading="lazy" />
        <div className="ba__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={item.photo} alt={`${item.title} — ${r.before}`} loading="lazy" />
          <span className="ba__dirt" />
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
      <figcaption>{item.title}</figcaption>
    </figure>
  )
}

export function Results() {
  const { c } = useLang()
  const r = c.results
  return (
    <section className="band band--soft" id="results">
      <div className="wrap">
        <Title text={r.title} mark={r.mark} />
        <p className="lead">{r.sub}</p>
        <div className="ba-grid">
          {r.items.map((it) => (
            <Slider key={it.title} item={it} />
          ))}
        </div>
        <p className="demo-note">{r.demo}</p>
      </div>
    </section>
  )
}

// Монограма, поки немає файлу логотипа: перші літери слів назви
function monogram(name) {
  const words = name.replace(/[«»"]/g, '').split(/[\s,]+/).filter((w) => /^\p{L}/u.test(w))
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function ClientCarousel({ items, prev, next }) {
  const track = useRef(null)
  const paused = useRef(false)

  function step(dir) {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const w = card ? card.getBoundingClientRect().width + 16 : el.clientWidth
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    const atStart = el.scrollLeft <= 4
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' })
    else el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }

  // Автопрокрутка кожні 3 с; пауза при наведенні, фокусі чи дотику; вимкнена при prefers-reduced-motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (!paused.current && !document.hidden) step(1)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const pause = (v) => () => (paused.current = v)

  return (
    <div
      className="carousel"
      onMouseEnter={pause(true)}
      onMouseLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
      onTouchStart={pause(true)}
    >
      <button className="carousel__btn carousel__btn--prev" aria-label={prev} onClick={() => step(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
          <path d="m15 5-7 7 7 7" />
        </svg>
      </button>
      <ul className="carousel__track" ref={track}>
        {items.map(([name, caption], i) => (
          <li key={name} className="client">
            <span className={`client__logo client__logo--${i % 3}`}>
              {clientLogos[i] ? <img src={clientLogos[i]} alt="" loading="lazy" /> : monogram(name)}
            </span>
            <b className="client__name">{name}</b>
            <span className="client__caption">{caption}</span>
          </li>
        ))}
      </ul>
      <button className="carousel__btn carousel__btn--next" aria-label={next} onClick={() => step(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
          <path d="m9 5 7 7-7 7" />
        </svg>
      </button>
    </div>
  )
}

export function Clients() {
  const { c } = useLang()
  const k = c.clients
  return (
    <section className="band" id="clients">
      <div className="wrap">
        <Title text={k.title} mark={k.mark} />
        <p className="lead">{k.sub}</p>
        <ClientCarousel items={k.list} prev={k.prev} next={k.next} />
        <h3 className="subtitle">{k.casesTitle}</h3>
        <div className="cases">
          {k.cases.map((x) => (
            <article key={x.title} className="case">
              <p className="case__n">{x.n}</p>
              <h4>{x.title}</h4>
              <p>{x.text}</p>
              <span className="case__time">{x.time}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const chemIcons = ['drop', 'leaf', 'spot', 'air']

export function Chemicals() {
  const { c } = useLang()
  const ch = c.chemicals
  return (
    <section className="band band--soft" id="chemicals">
      <div className="wrap chem">
        <div className="chem__media">
          <img src="photos/chemicals.jpg" alt={ch.alt} loading="lazy" />
        </div>
        <div>
          <Title text={ch.title} mark={ch.mark} />
          <p className="lead lead--left">{ch.sub}</p>
          <ul className="chem__list">
            {ch.items.map(([t, d], i) => (
              <li key={t}>
                <span className="chem__icon">
                  <LineIcon name={chemIcons[i]} />
                </span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Contacts() {
  const { c } = useLang()
  const k = c.contacts
  return (
    <section className="contacts" id="contacts">
      <svg className="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60C240 110 480 120 720 80s480-70 720-30V120H0Z" />
      </svg>
      <div className="band band--blue">
        <div className="wrap contacts__grid">
          <div>
            <Title text={k.title} mark={k.mark} light />
            <p className="contacts__sub">{k.sub}</p>
            <PhoneLink className="contacts__phone" place="contacts" />
            <p className="contacts__hours">{k.hours}</p>
            <p className="contacts__write">{k.write}</p>
            <Messengers place="contacts" big />
          </div>
          <div className="contacts__card">
            <LeadForm source="contacts" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const { c } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <Logo />
        <span className="footer__text">
          © {YEAR} {company.name}. {c.footer}
        </span>
        <PhoneLink className="footer__phone" place="footer" />
      </div>
    </footer>
  )
}

export function MobileBar({ onCall }) {
  return (
    <div className="mobile-bar">
      <PhoneLink className="mobile-bar__phone" place="mobile_bar">
        <PhoneIcon />
        <span className="sr-only">{company.phone}</span>
      </PhoneLink>
      <CallButton onClick={() => onCall('mobile_bar')} />
    </div>
  )
}
