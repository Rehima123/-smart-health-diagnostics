/**
 * SmartHealth AI Diagnosis Engine — Extended Edition
 * Covers 20 common diseases diagnosable by symptoms + basic tests.
 * Built by Rehima Ali for SmartHealth Diagnostics.
 */

export const DISEASE_RULES = {
  // ── Infectious Diseases ────────────────────────────────────────────────────
  malaria: {
    name: 'Malaria', icon: '🦟', category: 'Infectious',
    symptoms: ['fever', 'chills', 'headache', 'sweating', 'nausea', 'vomiting', 'muscle_pain', 'fatigue'],
    testIndicators: { rdt_malaria: true },
    minSymptoms: 3,
    severity: { low: 1, medium: 3, high: 5 },
    advice: 'Refer to nearest health facility immediately. Administer artemisinin-based therapy if confirmed.',
  },
  tuberculosis: {
    name: 'Tuberculosis (TB)', icon: '🫁', category: 'Infectious',
    symptoms: ['persistent_cough', 'night_sweats', 'weight_loss', 'fatigue', 'chest_pain', 'coughing_blood', 'fever', 'loss_of_appetite'],
    testIndicators: { sputum_test: 'positive' },
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 4 },
    advice: 'Isolate patient and refer for sputum test. Begin DOTS therapy if confirmed.',
  },
  typhoid: {
    name: 'Typhoid Fever', icon: '🤒', category: 'Infectious',
    symptoms: ['fever', 'headache', 'abdominal_pain', 'constipation', 'diarrhea', 'fatigue', 'loss_of_appetite', 'rash'],
    testIndicators: { widal_test: 'positive' },
    minSymptoms: 3,
    severity: { low: 1, medium: 3, high: 5 },
    advice: 'Refer for Widal test. Administer antibiotics (ciprofloxacin). Ensure clean water and food hygiene.',
  },
  pneumonia: {
    name: 'Pneumonia', icon: '😮‍💨', category: 'Respiratory',
    symptoms: ['fever', 'chest_pain', 'shortness_of_breath', 'persistent_cough', 'fatigue', 'chills', 'rapid_breathing'],
    testIndicators: { oxygen_level: (v) => v < 95 },
    minSymptoms: 3,
    severity: { low: 2, medium: 3, high: 5 },
    advice: 'Refer for chest X-ray. Administer antibiotics. Monitor oxygen saturation closely.',
  },
  cholera: {
    name: 'Cholera', icon: '💧', category: 'Infectious',
    symptoms: ['severe_diarrhea', 'vomiting', 'dehydration', 'muscle_cramps', 'rapid_heartbeat'],
    testIndicators: {},
    minSymptoms: 2,
    severity: { low: 2, medium: 3, high: 5 },
    advice: 'Immediate oral rehydration therapy (ORT). Refer to health facility. Report to health bureau.',
  },
  hiv_aids: {
    name: 'HIV/AIDS (Risk)', icon: '🔴', category: 'Infectious',
    symptoms: ['weight_loss', 'persistent_cough', 'night_sweats', 'fatigue', 'swollen_lymph_nodes', 'fever', 'skin_rash', 'mouth_sores'],
    testIndicators: { hiv_test: 'positive' },
    minSymptoms: 3,
    severity: { low: 2, medium: 3, high: 4 },
    advice: 'Refer for HIV rapid test. Provide counseling. If positive, initiate ART immediately.',
  },
  meningitis: {
    name: 'Meningitis', icon: '🧠', category: 'Infectious',
    symptoms: ['severe_headache', 'fever', 'stiff_neck', 'sensitivity_to_light', 'nausea', 'vomiting', 'confusion'],
    testIndicators: {},
    minSymptoms: 3,
    severity: { low: 3, medium: 4, high: 5 },
    advice: 'EMERGENCY — Refer immediately. Administer antibiotics without delay. This is life-threatening.',
  },

  // ── Chronic Diseases ───────────────────────────────────────────────────────
  diabetes: {
    name: 'Diabetes', icon: '🩸', category: 'Chronic',
    symptoms: ['frequent_urination', 'excessive_thirst', 'blurred_vision', 'fatigue', 'slow_healing', 'weight_loss', 'numbness_hands_feet'],
    testIndicators: { blood_glucose: (v) => v > 126 },
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 3 },
    advice: 'Monitor blood glucose. Refer for HbA1c test. Advise dietary changes and physical activity.',
  },
  hypertension: {
    name: 'Hypertension', icon: '❤️', category: 'Chronic',
    symptoms: ['headache', 'dizziness', 'blurred_vision', 'chest_pain', 'shortness_of_breath', 'nosebleed', 'fatigue'],
    testIndicators: { systolic_bp: (v) => v > 140, diastolic_bp: (v) => v > 90 },
    minSymptoms: 1,
    severity: { low: 1, medium: 2, high: 3 },
    advice: 'Reduce salt intake. Refer for BP monitoring. Consider antihypertensive medication.',
  },
  anemia: {
    name: 'Anemia', icon: '🩺', category: 'Chronic',
    symptoms: ['fatigue', 'pale_skin', 'shortness_of_breath', 'dizziness', 'cold_hands_feet', 'headache', 'chest_pain'],
    testIndicators: { hemoglobin: (v) => v < 12 },
    minSymptoms: 3,
    severity: { low: 1, medium: 2, high: 4 },
    advice: 'Refer for blood test. Prescribe iron supplements. Advise iron-rich diet (meat, legumes, leafy greens).',
  },
  asthma: {
    name: 'Asthma', icon: '🌬️', category: 'Respiratory',
    symptoms: ['shortness_of_breath', 'wheezing', 'chest_tightness', 'persistent_cough', 'difficulty_breathing_at_night'],
    testIndicators: { peak_flow: (v) => v < 80 },
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 4 },
    advice: 'Prescribe bronchodilator inhaler. Identify and avoid triggers. Refer for spirometry test.',
  },

  // ── Gastrointestinal ───────────────────────────────────────────────────────
  gastroenteritis: {
    name: 'Gastroenteritis', icon: '🤢', category: 'Gastrointestinal',
    symptoms: ['diarrhea', 'vomiting', 'nausea', 'abdominal_pain', 'fever', 'fatigue', 'dehydration'],
    testIndicators: {},
    minSymptoms: 3,
    severity: { low: 1, medium: 2, high: 4 },
    advice: 'Oral rehydration therapy. Avoid solid food for 24h. Seek care if symptoms persist over 3 days.',
  },
  peptic_ulcer: {
    name: 'Peptic Ulcer', icon: '🔥', category: 'Gastrointestinal',
    symptoms: ['abdominal_pain', 'nausea', 'vomiting', 'loss_of_appetite', 'bloating', 'dark_stool'],
    testIndicators: {},
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 3 },
    advice: 'Prescribe antacids or PPIs. Avoid NSAIDs, alcohol, spicy food. Refer for H. pylori test.',
  },

  // ── Skin & Eye ─────────────────────────────────────────────────────────────
  trachoma: {
    name: 'Trachoma', icon: '👁️', category: 'Eye Disease',
    symptoms: ['eye_discharge', 'eye_pain', 'blurred_vision', 'sensitivity_to_light', 'swollen_eyelids'],
    testIndicators: {},
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 3 },
    advice: 'Refer for eye examination. Prescribe azithromycin. Promote face washing and hygiene.',
  },
  scabies: {
    name: 'Scabies', icon: '🦠', category: 'Skin',
    symptoms: ['skin_rash', 'intense_itching', 'itching_worse_at_night', 'skin_sores', 'blisters'],
    testIndicators: {},
    minSymptoms: 2,
    severity: { low: 1, medium: 2, high: 2 },
    advice: 'Apply permethrin cream. Wash all clothing and bedding. Treat all household members.',
  },

  // ── Nutritional ────────────────────────────────────────────────────────────
  malnutrition: {
    name: 'Malnutrition', icon: '⚖️', category: 'Nutritional',
    symptoms: ['weight_loss', 'fatigue', 'muscle_weakness', 'pale_skin', 'swollen_abdomen', 'hair_loss', 'slow_healing'],
    testIndicators: { muac: (v) => v < 12.5 },
    minSymptoms: 3,
    severity: { low: 2, medium: 3, high: 5 },
    advice: 'Refer for nutritional assessment. Provide therapeutic food (RUTF). Monitor weight weekly.',
  },

  // ── Maternal & Child ───────────────────────────────────────────────────────
  preeclampsia: {
    name: 'Pre-eclampsia', icon: '🤰', category: 'Maternal',
    symptoms: ['severe_headache', 'blurred_vision', 'swollen_face_hands', 'abdominal_pain', 'shortness_of_breath'],
    testIndicators: { systolic_bp: (v) => v > 140, protein_urine: 'positive' },
    minSymptoms: 2,
    severity: { low: 3, medium: 4, high: 5 },
    advice: 'EMERGENCY for pregnant women — Refer immediately. Administer magnesium sulfate. Monitor closely.',
  },

  // ── Vector-borne ───────────────────────────────────────────────────────────
  dengue: {
    name: 'Dengue Fever', icon: '🦟', category: 'Vector-borne',
    symptoms: ['high_fever', 'severe_headache', 'eye_pain', 'muscle_pain', 'joint_pain', 'rash', 'nausea', 'vomiting'],
    testIndicators: { dengue_test: 'positive' },
    minSymptoms: 4,
    severity: { low: 2, medium: 3, high: 5 },
    advice: 'No specific antiviral. Paracetamol for fever. Avoid aspirin/ibuprofen. Monitor for bleeding signs.',
  },
  leishmaniasis: {
    name: 'Leishmaniasis', icon: '🪲', category: 'Vector-borne',
    symptoms: ['fever', 'weight_loss', 'fatigue', 'swollen_spleen', 'swollen_lymph_nodes', 'pale_skin', 'skin_sores'],
    testIndicators: {},
    minSymptoms: 3,
    severity: { low: 2, medium: 3, high: 5 },
    advice: 'Refer to specialist. Administer sodium stibogluconate or liposomal amphotericin B.',
  },
}

