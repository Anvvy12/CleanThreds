import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import AreaCheck from './AreaCheck'

// Де працюємо: перевірка свого міста + повний список (згорнутий, але є в HTML для пошуку)
export default function Area() {
  const { c } = useLang()
  const a = c.area
  return (
    <section className="band" id="area">
      <div className="wrap">
        <div className="area">
          <div>
            <Title text={a.title} mark={a.mark} />
            <p className="lead">{a.sub}</p>
          </div>
          <AreaCheck />
        </div>
        <details className="area__all">
          <summary>{a.all}</summary>
          <div className="area__groups">
            {a.groups.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <p className="area__places">{g.places.join(', ')}.</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  )
}
