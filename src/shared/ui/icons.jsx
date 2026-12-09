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
// Знак логотипа (без тексту): крапля, нитка-нескінченність, два крісла.
// Геометрія знята з оригінального макета (координати 1024×1024), viewBox обрізаний по знаку.
const MARK = {
  navy: '#132d50',
  ring: '#1f9cbc',
  drop: 'M511 272C490 308 408 400 408 477A103.5 103.5 0 0 0 614 477C614 400 532 308 511 272Z',
  thread: 'M458 366C455.8 364.5 450.8 359.7 445 357C439.2 354.3 433.0 352.2 423 350C413.0 347.8 398.0 343.8 385 344C372.0 344.2 355.8 347.7 345 351C334.2 354.3 326.8 359.8 320 364C313.2 368.2 308.5 372.0 304 376C299.5 380.0 296.2 384.0 293 388C289.8 392.0 287.5 396.0 285 400C282.5 404.0 280.0 408.0 278 412C276.0 416.0 274.7 418.0 273 424C271.3 430.0 269.0 440.0 268 448C267.0 456.0 266.6 464.0 267 472C267.4 480.0 268.3 488.0 270.5 496C272.7 504.0 275.7 512.0 280 520C284.3 528.0 291.5 538.0 296.5 544C301.5 550.0 304.9 552.2 310 556C315.1 559.8 320.3 564.2 327 567C333.7 569.8 340.3 572.2 350 572.5C359.7 572.8 374.5 571.8 385 569C395.5 566.2 405.3 560.2 413 556C420.7 551.8 425.3 548.0 431 544C436.7 540.0 440.2 538.0 447 532C453.8 526.0 462.8 518.0 472 508C481.2 498.0 492.7 484.0 502 472C511.3 460.0 518.6 448.0 528 436C537.4 424.0 549.0 410.0 558.5 400C568.0 390.0 574.8 384.0 585 376C595.2 368.0 607.2 357.7 620 352C632.8 346.3 649.2 342.0 662 342C674.8 342.0 687.5 348.3 697 352C706.5 355.7 711.7 358.0 719 364C726.3 370.0 735.6 380.0 741 388C746.4 396.0 749.0 403.0 751.5 412C754.0 421.0 756.0 432.0 756 442C756.0 452.0 753.8 463.0 751.5 472C749.2 481.0 746.8 488.0 742 496C737.2 504.0 728.5 513.0 722.5 520C716.5 527.0 710.8 533.3 706 538C701.2 542.7 696.0 546.3 694 548',
  band: 'M431 544C433.7 542.0 440.2 538.0 447 532C453.8 526.0 462.8 518.0 472 508C481.2 498.0 492.7 484.0 502 472C511.3 460.0 518.6 448.0 528 436C537.4 424.0 549.0 410.0 558.5 400C568.0 390.0 578.1 382.0 585 376C591.9 370.0 597.5 366.0 600 364',
  chairFill: 'M348 400Q348 391 357 391H432L412 550H337Q319 550 319 532V494L303 470V460C303 446 313 437 330 437H348Z',
  chairLines: 'M348 434V403Q348 391 360 391H432M319 532V494Q319 486 311 481Q303 476 303 464V460C303 446 313 437 330 437H350Q369 437 369 456V476H395M334 452Q346 451 346 465V478Q346 488 356 487Q365 486 369 476M351 489V509Q351 516 359 516H399M319 532Q319 550 337 550H412',
  stars: [
    ['M552 491Q556.16 512.84 578 517Q556.16 521.16 552 543Q547.84 521.16 526 517Q547.84 512.84 552 491Z', '#fff'],
    ['M580.5 449Q583.38 464.12 598.5 467Q583.38 469.88 580.5 485Q577.62 469.88 562.5 467Q577.62 464.12 580.5 449Z', '#fff'],
    ['M590 271Q594.96 297.04 621 302Q594.96 306.96 590 333Q585.04 306.96 559 302Q585.04 297.04 590 271Z', '#0ab6d7'],
  ],
}

export function LogoMark() {
  const id = useId()
  const clip = `${id}-drop`
  const chair = `${id}-chair`
  const { navy, ring } = MARK
  return (
    <svg viewBox="256 259 512 330" aria-hidden="true" className="logo__mark">
      <defs>
        <clipPath id={clip}>
          <path d={MARK.drop} />
        </clipPath>
        <g id={chair} stroke={navy} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round">
          <path d={MARK.chairFill} fill="#fff" stroke="none" />
          <path d={MARK.chairLines} fill="none" />
          <path d="M340 554V582H356L366 554" fill="#fff" />
        </g>
      </defs>
      <path d={MARK.thread} fill="none" stroke={ring} strokeWidth="12" strokeLinecap="round" />
      <use href={`#${chair}`} />
      <use href={`#${chair}`} transform="matrix(-1 0 0 1 1023 0)" />
      <path d={MARK.drop} fill="#14b2d8" />
      <path clipPath={`url(#${clip})`} d="M380 640L472 508L558 400L640 300L700 300V640Z" fill="#229fc1" />
      <path d="M489 346C470 372 433 420 431 466Q431 482 441 481Q451 480 451 468C452 430 470 390 491 350Z" fill="#fff" />
      <path d={MARK.drop} fill="none" stroke={navy} strokeWidth="12" strokeLinejoin="round" />
      <path clipPath={`url(#${clip})`} d={MARK.band} fill="none" stroke="#fff" strokeWidth="42" strokeLinecap="round" />
      <path d={MARK.band} fill="none" stroke={ring} strokeWidth="14" strokeLinecap="round" />
      {MARK.stars.map(([d, fill]) => (
        <path key={d} d={d} fill={fill} />
      ))}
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
