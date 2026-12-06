import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Building2,
  House,
  Landmark,
  UsersRound,
  UploadCloud,
  AlertCircle,
  ArrowLeft,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { createListing, fetchListingById, updateListing } from '../services/api'

const LISTING_TYPES = [
  { value: 'PG', label: 'PG Accommodation', icon: Building2 },
  { value: 'Flat', label: 'Flat on Rent', icon: House },
  { value: 'Bungalow', label: 'Bungalow', icon: Landmark },
  { value: 'Roommate Needed', label: 'Roommate / Flatmate Needed', icon: UsersRound },
]

const SHARING_OPTIONS = [
  'Single Sharing',
  'Double Sharing',
  'Triple Sharing',
  'Private Room',
  'Entire Property',
  'Flatmate / Shared',
]

const AMENITY_OPTIONS = [
  'WiFi',
  'AC',
  'Food Included',
  'Laundry',
  'Near Metro',
  'Near Station',
  'Kitchen',
  'Washing Machine',
  'Study Desk',
  'Security',
  'Parking',
]

const PRESET_IMAGES = [
  {
    label: 'Cozy PG Room',
    url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
  },
  {
    label: 'Modern Flat',
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800',
  },
  {
    label: 'Shared Apartment',
    url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
  },
  {
    label: 'Studio Room',
    url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800',
  },
]

const AREA_SUGGESTIONS = [
  'Andheri West, Mumbai',
  'Vile Parle, Mumbai',
  'Powai, Mumbai',
  'DN Nagar, Andheri West, Mumbai',
  'Bandra West, Mumbai',
  'Dadar East, Mumbai',
  'Thane West, Mumbai',
  'Goregaon East, Mumbai',
]

