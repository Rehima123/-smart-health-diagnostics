import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import '../models/patient_model.dart';

/// SQLite local database for offline functionality.
/// Data syncs to Firestore when connectivity is restored.
class LocalDbService {
  static Database? _db;

  static Future<Database> get database async {
    _db ??= await _initDb();
    return _db!;
  }

  static Future<Database> _initDb() async {
    final path = join(await getDatabasesPath(), 'smarthealth.db');
    return openDatabase(
      path,
      version: 1,
      onCreate: (db, version) async {
        await db.execute('''
          CREATE TABLE patients (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            age INTEGER,
            gender TEXT,
            region TEXT,
            createdAt TEXT,
            synced INTEGER DEFAULT 0
          )
        ''');
        await db.execute('''
          CREATE TABLE screenings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            patientId TEXT,
            patientName TEXT,
            symptomsJson TEXT,
            testResultsJson TEXT,
            diagnosesJson TEXT,
            severity TEXT,
            createdAt TEXT,
            synced INTEGER DEFAULT 0
          )
        ''');
      },
    );
  }

  static Future<int> insertPatient(PatientModel patient) async {
    final db = await database;
    return db.insert('patients', patient.toMap());
  }

  static Future<List<PatientModel>> getUnsynced() async {
    final db = await database;
    final rows = await db.query('patients', where: 'synced = ?', whereArgs: [0]);
    return rows.map(PatientModel.fromMap).toList();
  }

  static Future<void> markPatientSynced(int localId) async {
    final db = await database;
    await db.update('patients', {'synced': 1}, where: 'id = ?', whereArgs: [localId]);
  }

  static Future<List<PatientModel>> getAllPatients() async {
    final db = await database;
    final rows = await db.query('patients', orderBy: 'createdAt DESC');
    return rows.map(PatientModel.fromMap).toList();
  }
}
