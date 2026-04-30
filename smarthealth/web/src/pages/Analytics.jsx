import React, { useEffect, useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, Cell, PieChart, Pie, Legend,
} from 'recharts'
import { db } from '../mock/mockData'

const MONTHLY = [
  { month: 'Nov', malaria: 4, tb: 2, diabetes: 1, hypertension: 3 },
  { month: 'Dec', malaria: 6, tb: 3, diabetes: 2, hypertension: 2 },
  { month: 'Jan', malaria: 8, tb: 4, diabetes: 3, hypertension: 4 },
  { month: 'Feb', malaria: 5, tb: 2, diabetes: 4, hypertension: 5 },
  { month: 'Mar', malaria: 12, tb: 5, diabetes: 3, hypertension: 3 },
  { month: 'Apr', malaria: 9, tb: 6, diabetes: 5, hypertension: 6 },
]

const REGION_DATA = [
  { region: 'Amhara', cases: 18 },
  { region: 'Oromia', cases: 12 },
  { region: 'Tigray', cases: 8 },
  { region: 'SNNPR', cases: 6 },
  { region: 'Addis', cases: 4 },
  { region: 'Afar', cases: 3 },
]

const RADAR_DATA = [
  { subject: 'Malaria', A: 87 },
  { subject: 'TB', A: 74 },
  { subject: 'Diabetes', A: 81 },
  { subject: 'Hypertension', A: 88 },
]

const AGE_DATA = [
  { group: '0-10', count: 4 },
  { group: '11-20', count: 7 },
  { group: '21-30', count: 12 },
  { group: '31-40', count: 15 },
  { group: '41-50', count: 10 },
  { group: '51+', count: 8 },
]

const COLORS = ['#0f4c81', '#1a7a4a', '#f97316', '#ef4444', '#8b5cf6', '#06b6d4']

export default function Analytics() {
  const th = useTheme()
  const [screenings, setScreenings] = useState([])

  useEffect(() => { db.getScreenings().then(setScreenings) }, [])

  const card = { background: th.surface, borderRadius: 14, padding: '20px 24px', boxShadow: th.shadow, border: `1px solid ${th.border}` }
  const title = { fontSize: 15, fontWeight: 700, color: th.text, margin: '0 0 16px' }
  const tip = { contentStyle: { borderRadius: 10, border: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.12)', background: th.surface, color: th.text } }

  const highRisk = screenings.filter(s => s.severity === 'high').length
  const recoveryRate = Math.round(((screenings.length - highRisk) / Math.max(screenings.length, 1)) * 100)

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: th.text }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: th.primary, marginBottom: 6 }}>Analytics & Trends</h2>
      <p style={{ color: th.textMuted, fontSize: 13, marginBottom: 24 }}>Deep insights into disease patterns and health worker performance</p>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'Avg Confidence', value: '82%', icon: '🎯', color: '#0f4c81', trend: '+4%' },
          { label: 'Recovery Rate', value: `${recoveryRate}%`, icon: '💚', color: '#1a7a4a', trend: '+2%' },
          { label: 'High Risk Cases', value: highRisk, icon: '⚠️', color: '#ef4444', trend: '-1' },
          { label: 'Avg per Worker', value: Math.round(screenings.length / 3), icon: '👨‍⚕️', color: '#f97316', trend: '+3' },
        ].map(k => (
          <div key={k.label} style={{ ...card, borderTop: `3px solid ${k.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ fontSize: 24 }}>{k.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: k.color, background: k.color + '15', padding: '2px 8px', borderRadius: 20 }}>{k.trend}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: k.color, marginTop: 10 }}>{k.value}</div>
            <div style={{ fontSize: 12, color: th.textMuted }}>{k.label}</div>
          </div>
        ))}
      </div>

      {/* Disease trends over time */}
      <div style={{ ...card, marginBottom: 20 }}>
        <h3 style={title}>Disease Trends Over 6 Months</h3>
        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={MONTHLY}>
            <defs>
              {[['malaria','#ef4444'],['tb','#8b5cf6'],['diabetes','#f97316'],['hypertension','#0f4c81']].map(([k,c]) => (
                <linearGradient key={k} id={`g_${k}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={c} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={c} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={th.border} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
            <Tooltip {...tip} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            {[['malaria','#ef4444'],['tb','#8b5cf6'],['diabetes','#f97316'],['hypertension','#0f4c81']].map(([k,c]) => (
              <Area key={k} type="monotone" dataKey={k} stroke={c} strokeWidth={2} fill={`url(#g_${k})`} dot={false} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Cases by region */}
        <div style={card}>
          <h3 style={title}>Cases by Region</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={REGION_DATA} layout="vertical" barSize={16}>
              <XAxis type="number" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="region" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} width={60} />
              <Tooltip {...tip} />
              <Bar dataKey="cases" radius={[0, 6, 6, 0]}>
                {REGION_DATA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AI confidence radar */}
        <div style={card}>
          <h3 style={title}>AI Confidence by Disease</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke={th.border} />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: th.textMuted }} />
              <Radar name="Confidence %" dataKey="A" stroke="#0f4c81" fill="#0f4c81" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip {...tip} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Age distribution */}
        <div style={card}>
          <h3 style={title}>Patient Age Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={AGE_DATA} barSize={28}>
              <XAxis dataKey="group" tick={{ fontSize: 11, fill: th.textMuted }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip {...tip} />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {AGE_DATA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Severity breakdown */}
        <div style={card}>
          <h3 style={title}>Severity Breakdown</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={[
                  { name: 'High Risk', value: screenings.filter(s => s.severity === 'high').length },
                  { name: 'Medium Risk', value: screenings.filter(s => s.severity === 'medium').length },
                  { name: 'Low Risk', value: screenings.filter(s => s.severity === 'low').length },
                ]}
                cx="50%" cy="50%" outerRadius={75} innerRadius={40} paddingAngle={4} dataKey="value"
              >
                {['#ef4444', '#f97316', '#1a7a4a'].map((c, i) => <Cell key={i} fill={c} />)}
              </Pie>
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
              <Tooltip {...tip} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
