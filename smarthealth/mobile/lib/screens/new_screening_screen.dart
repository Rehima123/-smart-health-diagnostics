import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../models/patient_model.dart';
import '../models/screening_model.dart';
import '../providers/patient_provider.dart';
import '../services/diagnosis_service.dart';
import '../theme/app_theme.dart';
import 'device_simulation_screen.dart';

class NewScreeningScreen extends StatefulWidget {
  const NewScreeningScreen({super.key});

  @override
  State<NewScreeningScreen> createState() => _NewScreeningScreenState();
}

class _NewScreeningScreenState extends State<NewScreeningScreen> {
  final _formKey = GlobalKey<FormState>();
  final _nameCtrl = TextEditingController();
  final _ageCtrl = TextEditingController();
  final _regionCtrl = TextEditingController();
  String _gender = 'male';
  final Set<String> _selectedSymptoms = {};
  final _glucoseCtrl = TextEditingController();
  final _systolicCtrl = TextEditingController();
  final _diastolicCtrl = TextEditingController();
  List<DiagnosisResult>? _results;
  bool _saving = false;
  int _step = 0;

  void _runDiagnosis() {
    final testResults = <String, dynamic>{};
    if (_glucoseCtrl.text.isNotEmpty) testResults['blood_glucose'] = double.tryParse(_glucoseCtrl.text);
    if (_systolicCtrl.text.isNotEmpty) testResults['systolic_bp'] = double.tryParse(_systolicCtrl.text);
    if (_diastolicCtrl.text.isNotEmpty) testResults['diastolic_bp'] = double.tryParse(_diastolicCtrl.text);

    setState(() {
      _results = DiagnosisService.runDiagnosis(
        symptoms: _selectedSymptoms.toList(),
        testResults: testResults,
      );
      _step = 2;
    });
  }

