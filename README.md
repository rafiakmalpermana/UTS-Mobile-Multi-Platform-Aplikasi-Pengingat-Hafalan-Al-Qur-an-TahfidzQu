<div align="center">

<img src="assets/logo.png" alt="Logo TahfizhQu" width="110" />

# TahfizhQu
### Aplikasi Pengingat & Pelacak Hafalan Al-Qur'an (v1.1)

![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?logo=react&logoColor=white)
![Expo](https://img.shields.io/badge/Expo_SDK-58-000020?logo=expo&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-136F43)

</div>

Proyek Ujian Tengah Semester (UTS) Mata Kuliah **Mobile Multi Platform**

| | |
|---|---|
| **Nama Mahasiswa** | Rafi Akmal Permana |
| **NIM** | 2430511065 |
| **Program Studi / Kelas** | Teknik Informatika / 5B — Universitas Muhammadiyah Sukabumi |
| **Dosen Pengampu** | Prajoko, M.Kom |
| **Platform** | React Native (Expo Go v58 / SDK 58) |

---

## Tampilan Aplikasi

### 1. Beranda
Ringkasan progres hafalan, target ayat harian, pengingat aktif berikutnya, dan daftar surah.

<p align="center">
  <img src="screenshots/01-beranda.png" alt="Beranda" width="260" />
  <img src="screenshots/02-daftar-surah.png" alt="Daftar Surah" width="260" />
</p>

### 2. Cari & Filter Surah
Pencarian instan berdasarkan nama, nomor, atau arti surah, plus filter status hafalan (Semua / Sedang Dihafal / Sudah Hafal / Belum Hafal).

<p align="center">
  <img src="screenshots/03-cari-filter.png" alt="Pencarian Surah" width="260" />
  <img src="screenshots/04-filter-status.png" alt="Filter Status Hafalan" width="260" />
</p>

### 3. Tambah & Edit Surah (CRUD)
Form lengkap dengan pilihan cepat (*preset*) surah populer. Tombol edit dan hapus (dengan dialog konfirmasi) tersedia di kartu surah maupun halaman detail.

<p align="center">
  <img src="screenshots/05-tambah-surah-kosong.png" alt="Form Tambah Surah" width="230" />
  <img src="screenshots/06-tambah-surah-preset.png" alt="Tambah Surah dengan Preset" width="230" />
  <img src="screenshots/07-edit-surah.png" alt="Edit Surah" width="230" />
</p>

### 4. Detail Hafalan & Tikrar
Atur jumlah ayat yang sudah dihafal, hitung tikrar (ulangan lisan), catat sesi murojaah, dan simpan catatan tajwid.

<p align="center">
  <img src="screenshots/08-detail-surah.png" alt="Detail Surah" width="260" />
  <img src="screenshots/09-detail-tikrar-catatan.png" alt="Tikrar dan Catatan Tajwid" width="260" />
</p>

### 5. Jadwal Pengingat Murojaah
Tambah jadwal pengingat, aktif/nonaktifkan lewat sakelar, dan lihat hitung mundur menuju waktu pengingat berikutnya.

<p align="center">
  <img src="screenshots/10-jadwal-pengingat.png" alt="Jadwal Pengingat" width="260" />
  <img src="screenshots/11-daftar-jadwal.png" alt="Daftar Jadwal Pengingat" width="260" />
</p>

### 6. Notifikasi Popup Pengingat
Banner notifikasi muncul otomatis saat waktu pengingat tiba, disertai getaran perangkat.

<p align="center">
  <img src="screenshots/12-notifikasi-popup.png" alt="Notifikasi Popup" width="260" />
</p>

### 7. Evaluasi & Statistik Hafalan
Laporan capaian: jumlah surah mutqin, surah yang sedang dihafal, total sesi murojaah, estimasi hari tuntas target, dan rincian progres tiap surah.

<p align="center">
  <img src="screenshots/13-statistik.png" alt="Statistik Hafalan" width="260" />
</p>

---

## Fitur Utama (v1.1)

1. **Full CRUD Surat Al-Qur'an (Create, Read, Update, Delete)**
   - **Tambah Surat Baru (Create)**: tombol `Tambah Surah` dengan input lengkap serta pilihan cepat (*preset*) surah populer (Yasin, Ar-Rahman, Al-Waqi'ah, Al-Kahfi, Ad-Dhuha, Al-Ikhlas).
   - **Tampil & Filter Surat (Read)**: pencarian instan dan filter status hafalan.
   - **Edit Data Surat (Update)**: tombol edit pada kartu surah maupun halaman detail untuk mengubah nama, arti, juz, total ayat, dan progres hafalan.
   - **Hapus Surat (Delete)**: tombol hapus dengan dialog konfirmasi pada kartu surah dan halaman detail.
2. **Notifikasi Pengingat Hafalan Aktif (Popup Banner + Getar)**
   - Muncul otomatis saat jam sistem menyentuh waktu pengingat yang aktif (dicek setiap 1 detik), saat sakelar jadwal diaktifkan, saat jadwal baru ditambahkan, atau lewat tombol **Tes Tampilan Notifikasi**.
3. **Pelacak Progres & Target Harian**
   - Progres total ayat dihafal, jumlah surah mutqin, dan target ayat harian yang bisa diubah.
   - Tombol cepat `+1 Ayat` dan `Murojaah` langsung di kartu surah.
4. **Detail Surah & Penghitung Tikrar**
   - Kontrol jumlah ayat dihafal, penghitung tikrar, pencatat sesi murojaah, dan catatan tajwid/evaluasi per surah.
5. **Statistik & Evaluasi**
   - Ringkasan capaian dan estimasi hari tuntas target, serta rincian progres per surah.
6. **Logo Resmi Kaligrafi Al-Qur'an**
   - Terpasang pada `assets/logo.png`, `assets/icon.png`, `assets/splash-icon.png`, header navigasi, banner beranda, banner notifikasi, dan halaman statistik.

---

## Struktur Proyek

```
tahfizhqu-app/
├── App.js                      # State utama, penjadwal pengingat, navigasi
├── assets/                     # Logo & ikon aplikasi
├── screenshots/                # Tangkapan layar untuk README
└── src/
    ├── components/             # SurahCard, SurahFormModal, HeaderBanner, dll.
    ├── data/initialData.js     # Data awal surah, preset, dan jadwal
    ├── navigation/             # Navigasi stack
    ├── screens/                # Home, DetailSurah, JadwalPengingat, Statistik
    └── styles/appStyles.js     # Gaya terpusat
```

## Cara Menjalankan

**Windows (cara cepat):** klik dua kali `JALANKAN_DI_VSCODE.bat`.

**Manual:**

```bash
npm install
npx expo install --fix
npx expo start -c
```

Lalu scan QR code menggunakan aplikasi **Expo Go** (SDK 58) di ponsel Anda.

> Catatan: data disimpan di memori aplikasi (*state*), sehingga kembali ke data awal setiap aplikasi dibuka ulang.
