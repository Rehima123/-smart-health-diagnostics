# SmartHealth Diagnostics
**AI-Powered Community Health Screening System**
Built by **Rehima Ali** · Wollo University

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MOBILE APP (Flutter)                      │
│                                                             │
│  Login → Home → New Screening (3-step wizard)               │
│       ↓              ↓                                      │
│  Patient List    AI Diagnosis Engine (Dart)                 │
│       ↓              ↓                                      │
│  SQLite (offline-first local storage)                       │
│       ↓                                                     │
│  Auto-sync to Firestore when online                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ Firebase SDK
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                   FIREBASE BACKEND                          │
│                                                             │
│  Authentication (Email/Password)                            │
│  Firestore (patients, screenings, users)                    │
│  Storage (future: images, reports)                          │
│  Security Rules (role-based access)                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ Firebase SDK
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                 ADMIN DASHBOARD (React)                     │
│                                                             │
│  /dashboard   → Stats, charts, recent screenings           │
│  /patients    → Patient list + new screening form           │
│  /workers     → Register/manage health workers              │
│  /diagnosis   → Standalone AI diagnosis tool                │
│  /alerts      → High/medium risk case alerts                │
│  /map         → Geographic case distribution (Leaflet)      │
│  /reports     → Filterable table + CSV export               │
└─────────────────────────────────────────────────────────────┘
```

---

## Project Structure

```
smarthealth/
├── mobile/                    # Flutter mobile app
│   ├── lib/
│   │   ├── main.dart
│   │   ├── firebase_options.dart
│   │   ├── models/            # PatientModel, ScreeningModel
│   │   ├── providers/         # Auth, Patient, Screening, Language
│   │   ├── screens/           # All app screens
│   │   ├── services/          # DiagnosisService, LocalDb, Sync
│   │   ├── theme/             # AppTheme colors & styles
│   │   └── l10n/              # ARB translation files (en/am/om/ti)
│   ├── android/               # Android build config
│   └── pubspec.yaml
│
├── web/                       # React admin dashboard
│   ├── src/
│   │   ├── ai/                # diagnosisEngine.js
│   │   ├── components/        # Layout (sidebar)
│   │   ├── context/           # AuthContext
│   │   ├── pages/             # All dashboard pages
│   │   ├── App.js
│   │   └── firebase.js
│   ├── public/
│   ├── firebase.json          # Firebase Hosting config
│   └── package.json
│
├── firebase/
│   ├── firestore.rules        # Security rules
│   └── firestore_schema.md    # Database schema docs
│
├── SETUP_GUIDE.md             # Step-by-step setup instructions
└── README.md                  # This file
```

---

## Mobile App Screens

| Screen | Description |
|--------|-------------|
| Splash | Animated logo, auto-navigates |
| Login | Email/password + language selector |
| Home | Stats, quick actions, disease chips |
| New Screening | 3-step: patient info → symptoms → AI results |
| Patients List | All patients with sync status |
| Screening Detail | Full result view with confidence bars |
| Device Simulation | Simulate portable diagnostic kit input |
| Settings | Language, sync, connectivity, about |

## Admin Dashboard Pages

| Page | Description |
|------|-------------|
| Dashboard | KPI cards, pie/bar charts, recent screenings |
| Patients | Patient list + inline screening form |
| Workers | Register health workers via Firebase Auth |
| AI Diagnosis | Standalone symptom checker tool |
| Alerts | High/medium risk cases flagged |
| Map View | Leaflet map with regional case bubbles |
| Reports | Filterable table + CSV export |

---

## AI Diagnosis Engine

Same logic runs on both Flutter (Dart) and React (JS).

**Diseases screened:**
- 🦟 **Malaria** — fever, chills, headache + RDT test
- 🫁 **Tuberculosis** — persistent cough, night sweats + sputum test
- 🩸 **Diabetes** — blood glucose > 126 mg/dL + urination symptoms
- ❤️ **Hypertension** — BP > 140/90 mmHg + headache/dizziness

**Output per disease:**
- Confidence % (0–98)
- Severity: low / medium / high
- Clinical advice in plain language
- Matched symptoms list

---

## Supported Languages
- 🇬🇧 English
- 🇪🇹 አማርኛ (Amharic)
- 🇪🇹 Afaan Oromo
- 🇪🇹 ትግርኛ (Tigrinya)

---

## Quick Start

See **SETUP_GUIDE.md** for full instructions.

```bash
# Web dashboard
cd smarthealth/web && npm install && npm start

# Mobile app (after flutterfire configure)
cd smarthealth/mobile && flutter pub get && flutter run
```
