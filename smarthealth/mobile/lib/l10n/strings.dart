/// AppStrings — single source of truth for all UI text.
/// Add new keys here and in each language map below.
/// Usage: AppStrings.of(context).login
library;

import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/language_provider.dart';

class AppStrings {
  final String code;
  const AppStrings._(this.code);

  /// Get the strings for the current locale from context
  static AppStrings of(BuildContext context) {
    final code = context.watch<LanguageProvider>().locale.languageCode;
    return AppStrings._(code);
  }

  String _t(Map<String, String> translations) =>
      translations[code] ?? translations['en']!;

  // ── Auth ──────────────────────────────────────────────────────────────────
  String get appTitle => _t({'en': 'SmartHealth Diagnostics', 'am': 'ስማርትሄልዝ ዳያግኖስቲክስ', 'om': 'SmartHealth Diagnostics', 'ti': 'ስማርትሄልዝ ዳያግኖስቲክስ'});
  String get welcomeBack => _t({'en': 'Welcome Back', 'am': 'እንኳን ደህና መጡ', 'om': 'Baga Nagaan Dhufte', 'ti': 'ብደሓን መጻእካ'});
  String get signInSubtitle => _t({'en': 'Sign in to SmartHealth Diagnostics', 'am': 'ወደ ስማርትሄልዝ ይግቡ', 'om': 'SmartHealth seeni', 'ti': 'ናብ SmartHealth እቶ'});
  String get login => _t({'en': 'Sign In', 'am': 'ግባ', 'om': 'Seeni', 'ti': 'እቶ'});
  String get email => _t({'en': 'Email address', 'am': 'ኢሜይል', 'om': 'Imeelii', 'ti': 'ኢሜይል'});
  String get password => _t({'en': 'Password', 'am': 'የይለፍ ቃል', 'om': 'Jecha darbii', 'ti': 'ሕቡእ ቃል'});
  String get forgotPassword => _t({'en': 'Forgot password?', 'am': 'የይለፍ ቃልዎን ረሱ?', 'om': 'Jecha darbii irraanfatte?', 'ti': 'ሕቡእ ቃልካ ረሲዕካ?'});
  String get noAccount => _t({'en': "Don't have an account?", 'am': 'መለያ የለዎትም?', 'om': 'Herrega hin qabdu?', 'ti': 'ኣካውንት የብልካን?'});
  String get register => _t({'en': 'Register →', 'am': 'ይመዝገቡ →', 'om': 'Galmaa\'i →', 'ti': 'ተመዝገብ →'});
  String get createAccount => _t({'en': 'Create Account', 'am': 'መለያ ፍጠር', 'om': 'Herrega Uumi', 'ti': 'ኣካውንት ፍጠር'});
  String get alreadyHaveAccount => _t({'en': 'Already have an account?', 'am': 'መለያ አለዎት?', 'om': 'Herrega qabdaa?', 'ti': 'ኣካውንት ኣለካ?'});
  String get signIn => _t({'en': 'Sign in →', 'am': 'ግባ →', 'om': 'Seeni →', 'ti': 'እቶ →'});

