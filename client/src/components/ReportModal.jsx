import { useEffect, useState } from 'react'
import { Flag, X, AlertTriangle } from 'lucide-react'
import { useDialogModal } from '../hooks/useDialogModal'

const REPORT_REASONS = [
  'Fake or misleading listing',
  'Incorrect rent or availability',
  'Broker / spam content',
  'Inappropriate or unsafe listing',
  'Already occupied',
  'Other',
]

function ReportModal({ property, isOpen, onClose, onSubmitReport }) {
  const [reason, setReason] = useState(REPORT_REASONS[0])
  const [details, setDetails] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const dialogRef = useDialogModal(isOpen, onClose)

  useEffect(() => {
    if (isOpen) {
      setReason(REPORT_REASONS[0])
      setDetails('')
      setError('')
      setSubmitting(false)
    }
  }, [isOpen, property?._id])

  if (!property) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!reason) {
      setError('Please select a reason for reporting.')
      return
    }
    setSubmitting(true)
    setError('')
    try {
      await onSubmitReport(property._id, { reason, details })
      dialogRef.current?.close()
    } catch (err) {
      setError(err.message || 'Could not submit report. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="report-dialog-title"
      className="w-[min(92vw,30rem)] rounded-3xl border border-gray-200 bg-white p-0 shadow-2xl"
    >
      <div className="p-6 md:p-7">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h1 id="report-dialog-title" className="text-lg font-bold text-gray-900">
                Report Listing
              </h1>
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{property.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close report dialog"
            className="text-gray-400 hover:text-gray-700 p-1.5 rounded-lg"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm text-gray-600 mt-4">
          Reports are sent directly to the SwapStay admin review queue. Listings flagged by
          multiple students can be removed by the admin.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-gray-800 mb-1.5">
              Why are you reporting this listing? <span aria-hidden="true">*</span>
            </legend>
            {REPORT_REASONS.map((item) => (
              <label
                key={item}
                className="flex items-center gap-2.5 p-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 cursor-pointer text-sm text-gray-700"
              >
                <input
                  type="radio"
                  name="reportReason"
                  value={item}
                  checked={reason === item}
                  onChange={(e) => setReason(e.target.value)}
                  className="accent-red-600"
                />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>

          <div>
            <label htmlFor="report-details" className="block text-sm font-semibold text-gray-800 mb-1.5">
              Additional Details (optional)
            </label>
            <textarea
              id="report-details"
              name="details"
              rows={3}
              maxLength={400}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Share what seemed wrong (e.g. broker pretending to be student, wrong rent)..."
              className="w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600 bg-red-50 px-3.5 py-2.5 rounded-xl">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white text-sm font-semibold transition"
            >
              <Flag size={15} />
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  )
}

export default ReportModal
