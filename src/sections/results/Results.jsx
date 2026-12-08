import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import BeforeAfter from './BeforeAfter'

export default function Results() {
  const { c } = useLang()
  const r = c.results
  return (
    <section className="band band--soft" id="results">
      <div className="wrap">
        <Title text={r.title} mark={r.mark} />
        <p className="lead">{r.sub}</p>
        <div className="ba-grid">
          {r.items.map((it) => (
            <BeforeAfter key={it.title} item={it} />
          ))}
        </div>
        <p className="demo-note">{r.demo}</p>
      </div>
    </section>
  )
}
