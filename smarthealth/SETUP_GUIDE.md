# SmartHealth Diagnostics – Setup Guide
**Built by Rehima Ali**

---

## Step 1: Create Firebase Project

1. Go to https://console.firebase.google.com
2. Click "Add project" → name it `smarthealth-diagnostics`
3. Enable **Google Analytics** (optional)
4. In the project, enable:
   - **Authentication** → Email/Password
   - **Firestore Database** → Start in production mode
   - **Storage** (for future file uploads)

---

## Step 2: Set Up Admin Website

```bash
cd smarthealth/web
npm install
```

### Configure Firebase:
Edit `src/firebase.js` and replace the config values with your Firebase project settings
(found in Firebase Console → Project Settings → Your apps → Web app).

### Run locally:
```bash
npm start
```

### Deploy to Firebase Hosting:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting   # select web/build as public dir, SPA: yes
npm run build
firebase deploy
```

---

## Step 3: Set Up Flutter Mobile App

### Prerequisites:
- Install Flutter SDK: https://flutter.dev/docs/get-started/install
- Install Android Studio or VS Code with Flutter extension

### Add Firebase to Flutter:
```bash
npm install -g firebase-tools
dart pub global activate flutterfire_cli
cd smarthealth/mobile
flutterfire configure --project=smarthealth-diagnostics
```
This generates `lib/firebase_options.dart` automatically.

### Install dependencies:
```bash
flutter pub get
```

### Run on device/emulator:
```bash
flutter run
```

### Build APK for distribution:
```bash
flutter build apk --release
```

---

## Step 4: Apply Firestore Security Rules

In Firebase Console → Firestore → Rules, paste the contents of:
`smarthealth/firebase/firestore.rules`

---

## Step 5: Create First Admin User

1. Go to Firebase Console → Authentication → Users → Add user
2. Enter admin email and password
3. In Firestore, create a document in `users` collection with that UID and set `role: "admin"`

---

## Step 6: Create Health Worker Accounts

Use the Admin Dashboard → Workers page to register health workers.
They will receive login credentials to use the mobile app.

---

## Database Collections Summary

See `smarthealth/firebase/firestore_schema.md` for full schema.

---

## Supported Languages (Mobile App)
- English (en)
- Amharic / አማርኛ (am)
- Afaan Oromo (om)
- Tigrinya / ትግርኛ (ti)

---

## AI Diagnosis Engine

The rule-based engine screens for:
- **Malaria** – fever, chills, headache, RDT test
- **Tuberculosis** – persistent cough, night sweats, sputum test
- **Diabetes** – blood glucose > 126 mg/dL, frequent urination
- **Hypertension** – BP > 140/90 mmHg, headache, dizziness

Results include confidence %, severity level, and clinical advice.

---

## Architecture Overview

```
Mobile App (Flutter)
    ↓ offline-first (SQLite)
    ↓ sync when online
Firebase Firestore ←→ Admin Dashboard (React)
Firebase Auth       ←→ Both platforms
```
