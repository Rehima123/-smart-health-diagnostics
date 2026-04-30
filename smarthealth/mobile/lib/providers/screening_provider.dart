import 'package:flutter/material.dart';
import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/screening_model.dart';
import '../services/sync_service.dart';

class ScreeningProvider extends ChangeNotifier {
  final _firestore = FirebaseFirestore.instance;
  List<ScreeningModel> _screenings = [];
  List<ScreeningModel> get screenings => _screenings;

  Future<void> loadScreenings(String patientId) async {
    if (!await SyncService.isOnline()) return;
    try {
      final snap = await _firestore
          .collection('screenings')
          .where('patientId', isEqualTo: patientId)
          .orderBy('createdAt', descending: true)
          .get();

      _screenings = snap.docs.map((d) {
        final data = d.data();
        return ScreeningModel(
          id: d.id,
          patientId: data['patientId'] ?? '',
          patientName: data['patientName'] ?? '',
          symptoms: List<String>.from(data['symptoms'] ?? []),
          testResults: Map<String, dynamic>.from(data['testResults'] ?? {}),
          diagnoses: (data['diagnoses'] as List? ?? []).map((x) => DiagnosisResult(
            disease: x['disease'] ?? '',
            confidence: x['confidence'] ?? 0,
            severity: x['severity'] ?? 'low',
            advice: x['advice'] ?? '',
            matchedSymptoms: List<String>.from(x['matchedSymptoms'] ?? []),
          )).toList(),
          severity: data['severity'] ?? 'low',
          createdAt: (data['createdAt'] as Timestamp?)?.toDate() ?? DateTime.now(),
          synced: true,
        );
      }).toList();

      notifyListeners();
    } catch (e) {
      debugPrint('ScreeningProvider error: $e');
    }
  }
}
