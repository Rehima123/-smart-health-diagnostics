import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext(null)

export const LANGUAGES = {
  en: { label: '🇬🇧 English', code: 'en' },
  am: { label: '🇪🇹 አማርኛ', code: 'am' },
  om: { label: '🇪🇹 Afaan Oromo', code: 'om' },
  ti: { label: '🇪🇹 ትግርኛ', code: 'ti' },
}

// All UI strings in all 4 languages
const STRINGS = {
  // Navigation
  dashboard:    { en: 'Dashboard',    am: 'ዳሽቦርድ',         om: 'Daashboordii',    ti: 'ዳሽቦርድ' },
  patients:     { en: 'Patients',     am: 'ታካሚዎች',         om: 'Dhukkubsattoota', ti: 'ሕሙማት' },
  workers:      { en: 'Workers',      am: 'ሠራተኞች',         om: 'Hojjattoota',     ti: 'ሰራሕተኛታት' },
  aiDiagnosis:  { en: 'AI Diagnosis', am: 'AI ምርመራ',       om: 'AI Qorannoo',     ti: 'AI መርመራ' },
  alerts:       { en: 'Alerts',       am: 'ማስጠንቀቂያዎች',    om: 'Akeekkachiisota', ti: 'ምልክታት' },
  mapView:      { en: 'Map View',     am: 'ካርታ ዕይታ',      om: 'Agarsiisa Kaartaa',ti: 'ካርታ ርእይ' },
  reports:      { en: 'Reports',      am: 'ሪፖርቶች',         om: 'Gabaasota',       ti: 'ጸብጻባት' },
  logout:       { en: 'Logout',       am: 'ውጣ',            om: 'Ba\'i',           ti: 'ውጻእ' },

  // Dashboard
  goodMorning:  { en: 'Good morning, Admin 👋', am: 'እንደምን አደሩ, አስተዳዳሪ 👋', om: 'Akkam bulte, Bulchaa 👋', ti: 'ደሓን ሓዲርካ, ኣስተዳዳሪ 👋' },
  dashSubtitle: { en: "Here's what's happening today.", am: 'ዛሬ ምን እየሆነ እንዳለ ይኸው።', om: 'Har\'a maal ta\'aa jira.', ti: 'ሎሚ እንታይ ይካየድ ኣሎ።' },
  newScreening: { en: '+ New Screening', am: '+ አዲስ ምርመራ', om: '+ Qorannoo Haaraa', ti: '+ ሓድሽ መርመራ' },
  totalPatients:{ en: 'Total Patients', am: 'ጠቅላላ ታካሚዎች', om: 'Dhukkubsattoo Waliigalaa', ti: 'ጠቕላላ ሕሙማት' },
  screeningsDone:{en: 'Screenings Done', am: 'የተጠናቀቁ ምርመራዎች', om: 'Qorannoo Xumuraman', ti: 'ዝተወድኡ መርመራታት' },
  healthWorkers:{ en: 'Health Workers', am: 'የጤና ሠራተኞች', om: 'Hojjattoota Fayyaa', ti: 'ሰራሕተኛ ጥዕና' },
  highRiskAlerts:{en:'High Risk Alerts', am: 'ከፍተኛ አደጋ ማስጠንቀቂያ', om: 'Akeekkachiisa Balaa Guddaa', ti: 'ልዑል ሓደጋ ምልክታት' },
  recentScreenings:{en:'Recent Screenings', am:'የቅርብ ምርመራዎች', om:'Qorannoo Dhiyoo', ti:'ቀረብቲ መርመራታት'},
  viewAll:      { en: 'View all →', am: 'ሁሉንም ይመልከቱ →', om: 'Hunda ilaali →', ti: 'ኩሉ ርአ →' },
  quickActions: { en: 'Quick Actions', am: 'ፈጣን ድርጊቶች', om: 'Tarkaanfii Ariifataa', ti: 'ቅልጡፍ ተግባራት' },

  // Table headers
  patient:      { en: 'Patient',    am: 'ታካሚ',    om: 'Dhukkubsataa', ti: 'ሕሙም' },
  worker:       { en: 'Worker',     am: 'ሠራተኛ',   om: 'Hojjataa',     ti: 'ሰራሕተኛ' },
  diagnosis:    { en: 'Diagnosis',  am: 'ምርመራ',   om: 'Qorannoo',     ti: 'መርመራ' },
  severity:     { en: 'Severity',   am: 'ክብደት',   om: 'Hammi',        ti: 'ክብደት' },
  date:         { en: 'Date',       am: 'ቀን',      om: 'Guyyaa',       ti: 'ዕለት' },
  name:         { en: 'Name',       am: 'ስም',      om: 'Maqaa',        ti: 'ስም' },
  age:          { en: 'Age',        am: 'ዕድሜ',     om: 'Umrii',        ti: 'ዕድሜ' },
  gender:       { en: 'Gender',     am: 'ጾታ',      om: 'Saala',        ti: 'ጾታ' },
  region:       { en: 'Region',     am: 'ክልል',     om: 'Naannoo',      ti: 'ክልል' },
  registered:   { en: 'Registered', am: 'ተመዝግቧል', om: 'Galmoofame',   ti: 'ተመዝጊቡ' },
  role:         { en: 'Role',       am: 'ሚና',      om: 'Gahee',        ti: 'ሚና' },
  joined:       { en: 'Joined',     am: 'ተቀላቅሏል', om: 'Makame',       ti: 'ተጸንቢሩ' },

  // Forms
  fullName:     { en: 'Full Name',  am: 'ሙሉ ስም',  om: 'Maqaa Guutuu', ti: 'ምሉእ ስም' },
  email:        { en: 'Email',      am: 'ኢሜይል',   om: 'Imeelii',      ti: 'ኢሜይል' },
  phone:        { en: 'Phone',      am: 'ስልክ',     om: 'Bilbila',      ti: 'ስልኪ' },
  password:     { en: 'Password',   am: 'የይለፍ ቃል', om: 'Jecha darbii', ti: 'ሕቡእ ቃል' },
  save:         { en: 'Save',       am: 'አስቀምጥ',  om: 'Kuusi',        ti: 'ዓቅብ' },
  cancel:       { en: 'Cancel',     am: 'ሰርዝ',     om: 'Haqi',         ti: 'ሰርዝ' },
  addWorker:    { en: '+ Add Worker', am: '+ ሠራተኛ ጨምር', om: '+ Hojjataa Dabaluu', ti: '+ ሰራሕተኛ ወስኽ' },
  selectSymptoms:{en:'Select Symptoms', am:'ምልክቶችን ይምረጡ', om:'Mallattoolee Filadhu', ti:'ምልክታት ምረጽ'},
  runDiagnosis: { en: '🔬 Run AI Diagnosis', am: '🔬 AI ምርመራ አሂድ', om: '🔬 AI Qorannoo Oofii', ti: '🔬 AI መርመራ ኣካይድ' },
  savePatient:  { en: '💾 Save Patient & Screening', am: '💾 ታካሚ እና ምርመራ አስቀምጥ', om: '💾 Dhukkubsataa fi Qorannoo Kuusi', ti: '💾 ሕሙምን መርመራን ዓቅብ' },
  noData:       { en: 'No data yet.', am: 'እስካሁን ምንም ውሂብ የለም።', om: 'Ammaaf daataa hin jiru.', ti: 'ክሳብ ሕጂ ዳታ የለን።' },
  exportCSV:    { en: '⬇ Export CSV', am: '⬇ CSV ወደ ውጭ ላክ', om: '⬇ CSV Ergi', ti: '⬇ CSV ኣውጽእ' },
  allSeverity:  { en: 'All Severity', am: 'ሁሉም ክብደት', om: 'Hammi Hunda', ti: 'ኩሉ ክብደት' },
  highRisk:     { en: 'High Risk',   am: 'ከፍተኛ አደጋ', om: 'Balaa Guddaa', ti: 'ልዑል ሓደጋ' },
  mediumRisk:   { en: 'Medium Risk', am: 'መካከለኛ አደጋ', om: 'Balaa Giddugaleessa', ti: 'ማእከላይ ሓደጋ' },
  lowRisk:      { en: 'Low Risk',    am: 'ዝቅተኛ አደጋ', om: 'Balaa Xiqqaa', ti: 'ትሑት ሓደጋ' },

  // Auth
  signIn:       { en: 'Sign In',     am: 'ግባ',      om: 'Seeni',        ti: 'እቶ' },
  signUp:       { en: 'Get Started', am: 'ጀምር',     om: 'Jalqabi',      ti: 'ጀምር' },
  language:     { en: 'Language',    am: 'ቋንቋ',     om: 'Afaan',        ti: 'ቋንቋ' },
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')

  const t = (key) => {
    const entry = STRINGS[key]
    if (!entry) return key
    return entry[lang] || entry['en'] || key
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLang = () => useContext(LanguageContext)
