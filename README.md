# Aplikasi Absensi Siswa Online (Android - Flutter)

Project ini adalah aplikasi Android untuk:
- Absen siswa online (per kelas, bentuk kolom/tabel)
- Rekap absen
- Input nilai
- Rekap nilai
- Jadwal pelajaran
- Cetak PDF untuk rekap absen dan rekap nilai
- UI modern (Material 3)

## Tech Stack
- Flutter
- Firebase (rencana integrasi untuk online data)
- Paket PDF:
  - `pdf`
  - `printing`

---

## Struktur Fitur (MVP)
1. Dashboard
2. Absen
3. Rekap Absen + Export PDF
4. Nilai
5. Rekap Nilai + Export PDF
6. Jadwal Pelajaran

---

## Cara Menjalankan

### 1) Install tools
- Flutter SDK
- Android Studio
- Android SDK + emulator/device
- VS Code (opsional)

Cek instalasi:
```bash
flutter doctor
```

### 2) Inisialisasi project Flutter
Jika folder ini masih kosong, jalankan:
```bash
flutter create .
```

### 3) Tambah dependency
Edit `pubspec.yaml` bagian dependencies:
```yaml
dependencies:
  flutter:
    sdk: flutter
  cupertino_icons: ^1.0.8
  intl: ^0.19.0
  pdf: ^3.11.1
  printing: ^5.13.4
```

Lalu jalankan:
```bash
flutter pub get
```

### 4) Jalankan aplikasi
```bash
flutter run
```

### 5) Build APK release
```bash
flutter build apk --release
```

Hasil APK:
`build/app/outputs/flutter-apk/app-release.apk`

Install ke HP Android:
- Pindahkan APK ke HP
- Buka file APK
- Aktifkan izin install dari sumber tidak dikenal jika diminta
- Install

---

## Rencana Integrasi Firebase
Agar online:
1. Buat project Firebase
2. Aktifkan Firestore Database
3. Aktifkan Authentication (email/password)
4. Hubungkan app Android dengan `google-services.json`
5. Tambah package firebase di Flutter:
   - `firebase_core`
   - `cloud_firestore`
   - `firebase_auth`

---

## Data Model Sederhana

### Siswa
- id
- nama
- kelas

### Absen
- id
- kelas
- tanggal
- entries: [{siswaId, status}] // status: H/I/S/A

### Nilai
- id
- siswaId
- mapel
- tugas
- uts
- uas
- akhir

### Jadwal
- id
- kelas
- hari
- jam
- mapel
- guru

---

## Catatan
Dokumen ini dibuat sebagai pondasi awal. Setelah ini, tahap berikutnya:
- Membuat kerangka aplikasi Flutter
- Menyusun halaman dan navigasi
- Implementasi form/tabel absen dan nilai
- Implementasi export PDF
