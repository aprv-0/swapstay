import mongoose from 'mongoose'

const reportSchema = new mongoose.Schema(
  {
    reporterId: {
      type: String,
      required: [true, 'Reporter ID is required'],
      trim: true,
    },
    reporterName: {
      type: String,
      default: 'Student',
      trim: true,
    },
    reason: {
      type: String,
      required: [true, 'Report reason is required'],
      enum: [
        'Fake or misleading listing',
        'Incorrect rent or availability',
        'Broker / spam content',
        'Inappropriate or unsafe listing',
        'Already occupied',
        'Other',
      ],
    },
    details: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
  },
  { timestamps: true }
)

const listingSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Listing title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },
    type: {
      type: String,
      required: [true, 'Property type is required'],
      enum: ['PG', 'Flat', 'Bungalow', 'Roommate Needed'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    rent: {
      type: Number,
      required: [true, 'Monthly rent is required'],
      min: [500, 'Monthly rent must be at least ₹500'],
      max: [500000, 'Monthly rent seems too high'],
    },
    deposit: {
      type: Number,
      default: 0,
      min: [0, 'Deposit cannot be negative'],
    },
    sharing: {
      type: String,
      required: [true, 'Sharing or accommodation type is required'],
      enum: [
        'Single Sharing',
        'Double Sharing',
        'Triple Sharing',
        'Private Room',
        'Entire Property',
        'Flatmate / Shared',
      ],
    },
    preferredGender: {
      type: String,
      enum: ['Any', 'Boys', 'Girls'],
      default: 'Any',
    },
    available: {
      type: String,
      required: [true, 'Availability status is required'],
      trim: true,
      default: 'Available Now',
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [15, 'Description must be at least 15 characters'],
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    amenities: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      trim: true,
      default:
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
    },
    contactName: {
      type: String,
      required: [true, 'Contact name is required'],
      trim: true,
    },
    contactPhone: {
      type: String,
      required: [true, 'Contact phone number is required'],
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'],
    },
    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
      default: '',
    },
    ownerId: {
      type: String,
      required: [true, 'Owner ID is required'],
      trim: true,
    },
    ownerName: {
      type: String,
      trim: true,
      default: 'Student',
    },
    likes: {
      type: [String],
      default: [],
    },
    reports: {
      type: [reportSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
)

listingSchema.index({ type: 1, location: 1, sharing: 1 })
listingSchema.index({ ownerId: 1 })
listingSchema.index({ likes: 1 })

const Listing = mongoose.model('Listing', listingSchema)

export default Listing