  // ── Home ──────────────────────────────────────────────────────────────────
  String get goodMorning => _t({'en': 'Good morning 👋', 'am': 'እንደምን አደሩ 👋', 'om': 'Akkam bulte 👋', 'ti': 'ደሓን ሓዲርካ 👋'});
  String get newScreening => _t({'en': 'New Screening', 'am': 'አዲስ ምርመራ', 'om': 'Qorannoo Haaraa', 'ti': 'ሓድሽ መርመራ'});
  String get patients => _t({'en': 'Patients', 'am': 'ታካሚዎች', 'om': 'Dhukkubsattoota', 'ti': 'ሕሙማት'});
  String get today => _t({'en': 'Today', 'am': 'ዛሬ', 'om': 'Har\'a', 'ti': 'ሎሚ'});
  String get diseases => _t({'en': 'Diseases', 'am': 'በሽታዎች', 'om': 'Dhukkuboota', 'ti': 'ሕማማት'});
  String get diseasesScreened => _t({'en': 'Diseases Screened', 'am': 'የሚፈተሹ በሽታዎች', 'om': 'Dhukkuboota Qorataman', 'ti': 'ዝምርመሩ ሕማማት'});
  String get quickActions => _t({'en': 'Quick Actions', 'am': 'ፈጣን ድርጊቶች', 'om': 'Tarkaanfii Ariifataa', 'ti': 'ቅልጡፍ ተግባራት'});
  String get recentPatients => _t({'en': 'Recent Patients', 'am': 'የቅርብ ጊዜ ታካሚዎች', 'om': 'Dhukkubsattoo Dhiyoo', 'ti': 'ቀረብቲ ሕሙማት'});
  String get seeAll => _t({'en': 'See all →', 'am': 'ሁሉንም ይመልከቱ →', 'om': 'Hunda ilaali →', 'ti': 'ኩሉ ርአ →'});
  String get aiDiagnosis => _t({'en': 'AI Diagnosis', 'am': 'AI ምርመራ', 'om': 'AI Qorannoo', 'ti': 'AI መርመራ'});
  String get syncData => _t({'en': 'Sync Data', 'am': 'ውሂብ አስተባብር', 'om': 'Daataa Walsimsiisi', 'ti': 'ዳታ ኣሰናዱ'});
  String get patientRecords => _t({'en': 'Patient Records', 'am': 'የታካሚ መዝገቦች', 'om': 'Galmee Dhukkubsataa', 'ti': 'መዝገብ ሕሙም'});
  String get runAnalysis => _t({'en': 'Run analysis', 'am': 'ትንተና አሂድ', 'om': 'Xiinxala oofii', 'ti': 'ትንተና ኣካይድ'});
  String get uploadToCloud => _t({'en': 'Upload to cloud', 'am': 'ወደ ደመና ስቀል', 'om': 'Gara dhaabbata olkaa\'i', 'ti': 'ናብ ክላውድ ስቀል'});
  String get viewAllPatients => _t({'en': 'View all patients', 'am': 'ሁሉንም ታካሚዎች ይመልከቱ', 'om': 'Dhukkubsattoo hunda ilaali', 'ti': 'ኩሎም ሕሙማት ርአ'});

  // ── Screening ─────────────────────────────────────────────────────────────
  String get patientInfo => _t({'en': 'Patient Information', 'am': 'የታካሚ መረጃ', 'om': 'Odeeffannoo Dhukkubsataa', 'ti': 'ሓበሬታ ሕሙም'});
  String get fullName => _t({'en': 'Full Name', 'am': 'ሙሉ ስም', 'om': 'Maqaa Guutuu', 'ti': 'ምሉእ ስም'});
  String get age => _t({'en': 'Age', 'am': 'ዕድሜ', 'om': 'Umrii', 'ti': 'ዕድሜ'});
  String get gender => _t({'en': 'Gender', 'am': 'ጾታ', 'om': 'Saala', 'ti': 'ጾታ'});
  String get region => _t({'en': 'Region / Village', 'am': 'ክልል / መንደር', 'om': 'Naannoo / Ganda', 'ti': 'ክልል / ዓዲ'});
  String get male => _t({'en': 'Male', 'am': 'ወንድ', 'om': 'Dhiira', 'ti': 'ተባዕታይ'});
  String get female => _t({'en': 'Female', 'am': 'ሴት', 'om': 'Dhalaa', 'ti': 'ኣንስታይ'});
  String get selectSymptoms => _t({'en': 'Select Symptoms', 'am': 'ምልክቶችን ይምረጡ', 'om': 'Mallattoolee Filadhu', 'ti': 'ምልክታት ምረጽ'});
  String get symptomsSelected => _t({'en': 'selected', 'am': 'ተመርጠዋል', 'om': 'filataman', 'ti': 'ተሪፎም'});
  String get testResults => _t({'en': 'Test Results (optional)', 'am': 'የምርመራ ውጤቶች (አማራጭ)', 'om': 'Bu\'aa Qorannoo (dirqama miti)', 'ti': 'ውጽኢት መርመራ (ወሃቢ)'});
  String get importFromDevice => _t({'en': 'Import from Diagnostic Device', 'am': 'ከምርመራ መሳሪያ አስገባ', 'om': 'Meeshaa Qorannoo irraa galchi', 'ti': 'ካብ መሳርሒ ምርመራ ኣእቱ'});
  String get runDiagnosis => _t({'en': '🔬 Run AI Diagnosis', 'am': '🔬 AI ምርመራ አሂድ', 'om': '🔬 AI Qorannoo Oofii', 'ti': '🔬 AI መርመራ ኣካይድ'});
  String get saveScreening => _t({'en': '💾 Save Screening', 'am': '💾 ምርመራ አስቀምጥ', 'om': '💾 Qorannoo Kuusi', 'ti': '💾 መርመራ ዓቅብ'});
  String get diagnosisResults => _t({'en': 'AI Diagnosis Results', 'am': 'AI ምርመራ ውጤቶች', 'om': 'Bu\'aa AI Qorannoo', 'ti': 'ውጽኢት AI መርመራ'});
  String get noIndicators => _t({'en': 'No significant disease indicators found.', 'am': 'ጉልህ የሆነ የበሽታ ምልክት አልተገኘም።', 'om': 'Mallattoo dhukkuba guddaa hin argamne.', 'ti': 'ዝኾነ ምልክት ሕማም ኣይተረኽበን።'});
  String get continueMonitoring => _t({'en': 'Continue monitoring the patient.', 'am': 'ታካሚውን መከታተልዎን ይቀጥሉ።', 'om': 'Dhukkubsataa hordofuu itti fufi.', 'ti': 'ሕሙሙ ምክትታል ቀጽሎ።'});
  String get nextSymptoms => _t({'en': 'Next: Symptoms →', 'am': 'ቀጣይ: ምልክቶች →', 'om': 'Itti aanaa: Mallattoolee →', 'ti': 'ቀጺሉ: ምልክታት →'});
  String get back => _t({'en': '← Back', 'am': '← ተመለስ', 'om': '← Deebi\'i', 'ti': '← ተመለስ'});

