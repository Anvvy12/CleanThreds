import { company } from '../config/company'
import { track } from '../analytics/analytics'
import { TgIcon, ViberIcon, WhatsAppIcon } from './icons'

const MESSENGERS = [
  { id: 'telegram', label: 'Telegram', Icon: TgIcon, external: true },
  { id: 'viber', label: 'Viber', Icon: ViberIcon },
  { id: 'whatsapp', label: 'WhatsApp', Icon: WhatsAppIcon, external: true },
]

// Кнопки месенджерів: у шапці — круглі іконки, у меню й контактах (big) — з підписами.
// Подія: <id>_click (telegram_click, viber_click, whatsapp_click)
export default function Messengers({ place, big }) {
  return (
    <div className={`msgs ${big ? 'msgs--big' : ''}`}>
      {MESSENGERS.map(({ id, label, Icon, external }) => (
        <a
          key={id}
          className={`msg msg--${id}`}
          href={company[id]}
          aria-label={label}
          title={label}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          onClick={() => track(`${id}_click`, { place })}
        >
          <Icon />
          {big && label}
        </a>
      ))}
    </div>
  )
}
