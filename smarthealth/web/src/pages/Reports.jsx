import React, { useEffect, useState } from 'react'
import { db } from '../mock/mockData'

export default function Reports() {
  const [screenings, setScreenings] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => { db.getScreenings().then(setScreenings) }, [])

  const filtered = filter === 'all' ? screenings : screenings.filter(s => s.severity === filter)

  const exportCSV = () => {
    const rows = [['Patient','Worker','Diagnoses','Severity','Date'],
      ...filtered.map(s => [s.patientName, s.workerName||'', (s.diagnoses||[]).map(d=>d.disease).join(';'), s.severity, s.createdAt])]
    const csv = rows.map(r => r.join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], {type:'text/csv'}))
    a.download = 'smarthealth_report.csv'; a.click()
  }

  return (
    <div style={s.page}>
      <div style={s.hdr}>
        <h2 style={s.heading}>Reports & Export</h2>
        <div style={s.controls}>
          <select value={filter} onChange={e => setFilter(e.target.value)} style={s.select}>
            <option value="all">All Severity</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>
          <button style={s.exportBtn} onClick={exportCSV}>⬇ Export CSV</button>
        </div>
      </div>
      <p style={s.sub}>Showing {filtered.length} of {screenings.length} screenings</p>
      <div style={s.tableBox}>
        <table style={s.table}>
          <thead><tr>{['Patient','Worker','Diagnoses','Severity','Date'].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {filtered.map(sc => (
              <tr key={sc.id}>
                <td style={s.td}>{sc.patientName}</td>
                <td style={s.td}>{sc.workerName||'—'}</td>
                <td style={s.td}>{(sc.diagnoses||[]).map(d=>d.disease).join(', ')||'None'}</td>
                <td style={s.td}><span style={{...s.badge,background:sevColor(sc.severity)}}>{sc.severity}</span></td>
                <td style={s.td}>{sc.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const sevColor = s => s==='high'?'#e74c3c':s==='medium'?'#e67e22':'#1a7a4a'
const s = {
  page:{padding:'24px 28px',fontFamily:'Segoe UI,sans-serif'},
  hdr:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',margin:0},
  controls:{display:'flex',gap:10},
  select:{padding:'8px 12px',border:'1.5px solid #ddd',borderRadius:7,fontSize:13},
  exportBtn:{background:'#1a7a4a',color:'#fff',border:'none',borderRadius:8,padding:'8px 16px',cursor:'pointer',fontWeight:600},
  sub:{fontSize:13,color:'#888',marginBottom:14},
  tableBox:{background:'#fff',borderRadius:12,padding:'20px 24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'},
  table:{width:'100%',borderCollapse:'collapse',fontSize:13},
  th:{textAlign:'left',padding:'10px 12px',background:'#f5f7fa',color:'#555',fontWeight:600},
  td:{padding:'10px 12px',borderBottom:'1px solid #f0f0f0',color:'#333'},
  badge:{color:'#fff',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600},
}
