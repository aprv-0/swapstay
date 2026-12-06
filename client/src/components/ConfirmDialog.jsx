import { Trash2, X } from 'lucide-react'
import { useDialogModal } from '../hooks/useDialogModal'

function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = 'Delete',
  onConfirm,
  onClose,
  loading = false,
}) {
  const dialogRef = useDialogModal(isOpen, onClose)

  return (
    <dialog
      ref={dialogRef}
      closedby="closerequest"
      aria-labelledby="confirm-dialog-title"
      className="w-[min(92vw,26rem)] rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
          <Trash2 size={20} />
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Cancel and close"
          className="text-gray-400 hover:text-gray-700 p-1 rounded-lg"
        >
          <X size={18} />
        </button>
      </div>

      <h1 id="confirm-dialog-title" className="text-lg font-bold text-gray-900 mt-4">
        {title}
      </h1>
      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{description}</p>

      <div className="flex items-center justify-end gap-3 mt-6">
        <button
          type="button"
          autoFocus
          onClick={() => dialogRef.current?.close()}
          className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
        <button
          type="button"
          disabled={loading}
          onClick={onConfirm}
          className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold transition"
        >
          {loading ? 'Deleting...' : confirmLabel}
        </button>
      </div>
    </dialog>
  )
}

export default ConfirmDialog
