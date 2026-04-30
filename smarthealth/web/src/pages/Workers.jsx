import React, { useEffect, useState } from 'react'
import { db } from '../mock/mockData'

export default function Workers() {
  const [workers, setWorkers] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', region: '' })

  useEffect(() => { db.getWorkers().then(setWorkers) }, [])

  const handleAdd = (e) => {
    e.preventDefault()
    const newWorker = { ...form, id: Date.now().toString(), role: 'health_worker', createdAt: new Date().toLocaleDateString() }
    setWorkers(prev => [...prev, newWorker])
    setShowForm(false)
    setForm({ name: '', email: '', phone: '', region: '' })
    alert('Health worker added!')
  }

  return (
    <div style={s.page}>
      <div style={s.hdr}>
        <h2 style={s.heading}>Health Workers</h2>
        <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Cancel' : '+ Add Worker'}</button>
      </div>

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>Register Health Worker</h3>
          <form onSubmit={handleAdd}>
            <div style={s.grid}>
              {[['Full Name','name','text'],['Email','email','email'],['Phone','phone','tel'],['Region','region','text']].map(([lbl,k,t]) => (
                <div key={k} style={s.field}>
                  <label style={s.lbl}>{lbl}</label>
                  <input type={t} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} style={s.input} required />
                </div>
              ))}
            </div>
            <button type="submit" style={s.saveBtn}>Save Worker</button>
          </form>
        </div>
      )}

      <div style={s.tableBox}>
        <table style={s.table}>
          <thead><tr>{['Name','Email','Phone','Region','Role','Joined'].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {workers.map(w => (
              <tr key={w.id}>
                <td style={s.td}>{w.name}</td><td style={s.td}>{w.email}</td>
                <td style={s.td}>{w.phone||'—'}</td><td style={s.td}>{w.region||'—'}</td>
                <td style={s.td}><span style={s.roleBadge}>{w.role}</span></td>
                <td style={s.td}>{w.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const s = {
  page:{padding:'24px 28px',fontFamily:'Segoe UI,sans-serif'},
  hdr:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',margin:0},
  addBtn:{background:'#0f4c81',color:'#fff',border:'none',borderRadius:8,padding:'10px 18px',cursor:'pointer',fontWeight:600},
  formCard:{background:'#fff',borderRadius:12,padding:24,boxShadow:'0 2px 12px rgba(0,0,0,0.08)',marginBottom:24},
  formTitle:{fontSize:16,fontWeight:700,color:'#0f4c81',marginTop:0,marginBottom:16},
  grid:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:14,marginBottom:16},
  field:{display:'flex',flexDirection:'column',gap:5},
  lbl:{fontSize:12,fontWeight:600,color:'#555'},
  input:{padding:'9px 12px',border:'1.5px solid #ddd',borderRadius:7,fontSize:13},
  saveBtn:{background:'#0f4c81',color:'#fff',border:'none',borderRadius:8,padding:'10px 20px',cursor:'pointer',fontWeight:600},
  tableBox:{background:'#fff',borderRadius:12,padding:'20px 24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'},
  table:{width:'100%',borderCollapse:'collapse',fontSize:13},
  th:{textAlign:'left',padding:'10px 12px',background:'#f5f7fa',color:'#555',fontWeight:600},
  td:{padding:'10px 12px',borderBottom:'1px solid #f0f0f0',color:'#333'},
  roleBadge:{background:'#e8f0fe',color:'#0f4c81',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600},
}
