import { useId, useState } from 'react'
import { sendLead } from '../api/sendLead'
import { normalizePhone, PHONE_PREFIX } from '../lib/phone'
import { track } from '@/shared/analytics/analytics'
import { useLang } from '@/shared/i18n'
import { CheckIcon } from '@/shared/ui/icons'

// Форма «Замовити дзвінок»: у блоці контактів і в модалці
export default function LeadForm({ source, autoFocus = false, onClose }) {
  const { c, lang } = useLang()
  const f = c.form
  const id = useId()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState(PHONE_PREFIX)
  const [error, setError] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | done | fail

  async function submit(e) {
    e.preventDefault()
    const normalized = normalizePhone(phone)
    if (!normalized) {
      setError(true)
      return
    }
    setError(false)
    setStatus('sending')
    try {
      await sendLead({ name: name.trim(), phone: normalized, lang, source })
      track('generate_lead', { method: 'callback_form', source })
      setStatus('done')
      setName('')
      setPhone(PHONE_PREFIX)
    } catch {
      setStatus('fail')
    }
  }

  if (status === 'done') {
    return (
      <div className="lform lform--done" role="status">
        <span className="lform__check">
          <CheckIcon />
        </span>
        <h3>{f.doneTitle}</h3>
        <p>{f.doneText}</p>
        {onClose ? (
          <button className="btn btn--blue" onClick={onClose}>
            {f.ok}
          </button>
        ) : (
          <button className="btn btn--outline" onClick={() => setStatus('idle')}>
            {f.again}
          </button>
        )}
      </div>
    )
  }

  return (
    <form className="lform" onSubmit={submit} noValidate>
      <h3>{f.title}</h3>
      <p className="lform__sub">{f.sub}</p>
      <label className="field" htmlFor={`${id}-n`}>
        <span>{f.name}</span>
        <input
          id={`${id}-n`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={f.namePh}
          autoComplete="name"
          maxLength={80}
          autoFocus={autoFocus}
        />
      </label>
      <label className="field" htmlFor={`${id}-p`}>
        <span>{f.phone}&nbsp;*</span>
        <input
          id={`${id}-p`}
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value)
            if (error) setError(false)
          }}
          placeholder="+38 0__ ___ __ __"
          autoComplete="tel"
          aria-invalid={error}
          aria-describedby={error ? `${id}-e` : undefined}
          required
        />
      </label>
      {error && (
        <p className="field__error" id={`${id}-e`}>
          {f.phoneError}
        </p>
      )}
      {status === 'fail' && <p className="field__error">{f.fail}</p>}
      <button className="btn btn--blue btn--block" disabled={status === 'sending'}>
        {status === 'sending' ? f.sending : f.submit}
      </button>
      <p className="lform__note">{f.consent}</p>
    </form>
  )
}
