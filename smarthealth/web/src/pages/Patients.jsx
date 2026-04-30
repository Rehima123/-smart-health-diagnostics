import React, { useEffect, useState } from 'react'
import { db } from '../mock/mockData'
import { runDiagnosis, SYMPTOM_LIST } from '../ai/diagnosisEngine'

export default function Patients() {
  const [patients, setPatients] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', age: '', gender: 'male', region: '' })
  const [symptoms, setSymptoms] = useState([])
  const [tests, setTests] = useState({ blood_glucose: '', systolic_bp: '', diastolic_bp: '' })
  const [diagnoses, setDiagnoses] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => { db.getPatients().then(setPatients) }, [])

  const toggle = key => setSymptoms(p => p.includes(key) ? p.filter(s => s !== key) : [...p, key])

  const handleDiagnose = () => {
    const tr = {}
    if (tests.blood_glucose) tr.blood_glucose = parseFloat(tests.blood_glucose)
    if (tests.systolic_bp) tr.systolic_bp = parseFloat(tests.systolic_bp)
    if (tests.diastolic_bp) tr.diastolic_bp = parseFloat(tests.diastolic_bp)
    setDiagnoses(runDiagnosis(symptoms, tr))
  }

  const handleSave = async () => {
    if (!form.name || !form.age) return alert('Name and age required')
    setSaving(true)
    await db.addPatient({ ...form, age: parseInt(form.age) })
    await db.addScreening({ patientName: form.name, workerName: 'Admin', symptoms, diagnoses: diagnoses || [], severity: diagnoses?.[0]?.severity || 'low', region: form.region.toLowerCase() })
    const updated = await db.getPatients()
    setPatients(updated)
    setShowForm(false)
    setForm({ name: '', age: '', gender: 'male', region: '' })
    setSymptoms([]); setDiagnoses(null); setSaving(false)
    alert('Saved successfully!')
  }

  return (
    <div style={s.page}>
      <div style={s.hdr}>
        <h2 style={s.heading}>Patients & Screenings</h2>
        <button style={s.addBtn} onClick={() => setShowForm(!showForm)}>{showForm ? '✕ Cancel' : '+ New Screening'}</button>
      </div>

      {showForm && (
        <div style={s.formCard}>
          <h3 style={s.formTitle}>New Patient Screening</h3>
          <div style={s.row}>
            {[['Full Name','name','text'],['Age','age','number'],['Region','region','text']].map(([lbl,k,t]) => (
              <div key={k} style={s.field}>
                <label style={s.lbl}>{lbl}</label>
                <input type={t} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} style={s.input} placeholder={lbl} />
              </div>
            ))}
            <div style={s.field}>
              <label style={s.lbl}>Gender</label>
              <select value={form.gender} onChange={e => setForm({...form,gender:e.target.value})} style={s.input}>
                <option value="male">Male</option><option value="female">Female</option>
              </select>
            </div>
          </div>

          <div style={s.sec}>
            <label style={s.secLbl}>Select Symptoms ({symptoms.length} selected)</label>
            <div style={s.symGrid}>
              {SYMPTOM_LIST.map(sym => (
                <label key={sym.key} style={{...s.symItem, background: symptoms.includes(sym.key)?'#e8f0fe':'#f9f9f9', borderColor: symptoms.includes(sym.key)?'#0f4c81':'#eee'}}>
                  <input type="checkbox" checked={symptoms.includes(sym.key)} onChange={() => toggle(sym.key)} style={{marginRight:6}} />
                  {sym.label}
                </label>
              ))}
            </div>
          </div>

          <div style={s.sec}>
            <label style={s.secLbl}>Test Results (optional)</label>
            <div style={s.row}>
              {[['Blood Glucose (mg/dL)','blood_glucose'],['Systolic BP','systolic_bp'],['Diastolic BP','diastolic_bp']].map(([lbl,k]) => (
                <div key={k} style={s.field}>
                  <label style={s.lbl}>{lbl}</label>
                  <input type="number" value={tests[k]} onChange={e => setTests({...tests,[k]:e.target.value})} style={s.input} placeholder="Enter value" />
                </div>
              ))}
            </div>
          </div>

          <button style={s.diagBtn} onClick={handleDiagnose}>🔬 Run AI Diagnosis</button>

          {diagnoses !== null && (
            <div style={s.results}>
              <h4 style={s.resTitle}>AI Diagnosis Results</h4>
              {diagnoses.length === 0
                ? <p style={{color:'#666'}}>No significant indicators found. Monitor patient.</p>
                : diagnoses.map(d => (
                  <div key={d.key} style={s.dCard}>
                    <div style={s.dHdr}>
                      <strong>{d.disease}</strong>
                      <span style={{...s.badge, background: sevColor(d.severity)}}>{d.severity} · {d.confidence}%</span>
                    </div>
                    <p style={s.advice}>💡 {d.advice}</p>
                  </div>
                ))
              }
              <button style={s.saveBtn} onClick={handleSave} disabled={saving}>{saving?'Saving...':'💾 Save Patient & Screening'}</button>
            </div>
          )}
        </div>
      )}

      <div style={s.tableBox}>
        <table style={s.table}>
          <thead><tr>{['Name','Age','Gender','Region','Registered'].map(h=><th key={h} style={s.th}>{h}</th>)}</tr></thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id}>
                <td style={s.td}>{p.name}</td><td style={s.td}>{p.age}</td>
                <td style={s.td}>{p.gender}</td><td style={s.td}>{p.region||'—'}</td>
                <td style={s.td}>{p.createdAt}</td>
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
  hdr:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',margin:0},
  addBtn:{background:'#0f4c81',color:'#fff',border:'none',borderRadius:8,padding:'10px 18px',cursor:'pointer',fontWeight:600},
  formCard:{background:'#fff',borderRadius:12,padding:24,boxShadow:'0 2px 12px rgba(0,0,0,0.08)',marginBottom:24},
  formTitle:{fontSize:16,fontWeight:700,color:'#0f4c81',marginTop:0,marginBottom:16},
  row:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:14,marginBottom:16},
  field:{display:'flex',flexDirection:'column',gap:5},
  lbl:{fontSize:12,fontWeight:600,color:'#555'},
  input:{padding:'9px 12px',border:'1.5px solid #ddd',borderRadius:7,fontSize:13},
  sec:{marginBottom:16},
  secLbl:{fontSize:13,fontWeight:700,color:'#333',display:'block',marginBottom:10},
  symGrid:{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))',gap:6},
  symItem:{display:'flex',alignItems:'center',padding:'7px 10px',borderRadius:8,border:'1.5px solid',cursor:'pointer',fontSize:13},
  diagBtn:{background:'#1a7a4a',color:'#fff',border:'none',borderRadius:8,padding:'10px 20px',cursor:'pointer',fontWeight:600,fontSize:14},
  results:{marginTop:20,padding:16,background:'#f8fffe',borderRadius:10,border:'1px solid #d0ede0'},
  resTitle:{margin:'0 0 12px',color:'#1a7a4a',fontSize:15},
  dCard:{background:'#fff',borderRadius:8,padding:'12px 16px',marginBottom:10,border:'1px solid #eee'},
  dHdr:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6},
  badge:{color:'#fff',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600},
  advice:{margin:'4px 0',fontSize:13,color:'#444'},
  saveBtn:{marginTop:14,background:'#0f4c81',color:'#fff',border:'none',borderRadius:8,padding:'10px 20px',cursor:'pointer',fontWeight:600,fontSize:14},
  tableBox:{background:'#fff',borderRadius:12,padding:'20px 24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'},
  table:{width:'100%',borderCollapse:'collapse',fontSize:13},
  th:{textAlign:'left',padding:'10px 12px',background:'#f5f7fa',color:'#555',fontWeight:600},
  td:{padding:'10px 12px',borderBottom:'1px solid #f0f0f0',color:'#333'},
}
