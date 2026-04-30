import 'package:flutter/material.dart';
import '../theme/app_theme.dart';
import 'login_screen.dart';
import 'home_screen.dart';
import '../providers/auth_provider.dart';
import 'package:provider/provider.dart';

class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key});
  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  int _step = 0;
  bool _loading = false;
  bool _obscure = true;

  final _firstCtrl = TextEditingController();
  final _lastCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  String _role = 'Health Worker';
  String _region = 'Amhara';
  String _language = 'en';
  bool _agreeTerms = false;

  final _roles = ['Health Worker', 'Nurse', 'Doctor', 'Health Bureau Officer', 'NGO Staff'];
  final _regions = ['Amhara', 'Oromia', 'Tigray', 'SNNPR', 'Afar', 'Somali', 'Addis Ababa'];
  final _languages = {'en': '🇬🇧 English', 'am': '🇪🇹 Amharic', 'om': '🇪🇹 Afaan Oromo', 'ti': '🇪🇹 Tigrinya'};

  final _stepTitles = ['Account Setup', 'Your Profile', 'Work Details'];
  final _stepIcons = [Icons.lock_outline, Icons.person_outline, Icons.business_outlined];

  Future<void> _submit() async {
    if (!_agreeTerms) { _showSnack('Please agree to the terms'); return; }
    setState(() => _loading = true);
    await Future.delayed(const Duration(seconds: 1));
    await context.read<AppAuthProvider>().login('admin@smarthealth.et', 'demo1234');
    if (mounted) Navigator.pushAndRemoveUntil(context, MaterialPageRoute(builder: (_) => const HomeScreen()), (_) => false);
  }

  void _showSnack(String msg) => ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg), backgroundColor: AppTheme.danger));

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight,
            colors: [Color(0xFF0f4c81), Color(0xFF1a7a4a)]),
        ),
        child: SafeArea(
          child: Column(children: [
            // Header
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
              child: Row(children: [
                IconButton(icon: const Icon(Icons.arrow_back, color: Colors.white), onPressed: () => _step > 0 ? setState(() => _step--) : Navigator.pop(context)),
                const Expanded(child: Text('Create Account', style: TextStyle(fontSize: 18, fontWeight: FontWeight.w700, color: Colors.white), textAlign: TextAlign.center)),
                const SizedBox(width: 48),
              ]),
            ),

            // Step indicators
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 20),
              child: Row(children: List.generate(3, (i) => Expanded(
                child: Row(children: [
                  Expanded(child: AnimatedContainer(
                    duration: const Duration(milliseconds: 300),
                    height: 4, decoration: BoxDecoration(
                      color: i <= _step ? Colors.white : Colors.white.withOpacity(0.3),
                      borderRadius: BorderRadius.circular(2),
                    ),
                  )),
                  if (i < 2) const SizedBox(width: 4),
                ]),
              ))),
            ),

            // Card
            Expanded(
              child: Container(
                margin: const EdgeInsets.symmetric(horizontal: 20),
                decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(24), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.15), blurRadius: 30, offset: const Offset(0, 10))]),
                child: Column(children: [
                  // Step header
                  Container(
                    padding: const EdgeInsets.all(20),
                    decoration: BoxDecoration(
                      color: AppTheme.primary.withOpacity(0.05),
                      borderRadius: const BorderRadius.vertical(top: Radius.circular(24)),
                      border: const Border(bottom: BorderSide(color: Color(0xFFF1F5F9))),
                    ),
                    child: Row(children: [
                      Container(width: 40, height: 40, decoration: BoxDecoration(color: AppTheme.primary, borderRadius: BorderRadius.circular(12)),
                        child: Icon(_stepIcons[_step], color: Colors.white, size: 20)),
                      const SizedBox(width: 12),
                      Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                        Text(_stepTitles[_step], style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF1E293B))),
                        Text('Step ${_step + 1} of 3', style: const TextStyle(fontSize: 12, color: Color(0xFF64748B))),
                      ]),
                    ]),
                  ),

                  // Step content
                  Expanded(child: SingleChildScrollView(
                    padding: const EdgeInsets.all(20),
                    child: [_buildStep0(), _buildStep1(), _buildStep2()][_step],
                  )),

                  // Bottom button
                  Padding(
                    padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
                    child: SizedBox(height: 50, width: double.infinity,
                      child: ElevatedButton(
                        onPressed: _loading ? null : () {
                          if (_step < 2) setState(() => _step++);
                          else _submit();
                        },
                        style: ElevatedButton.styleFrom(
                          backgroundColor: AppTheme.primary,
                          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                          elevation: 0,
                        ),
                        child: _loading
                          ? const SizedBox(width: 22, height: 22, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 2.5))
                          : Text(_step < 2 ? 'Continue →' : '🚀 Create Account',
                              style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Colors.white)),
                      ),
                    ),
                  ),
                ]),
              ),
            ),

            // Login link
            Padding(
              padding: const EdgeInsets.all(20),
              child: Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                const Text('Already have an account? ', style: TextStyle(color: Colors.white70, fontSize: 13)),
                GestureDetector(
                  onTap: () => Navigator.pushReplacement(context, MaterialPageRoute(builder: (_) => const LoginScreen())),
                  child: const Text('Sign in →', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                ),
              ]),
            ),
          ]),
        ),
      ),
    );
  }

  Widget _buildStep0() => Column(children: [
    _field('Email address', _emailCtrl, icon: Icons.email_outlined, type: TextInputType.emailAddress),
    const SizedBox(height: 14),
    _field('Password', _passCtrl, icon: Icons.lock_outline, obscure: _obscure,
      suffix: IconButton(icon: Icon(_obscure ? Icons.visibility_off : Icons.visibility, size: 20, color: Colors.grey),
        onPressed: () => setState(() => _obscure = !_obscure))),
    const SizedBox(height: 14),
    if (_passCtrl.text.isNotEmpty) ...[
      Row(children: [
        Expanded(child: LinearProgressIndicator(
          value: _passCtrl.text.length >= 10 ? 1.0 : _passCtrl.text.length / 10,
          backgroundColor: Colors.grey.shade200,
          valueColor: AlwaysStoppedAnimation(_passCtrl.text.length >= 8 ? AppTheme.secondary : AppTheme.warning),
          minHeight: 4, borderRadius: BorderRadius.circular(2),
        )),
        const SizedBox(width: 8),
        Text(_passCtrl.text.length >= 8 ? 'Strong' : 'Weak', style: TextStyle(fontSize: 11, color: _passCtrl.text.length >= 8 ? AppTheme.secondary : AppTheme.warning)),
      ]),
      const SizedBox(height: 14),
    ],
    _field('Confirm password', TextEditingController(), icon: Icons.lock_outline, obscure: true),
  ]);

  Widget _buildStep1() => Column(children: [
    Row(children: [
      Expanded(child: _field('First name', _firstCtrl, icon: Icons.person_outline)),
      const SizedBox(width: 12),
      Expanded(child: _field('Last name', _lastCtrl, icon: Icons.person_outline)),
    ]),
    const SizedBox(height: 14),
    _field('Phone number', _phoneCtrl, icon: Icons.phone_outlined, type: TextInputType.phone),
    const SizedBox(height: 14),
    _dropdown('Your role', _role, _roles, (v) => setState(() => _role = v!)),
    const SizedBox(height: 14),
    _dropdown('Preferred language', _language, _languages.keys.toList(),
      (v) => setState(() => _language = v!),
      displayMap: _languages),
  ]);

  Widget _buildStep2() => Column(children: [
    _dropdown('Region', _region, _regions, (v) => setState(() => _region = v!)),
    const SizedBox(height: 20),
    CheckboxListTile(
      value: _agreeTerms, onChanged: (v) => setState(() => _agreeTerms = v!),
      activeColor: AppTheme.primary, contentPadding: EdgeInsets.zero,
      title: const Text.rich(TextSpan(children: [
        TextSpan(text: 'I agree to the ', style: TextStyle(fontSize: 13, color: Color(0xFF374151))),
        TextSpan(text: 'Terms of Service', style: TextStyle(fontSize: 13, color: AppTheme.primary, fontWeight: FontWeight.w600)),
        TextSpan(text: ' and ', style: TextStyle(fontSize: 13, color: Color(0xFF374151))),
        TextSpan(text: 'Privacy Policy', style: TextStyle(fontSize: 13, color: AppTheme.primary, fontWeight: FontWeight.w600)),
      ])),
    ),
  ]);

  Widget _field(String label, TextEditingController ctrl, {IconData? icon, bool obscure = false, Widget? suffix, TextInputType? type}) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF374151))),
      const SizedBox(height: 6),
      TextField(
        controller: ctrl, obscureText: obscure, keyboardType: type,
        onChanged: (_) => setState(() {}),
        decoration: InputDecoration(
          prefixIcon: icon != null ? Icon(icon, size: 20, color: Colors.grey) : null,
          suffixIcon: suffix, filled: true, fillColor: const Color(0xFFF8FAFC),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE2E8F0))),
          enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE2E8F0))),
          focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: AppTheme.primary, width: 2)),
          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        ),
      ),
    ]);
  }

  Widget _dropdown(String label, String value, List<String> items, ValueChanged<String?> onChanged, {Map<String, String>? displayMap}) {
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: Color(0xFF374151))),
      const SizedBox(height: 6),
      DropdownButtonFormField<String>(
        value: value, onChanged: onChanged,
        decoration: InputDecoration(
          filled: true, fillColor: const Color(0xFFF8FAFC),
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE2E8F0))),
          enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(12), borderSide: const BorderSide(color: Color(0xFFE2E8F0))),
          contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        ),
        items: items.map((i) => DropdownMenuItem(value: i, child: Text(displayMap?[i] ?? i, style: const TextStyle(fontSize: 14)))).toList(),
      ),
    ]);
  }
}
