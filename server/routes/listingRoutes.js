import express from 'express'
import mongoose from 'mongoose'
import Listing from '../models/Listing.js'

const router = express.Router()

const CATEGORY_TO_TYPE = {
  PGs: 'PG',
  Flats: 'Flat',
  Bungalows: 'Bungalow',
  'Roommate Needed': 'Roommate Needed',
}

function buildListingFilter(query) {
  const filter = {}
  const { category, type, location, sharing, gender, maxRent, likedBy, ownerId, reportedOnly } = query

  const resolvedType = type || CATEGORY_TO_TYPE[category] || (category && category !== 'All Listings' ? category : null)
  if (resolvedType && resolvedType !== 'All') {
    filter.type = resolvedType
  }

  if (location && location.trim()) {
    filter.location = { $regex: location.trim(), $options: 'i' }
  }

  if (sharing && sharing !== 'All') {
    filter.sharing = sharing
  }

  if (gender && gender !== 'All') {
    filter.preferredGender = gender
  }

  if (maxRent && Number(maxRent) > 0) {
    filter.rent = { $lte: Number(maxRent) }
  }

  if (likedBy && likedBy.trim()) {
    filter.likes = likedBy.trim()
  }

  if (ownerId && ownerId.trim()) {
    filter.ownerId = ownerId.trim()
  }

  if (reportedOnly === 'true') {
    filter['reports.0'] = { $exists: true }
  }

  return filter
}

// GET /api/listings — List properties with optional filters
router.get('/', async (req, res, next) => {
  try {
    const filter = buildListingFilter(req.query)
    const listings = await Listing.find(filter).sort({ createdAt: -1 })
    res.json({
      count: listings.length,
      listings,
    })
  } catch (err) {
    next(err)
  }
})

// GET /api/listings/:id — Single listing details
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid listing ID' })
    }
    const listing = await Listing.findById(req.params.id)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }
    res.json({ listing })
  } catch (err) {
    next(err)
  }
})

// POST /api/listings — Upload a new PG/Flat/Roommate requirement
router.post('/', async (req, res, next) => {
  try {
    const payload = {
      title: req.body.title,
      type: req.body.type,
      location: req.body.location,
      rent: Number(req.body.rent),
      deposit: Number(req.body.deposit || 0),
      sharing: req.body.sharing,
      preferredGender: req.body.preferredGender || 'Any',
      available: req.body.available || 'Available Now',
      description: req.body.description,
      amenities: Array.isArray(req.body.amenities) ? req.body.amenities : [],
      image:
        req.body.image && req.body.image.trim()
          ? req.body.image.trim()
          : 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      contactName: req.body.contactName,
      contactPhone: req.body.contactPhone,
      contactEmail: req.body.contactEmail || '',
      ownerId: req.body.ownerId || 'student_apurva',
      ownerName: req.body.ownerName || req.body.contactName || 'Student',
    }

    const listing = await Listing.create(payload)
    res.status(201).json({
      message: 'Listing uploaded successfully',
      listing,
    })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: messages[0], errors: messages })
    }
    next(err)
  }
})

// PUT /api/listings/:id — Update a listing uploaded by the student (or admin)
router.put('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid listing ID' })
    }

    const existing = await Listing.findById(req.params.id)
    if (!existing) {
      return res.status(404).json({ message: 'Listing not found' })
    }

    const requesterId = req.body.requesterId
    const requesterRole = req.body.requesterRole
    if (requesterRole !== 'admin' && requesterId && existing.ownerId !== requesterId) {
      return res.status(403).json({ message: 'You can only edit your own listings' })
    }

    const allowedFields = [
      'title',
      'type',
      'location',
      'rent',
      'deposit',
      'sharing',
      'preferredGender',
      'available',
      'description',
      'amenities',
      'image',
      'contactName',
      'contactPhone',
      'contactEmail',
    ]

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        existing[field] =
          field === 'rent' || field === 'deposit' ? Number(req.body[field]) : req.body[field]
      }
    }

    const updated = await existing.save()
    res.json({
      message: 'Listing updated successfully',
      listing: updated,
    })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: messages[0], errors: messages })
    }
    next(err)
  }
})

// DELETE /api/listings/:id — Delete a listing (by owner or admin)
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid listing ID' })
    }

    const existing = await Listing.findById(req.params.id)
    if (!existing) {
      return res.status(404).json({ message: 'Listing not found' })
    }

    const requesterId = req.query.requesterId || req.body?.requesterId
    const requesterRole = req.query.requesterRole || req.body?.requesterRole
    if (requesterRole !== 'admin' && requesterId && existing.ownerId !== requesterId) {
      return res.status(403).json({ message: 'You can only delete your own listings' })
    }

    await existing.deleteOne()
    res.json({ message: 'Listing deleted successfully', deletedId: req.params.id })
  } catch (err) {
    next(err)
  }
})

// POST /api/listings/:id/like — Toggle liked state for a student
router.post('/:id/like', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid listing ID' })
    }

    const studentId = req.body.studentId?.trim()
    if (!studentId) {
      return res.status(400).json({ message: 'studentId is required to like a listing' })
    }

    const listing = await Listing.findById(req.params.id)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }

    const alreadyLiked = listing.likes.includes(studentId)
    if (alreadyLiked) {
      listing.likes = listing.likes.filter((id) => id !== studentId)
    } else {
      listing.likes.push(studentId)
    }

    await listing.save()
    res.json({
      liked: !alreadyLiked,
      likesCount: listing.likes.length,
      listing,
    })
  } catch (err) {
    next(err)
  }
})

// POST /api/listings/:id/report — Report a listing (stores in MongoDB for admin review)
router.post('/:id/report', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid listing ID' })
    }

    const { reporterId, reporterName, reason, details } = req.body
    if (!reporterId || !reason) {
      return res.status(400).json({ message: 'reporterId and reason are required' })
    }

    const listing = await Listing.findById(req.params.id)
    if (!listing) {
      return res.status(404).json({ message: 'Listing not found' })
    }

    const alreadyReported = listing.reports.some((r) => r.reporterId === reporterId)
    if (alreadyReported) {
      return res.status(409).json({
        message: 'You have already reported this listing. Our admin team will review it.',
      })
    }

    listing.reports.push({
      reporterId,
      reporterName: reporterName || 'Student',
      reason,
      details: details || '',
    })

    await listing.save()
    res.status(201).json({
      message: 'Listing reported. Thank you for helping keep SwapStay safe.',
      reportsCount: listing.reports.length,
      listing,
    })
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message)
      return res.status(400).json({ message: messages[0], errors: messages })
    }
    next(err)
  }
})

export default router
