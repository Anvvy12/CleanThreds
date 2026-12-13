import { company } from '../config/company'
import { useLang } from '../i18n'
import PhoneLink from './PhoneLink'
import { PhoneIcon } from './icons'

// Кругла зелена кнопка в правому нижньому куті: одразу дзвонить на номер компанії
export default function CallFab() {
  const { c } = useLang()
  return (
    <PhoneLink className="call-fab" place="call_fab" label={`${c.callNow} ${company.phone}`}>
      <PhoneIcon />
    </PhoneLink>
  )
}
