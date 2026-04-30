import React, { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLang } from '../context/LanguageContext'
import SearchModal from './SearchModal'

const NAV = [
  { path: '/dashboard',  icon: '📊', label: 'Dashboard' },
  { path: '/patients',   icon: '👥', label: 'Patients' },
  { path: '/workers',    icon: '👨‍⚕️', label: 'Workers' },
  { path: '/diagnosis',  icon: '🔬', label: 'AI Diagnosis' },
  { path: '/analytics',  icon: '📈', label: 'Analytics' },
  { path: '/alerts',     icon: '⚠️',  label: 'Alerts' },
  { path: '/map',        icon: '🗺️',  label: 'Map View' },
  { path: '/reports',    icon: '📋', label: 'Reports' },
  { path: '/settings',   icon: '⚙️',  label: 'Settings' },
]

const PAGE_TITLES = {
  '/dashboard': 'Dashboard', '/patients': 'Patients & Screenings',
  '/workers': 'Health Workers', '/diagnosis': 'AI Diagnosis Tool',
  '/analytics': 'Analytics & Trends', '/alerts': 'Alerts',
  '/map': 'Case Map', '/reports': 'Reports', '/settings': 'Settings',
}

const NOTIFS = [
  { icon: '⚠️', text: 'High risk: Kebede Mulat — Hypertension 88%', time: '2m ago', color: '#fef2f2', dot: '#ef4444' },
  { icon: '🔬', text: 'New screening: Selam Tesfaye — TB 91%', time: '1h ago', color: '#fef2f2', dot: '#ef4444' },
  { icon: '✅', text: '3 records synced to cloud', time: '2h ago', color: '#f0fdf4', dot: '#1a7a4a' },
  { icon: '📊', text: 'Weekly report is ready to download', time: '1d ago', color: '#eff6ff', dot: '#0f4c81' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const th = useTheme()
  const { t } = useLang()
  const [collapsed, setCollapsed] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [unread, setUnread] = useState(3)

  // Keyboard shortcut: Ctrl+K opens search
  useEffect(() => {
    const handler = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); setSearchOpen(true) } }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const pageTitle = PAGE_TITLES[location.pathname] || 'SmartHealth'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: th.bg, fontFamily: 'Inter, sans-serif' }}>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}

      {/* Sidebar */}
      <aside style={{ width: collapsed ? 68 : 230, background: 'linear-gradient(180deg, #0f4c81 0%, #0a3560 100%)', color: '#fff', display: 'flex', flexDirection: 'column', transition: 'width 0.25s', flexShrink: 0, position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '22px 18px', cursor: 'pointer', borderBottom: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }}
          onClick={() => setCollapsed(!collapsed)}>
          <span style={{ fontSize: 26, flexShrink: 0 }}>🏥</span>
          {!collapsed && <span style={{ fontWeight: 800, fontSize: 17, whiteSpace: 'nowrap', letterSpacing: '-0.3px' }}>SmartHealth</span>}
        </div>

        <nav style={{ flex: 1, padding: '10px 0', overflowY: 'auto' }}>
          {NAV.map(item => (
            <NavLink key={item.path} to={item.path}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 12, padding: '11px 18px',
                textDecoration: 'none', fontSize: 14, transition: 'all 0.15s', whiteSpace: 'nowrap', fontWeight: 500,
                background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent',
                borderLeft: isActive ? '3px solid #fff' : '3px solid transparent',
                color: isActive ? '#fff' : 'rgba(255,255,255,0.7)',
              })}>
              <span style={{ fontSize: 18, flexShrink: 0, width: 22, textAlign: 'center' }}>{item.icon}</span>
              {!collapsed && <span>{item.label}</span>}
              {!collapsed && item.path === '/alerts' && unread > 0 && (
                <span style={{ marginLeft: 'auto', background: '#ef4444', color: '#fff', borderRadius: 20, fontSize: 10, fontWeight: 700, padding: '1px 7px' }}>{unread}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: '14px 14px 18px', borderTop: '1px solid rgba(255,255,255,0.1)', flexShrink: 0 }}>
          {!collapsed && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 4px', marginBottom: 10 }}>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>👤</div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Admin</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.email}</div>
              </div>
            </div>
          )}
          <button style={{ width: '100%', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, padding: '9px 12px', cursor: 'pointer', fontSize: 13, fontWeight: 500, textAlign: 'left' }}
            onClick={async () => { await logout(); navigate('/') }}>
            {collapsed ? '🚪' : '🚪 Logout'}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top bar */}
        <header style={{ background: th.surface, borderBottom: `1px solid ${th.border}`, padding: '0 28px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0, boxShadow: th.shadow }}>
          <h1 style={{ fontSize: 18, fontWeight: 700, color: th.text }}>{pageTitle}</h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Search */}
            <button onClick={() => setSearchOpen(true)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: th.surface2, border: `1.5px solid ${th.border}`, borderRadius: 10, cursor: 'pointer', color: th.textMuted, fontSize: 13 }}>
              🔍 <span>Search...</span>
              <kbd style={{ fontSize: 10, background: th.border, padding: '1px 6px', borderRadius: 4, color: th.textMuted }}>Ctrl K</kbd>
            </button>

            {/* Dark mode */}
            <button onClick={th.toggle}
              style={{ width: 38, height: 38, borderRadius: 10, background: th.surface2, border: `1.5px solid ${th.border}`, cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {th.dark ? '☀️' : '🌙'}
            </button>

            {/* Notifications */}
            <div style={{ position: 'relative' }}>
              <button onClick={() => { setNotifOpen(!notifOpen); setUnread(0) }}
                style={{ width: 38, height: 38, borderRadius: 10, background: th.surface2, border: `1.5px solid ${th.border}`, cursor: 'pointer', fontSize: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                🔔
                {unread > 0 && <span style={{ position: 'absolute', top: -4, right: -4, background: '#ef4444', color: '#fff', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{unread}</span>}
              </button>
              {notifOpen && (
                <div style={{ position: 'absolute', top: 46, right: 0, width: 340, background: th.surface, borderRadius: 14, boxShadow: '0 8px 32px rgba(0,0,0,0.15)', border: `1px solid ${th.border}`, zIndex: 100, overflow: 'hidden' }}>
                  <div style={{ padding: '14px 16px', fontWeight: 700, fontSize: 14, borderBottom: `1px solid ${th.border}`, color: th.text, display: 'flex', justifyContent: 'space-between' }}>
                    Notifications
                    <button onClick={() => setNotifOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: th.textMuted, fontSize: 16 }}>✕</button>
                  </div>
                  {NOTIFS.map((n, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 16px', borderBottom: `1px solid ${th.border}`, background: n.color, alignItems: 'flex-start', cursor: 'pointer' }}>
                      <span style={{ fontSize: 20 }}>{n.icon}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12, color: '#374151' }}>{n.text}</div>
                        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                  <div style={{ padding: '10px 16px', textAlign: 'center' }}>
                    <button style={{ fontSize: 12, color: '#0f4c81', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}>View all notifications →</button>
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'linear-gradient(135deg, #0f4c81, #1a7a4a)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, cursor: 'pointer' }}>👤</div>
          </div>
        </header>

        <main style={{ flex: 1, overflow: 'auto', padding: 28 }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
