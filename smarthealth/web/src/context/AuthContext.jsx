import React, { createContext, useContext, useState, useCallback } from 'react'

const AuthContext = createContext(null)

// ── Security helpers ──────────────────────────────────────────────────────────

// Sanitize: strip only dangerous HTML/script characters, NOT email chars
export function sanitize(str) {
  if (typeof str !== 'string') return ''
  return str
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')           // strip HTML tags
    .replace(/javascript:/gi, '')       // strip JS protocol
    .trim()
    .slice(0, 320)
}

// Rate limiter: max 5 attempts per 15 minutes per email
const attempts = {}
function checkRateLimit(email) {
  const key = email.toLowerCase()
  const now = Date.now()
  const window = 15 * 60 * 1000 // 15 min
  if (!attempts[key]) attempts[key] = []
  // Remove old attempts outside window
  attempts[key] = attempts[key].filter(t => now - t < window)
  if (attempts[key].length >= 5) {
    const wait = Math.ceil((window - (now - attempts[key][0])) / 60000)
    return `Too many attempts. Try again in ${wait} minute${wait > 1 ? 's' : ''}.`
  }
  attempts[key].push(now)
  return null
}

// Password strength scorer (0–4)
export function scorePassword(pw) {
  let score = 0
  if (!pw) return { score: 0, label: '', color: '#e2e8f0' }
  if (pw.length >= 8) score++
  if (pw.length >= 12) score++
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  const levels = [
    { label: 'Too short', color: '#ef4444' },
    { label: 'Weak',      color: '#f97316' },
    { label: 'Fair',      color: '#f59e0b' },
    { label: 'Good',      color: '#22c55e' },
    { label: 'Strong',    color: '#16a34a' },
  ]
  return { score, ...levels[Math.min(score, 4)] }
}

// Email validator
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
}

// Demo credentials
const DEMO_EMAIL = 'admin@smarthealth.et'
const DEMO_PASSWORD = 'demo1234'

// ── Auth Provider ─────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    // Persist session in sessionStorage (cleared on tab close)
    try {
      const saved = sessionStorage.getItem('sh_user')
      return saved ? JSON.parse(saved) : null
    } catch { return null }
  })

  const login = useCallback((rawEmail, rawPassword) => {
    const email = sanitize(rawEmail).toLowerCase()
    const password = sanitize(rawPassword)

    // Rate limit check
    const limitErr = checkRateLimit(email)
    if (limitErr) return Promise.reject(new Error(limitErr))

    // Validate format
    if (!isValidEmail(email)) return Promise.reject(new Error('Invalid email format.'))
    if (!password || password.length < 6) return Promise.reject(new Error('Password must be at least 6 characters.'))

    // Simulate async auth (replace with Firebase signInWithEmailAndPassword)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
          const userData = { email, role: 'admin', loginAt: Date.now() }
          setUser(userData)
          sessionStorage.setItem('sh_user', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('Incorrect email or password.'))
        }
      }, 600) // simulate network delay
    })
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    sessionStorage.removeItem('sh_user')
    return Promise.resolve()
  }, [])

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
