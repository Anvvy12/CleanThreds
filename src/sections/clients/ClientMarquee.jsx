import { clientLogos } from '@/shared/config/company'
import { monogram } from './monogram'

// Безкінечна стрічка клієнтів: список дубльовано, CSS зсуває його на половину ширини по колу.
// Пауза при наведенні; при prefers-reduced-motion — звичайна горизонтальна прокрутка.
export default function ClientMarquee({ items }) {
  const renderItems = (copy) =>
    items.map(([name, caption], i) => {
      const logo = clientLogos[i]
      return (
        <li key={`${copy}-${name}`} className="client" aria-hidden={copy ? 'true' : undefined}>
          <span className={`client__logo ${logo ? 'client__logo--img' : `client__logo--${i % 3}`}`}>
            {logo ? (
              <img src={logo.src} alt="" loading="lazy" className={logo.dark ? 'is-dark' : undefined} />
            ) : (
              monogram(name)
            )}
          </span>
          <b className="client__name">{name}</b>
          <span className="client__caption">{caption}</span>
        </li>
      )
    })
  return (
    <div className="marquee">
      <ul className="marquee__track">
        {renderItems(0)}
        {renderItems(1)}
      </ul>
    </div>
  )
}
