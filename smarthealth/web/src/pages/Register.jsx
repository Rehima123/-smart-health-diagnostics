import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth, sanitize, isValidEmail, scorePassword } from '../context/AuthContext'
import LanguageSwitcher from '../components/LanguageSwitcher'

const STEPS = ['Account', 'Profile', 'Organization']

const REGIONS = ['Amhara','Oromia','Tigray','SNNPR','Afar','Somali','Benishangul-Gumuz','Gambela','Harari','Addis Ababa','Dire Dawa']
const ROLES = ['Health Worker','Nurse','Doctor','Health Bureau Officer','NGO Staff','Researcher']

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    email: '', password: '', confirmPassword: '',
    firstName: '', lastName: '', phone: '', role: '',
    organization: '', region: '', language: 'en', agreeTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [focused, setFocused] = useState({})

  const set = (k, v) => {
    setForm(p => ({ ...p, [k]: v }))
    if (errors[k]) setErrors(p => ({ ...p, [k]: '' }))
  }

  const pwStrength = scorePassword(form.password)

  const validateStep = () => {
    const e = {}
    if (step === 0) {
      if (!form.email) e.email = 'Email is required.'
      else if (!isValidEmail(form.email)) e.email = 'Enter a valid email address.'
      if (!form.password) e.password = 'Password is required.'
      else if (form.password.length < 8) e.password = 'Password must be at least 8 characters.'
      else if (pwStrength.score < 2) e.password = 'Password is too weak. Add uppercase, numbers or symbols.'
      if (!form.confirmPassword) e.confirmPassword = 'Please confirm your password.'
      else if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.'
    }
    if (step === 1) {
      if (!form.firstName.trim()) e.firstName = 'First name is required.'
      if (!form.lastName.trim()) e.lastName = 'Last name is required.'
      if (!form.role) e.role = 'Please select your role.'
      if (form.phone && !/^\+?[0-9\s\-]{7,15}$/.test(form.phone)) e.phone = 'Enter a valid phone number.'
    }
    if (step === 2) {
      if (!form.region) e.region = 'Please select your region.'
      if (!form.agreeTerms) e.agreeTerms = 'You must agree to the terms to continue.'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => { if (validateStep()) setStep(s => s + 1) }
  const back = () => setStep(s => s - 1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep()) return
    setLoading(true)
    // Demo: auto-login after registration
    await new Promise(r => setTimeout(r, 1200))
    await login('admin@smarthealth.et', 'demo1234')
    navigate('/dashboard')
  }

  const inputStyle = (name) => ({
    ...s.input,
    borderColor: errors[name] ? '#ef4444' : focused[name] ? '#0f4c81' : '#e2e8f0',
    boxShadow: focused[name] && !errors[name] ? '0 0 0 3px rgba(15,76,129,0.12)' : errors[name] ? '0 0 0 3px rgba(239,68,68,0.10)' : 'none',
    background: errors[name] ? '#fff5f5' : '#f8fafc',
  })

  const Field = ({ label, name, type = 'text', placeholder, required }) => (
    <div style={s.field}>
      <label style={s.label}>{label}{required && <span style={{ color: '#ef4444' }}> *</span>}</label>
      <input
        type={type} value={form[name]}
        onChange={e => set(name, e.target.value)}
        onFocus={() => setFocused(p => ({ ...p, [name]: true }))}
        onBlur={() => setFocused(p => ({ ...p, [name]: false }))}
        style={inputStyle(name)}
        placeholder={placeholder}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'off'}
        aria-invalid={!!errors[name]}
      />
      {errors[name] && <span style={s.err} role="alert">⚠ {errors[name]}</span>}
    </div>
  )

  return (
    <div style={s.page}>
      <div style={s.left}>
        <div style={s.leftInner}>
          <div style={s.brand} onClick={() => navigate('/')}>
            <span style={{ fontSize: 32 }}>🏥</span>
            <span style={s.brandName}>SmartHealth</span>
          </div>
          <h2 style={s.leftH2}>Join thousands of health workers making a difference</h2>
          <div style={s.stepList}>
            {STEPS.map((st, i) => (
              <div key={st} style={s.stepItem}>
                <div style={{ ...s.stepDot, background: i <= step ? '#fff' : 'rgba(255,255,255,0.3)', color: i <= step ? '#0f4c81' : 'transparent' }}>
                  {i < step ? '✓' : i + 1}
                </div>
                <div>
                  <div style={{ ...s.stepLabel, color: i <= step ? '#fff' : 'rgba(255,255,255,0.5)' }}>{st}</div>
                  <div style={s.stepSub}>{['Email & password', 'Your details', 'Work info'][i]}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={s.right}>
        <div style={{ position: 'absolute', top: 20, right: 24 }}>
          <LanguageSwitcher />
        </div>
        <div style={s.card}>
          {/* Progress bar */}
          <div style={s.progressBar}>
            <div style={{ ...s.progressFill, width: `${((step + 1) / 3) * 100}%` }} />
          </div>

          <div style={s.cardHeader}>
            <h1 style={s.title}>{['Create your account', 'Your profile', 'Organization details'][step]}</h1>
            <p style={s.subtitle}>Step {step + 1} of 3 — {STEPS[step]}</p>
          </div>

          <form onSubmit={step === 2 ? handleSubmit : e => { e.preventDefault(); next() }}>

            {step === 0 && (
              <div style={s.fields}>
                <Field label="Email address" name="email" type="email" placeholder="you@example.com" required />

                {/* Password with strength meter */}
                <div style={s.field}>
                  <label style={s.label}>Password <span style={{ color: '#ef4444' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={form.password}
                      onChange={e => set('password', e.target.value)}
                      onFocus={() => setFocused(p => ({ ...p, password: true }))}
                      onBlur={() => setFocused(p => ({ ...p, password: false }))}
                      style={{ ...inputStyle('password'), paddingRight: 44 }}
                      placeholder="Min 8 characters"
                      autoComplete="new-password"
                      aria-invalid={!!errors.password}
                    />
                    <button type="button" style={s.eyeBtn} onClick={() => setShowPass(v => !v)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}>
                      {showPass ? '🙈' : '👁️'}
                    </button>
                  </div>
                  {errors.password && <span style={s.err} role="alert">⚠ {errors.password}</span>}
                  {form.password && (
                    <div style={s.strengthWrap}>
                      <div style={s.strengthTrack}>
                        <div style={{ ...s.strengthFill, width: `${(pwStrength.score / 4) * 100}%`, background: pwStrength.color }} />
                      </div>
                      <span style={{ fontSize: 11, color: pwStrength.color, fontWeight: 600, minWidth: 48 }}>{pwStrength.label}</span>
                    </div>
                  )}
                  {form.password && (
                    <div style={s.pwRules}>
                      {[
                        [form.password.length >= 8, '8+ characters'],
                        [/[A-Z]/.test(form.password), 'Uppercase letter'],
                        [/[0-9]/.test(form.password), 'Number'],
                        [/[^A-Za-z0-9]/.test(form.password), 'Special character'],
                      ].map(([ok, rule]) => (
                        <span key={rule} style={{ ...s.pwRule, color: ok ? '#16a34a' : '#94a3b8' }}>
                          {ok ? '✓' : '○'} {rule}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Confirm password */}
                <div style={s.field}>
                  <label style={s.label}>Confirm password <span style={{ color: '#ef4444' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      value={form.confirmPassword}
                      onChange={e => set('confirmPassword', e.target.value)}
                      onFocus={() => setFocused(p => ({ ...p, confirmPassword: true }))}
                      onBlur={() => setFocused(p => ({ ...p, confirmPassword: false }))}
                      style={{ ...inputStyle('confirmPassword'), paddingRight: 44 }}
                      placeholder="Repeat your password"
                      autoComplete="new-password"
                      aria-invalid={!!errors.confirmPassword}
                    />
                    <button type="button" style={s.eyeBtn} onClick={() => setShowConfirm(v => !v)}>
                      {showConfirm ? '🙈' : '👁️'}
                    </button>
                  </div>
                  {errors.confirmPassword && <span style={s.err} role="alert">⚠ {errors.confirmPassword}</span>}
                  {form.confirmPassword && form.password === form.confirmPassword && (
                    <span style={{ fontSize: 12, color: '#16a34a', marginTop: 2 }}>✓ Passwords match</span>
                  )}
                </div>
              </div>
            )}

            {step === 1 && (
              <div style={s.fields}>
                <div style={s.row}>
                  <Field label="First name" name="firstName" placeholder="Abebe" required />
                  <Field label="Last name" name="lastName" placeholder="Girma" required />
                </div>
                <Field label="Phone number" name="phone" type="tel" placeholder="+251 9XX XXX XXX" />
                <div style={s.field}>
                  <label style={s.label}>Your role <span style={{ color: '#ef4444' }}>*</span></label>
                  <select value={form.role} onChange={e => set('role', e.target.value)}
                    style={{ ...s.input, borderColor: errors.role ? '#ef4444' : '#e2e8f0' }}>
                    <option value="">Select role...</option>
                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.role && <span style={s.err}>{errors.role}</span>}
                </div>
                <div style={s.field}>
                  <label style={s.label}>Preferred language</label>
                  <select value={form.language} onChange={e => set('language', e.target.value)} style={s.input}>
                    <option value="en">🇬🇧 English</option>
                    <option value="am">🇪🇹 አማርኛ (Amharic)</option>
                    <option value="om">🇪🇹 Afaan Oromo</option>
                    <option value="ti">🇪🇹 ትግርኛ (Tigrinya)</option>
                  </select>
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={s.fields}>
                <Field label="Organization / Clinic name" name="organization" placeholder="e.g. Amhara Health Bureau" />
                <div style={s.field}>
                  <label style={s.label}>Region <span style={{ color: '#ef4444' }}>*</span></label>
                  <select value={form.region} onChange={e => set('region', e.target.value)}
                    style={{ ...s.input, borderColor: errors.region ? '#ef4444' : '#e2e8f0' }}>
                    <option value="">Select region...</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.region && <span style={s.err}>{errors.region}</span>}
                </div>
                <div style={s.checkField}>
                  <input type="checkbox" id="terms" checked={form.agreeTerms} onChange={e => set('agreeTerms', e.target.checked)} style={{ width: 16, height: 16 }} />
                  <label htmlFor="terms" style={{ fontSize: 13, color: '#374151', cursor: 'pointer' }}>
                    I agree to the <a href="#" style={{ color: '#0f4c81' }}>Terms of Service</a> and <a href="#" style={{ color: '#0f4c81' }}>Privacy Policy</a>
                  </label>
                </div>
                {errors.agreeTerms && <span style={s.err}>{errors.agreeTerms}</span>}
              </div>
            )}

            <div style={s.btnRow}>
              {step > 0 && <button type="button" style={s.backBtn} onClick={back}>← Back</button>}
              <button type="submit" style={{ ...s.nextBtn, opacity: loading ? 0.7 : 1 }} disabled={loading}>
                {loading ? 'Creating account...' : step === 2 ? '🚀 Create Account' : 'Continue →'}
              </button>
            </div>
          </form>

          <p style={s.switchText}>
            Already have an account? <Link to="/login" style={s.switchLink}>Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

const s = {
  page: { display: 'flex', minHeight: '100vh', fontFamily: 'Inter, sans-serif' },
  left: { width: 380, background: 'linear-gradient(145deg, #0f4c81, #1a7a4a)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px 40px', flexShrink: 0 },
  leftInner: { width: '100%' },
  brand: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 40, cursor: 'pointer' },
  brandName: { fontSize: 22, fontWeight: 800, color: '#fff' },
  leftH2: { fontSize: 24, fontWeight: 700, color: '#fff', lineHeight: 1.4, marginBottom: 36 },
  stepList: { display: 'flex', flexDirection: 'column', gap: 24 },
  stepItem: { display: 'flex', alignItems: 'center', gap: 16 },
  stepDot: { width: 36, height: 36, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 },
  stepLabel: { fontSize: 14, fontWeight: 600 },
  stepSub: { fontSize: 12, color: 'rgba(255,255,255,0.5)', marginTop: 2 },
  right: { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 48px', background: '#f8fafc', overflowY: 'auto', position: 'relative' },
  card: { width: '100%', maxWidth: 480, background: '#fff', borderRadius: 20, padding: '36px', boxShadow: '0 8px 40px rgba(0,0,0,0.10)' },
  progressBar: { height: 4, background: '#e2e8f0', borderRadius: 2, marginBottom: 28, overflow: 'hidden' },
  progressFill: { height: '100%', background: 'linear-gradient(90deg, #0f4c81, #1a7a4a)', borderRadius: 2, transition: 'width 0.4s ease' },
  cardHeader: { marginBottom: 24 },
  title: { fontSize: 24, fontWeight: 800, color: '#1e293b', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#64748b' },
  fields: { display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: '#374151' },
  input: { padding: '11px 14px', border: '1.5px solid #e2e8f0', borderRadius: 10, fontSize: 14, outline: 'none', background: '#f8fafc', width: '100%', boxSizing: 'border-box', fontFamily: 'inherit', transition: 'border-color 0.15s, box-shadow 0.15s' },
  eyeBtn: { position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', padding: '4px 6px', borderRadius: 6 },
  strengthWrap: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 },
  strengthTrack: { flex: 1, height: 4, background: '#e2e8f0', borderRadius: 2, overflow: 'hidden' },
  strengthFill: { height: '100%', borderRadius: 2, transition: 'width 0.3s, background 0.3s' },
  pwRules: { display: 'flex', flexWrap: 'wrap', gap: '4px 12px', marginTop: 6 },
  pwRule: { fontSize: 11, fontWeight: 500 },
  strength: { display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 },
  strengthBar: { height: 4, borderRadius: 2, transition: 'all 0.3s', flex: 1 },
  checkField: { display: 'flex', alignItems: 'flex-start', gap: 10, marginTop: 4 },
  err: { fontSize: 12, color: '#ef4444', marginTop: 2 },
  btnRow: { display: 'flex', gap: 10 },
  backBtn: { padding: '12px 20px', border: '1.5px solid #e2e8f0', borderRadius: 10, background: '#fff', fontSize: 14, fontWeight: 600, color: '#374151' },
  nextBtn: { flex: 1, padding: '12px', background: 'linear-gradient(135deg, #0f4c81, #1a7a4a)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 15, fontWeight: 700 },
  switchText: { textAlign: 'center', fontSize: 13, color: '#64748b', marginTop: 20 },
  switchLink: { color: '#0f4c81', fontWeight: 600 },
}
