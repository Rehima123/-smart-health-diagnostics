import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LanguageContext'
import LanguageSwitcher from '../components/LanguageSwitcher'

export default function Login() {
  const { login } = useAuth()
  const { t } = useLang()
  const navigate = useNavigate()
  const th = useTheme()

  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const [focused, setFocused]   = useState({ email: false, password: false })
  const [touched, setTouched]   = useState({ email: false, password: false })

  const emailErr = touched.email && !email.includes('@') ? 'Enter a valid email address.' : ''
  const passErr  = touched.password && password.length < 6 ? 'Password must be at least 6 characters.' : ''

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (!email || !password) return
    setError(''); setLoading(true)
    try {
      await login(email.trim(), password)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Incorrect email or password.')
    } finally {
      setLoading(false)
    }
  }

  const iStyle = (field, err) => ({
    width: '100%', boxSizing: 'border-box',
    padding: '12px 14px 12px 42px',
    border: `1.5px solid ${err ? '#ef4444' : focused[field] ? '#0f4c81' : th.border}`,
    borderRadius: 10, fontSize: 14, outline: 'none',
    background: err ? '#fff5f5' : th.surface2,
    color: th.text, fontFamily: 'inherit',
    boxShadow: focused[field] && !err ? '0 0 0 3px rgba(15,76,129,0.10)' : 'none',
    transition: 'border-color 0.15s, box-shadow 0.15s',
  })

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>

      {/* LEFT — branding */}
      <div style={{ flex: 1, background: 'linear-gradient(145deg, #0f4c81, #1a7a4a)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 48px' }}>
        <div style={{ maxWidth: 400 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 36, cursor: 'pointer' }} onClick={() => navigate('/')}>
            <span style={{ fontSize: 32 }}>🏥</span>
            <span style={{ fontSize: 22, fontWeight: 800, color: '#fff' }}>SmartHealth</span>
          </div>
          <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', lineHeight: 1.3, marginBottom: 14 }}>
            Empowering rural healthcare with AI
          </h2>
          <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.8)', lineHeight: 1.7, marginBottom: 28 }}>
            Screen for malaria, TB, diabetes and hypertension — even without internet.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
            {['🤖 AI-powered diagnosis', '📴 Works offline', '🌍 4 local languages', '☀️ Solar-powered device'].map(f => (
              <div key={f} style={{ fontSize: 14, color: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', flexShrink: 0, display: 'inline-block' }} />
                {f}
              </div>
            ))}
          </div>

          {/* Demo credentials box */}
          <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 14, padding: '18px 20px', border: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 12 }}>🔑 Demo Credentials</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 6 }}>
              <span>Email</span><code style={{ background: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: 6, fontSize: 12, color: '#fff' }}>admin@smarthealth.et</code>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>
              <span>Password</span><code style={{ background: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: 6, fontSize: 12, color: '#fff' }}>demo1234</code>
            </div>
            <button
              onClick={() => { setEmail('admin@smarthealth.et'); setPassword('demo1234') }}
              style={{ width: '100%', padding: '8px', background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 8, color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
              ↙ Auto-fill credentials
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT — form */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 48px', background: th.bg, position: 'relative' }}>
        <div style={{ position: 'absolute', top: 20, right: 24 }}>
          <LanguageSwitcher />
        </div>

        <div style={{ width: '100%', maxWidth: 420, background: th.surface, borderRadius: 20, padding: '40px 36px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🏥</div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: th.text, marginBottom: 6 }}>Welcome back 👋</h1>
            <p style={{ fontSize: 14, color: th.textMuted }}>Sign in to your SmartHealth account</p>
          </div>

          {/* Error */}
          {error && (
            <div style={{ display: 'flex', gap: 10, background: '#fef2f2', border: '1.5px solid #fecaca', color: '#dc2626', padding: '12px 16px', borderRadius: 10, fontSize: 13, marginBottom: 20 }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {/* Email */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: th.textMuted }}>Email address</label>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', fontSize: 15, pointerEvents: 'none' }}>📧</span>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  onFocus={() => setFocused(p => ({ ...p, email: true }))}
                  onBlur={() => { setFocused(p => ({ ...p, email: false })); setTouched(p => ({ ...p, email: true })) }}
                  style={iStyle('email', emailErr)}
                  placeholder="admin@smarthealth.et"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </div>
              {emailErr && <span style={{ fontSize: 12, color: '#dc2626' }}>⚠ {emailErr}</span>}
            </div>

            {/* Password */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: th.textMuted }}>Password</label>
                <button type="button" style={{ background: 'none', border: 'none', fontSize: 12, color: '#0f4c81', fontWeight: 500, cursor: 'pointer', padding: 0 }}>
                  Forgot password?
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', fontSize: 15, pointerEvents: 'none' }}>🔒</span>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  onFocus={() => setFocused(p => ({ ...p, password: true }))}
                  onBlur={() => { setFocused(p => ({ ...p, password: false })); setTouched(p => ({ ...p, password: true })) }}
                  style={{ ...iStyle('password', passErr), paddingRight: 44 }}
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button type="button"
                  onClick={() => setShowPass(v => !v)}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', padding: '4px 6px' }}>
                  {showPass ? '🙈' : '👁️'}
                </button>
              </div>
              {passErr && <span style={{ fontSize: 12, color: '#dc2626' }}>⚠ {passErr}</span>}
            </div>

            {/* Submit */}
            <button type="submit"
              style={{ padding: '13px', background: 'linear-gradient(135deg, #0f4c81, #1a7a4a)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.75 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 4 }}
              disabled={loading}>
              {loading
                ? <><span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block' }} /> Signing in...</>
                : 'Sign In →'
              }
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '22px 0' }}>
            <div style={{ flex: 1, height: 1, background: th.border }} />
            <span style={{ fontSize: 12, color: th.textMuted }}>or sign in as</span>
            <div style={{ flex: 1, height: 1, background: th.border }} />
          </div>

          {/* Role quick-login */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
            {[['🏥', 'Health Worker'], ['👨‍💼', 'Admin']].map(([icon, label]) => (
              <button key={label}
                onClick={() => { setEmail('admin@smarthealth.et'); setPassword('demo1234') }}
                style={{ padding: '10px 8px', border: `1.5px solid ${th.border}`, borderRadius: 10, background: th.surface2, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: th.text, transition: 'border-color 0.15s' }}>
                <span style={{ fontSize: 20 }}>{icon}</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{label}</span>
              </button>
            ))}
          </div>

          <p style={{ textAlign: 'center', fontSize: 13, color: th.textMuted }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#0f4c81', fontWeight: 600, textDecoration: 'none' }}>Create one free →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
