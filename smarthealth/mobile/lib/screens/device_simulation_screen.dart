import 'package:flutter/material.dart';
import '../theme/app_theme.dart';

/// Hardware Device Simulation Screen
/// Simulates input from a portable diagnostic kit.
/// In production, this would receive data via Bluetooth/USB from the physical device.
class DeviceSimulationScreen extends StatefulWidget {
  final Function(Map<String, dynamic>) onDataReceived;
  const DeviceSimulationScreen({super.key, required this.onDataReceived});

  @override
  State<DeviceSimulationScreen> createState() => _DeviceSimulationScreenState();
}

class _DeviceSimulationScreenState extends State<DeviceSimulationScreen>
    with SingleTickerProviderStateMixin {
  bool _scanning = false;
  bool _done = false;
  late AnimationController _pulseCtrl;
  late Animation<double> _pulse;
  Map<String, dynamic>? _result;

  // Simulated test presets
  final List<Map<String, dynamic>> _presets = [
    {
      'label': 'Healthy Patient',
      'icon': '✅',
      'data': {'blood_glucose': 95.0, 'systolic_bp': 118.0, 'diastolic_bp': 76.0, 'rdt_malaria': false},
    },
    {
      'label': 'Malaria Positive',
      'icon': '🦟',
      'data': {'blood_glucose': 88.0, 'systolic_bp': 110.0, 'diastolic_bp': 70.0, 'rdt_malaria': true},
    },
    {
      'label': 'Diabetic Risk',
      'icon': '🩸',
      'data': {'blood_glucose': 148.0, 'systolic_bp': 130.0, 'diastolic_bp': 84.0, 'rdt_malaria': false},
    },
    {
      'label': 'Hypertension',
      'icon': '❤️',
      'data': {'blood_glucose': 102.0, 'systolic_bp': 158.0, 'diastolic_bp': 96.0, 'rdt_malaria': false},
    },
  ];

  @override
  void initState() {
    super.initState();
    _pulseCtrl = AnimationController(vsync: this, duration: const Duration(seconds: 1))
      ..repeat(reverse: true);
    _pulse = Tween<double>(begin: 0.8, end: 1.0).animate(
      CurvedAnimation(parent: _pulseCtrl, curve: Curves.easeInOut),
    );
  }

  @override
  void dispose() {
    _pulseCtrl.dispose();
    super.dispose();
  }

  Future<void> _simulateScan(Map<String, dynamic> preset) async {
    setState(() { _scanning = true; _done = false; _result = null; });
    await Future.delayed(const Duration(seconds: 2));
    setState(() { _scanning = false; _done = true; _result = preset['data']; });
  }

  void _useResult() {
    if (_result != null) {
      widget.onDataReceived(_result!);
      Navigator.pop(context);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Diagnostic Device')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Device visual
            Card(
              color: const Color(0xFF1A1A2E),
              child: Padding(
                padding: const EdgeInsets.all(24),
                child: Column(
                  children: [
                    AnimatedBuilder(
                      animation: _pulse,
                      builder: (_, __) => Transform.scale(
                        scale: _scanning ? _pulse.value : 1.0,
                        child: Container(
                          width: 100,
                          height: 100,
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            color: _scanning
                                ? AppTheme.secondary.withOpacity(0.2)
                                : _done
                                    ? AppTheme.secondary.withOpacity(0.15)
                                    : Colors.white10,
                            border: Border.all(
                              color: _scanning
                                  ? AppTheme.secondary
                                  : _done
                                      ? AppTheme.secondary
                                      : Colors.white24,
                              width: 2,
                            ),
                          ),
                          child: Icon(
                            _scanning
                                ? Icons.radar
                                : _done
                                    ? Icons.check_circle
                                    : Icons.biotech,
                            size: 48,
                            color: _scanning || _done ? AppTheme.secondary : Colors.white38,
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 16),
                    Text(
                      _scanning
                          ? 'Scanning...'
                          : _done
                              ? 'Scan Complete'
                              : 'SmartHealth Device',
                      style: TextStyle(
                        color: _scanning || _done ? AppTheme.secondary : Colors.white70,
                        fontSize: 16,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      _scanning
                          ? 'Reading test strip data...'
                          : _done
                              ? 'Results ready'
                              : 'Select a test preset below',
                      style: const TextStyle(color: Colors.white38, fontSize: 12),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 16),

            // Results display
            if (_done && _result != null) ...[
              Card(
                color: const Color(0xFFE8F5E9),
                child: Padding(
                  padding: const EdgeInsets.all(16),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Device Readings',
                          style: TextStyle(fontWeight: FontWeight.bold, color: AppTheme.secondary)),
                      const SizedBox(height: 12),
                      ..._result!.entries.map((e) => Padding(
                            padding: const EdgeInsets.symmetric(vertical: 3),
                            child: Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(_formatKey(e.key),
                                    style: const TextStyle(fontSize: 13, color: Colors.grey)),
                                Text(
                                  e.value is bool
                                      ? (e.value ? 'POSITIVE' : 'NEGATIVE')
                                      : '${e.value}',
                                  style: TextStyle(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 14,
                                    color: _isAbnormal(e.key, e.value) ? AppTheme.danger : AppTheme.secondary,
                                  ),
                                ),
                              ],
                            ),
                          )),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 12),
              ElevatedButton.icon(
                onPressed: _useResult,
                icon: const Icon(Icons.arrow_forward),
                label: const Text('Use These Results in Screening'),
                style: ElevatedButton.styleFrom(backgroundColor: AppTheme.secondary),
              ),
              const SizedBox(height: 8),
              OutlinedButton(
                onPressed: () => setState(() { _done = false; _result = null; }),
                child: const Text('Scan Again'),
              ),
              const SizedBox(height: 16),
            ],

            // Presets
            if (!_scanning && !_done) ...[
              const Text('Simulate Test Preset',
                  style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold)),
              const SizedBox(height: 8),
              const Text(
                'In production, the device auto-sends data via Bluetooth. '
                'Select a preset to simulate a diagnostic kit reading.',
                style: TextStyle(fontSize: 12, color: Colors.grey),
              ),
              const SizedBox(height: 12),
              ..._presets.map((p) => Card(
                    margin: const EdgeInsets.only(bottom: 8),
                    child: ListTile(
                      leading: Text(p['icon'], style: const TextStyle(fontSize: 28)),
                      title: Text(p['label'], style: const TextStyle(fontWeight: FontWeight.w600)),
                      subtitle: Text(
                        (p['data'] as Map).entries
                            .map((e) => '${_formatKey(e.key)}: ${e.value is bool ? (e.value ? "+" : "-") : e.value}')
                            .join(' · '),
                        style: const TextStyle(fontSize: 11),
                      ),
                      trailing: ElevatedButton(
                        onPressed: () => _simulateScan(p),
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppTheme.primary,
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                        ),
                        child: const Text('Scan', style: TextStyle(fontSize: 12)),
                      ),
                    ),
                  )),
            ],
          ],
        ),
      ),
    );
  }

  String _formatKey(String key) {
    const labels = {
      'blood_glucose': 'Blood Glucose',
      'systolic_bp': 'Systolic BP',
      'diastolic_bp': 'Diastolic BP',
      'rdt_malaria': 'Malaria RDT',
      'sputum_test': 'Sputum Test',
    };
    return labels[key] ?? key.replaceAll('_', ' ');
  }

  bool _isAbnormal(String key, dynamic value) {
    if (key == 'blood_glucose' && value is num) return value > 126;
    if (key == 'systolic_bp' && value is num) return value > 140;
    if (key == 'diastolic_bp' && value is num) return value > 90;
    if (key == 'rdt_malaria' && value is bool) return value;
    return false;
  }
}
