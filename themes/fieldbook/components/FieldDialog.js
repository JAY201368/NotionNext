import { useEffect, useRef } from 'react'

export default function FieldDialog({
  children,
  className = '',
  labelledBy,
  onClose,
  trigger,
  onKeyDown
}) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const opener = trigger || document.activeElement
    const overflow = document.body.style.overflow
    dialog.showModal()
    dialog
      .querySelector('[data-fb-initial-focus]')
      ?.focus({ preventScroll: true })
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      if (opener?.isConnected) opener.focus?.({ preventScroll: true })
    }
  }, [trigger])

  return (
    <dialog
      ref={ref}
      className={'fb-dialog ' + className}
      aria-labelledby={labelledBy}
      onCancel={event => {
        event.preventDefault()
        onClose()
      }}
      onClick={event => {
        if (event.target === ref.current) onClose()
      }}
      onKeyDown={onKeyDown}
    >
      {children}
    </dialog>
  )
}
