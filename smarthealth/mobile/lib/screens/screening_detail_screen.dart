import 'package:flutter/material.dart';
import '../models/screening_model.dart';
import '../theme/app_theme.dart';

class ScreeningDetailScreen extends StatelessWidget {
  final ScreeningModel screening;
  const ScreeningDetailScreen({super.key, required this.screening});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(screening.patientName)),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header card
            Card(
              color: AppTheme.primary,
              child: Padding(
                padding: const EdgeInsets.all(20),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 28,
                      backgroundColor: Colors.white24,
                      child: Text(
                        screening.patientName.isNotEmpty ? screening.patientName[0].toUpperCase() : '?',
                        style: const TextStyle(fontSize: 24, color: Colors.white, fontWeight: FontWeight.bold),
                      ),
                    ),
                    const SizedBox(width: 16),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(screening.patientName,
                              style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                          const SizedBox(height: 4),
                          Text(
                            'Screened: ${_formatDate(screening.createdAt)}',
                            style: const TextStyle(color: Colors.white70, fontSize: 13),
                          ),
                        ],
                      ),
                    ),
                    _severityBadge(screening.severity),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),

            // Symptoms
            _sectionTitle('Reported Symptoms'),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(16),
                child: screening.symptoms.isEmpty
                    ? const Text('No symptoms recorded.', style: TextStyle(color: Colors.grey))
                    : Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: screening.symptoms
                            .map((s) => Chip(
                                  label: Text(_formatSymptom(s), style: const TextStyle(fontSize: 12)),
                                  backgroundColor: const Color(0xFFE8F0FE),
                                  labelStyle: const TextStyle(color: AppTheme.primary),
                                ))
                            .toList(),
                      ),
              ),
            ),
            const SizedBox(height: 12),

            // Test Results
            if (screening.testResults.isNotEmpty) ...[
              _sectionTitle('Test Results'),
              Card(
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    children: screening.testResults.entries
                        .where((e) => e.value != null && e.value.toString().isNotEmpty)
                        .map((e) => Padding(
                              padding: const EdgeInsets.symmetric(vertical: 4),
                              child: Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(_formatTestKey(e.key),
                                      style: const TextStyle(color: Colors.grey, fontSize: 13)),
                                  Text(e.value.toString(),
                                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                                ],
                              ),
                            ))
                        .toList(),
                  ),
                ),
              ),
              const SizedBox(height: 12),
            ],

            // Diagnoses
            _sectionTitle('AI Diagnosis Results'),
            if (screening.diagnoses.isEmpty)
              const Card(
                child: Padding(
                  padding: EdgeInsets.all(20),
                  child: Center(
                    child: Text('No significant disease indicators found.',
                        style: TextStyle(color: Colors.grey)),
                  ),
                ),
              )
            else
              ...screening.diagnoses.map((d) => _diagnosisCard(d)),

            const SizedBox(height: 24),

            // Sync status
            Card(
              color: screening.synced ? const Color(0xFFE8F5E9) : const Color(0xFFFFF3E0),
              child: ListTile(
                leading: Icon(
                  screening.synced ? Icons.cloud_done : Icons.cloud_off,
                  color: screening.synced ? AppTheme.secondary : Colors.orange,
                ),
                title: Text(
                  screening.synced ? 'Synced to cloud' : 'Pending sync',
                  style: TextStyle(
                    color: screening.synced ? AppTheme.secondary : Colors.orange,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                subtitle: Text(
                  screening.synced
                      ? 'Data is available on the admin dashboard.'
                      : 'Will sync automatically when internet is available.',
                  style: const TextStyle(fontSize: 12),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _sectionTitle(String title) => Padding(
        padding: const EdgeInsets.only(bottom: 8),
        child: Text(title, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.bold, color: Color(0xFF333333))),
      );

  Widget _severityBadge(String severity) {
    final color = severity == 'high'
        ? AppTheme.danger
        : severity == 'medium'
            ? AppTheme.warning
            : AppTheme.secondary;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(20)),
      child: Text(severity.toUpperCase(),
          style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
    );
  }

  Widget _diagnosisCard(DiagnosisResult d) {
    final color = d.severity == 'high'
        ? AppTheme.danger
        : d.severity == 'medium'
            ? AppTheme.warning
            : AppTheme.secondary;
    return Card(
      margin: const EdgeInsets.only(bottom: 10),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(d.disease,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 15)),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(20)),
                  child: Text('${d.confidence}% · ${d.severity}',
                      style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
            const SizedBox(height: 8),
            // Confidence bar
            ClipRRect(
              borderRadius: BorderRadius.circular(4),
              child: LinearProgressIndicator(
                value: d.confidence / 100,
                backgroundColor: Colors.grey.shade200,
                valueColor: AlwaysStoppedAnimation(color),
                minHeight: 6,
              ),
            ),
            const SizedBox(height: 10),
            Text('💡 ${d.advice}', style: const TextStyle(fontSize: 13, color: Color(0xFF444444))),
            if (d.matchedSymptoms.isNotEmpty) ...[
              const SizedBox(height: 6),
              Text('Matched: ${d.matchedSymptoms.join(', ')}',
                  style: const TextStyle(fontSize: 11, color: Colors.grey)),
            ],
          ],
        ),
      ),
    );
  }

  String _formatDate(DateTime dt) {
    return '${dt.day}/${dt.month}/${dt.year}  ${dt.hour.toString().padLeft(2, '0')}:${dt.minute.toString().padLeft(2, '0')}';
  }

  String _formatSymptom(String key) =>
      key.replaceAll('_', ' ').split(' ').map((w) => w[0].toUpperCase() + w.substring(1)).join(' ');

  String _formatTestKey(String key) {
    const labels = {
      'blood_glucose': 'Blood Glucose (mg/dL)',
      'systolic_bp': 'Systolic BP (mmHg)',
      'diastolic_bp': 'Diastolic BP (mmHg)',
      'rdt_malaria': 'Malaria RDT',
      'sputum_test': 'Sputum Test',
    };
    return labels[key] ?? key.replaceAll('_', ' ');
  }
}
