import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import { LineIcon } from '@/shared/ui/icons'

const chemIcons = ['drop', 'leaf', 'spot', 'air']

export default function Chemicals() {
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
