import React, { useEffect, useState } from 'react'
import { db } from '../mock/mockData'

export default function Alerts() {
  const [alerts, setAlerts] = useState([])
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    db.getScreenings().then(data => {
      setAlerts(data.filter(s => s.severity === 'high' || s.severity === 'medium'))
    })
  }, [])

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.severity === filter)

  return (
    <div style={s.page}>
      <div style={s.hdr}>
        <div>
          <h2 style={s.heading}>Alerts & High-Risk Cases</h2>
          <p style={s.sub}>Patients flagged as medium or high risk by the AI engine.</p>
        </div>
        <div style={s.filters}>
          {['all','high','medium'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{...s.fBtn, background: filter===f ? fColor(f) : '#f0f0f0', color: filter===f ? '#fff' : '#555'}}>
              {f==='all' ? `All (${alerts.length})` : `${f[0].toUpperCase()+f.slice(1)} (${alerts.filter(a=>a.severity===f).length})`}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0
        ? <div style={s.empty}><span style={{fontSize:48}}>✅</span><p style={{fontWeight:600,marginTop:12}}>No alerts right now.</p></div>
        : filtered.map(a => (
          <div key={a.id} style={{...s.card, borderLeft:`4px solid ${fColor(a.severity)}`}}>
            <div style={s.top}>
              <div>
                <strong style={{fontSize:16,marginRight:10}}>{a.patientName}</strong>
                <span style={{...s.badge, background: fColor(a.severity)}}>{a.severity} risk</span>
              </div>
              <span style={{fontSize:12,color:'#aaa'}}>{a.createdAt}</span>
            </div>
            <div style={s.tags}>
              {(a.diagnoses||[]).map((d,i) => <span key={i} style={s.dTag}>{d.disease} · {d.confidence}%</span>)}
            </div>
            {(a.diagnoses||[]).length > 0 && <p style={s.advice}>💡 {a.diagnoses[0].advice}</p>}
            <div style={s.symRow}>
              {(a.symptoms||[]).slice(0,5).map((sym,i) => <span key={i} style={s.symTag}>{sym.replaceAll('_',' ')}</span>)}
            </div>
          </div>
        ))
      }
    </div>
  )
}

const fColor = f => f==='high'?'#e74c3c':f==='medium'?'#e67e22':'#0f4c81'
const s = {
  page:{padding:'24px 28px',fontFamily:'Segoe UI,sans-serif'},
  hdr:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',margin:'0 0 4px'},
  sub:{color:'#888',fontSize:13,margin:0},
  filters:{display:'flex',gap:8},
  fBtn:{border:'none',borderRadius:20,padding:'7px 16px',cursor:'pointer',fontSize:13,fontWeight:600},
  empty:{textAlign:'center',padding:'60px 0',color:'#333'},
  card:{background:'#fff',borderRadius:12,padding:'16px 20px',boxShadow:'0 2px 10px rgba(0,0,0,0.06)',marginBottom:12},
  top:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10},
  badge:{color:'#fff',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600},
  tags:{display:'flex',gap:8,flexWrap:'wrap',marginBottom:8},
  dTag:{background:'#f0f4ff',color:'#0f4c81',padding:'4px 12px',borderRadius:20,fontSize:12,fontWeight:600},
  advice:{margin:'0 0 8px',fontSize:13,color:'#444'},
  symRow:{display:'flex',gap:6,flexWrap:'wrap'},
  symTag:{background:'#f5f5f5',color:'#666',padding:'3px 10px',borderRadius:20,fontSize:11},
}
