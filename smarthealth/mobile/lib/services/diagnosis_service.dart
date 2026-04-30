/// SmartHealth AI Diagnosis Engine — Extended Edition (Dart)
/// Covers 20 common diseases diagnosable by symptoms + basic tests.
library;

import '../models/screening_model.dart';

class DiagnosisService {
  static List<DiagnosisResult> runDiagnosis({
    required List<String> symptoms,
    Map<String, dynamic> testResults = const {},
  }) {
    final results = <DiagnosisResult>[];

    for (final rule in _rules) {
      int score = 0;
      final matched = <String>[];
      bool testMatch = false;

      for (final s in symptoms) {
        if (rule.symptoms.contains(s)) { score++; matched.add(s); }
      }
      for (final entry in rule.testChecks.entries) {
        final value = testResults[entry.key];
        if (value != null && entry.value(value)) { score += 3; testMatch = true; }
      }

      if (matched.length >= rule.minSymptoms || testMatch) {
        final confidence = ((score / (rule.symptoms.length + 3)) * 100).round().clamp(0, 98);
        results.add(DiagnosisResult(
          disease: rule.name,
          confidence: confidence,
          severity: _getSeverity(score, rule.severityThresholds),
          advice: rule.advice,
          matchedSymptoms: matched,
        ));
      }
    }

    results.sort((a, b) => b.confidence.compareTo(a.confidence));
    return results;
  }

  static String _getSeverity(int score, Map<String, int> t) {
    if (score >= t['high']!) return 'high';
    if (score >= t['medium']!) return 'medium';
    return 'low';
  }
}

class _Rule {
  final String name;
  final List<String> symptoms;
  final Map<String, bool Function(dynamic)> testChecks;
  final int minSymptoms;
  final Map<String, int> severityThresholds;
  final String advice;
  const _Rule({required this.name, required this.symptoms, required this.testChecks, required this.minSymptoms, required this.severityThresholds, required this.advice});
}

