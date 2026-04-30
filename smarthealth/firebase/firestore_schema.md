# Firestore Database Schema – SmartHealth Diagnostics

## Collection: `patients`
| Field       | Type      | Description                  |
|-------------|-----------|------------------------------|
| name        | string    | Patient full name            |
| age         | number    | Age in years                 |
| gender      | string    | "male" or "female"           |
| region      | string    | Region/village name          |
| createdAt   | timestamp | Registration timestamp       |

## Collection: `screenings`
| Field        | Type      | Description                          |
|--------------|-----------|--------------------------------------|
| patientId    | string    | Reference to patients document       |
| patientName  | string    | Denormalized for quick display       |
| workerName   | string    | Health worker who did screening      |
| symptoms     | string[]  | Array of symptom keys                |
| testResults  | map       | { blood_glucose, systolic_bp, ... }  |
| diagnoses    | array     | Array of DiagnosisResult objects     |
| severity     | string    | "low" / "medium" / "high"            |
| region       | string    | Patient region (for map view)        |
| createdAt    | timestamp | Screening timestamp                  |

### DiagnosisResult object (inside diagnoses array):
| Field           | Type     | Description                    |
|-----------------|----------|--------------------------------|
| disease         | string   | Disease name                   |
| confidence      | number   | 0–98 confidence percentage     |
| severity        | string   | "low" / "medium" / "high"      |
| advice          | string   | Clinical recommendation        |
| matchedSymptoms | string[] | Symptoms that triggered match  |

## Collection: `users`
| Field     | Type      | Description                    |
|-----------|-----------|--------------------------------|
| uid       | string    | Firebase Auth UID              |
| name      | string    | Full name                      |
| email     | string    | Login email                    |
| phone     | string    | Phone number                   |
| region    | string    | Assigned region                |
| role      | string    | "health_worker" or "admin"     |
| createdAt | timestamp | Registration timestamp         |
