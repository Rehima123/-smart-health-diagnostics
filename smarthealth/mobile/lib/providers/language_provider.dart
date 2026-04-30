import 'package:flutter/material.dart';

class LanguageProvider extends ChangeNotifier {
  Locale _locale = const Locale('en');
  Locale get locale => _locale;

  final Map<String, String> _languageNames = {
    'en': 'English',
    'am': 'አማርኛ (Amharic)',
    'om': 'Afaan Oromo',
    'ti': 'ትግርኛ (Tigrinya)',
  };

  Map<String, String> get languageNames => _languageNames;

  void setLanguage(String code) {
    _locale = Locale(code);
    notifyListeners();
  }
}