  // ── Settings ──────────────────────────────────────────────────────────────
  String get settings => _t({'en': 'Settings', 'am': 'ቅንብሮች', 'om': 'Qindaa\'ina', 'ti': 'ምቕናዕ'});
  String get language => _t({'en': 'Language', 'am': 'ቋንቋ', 'om': 'Afaan', 'ti': 'ቋንቋ'});
  String get connectivity => _t({'en': 'Connectivity', 'am': 'ግንኙነት', 'om': 'Walquunnamtii', 'ti': 'ምትእስሳር'});
  String get online => _t({'en': 'Online', 'am': 'ኦንላይን', 'om': 'Onlaayinii', 'ti': 'ኦንላይን'});
  String get offline => _t({'en': 'Offline', 'am': 'ኦፍላይን', 'om': 'Oflaayinii', 'ti': 'ኦፍላይን'});
  String get syncPending => _t({'en': 'Sync Pending Data', 'am': 'ያልተሰሙ ውሂቦችን አስተባብር', 'om': 'Daataa Eegaa Jiru Walsimsiisi', 'ti': 'ዘይተሰደደ ዳታ ኣሰናዱ'});
  String get about => _t({'en': 'About', 'am': 'ስለ', 'om': 'Waa\'ee', 'ti': 'ብዛዕባ'});
  String get logout => _t({'en': 'Logout', 'am': 'ውጣ', 'om': 'Ba\'i', 'ti': 'ውጻእ'});
  String get logoutConfirm => _t({'en': 'Are you sure you want to logout?', 'am': 'እርግጠኛ ነዎት መውጣት ይፈልጋሉ?', 'om': 'Ba\'uu barbaadda mirkaneeffadhu?', 'ti': 'ክትወጽእ ትደሊ ዲኻ?'});
  String get cancel => _t({'en': 'Cancel', 'am': 'ሰርዝ', 'om': 'Haqi', 'ti': 'ሰርዝ'});

  // ── Patients list ─────────────────────────────────────────────────────────
  String get noPatientsYet => _t({'en': 'No patients recorded yet.', 'am': 'እስካሁን ምንም ታካሚ አልተመዘገበም።', 'om': 'Dhukkubsataan hin galmoofne.', 'ti': 'ክሳብ ሕጂ ዝተመዝገበ ሕሙም የለን።'});
  String get years => _t({'en': 'yrs', 'am': 'ዓ', 'om': 'gg', 'ti': 'ዓ'});
  String get synced => _t({'en': 'Synced', 'am': 'ተሰናድቷል', 'om': 'Walsimsiifame', 'ti': 'ተሰናዲዩ'});
  String get pendingSync => _t({'en': 'Pending sync', 'am': 'ሲሰናዳ ይጠብቃል', 'om': 'Walsimsiifamuu eegaa', 'ti': 'ምስናዱ ይጽበ'});
}
