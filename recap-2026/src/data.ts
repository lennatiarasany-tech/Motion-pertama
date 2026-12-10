// ============================================================
// SEMUA TEKS, ANGKA, NAMA, DAN PATH ASET ADA DI SINI.
// Ganti isi file ini untuk memasukkan data/aset asli.
// Path aset relatif terhadap folder public/ (contoh: 'assets/foto-mitra-01.jpg').
// Jika file belum ada di public/, otomatis tampil kotak abu-abu berlabel nama file.
// ============================================================

export const BRAND = {
  name: 'DIGIKES',
  logo: 'assets/logo-digikes.png',
  website: '[website]',
  whatsapp: '[nomor WA]',
};

// Teks VO (tampil sebagai caption kecil di atas, selama audio belum ada)
export const VO = {
  scene1Map: '2026. 2.000+ apotek dan puluhan PBF di seluruh provinsi Indonesia menggunakan Digikes, part of Apotek Digital.',
  scene2Testimoni: 'Kami berkembang bersama, dan ini kata mereka.',
  scene3Fitur: 'Puluhan fitur baru diluncurkan.',
  scene5Rating: 'Karena kepuasan mitra adalah prioritas.',
  scene4Event: 'Kami juga mendukung pertumbuhan apotek mitra.',
  scene6Ekosistem: 'Dan melebarkan sayap ke bisnis lainnya bersama Digikes.',
  scene7Penutup: '2027. Saatnya bisnismu bertumbuh bersama Digikes!',
};

export const SCENE_LABELS = {
  scene1Map: '1 · 2026 & peta',
  scene2Testimoni: '2 · Ini kata mereka',
  scene3Fitur: '3 · Fitur baru',
  scene5Rating: '4 · Kepuasan mitra',
  scene4Event: '5 · Pertumbuhan mitra',
  scene6Ekosistem: '6 · Cabang Digikes',
  scene7Penutup: '7 · 2027',
};

// ---------- Scene 1: Peta ----------
// Tag lokasi (pin merah) di tiap provinsi, muncul berurutan dari atas daftar ke bawah.
// lon/lat = posisi pin di peta. Tambah/hapus baris untuk mengubah jumlah pin.
export const SCENE1 = {
  year: '2026', // tampil besar di awal, lalu mengecil ke atas judul
  pins: [
    {kota: 'Banda Aceh', lon: 95.32, lat: 5.55},
    {kota: 'Medan', lon: 98.67, lat: 3.6},
    {kota: 'Padang', lon: 100.35, lat: -0.95},
    {kota: 'Pekanbaru', lon: 101.45, lat: 0.51},
    {kota: 'Tanjung Pinang', lon: 104.45, lat: 0.92},
    {kota: 'Jambi', lon: 103.6, lat: -1.6},
    {kota: 'Bengkulu', lon: 102.26, lat: -3.8},
    {kota: 'Palembang', lon: 104.75, lat: -2.98},
    {kota: 'Pangkalpinang', lon: 106.11, lat: -2.13},
    {kota: 'Bandar Lampung', lon: 105.26, lat: -5.43},
    {kota: 'Serang', lon: 106.15, lat: -6.12},
    {kota: 'Jakarta', lon: 106.85, lat: -6.2},
    {kota: 'Bandung', lon: 107.6, lat: -6.9},
    {kota: 'Pontianak', lon: 109.33, lat: -0.03},
    {kota: 'Semarang', lon: 110.42, lat: -6.97},
    {kota: 'Yogyakarta', lon: 110.37, lat: -7.8},
    {kota: 'Surabaya', lon: 112.75, lat: -7.25},
    {kota: 'Palangka Raya', lon: 113.92, lat: -2.21},
    {kota: 'Banjarmasin', lon: 114.59, lat: -3.32},
    {kota: 'Denpasar', lon: 115.2, lat: -8.65},
    {kota: 'Mataram', lon: 116.1, lat: -8.58},
    {kota: 'Samarinda', lon: 117.15, lat: -0.5},
    {kota: 'Tanjung Selor', lon: 117.37, lat: 2.84},
    {kota: 'Mamuju', lon: 118.89, lat: -2.68},
    {kota: 'Makassar', lon: 119.42, lat: -5.14},
    {kota: 'Palu', lon: 119.87, lat: -0.9},
    {kota: 'Kendari', lon: 122.51, lat: -3.97},
    {kota: 'Gorontalo', lon: 123.06, lat: 0.54},
    {kota: 'Kupang', lon: 123.6, lat: -10.17},
    {kota: 'Manado', lon: 124.84, lat: 1.47},
    {kota: 'Sofifi', lon: 127.57, lat: 0.73},
    {kota: 'Ambon', lon: 128.18, lat: -3.7},
    {kota: 'Sorong', lon: 131.25, lat: -0.88},
    {kota: 'Manokwari', lon: 134.06, lat: -0.86},
    {kota: 'Nabire', lon: 135.5, lat: -3.37},
    {kota: 'Wamena', lon: 138.95, lat: -4.1},
    {kota: 'Jayapura', lon: 140.7, lat: -2.53},
    {kota: 'Merauke', lon: 140.4, lat: -8.5},
  ],
  // Keterangan di atas peta: "Digunakan {angka}{suffix} Apotek & Puluhan PBF"
  headline: {
    before: 'Digunakan',
    count: 2000, // angka yang dianimasikan naik
    countSuffix: '+',
    after: 'Apotek & Puluhan PBF',
  },
  subline: 'tersebar di seluruh provinsi Indonesia',
  // baris terakhir: "menggunakan Digikes · part of Apotek Digital"
  usingText: 'menggunakan',
  usingBrand: 'Digikes',
  partOf: 'part of Apotek Digital',
};

