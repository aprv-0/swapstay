const API_BASE = import.meta.env.VITE_API_URL || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`)
  }
  return data
}

export async function fetchListings(filters = {}) {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'All') {
      params.set(key, String(value))
    }
  })
  const queryString = params.toString()
  return request(`/listings${queryString ? `?${queryString}` : ''}`)
}

export async function fetchListingById(id) {
  return request(`/listings/${id}`)
}

export async function createListing(payload) {
  return request('/listings', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updateListing(id, payload) {
  return request(`/listings/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export async function deleteListing(id, requester = {}) {
  const params = new URLSearchParams()
  if (requester.requesterId) params.set('requesterId', requester.requesterId)
  if (requester.requesterRole) params.set('requesterRole', requester.requesterRole)
  const qs = params.toString()
  return request(`/listings/${id}${qs ? `?${qs}` : ''}`, {
    method: 'DELETE',
  })
}

export async function toggleLikeListing(id, studentId) {
  return request(`/listings/${id}/like`, {
    method: 'POST',
    body: JSON.stringify({ studentId }),
  })
}

export async function reportListing(id, payload) {
  return request(`/listings/${id}/report`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function sendContactMessage(payload) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