function UploadListing({ onListingSaved, onOpenAuthModal }) {
  const { id } = useParams()
  const isEditMode = Boolean(id)
  const navigate = useNavigate()
  const { user } = useAuth()
  const formRef = useRef(null)

  const [formData, setFormData] = useState({
    title: '',
    type: 'Roommate Needed',
    location: '',
    rent: '',
    deposit: '',
    sharing: 'Double Sharing',
    preferredGender: 'Any',
    available: 'Available Now',
    description: '',
    amenities: ['WiFi'],
    image: PRESET_IMAGES[2].url,
    contactName: user?.name || '',
    contactPhone: '',
    contactEmail: user?.email || '',
  })

  const [fieldErrors, setFieldErrors] = useState({})
  const [touchedFields, setTouchedFields] = useState({})
  const [serverError, setServerError] = useState('')
  const [loadingInitial, setLoadingInitial] = useState(isEditMode)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isEditMode && user) {
      setFormData((prev) => ({
        ...prev,
        contactName: prev.contactName || user.name,
        contactEmail: prev.contactEmail || user.email,
      }))
    }
  }, [user, isEditMode])

  useEffect(() => {
    if (!isEditMode) return
    let active = true
    setLoadingInitial(true)
    fetchListingById(id)
      .then(({ listing }) => {
        if (!active) return
        setFormData({
          title: listing.title || '',
          type: listing.type || 'PG',
          location: listing.location || '',
          rent: String(listing.rent ?? ''),
          deposit: String(listing.deposit ?? ''),
          sharing: listing.sharing || 'Double Sharing',
          preferredGender: listing.preferredGender || 'Any',
          available: listing.available || 'Available Now',
          description: listing.description || '',
          amenities: listing.amenities || [],
          image: listing.image || PRESET_IMAGES[0].url,
          contactName: listing.contactName || '',
          contactPhone: listing.contactPhone || '',
          contactEmail: listing.contactEmail || '',
        })
      })
      .catch((err) => {
        if (active) setServerError(err.message || 'Failed to load listing for editing.')
      })
      .finally(() => {
        if (active) setLoadingInitial(false)
      })
    return () => {
      active = false
    }
  }, [id, isEditMode])

  const validateField = (name, value) => {
    switch (name) {
      case 'title':
        if (!value.trim()) return 'Please enter a listing title.'
        if (value.trim().length < 5) return 'Title must be at least 5 characters.'
        return ''
      case 'location':
        if (!value.trim()) return 'Please enter the area or locality.'
        return ''
      case 'rent':
        if (!value || Number(value) < 500) return 'Enter a valid monthly rent (at least ₹500).'
        return ''
      case 'description':
        if (!value.trim()) return 'Please add a short description.'
        if (value.trim().length < 15) return 'Description must be at least 15 characters.'
        return ''
      case 'contactName':
        if (!value.trim()) return 'Contact name is required.'
        return ''
      case 'contactPhone':
        if (!/^[6-9]\d{9}$/.test(value.trim())) {
          return 'Enter a valid 10-digit Indian mobile number (starts with 6-9).'
        }
        return ''
      default:
        return ''
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (touchedFields[name] || fieldErrors[name]) {
      const err = validateField(name, value)
      setFieldErrors((prev) => ({ ...prev, [name]: err }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setTouchedFields((prev) => ({ ...prev, [name]: true }))
    const err = validateField(name, value)
    setFieldErrors((prev) => ({ ...prev, [name]: err }))
  }

  const toggleAmenity = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity)
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      }
    })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')

    const fieldsToCheck = ['title', 'location', 'rent', 'description', 'contactName', 'contactPhone']
    const nextErrors = {}
    const nextTouched = {}

    for (const field of fieldsToCheck) {
      nextTouched[field] = true
      const message = validateField(field, formData[field])
      if (message) nextErrors[field] = message
    }

    setTouchedFields((prev) => ({ ...prev, ...nextTouched }))
    setFieldErrors(nextErrors)

    const firstInvalidKey = fieldsToCheck.find((key) => nextErrors[key])
    if (firstInvalidKey) {
      const invalidEl = formRef.current?.querySelector(`[name="${firstInvalidKey}"]`)
      invalidEl?.focus()
      return
    }

    setSubmitting(true)
    try {
      const payload = {
        ...formData,
        rent: Number(formData.rent),
        deposit: Number(formData.deposit || 0),
        ownerId: user.id,
        ownerName: user.name,
        requesterId: user.id,
        requesterRole: user.role,
      }

      if (isEditMode) {
        const res = await updateListing(id, payload)
        await onListingSaved?.(res.listing, 'updated')
        navigate('/my-uploads')
      } else {
        const res = await createListing(payload)
        await onListingSaved?.(res.listing, 'created')
        navigate('/')
      }
    } catch (err) {
      setServerError(err.message || 'Could not save listing. Check your details and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!user) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="bg-[#f8faf8] border border-gray-200 rounded-3xl p-10">
          <UploadCloud size={42} className="mx-auto text-green-700 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900">Sign in to Upload a Listing</h1>
          <p className="text-gray-500 mt-2">
            Log in as a student to post a PG, flat on rent, or roommate requirement.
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

  if (loadingInitial) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-16 text-center text-gray-500">
        Loading listing details...
      </div>
    )
  }

  const inputClass = (name) =>
    `swapstay-input w-full border rounded-xl px-4 py-3 text-sm bg-white outline-none transition focus:ring-2 ${
      fieldErrors[name]
        ? 'user-invalid-fallback border-red-500 bg-red-50 focus:ring-red-100'
        : 'border-gray-300 focus:border-green-700 focus:ring-green-100'
    }`

  return (
    <section className="max-w-4xl mx-auto px-6 md:px-10 py-10 pb-20">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-green-700 mb-5"
      >
        <ArrowLeft size={16} />
        Back
      </button>

      <div className="bg-white border border-gray-200 rounded-3xl p-6 md:p-10 shadow-sm">
        <div className="border-b border-gray-100 pb-6 mb-8">
          <p className="text-green-700 font-semibold text-xs uppercase tracking-wider">
            {isEditMode ? 'Edit Listing' : 'Post on SwapStay'}
          </p>
          <h1 className="text-3xl font-bold text-gray-900 mt-1">
            {isEditMode
              ? 'Update your PG / Roommate Listing'
              : 'Upload PG, Flat or Roommate Requirement'}
          </h1>
          <p className="text-gray-500 text-sm mt-2">
            Once submitted, your listing is stored in MongoDB and appears immediately on the Student
            Dashboard.
          </p>
        </div>

        {serverError && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-800 px-4 py-3.5 rounded-2xl text-sm"
          >
            <AlertCircle size={18} className="shrink-0 mt-0.5 text-red-600" />
            <span>{serverError}</span>
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Category Selection (Radio group for 4 exclusive options) */}
          <fieldset>
            <legend className="text-sm font-semibold text-gray-900 mb-3">
              What are you listing? <span aria-hidden="true">*</span>
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {LISTING_TYPES.map((item) => {
                const Icon = item.icon
                const checked = formData.type === item.value
                return (
                  <label
                    key={item.value}
                    className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer transition ${
                      checked
                        ? 'border-green-700 bg-[#eaf3ec] text-green-900'
                        : 'border-gray-200 hover:border-green-400 text-gray-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="type"
                      value={item.value}
                      checked={checked}
                      onChange={handleChange}
                      className="accent-green-700"
                    />
                    <Icon size={18} className={checked ? 'text-green-700' : 'text-gray-400'} />
                    <span className="text-sm font-semibold">{item.label}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {/* Core Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="listing-title" className="block text-sm font-semibold text-gray-800 mb-1">
                Listing Title <span aria-hidden="true">*</span>
              </label>
              <span id="title-hint" className="block text-xs text-gray-500 mb-1.5">
                Example: Need 1 Female Flatmate near SPIT / Cozy Double Sharing PG in Andheri West
              </span>
              <input
                id="listing-title"
                name="title"
                type="text"
                required
                minLength={5}
                maxLength={100}
                value={formData.title}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(fieldErrors.title)}
                aria-describedby={fieldErrors.title ? 'title-hint title-error' : 'title-hint'}
                placeholder="Enter a clear, descriptive title"
                className={inputClass('title')}
              />
              {fieldErrors.title && (
                <p id="title-error" className="text-xs text-red-600 mt-1.5 font-medium">
                  {fieldErrors.title}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="listing-location" className="block text-sm font-semibold text-gray-800 mb-1">
                Area / Locality <span aria-hidden="true">*</span>
              </label>
              <span id="location-hint" className="block text-xs text-gray-500 mb-1.5">
                Include area and city for area-wise search filters.
              </span>
              <input
                id="listing-location"
                name="location"
                type="text"
                list="mumbai-areas"
                required
                value={formData.location}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(fieldErrors.location)}
                aria-describedby={
                  fieldErrors.location ? 'location-hint location-error' : 'location-hint'
                }
                placeholder="e.g. Andheri West, Mumbai"
                className={inputClass('location')}
              />
              <datalist id="mumbai-areas">
                {AREA_SUGGESTIONS.map((area) => (
                  <option key={area} value={area} />
                ))}
              </datalist>
              {fieldErrors.location && (
                <p id="location-error" className="text-xs text-red-600 mt-1.5 font-medium">
                  {fieldErrors.location}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="listing-available" className="block text-sm font-semibold text-gray-800 mb-1">
                Availability
              </label>
              <span className="block text-xs text-gray-500 mb-1.5">
                When can a student move in?
              </span>
              <input
                id="listing-available"
                name="available"
                type="text"
                value={formData.available}
                onChange={handleChange}
                placeholder="Available Now"
                className={inputClass('available')}
              />
            </div>

            <div>
              <label htmlFor="listing-rent" className="block text-sm font-semibold text-gray-800 mb-1">
                Monthly Rent (₹ per person) <span aria-hidden="true">*</span>
              </label>
              <input
                id="listing-rent"
                name="rent"
                type="text"
                inputMode="numeric"
                required
                value={formData.rent}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(fieldErrors.rent)}
                aria-describedby={fieldErrors.rent ? 'rent-error' : undefined}
                placeholder="e.g. 9000"
                className={inputClass('rent')}
              />
              {fieldErrors.rent && (
                <p id="rent-error" className="text-xs text-red-600 mt-1.5 font-medium">
                  {fieldErrors.rent}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="listing-deposit" className="block text-sm font-semibold text-gray-800 mb-1">
                Security Deposit (₹)
              </label>
              <input
                id="listing-deposit"
                name="deposit"
                type="text"
                inputMode="numeric"
                value={formData.deposit}
                onChange={handleChange}
                placeholder="e.g. 15000 (or 0)"
                className={inputClass('deposit')}
              />
            </div>

            <div>
              <label htmlFor="listing-sharing" className="block text-sm font-semibold text-gray-800 mb-1">
                Sharing / Room Type <span aria-hidden="true">*</span>
              </label>
              <select
                id="listing-sharing"
                name="sharing"
                value={formData.sharing}
                onChange={handleChange}
                className={inputClass('sharing')}
              >
                {SHARING_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-semibold text-gray-800 mb-2">
                Preferred Gender
              </span>
              <div className="flex gap-3">
                {['Any', 'Boys', 'Girls'].map((g) => (
                  <label
                    key={g}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium cursor-pointer transition ${
                      formData.preferredGender === g
                        ? 'border-green-700 bg-[#eaf3ec] text-green-900'
                        : 'border-gray-300 text-gray-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="preferredGender"
                      value={g}
                      checked={formData.preferredGender === g}
                      onChange={handleChange}
                      className="accent-green-700"
                    />
                    <span>{g === 'Any' ? 'Co-ed / Any' : g}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Amenities */}
          <fieldset>
            <legend className="text-sm font-semibold text-gray-800 mb-2.5">
              Amenities &amp; Nearby Highlights
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {AMENITY_OPTIONS.map((amenity) => {
                const selected = formData.amenities.includes(amenity)
                return (
                  <label
                    key={amenity}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-xs font-semibold cursor-pointer transition ${
                      selected
                        ? 'bg-green-700 text-white border-green-700'
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-green-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleAmenity(amenity)}
                      className="visually-hidden"
                    />
                    <span>{amenity}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {/* Photo URL + Quick Presets */}
          <div>
            <label htmlFor="listing-image" className="block text-sm font-semibold text-gray-800 mb-1">
              Property Photo URL
            </label>
            <span className="block text-xs text-gray-500 mb-2">
              Paste an image URL or pick one of the preset room photos below.
            </span>
            <input
              id="listing-image"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className={inputClass('image')}
            />
            <div className="flex flex-wrap gap-2 mt-2.5">
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, image: preset.url }))}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    formData.image === preset.url
                      ? 'border-green-700 bg-[#eaf3ec] text-green-900'
                      : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-green-400'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="listing-description" className="block text-sm font-semibold text-gray-800 mb-1">
              Room &amp; Roommate Details <span aria-hidden="true">*</span>
            </label>
            <span id="desc-hint" className="block text-xs text-gray-500 mb-1.5">
              Mention distance from college/metro, house rules, food, or roommate preferences (min
              15 characters).
            </span>
            <textarea
              id="listing-description"
              name="description"
              rows={4}
              required
              minLength={15}
              value={formData.description}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(fieldErrors.description)}
              aria-describedby={fieldErrors.description ? 'desc-hint desc-error' : 'desc-hint'}
              placeholder="Describe the room, flatmates, distance from college..."
              className={inputClass('description')}
            />
            {fieldErrors.description && (
              <p id="desc-error" className="text-xs text-red-600 mt-1.5 font-medium">
                {fieldErrors.description}
              </p>
            )}
          </div>

          {/* Contact Information */}
          <fieldset className="bg-[#f8faf8] border border-gray-200 rounded-2xl p-5 space-y-4">
            <legend className="text-sm font-bold text-gray-900 px-1">
              Contact Information
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 mb-1">
                  Your Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="contactName"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.contactName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(fieldErrors.contactName)}
                  aria-describedby={fieldErrors.contactName ? 'cname-error' : undefined}
                  className={inputClass('contactName')}
                />
                {fieldErrors.contactName && (
                  <p id="cname-error" className="text-xs text-red-600 mt-1 font-medium">
                    {fieldErrors.contactName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-phone" className="block text-xs font-semibold text-gray-700 mb-1">
                  Mobile Number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-phone"
                  name="contactPhone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={formData.contactPhone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(fieldErrors.contactPhone)}
                  aria-describedby={fieldErrors.contactPhone ? 'cphone-error' : undefined}
                  placeholder="9820123456"
                  className={inputClass('contactPhone')}
                />
                {fieldErrors.contactPhone && (
                  <p id="cphone-error" className="text-xs text-red-600 mt-1 font-medium">
                    {fieldErrors.contactPhone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 mb-1">
                  Email (optional)
                </label>
                <input
                  id="contact-email"
                  name="contactEmail"
                  type="email"
                  autoComplete="email"
                  value={formData.contactEmail}
                  onChange={handleChange}
                  className={inputClass('contactEmail')}
                />
              </div>
            </div>
          </fieldset>

          <div className="flex items-center justify-end gap-4 pt-2">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-3 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-8 py-3 rounded-full text-sm font-semibold transition shadow-sm"
            >
              <UploadCloud size={17} />
              {submitting
                ? isEditMode
                  ? 'Saving Changes...'
                  : 'Publishing...'
                : isEditMode
                ? 'Save Changes'
                : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default UploadListing
