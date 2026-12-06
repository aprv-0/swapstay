import {
  X,
  MapPin,
  IndianRupee,
  Users,
  Phone,
  Mail,
  User,
  Heart,
  Flag,
  CheckCircle2,
} from 'lucide-react'
import { useDialogModal } from '../hooks/useDialogModal'

function PropertyDetailsModal({
  property,
  isOpen,
  onClose,
  currentUserId,
  isStudentLoggedIn,
  onToggleLike,
  onOpenReport,
}) {
  const dialogRef = useDialogModal(isOpen, onClose)

  if (!property) return null

  const likes = property.likes || []
  const reports = property.reports || []
  const isLiked = Boolean(currentUserId && likes.includes(currentUserId))
  const isReported = Boolean(
    currentUserId && reports.some((r) => r.reporterId === currentUserId)
  )

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="property-details-title"
      className="w-[min(94vw,44rem)] rounded-3xl border border-gray-200 bg-white p-0 shadow-2xl overflow-hidden"
    >
      <div className="relative h-60 bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close listing details"
          autoFocus
          className="absolute top-4 right-4 bg-white/95 hover:bg-white text-gray-800 p-2 rounded-full shadow-md transition"
        >
          <X size={20} />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="bg-white/95 px-3 py-1 rounded-full text-xs font-semibold text-gray-900">
            {property.type}
          </span>
          <span className="bg-green-700 text-white px-3 py-1 rounded-full text-xs font-semibold">
            {property.available}
          </span>
        </div>
      </div>

      <div className="p-6 md:p-8 max-h-[65vh] overflow-y-auto space-y-6">
        <div>
          <h1
            id="property-details-title"
            className="text-2xl font-bold text-gray-900 leading-snug"
          >
            {property.title}
          </h1>
          <p className="flex items-center gap-1.5 text-gray-600 mt-2 text-sm">
            <MapPin size={16} className="text-green-700 shrink-0" />
            {property.location}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#f8faf8] p-4 rounded-2xl">
          <div>
            <p className="text-xs text-gray-500">Monthly Rent</p>
            <p className="flex items-center font-bold text-gray-900 mt-1">
              <IndianRupee size={15} />
              {Number(property.rent).toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Deposit</p>
            <p className="flex items-center font-bold text-gray-900 mt-1">
              <IndianRupee size={15} />
              {Number(property.deposit || 0).toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Sharing</p>
            <p className="flex items-center gap-1 font-semibold text-gray-800 mt-1 text-sm">
              <Users size={14} className="text-green-700" />
              {property.sharing}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Preference</p>
            <p className="font-semibold text-gray-800 mt-1 text-sm">
              {property.preferredGender === 'Any'
                ? 'Co-ed / Any'
                : `${property.preferredGender} Only`}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2">
            About this Stay / Requirement
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm">{property.description}</p>
        </div>

        {property.amenities?.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
              Amenities &amp; Highlights
            </h2>
            <div className="flex flex-wrap gap-2">
              {property.amenities.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 bg-[#eaf3ec] text-green-900 px-3 py-1.5 rounded-full text-xs font-medium"
                >
                  <CheckCircle2 size={13} className="text-green-700" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 space-y-2.5">
          <h2 className="text-sm font-semibold text-gray-900">Contact Uploader</h2>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
            <span className="inline-flex items-center gap-1.5">
              <User size={15} className="text-green-700" />
              {property.contactName}
            </span>
            <a
              href={`tel:${property.contactPhone}`}
              className="inline-flex items-center gap-1.5 text-green-700 font-semibold hover:underline"
            >
              <Phone size={15} />
              {property.contactPhone}
            </a>
            {property.contactEmail && (
              <a
                href={`mailto:${property.contactEmail}`}
                className="inline-flex items-center gap-1.5 text-gray-700 hover:text-green-700 hover:underline"
              >
                <Mail size={15} />
                {property.contactEmail}
              </a>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 pt-2 border-t border-gray-100 flex-wrap">
          {isStudentLoggedIn ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleLike?.(property._id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isLiked
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-gray-100 text-gray-800 hover:bg-rose-50 hover:text-rose-700'
                }`}
              >
                <Heart size={16} className={isLiked ? 'fill-white' : ''} />
                {isLiked ? `Liked (${likes.length})` : `Like (${likes.length})`}
              </button>

              <button
                type="button"
                disabled={isReported}
                onClick={() => {
                  dialogRef.current?.close()
                  onOpenReport?.(property)
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                  isReported
                    ? 'bg-amber-50 text-amber-700 border border-amber-200 cursor-not-allowed'
                    : 'border border-gray-300 text-gray-700 hover:border-red-300 hover:bg-red-50 hover:text-red-700'
                }`}
              >
                <Flag size={16} />
                {isReported ? 'Already Reported' : 'Report Listing'}
              </button>
            </div>
          ) : (
            <p className="text-xs text-gray-500">
              Log in as a student to like or report this listing.
            </p>
          )}

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition ml-auto"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default PropertyDetailsModal
