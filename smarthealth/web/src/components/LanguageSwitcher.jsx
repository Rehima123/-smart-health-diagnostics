import React, { useState, useRef, useEffect } from 'react'
import { useLang, LANGUAGES } from '../context/LanguageContext'

export default function LanguageSwitcher({ dark = false }) {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const current = LANGUAGES[lang]

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '7px 12px',
          background: dark ? 'rgba(255,255,255,0.12)' : '#f1f5f9',
          border: dark ? '1px solid rgba(255,255,255,0.2)' : '1px solid #e2e8f0',
          borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: 500,
          color: dark ? '#fff' : '#374151',
        }}
      >
        🌐 {current.label}
        <span style={{ fontSize: 10, opacity: 0.6 }}>▼</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute', top: '110%', right: 0, zIndex: 200,
          background: '#fff', borderRadius: 12, boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          border: '1px solid #e2e8f0', overflow: 'hidden', minWidth: 180,
        }}>
          <div style={{ padding: '8px 12px', fontSize: 11, fontWeight: 700, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', letterSpacing: 0.5 }}>
            SELECT LANGUAGE
          </div>
          {Object.values(LANGUAGES).map(l => (
            <button key={l.code} onClick={() => { setLang(l.code); setOpen(false) }}
              style={{
                width: '100%', padding: '11px 16px', border: 'none', textAlign: 'left',
                background: lang === l.code ? '#eff6ff' : '#fff',
                color: lang === l.code ? '#0f4c81' : '#374151',
                fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center',
                justifyContent: 'space-between', fontWeight: lang === l.code ? 600 : 400,
                borderBottom: '1px solid #f8fafc',
              }}>
              {l.label}
              {lang === l.code && <span style={{ color: '#0f4c81' }}>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
