import { CheckCircle2, AlertCircle, X } from 'lucide-react'

function StatusRegion({ toast, onDismiss }) {
  return (
    <div
      role="region"
      aria-label="Notifications"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-30 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toast && (
        <div
          className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-lg border ${
            toast.type === 'error'
              ? 'bg-red-50 border-red-200 text-red-900'
              : 'bg-green-900 border-green-800 text-white'
          }`}
        >
          {toast.type === 'error' ? (
            <AlertCircle size={20} className="text-red-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 size={20} className="text-green-400 shrink-0 mt-0.5" />
          )}
          <p className="text-sm font-medium flex-1 leading-snug">{toast.message}</p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="opacity-75 hover:opacity-100 p-0.5 rounded"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default StatusRegion
