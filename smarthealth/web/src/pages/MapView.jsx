import React, { useEffect, useState } from 'react'
import { db } from '../mock/mockData'

// Simple SVG map of Ethiopia regions (no external library needed)
const REGIONS = [
  { key: 'amhara',    label: 'Amhara',      cx: 200, cy: 130 },
  { key: 'oromia',    label: 'Oromia',      cx: 210, cy: 220 },
  { key: 'tigray',    label: 'Tigray',      cx: 195, cy: 70  },
  { key: 'snnpr',     label: 'SNNPR',       cx: 175, cy: 290 },
  { key: 'addis',     label: 'Addis Ababa', cx: 205, cy: 195 },
  { key: 'afar',      label: 'Afar',        cx: 280, cy: 120 },
  { key: 'somali',    label: 'Somali',      cx: 310, cy: 230 },
  { key: 'benishangul',label:'Benishangul', cx: 130, cy: 170 },
]

export default function MapView() {
  const [counts, setCounts] = useState({})
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    db.getScreenings().then(data => {
      const c = {}
      data.forEach(s => {
        const r = (s.region || 'amhara').toLowerCase()
        c[r] = (c[r] || 0) + 1
      })
      setCounts(c)
    })
  }, [])

  const max = Math.max(...Object.values(counts), 1)

  return (
    <div style={s.page}>
      <h2 style={s.heading}>Disease Case Map</h2>
      <p style={s.sub}>Geographic distribution of screenings across Ethiopia</p>

      <div style={s.mapCard}>
        <svg viewBox="0 0 420 380" style={s.svg}>
          {/* Ethiopia outline (simplified) */}
          <path d="M120,40 L160,30 L220,35 L270,50 L310,80 L340,130 L350,180 L330,240 L300,290 L260,330 L210,350 L160,340 L120,310 L90,270 L80,220 L85,160 L100,100 Z"
            fill="#e8f4e8" stroke="#1a7a4a" strokeWidth="2" />

          {/* Region bubbles */}
          {REGIONS.map(r => {
            const count = counts[r.key] || 0
            const radius = count > 0 ? Math.min(10 + (count / max) * 28, 38) : 8
            const color = count === 0 ? '#ccc' : count >= 3 ? '#e74c3c' : count >= 2 ? '#e67e22' : '#1a7a4a'
            return (
              <g key={r.key} onMouseEnter={() => setHovered(r)} onMouseLeave={() => setHovered(null)} style={{cursor:'pointer'}}>
                <circle cx={r.cx} cy={r.cy} r={radius} fill={color} fillOpacity={0.75} stroke="#fff" strokeWidth={1.5} />
                {count > 0 && <text x={r.cx} y={r.cy+4} textAnchor="middle" fill="#fff" fontSize={11} fontWeight="bold">{count}</text>}
                <text x={r.cx} y={r.cy + radius + 13} textAnchor="middle" fill="#333" fontSize={10}>{r.label}</text>
              </g>
            )
          })}

          {/* Tooltip */}
          {hovered && (
            <g>
              <rect x={hovered.cx - 50} y={hovered.cy - 44} width={100} height={32} rx={6} fill="#333" />
              <text x={hovered.cx} y={hovered.cy - 28} textAnchor="middle" fill="#fff" fontSize={11} fontWeight="bold">{hovered.label}</text>
              <text x={hovered.cx} y={hovered.cy - 16} textAnchor="middle" fill="#aaa" fontSize={10}>{counts[hovered.key] || 0} screening(s)</text>
            </g>
          )}
        </svg>

        {/* Legend */}
        <div style={s.legend}>
          {[['#e74c3c','3+ cases (high)'],['#e67e22','2 cases (medium)'],['#1a7a4a','1 case (low)'],['#ccc','No cases']].map(([color,label]) => (
            <div key={label} style={s.legendItem}>
              <div style={{...s.dot, background: color}} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Region table */}
      <div style={s.tableBox}>
        <h3 style={s.tableTitle}>Cases by Region</h3>
        <div style={s.regionGrid}>
          {REGIONS.map(r => (
            <div key={r.key} style={s.regionCard}>
              <div style={s.regionName}>{r.label}</div>
              <div style={{...s.regionCount, color: counts[r.key] ? '#e74c3c' : '#aaa'}}>{counts[r.key] || 0}</div>
              <div style={s.regionLabel}>screenings</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const s = {
  page:{padding:'24px 28px',fontFamily:'Segoe UI,sans-serif'},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',marginBottom:4},
  sub:{color:'#888',fontSize:13,marginBottom:20},
  mapCard:{background:'#fff',borderRadius:12,padding:'24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)',display:'flex',gap:24,alignItems:'flex-start',marginBottom:20},
  svg:{width:'100%',maxWidth:420,height:'auto'},
  legend:{display:'flex',flexDirection:'column',gap:10,minWidth:140},
  legendItem:{display:'flex',alignItems:'center',gap:8,fontSize:13,color:'#555'},
  dot:{width:14,height:14,borderRadius:'50%',flexShrink:0},
  tableBox:{background:'#fff',borderRadius:12,padding:'20px 24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'},
  tableTitle:{fontSize:15,fontWeight:700,color:'#333',margin:'0 0 16px'},
  regionGrid:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(120px,1fr))',gap:12},
  regionCard:{background:'#f5f7fa',borderRadius:10,padding:'14px',textAlign:'center'},
  regionName:{fontSize:12,color:'#666',marginBottom:4},
  regionCount:{fontSize:28,fontWeight:700},
  regionLabel:{fontSize:11,color:'#aaa'},
}
