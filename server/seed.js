import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Listing from './models/Listing.js'
import { seedListings } from './data/seedData.js'

dotenv.config()

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/swapstay'

async function runSeed() {
  try {
    await mongoose.connect(MONGO_URI)
    await Listing.deleteMany({})
    const inserted = await Listing.insertMany(seedListings)
    console.log(`Seeded ${inserted.length} listings into MongoDB (${MONGO_URI}).`)
    process.exit(0)
  } catch (err) {
    console.error('Seed failed:', err.message)
    process.exit(1)
  }
}

runSeed()
