import { prices } from '@/shared/config/company'
import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import { LineIcon } from '@/shared/ui/icons'
import { CallButton } from '@/features/callback'
import PriceTable from './PriceTable'

export default function Prices() {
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
          <CallButton source="prices" className="pinfo__btn" />
        </div>
      </div>
    </section>
  )
}
