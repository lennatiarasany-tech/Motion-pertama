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
  scene1Map: 'Sepanjang 2026, perjalanan kami membentang dari Sabang sampai Merauke.',
  scene2Testimoni: 'Dan inilah cerita mereka.',
  scene3Fitur: 'Aplikasi kami terus bertumbuh, mengikuti kebutuhan mitra dan perubahan regulasi.',
  scene4Event: 'Bukan cuma aplikasi. Kami mendampingi mitra mengembangkan bisnisnya.',
  scene5Rating: 'Karena kepuasan pengguna adalah prioritas kami.',
  scene6Ekosistem: 'Dan ini baru permulaan.',
  scene7Penutup: '2027. Saatnya digitalkan dan tumbuhkan bisnismu bersama kami.',
};

export const SCENE_LABELS = {
  scene1Map: 'S1 · Sabang–Merauke',
  scene2Testimoni: 'S2 · Cerita mitra',
  scene3Fitur: 'S3 · Terus bertumbuh',
  scene4Event: 'S4 · Pendampingan',
  scene5Rating: 'S5 · Kepuasan pengguna',
  scene6Ekosistem: 'S6 · Ekosistem',
  scene7Penutup: 'S7 · Penutup 2027',
};

// ---------- Scene 1: Peta ----------
// lon/lat dipakai untuk posisi pin di peta
export const SCENE1 = {
  yearLabel: '2026',
  pins: [
    {apotek: '[Nama Apotek 1]', kota: 'Banda Aceh', lon: 95.32, lat: 5.55},
    {apotek: '[Nama Apotek 2]', kota: 'Medan', lon: 98.67, lat: 3.6},
    {apotek: '[Nama Apotek 3]', kota: 'Padang', lon: 100.35, lat: -0.95},
    {apotek: '[Nama Apotek 4]', kota: 'Jakarta', lon: 106.85, lat: -6.2},
    {apotek: '[Nama Apotek 5]', kota: 'Surabaya', lon: 112.75, lat: -7.25},
    {apotek: '[Nama Apotek 6]', kota: 'Makassar', lon: 119.42, lat: -5.14},
    {apotek: '[Nama Apotek 7]', kota: 'Ambon', lon: 128.18, lat: -3.7},
    {apotek: '[Nama Apotek 8]', kota: 'Jayapura', lon: 140.7, lat: -2.53},
  ],
  // Counter akhir scene. `value` dipakai untuk animasi angka (null = teks statis)
  stats: [
    {value: 2000, format: (n: number) => `${n.toLocaleString('id-ID')}+`, suffix: 'apotek'},
    {value: null, format: () => 'puluhan', suffix: 'PBF'},
    {value: 38, format: (n: number) => `${n}`, suffix: 'provinsi'},
  ],
};

// ---------- Scene 2: Testimoni ----------
export const SCENE2 = {
  photos: Array.from({length: 12}, (_, i) => `assets/foto-mitra-${String(i + 1).padStart(2, '0')}.jpg`),
  clips: [
    {
      video: 'assets/testimoni-1.mp4',
      quote: '"[Kutipan testimoni mitra pertama di sini]"',
      nama: '[Nama 1]',
      apotek: '[Apotek 1]',
      kota: '[Kota 1]',
    },
    {
      video: 'assets/testimoni-2.mp4',
      quote: '"[Kutipan testimoni mitra kedua di sini]"',
      nama: '[Nama 2]',
      apotek: '[Apotek 2]',
      kota: '[Kota 2]',
    },
    {
      video: 'assets/testimoni-3.mp4',
      quote: '"[Kutipan testimoni mitra ketiga di sini]"',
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
  closing: 'Terus bertumbuh bersama mitra & regulasi',
};

// ---------- Scene 4: Pendampingan ----------
// `angka` = angka dummy untuk menguji animasi counter. Ganti dengan angka asli.
export const SCENE4 = {
  strips: [
    {foto: 'assets/event-webinar.jpg', judul: 'Webinar Bisnis Apotek', angka: 24, satuan: 'sesi'},
    {foto: 'assets/event-biweekly.jpg', judul: 'Biweekly Training', angka: 26, satuan: 'sesi'},
    {foto: 'assets/event-sharing.jpg', judul: 'Sharing Session', angka: 12, satuan: 'sesi'},
    {foto: 'assets/event-konsultasi.jpg', judul: 'Konsultasi Privat', angka: 150, satuan: 'mitra'},
  ],
  closing: 'Mendampingi mitra mengembangkan bisnisnya',
};

// ---------- Scene 5: Rating ----------
export const SCENE5 = {
  // jumlah kartu ulasan dummy di layar HP; index (0-based) yang di-highlight
  reviewCount: 9,
  highlighted: [1, 4, 7],
  reviews: Array.from({length: 9}, (_, i) => ({
    nama: `[Pengguna ${i + 1}]`,
    bintang: 5,
    teks: '[Teks ulasan dummy, dua sampai tiga baris singkat tentang aplikasi]',
  })),
  screenshot: 'assets/ulasan-playstore.png', // opsional: jika ada, menggantikan daftar ulasan dummy
  ratings: [
    {nilai: '[4,x]', toko: 'Play Store'},
    {nilai: '[4,x]', toko: 'App Store'},
  ],
  closing: 'Kepuasan pengguna adalah prioritas kami',
};

// ---------- Scene 6: Ekosistem ----------
export const SCENE6 = {
  products: [
    {label: 'Apotek Digital', icon: 'assets/ikon-apotek-digital.png', soon: false},
    {label: 'Digikes Supplier', icon: 'assets/ikon-digikes-supplier.png', soon: false},
    {label: 'Segera hadir', icon: 'assets/ikon-segera-1.png', soon: true},
    {label: 'Segera hadir', icon: 'assets/ikon-segera-2.png', soon: true},
  ],
  closing: 'Digikes, solusi semua bisnis kesehatan!',
};

// ---------- Scene 7: Penutup ----------
export const SCENE7 = {
  from: '2026',
  to: '2027',
  // dipecah per baris supaya maksimal ±4 kata muncul sekaligus
  ctaLines: ['Saatnya digitalkan dan tumbuhkan', 'bisnismu bersama kami!'],
};
