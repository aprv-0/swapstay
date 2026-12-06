import { Link } from 'react-router-dom'
import { Heart, PlusCircle, RefreshCw, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import CategorySearch from '../components/CategorySearch'
import PropertyCard from '../components/PropertyCard'

function StudentDashboard({
  listings,
  loading,
  error,
  filters,
  setFilters,
  onClearFilters,
  onRetry,
  onToggleLike,
  onOpenReport,
  onOpenDetails,
  likedCount,
  onOpenAuthModal,
}) {
  const { user } = useAuth()

  const hasActiveFilters = Boolean(
    filters.category !== 'All Listings' ||
      filters.location.trim() !== '' ||
      filters.sharing !== 'All' ||
      filters.gender !== 'All' ||
      filters.maxRent !== ''
  )

  return (
    <>
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10">
        <div className="bg-[#f8faf8] border border-gray-100 rounded-3xl p-7 md:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            {user ? (
              <div className="inline-flex items-center gap-2 bg-[#eaf3ec] text-green-800 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
                <Sparkles size={14} />
                <span>Student Dashboard • Welcome, {user.name}</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 bg-gray-100 text-gray-700 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4">
                <span>Guest View • Log in to like, report, or upload stays</span>
              </div>
            )}

            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
              Find your perfect stay.
            </h1>

            <p className="text-gray-500 text-base md:text-lg mt-3 max-w-2xl">
              Discover verified PGs, flats, bungalows, and roommate requirements near your
              college.
            </p>
          </div>

          {user ? (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/liked"
                className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-green-600 text-gray-800 px-5 py-3 rounded-full text-sm font-semibold no-underline transition"
              >
                <Heart size={16} className="text-rose-500" />
                Liked PGs ({likedCount})
              </Link>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold no-underline transition shadow-sm"
              >
                <PlusCircle size={17} />
                Upload PG / Roommate
              </Link>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-3.5 rounded-full text-sm font-semibold transition shrink-0"
            >
              Student Login / Register
            </button>
          )}
        </div>
      </section>

      {/* Search and Area Filters */}
      <CategorySearch
        activeCategory={filters.category}
        setActiveCategory={(category) => setFilters((prev) => ({ ...prev, category }))}
        location={filters.location}
        setLocation={(location) => setFilters((prev) => ({ ...prev, location }))}
        sharing={filters.sharing}
        setSharing={(sharing) => setFilters((prev) => ({ ...prev, sharing }))}
        gender={filters.gender}
        setGender={(gender) => setFilters((prev) => ({ ...prev, gender }))}
        maxRent={filters.maxRent}
        setMaxRent={(maxRent) => setFilters((prev) => ({ ...prev, maxRent }))}
        onClearFilters={onClearFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Property Listings Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 mt-10 pb-16">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <h2 className="text-2xl font-semibold text-gray-900">
            Available Stays &amp; Roommates ({loading ? '...' : listings.length})
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="text-sm font-semibold text-green-700 hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {error && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          >
            <div>
              <h3 className="font-semibold text-red-900">Unable to load listings</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold shrink-0"
            >
              <RefreshCw size={15} />
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-2xl overflow-hidden animate-pulse"
              >
                <div className="h-56 bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                  <div className="h-16 bg-gray-100 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        ) : listings.length > 0 ? (
          <div className="property-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {listings.map((property) => (
              <PropertyCard
                key={property._id}
                property={property}
                currentUserId={user?.id}
                isStudentLoggedIn={Boolean(user)}
                onToggleLike={onToggleLike}
                onOpenReport={onOpenReport}
                onOpenDetails={onOpenDetails}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-3xl border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800">No properties found</h3>
            <p className="text-gray-500 mt-2">
              Try changing your area search or clearing filters.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-5 bg-green-700 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-green-800 transition"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export default StudentDashboard
