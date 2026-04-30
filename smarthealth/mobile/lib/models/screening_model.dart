class DiagnosisResult {
  final String disease;
  final int confidence;
  final String severity;
  final String advice;
  final List<String> matchedSymptoms;

  DiagnosisResult({
    required this.disease,
    required this.confidence,
    required this.severity,
    required this.advice,
    required this.matchedSymptoms,
  });

  Map<String, dynamic> toMap() => {
        'disease': disease,
        'confidence': confidence,
        'severity': severity,
        'advice': advice,
        'matchedSymptoms': matchedSymptoms,
      };
}

class ScreeningModel {
  final String? id;
  final String patientId;
  final String patientName;
  final List<String> symptoms;
  final Map<String, dynamic> testResults;
  final List<DiagnosisResult> diagnoses;
  final String severity;
  final DateTime createdAt;
  final bool synced;

  ScreeningModel({
    this.id,
    required this.patientId,
    required this.patientName,
    required this.symptoms,
    required this.testResults,
    required this.diagnoses,
    required this.severity,
    required this.createdAt,
    this.synced = false,
  });

  Map<String, dynamic> toFirestore() => {
        'patientId': patientId,
        'patientName': patientName,
        'symptoms': symptoms,
        'testResults': testResults,
        'diagnoses': diagnoses.map((d) => d.toMap()).toList(),
        'severity': severity,
        'createdAt': createdAt,
      };
}
