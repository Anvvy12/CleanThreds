import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import ClientMarquee from './ClientMarquee'

export default function Clients() {
  const { c } = useLang()
  const k = c.clients
  return (
    <section className="band" id="clients">
      <div className="wrap">
        <Title text={k.title} mark={k.mark} />
        <p className="lead">{k.sub}</p>
        <ClientMarquee items={k.list} />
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
