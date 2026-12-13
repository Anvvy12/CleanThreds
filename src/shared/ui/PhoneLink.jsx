import { company } from '../config/company'
import { track } from '../analytics/analytics'

// Посилання tel: з подією phone_click (place — де на сторінці, label — підпис для кнопки без тексту)
export default function PhoneLink({ className = '', place, label, children }) {
  return (
    <a
      className={className}
      href={company.phoneHref}
      onClick={() => track('phone_click', { place })}
      aria-label={label}
      title={label}
    >
      {children || company.phone}
    </a>
  )
}
