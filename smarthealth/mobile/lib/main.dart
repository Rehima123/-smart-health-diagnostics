import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
// import 'package:firebase_core/firebase_core.dart';
// import 'firebase_options.dart';
import 'providers/auth_provider.dart';
import 'providers/patient_provider.dart';
import 'providers/language_provider.dart';
import 'providers/screening_provider.dart';
import 'screens/splash_screen.dart';
import 'theme/app_theme.dart';
import 'services/sync_service.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // Uncomment below when Firebase is configured:
  // await Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform);
  // SyncService.startAutoSync();
  runApp(const SmartHealthApp());
}

class SmartHealthApp extends StatelessWidget {
  const SmartHealthApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppAuthProvider()),
        ChangeNotifierProvider(create: (_) => PatientProvider()),
        ChangeNotifierProvider(create: (_) => LanguageProvider()),
        ChangeNotifierProvider(create: (_) => ScreeningProvider()),
      ],
      child: Consumer<LanguageProvider>(
        builder: (context, langProvider, _) {
          return MaterialApp(
            title: 'SmartHealth Diagnostics',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.light,
            locale: langProvider.locale,
            supportedLocales: const [
              Locale('en'),
              Locale('am'), // Amharic
              Locale('om'), // Afaan Oromo
              Locale('ti'), // Tigrinya
            ],
            home: const SplashScreen(),
          );
        },
      ),
    );
  }
}
