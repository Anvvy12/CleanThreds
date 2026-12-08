import { company } from '../config/company'
import { track } from '../analytics/analytics'

// Посилання tel: з подією phone_click (place — де на сторінці)
export default function PhoneLink({ className = '', place, children }) {
  return (
    <a className={className} href={company.phoneHref} onClick={() => track('phone_click', { place })}>
      {children || company.phone}
    </a>
  )
}
