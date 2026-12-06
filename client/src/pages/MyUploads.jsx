import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FolderKanban, PlusCircle } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PropertyCard from '../components/PropertyCard'
import ConfirmDialog from '../components/ConfirmDialog'

function MyUploads({
  listings,
  loading,
  onToggleLike,
  onOpenDetails,
  onDeleteListing,
  onOpenAuthModal,
}) {
  const { user } = useAuth()
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  if (!user) {
    return (
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="bg-[#f8faf8] border border-gray-200 rounded-3xl p-10">
          <FolderKanban size={40} className="mx-auto text-green-700 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900">Sign in to manage your uploads</h1>
          <p className="text-gray-500 mt-2">
            Edit or remove PG, flat, or roommate listings you have posted on SwapStay.
          </p>
          <button
            type="button"
            onClick={onOpenAuthModal}
            className="mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold"
          >
            Login as Student
          </button>
        </div>
      </section>
    )
  }

  const myListings = listings.filter((item) => item.ownerId === user.id)

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await onDeleteListing(deleteTarget._id)
      setDeleteTarget(null)
    } finally {
      setDeleting(false)
    }
  }

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 min-h-[70vh]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <p className="text-green-700 font-semibold tracking-wider text-xs uppercase">
            Manage Posts
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            My Uploaded Listings ({myListings.length})
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Update rent, availability, or remove listings posted by {user.name}.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-5 py-2.5 rounded-full text-sm font-semibold no-underline transition shrink-0"
        >
          <PlusCircle size={16} />
          New Upload
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
          {[1, 2].map((idx) => (
            <div
              key={idx}
              className="h-80 border border-gray-200 rounded-2xl bg-gray-100 animate-pulse"
            />
          ))}
        </div>
      ) : myListings.length > 0 ? (
        <div className="property-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
          {myListings.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              currentUserId={user.id}
              isStudentLoggedIn
              showOwnerActions
              onToggleLike={onToggleLike}
              onOpenDetails={onOpenDetails}
              onDeleteListing={setDeleteTarget}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-[#f8faf8] rounded-3xl border border-gray-100 mt-8">
          <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center mx-auto mb-4">
            <FolderKanban size={26} className="text-green-700" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">You haven't uploaded any listings yet</h2>
          <p className="text-gray-500 mt-2 max-w-md mx-auto text-sm">
            Looking for a flatmate or renting out a PG room? Publish your requirement and reach
            students around campus.
          </p>
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full text-sm font-semibold no-underline transition"
          >
            <PlusCircle size={16} />
            Upload Your First Listing
          </Link>
        </div>
      )}

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete this listing?"
        description={
          deleteTarget
            ? `Are you sure you want to permanently remove "${deleteTarget.title}" from SwapStay? This cannot be undone.`
            : ''
        }
        confirmLabel="Yes, Delete"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </section>
  )
}

export default MyUploads
