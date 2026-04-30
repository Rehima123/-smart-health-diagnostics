import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:connectivity_plus/connectivity_plus.dart';
import 'local_db_service.dart';

/// Syncs offline local data to Firestore when internet is available.
class SyncService {
  static final _firestore = FirebaseFirestore.instance;

  static Future<bool> isOnline() async {
    final result = await Connectivity().checkConnectivity();
    return result != ConnectivityResult.none;
  }

  static Future<void> syncPendingData() async {
    if (!await isOnline()) return;

    final unsynced = await LocalDbService.getUnsynced();
    for (final patient in unsynced) {
      try {
        await _firestore.collection('patients').add(patient.toFirestore());
        if (patient.id != null) {
          await LocalDbService.markPatientSynced(int.parse(patient.id!));
        }
      } catch (e) {
        // Will retry on next sync
      }
    }
  }

  /// Listen for connectivity changes and auto-sync
  static void startAutoSync() {
    Connectivity().onConnectivityChanged.listen((result) {
      if (result != ConnectivityResult.none) {
        syncPendingData();
      }
    });
  }
}
