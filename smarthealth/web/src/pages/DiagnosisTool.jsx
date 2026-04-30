import React, { useState } from 'react'
import { runDiagnosis, SYMPTOM_LIST } from '../ai/diagnosisEngine'

export default function DiagnosisTool() {
  const [symptoms, setSymptoms] = useState([])
  const [tests, setTests] = useState({ blood_glucose: '', systolic_bp: '', diastolic_bp: '', rdt_malaria: '' })
  const [results, setResults] = useState(null)
  const [search, setSearch] = useState('')

  const toggle = key => setSymptoms(p => p.includes(key) ? p.filter(s => s !== key) : [...p, key])

  const handleRun = () => {
    const tr = {}
    if (tests.blood_glucose) tr.blood_glucose = parseFloat(tests.blood_glucose)
    if (tests.systolic_bp) tr.systolic_bp = parseFloat(tests.systolic_bp)
    if (tests.diastolic_bp) tr.diastolic_bp = parseFloat(tests.diastolic_bp)
    if (tests.rdt_malaria === 'positive') tr.rdt_malaria = true
    setResults(runDiagnosis(symptoms, tr))
  }

  const filtered = SYMPTOM_LIST.filter(s => s.label.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={s.page}>
      <div style={s.hdr}>
        <div>
          <h2 style={s.heading}>AI Diagnosis Tool</h2>
          <p style={s.sub}>Select symptoms and enter test values to get instant AI screening results.</p>
        </div>
        <button style={s.resetBtn} onClick={() => { setSymptoms([]); setTests({blood_glucose:'',systolic_bp:'',diastolic_bp:'',rdt_malaria:''}); setResults(null); setSearch('') }}>↺ Reset</button>
      </div>

      <div style={s.grid}>
        <div style={s.card}>
          <h3 style={s.cardTitle}>Symptoms <span style={s.badge}>{symptoms.length} selected</span></h3>
          <input style={s.search} placeholder="Search symptoms..." value={search} onChange={e => setSearch(e.target.value)} />
          <div style={s.symList}>
            {filtered.map(sym => (
              <label key={sym.key} style={{...s.symItem, background: symptoms.includes(sym.key)?'#e8f0fe':'#f9f9f9', borderColor: symptoms.includes(sym.key)?'#0f4c81':'#eee'}}>
                <input type="checkbox" checked={symptoms.includes(sym.key)} onChange={() => toggle(sym.key)} style={{marginRight:8}} />
                {sym.label}
              </label>
            ))}
          </div>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div style={s.card}>
            <h3 style={s.cardTitle}>Test Results</h3>
            <div style={s.testGrid}>
              {[['Blood Glucose (mg/dL)','blood_glucose','number','Normal: <126'],['Systolic BP (mmHg)','systolic_bp','number','Normal: <140'],['Diastolic BP (mmHg)','diastolic_bp','number','Normal: <90']].map(([lbl,k,t,ph]) => (
                <div key={k} style={s.field}>
                  <label style={s.lbl}>{lbl}</label>
                  <input type={t} value={tests[k]} onChange={e => setTests({...tests,[k]:e.target.value})} style={s.input} placeholder={ph} />
                </div>
              ))}
              <div style={s.field}>
                <label style={s.lbl}>Malaria RDT</label>
                <select value={tests.rdt_malaria} onChange={e => setTests({...tests,rdt_malaria:e.target.value})} style={s.input}>
                  <option value="">Not tested</option>
                  <option value="positive">Positive</option>
                  <option value="negative">Negative</option>
                </select>
              </div>
            </div>
            <button style={s.runBtn} onClick={handleRun}>🔬 Run AI Diagnosis</button>
          </div>

          {results !== null && (
            <div style={s.card}>
              <h3 style={s.cardTitle}>Results</h3>
              {results.length === 0
                ? <div style={{textAlign:'center',padding:'20px 0'}}><span style={{fontSize:36}}>✅</span><p style={{fontWeight:600,marginTop:8}}>No significant indicators found</p><p style={{color:'#888',fontSize:13}}>Continue monitoring the patient.</p></div>
                : results.map(r => (
                  <div key={r.key} style={s.rCard}>
                    <div style={s.rHdr}>
                      <strong style={{fontSize:15}}>{r.disease}</strong>
                      <span style={{...s.sevBadge, background: sevColor(r.severity)}}>{r.severity} · {r.confidence}%</span>
                    </div>
                    <div style={s.barTrack}><div style={{...s.barFill, width:`${r.confidence}%`, background: sevColor(r.severity)}} /></div>
                    <p style={{margin:'0 0 4px',fontSize:13,color:'#444'}}>💡 {r.advice}</p>
                    {r.matchedSymptoms.length > 0 && <p style={{margin:0,fontSize:11,color:'#888'}}>Matched: {r.matchedSymptoms.join(', ')}</p>}
                  </div>
                ))
              }
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const sevColor = s => s==='high'?'#e74c3c':s==='medium'?'#e67e22':'#1a7a4a'
const s = {
  page:{padding:'24px 28px',fontFamily:'Segoe UI,sans-serif'},
  hdr:{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:20},
  heading:{fontSize:22,fontWeight:700,color:'#0f4c81',margin:'0 0 4px'},
  sub:{color:'#888',fontSize:13,margin:0},
  resetBtn:{background:'#f0f0f0',border:'none',borderRadius:8,padding:'8px 16px',cursor:'pointer',fontSize:13},
  grid:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:20,alignItems:'start'},
  card:{background:'#fff',borderRadius:12,padding:'20px 24px',boxShadow:'0 2px 12px rgba(0,0,0,0.07)'},
  cardTitle:{fontSize:15,fontWeight:700,color:'#333',margin:'0 0 14px',display:'flex',alignItems:'center',gap:10},
  badge:{background:'#e8f0fe',color:'#0f4c81',padding:'2px 10px',borderRadius:20,fontSize:11,fontWeight:600},
  search:{width:'100%',padding:'8px 12px',border:'1.5px solid #ddd',borderRadius:8,fontSize:13,marginBottom:12,boxSizing:'border-box'},
  symList:{display:'flex',flexDirection:'column',gap:5,maxHeight:420,overflowY:'auto'},
  symItem:{display:'flex',alignItems:'center',padding:'7px 10px',borderRadius:8,border:'1.5px solid',cursor:'pointer',fontSize:13},
  testGrid:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:16},
  field:{display:'flex',flexDirection:'column',gap:5},
  lbl:{fontSize:12,fontWeight:600,color:'#555'},
  input:{padding:'9px 12px',border:'1.5px solid #ddd',borderRadius:7,fontSize:13},
  runBtn:{width:'100%',padding:12,background:'#1a7a4a',color:'#fff',border:'none',borderRadius:8,fontSize:14,fontWeight:600,cursor:'pointer'},
  rCard:{background:'#f9f9f9',borderRadius:10,padding:'14px 16px',marginBottom:12,border:'1px solid #eee'},
  rHdr:{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8},
  sevBadge:{color:'#fff',padding:'3px 10px',borderRadius:20,fontSize:11,fontWeight:600},
  barTrack:{height:6,background:'#eee',borderRadius:4,marginBottom:10,overflow:'hidden'},
  barFill:{height:'100%',borderRadius:4,transition:'width 0.4s'},
}
