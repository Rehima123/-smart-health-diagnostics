import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/auth_provider.dart';
import '../providers/patient_provider.dart';
import '../theme/app_theme.dart';
import '../l10n/strings.dart';
import 'new_screening_screen.dart';
import 'patients_list_screen.dart';
import 'settings_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _tab = 0;

  @override
  void initState() {
    super.initState();
    context.read<PatientProvider>().loadPatients();
  }

  @override
  Widget build(BuildContext context) {
    final patients = context.watch<PatientProvider>().patients;

    return Scaffold(
      backgroundColor: const Color(0xFFF0F4F8),
      body: IndexedStack(
        index: _tab,
        children: [_HomeTab(patients: patients), const PatientsListScreen()],
      ),
      floatingActionButton: _tab == 0
        ? FloatingActionButton.extended(
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const NewScreeningScreen()))
              .then((_) => context.read<PatientProvider>().loadPatients()),
            backgroundColor: AppTheme.secondary,
            elevation: 4,
            icon: const Icon(Icons.add_rounded, color: Colors.white),
            label: const Text('New Screening', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700)),
          )
        : null,
      floatingActionButtonLocation: FloatingActionButtonLocation.centerDocked,
      bottomNavigationBar: BottomAppBar(
        shape: const CircularNotchedRectangle(),
        notchMargin: 8,
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: [
            _NavItem(icon: Icons.home_rounded, label: 'Home', active: _tab == 0, onTap: () => setState(() => _tab = 0)),
            const SizedBox(width: 60),
            _NavItem(icon: Icons.people_rounded, label: 'Patients', active: _tab == 1, onTap: () => setState(() => _tab = 1)),
          ],
        ),
      ),
    );
  }
}

class _HomeTab extends StatelessWidget {
  final List patients;
  const _HomeTab({required this.patients});

  @override
  Widget build(BuildContext context) {
    final auth = context.watch<AppAuthProvider>();
    final s = AppStrings.of(context);
    return CustomScrollView(
      slivers: [
        // App bar
        SliverAppBar(
          expandedHeight: 180,
          floating: false, pinned: true,
          backgroundColor: AppTheme.primary,
          actions: [
            IconButton(icon: const Icon(Icons.notifications_outlined, color: Colors.white), onPressed: () {}),
            IconButton(icon: const Icon(Icons.settings_outlined, color: Colors.white),
              onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const SettingsScreen()))),
          ],
          flexibleSpace: FlexibleSpaceBar(
            background: Container(
              decoration: const BoxDecoration(
                gradient: LinearGradient(begin: Alignment.topLeft, end: Alignment.bottomRight,
                  colors: [Color(0xFF0f4c81), Color(0xFF1a7a4a)]),
              ),
              child: SafeArea(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 60, 20, 20),
                  child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                    Text(s.goodMorning, style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 14)),
                    const SizedBox(height: 4),
                    Text(auth.user?.email?.split('@').first ?? 'Health Worker',
                      style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800)),
                  ]),
                ),
              ),
            ),
          ),
        ),

        SliverToBoxAdapter(child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [

            // Stats row
            Row(children: [
              _StatCard(value: patients.length.toString(), label: s.patients, icon: Icons.people_rounded, color: AppTheme.primary),
              const SizedBox(width: 12),
              _StatCard(value: '0', label: s.today, icon: Icons.today_rounded, color: AppTheme.secondary),
              const SizedBox(width: 12),
              _StatCard(value: '4', label: s.diseases, icon: Icons.biotech_rounded, color: AppTheme.warning),
            ]),
            const SizedBox(height: 24),

            // Disease chips
            Text(s.diseasesScreened, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF1E293B))),
            const SizedBox(height: 12),
            Row(children: [
              _DiseaseChip('🦟 Malaria', const Color(0xFFEF4444)),
              const SizedBox(width: 8),
              _DiseaseChip('🫁 TB', const Color(0xFF8B5CF6)),
              const SizedBox(width: 8),
              _DiseaseChip('🩸 Diabetes', const Color(0xFFF97316)),
              const SizedBox(width: 8),
              _DiseaseChip('❤️ BP', const Color(0xFF0F4C81)),
            ]),
            const SizedBox(height: 24),

            // Quick actions
            Text(s.quickActions, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF1E293B))),
            const SizedBox(height: 12),
            GridView.count(
              crossAxisCount: 2, shrinkWrap: true, physics: const NeverScrollableScrollPhysics(),
              crossAxisSpacing: 12, mainAxisSpacing: 12, childAspectRatio: 1.6,
              children: [
                _ActionCard(icon: Icons.add_circle_rounded, title: s.newScreening, subtitle: s.patientInfo, color: AppTheme.secondary,
                  onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const NewScreeningScreen()))),
                _ActionCard(icon: Icons.history_rounded, title: s.patientRecords, subtitle: s.viewAllPatients, color: AppTheme.primary,
                  onTap: () {}),
                _ActionCard(icon: Icons.biotech_rounded, title: s.aiDiagnosis, subtitle: s.runAnalysis, color: const Color(0xFF8B5CF6),
                  onTap: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const NewScreeningScreen()))),
                _ActionCard(icon: Icons.sync_rounded, title: s.syncData, subtitle: s.uploadToCloud, color: AppTheme.warning,
                  onTap: () {}),
              ],
            ),
            const SizedBox(height: 24),

            // Recent patients
            if (patients.isNotEmpty) ...[
              Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
                Text(s.recentPatients, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: Color(0xFF1E293B))),
                TextButton(onPressed: () {}, child: Text(s.seeAll, style: const TextStyle(color: AppTheme.primary, fontSize: 13))),
              ]),
              const SizedBox(height: 8),
              ...patients.take(3).map((p) => _PatientRow(patient: p)),
            ],

            const SizedBox(height: 100),
          ]),
        )),
      ],
    );
  }
}

