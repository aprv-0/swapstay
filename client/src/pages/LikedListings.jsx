import { Link } from 'react-router-dom'
import { Heart, ArrowRight } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/PropertyCard'

function LikedListings({
  listings,
  loading,
  onToggleLike,
  onOpenReport,
  onOpenDetails,
  onOpenAuthModal,
}) {
  const { user } = useAuth()

  if (!user) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="bg-[#f8faf8] border border-gray-200 rounded-3xl p-10">
          <Heart size={40} className="mx-auto text-rose-500 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900">Sign in to view your Liked PGs</h1>
          <p className="text-gray-500 mt-2">
            Your saved PGs, flats, and roommate listings are stored in your student account.
          </p>
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold transition"
          >
            Login as Student
          </button>
        </div>
      </section>
    )
  }

  const likedListings = listings.filter((item) => (item.likes || []).includes(user.id))

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 min-h-[70vh]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <p className="text-green-700 font-semibold tracking-wider text-xs uppercase">
            Saved Shortlist
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            Liked PGs &amp; Flats ({likedListings.length})
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Listings saved by {user.name} in MongoDB. Click the heart icon to remove any stay.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#eaf3ec] hover:bg-green-100 text-green-900 px-5 py-2.5 rounded-full text-sm font-semibold no-underline transition shrink-0"
        >
          Browse More <ArrowRight size={16} />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="h-80 border border-gray-200 rounded-2xl bg-gray-100 animate-pulse"
            />
          ))}
        </div>
      ) : likedListings.length > 0 ? (
        <div className="property-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
          {likedListings.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              currentUserId={user.id}
              isStudentLoggedIn
              onToggleLike={onToggleLike}
              onOpenReport={onOpenReport}
              onOpenDetails={onOpenDetails}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#f8faf8] rounded-3xl border border-gray-100 mt-8">
          <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
            <Heart size={26} className="text-rose-500" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">No liked listings yet</h2>
          <p className="text-gray-500 mt-2 max-w-md mx-auto text-sm">
            Tap the heart button on any PG, flat, or roommate card on the dashboard to shortlist it
            here.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold no-underline transition"
          >
            Explore Listings <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </section>
  )
}

export default LikedListings
