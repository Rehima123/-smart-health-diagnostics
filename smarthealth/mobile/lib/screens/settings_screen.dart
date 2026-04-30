import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../providers/language_provider.dart';
import '../services/sync_service.dart';
import '../theme/app_theme.dart';
import '../l10n/strings.dart';
import 'login_screen.dart';

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  bool _syncing = false;
  bool? _isOnline;

  @override
  void initState() {
    super.initState();
    _checkConnectivity();
  }

  Future<void> _checkConnectivity() async {
    final online = await SyncService.isOnline();
    if (mounted) setState(() => _isOnline = online);
  }

  Future<void> _manualSync() async {
    setState(() => _syncing = true);
    await SyncService.syncPendingData();
    await _checkConnectivity();
    setState(() => _syncing = false);
    if (mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Sync complete'), backgroundColor: AppTheme.secondary),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AppAuthProvider>();
    final lang = context.watch<LanguageProvider>();
    final s = AppStrings.of(context);

    return Scaffold(
      appBar: AppBar(title: Text(s.settings)),
      body: ListView(
        children: [
          // Profile section
          Container(
            color: AppTheme.primary,
            padding: const EdgeInsets.all(24),
            child: Row(
              children: [
                CircleAvatar(
                  radius: 32,
                  backgroundColor: Colors.white24,
                  child: const Icon(Icons.person, size: 36, color: Colors.white),
                ),
                const SizedBox(width: 16),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Health Worker',
                          style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                      const SizedBox(height: 4),
                      Text(auth.user?.email ?? '',
                          style: const TextStyle(color: Colors.white70, fontSize: 13)),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 8),

          // Connectivity
          _sectionHeader(s.connectivity),
          ListTile(
            leading: Icon(
              _isOnline == true ? Icons.wifi : Icons.wifi_off,
              color: _isOnline == true ? AppTheme.secondary : Colors.orange,
            ),
            title: Text(_isOnline == true ? s.online : _isOnline == false ? s.offline : '...'),
            subtitle: Text(_isOnline == true
                ? 'Data will sync automatically'
                : 'Data saved locally, will sync when connected'),
            trailing: IconButton(icon: const Icon(Icons.refresh), onPressed: _checkConnectivity),
          ),
          ListTile(
            leading: const Icon(Icons.sync, color: AppTheme.primary),
            title: Text(s.syncPending),
            subtitle: const Text('Upload offline records to cloud'),
            trailing: _syncing
                ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2))
                : const Icon(Icons.arrow_forward_ios, size: 14),
            onTap: _syncing ? null : _manualSync,
          ),

          const Divider(),

          // Language
          _sectionHeader(s.language),
          ...lang.languageNames.entries.map((e) => RadioListTile<String>(
                title: Text(e.value),
                value: e.key,
                groupValue: lang.locale.languageCode,
                activeColor: AppTheme.primary,
                onChanged: (code) => lang.setLanguage(code!),
              )),

          const Divider(),

          // About
          _sectionHeader(s.about),
          ListTile(
            leading: const Icon(Icons.info_outline, color: AppTheme.primary),
            title: const Text('SmartHealth Diagnostics'),
            subtitle: const Text('Version 1.0.0 · Built by Rehima Ali'),
          ),
          ListTile(
            leading: const Icon(Icons.health_and_safety_outlined, color: AppTheme.secondary),
            title: const Text('Diseases Screened'),
            subtitle: const Text('Malaria · Tuberculosis · Diabetes · Hypertension'),
          ),
          ListTile(
            leading: const Icon(Icons.school_outlined, color: AppTheme.primary),
            title: const Text('Institution'),
            subtitle: const Text('Wollo University · SmartHealth Diagnostics'),
          ),

          const Divider(),

          // Logout
          ListTile(
            leading: const Icon(Icons.logout, color: Colors.red),
            title: Text(s.logout, style: const TextStyle(color: Colors.red)),
            onTap: () async {
              final confirm = await showDialog<bool>(
                context: context,
                builder: (ctx) => AlertDialog(
                  title: Text(s.logout),
                  content: Text(s.logoutConfirm),
                  actions: [
                    TextButton(onPressed: () => Navigator.pop(ctx, false), child: Text(s.cancel)),
                    TextButton(
                      onPressed: () => Navigator.pop(ctx, true),
                      child: Text(s.logout, style: const TextStyle(color: Colors.red)),
                    ),
                  ],
                ),
              );
              if (confirm == true && mounted) {
                await auth.logout();
                Navigator.pushAndRemoveUntil(
                  context,
                  MaterialPageRoute(builder: (_) => const LoginScreen()),
                  (_) => false,
                );
              }
            },
          ),
          const SizedBox(height: 32),
        ],
      ),
    );
  }

  Widget _sectionHeader(String title) => Padding(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 4),
        child: Text(title,
            style: const TextStyle(fontSize: 12, fontWeight: FontWeight.bold, color: Colors.grey, letterSpacing: 0.8)),
      );
}