/**
 * Run AI diagnosis based on symptoms and test results.
 * @param {string[]} symptoms
 * @param {Object} testResults
 * @returns {Array} sorted diagnoses with confidence scores
 */
export function runDiagnosis(symptoms = [], testResults = {}) {
  const results = []

  for (const [key, rule] of Object.entries(DISEASE_RULES)) {
    let score = 0
    let matchedSymptoms = []
    let testMatch = false

    for (const s of symptoms) {
      if (rule.symptoms.includes(s)) {
        score += 1
        matchedSymptoms.push(s)
      }
    }

    for (const [testKey, condition] of Object.entries(rule.testIndicators)) {
      const value = testResults[testKey]
      if (value !== undefined) {
        const matched = typeof condition === 'function' ? condition(value) : condition === value
        if (matched) { score += 3; testMatch = true }
      }
    }

    if (matchedSymptoms.length >= rule.minSymptoms || testMatch) {
      const confidence = Math.min(Math.round((score / (rule.symptoms.length + 3)) * 100), 98)
      results.push({
        disease: rule.name,
        icon: rule.icon,
        category: rule.category,
        key,
        confidence,
        matchedSymptoms,
        testMatch,
        advice: rule.advice,
        severity: getSeverity(score, rule.severity),
      })
    }
  }

  return results.sort((a, b) => b.confidence - a.confidence)
}