final _rules = [
  // ── Infectious ─────────────────────────────────────────────────────────────
  _Rule(name: 'Malaria', symptoms: ['fever','chills','headache','sweating','nausea','vomiting','muscle_pain','fatigue'],
    testChecks: {'rdt_malaria': (v) => v == true || v == 'positive'}, minSymptoms: 3,
    severityThresholds: {'low':1,'medium':3,'high':5},
    advice: 'Refer to nearest health facility. Administer artemisinin-based therapy if confirmed.'),

  _Rule(name: 'Tuberculosis (TB)', symptoms: ['persistent_cough','night_sweats','weight_loss','fatigue','chest_pain','coughing_blood','fever','loss_of_appetite'],
    testChecks: {'sputum_test': (v) => v == 'positive'}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':4},
    advice: 'Isolate patient and refer for sputum test. Begin DOTS therapy if confirmed.'),

  _Rule(name: 'Typhoid Fever', symptoms: ['fever','headache','abdominal_pain','constipation','diarrhea','fatigue','loss_of_appetite','rash'],
    testChecks: {'widal_test': (v) => v == 'positive'}, minSymptoms: 3,
    severityThresholds: {'low':1,'medium':3,'high':5},
    advice: 'Refer for Widal test. Administer antibiotics (ciprofloxacin). Ensure clean water and food hygiene.'),

  _Rule(name: 'Pneumonia', symptoms: ['fever','chest_pain','shortness_of_breath','persistent_cough','fatigue','chills','rapid_breathing'],
    testChecks: {'oxygen_level': (v) => (v is num) && v < 95}, minSymptoms: 3,
    severityThresholds: {'low':2,'medium':3,'high':5},
    advice: 'Refer for chest X-ray. Administer antibiotics. Monitor oxygen saturation closely.'),

  _Rule(name: 'Cholera', symptoms: ['severe_diarrhea','vomiting','dehydration','muscle_cramps','rapid_heartbeat'],
    testChecks: {}, minSymptoms: 2,
    severityThresholds: {'low':2,'medium':3,'high':5},
    advice: 'Immediate oral rehydration therapy (ORT). Refer to health facility. Report to health bureau.'),

  _Rule(name: 'HIV/AIDS (Risk)', symptoms: ['weight_loss','persistent_cough','night_sweats','fatigue','swollen_lymph_nodes','fever','skin_rash','mouth_sores'],
    testChecks: {'hiv_test': (v) => v == 'positive'}, minSymptoms: 3,
    severityThresholds: {'low':2,'medium':3,'high':4},
    advice: 'Refer for HIV rapid test. Provide counseling. If positive, initiate ART immediately.'),

  _Rule(name: 'Meningitis', symptoms: ['severe_headache','fever','stiff_neck','sensitivity_to_light','nausea','vomiting','confusion'],
    testChecks: {}, minSymptoms: 3,
    severityThresholds: {'low':3,'medium':4,'high':5},
    advice: 'EMERGENCY — Refer immediately. Administer antibiotics without delay. This is life-threatening.'),

  // ── Chronic ────────────────────────────────────────────────────────────────
  _Rule(name: 'Diabetes', symptoms: ['frequent_urination','excessive_thirst','blurred_vision','fatigue','slow_healing','weight_loss','numbness_hands_feet'],
    testChecks: {'blood_glucose': (v) => (v is num) && v > 126}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':3},
    advice: 'Monitor blood glucose. Refer for HbA1c test. Advise dietary changes and physical activity.'),

  _Rule(name: 'Hypertension', symptoms: ['headache','dizziness','blurred_vision','chest_pain','shortness_of_breath','nosebleed','fatigue'],
    testChecks: {'systolic_bp': (v) => (v is num) && v > 140, 'diastolic_bp': (v) => (v is num) && v > 90},
    minSymptoms: 1, severityThresholds: {'low':1,'medium':2,'high':3},
    advice: 'Reduce salt intake. Refer for BP monitoring. Consider antihypertensive medication.'),

  _Rule(name: 'Anemia', symptoms: ['fatigue','pale_skin','shortness_of_breath','dizziness','cold_hands_feet','headache','chest_pain'],
    testChecks: {'hemoglobin': (v) => (v is num) && v < 12}, minSymptoms: 3,
    severityThresholds: {'low':1,'medium':2,'high':4},
    advice: 'Refer for blood test. Prescribe iron supplements. Advise iron-rich diet.'),

  _Rule(name: 'Asthma', symptoms: ['shortness_of_breath','wheezing','chest_tightness','persistent_cough','difficulty_breathing_at_night'],
    testChecks: {'peak_flow': (v) => (v is num) && v < 80}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':4},
    advice: 'Prescribe bronchodilator inhaler. Identify and avoid triggers. Refer for spirometry test.'),

  // ── Gastrointestinal ───────────────────────────────────────────────────────
  _Rule(name: 'Gastroenteritis', symptoms: ['diarrhea','vomiting','nausea','abdominal_pain','fever','fatigue','dehydration'],
    testChecks: {}, minSymptoms: 3,
    severityThresholds: {'low':1,'medium':2,'high':4},
    advice: 'Oral rehydration therapy. Avoid solid food for 24h. Seek care if symptoms persist over 3 days.'),

  _Rule(name: 'Peptic Ulcer', symptoms: ['abdominal_pain','nausea','vomiting','loss_of_appetite','bloating','dark_stool'],
    testChecks: {}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':3},
    advice: 'Prescribe antacids or PPIs. Avoid NSAIDs, alcohol, spicy food. Refer for H. pylori test.'),

  // ── Skin & Eye ─────────────────────────────────────────────────────────────
  _Rule(name: 'Trachoma', symptoms: ['eye_discharge','eye_pain','blurred_vision','sensitivity_to_light','swollen_eyelids'],
    testChecks: {}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':3},
    advice: 'Refer for eye examination. Prescribe azithromycin. Promote face washing and hygiene.'),

  _Rule(name: 'Scabies', symptoms: ['skin_rash','intense_itching','itching_worse_at_night','skin_sores','blisters'],
    testChecks: {}, minSymptoms: 2,
    severityThresholds: {'low':1,'medium':2,'high':2},
    advice: 'Apply permethrin cream. Wash all clothing and bedding. Treat all household members.'),

  // ── Nutritional ────────────────────────────────────────────────────────────
  _Rule(name: 'Malnutrition', symptoms: ['weight_loss','fatigue','muscle_weakness','pale_skin','swollen_abdomen','hair_loss','slow_healing'],
    testChecks: {'muac': (v) => (v is num) && v < 12.5}, minSymptoms: 3,
    severityThresholds: {'low':2,'medium':3,'high':5},
    advice: 'Refer for nutritional assessment. Provide therapeutic food (RUTF). Monitor weight weekly.'),

  // ── Maternal ───────────────────────────────────────────────────────────────
  _Rule(name: 'Pre-eclampsia', symptoms: ['severe_headache','blurred_vision','swollen_face_hands','abdominal_pain','shortness_of_breath'],
    testChecks: {'systolic_bp': (v) => (v is num) && v > 140, 'protein_urine': (v) => v == 'positive'},
    minSymptoms: 2, severityThresholds: {'low':3,'medium':4,'high':5},
    advice: 'EMERGENCY for pregnant women — Refer immediately. Administer magnesium sulfate.'),

  // ── Vector-borne ───────────────────────────────────────────────────────────
  _Rule(name: 'Dengue Fever', symptoms: ['high_fever','severe_headache','eye_pain','muscle_pain','joint_pain','rash','nausea','vomiting'],
    testChecks: {'dengue_test': (v) => v == 'positive'}, minSymptoms: 4,
    severityThresholds: {'low':2,'medium':3,'high':5},
    advice: 'No specific antiviral. Paracetamol for fever. Avoid aspirin/ibuprofen. Monitor for bleeding.'),

  _Rule(name: 'Leishmaniasis', symptoms: ['fever','weight_loss','fatigue','swollen_spleen','swollen_lymph_nodes','pale_skin','skin_sores'],
    testChecks: {}, minSymptoms: 3,
    severityThresholds: {'low':2,'medium':3,'high':5},
    advice: 'Refer to specialist. Administer sodium stibogluconate or liposomal amphotericin B.'),
];

