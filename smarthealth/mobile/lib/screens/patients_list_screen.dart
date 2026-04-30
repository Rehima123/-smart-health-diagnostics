import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/patient_provider.dart';
import '../models/patient_model.dart';
import '../models/screening_model.dart';
import '../theme/app_theme.dart';
import 'screening_detail_screen.dart';

class PatientsListScreen extends StatelessWidget {
  const PatientsListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final patients = context.watch<PatientProvider>().patients;

    if (patients.isEmpty) {
      return const Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(Icons.people_outline, size: 64, color: Colors.grey),
            SizedBox(height: 12),
            Text('No patients recorded yet.', style: TextStyle(color: Colors.grey)),
          ],
        ),
      );
    }

    return ListView.builder(
      padding: const EdgeInsets.all(12),
      itemCount: patients.length,
      itemBuilder: (context, i) => _PatientTile(patient: patients[i]),
    );
  }
}

class _PatientTile extends StatelessWidget {
  final PatientModel patient;
  const _PatientTile({required this.patient});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 8),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: AppTheme.primary.withOpacity(0.1),
          child: Text(
            patient.name.isNotEmpty ? patient.name[0].toUpperCase() : '?',
            style: const TextStyle(color: AppTheme.primary, fontWeight: FontWeight.bold),
          ),
        ),
        title: Text(patient.name, style: const TextStyle(fontWeight: FontWeight.w600)),
        subtitle: Text('${patient.age} yrs · ${patient.gender} · ${patient.region}',
            style: const TextStyle(fontSize: 12)),
        trailing: patient.synced
            ? const Icon(Icons.cloud_done, color: AppTheme.secondary, size: 18)
            : const Icon(Icons.cloud_off, color: Colors.orange, size: 18),
        onTap: () => Navigator.push(
          context,
          MaterialPageRoute(
            builder: (_) => ScreeningDetailScreen(
              screening: ScreeningModel(
                patientId: patient.id ?? '',
                patientName: patient.name,
                symptoms: const [],
                testResults: const {},
                diagnoses: const [],
                severity: 'low',
                createdAt: patient.createdAt,
                synced: patient.synced,
              ),
            ),
          ),
        ),
      ),
    );
  }
}
