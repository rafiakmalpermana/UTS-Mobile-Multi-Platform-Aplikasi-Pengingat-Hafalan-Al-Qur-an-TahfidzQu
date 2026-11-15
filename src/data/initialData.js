// ============================================================================
// DATA AWAL SURAH, PRESET TAMBAH CEPAT, DAN JADWAL PENGINGAT
// ============================================================================

export const INITIAL_SURAH_DATA = [
  {
    id: '1',
    nomor: 78,
    namaLatin: 'An-Naba',
    namaArab: 'النبأ',
    arti: 'Berita Besar',
    jumlahAyat: 40,
    ayatDihafal: 40,
    juz: 30,
    jumlahMurojaah: 12,
    terakhirDibaca: 'Hari ini, 05:15',
    catatan: 'Lancar, perhatikan mad wajib muttashil di ayat 1-5.',
  },
  {
    id: '2',
    nomor: 79,
    namaLatin: "An-Nazi'at",
    namaArab: 'النازعات',
    arti: 'Malaikat yang Mencabut',
    jumlahAyat: 46,
    ayatDihafal: 28,
    juz: 30,
    jumlahMurojaah: 6,
    terakhirDibaca: 'Kemarin, 18:40',
    catatan: 'Fokus mengulang ayat 27-35 sebelum tidur.',
  },
  {
    id: '3',
    nomor: 80,
    namaLatin: "'Abasa",
    namaArab: 'عبس',
    arti: 'Ia Bermuka Masam',
    jumlahAyat: 42,
    ayatDihafal: 15,
    juz: 30,
    jumlahMurojaah: 4,
    terakhirDibaca: '2 hari lalu',
    catatan: 'Perkuat makhraj huruf ain dan ha.',
  },
  {
    id: '4',
    nomor: 81,
    namaLatin: 'At-Takwir',
    namaArab: 'التكوير',
    arti: 'Menggulung',
    jumlahAyat: 29,
    ayatDihafal: 29,
    juz: 30,
    jumlahMurojaah: 9,
    terakhirDibaca: 'Hari ini, 06:00',
    catatan: 'Sudah mutqin, siap disetorkan pekan ini.',
  },
  {
    id: '5',
    nomor: 82,
    namaLatin: 'Al-Infitar',
    namaArab: 'الانفطار',
    arti: 'Terbelah',
    jumlahAyat: 19,
    ayatDihafal: 0,
    juz: 30,
    jumlahMurojaah: 0,
    terakhirDibaca: 'Belum dimulai',
    catatan: 'Target hafalan baru pekan depan.',
  },
  {
    id: '6',
    nomor: 83,
    namaLatin: 'Al-Muthaffifin',
    namaArab: 'المطففين',
    arti: 'Orang-Orang yang Curang',
    jumlahAyat: 36,
    ayatDihafal: 10,
    juz: 30,
    jumlahMurojaah: 3,
    terakhirDibaca: '3 hari lalu',
    catatan: 'Perhatikan hukum saktah pada ayat 14.',
  },
  {
    id: '7',
    nomor: 87,
    namaLatin: "Al-A'la",
    namaArab: 'الأعلى',
    arti: 'Yang Paling Tinggi',
    jumlahAyat: 19,
    ayatDihafal: 19,
    juz: 30,
    jumlahMurojaah: 15,
    terakhirDibaca: 'Hari ini, 04:50',
    catatan: 'Sering dibaca saat shalat sunnah.',
  },
  {
    id: '8',
    nomor: 67,
    namaLatin: 'Al-Mulk',
    namaArab: 'الملك',
    arti: 'Kerajaan',
    jumlahAyat: 30,
    ayatDihafal: 18,
    juz: 29,
    jumlahMurojaah: 8,
    terakhirDibaca: 'Kemarin, 21:00',
    catatan: 'Rutin murojaah setiap malam sebelum tidur.',
  },
];

