import { useLang } from '@/shared/i18n'
import { PhoneIcon } from '@/shared/ui/icons'
import { useOpenCallback } from '../callback-context'

// Синя кнопка «Замовити дзвінок» з пульсом
export default function CallButton({ source, className = '' }) {
  const { c } = useLang()
  const openCallback = useOpenCallback()
  return (
    <button className={`btn btn--blue btn--pulse ${className}`} onClick={() => openCallback(source)}>
      <span className="btn__ring">
        <PhoneIcon />
      </span>
      {c.call}
    </button>
  )
}
