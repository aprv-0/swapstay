import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'swapstay_user'

export const DEMO_STUDENTS = [
  {
    id: 'student_apurva',
    name: 'Apurva Karpe',
    email: 'apurva.karpe@spit.ac.in',
    college: 'SPIT Mumbai',
    role: 'student',
  },
  {
    id: 'student_rohan',
    name: 'Rohan Sharma',
    email: 'rohan.sharma@spit.ac.in',
    college: 'SPIT Mumbai',
    role: 'student',
  },
]

const AuthContext = createContext(null)

/**
 * Provides active student session state.
 * Integration note for Harsh's Auth module:
 * Replace the default/demo state or populate `localStorage.getItem('swapstay_user')`
 * after login/signup redirect with `{ id, name, email, role }`.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === 'null') return null
      if (saved) return JSON.parse(saved)
    } catch {
      // Ignore malformed storage
    }
    return DEMO_STUDENTS[0]
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, user ? JSON.stringify(user) : 'null')
    } catch {
      // Ignore storage write errors
    }
  }, [user])

  const login = (studentProfile) => {
    setUser(studentProfile)
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
