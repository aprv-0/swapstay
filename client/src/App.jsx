import { useCallback, useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { useAuth } from './context/AuthContext'
import {
  deleteListing,
  fetchListings,
  reportListing,
  toggleLikeListing,
} from './services/api'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PropertyDetailsModal from './components/PropertyDetailsModal'
import ReportModal from './components/ReportModal'
import AuthModal from './components/AuthModal'
import StatusRegion from './components/StatusRegion'

import StudentDashboard from './pages/StudentDashboard'
import LikedListings from './pages/LikedListings'
import UploadListing from './pages/UploadListing'
import MyUploads from './pages/MyUploads'
import AboutUs from './pages/AboutUs'
import ContactUs from './pages/ContactUs'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'

const INITIAL_FILTERS = {
  category: 'All Listings',
  location: '',
  sharing: 'All',
  gender: 'All',
  maxRent: '',
}

function App() {
  const { user } = useAuth()
  const routerLocation = useLocation()

  const [allListings, setAllListings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState(INITIAL_FILTERS)

  const [detailsProperty, setDetailsProperty] = useState(null)
  const [reportProperty, setReportProperty] = useState(null)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  const loadListings = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await fetchListings()
      setAllListings(data.listings || [])
    } catch (err) {
      setError(err.message || 'Could not reach the SwapStay server.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadListings()
  }, [loadListings])

  const filteredListings = useMemo(() => {
    return allListings.filter((property) => {
      const matchesCategory =
        filters.category === 'All Listings' ||
        property.type ===
          (filters.category === 'PGs'
            ? 'PG'
            : filters.category === 'Flats'
            ? 'Flat'
            : filters.category === 'Bungalows'
            ? 'Bungalow'
            : 'Roommate Needed')

      const matchesLocation =
        !filters.location.trim() ||
        property.location.toLowerCase().includes(filters.location.trim().toLowerCase()) ||
        property.title.toLowerCase().includes(filters.location.trim().toLowerCase())

      const matchesSharing = filters.sharing === 'All' || property.sharing === filters.sharing

      const matchesGender =
        filters.gender === 'All' || property.preferredGender === filters.gender

      const matchesRent =
        !filters.maxRent || Number(property.rent) <= Number(filters.maxRent)

      return (
        matchesCategory &&
        matchesLocation &&
        matchesSharing &&
        matchesGender &&
        matchesRent
      )
    })
  }, [allListings, filters])

  const likedCount = useMemo(() => {
    if (!user) return 0
    return allListings.filter((item) => (item.likes || []).includes(user.id)).length
  }, [allListings, user])

  const syncListingInState = (updatedListing) => {
    setAllListings((prev) =>
      prev.map((item) => (item._id === updatedListing._id ? updatedListing : item))
    )
    setDetailsProperty((prev) =>
      prev && prev._id === updatedListing._id ? updatedListing : prev
    )
  }

  const handleToggleLike = async (listingId) => {
    if (!user) {
      setAuthModalOpen(true)
      return
    }
    try {
      const res = await toggleLikeListing(listingId, user.id)
      syncListingInState(res.listing)
      showToast(res.liked ? 'Added to Liked PGs!' : 'Removed from Liked PGs.')
    } catch (err) {
      showToast(err.message || 'Failed to update like.', 'error')
    }
  }

  const handleSubmitReport = async (listingId, { reason, details }) => {
    if (!user) {
      setAuthModalOpen(true)
      return
    }
    const res = await reportListing(listingId, {
      reporterId: user.id,
      reporterName: user.name,
      reason,
      details,
    })
    syncListingInState(res.listing)
    showToast('Listing reported for admin review.')
  }

  const handleListingSaved = async (savedListing, mode) => {
    if (mode === 'created') {
      setAllListings((prev) => [savedListing, ...prev])
      showToast('Your listing is now live on the dashboard!')
    } else {
      syncListingInState(savedListing)
      showToast('Listing updated successfully!')
    }
  }

  const handleDeleteListing = async (listingId) => {
    if (!user) return
    try {
      await deleteListing(listingId, {
        requesterId: user.id,
        requesterRole: user.role,
      })
      setAllListings((prev) => prev.filter((item) => item._id !== listingId))
      showToast('Listing deleted successfully.')
    } catch (err) {
      showToast(err.message || 'Could not delete listing.', 'error')
    }
  }

  const anyModalOpen = Boolean(detailsProperty || reportProperty || authModalOpen)

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar likedCount={likedCount} onOpenAuthModal={() => setAuthModalOpen(true)} />

      <main className="flex-1">
        <div key={routerLocation.pathname} className="page-transition">
          <Routes location={routerLocation}>
            <Route
              path="/"
              element={
                <StudentDashboard
                  listings={filteredListings}
                  loading={loading}
                  error={error}
                  filters={filters}
                  setFilters={setFilters}
                  onClearFilters={() => setFilters(INITIAL_FILTERS)}
                  onRetry={loadListings}
                  onToggleLike={handleToggleLike}
                  onOpenReport={setReportProperty}
                  onOpenDetails={setDetailsProperty}
                  likedCount={likedCount}
                  onOpenAuthModal={() => setAuthModalOpen(true)}
                />
              }
            />
            <Route
              path="/liked"
              element={
                <LikedListings
                  listings={allListings}
                  loading={loading}
                  onToggleLike={handleToggleLike}
                  onOpenReport={setReportProperty}
                  onOpenDetails={setDetailsProperty}
                  onOpenAuthModal={() => setAuthModalOpen(true)}
                />
              }
            />
            <Route
              path="/upload"
              element={
                <UploadListing
                  onListingSaved={handleListingSaved}
                  onOpenAuthModal={() => setAuthModalOpen(true)}
                />
              }
            />
            <Route
              path="/edit/:id"
              element={
                <UploadListing
                  onListingSaved={handleListingSaved}
                  onOpenAuthModal={() => setAuthModalOpen(true)}
                />
              }
            />
            <Route
              path="/my-uploads"
              element={
                <MyUploads
                  listings={allListings}
                  loading={loading}
                  onToggleLike={handleToggleLike}
                  onOpenDetails={setDetailsProperty}
                  onDeleteListing={handleDeleteListing}
                  onOpenAuthModal={() => setAuthModalOpen(true)}
                />
              }
            />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs onNotify={showToast} />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/privacy" element={<Privacy />} />
          </Routes>
        </div>
      </main>

      <Footer />

      {/* Modals (<dialog>) */}
      <PropertyDetailsModal
        property={detailsProperty}
        isOpen={Boolean(detailsProperty)}
        onClose={() => setDetailsProperty(null)}
        currentUserId={user?.id}
        isStudentLoggedIn={Boolean(user)}
        onToggleLike={handleToggleLike}
        onOpenReport={setReportProperty}
      />

      <ReportModal
        property={reportProperty}
        isOpen={Boolean(reportProperty)}
        onClose={() => setReportProperty(null)}
        onSubmitReport={handleSubmitReport}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(msg) => showToast(msg)}
      />

      {/* Suppress toast notifications while a modal dialog is open */}
      {!anyModalOpen && <StatusRegion toast={toast} onDismiss={() => setToast(null)} />}
    </div>
  )
}

export default App
