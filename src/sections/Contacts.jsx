import { useLang } from '@/shared/i18n'
import Title from '@/shared/ui/Title'
import PhoneLink from '@/shared/ui/PhoneLink'
import Messengers from '@/shared/ui/Messengers'
import { LeadForm } from '@/features/callback'

export default function Contacts() {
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
