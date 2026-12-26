import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import { usePreferences } from '../../contexts/Preferences'

export default function Dialog({ children, onClose, title, className = '' }) {
  const ref = useRef(null)
  const { t } = usePreferences()

  useEffect(() => {
    const dialog = ref.current
    const previous = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      previous?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby="dialog-heading"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <div className="dialog-inner">
        <div className="flex items-center justify-between gap-4">
          <h2 id="dialog-heading">{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label={t.close}>
            <X size={22} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
