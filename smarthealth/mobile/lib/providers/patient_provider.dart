import 'package:flutter/material.dart';
import '../models/patient_model.dart';
import '../models/screening_model.dart';
import '../services/local_db_service.dart';
import '../services/sync_service.dart';
import 'package:cloud_firestore/cloud_firestore.dart';

class PatientProvider extends ChangeNotifier {
  final _firestore = FirebaseFirestore.instance;
  List<PatientModel> _patients = [];
  List<PatientModel> get patients => _patients;

  Future<void> loadPatients() async {
    _patients = await LocalDbService.getAllPatients();
    notifyListeners();
  }

  Future<void> savePatientWithScreening({
    required PatientModel patient,
    required ScreeningModel screening,
  }) async {
    // Always save locally first
    final localId = await LocalDbService.insertPatient(patient);

    // Try to sync immediately if online
    if (await SyncService.isOnline()) {
      try {
        final ref = await _firestore.collection('patients').add(patient.toFirestore());
        await _firestore.collection('screenings').add({
          ...screening.toFirestore(),
          'patientId': ref.id,
        });
        await LocalDbService.markPatientSynced(localId);
      } catch (_) {
        // Will sync later via SyncService.startAutoSync()
      }
    }

    await loadPatients();
  }
}