  Future<void> _save() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _saving = true);

    final patient = PatientModel(
      name: _nameCtrl.text.trim(),
      age: int.tryParse(_ageCtrl.text) ?? 0,
      gender: _gender,
      region: _regionCtrl.text.trim(),
      createdAt: DateTime.now(),
    );

    final topSeverity = _results?.isNotEmpty == true ? _results!.first.severity : 'low';

    final screening = ScreeningModel(
      patientId: '',
      patientName: patient.name,
      symptoms: _selectedSymptoms.toList(),
      testResults: {},
      diagnoses: _results ?? [],
      severity: topSeverity,
      createdAt: DateTime.now(),
    );

    await context.read<PatientProvider>().savePatientWithScreening(
      patient: patient,
      screening: screening,
    );

    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Screening saved successfully'), backgroundColor: AppTheme.secondary),
      );
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('New Screening'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(4),
          child: LinearProgressIndicator(
            value: (_step + 1) / 3,
            backgroundColor: Colors.white24,
            valueColor: const AlwaysStoppedAnimation(Colors.white),
          ),
        ),
      ),
      body: Form(
        key: _formKey,
        child: IndexedStack(
          index: _step,
          children: [_buildStep1(), _buildStep2(), _buildStep3()],
        ),
      ),
    );
  }

  Widget _buildStep1() {
    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Text('Patient Information', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 16),
          TextFormField(
            controller: _nameCtrl,
            decoration: const InputDecoration(labelText: 'Full Name', prefixIcon: Icon(Icons.person_outline)),
            validator: (v) => v?.isEmpty == true ? 'Required' : null,
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _ageCtrl,
            keyboardType: TextInputType.number,
            decoration: const InputDecoration(labelText: 'Age', prefixIcon: Icon(Icons.cake_outlined)),
            validator: (v) => v?.isEmpty == true ? 'Required' : null,
          ),
          const SizedBox(height: 12),
          TextFormField(
            controller: _regionCtrl,
            decoration: const InputDecoration(labelText: 'Region / Village', prefixIcon: Icon(Icons.location_on_outlined)),
          ),
          const SizedBox(height: 12),
          DropdownButtonFormField<String>(
            value: _gender,
            decoration: const InputDecoration(labelText: 'Gender', prefixIcon: Icon(Icons.wc)),
            items: const [
              DropdownMenuItem(value: 'male', child: Text('Male')),
              DropdownMenuItem(value: 'female', child: Text('Female')),
            ],
            onChanged: (v) => setState(() => _gender = v!),
          ),
          const SizedBox(height: 24),
          ElevatedButton(
            onPressed: () {
              if (_formKey.currentState!.validate()) setState(() => _step = 1);
            },
            child: const Text('Next: Symptoms →'),
          ),
        ],
      ),
    );
  }

  Widget _buildStep2() {
    return Column(
      children: [
        Expanded(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Select Symptoms', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 4),
                Text('${_selectedSymptoms.length} selected', style: const TextStyle(color: Colors.grey, fontSize: 13)),
                const SizedBox(height: 12),
                ...symptomList.map((s) => CheckboxListTile(
                  title: Text(s['label']!, style: const TextStyle(fontSize: 14)),
                  value: _selectedSymptoms.contains(s['key']),
                  activeColor: AppTheme.primary,
                  dense: true,
                  onChanged: (v) => setState(() {
                    if (v == true) _selectedSymptoms.add(s['key']!);
                    else _selectedSymptoms.remove(s['key']!);
                  }),
                )),
                const Divider(height: 24),
                const Text('Test Results (optional)', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                // Device simulation button
                OutlinedButton.icon(
                  onPressed: () => Navigator.push(
                    context,
                    MaterialPageRoute(
                      builder: (_) => DeviceSimulationScreen(
                        onDataReceived: (data) {
                          setState(() {
                            if (data['blood_glucose'] != null) _glucoseCtrl.text = data['blood_glucose'].toString();
                            if (data['systolic_bp'] != null) _systolicCtrl.text = data['systolic_bp'].toString();
                            if (data['diastolic_bp'] != null) _diastolicCtrl.text = data['diastolic_bp'].toString();
                          });
                        },
                      ),
                    ),
                  ),
                  icon: const Icon(Icons.biotech, size: 18),
                  label: const Text('Import from Diagnostic Device'),
                  style: OutlinedButton.styleFrom(foregroundColor: AppTheme.primary),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _glucoseCtrl,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(labelText: 'Blood Glucose (mg/dL)', prefixIcon: Icon(Icons.water_drop_outlined)),
                ),
                const SizedBox(height: 10),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        controller: _systolicCtrl,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(labelText: 'Systolic BP'),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: TextField(
                        controller: _diastolicCtrl,
                        keyboardType: TextInputType.number,
                        decoration: const InputDecoration(labelText: 'Diastolic BP'),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              OutlinedButton(onPressed: () => setState(() => _step = 0), child: const Text('← Back')),
              const SizedBox(width: 12),
              Expanded(
                child: ElevatedButton(
                  onPressed: _runDiagnosis,
                  style: ElevatedButton.styleFrom(backgroundColor: AppTheme.secondary),
                  child: const Text('🔬 Run AI Diagnosis'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildStep3() {
    return Column(
      children: [
        Expanded(
          child: SingleChildScrollView(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('AI Diagnosis Results', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 16),
                if (_results == null || _results!.isEmpty)
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(20),
                      child: Column(
                        children: const [
                          Icon(Icons.check_circle, color: AppTheme.secondary, size: 48),
                          SizedBox(height: 12),
                          Text('No significant disease indicators found.', textAlign: TextAlign.center),
                          SizedBox(height: 4),
                          Text('Continue monitoring the patient.', style: TextStyle(color: Colors.grey, fontSize: 13), textAlign: TextAlign.center),
                        ],
                      ),
                    ),
                  )
                else
                  ..._results!.map((r) => _diagnosisCard(r)),
              ],
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              OutlinedButton(onPressed: () => setState(() => _step = 1), child: const Text('← Back')),
              const SizedBox(width: 12),
              Expanded(
                child: ElevatedButton(
                  onPressed: _saving ? null : _save,
                  child: _saving
                      ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2))
                      : const Text('💾 Save Screening'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _diagnosisCard(DiagnosisResult r) {
    final color = r.severity == 'high' ? AppTheme.danger : r.severity == 'medium' ? AppTheme.warning : AppTheme.secondary;
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(r.disease, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(20)),
                  child: Text('${r.severity} · ${r.confidence}%',
                      style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
                ),
              ],
            ),
            const SizedBox(height: 8),
            Text('💡 ${r.advice}', style: const TextStyle(fontSize: 13, color: Color(0xFF444444))),
            if (r.matchedSymptoms.isNotEmpty) ...[
              const SizedBox(height: 6),
              Text('Matched: ${r.matchedSymptoms.join(', ')}',
                  style: const TextStyle(fontSize: 11, color: Colors.grey)),
            ],
          ],
        ),
      ),
    );
  }
}
