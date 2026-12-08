import { useLang } from '@/shared/i18n'
import { PhoneIcon } from '@/shared/ui/icons'
import { useOpenCallback } from '../callback-context'

// Кругла кнопка дзвінка, закріплена в правому нижньому куті (усі екрани)
export default function CallFab() {
  const { c } = useLang()
  const openCallback = useOpenCallback()
  return (
    <button type="button" className="call-fab" onClick={() => openCallback('call_fab')} aria-label={c.call} title={c.call}>
      <PhoneIcon />
    </button>
  )
}
