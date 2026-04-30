import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { db } from '../mock/mockData'

export default function SearchModal({ onClose }) {
  const th = useTheme()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  useEffect(() => {
    if (!query.trim()) { setResults([]); return }
    const q = query.toLowerCase()
    Promise.all([db.getPatients(), db.getScreenings(), db.getWorkers()]).then(([patients, screenings, workers]) => {
      const r = []
      patients.filter(p => p.name.toLowerCase().includes(q) || p.region.toLowerCase().includes(q))
        .forEach(p => r.push({ type: 'Patient', label: p.name, sub: `${p.age} yrs · ${p.region}`, icon: '👥', path: '/patients' }))
      workers.filter(w => w.name.toLowerCase().includes(q) || w.email.toLowerCase().includes(q))
        .forEach(w => r.push({ type: 'Worker', label: w.name, sub: w.email, icon: '👨‍⚕️', path: '/workers' }))
      screenings.filter(s => (s.diagnoses || []).some(d => d.disease.toLowerCase().includes(q)))
        .forEach(s => r.push({ type: 'Screening', label: s.patientName, sub: (s.diagnoses || []).map(d => d.disease).join(', '), icon: '🔬', path: '/patients' }))
      setResults(r.slice(0, 8))
    })
  }, [query])

  const QUICK = [
    { label: 'Dashboard', icon: '📊', path: '/dashboard' },
    { label: 'New Screening', icon: '➕', path: '/patients' },
    { label: 'AI Diagnosis', icon: '🔬', path: '/diagnosis' },
    { label: 'Alerts', icon: '⚠️', path: '/alerts' },
    { label: 'Analytics', icon: '📈', path: '/analytics' },
    { label: 'Settings', icon: '⚙️', path: '/settings' },
  ]

  const go = (path) => { navigate(path); onClose() }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 80, backdropFilter: 'blur(4px)' }}
      onClick={onClose}>
      <div style={{ width: '100%', maxWidth: 560, background: th.surface, borderRadius: 16, boxShadow: '0 24px 60px rgba(0,0,0,0.3)', overflow: 'hidden' }}
        onClick={e => e.stopPropagation()}>

        {/* Search input */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: `1px solid ${th.border}` }}>
          <span style={{ fontSize: 18 }}>🔍</span>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Search patients, workers, diseases..."
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 16, background: 'transparent', color: th.text, fontFamily: 'inherit' }} />
          <kbd style={{ fontSize: 11, color: th.textMuted, background: th.surface2, padding: '2px 8px', borderRadius: 6, border: `1px solid ${th.border}` }}>ESC</kbd>
        </div>

        <div style={{ maxHeight: 400, overflowY: 'auto' }}>
          {query === '' ? (
            <div style={{ padding: '16px 20px' }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: th.textMuted, letterSpacing: 0.8, marginBottom: 10 }}>QUICK NAVIGATION</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {QUICK.map(q => (
                  <button key={q.label} onClick={() => go(q.path)}
                    style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: th.surface2, border: `1px solid ${th.border}`, borderRadius: 10, cursor: 'pointer', color: th.text, fontSize: 13, fontWeight: 500 }}>
                    <span style={{ fontSize: 18 }}>{q.icon}</span>{q.label}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: '32px 20px', textAlign: 'center', color: th.textMuted }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
              <div>No results for "<strong>{query}</strong>"</div>
            </div>
          ) : (
            <div style={{ padding: '8px 0' }}>
              {results.map((r, i) => (
                <button key={i} onClick={() => go(r.path)}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', transition: 'background 0.1s' }}
                  onMouseEnter={e => e.currentTarget.style.background = th.surface2}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: th.surface2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{r.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: th.text }}>{r.label}</div>
                    <div style={{ fontSize: 12, color: th.textMuted }}>{r.sub}</div>
                  </div>
                  <span style={{ fontSize: 11, color: th.textMuted, background: th.surface2, padding: '2px 8px', borderRadius: 20 }}>{r.type}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div style={{ padding: '10px 20px', borderTop: `1px solid ${th.border}`, display: 'flex', gap: 16, fontSize: 11, color: th.textMuted }}>
          <span>↑↓ navigate</span><span>↵ select</span><span>ESC close</span>
        </div>
      </div>
    </div>
  )
}
