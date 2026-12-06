import express from 'express'
import ContactMessage from '../models/ContactMessage.js'

const router = express.Router()

router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body
    const saved = await ContactMessage.create({ name, email, subject, message })
    res.status(201).json({
      message: 'Thank you! Your message has been sent.',
      contactMessage: saved,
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
