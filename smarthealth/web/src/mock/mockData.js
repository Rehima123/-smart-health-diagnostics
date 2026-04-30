// Mock data – replaces Firebase for local demo
// Swap this out with real Firebase calls when you're ready to deploy

export const mockPatients = [
  { id: '1', name: 'Abebe Girma', age: 34, gender: 'male', region: 'Amhara', createdAt: '2026-03-10' },
  { id: '2', name: 'Tigist Haile', age: 27, gender: 'female', region: 'Oromia', createdAt: '2026-03-12' },
  { id: '3', name: 'Yonas Bekele', age: 45, gender: 'male', region: 'Tigray', createdAt: '2026-03-15' },
  { id: '4', name: 'Meron Tadesse', age: 19, gender: 'female', region: 'Amhara', createdAt: '2026-03-18' },
  { id: '5', name: 'Dawit Alemu', age: 52, gender: 'male', region: 'SNNPR', createdAt: '2026-03-20' },
  { id: '6', name: 'Hana Worku', age: 31, gender: 'female', region: 'Oromia', createdAt: '2026-03-22' },
  { id: '7', name: 'Kebede Mulat', age: 60, gender: 'male', region: 'Amhara', createdAt: '2026-03-25' },
  { id: '8', name: 'Selam Tesfaye', age: 23, gender: 'female', region: 'Addis Ababa', createdAt: '2026-04-01' },
];

export const mockScreenings = [
  {
    id: 's1', patientName: 'Abebe Girma', workerName: 'Dr. Rehima Ali', region: 'amhara',
    symptoms: ['fever', 'chills', 'headache', 'sweating'],
    diagnoses: [{ disease: 'Malaria', confidence: 87, advice: 'Refer to nearest health facility. Administer artemisinin-based therapy if confirmed.' }],
    severity: 'high', createdAt: '2026-03-10',
  },
  {
    id: 's2', patientName: 'Tigist Haile', workerName: 'Dr. Rehima Ali', region: 'oromia',
    symptoms: ['persistent_cough', 'night_sweats', 'weight_loss'],
    diagnoses: [{ disease: 'Tuberculosis (TB)', confidence: 74, advice: 'Isolate patient and refer for sputum test. Begin DOTS therapy if confirmed.' }],
    severity: 'high', createdAt: '2026-03-12',
  },
  {
    id: 's3', patientName: 'Yonas Bekele', workerName: 'Nurse Fatuma', region: 'tigray',
    symptoms: ['frequent_urination', 'excessive_thirst', 'fatigue'],
    diagnoses: [{ disease: 'Diabetes', confidence: 81, advice: 'Monitor blood glucose. Refer for HbA1c test. Advise dietary changes.' }],
    severity: 'medium', createdAt: '2026-03-15',
  },
  {
    id: 's4', patientName: 'Meron Tadesse', workerName: 'Nurse Fatuma', region: 'amhara',
    symptoms: ['headache', 'dizziness'],
    diagnoses: [{ disease: 'Hypertension', confidence: 65, advice: 'Reduce salt intake. Refer for BP monitoring.' }],
    severity: 'medium', createdAt: '2026-03-18',
  },
  {
    id: 's5', patientName: 'Dawit Alemu', workerName: 'Dr. Rehima Ali', region: 'snnpr',
    symptoms: ['fever', 'muscle_pain', 'nausea'],
    diagnoses: [{ disease: 'Malaria', confidence: 72, advice: 'Refer to nearest health facility.' }],
    severity: 'high', createdAt: '2026-03-20',
  },
  {
    id: 's6', patientName: 'Hana Worku', workerName: 'Nurse Fatuma', region: 'oromia',
    symptoms: ['fatigue'],
    diagnoses: [],
    severity: 'low', createdAt: '2026-03-22',
  },
  {
    id: 's7', patientName: 'Kebede Mulat', workerName: 'Dr. Rehima Ali', region: 'amhara',
    symptoms: ['chest_pain', 'shortness_of_breath', 'dizziness'],
    diagnoses: [{ disease: 'Hypertension', confidence: 88, advice: 'Reduce salt intake. Consider antihypertensive medication.' }],
    severity: 'high', createdAt: '2026-03-25',
  },
  {
    id: 's8', patientName: 'Selam Tesfaye', workerName: 'Nurse Fatuma', region: 'addis',
    symptoms: ['coughing_blood', 'night_sweats', 'weight_loss', 'fatigue'],
    diagnoses: [{ disease: 'Tuberculosis (TB)', confidence: 91, advice: 'Isolate patient and refer for sputum test.' }],
    severity: 'high', createdAt: '2026-04-01',
  },
];

export const mockWorkers = [
  { id: 'w1', name: 'Dr. Rehima Ali', email: 'rehima@smarthealth.et', phone: '+251911234567', region: 'Amhara', role: 'health_worker', createdAt: '2026-01-01' },
  { id: 'w2', name: 'Nurse Fatuma Omar', email: 'fatuma@smarthealth.et', phone: '+251922345678', region: 'Oromia', role: 'health_worker', createdAt: '2026-01-15' },
  { id: 'w3', name: 'Bereket Hailu', email: 'bereket@smarthealth.et', phone: '+251933456789', region: 'Tigray', role: 'health_worker', createdAt: '2026-02-01' },
];

// Simulate async Firebase calls
export const db = {
  getPatients: () => Promise.resolve(mockPatients),
  getScreenings: () => Promise.resolve(mockScreenings),
  getWorkers: () => Promise.resolve(mockWorkers),
  addPatient: (p) => { mockPatients.push({ ...p, id: Date.now().toString(), createdAt: new Date().toLocaleDateString() }); return Promise.resolve(); },
  addScreening: (s) => { mockScreenings.push({ ...s, id: Date.now().toString(), createdAt: new Date().toLocaleDateString() }); return Promise.resolve(); },
};
