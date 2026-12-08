import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import ServiceCard from './ServiceCard'

export default function Services() {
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
              <ServiceCard key={s.id} s={s} />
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
