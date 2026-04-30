import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, Legend } from 'recharts'
import { db } from '../mock/mockData'
import { useTheme } from '../context/ThemeContext'

const COLORS = ['#0f4c81', '#1a7a4a', '#f97316', '#ef4444']

const MONTHLY = [
  { month: 'Jan', screenings: 12 }, { month: 'Feb', screenings: 19 },
  { month: 'Mar', screenings: 34 }, { month: 'Apr', screenings: 28 },
  { month: 'May', screenings: 41 }, { month: 'Jun', screenings: 38 },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const th = useTheme()
  const [patients, setPatients] = useState([])
  const [screenings, setScreenings] = useState([])
  const [workers, setWorkers] = useState([])

  useEffect(() => {
    db.getPatients().then(setPatients)
    db.getScreenings().then(setScreenings)
    db.getWorkers().then(setWorkers)
  }, [])

  const diseaseCounts = {}
  screenings.forEach(s => (s.diagnoses || []).forEach(d => {
    diseaseCounts[d.disease] = (diseaseCounts[d.disease] || 0) + 1
  }))
  const diseaseData = Object.entries(diseaseCounts).map(([name, value]) => ({ name: name.split(' ')[0], value }))
  const highRisk = screenings.filter(s => s.severity === 'high').length
  const recent = [...screenings].reverse().slice(0, 5)

  const stats = [
    { label: 'Total Patients', value: patients.length, icon: '👥', color: '#0f4c81', bg: th.dark ? '#1e3a5f' : '#eff6ff', change: '+12%', path: '/patients' },
    { label: 'Screenings Done', value: screenings.length, icon: '🔬', color: '#1a7a4a', bg: th.dark ? '#1a3a2a' : '#f0fdf4', change: '+8%', path: '/patients' },
    { label: 'Health Workers', value: workers.length, icon: '👨‍⚕️', color: '#f97316', bg: th.dark ? '#3a2a1a' : '#fff7ed', change: '+1', path: '/workers' },
    { label: 'High Risk Alerts', value: highRisk, icon: '⚠️', color: '#ef4444', bg: th.dark ? '#3a1a1a' : '#fef2f2', change: 'Needs attention', path: '/alerts' },
  ]

  const tip = { contentStyle: { borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', background: th.surface, color: th.text } }

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: th.text }}>
      {/* Welcome banner */}
      <div style={{ background: 'linear-gradient(135deg, #0f4c81, #1a7a4a)', borderRadius: 16, padding: '24px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 4 }}>Good morning, Admin 👋</h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>Here's what's happening with SmartHealth today.</p>
        </div>
        <button style={{ background: '#fff', color: '#0f4c81', border: 'none', borderRadius: 10, padding: '10px 20px', fontWeight: 700, fontSize: 14, cursor: 'pointer', flexShrink: 0 }}
          onClick={() => navigate('/patients')}>+ New Screening</button>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {stats.map(c => (
          <div key={c.label} style={{ background: th.surface, borderRadius: 14, padding: '20px', boxShadow: th.shadow, border: `1px solid ${th.border}`, cursor: 'pointer', transition: 'transform 0.15s' }}
            onClick={() => navigate(c.path)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 22 }}>{c.icon}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: c.color, background: c.bg, padding: '3px 8px', borderRadius: 20 }}>{c.change}</span>
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: c.color, marginTop: 12, lineHeight: 1 }}>{c.value}</div>
            <div style={{ fontSize: 13, color: th.textMuted, marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        <div style={{ background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: th.text, margin: 0 }}>Monthly Screenings</h3>
            <span style={{ fontSize: 11, color: th.textMuted, background: th.surface2, padding: '3px 10px', borderRadius: 20 }}>Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={MONTHLY}>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0f4c81" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0f4c81" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip {...tip} />
              <Area type="monotone" dataKey="screenings" stroke="#0f4c81" strokeWidth={2.5} fill="url(#grad)" dot={{ fill: '#0f4c81', r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: th.text, margin: '0 0 16px' }}>Disease Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={diseaseData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={75} innerRadius={40} paddingAngle={3}>
                {diseaseData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, color: th.text }} />
              <Tooltip {...tip} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: th.text, margin: '0 0 16px' }}>Cases by Disease</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={diseaseData} barSize={28}>
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip {...tip} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {diseaseData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: 2, background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: th.text, margin: 0 }}>Recent Screenings</h3>
            <button style={{ fontSize: 13, color: '#0f4c81', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }} onClick={() => navigate('/reports')}>View all →</button>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>{['Patient', 'Diagnosis', 'Severity', 'Date'].map(h => <th key={h} style={{ textAlign: 'left', padding: '10px 12px', color: th.textMuted, fontWeight: 600, fontSize: 12, borderBottom: `1px solid ${th.border}` }}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {recent.map(sc => (
                <tr key={sc.id}>
                  <td style={{ padding: '12px 12px', borderBottom: `1px solid ${th.border}`, color: th.text }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #0f4c81, #1a7a4a)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>{sc.patientName[0]}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{sc.patientName}</div>
                        <div style={{ fontSize: 11, color: th.textMuted }}>{sc.region}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '12px 12px', borderBottom: `1px solid ${th.border}`, color: th.text, fontSize: 13 }}>{(sc.diagnoses || []).map(d => d.disease).join(', ') || '—'}</td>
                  <td style={{ padding: '12px 12px', borderBottom: `1px solid ${th.border}` }}>
                    <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: sevBg(sc.severity), color: sevColor(sc.severity) }}>{sc.severity}</span>
                  </td>
                  <td style={{ padding: '12px 12px', borderBottom: `1px solid ${th.border}`, color: th.textMuted, fontSize: 13 }}>{sc.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ flex: 1, background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: th.text, margin: '0 0 16px' }}>Quick Actions</h3>
          {[
            { icon: '➕', label: 'New Patient Screening', color: '#0f4c81', path: '/patients' },
            { icon: '🔬', label: 'Run AI Diagnosis', color: '#1a7a4a', path: '/diagnosis' },
            { icon: '📈', label: 'View Analytics', color: '#8b5cf6', path: '/analytics' },
            { icon: '⚠️', label: 'View Alerts', color: '#ef4444', path: '/alerts' },
            { icon: '📋', label: 'Export Reports', color: '#f97316', path: '/reports' },
          ].map(a => (
            <button key={a.label} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: th.surface2, border: `1px solid ${th.border}`, borderRadius: 10, cursor: 'pointer', marginBottom: 8, transition: 'background 0.15s', color: th.text }}
              onClick={() => navigate(a.path)}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: a.color + '18', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, color: a.color }}>{a.icon}</div>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 600, textAlign: 'left' }}>{a.label}</span>
              <span style={{ color: th.textMuted, fontSize: 14 }}>→</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

const sevColor = s => s === 'high' ? '#dc2626' : s === 'medium' ? '#ea580c' : '#16a34a'
const sevBg = s => s === 'high' ? '#fef2f2' : s === 'medium' ? '#fff7ed' : '#f0fdf4'
