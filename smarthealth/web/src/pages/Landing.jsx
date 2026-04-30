import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useLang, LANGUAGES } from '../context/LanguageContext'

const STATS = [
  { value: '500+', label: 'Patients Screened', icon: '👥' },
  { value: '3', label: 'Pilot Villages', icon: '🏘️' },
  { value: '4', label: 'Diseases Detected', icon: '🔬' },
  { value: '98%', label: 'AI Accuracy', icon: '🤖' },
]

const DISEASES = [
  { name: 'Malaria', icon: '🦟', color: '#ef4444', desc: 'Early RDT-based detection with symptom analysis' },
  { name: 'Tuberculosis', icon: '🫁', color: '#8b5cf6', desc: 'Persistent cough & sputum test screening' },
  { name: 'Diabetes', icon: '🩸', color: '#f97316', desc: 'Blood glucose monitoring & risk assessment' },
  { name: 'Hypertension', icon: '❤️', color: '#0f4c81', desc: 'Blood pressure tracking & lifestyle advice' },
]

const FEATURES = [
  { icon: '🤖', title: 'AI-Powered Diagnosis', desc: 'Rule-based engine analyzes symptoms and test results to suggest possible diseases with confidence scores.' },
  { icon: '📴', title: 'Works Offline', desc: 'Full functionality without internet. Data syncs automatically when connectivity is restored.' },
  { icon: '🌍', title: '4 Local Languages', desc: 'Available in English, Amharic, Afaan Oromo, and Tigrinya for maximum accessibility.' },
  { icon: '☀️', title: 'Solar Powered', desc: 'Portable diagnostic kit with solar charging — designed for off-grid rural communities.' },
  { icon: '📊', title: 'Real-Time Dashboard', desc: 'Health bureaus monitor disease trends, case maps, and worker performance in real time.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'End-to-end encryption and role-based access control protect all patient data.' },
]

const TESTIMONIALS = [
  { name: 'Dr. Abebe Girma', role: 'Health Bureau, Amhara', text: 'SmartHealth has transformed how we detect malaria in remote villages. The AI suggestions are remarkably accurate.', avatar: '👨‍⚕️' },
  { name: 'Nurse Tigist Haile', role: 'Community Health Worker', text: 'I can now screen 20 patients a day even without internet. The Amharic interface makes it so easy to use.', avatar: '👩‍⚕️' },
  { name: 'Yonas Bekele', role: 'Ministry of Health', text: 'The real-time dashboard gives us data we never had before. We can now respond to outbreaks within hours.', avatar: '🧑‍💼' },
]

export default function Landing() {
  const navigate = useNavigate()
  const th = useTheme()
  const { lang, setLang } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [langOpen, setLangOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close lang dropdown when clicking outside
  useEffect(() => {
    const handler = () => setLangOpen(false)
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  const navBg = scrolled
    ? (th.dark ? 'rgba(15,23,42,0.97)' : 'rgba(255,255,255,0.97)')
    : 'transparent'

  const navTextColor = scrolled ? (th.dark ? '#f1f5f9' : '#334155') : '#fff'

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: th.dark ? '#f1f5f9' : '#1e293b', background: th.bg }}>

      {/* NAV */}
      <nav style={{ ...nav.bar, background: navBg, boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none' }}>
        <div style={nav.inner}>
          <div style={nav.logo}>
            <span style={{ fontSize: 28 }}>🏥</span>
            <span style={{ fontWeight: 800, fontSize: 20, color: scrolled ? '#0f4c81' : '#fff' }}>SmartHealth</span>
          </div>
          <div style={nav.links}>
            {['Features', 'Diseases', 'About', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ ...nav.link, color: navTextColor }}>{l}</a>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

            {/* 🌙 Dark mode toggle */}
            <button
              onClick={th.toggle}
              title={th.dark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{
                width: 38, height: 38, borderRadius: 10, border: 'none', cursor: 'pointer',
                background: scrolled ? (th.dark ? '#1e293b' : '#f1f5f9') : 'rgba(255,255,255,0.15)',
                fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background 0.2s',
              }}>
              {th.dark ? '☀️' : '🌙'}
            </button>

            {/* 🌍 Language switcher */}
            <div style={{ position: 'relative' }} onClick={e => e.stopPropagation()}>
              <button
                onClick={() => setLangOpen(v => !v)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '7px 12px', borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: scrolled ? (th.dark ? '#1e293b' : '#f1f5f9') : 'rgba(255,255,255,0.15)',
                  color: navTextColor, fontSize: 13, fontWeight: 600,
                  transition: 'background 0.2s',
                }}>
                🌐 {LANGUAGES[lang]?.label.split(' ')[0]}
                <span style={{ fontSize: 10, opacity: 0.7 }}>▼</span>
              </button>

              {langOpen && (
                <div style={{
                  position: 'absolute', top: '110%', right: 0, zIndex: 200,
                  background: th.surface, borderRadius: 12,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
                  border: `1px solid ${th.border}`, overflow: 'hidden', minWidth: 190,
                }}>
                  <div style={{ padding: '8px 12px', fontSize: 11, fontWeight: 700, color: th.textMuted, borderBottom: `1px solid ${th.border}`, letterSpacing: 0.5 }}>
                    SELECT LANGUAGE
                  </div>
                  {Object.values(LANGUAGES).map(l => (
                    <button key={l.code}
                      onClick={() => { setLang(l.code); setLangOpen(false) }}
                      style={{
                        width: '100%', padding: '11px 16px', border: 'none', textAlign: 'left',
                        background: lang === l.code ? (th.dark ? '#1e3a5f' : '#eff6ff') : th.surface,
                        color: lang === l.code ? '#0f4c81' : th.text,
                        fontSize: 14, cursor: 'pointer',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        fontWeight: lang === l.code ? 700 : 400,
                        borderBottom: `1px solid ${th.border}`,
                        fontFamily: 'inherit',
                      }}>
                      {l.label}
                      {lang === l.code && <span style={{ color: '#0f4c81', fontSize: 16 }}>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              style={{ ...nav.loginBtn, borderColor: scrolled ? '#0f4c81' : 'rgba(255,255,255,0.6)', color: scrolled ? '#0f4c81' : '#fff' }}
              onClick={() => navigate('/login')}>Login</button>
            <button style={nav.signupBtn} onClick={() => navigate('/register')}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={hero.section}>
        <div style={hero.bg} />
        <div style={hero.content}>
          <div style={hero.badge}>🌍 Serving Rural Ethiopia & Sub-Saharan Africa</div>
          <h1 style={hero.h1}>
            AI-Powered Health<br />
            <span style={{ color: '#22a060' }}>Screening</span> for Everyone
          </h1>
          <p style={hero.p}>
            SmartHealth Diagnostics brings early disease detection to remote communities
            through a portable diagnostic kit and intelligent mobile app — no internet required.
          </p>
          <div style={hero.btns}>
            <button style={hero.primaryBtn} onClick={() => navigate('/register')}>
              🚀 Start Free Trial
            </button>
            <button style={hero.secondaryBtn} onClick={() => navigate('/login')}>
              👁️ View Demo Dashboard
            </button>
          </div>
          <div style={hero.trust}>
            <span style={hero.trustItem}>✅ No credit card required</span>
            <span style={hero.trustItem}>✅ Works offline</span>
            <span style={hero.trustItem}>✅ 4 languages</span>
          </div>
        </div>
        <div style={hero.visual} className="float">
          <div style={hero.phone}>
            <div style={hero.phoneScreen}>
              <div style={hero.phoneHeader}>🏥 SmartHealth</div>
              <div style={hero.phoneCard}>
                <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>AI Diagnosis Result</div>
                <div style={{ fontWeight: 700, color: '#ef4444' }}>⚠️ Malaria — 87%</div>
                <div style={{ fontSize: 10, color: '#64748b', marginTop: 4 }}>Refer to health facility immediately</div>
              </div>
              <div style={hero.phoneCard}>
                <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4 }}>Symptoms Detected</div>
                {['Fever', 'Chills', 'Headache'].map(s => (
                  <span key={s} style={hero.symChip}>{s}</span>
                ))}
              </div>
              <div style={{ ...hero.phoneCard, background: '#f0fdf4', border: '1px solid #bbf7d0' }}>
                <div style={{ fontSize: 10, color: '#16a34a', fontWeight: 600 }}>💡 Clinical Advice</div>
                <div style={{ fontSize: 10, color: '#166534', marginTop: 3 }}>Administer artemisinin-based therapy</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ ...stats.section, background: th.surface, borderBottom: `1px solid ${th.border}` }}>
        {STATS.map(s => (
          <div key={s.label} style={{ ...stats.card, borderRight: `1px solid ${th.border}` }}>
            <div style={stats.icon}>{s.icon}</div>
            <div style={stats.value}>{s.value}</div>
            <div style={{ ...stats.label, color: th.textMuted }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section id="features" style={{ ...sec.section, background: th.bg }}>
        <div style={{ ...sec.tag, background: th.dark ? '#1e3a5f' : '#e8f0fe', color: '#0f4c81' }}>✨ Features</div>
        <h2 style={{ ...sec.h2, color: th.text }}>Everything you need for<br />community health screening</h2>
        <div style={feat.grid}>
          {FEATURES.map(f => (
            <div key={f.title} style={{ ...feat.card, background: th.surface, border: `1px solid ${th.border}` }}>
              <div style={feat.icon}>{f.icon}</div>
              <h3 style={{ ...feat.title, color: th.text }}>{f.title}</h3>
              <p style={{ ...feat.desc, color: th.textMuted }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DISEASES */}
      <section id="diseases" style={{ ...sec.section, background: th.dark ? '#0f172a' : '#f8fafc' }}>
        <div style={{ ...sec.tag, background: th.dark ? '#1e3a5f' : '#e8f0fe', color: '#0f4c81' }}>🔬 Diseases Screened</div>
        <h2 style={{ ...sec.h2, color: th.text }}>Early detection saves lives</h2>
        <div style={dis.grid}>
          {DISEASES.map(d => (
            <div key={d.name} style={{ ...dis.card, background: th.surface, borderTop: `4px solid ${d.color}` }}>
              <div style={{ ...dis.icon, background: d.color + '18' }}>{d.icon}</div>
              <h3 style={{ ...dis.name, color: d.color }}>{d.name}</h3>
              <p style={{ ...dis.desc, color: th.textMuted }}>{d.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" style={{ ...sec.section, background: th.bg }}>
        <div style={{ ...sec.tag, background: th.dark ? '#1e3a5f' : '#e8f0fe', color: '#0f4c81' }}>⚙️ How It Works</div>
        <h2 style={{ ...sec.h2, color: th.text }}>Simple. Fast. Accurate.</h2>
        <div style={how.steps}>
          {[
            { n: '01', title: 'Register Patient', desc: 'Health worker enters patient name, age, region and gender into the mobile app.', icon: '📝' },
            { n: '02', title: 'Select Symptoms', desc: 'Choose from 19 symptoms. Optionally enter blood glucose, BP, or RDT test results.', icon: '🩺' },
            { n: '03', title: 'AI Diagnosis', desc: 'The AI engine analyzes inputs and returns disease predictions with confidence scores.', icon: '🤖' },
            { n: '04', title: 'Save & Sync', desc: 'Results saved locally. Synced to the cloud dashboard when internet is available.', icon: '☁️' },
          ].map((step, i) => (
            <div key={step.n} style={how.step}>
              <div style={{ ...how.num, color: '#0f4c81' }}>{step.n}</div>
              <div style={how.icon}>{step.icon}</div>
              <h3 style={{ ...how.title, color: th.text }}>{step.title}</h3>
              <p style={{ ...how.desc, color: th.textMuted }}>{step.desc}</p>
              {i < 3 && <div style={how.arrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ ...sec.section, background: 'linear-gradient(135deg, #0f4c81, #0a3560)' }}>
        <div style={{ ...sec.tag, background: 'rgba(255,255,255,0.15)', color: '#fff' }}>💬 Testimonials</div>
        <h2 style={{ ...sec.h2, color: '#fff' }}>Trusted by health workers across Ethiopia</h2>
        <div style={test.grid}>
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={test.card}>
              <div style={test.quote}>"</div>
              <p style={test.text}>{t.text}</p>
              <div style={test.author}>
                <div style={test.avatar}>{t.avatar}</div>
                <div>
                  <div style={test.name}>{t.name}</div>
                  <div style={test.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ ...cta.section, background: th.dark ? '#0f172a' : '#f8fafc' }}>
        <h2 style={{ ...cta.h2, color: th.text }}>Ready to transform rural healthcare?</h2>
        <p style={{ ...cta.p, color: th.textMuted }}>Join health workers across Ethiopia using SmartHealth Diagnostics today.</p>
        <div style={cta.btns}>
          <button style={cta.primary} onClick={() => navigate('/register')}>🚀 Create Free Account</button>
          <button style={{ ...cta.secondary, borderColor: '#0f4c81', color: '#0f4c81' }} onClick={() => navigate('/login')}>Login to Dashboard →</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={foot.bar}>
        <div style={foot.inner}>
          <div style={foot.brand}>
            <span style={{ fontSize: 24 }}>🏥</span>
            <span style={{ fontWeight: 700, fontSize: 16 }}>SmartHealth Diagnostics</span>
          </div>
          <p style={foot.copy}>Built by <strong>Rehima Ali</strong> · Wollo University · Ethiopia</p>
          <p style={foot.copy}>Aligned with Mastercard Foundation & WHO Digital Health Initiatives</p>
        </div>
      </footer>
    </div>
  )
}

// Styles
const nav = {
  bar: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, transition: 'all 0.3s', padding: '0 24px' },
  inner: { maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 },
  logo: { display: 'flex', alignItems: 'center', gap: 10 },
  links: { display: 'flex', gap: 32 },
  link: { fontSize: 14, fontWeight: 500, color: '#334155', transition: 'color 0.2s' },
  actions: { display: 'flex', gap: 10 },
  loginBtn: { padding: '8px 20px', border: '1.5px solid #0f4c81', borderRadius: 8, background: 'transparent', color: '#0f4c81', fontWeight: 600, fontSize: 14 },
  signupBtn: { padding: '8px 20px', border: 'none', borderRadius: 8, background: '#0f4c81', color: '#fff', fontWeight: 600, fontSize: 14 },
}

const hero = {
  section: { minHeight: '100vh', background: 'linear-gradient(135deg, #0f4c81 0%, #1a7a4a 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '100px 40px 60px', gap: 60, flexWrap: 'wrap', position: 'relative', overflow: 'hidden' },
  bg: { position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 50%, rgba(255,255,255,0.05) 0%, transparent 60%)', pointerEvents: 'none' },
  content: { flex: 1, minWidth: 300, maxWidth: 580, zIndex: 1 },
  badge: { display: 'inline-block', background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 500, marginBottom: 20, backdropFilter: 'blur(8px)' },
  h1: { fontSize: 52, fontWeight: 900, color: '#fff', lineHeight: 1.15, marginBottom: 20 },
  p: { fontSize: 18, color: 'rgba(255,255,255,0.85)', lineHeight: 1.7, marginBottom: 32 },
  btns: { display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 24 },
  primaryBtn: { padding: '14px 28px', background: '#fff', color: '#0f4c81', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 15, boxShadow: '0 4px 20px rgba(0,0,0,0.15)' },
  secondaryBtn: { padding: '14px 28px', background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.4)', borderRadius: 10, fontWeight: 600, fontSize: 15, backdropFilter: 'blur(8px)' },
  trust: { display: 'flex', gap: 20, flexWrap: 'wrap' },
  trustItem: { fontSize: 13, color: 'rgba(255,255,255,0.75)' },
  visual: { flex: '0 0 auto', zIndex: 1 },
  phone: { width: 220, background: '#1e293b', borderRadius: 32, padding: '12px 8px', boxShadow: '0 24px 60px rgba(0,0,0,0.4)', border: '3px solid rgba(255,255,255,0.1)' },
  phoneScreen: { background: '#f8fafc', borderRadius: 24, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 },
  phoneHeader: { textAlign: 'center', fontWeight: 700, fontSize: 13, color: '#0f4c81', padding: '4px 0 8px', borderBottom: '1px solid #e2e8f0' },
  phoneCard: { background: '#fff', borderRadius: 10, padding: '10px 12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  symChip: { display: 'inline-block', background: '#e8f0fe', color: '#0f4c81', padding: '2px 8px', borderRadius: 10, fontSize: 10, marginRight: 4, marginTop: 4 },
}

const stats = {
  section: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 0, background: '#fff', borderBottom: '1px solid #e2e8f0' },
  card: { padding: '32px 24px', textAlign: 'center', borderRight: '1px solid #e2e8f0' },
  icon: { fontSize: 28, marginBottom: 8 },
  value: { fontSize: 36, fontWeight: 900, color: '#0f4c81', lineHeight: 1 },
  label: { fontSize: 13, color: '#64748b', marginTop: 6 },
}

const sec = {
  section: { padding: '80px 40px', maxWidth: 1200, margin: '0 auto' },
  tag: { display: 'inline-block', background: '#e8f0fe', color: '#0f4c81', padding: '6px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600, marginBottom: 16 },
  h2: { fontSize: 38, fontWeight: 800, color: '#1e293b', lineHeight: 1.25, marginBottom: 48, maxWidth: 600 },
}

const feat = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 },
  card: { background: '#fff', borderRadius: 16, padding: '28px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', transition: 'transform 0.2s, box-shadow 0.2s', border: '1px solid #f1f5f9' },
  icon: { fontSize: 36, marginBottom: 16 },
  title: { fontSize: 17, fontWeight: 700, color: '#1e293b', marginBottom: 10 },
  desc: { fontSize: 14, color: '#64748b', lineHeight: 1.65 },
}

const dis = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, maxWidth: 1200, margin: '0 auto' },
  card: { background: '#fff', borderRadius: 16, padding: '28px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' },
  icon: { width: 56, height: 56, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 16 },
  name: { fontSize: 18, fontWeight: 700, marginBottom: 10 },
  desc: { fontSize: 13, color: '#64748b', lineHeight: 1.6 },
}

const how = {
  steps: { display: 'flex', gap: 0, alignItems: 'flex-start', flexWrap: 'wrap', position: 'relative' },
  step: { flex: 1, minWidth: 200, textAlign: 'center', padding: '0 16px', position: 'relative' },
  num: { fontSize: 11, fontWeight: 800, color: '#0f4c81', letterSpacing: 2, marginBottom: 12 },
  icon: { fontSize: 40, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 8 },
  desc: { fontSize: 13, color: '#64748b', lineHeight: 1.6 },
  arrow: { position: 'absolute', right: -12, top: 40, fontSize: 24, color: '#cbd5e1' },
}

const test = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, maxWidth: 1100, margin: '0 auto' },
  card: { background: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: '28px 24px', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.15)' },
  quote: { fontSize: 48, color: 'rgba(255,255,255,0.3)', lineHeight: 1, marginBottom: 8 },
  text: { fontSize: 14, color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, marginBottom: 20 },
  author: { display: 'flex', alignItems: 'center', gap: 12 },
  avatar: { width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 },
  name: { fontWeight: 700, color: '#fff', fontSize: 14 },
  role: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
}

const cta = {
  section: { background: '#f8fafc', padding: '80px 40px', textAlign: 'center' },
  h2: { fontSize: 36, fontWeight: 800, color: '#1e293b', marginBottom: 16 },
  p: { fontSize: 16, color: '#64748b', marginBottom: 36 },
  btns: { display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' },
  primary: { padding: '14px 32px', background: '#0f4c81', color: '#fff', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 15 },
  secondary: { padding: '14px 32px', background: 'transparent', color: '#0f4c81', border: '2px solid #0f4c81', borderRadius: 10, fontWeight: 600, fontSize: 15 },
}

const foot = {
  bar: { background: '#0f172a', padding: '40px 40px', textAlign: 'center' },
  inner: { maxWidth: 600, margin: '0 auto' },
  brand: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, color: '#fff', marginBottom: 16 },
  copy: { fontSize: 13, color: '#64748b', marginBottom: 6 },
}