function getSeverity(score, thresholds) {
  if (score >= thresholds.high) return 'high'
  if (score >= thresholds.medium) return 'medium'
  return 'low'
}

// ── Full symptom list (covers all 20 diseases) ─────────────────────────────
export const SYMPTOM_LIST = [
  // General
  { key: 'fever',                    label: 'Fever',                       category: 'General' },
  { key: 'high_fever',               label: 'High Fever (>39°C)',           category: 'General' },
  { key: 'fatigue',                  label: 'Fatigue / Weakness',           category: 'General' },
  { key: 'weight_loss',              label: 'Unexplained Weight Loss',       category: 'General' },
  { key: 'loss_of_appetite',         label: 'Loss of Appetite',             category: 'General' },
  { key: 'night_sweats',             label: 'Night Sweats',                 category: 'General' },
  { key: 'chills',                   label: 'Chills',                       category: 'General' },
  { key: 'swollen_lymph_nodes',      label: 'Swollen Lymph Nodes',          category: 'General' },

  // Head & Neurological
  { key: 'headache',                 label: 'Headache',                     category: 'Neurological' },
  { key: 'severe_headache',          label: 'Severe Headache',              category: 'Neurological' },
  { key: 'dizziness',                label: 'Dizziness',                    category: 'Neurological' },
  { key: 'confusion',                label: 'Confusion / Disorientation',   category: 'Neurological' },
  { key: 'stiff_neck',               label: 'Stiff Neck',                   category: 'Neurological' },
  { key: 'sensitivity_to_light',     label: 'Sensitivity to Light',         category: 'Neurological' },

  // Respiratory
  { key: 'persistent_cough',         label: 'Persistent Cough (>2 weeks)',  category: 'Respiratory' },
  { key: 'coughing_blood',           label: 'Coughing Blood',               category: 'Respiratory' },
  { key: 'shortness_of_breath',      label: 'Shortness of Breath',          category: 'Respiratory' },
  { key: 'rapid_breathing',          label: 'Rapid Breathing',              category: 'Respiratory' },
  { key: 'chest_pain',               label: 'Chest Pain',                   category: 'Respiratory' },
  { key: 'chest_tightness',          label: 'Chest Tightness',              category: 'Respiratory' },
  { key: 'wheezing',                 label: 'Wheezing',                     category: 'Respiratory' },
  { key: 'difficulty_breathing_at_night', label: 'Difficulty Breathing at Night', category: 'Respiratory' },

  // Gastrointestinal
  { key: 'nausea',                   label: 'Nausea',                       category: 'Gastrointestinal' },
  { key: 'vomiting',                 label: 'Vomiting',                     category: 'Gastrointestinal' },
  { key: 'diarrhea',                 label: 'Diarrhea',                     category: 'Gastrointestinal' },
  { key: 'severe_diarrhea',          label: 'Severe / Watery Diarrhea',     category: 'Gastrointestinal' },
  { key: 'abdominal_pain',           label: 'Abdominal Pain',               category: 'Gastrointestinal' },
  { key: 'bloating',                 label: 'Bloating',                     category: 'Gastrointestinal' },
  { key: 'constipation',             label: 'Constipation',                 category: 'Gastrointestinal' },
  { key: 'dark_stool',               label: 'Dark / Bloody Stool',          category: 'Gastrointestinal' },
  { key: 'swollen_abdomen',          label: 'Swollen Abdomen',              category: 'Gastrointestinal' },

  // Cardiovascular
  { key: 'rapid_heartbeat',          label: 'Rapid Heartbeat',              category: 'Cardiovascular' },
  { key: 'nosebleed',                label: 'Nosebleed',                    category: 'Cardiovascular' },

  // Metabolic / Endocrine
  { key: 'frequent_urination',       label: 'Frequent Urination',           category: 'Metabolic' },
  { key: 'excessive_thirst',         label: 'Excessive Thirst',             category: 'Metabolic' },
  { key: 'blurred_vision',           label: 'Blurred Vision',               category: 'Metabolic' },
  { key: 'slow_healing',             label: 'Slow Wound Healing',           category: 'Metabolic' },
  { key: 'numbness_hands_feet',      label: 'Numbness in Hands/Feet',       category: 'Metabolic' },

  // Musculoskeletal
  { key: 'muscle_pain',              label: 'Muscle Pain',                  category: 'Musculoskeletal' },
  { key: 'joint_pain',               label: 'Joint Pain',                   category: 'Musculoskeletal' },
  { key: 'muscle_weakness',          label: 'Muscle Weakness',              category: 'Musculoskeletal' },
  { key: 'muscle_cramps',            label: 'Muscle Cramps',                category: 'Musculoskeletal' },
  { key: 'swollen_spleen',           label: 'Swollen Spleen / Abdomen',     category: 'Musculoskeletal' },

  // Skin
  { key: 'rash',                     label: 'Skin Rash',                    category: 'Skin' },
  { key: 'skin_rash',                label: 'Widespread Skin Rash',         category: 'Skin' },
  { key: 'pale_skin',                label: 'Pale Skin',                    category: 'Skin' },
  { key: 'intense_itching',          label: 'Intense Itching',              category: 'Skin' },
  { key: 'itching_worse_at_night',   label: 'Itching Worse at Night',       category: 'Skin' },
  { key: 'skin_sores',               label: 'Skin Sores / Ulcers',          category: 'Skin' },
  { key: 'blisters',                 label: 'Blisters',                     category: 'Skin' },
  { key: 'hair_loss',                label: 'Hair Loss',                    category: 'Skin' },
  { key: 'mouth_sores',              label: 'Mouth Sores',                  category: 'Skin' },

  // Eye
  { key: 'eye_discharge',            label: 'Eye Discharge',                category: 'Eye' },
  { key: 'eye_pain',                 label: 'Eye Pain',                     category: 'Eye' },
  { key: 'swollen_eyelids',          label: 'Swollen Eyelids',              category: 'Eye' },

  // Pregnancy
  { key: 'swollen_face_hands',       label: 'Swollen Face / Hands (pregnancy)', category: 'Maternal' },

  // Other
  { key: 'sweating',                 label: 'Excessive Sweating',           category: 'General' },
  { key: 'dehydration',              label: 'Dehydration / Dry Mouth',      category: 'General' },
  { key: 'cold_hands_feet',          label: 'Cold Hands and Feet',          category: 'General' },
]

// Get unique categories for grouping in UI
export const SYMPTOM_CATEGORIES = [...new Set(SYMPTOM_LIST.map(s => s.category))]
