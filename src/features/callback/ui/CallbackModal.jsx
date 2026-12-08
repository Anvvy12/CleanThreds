import { useEffect } from 'react'
import LeadForm from './LeadForm'
import { useLang } from '@/shared/i18n'

export default function CallbackModal({ source, onClose }) {
  const { c } = useLang()

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={c.form.title} onMouseDown={onClose}>
      <div className="modal__box" onMouseDown={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label={c.form.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true" className="stroke-ico">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <LeadForm source={source} autoFocus onClose={onClose} />
      </div>
    </div>
  )
}
