import { company } from '../config/company'
import { track } from '../analytics/analytics'

// Посилання mailto: з подією email_click (place — де на сторінці)
export default function EmailLink({ className = '', place }) {
  return (
    <a className={className} href={`mailto:${company.email}`} onClick={() => track('email_click', { place })}>
      {company.email}
    </a>
  )
}