// Full symptom list grouped by category
const List<Map<String, String>> symptomList = [
  {'key':'fever','label':'Fever','category':'General'},
  {'key':'high_fever','label':'High Fever (>39°C)','category':'General'},
  {'key':'fatigue','label':'Fatigue / Weakness','category':'General'},
  {'key':'weight_loss','label':'Unexplained Weight Loss','category':'General'},
  {'key':'loss_of_appetite','label':'Loss of Appetite','category':'General'},
  {'key':'night_sweats','label':'Night Sweats','category':'General'},
  {'key':'chills','label':'Chills','category':'General'},
  {'key':'swollen_lymph_nodes','label':'Swollen Lymph Nodes','category':'General'},
  {'key':'dehydration','label':'Dehydration / Dry Mouth','category':'General'},
  {'key':'sweating','label':'Excessive Sweating','category':'General'},
  {'key':'cold_hands_feet','label':'Cold Hands and Feet','category':'General'},
  {'key':'headache','label':'Headache','category':'Neurological'},
  {'key':'severe_headache','label':'Severe Headache','category':'Neurological'},
  {'key':'dizziness','label':'Dizziness','category':'Neurological'},
  {'key':'confusion','label':'Confusion / Disorientation','category':'Neurological'},
  {'key':'stiff_neck','label':'Stiff Neck','category':'Neurological'},
  {'key':'sensitivity_to_light','label':'Sensitivity to Light','category':'Neurological'},
  {'key':'persistent_cough','label':'Persistent Cough (>2 weeks)','category':'Respiratory'},
  {'key':'coughing_blood','label':'Coughing Blood','category':'Respiratory'},
  {'key':'shortness_of_breath','label':'Shortness of Breath','category':'Respiratory'},
  {'key':'rapid_breathing','label':'Rapid Breathing','category':'Respiratory'},
  {'key':'chest_pain','label':'Chest Pain','category':'Respiratory'},
  {'key':'chest_tightness','label':'Chest Tightness','category':'Respiratory'},
  {'key':'wheezing','label':'Wheezing','category':'Respiratory'},
  {'key':'difficulty_breathing_at_night','label':'Difficulty Breathing at Night','category':'Respiratory'},
  {'key':'nausea','label':'Nausea','category':'Gastrointestinal'},
  {'key':'vomiting','label':'Vomiting','category':'Gastrointestinal'},
  {'key':'diarrhea','label':'Diarrhea','category':'Gastrointestinal'},
  {'key':'severe_diarrhea','label':'Severe / Watery Diarrhea','category':'Gastrointestinal'},
  {'key':'abdominal_pain','label':'Abdominal Pain','category':'Gastrointestinal'},
  {'key':'bloating','label':'Bloating','category':'Gastrointestinal'},
  {'key':'constipation','label':'Constipation','category':'Gastrointestinal'},
  {'key':'dark_stool','label':'Dark / Bloody Stool','category':'Gastrointestinal'},
  {'key':'swollen_abdomen','label':'Swollen Abdomen','category':'Gastrointestinal'},
  {'key':'frequent_urination','label':'Frequent Urination','category':'Metabolic'},
  {'key':'excessive_thirst','label':'Excessive Thirst','category':'Metabolic'},
  {'key':'blurred_vision','label':'Blurred Vision','category':'Metabolic'},
  {'key':'slow_healing','label':'Slow Wound Healing','category':'Metabolic'},
  {'key':'numbness_hands_feet','label':'Numbness in Hands/Feet','category':'Metabolic'},
  {'key':'muscle_pain','label':'Muscle Pain','category':'Musculoskeletal'},
  {'key':'joint_pain','label':'Joint Pain','category':'Musculoskeletal'},
  {'key':'muscle_weakness','label':'Muscle Weakness','category':'Musculoskeletal'},
  {'key':'muscle_cramps','label':'Muscle Cramps','category':'Musculoskeletal'},
  {'key':'swollen_spleen','label':'Swollen Spleen / Abdomen','category':'Musculoskeletal'},
  {'key':'rash','label':'Skin Rash','category':'Skin'},
  {'key':'skin_rash','label':'Widespread Skin Rash','category':'Skin'},
  {'key':'pale_skin','label':'Pale Skin','category':'Skin'},
  {'key':'intense_itching','label':'Intense Itching','category':'Skin'},
  {'key':'itching_worse_at_night','label':'Itching Worse at Night','category':'Skin'},
  {'key':'skin_sores','label':'Skin Sores / Ulcers','category':'Skin'},
  {'key':'blisters','label':'Blisters','category':'Skin'},
  {'key':'hair_loss','label':'Hair Loss','category':'Skin'},
  {'key':'mouth_sores','label':'Mouth Sores','category':'Skin'},
  {'key':'eye_discharge','label':'Eye Discharge','category':'Eye'},
  {'key':'eye_pain','label':'Eye Pain','category':'Eye'},
  {'key':'swollen_eyelids','label':'Swollen Eyelids','category':'Eye'},
  {'key':'rapid_heartbeat','label':'Rapid Heartbeat','category':'Cardiovascular'},
  {'key':'nosebleed','label':'Nosebleed','category':'Cardiovascular'},
  {'key':'swollen_face_hands','label':'Swollen Face / Hands','category':'Maternal'},
  {'key':'protein_urine','label':'Protein in Urine','category':'Maternal'},
];
