import { company } from '@/shared/config/company'
import { useLang } from '@/shared/i18n'
import { Logo } from '@/shared/ui/icons'
import EmailLink from '@/shared/ui/EmailLink'
import PhoneLink from '@/shared/ui/PhoneLink'

const YEAR = new Date().getFullYear()

export default function Footer() {
  const { c } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <Logo light />
        <span className="footer__text">
          © {YEAR} {company.name}. {c.footer}
          <a className="footer__privacy" href="privacy.html">
            {c.privacy}
          </a>
        </span>
        <div className="footer__contacts">
          <PhoneLink className="footer__phone" place="footer" />
          <EmailLink className="footer__email" place="footer" />
        </div>
      </div>
    </footer>
  )
}
