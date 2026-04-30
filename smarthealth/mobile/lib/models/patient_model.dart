class PatientModel {
  final String? id;
  final String name;
  final int age;
  final String gender;
  final String region;
  final DateTime createdAt;
  final bool synced;

  PatientModel({
    this.id,
    required this.name,
    required this.age,
    required this.gender,
    required this.region,
    required this.createdAt,
    this.synced = false,
  });

  Map<String, dynamic> toMap() => {
        'name': name,
        'age': age,
        'gender': gender,
        'region': region,
        'createdAt': createdAt.toIso8601String(),
        'synced': synced ? 1 : 0,
      };

  factory PatientModel.fromMap(Map<String, dynamic> map) => PatientModel(
        id: map['id']?.toString(),
        name: map['name'] ?? '',
        age: map['age'] ?? 0,
        gender: map['gender'] ?? 'male',
        region: map['region'] ?? '',
        createdAt: DateTime.tryParse(map['createdAt'] ?? '') ?? DateTime.now(),
        synced: map['synced'] == 1 || map['synced'] == true,
      );

  Map<String, dynamic> toFirestore() => {
        'name': name,
        'age': age,
        'gender': gender,
        'region': region,
        'createdAt': createdAt,
      };
}
