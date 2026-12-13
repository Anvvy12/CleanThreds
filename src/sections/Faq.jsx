import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'

export default function Faq() {
  const { c } = useLang()
  const f = c.faq
  return (
    <section className="band band--soft" id="faq">
      <div className="wrap">
        <Title text={f.title} mark={f.mark} />
        <div className="faq">
          {f.items.map(([q, a]) => (
            <details className="faq__item" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
