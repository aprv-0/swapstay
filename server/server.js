import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import mongoose from 'mongoose'

import listingRoutes from './routes/listingRoutes.js'
import contactRoutes from './routes/contactRoutes.js'
import Listing from './models/Listing.js'
import { seedListings } from './data/seedData.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/swapstay'
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(
  cors({
    origin: [CLIENT_ORIGIN, 'http://localhost:5174', 'http://127.0.0.1:5173'],
    credentials: true,
  })
)
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    dbState: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  })
})

app.use('/api/listings', listingRoutes)
app.use('/api/contact', contactRoutes)

app.use((err, _req, res, _next) => {
  console.error('Server error:', err)
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  })
})

async function seedIfEmpty() {
  const count = await Listing.countDocuments()
  if (count === 0) {
    await Listing.insertMany(seedListings)
    console.log(`Auto-seeded ${seedListings.length} initial listings into MongoDB.`)
  }
}

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log(`Connected to MongoDB at ${MONGO_URI}`)
    await seedIfEmpty()
    app.listen(PORT, () => {
      console.log(`SwapStay server running on http://localhost:${PORT}`)
    })
  } catch (err) {
    console.error('Failed to start server:', err.message)
    process.exit(1)
  }
}

startServer()
