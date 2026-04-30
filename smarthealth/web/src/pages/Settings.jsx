import React, { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useLang, LANGUAGES } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const th = useTheme()
  const { lang, setLang } = useLang()
  const { user } = useAuth()
  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({ name: 'Admin', email: user?.email || '', phone: '', region: 'Amhara' })
  const [notif, setNotif] = useState({ highRisk: true, newScreening: true, syncComplete: false, weeklyReport: true })

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }

  const card = { background: th.surface, borderRadius: 14, padding: '24px', boxShadow: th.shadow, border: `1px solid ${th.border}`, marginBottom: 20 }
  const label = { fontSize: 13, fontWeight: 600, color: th.textMuted, marginBottom: 6, display: 'block' }
  const input = { width: '100%', padding: '10px 14px', border: `1.5px solid ${th.border}`, borderRadius: 10, fontSize: 14, background: th.surface2, color: th.text, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: th.text }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: th.primary, margin: 0 }}>Settings</h2>
          <p style={{ color: th.textMuted, fontSize: 13, marginTop: 4 }}>Manage your account and preferences</p>
        </div>
        <button onClick={save} style={{ background: th.primary, color: '#fff', border: 'none', borderRadius: 10, padding: '10px 24px', fontWeight: 700, cursor: 'pointer', fontSize: 14 }}>
          {saved ? '✓ Saved!' : 'Save Changes'}
        </button>
      </div>

      {/* Profile */}
      <div style={card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 20px', color: th.text }}>👤 Profile</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[['Full Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Region', 'region']].map(([lbl, key]) => (
            <div key={key}>
              <label style={label}>{lbl}</label>
              <input value={profile[key]} onChange={e => setProfile(p => ({ ...p, [key]: e.target.value }))} style={input} />
            </div>
          ))}
        </div>
      </div>

      {/* Appearance */}
      <div style={card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 20px', color: th.text }}>🎨 Appearance</h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: th.surface2, borderRadius: 10, border: `1px solid ${th.border}` }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 14, color: th.text }}>Dark Mode</div>
            <div style={{ fontSize: 12, color: th.textMuted }}>Switch between light and dark theme</div>
          </div>
          <button onClick={th.toggle} style={{
            width: 52, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer', position: 'relative',
            background: th.dark ? th.primary : '#e2e8f0', transition: 'background 0.3s',
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', background: '#fff',
              position: 'absolute', top: 3, transition: 'left 0.3s',
              left: th.dark ? 27 : 3, boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
            }} />
          </button>
        </div>
      </div>

      {/* Language */}
      <div style={card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 20px', color: th.text }}>🌍 Language</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
          {Object.values(LANGUAGES).map(l => (
            <button key={l.code} onClick={() => setLang(l.code)} style={{
              padding: '12px 16px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14,
              border: `2px solid ${lang === l.code ? th.primary : th.border}`,
              background: lang === l.code ? th.primary + '15' : th.surface2,
              color: lang === l.code ? th.primary : th.text,
            }}>
              {l.label}
            </button>
          ))}
        </div>
      </div>

      {/* Notifications */}
      <div style={card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 20px', color: th.text }}>🔔 Notifications</h3>
        {[
          ['highRisk', 'High Risk Alerts', 'Get notified when a patient is flagged as high risk'],
          ['newScreening', 'New Screenings', 'Notify when a health worker submits a new screening'],
          ['syncComplete', 'Sync Complete', 'Notify when offline data syncs to the cloud'],
          ['weeklyReport', 'Weekly Report', 'Receive a weekly summary of all screenings'],
        ].map(([key, title, desc]) => (
          <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: `1px solid ${th.border}` }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: th.text }}>{title}</div>
              <div style={{ fontSize: 12, color: th.textMuted }}>{desc}</div>
            </div>
            <button onClick={() => setNotif(p => ({ ...p, [key]: !p[key] }))} style={{
              width: 52, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer', position: 'relative',
              background: notif[key] ? th.secondary : '#e2e8f0', transition: 'background 0.3s', flexShrink: 0,
            }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%', background: '#fff',
                position: 'absolute', top: 3, transition: 'left 0.3s',
                left: notif[key] ? 27 : 3, boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
              }} />
            </button>
          </div>
        ))}
      </div>

      {/* Security */}
      <div style={card}>
        <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 20px', color: th.text }}>🔒 Security</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[['Change Password', '🔑'], ['Two-Factor Authentication', '📱'], ['Active Sessions', '💻']].map(([label, icon]) => (
            <button key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', background: th.surface2, border: `1px solid ${th.border}`, borderRadius: 10, cursor: 'pointer', color: th.text, fontSize: 14, fontWeight: 500 }}>
              <span>{icon} {label}</span>
              <span style={{ color: th.textMuted }}>→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