// ---------- Scene 2: Testimoni ----------
export const SCENE2 = {
  // Rekaman layar scrolling testimoni (sudah dipotong: tanpa status bar & menu HP)
  scrollVideo: 'assets/scroll-testimoni.mp4',
  scrollSpeed: 2, // kecepatan scroll (2 = dua kali lebih cepat dari rekaman asli)
  // Tulisan di siluet biru transparan (atas layar)
  topLine: 'Kami berkembang bersama,',
  mainLine: 'dan ini kata mereka',
  clips: [
    {
      video: 'assets/testimoni-1.mp4',
      quote: '"[Kutipan singkat mitra pertama]"',
      nama: '[Nama 1]',
      apotek: '[Apotek 1]',
      kota: '[Kota 1]',
    },
    {
      video: 'assets/testimoni-2.mp4',
      quote: '"[Kutipan singkat mitra kedua]"',
      nama: '[Nama 2]',
      apotek: '[Apotek 2]',
      kota: '[Kota 2]',
    },
    {
      video: 'assets/testimoni-3.mp4',
      quote: '"[Kutipan singkat mitra ketiga]"',
      nama: '[Nama 3]',
      apotek: '[Apotek 3]',
      kota: '[Kota 3]',
    },
  ],
};

// ---------- Scene 3: Fitur ----------
export type FiturKategori = 'mitra' | 'regulasi';
export const SCENE3 = {
  screenRecord: 'assets/screen-record-aplikasi.mp4',
  features: [
    {label: '[Fitur 1]', kategori: 'mitra' as FiturKategori},
    {label: '[Fitur 2]', kategori: 'regulasi' as FiturKategori},
    {label: '[Fitur 3]', kategori: 'mitra' as FiturKategori},
    {label: '[Fitur 4]', kategori: 'regulasi' as FiturKategori},
    {label: '[Fitur 5]', kategori: 'mitra' as FiturKategori},
    {label: '[Fitur 6]', kategori: 'regulasi' as FiturKategori},
  ],
  kategoriLabel: {mitra: 'Kebutuhan mitra', regulasi: 'Regulasi'},
  title: 'Puluhan fitur baru diluncurkan',
};

// ---------- Scene 4: Pendampingan ----------
// `angka` = angka dummy untuk menguji animasi counter. Ganti dengan angka asli.
export const SCENE4 = {
  title: ['Kami juga mendukung', 'pertumbuhan apotek mitra'],
  // foto ATAU video (.mp4) kegiatan
  strips: [
    {foto: 'assets/kegiatan-biweekly-training.jpg', judul: 'Biweekly Training'},
    {foto: 'assets/kegiatan-kelas-sharing.jpg', judul: 'Kelas Sharing'},
    {foto: 'assets/kegiatan-konsultasi-privat.jpg', judul: 'Konsultasi Privat'},
    {foto: 'assets/kegiatan-training-gratis.jpg', judul: 'Training Gratis'},
  ],
};

// ---------- Scene 5: Rating ----------
export const SCENE5 = {
  title: 'Karena kepuasan mitra adalah prioritas',
  // Dua HP berurutan: ulasan Play Store lalu App Store.
  // `screenshot` = tangkapan layar halaman ulasan (tegak). Jika belum ada → daftar ulasan dummy.
  stores: [
    {toko: 'Play Store', screenshot: 'assets/ulasan-playstore.png', highlighted: [1, 3]},
    {toko: 'App Store', screenshot: 'assets/ulasan-appstore.png', highlighted: [2]},
  ],
  reviews: Array.from({length: 7}, (_, i) => ({nama: `[Pengguna ${i + 1}]`, bintang: 5})),
  ratings: [
    {nilai: '[4,x]', toko: 'Play Store'},
    {nilai: '[4,x]', toko: 'App Store'},
  ],
};

// ---------- Scene 6: Ekosistem ----------
export const SCENE6 = {
  title: ['Melebarkan sayap ke bisnis lainnya', 'bersama Digikes'],
  // Cabang Digikes: logo + nama + keterangan singkat
  branches: [
    {nama: 'Apotek Digital', ket: '[Keterangan singkat]', logo: 'assets/logo-apotek-digital.png'},
    {nama: 'Digikes Supplier', ket: '[Keterangan singkat]', logo: 'assets/logo-digikes-supplier.png'},
    {nama: '[Cabang Digikes 3]', ket: '[Keterangan singkat]', logo: 'assets/logo-cabang-3.png'},
    {nama: '[Cabang Digikes 4]', ket: '[Keterangan singkat]', logo: 'assets/logo-cabang-4.png'},
  ],
};

// ---------- Scene 7: Penutup ----------
export const SCENE7 = {
  from: '2026',
  to: '2027',
  // dipecah per baris supaya maksimal ±4 kata muncul sekaligus
  ctaLines: ['Saatnya bisnismu bertumbuh', 'bersama Digikes!'],
};
