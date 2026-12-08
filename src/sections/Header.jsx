import { useState } from 'react'
import { company } from '@/shared/config/company'
import { useLang } from '@/shared/i18n'
import { Logo, PhoneIcon } from '@/shared/ui/icons'
import PhoneLink from '@/shared/ui/PhoneLink'
import Messengers from '@/shared/ui/Messengers'
import { useOpenCallback } from '@/features/callback'

export default function Header() {
  const { c, lang, setLang } = useLang()
  const openCallback = useOpenCallback()
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap header__row">
        <Logo />
        <nav className={`nav ${open ? 'is-open' : ''}`}>
          {c.nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <button
            className="btn btn--blue nav__call"
            onClick={() => {
              setOpen(false)
              openCallback('menu')
            }}
          >
            {c.call}
          </button>
          <PhoneLink className="nav__phone" place="menu">
            <PhoneIcon />
            {company.phone}
          </PhoneLink>
          <div className="nav__msgs">
            <Messengers place="menu" big />
          </div>
        </nav>
        <div className="header__right">
          <PhoneLink className="phone-pill" place="header">
            <PhoneIcon />
            <span className="phone-pill__num">{company.phone}</span>
          </PhoneLink>
          <Messengers place="header" />
          <button
            className="lang"
            onClick={() => setLang(lang === 'uk' ? 'en' : 'uk')}
            aria-label={lang === 'uk' ? 'Switch to English' : 'Українською'}
          >
            {lang === 'uk' ? 'EN' : 'UA'}
          </button>
          <button className="burger" aria-label={c.menu} aria-expanded={open} onClick={() => setOpen(!open)}>
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