class _StatCard extends StatelessWidget {
  final String value, label;
  final IconData icon;
  final Color color;
  const _StatCard({required this.value, required this.label, required this.icon, required this.color});

  @override
  Widget build(BuildContext context) => Expanded(
    child: Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 8)]),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Icon(icon, color: color, size: 22),
        const SizedBox(height: 8),
        Text(value, style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: color)),
        Text(label, style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
      ]),
    ),
  );
}

class _DiseaseChip extends StatelessWidget {
  final String label;
  final Color color;
  const _DiseaseChip(this.label, this.color);

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
    decoration: BoxDecoration(color: color.withOpacity(0.12), borderRadius: BorderRadius.circular(20), border: Border.all(color: color.withOpacity(0.3))),
    child: Text(label, style: TextStyle(fontSize: 11, color: color, fontWeight: FontWeight.w600)),
  );
}

class _ActionCard extends StatelessWidget {
  final IconData icon;
  final String title, subtitle;
  final Color color;
  final VoidCallback onTap;
  const _ActionCard({required this.icon, required this.title, required this.subtitle, required this.color, required this.onTap});

  @override
  Widget build(BuildContext context) => GestureDetector(
    onTap: onTap,
    child: Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.05), blurRadius: 8)]),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisAlignment: MainAxisAlignment.center, children: [
        Container(width: 36, height: 36, decoration: BoxDecoration(color: color.withOpacity(0.12), borderRadius: BorderRadius.circular(10)),
          child: Icon(icon, color: color, size: 20)),
        const SizedBox(height: 8),
        Text(title, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: Color(0xFF1E293B))),
        Text(subtitle, style: const TextStyle(fontSize: 11, color: Color(0xFF64748B))),
      ]),
    ),
  );
}

class _PatientRow extends StatelessWidget {
  final dynamic patient;
  const _PatientRow({required this.patient});

  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(bottom: 8),
    padding: const EdgeInsets.all(14),
    decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), boxShadow: [BoxShadow(color: Colors.black.withOpacity(0.04), blurRadius: 6)]),
    child: Row(children: [
      CircleAvatar(radius: 20, backgroundColor: AppTheme.primary.withOpacity(0.1),
        child: Text(patient.name.isNotEmpty ? patient.name[0].toUpperCase() : '?',
          style: const TextStyle(color: AppTheme.primary, fontWeight: FontWeight.w700))),
      const SizedBox(width: 12),
      Expanded(child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(patient.name, style: const TextStyle(fontWeight: FontWeight.w600, fontSize: 14)),
        Text('${patient.age} yrs · ${patient.gender} · ${patient.region}', style: const TextStyle(fontSize: 12, color: Color(0xFF64748B))),
      ])),
      Icon(patient.synced ? Icons.cloud_done_rounded : Icons.cloud_off_rounded,
        color: patient.synced ? AppTheme.secondary : Colors.orange, size: 18),
    ]),
  );
}

class _NavItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool active;
  final VoidCallback onTap;
  const _NavItem({required this.icon, required this.label, required this.active, required this.onTap});

  @override
  Widget build(BuildContext context) => GestureDetector(
    onTap: onTap,
    child: Column(mainAxisSize: MainAxisSize.min, children: [
      Icon(icon, color: active ? AppTheme.primary : Colors.grey, size: 24),
      Text(label, style: TextStyle(fontSize: 11, color: active ? AppTheme.primary : Colors.grey, fontWeight: active ? FontWeight.w600 : FontWeight.normal)),
    ]),
  );
}
