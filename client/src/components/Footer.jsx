import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Footer() {
  const { user } = useAuth()

  return (
    <footer className="bg-[#172c22] text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="text-3xl font-bold text-white no-underline">
              Swap<span className="text-green-400">Stay.</span>
            </Link>
            <p className="text-gray-300 mt-5 leading-relaxed max-w-sm">
              Making student accommodation easier. Discover PGs, flats, and verified roommates
              around your campus.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Quick Links</h3>
            <div className="flex flex-col gap-3">
              <Link to="/" className="text-gray-300 hover:text-green-400 no-underline">
                {user ? 'Student Dashboard' : 'Home'}
              </Link>
              {user && (
                <>
                  <Link to="/liked" className="text-gray-300 hover:text-green-400 no-underline">
                    Liked PGs
                  </Link>
                  <Link to="/upload" className="text-gray-300 hover:text-green-400 no-underline">
                    Upload PG / Roommate
                  </Link>
                </>
              )}
              <Link to="/about" className="text-gray-300 hover:text-green-400 no-underline">
                About Us
              </Link>
              <Link to="/contact" className="text-gray-300 hover:text-green-400 no-underline">
                Contact Us
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-lg mb-5">Legal</h3>
            <div className="flex flex-col gap-3">
              <Link to="/terms" className="text-gray-300 hover:text-green-400 no-underline">
                Terms &amp; Conditions
              </Link>
              <Link to="/privacy" className="text-gray-300 hover:text-green-400 no-underline">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} SwapStay. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">Made for students, by students.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