// Preset pilihan surah populer untuk memudahkan pengisian cepat saat demo CRUD
export const SURAH_PRESETS = [
  { nomor: 36, namaLatin: 'Yasin', namaArab: 'يس', arti: 'Yasin', jumlahAyat: 83, juz: 22 },
  { nomor: 55, namaLatin: 'Ar-Rahman', namaArab: 'الرحمن', arti: 'Yang Maha Pemurah', jumlahAyat: 78, juz: 27 },
  { nomor: 56, namaLatin: "Al-Waqi'ah", namaArab: 'الواقعة', arti: 'Hari Kiamat', jumlahAyat: 96, juz: 27 },
  { nomor: 18, namaLatin: 'Al-Kahfi', namaArab: 'الكهف', arti: 'Penghuni Gua', jumlahAyat: 110, juz: 15 },
  { nomor: 93, namaLatin: 'Ad-Dhuha', namaArab: 'الضحى', arti: 'Waktu Dhuha', jumlahAyat: 11, juz: 30 },
  { nomor: 112, namaLatin: 'Al-Ikhlas', namaArab: 'الإخلاص', arti: 'Kemurnian Keesaan Allah', jumlahAyat: 4, juz: 30 },
];

export const INITIAL_REMINDERS = [
  {
    id: 'r1',
    judul: 'Setoran Hafalan Baru (Subuh)',
    waktu: '05:00 WIB',
    target: '5 Ayat Baru + Tikrar 10x',
    aktif: true,
    ikon: 'sunny-outline',
  },
  {
    id: 'r2',
    judul: 'Murojaah Dhuha',
    waktu: '08:30 WIB',
    target: 'Ulang 1 Surah Juz 30',
    aktif: true,
    ikon: 'partly-sunny-outline',
  },
  {
    id: 'r3',
    judul: 'Murojaah Ba’da Maghrib',
    waktu: '18:30 WIB',
    target: 'Murojaah Hafalan Kemarin',
    aktif: true,
    ikon: 'moon-outline',
  },
  {
    id: 'r4',
    judul: 'Evaluasi Sebelum Tidur (Al-Mulk)',
    waktu: '21:00 WIB',
    target: 'Baca & Hafal QS. Al-Mulk',
    aktif: false,
    ikon: 'bed-outline',
  },
];

export const getStatusHafalan = (dihafal, total) => {
  if (dihafal >= total) return 'Sudah Hafal';
  if (dihafal > 0) return 'Sedang Dihafal';
  return 'Belum Hafal';
};

// Mengekstrak jam dan menit "HH:MM" dari berbagai format input (misal "05:00 WIB", "5.30", "14:05")
export const normalizeTimeHHMM = (rawTime) => {
  if (!rawTime) return null;
  const match = String(rawTime).match(/(\d{1,2})[:.](\d{1,2})/);
  if (!match) return null;
  const hh = Math.min(23, Math.max(0, parseInt(match[1], 10)));
  const mm = Math.min(59, Math.max(0, parseInt(match[2], 10)));
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
};

// Menghitung selisih waktu menuju jadwal pengingat berikutnya
export const getCountdownStatus = (rawTime, nowDate = new Date()) => {
  const norm = normalizeTimeHHMM(rawTime);
  if (!norm) return 'Format jam bebas';
  const [targetH, targetM] = norm.split(':').map(Number);
  const nowH = nowDate.getHours();
  const nowM = nowDate.getMinutes();
  const nowS = nowDate.getSeconds();

  if (targetH === nowH && targetM === nowM) {
    return 'WAKTU PENGINGAT TIBA SEKARANG!';
  }

  let diffSeconds =
    (targetH * 3600 + targetM * 60) - (nowH * 3600 + nowM * 60 + nowS);
  if (diffSeconds < 0) {
    diffSeconds += 24 * 3600; // Jadwal untuk esok hari
  }
  const diffHours = Math.floor(diffSeconds / 3600);
  const diffMins = Math.floor((diffSeconds % 3600) / 60);
  const remSecs = diffSeconds % 60;

  if (diffHours === 0 && diffMins === 0) {
    return `Otomatis muncul dalam ${remSecs} detik lagi`;
  }
  if (diffHours === 0) {
    return `Otomatis muncul dalam ${diffMins} menit ${remSecs} detik lagi`;
  }
  return `Otomatis muncul dalam ${diffHours} jam ${diffMins} menit lagi`;
};
