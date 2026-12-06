import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Heart, LogOut, Menu, PlusCircle, UserCheck, X, FolderKanban } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Navbar({ likedCount = 0, onOpenAuthModal }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const links = user
    ? [
        { name: 'Dashboard', path: '/' },
        { name: 'Liked PGs', path: '/liked', badge: likedCount, icon: Heart },
        { name: 'Upload', path: '/upload', icon: PlusCircle },
        { name: 'My Uploads', path: '/my-uploads', icon: FolderKanban },
        { name: 'About Us', path: '/about' },
        { name: 'Contact Us', path: '/contact' },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact Us', path: '/contact' },
      ]

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/')
  }

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40">
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-bold tracking-tight text-gray-900 no-underline shrink-0"
        >
          Swap<span className="text-green-600">Stay.</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((link) => {
            const Icon = link.icon
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`inline-flex items-center gap-1.5 text-sm font-medium no-underline transition ${
                  isActive
                    ? 'text-green-700 font-semibold'
                    : 'text-gray-600 hover:text-green-700'
                }`}
              >
                {Icon && <Icon size={16} />}
                <span>{link.name}</span>
                {typeof link.badge === 'number' && (
                  <span
                    className={`ml-0.5 px-2 py-0.5 rounded-full text-xs font-semibold ${
                      isActive
                        ? 'bg-green-700 text-white'
                        : 'bg-green-50 text-green-700 border border-green-200'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </div>

        {/* Desktop Auth / Student Status */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {user ? (
            <>
              <button
                type="button"
                onClick={onOpenAuthModal}
                title="Switch demo student or view profile"
                className="inline-flex items-center gap-2 bg-[#eaf3ec] hover:bg-green-100 text-green-900 px-3.5 py-2 rounded-full text-xs font-semibold transition"
              >
                <UserCheck size={15} className="text-green-700" />
                <span>{user.name}</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 border border-gray-300 hover:border-red-300 hover:bg-red-50 hover:text-red-700 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold transition"
              >
                <LogOut size={15} />
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuthModal}
              className="bg-green-700 hover:bg-green-800 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition"
            >
              Login / Register
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden p-2 text-gray-800"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-lg px-6 py-5">
          <div className="flex flex-col gap-4">
            {user && (
              <div className="flex items-center justify-between bg-[#eaf3ec] px-4 py-3 rounded-xl">
                <div className="flex items-center gap-2 text-sm font-semibold text-green-900">
                  <UserCheck size={16} className="text-green-700" />
                  <span>{user.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false)
                    onOpenAuthModal()
                  }}
                  className="text-xs font-semibold text-green-700 underline"
                >
                  Switch
                </button>
              </div>
            )}

            {links.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between font-medium no-underline py-1 ${
                    location.pathname === link.path ? 'text-green-700 font-semibold' : 'text-gray-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {Icon && <Icon size={17} />}
                    {link.name}
                  </span>
                  {typeof link.badge === 'number' && (
                    <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </Link>
              )
            })}

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center justify-center gap-2 border border-red-200 bg-red-50 text-red-700 px-5 py-3 rounded-full font-semibold w-full"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenAuthModal()
                }}
                className="bg-green-700 text-white px-5 py-3 rounded-full font-semibold w-full"
              >
                Login / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
