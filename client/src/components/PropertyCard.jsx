import { Link } from 'react-router-dom'
import {
  MapPin,
  IndianRupee,
  Users,
  Heart,
  Flag,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react'

function PropertyCard({
  property,
  currentUserId,
  isStudentLoggedIn,
  onToggleLike,
  onOpenReport,
  onOpenDetails,
  onDeleteListing,
  showOwnerActions = false,
}) {
  const likes = property.likes || []
  const reports = property.reports || []
  const isLiked = Boolean(currentUserId && likes.includes(currentUserId))
  const isReportedByUser = Boolean(
    currentUserId && reports.some((r) => r.reporterId === currentUserId)
  )
  const isOwner = Boolean(currentUserId && property.ownerId === currentUserId)

  const genderBadgeStyles =
    property.preferredGender === 'Boys'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : property.preferredGender === 'Girls'
      ? 'bg-pink-50 text-pink-700 border-pink-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200'

  return (
    <article className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition duration-300 flex flex-col">
      {/* Property Image */}
      <div className="relative h-56 overflow-hidden bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900 shadow-sm">
            {property.type}
          </span>
          {property.preferredGender && (
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold border shadow-sm ${genderBadgeStyles}`}
            >
              {property.preferredGender === 'Any' ? 'Co-ed / Any' : property.preferredGender}
            </span>
          )}
        </div>

        {/* Like Button (Student Dashboard) */}
        {isStudentLoggedIn && (
          <button
            type="button"
            onClick={() => onToggleLike?.(property._id)}
            aria-label={isLiked ? `Unlike ${property.title}` : `Like ${property.title}`}
            aria-pressed={isLiked}
            className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm transition ${
              isLiked
                ? 'bg-rose-600 text-white hover:bg-rose-700'
                : 'bg-white/95 text-gray-700 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <Heart size={15} className={isLiked ? 'fill-white' : ''} />
            <span>{likes.length}</span>
          </button>
        )}
      </div>

      {/* Property Details */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-gray-900 leading-snug">
            {property.title}
          </h3>
          {isOwner && (
            <span className="shrink-0 bg-green-50 text-green-700 border border-green-200 px-2.5 py-0.5 rounded-full text-xs font-medium">
              Yours
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 mt-2 text-gray-500">
          <MapPin size={15} className="shrink-0 text-green-700" />
          <p className="text-sm truncate">{property.location}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4 bg-[#f8faf8] rounded-xl p-3.5">
          <div>
            <p className="text-xs text-gray-500">Monthly Rent</p>
            <p className="flex items-center font-bold text-gray-900 mt-0.5 text-base">
              <IndianRupee size={15} />
              {Number(property.rent).toLocaleString('en-IN')}
              <span className="text-xs font-normal text-gray-500 ml-0.5">/mo</span>
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">Accommodation</p>
            <p className="flex items-center gap-1.5 font-semibold text-gray-800 mt-0.5 text-sm">
              <Users size={15} className="text-green-700 shrink-0" />
              <span className="truncate">{property.sharing}</span>
            </p>
          </div>
        </div>

        {/* Amenities Preview */}
        {property.amenities?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3.5">
            {property.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-md text-xs font-medium"
              >
                {amenity}
              </span>
            ))}
            {property.amenities.length > 3 && (
              <span className="text-xs text-gray-500 px-1.5 py-1">
                +{property.amenities.length - 3} more
              </span>
            )}
          </div>
        )}

        <div className="mt-auto pt-4">
          <div className="border-t border-gray-100 pt-3.5 flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs text-green-700 font-semibold">{property.available}</p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenDetails?.(property)}
                className="inline-flex items-center gap-1.5 bg-[#eaf3ec] hover:bg-green-100 text-green-900 px-3.5 py-2 rounded-lg text-xs font-semibold transition"
              >
                <Eye size={14} />
                Details
              </button>

              {isStudentLoggedIn && !showOwnerActions && (
                <button
                  type="button"
                  onClick={() => onOpenReport?.(property)}
                  disabled={isReportedByUser}
                  title={
                    isReportedByUser
                      ? 'You already reported this listing'
                      : 'Report misleading or inappropriate listing'
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
                    isReportedByUser
                      ? 'bg-amber-50 text-amber-700 border border-amber-200 cursor-not-allowed'
                      : 'border border-gray-200 text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700'
                  }`}
                >
                  <Flag size={14} />
                  {isReportedByUser ? 'Reported' : 'Report'}
                </button>
              )}

              {showOwnerActions && isOwner && (
                <>
                  <Link
                    to={`/edit/${property._id}`}
                    className="inline-flex items-center gap-1 border border-gray-300 hover:border-green-600 hover:text-green-700 text-gray-700 px-3 py-2 rounded-lg text-xs font-semibold no-underline transition"
                  >
                    <Pencil size={13} />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDeleteListing?.(property)}
                    className="inline-flex items-center gap-1 border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 px-3 py-2 rounded-lg text-xs font-semibold transition"
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PropertyCard
