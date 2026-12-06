import { useState } from 'react'
import { GraduationCap, LogIn, X } from 'lucide-react'
import { DEMO_STUDENTS, useAuth } from '../context/AuthContext'
import { useDialogModal } from '../hooks/useDialogModal'

function AuthModal({ isOpen, onClose, onLoginSuccess }) {
  const { user, login } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const dialogRef = useDialogModal(isOpen, onClose)

  const handleQuickLogin = (student) => {
    login(student)
    dialogRef.current?.close()
    onLoginSuccess?.(`Signed in as ${student.name}`)
  }

  const handleCustomLogin = (event) => {
    event.preventDefault()
    if (!name.trim() || !email.trim()) return
    const id = `student_${email.trim().toLowerCase().replace(/[^a-z0-9]/g, '_')}`
    const profile = {
      id,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      college: 'SPIT Mumbai',
      role: 'student',
    }
    login(profile)
    setName('')
    setEmail('')
    dialogRef.current?.close()
    onLoginSuccess?.(`Signed in as ${profile.name}`)
  }

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="auth-modal-title"
      className="w-[min(92vw,30rem)] rounded-3xl border border-gray-200 bg-white p-6 md:p-7 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#eaf3ec] text-green-700 flex items-center justify-center shrink-0">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1 id="auth-modal-title" className="text-lg font-bold text-gray-900">
              {user ? 'Switch Student Session' : 'Student Login (Preview)'}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Standalone session switcher for testing Likes, Uploads &amp; Reports
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close login modal"
          className="text-gray-400 hover:text-gray-700 p-1 rounded-lg"
        >
          <X size={20} />
        </button>
      </div>

      <div className="mt-5 space-y-2.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Quick Demo Student Accounts
        </p>
        {DEMO_STUDENTS.map((student) => (
          <button
            key={student.id}
            type="button"
            onClick={() => handleQuickLogin(student)}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition ${
              user?.id === student.id
                ? 'border-green-600 bg-[#eaf3ec]'
                : 'border-gray-200 hover:border-green-400 hover:bg-gray-50'
            }`}
          >
            <div>
              <p className="font-semibold text-sm text-gray-900">{student.name}</p>
              <p className="text-xs text-gray-500">{student.email}</p>
            </div>
            <span className="text-xs font-semibold text-green-700">
              {user?.id === student.id ? 'Active' : 'Use Account'}
            </span>
          </button>
        ))}
      </div>

      <form onSubmit={handleCustomLogin} className="mt-6 pt-5 border-t border-gray-100 space-y-3.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
          Or Enter Custom Student Info
        </p>
        <div>
          <label htmlFor="demo-student-name" className="block text-xs font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            id="demo-student-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Priya Verma"
            className="swapstay-input w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
          />
        </div>
        <div>
          <label htmlFor="demo-student-email" className="block text-xs font-medium text-gray-700 mb-1">
            College Email
          </label>
          <input
            id="demo-student-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="priya@spit.ac.in"
            className="swapstay-input w-full border border-gray-300 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-600"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white py-2.5 rounded-xl text-sm font-semibold transition"
        >
          <LogIn size={16} />
          Continue as Student
        </button>
      </form>
    </dialog>
  )
}

export default AuthModal
