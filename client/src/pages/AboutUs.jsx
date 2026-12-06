import { Home, Users, Heart, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function AboutUs() {
  return (
    <div className="min-h-screen bg-[#f8faf8]">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-green-700 font-semibold tracking-widest text-sm mb-4">
            GET TO KNOW US
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            More than a place to stay.
            <span className="text-green-600"> A place to belong.</span>
          </h1>

          <p className="text-gray-500 text-lg mt-6 leading-relaxed">
            Finding accommodation as a student shouldn&apos;t be complicated. SwapStay makes it
            easier to discover places, connect with people, and find your next home.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-8 bg-green-700 hover:bg-green-800 text-white px-7 py-3.5 rounded-xl font-semibold transition no-underline"
          >
            Explore Stays <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-green-700 font-semibold tracking-widest text-sm mb-3">
              WHY SWAPSTAY?
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Finding student accommodation can be a challenge.
            </h2>

            <p className="text-gray-500 mt-6 leading-relaxed">
              Students often struggle to find suitable PGs, flats and shared accommodation near
              their colleges. Moving to another place can also mean finding someone to take over an
              existing room.
            </p>

            <p className="text-gray-500 mt-4 leading-relaxed">
              We wanted to make this process simpler by bringing students and accommodation listings
              together on one platform.
            </p>
          </div>

          <div className="bg-[#eaf3ec] rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white rounded-2xl p-6">
                <Home size={30} className="text-green-700 mb-4" />
                <h3 className="font-bold text-gray-900">Find a Stay</h3>
                <p className="text-sm text-gray-500 mt-2">Explore available accommodation.</p>
              </div>

              <div className="bg-white rounded-2xl p-6">
                <Users size={30} className="text-green-700 mb-4" />
                <h3 className="font-bold text-gray-900">Connect</h3>
                <p className="text-sm text-gray-500 mt-2">Connect with other students.</p>
              </div>

              <div className="bg-white rounded-2xl p-6 col-span-2">
                <Heart size={30} className="text-green-700 mb-4" />
                <h3 className="font-bold text-gray-900">Find Your Place</h3>
                <p className="text-sm text-gray-500 mt-2">
                  Discover a space that feels right for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 text-center">
        <p className="text-green-700 font-semibold tracking-widest text-sm mb-3">OUR MISSION</p>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 max-w-3xl mx-auto">
          Making student accommodation discovery simpler, easier and more accessible.
        </h2>

        <p className="text-gray-500 max-w-2xl mx-auto mt-6 leading-relaxed">
          SwapStay aims to create a student-focused platform where finding accommodation and
          connecting with people becomes a smoother experience.
        </p>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-14">
            <p className="text-green-700 font-semibold tracking-widest text-sm mb-3">
              SIMPLE &amp; CONVENIENT
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How SwapStay works</h2>
            <p className="text-gray-500 mt-4">Three simple steps to get started.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Explore',
                description: 'Browse PGs, flats, bungalows and roommate posts listed on SwapStay.',
              },
              {
                number: '02',
                title: 'Shortlist',
                description: 'Filter by area, sharing, and budget, and save your liked stays.',
              },
              {
                number: '03',
                title: 'Connect',
                description: 'Reach out directly to students or post your own room requirement.',
              },
            ].map((step) => (
              <div
                key={step.number}
                className="bg-[#f8faf8] border border-gray-100 rounded-2xl p-8"
              >
                <span className="text-green-600 text-3xl font-bold">{step.number}</span>
                <h3 className="text-xl font-bold text-gray-900 mt-5">{step.title}</h3>
                <p className="text-gray-500 mt-3 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <div className="bg-[#eaf3ec] rounded-3xl p-10 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Ready to find your next stay?
          </h2>
          <p className="text-gray-600 mt-4">Your next chapter could start with SwapStay.</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-8 bg-green-700 hover:bg-green-800 text-white px-7 py-3.5 rounded-xl font-semibold transition no-underline"
          >
            Explore Properties <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default AboutUs
