import { useState } from 'react'
import { Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react'
import { sendContactMessage } from '../services/api'
import { useAuth } from '../context/AuthContext'

function ContactUs({ onNotify }) {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSubmitted(false)

    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim()) {
      setError('Please fill out your name, email, and subject.')
      return
    }
    if (formData.message.trim().length < 10) {
      setError('Message must be at least 10 characters.')
      return
    }

    setSubmitting(true)
    try {
      await sendContactMessage(formData)
      setSubmitted(true)
      setFormData((prev) => ({ ...prev, subject: '', message: '' }))
      onNotify?.('Your message was saved and sent to the SwapStay team.')
    } catch (err) {
      setError(err.message || 'Could not send message. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f8faf8] px-6 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-green-700 font-semibold tracking-wide mb-3">CONTACT SWAPSTAY</p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Let&apos;s talk about your <span className="text-green-600">stay.</span>
          </h1>
          <p className="text-gray-500 mt-4 text-lg">
            Have a question or need some help? We&apos;d love to hear from you.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-5 gap-8">
          {/* Left Information Card */}
          <div className="md:col-span-2 bg-[#eaf3ec] rounded-3xl p-8 md:p-10">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-7">
              <MessageCircle className="text-green-700" size={24} />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">We&apos;re here to help.</h2>
            <p className="text-gray-600 leading-relaxed mb-10">
              Whether you&apos;re searching for a comfortable place to stay, listing your property,
              or just have a question, feel free to reach out.
            </p>

            <div className="space-y-7">
              <div className="flex gap-4 items-start">
                <div className="bg-white p-3 rounded-xl">
                  <Mail className="text-green-700" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Send us your queries through the contact form.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-white p-3 rounded-xl">
                  <MapPin className="text-green-700" size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Our focus</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    Making student accommodation easier.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-green-200 pt-6">
              <p className="text-sm text-gray-500">
                Your next place to call home starts with a conversation.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 bg-white rounded-3xl border border-gray-100 shadow-sm p-8 md:p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Send us a message</h2>
            <p className="text-gray-500 mb-8">
              Fill in the details below and tell us how we can help.
            </p>

            {submitted && (
              <div
                role="status"
                className="mb-6 flex items-center gap-2.5 bg-[#eaf3ec] text-green-900 px-4 py-3.5 rounded-xl text-sm font-medium"
              >
                <CheckCircle2 size={18} className="text-green-700 shrink-0" />
                Message received! Our team will get back to you soon.
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm"
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Full Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-full-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="swapstay-input w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email-addr"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Email Address <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email-addr"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="swapstay-input w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Subject <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this regarding?"
                  className="swapstay-input w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Your Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here (min 10 characters)..."
                  className="swapstay-input w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white px-8 py-3.5 rounded-xl font-semibold transition duration-200"
              >
                {submitting ? 'Sending...' : 'Send Message'}
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
