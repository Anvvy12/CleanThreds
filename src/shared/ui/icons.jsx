import { useId } from 'react'

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
    </svg>
  )
}

export function TgIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.4 4.1 2.9 11.2c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.8.8s.6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.4-1.5ZM9.6 14.3l-.3 3.6-1.4-4.4 9.9-6.3-8.2 7.1Z" />
    </svg>
  )
}

// Слухавка всередині іконок месенджерів (та сама форма, що й PhoneIcon, зменшена)
const HANDSET =
  'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z'

export function ViberIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M7 3h10a4 4 0 0 1 4 4v6.5a4 4 0 0 1-4 4h-4.5L8 21v-3.5H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d={HANDSET} transform="translate(7.2 5.6) scale(.4)" />
      <path d="M13.5 6.8a3.3 3.3 0 0 1 3 3M13.3 4.9a5.3 5.3 0 0 1 5 5" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 20.5l1.3-4A8.6 8.6 0 1 1 8.6 19.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d={HANDSET} transform="translate(7 6.7) scale(.43)" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
      <path d="M5 12.5 10 17l9-10" />
    </svg>
  )
}

// Іконки для блоку засобів і цін (лінійні)
const lineIcons = {
  drop: 'M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3Z',
  leaf: 'M5 19c0-8 5-14 14-14 0 9-6 14-14 14Zm0 0 8-8',
  spot: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm-3 8 2 2 4-4',
  air: 'M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3',
  wave: 'M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0',
  area: 'M4 4h16v16H4zM4 9h16M9 4v16',
  sofa: 'M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v4H3v-4ZM5 17v2M19 17v2',
}

export function LineIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
      <path d={lineIcons[name]} />
    </svg>
  )
}

// Логотип «Чиста нитка»: килим із бахромою (нитки) + іскра чистоти, мінімалістично
// Знак логотипа: крапля + нитка-нескінченність + два крісла (без тексту)
export function LogoMark() {
  const clip = useId()
  const drop = 'M70 5C70 5 48 34 48 57a22 22 0 0 0 44 0C92 34 70 5 70 5Z'
  const band = 'M38 74C52 72 62 61 70 50S90 27 104 27'
  const star = (x, y, r) =>
    `M${x} ${y - r}l${r * 0.27} ${r * 0.73} ${r * 0.73} ${r * 0.27}-${r * 0.73} ${r * 0.27}L${x} ${y + r}l-${r * 0.27}-${r * 0.73}-${r * 0.73}-${r * 0.27} ${r * 0.73}-${r * 0.27}Z`
  return (
    <svg viewBox="0 0 140 90" aria-hidden="true" className="logo__mark">
      <defs>
        <clipPath id={clip}>
          <path d={drop} />
        </clipPath>
      </defs>
      <path
        d="M70 50C80 36 94 25 110 27C126 29 133 48 126 61C119 74 99 76 87 66C80 60 76 56 70 50C64 44 60 40 53 34C41 24 21 26 14 39C7 52 14 72 31 74C47 76 60 64 70 50Z"
        fill="none"
        stroke="#29a9dc"
        strokeWidth="4"
      />
      <g fill="#fff" stroke="#1d3557" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
        <rect x="24" y="35" width="30" height="18" rx="4" />
        <rect x="25" y="52" width="29" height="11" rx="3" />
        <rect x="15" y="44" width="12" height="20" rx="6" />
        <path d="M20 64v6M50 63v7" fill="none" />
        <rect x="86" y="35" width="30" height="18" rx="4" />
        <rect x="86" y="52" width="29" height="11" rx="3" />
        <rect x="113" y="44" width="12" height="20" rx="6" />
        <path d="M120 64v6M90 63v7" fill="none" />
      </g>
      <path d={drop} fill="#3bbbe8" stroke="#1d3557" strokeWidth="3" strokeLinejoin="round" />
      <path clipPath={`url(#${clip})`} d={band} fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <path d={band} fill="none" stroke="#29a9dc" strokeWidth="4" strokeLinecap="round" />
      <path d="M61 27C56 36 54 45 55 52" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
      <path fill="#fff" d={star(80, 64, 5)} />
      <path fill="#fff" d={star(73, 73.5, 3.5)} />
      <path fill="#29a9dc" d={star(92, 10, 6)} />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Чиста нитка">
      <LogoMark />
      <span>
        Чиста <b>нитка</b>
      </span>
    </a>
  )
}
