import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'

// Де працюємо: Київ і міста області
export default function Area() {
  const { c } = useLang()
  const a = c.area
  return (
    <section className="band" id="area">
      <div className="wrap">
        <Title text={a.title} mark={a.mark} />
        <p className="lead">{a.sub}</p>
        <div className="area">
          {a.groups.map((g) => (
            <div className="area__card" key={g.title}>
              <h3>{g.title}</h3>
              <p>{g.text}</p>
              <ul className="area__list">
                {g.places.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
