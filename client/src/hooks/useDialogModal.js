import { useEffect, useRef } from 'react'

/**
 * Manages native <dialog> showModal/close lifecycle with a pointer-based
 * light-dismiss fallback for browsers without `closedby="any"`.
 */
export function useDialogModal(isOpen, onClose) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose?.()
    }

    dialog.addEventListener('close', handleClose)

    // Light-dismiss fallback when `closedby="any"` is unsupported
    let pressedOutside = false
    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect()
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
    }

    const handlePointerDown = (event) => {
      pressedOutside = isOutside(event)
    }

    const handlePointerUp = (event) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(event)) {
        dialog.close()
      }
      pressedOutside = false
    }

    dialog.addEventListener('pointerdown', handlePointerDown)
    dialog.addEventListener('pointerup', handlePointerUp)

    return () => {
      dialog.removeEventListener('close', handleClose)
      dialog.removeEventListener('pointerdown', handlePointerDown)
      dialog.removeEventListener('pointerup', handlePointerUp)
    }
  }, [onClose])

  return dialogRef
}
