/**
 * ============================================================
 *  CONFIG VIDEO CAPA — SEMUA YANG SERING DIREVISI ADA DI SINI
 * ============================================================
 *  - Warna brand          → BRAND
 *  - Durasi tiap scene    → SCENES[].dur (detik)
 *  - Naskah VO / subtitle → SCENES[].vo
 *  - Kata yang diwarnai   → SCENES[].keywords
 *  - Judul di atas tabel  → SCENES[].title (kata di dalam *bintang* = diwarnai)
 *  - Isi tabel CAPA       → COLUMNS
 *  - Volume audio         → AUDIO
 */

export const BRAND = {
  green: '#3BA94B',
  greenDark: '#2C8A3A',
  greenSoft: '#E6F5E8',
  blue: '#2B59D9',
  blueSoft: '#E7EDFC',
  dark: '#1E1E2F',
  muted: '#6B7086',
  bg: '#F7F9FC',
  white: '#FFFFFF',
  red: '#E5484D', // dipakai hanya untuk "Faktanya"
  redSoft: '#FDECEC',
  stabilo: '#FFE45C', // efek stabilo kuning
};

export const FONT = {
  family: 'Poppins, sans-serif',
  bold: 700,
  medium: 500,
};

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  /** Zona aman: jangan taruh teks penting di sini */
  safeTop: 150,
  safeBottom: 250,
};

export const AUDIO = {
  /** File di folder /public. Kalau file tidak ada, otomatis dilewati. */
  voFile: 'vo.mp3',
  musicFile: 'music.mp3',
  voVolume: 1,
  musicVolume: 0.15,
  sfxVolume: 0.22,
  /**
   * Opsional: detik mulai tiap scene di dalam vo.mp3 (11 angka).
   * Contoh: [0, 6.1, 13.2, 18.0, 21.1, 26.3, 29.0, 33.2, 38.1, 43.0, 47.2]
   * Kalau dikosongkan ([]) dan vo.mp3 ada, durasi scene diskalakan otomatis
   * sesuai panjang audio.
   */
  voCues: [] as number[],
  /** Jeda ekstra di akhir video setelah VO selesai (detik) */
  tail: 1,
};

export type SceneId =
  | 'hook'
  | 'steps'
  | 'temuan'
  | 'klasifikasi'
  | 'analisis'
  | 'penyebab'
  | 'perbaikan'
  | 'pencegahan'
  | 'timeline-pic'
  | 'bukti'
  | 'cta';

export type SceneDef = {
  id: SceneId;
  /** durasi default (detik) — dipakai kalau vo.mp3 belum ada */
  dur: number;
  /** naskah voice over (juga jadi subtitle) */
  vo: string;
  /** kata di subtitle yang diwarnai hijau */
  keywords?: string[];
  /** judul kinetik di atas tabel (scene 3–10). *kata* = diwarnai */
  title?: string;
};

export const SCENES: SceneDef[] = [
  {
    id: 'hook',
    dur: 6,
    vo: 'Dapat surat tindak lanjut dari BPOM atau Dinkes setelah sidak ke apotek? Begini cara membuat CAPA untuk menutup temuannya.',
    keywords: ['surat', 'tindak', 'lanjut', 'CAPA'],
  },
  {
    id: 'steps',
    dur: 7,
    vo: 'Ada 4 langkah: cari akar masalah, lakukan perbaikan, lakukan pencegahan, lalu siapkan bukti.',
    keywords: ['akar', 'masalah', 'perbaikan', 'pencegahan', 'bukti'],
  },
  {
    id: 'temuan',
    dur: 5,
    vo: 'Sekarang cara mengisi laporannya. Satu, tulis temuan persis seperti di surat.',
    keywords: ['temuan', 'persis'],
    title: 'Tulis *persis* seperti di surat',
  },
  {
    id: 'klasifikasi',
    dur: 3,
    vo: 'Dua, klasifikasinya: minor, mayor, atau kritis.',
    keywords: ['minor', 'mayor', 'kritis'],
    title: 'Minor · *Mayor* · Kritis',
  },
  {
    id: 'analisis',
    dur: 5,
    vo: 'Tiga, analisis: bandingkan aturan yang seharusnya dengan kondisi di apotek.',
    keywords: ['seharusnya', 'kondisi'],
    title: '*Seharusnya* vs *Faktanya*',
  },
  {
    id: 'penyebab',
    dur: 3,
    vo: 'Empat, penyebab: kenapa ini bisa terjadi?',
    keywords: ['penyebab', 'kenapa'],
    title: '*Kenapa* bisa terjadi?',
  },
  {
    id: 'perbaikan',
    dur: 4,
    vo: 'Lima, perbaikan: apa yang sudah kamu lakukan untuk membereskannya.',
    keywords: ['perbaikan', 'membereskannya'],
    title: 'Yang sudah *dibereskan*',
  },
  {
    id: 'pencegahan',
    dur: 5,
    vo: 'Enam, pencegahan: biasanya membuat SOP dan sosialisasi ke karyawan.',
    keywords: ['pencegahan', 'SOP', 'sosialisasi'],
    title: 'Supaya *tidak terulang*',
  },
  {
    id: 'timeline-pic',
    dur: 5,
    vo: 'Tujuh, target tanggal selesai. Delapan, siapa penanggung jawabnya.',
    keywords: ['tanggal', 'selesai', 'penanggung', 'jawabnya'],
    title: '*Kapan* selesai & *siapa* PIC?',
  },
  {
    id: 'bukti',
    dur: 4,
    vo: 'Sembilan, lampirkan bukti: foto dan dokumen pendukung.',
    keywords: ['bukti', 'foto', 'dokumen'],
    title: 'Lampirkan *bukti*',
  },
  {
    id: 'cta',
    dur: 6,
    vo: 'Simpan video ini, dan share ke rekan apoteker yang baru disidak!',
    keywords: ['Simpan', 'share'],
  },
];

/** Teks hook & langkah */
export const HOOK = {
  line1: 'Habis *disidak,* dapat surat ini?',
  line2: 'Ini cara membuat *CAPA*',
  letterTitle: 'SURAT TINDAK LANJUT',
};

export const STEPS = [
  {title: 'Analisis Akar Masalah', en: 'Root Cause Analysis'},
  {title: 'Tindakan Perbaikan', en: 'Corrective Action'},
  {title: 'Tindakan Pencegahan', en: 'Preventive Action'},
  {title: 'Bukti Dukung', en: 'Evidence'},
];

/** Isi tabel CAPA (9 kolom). Urutan = urutan muncul. */
export const COLUMNS = {
  temuan: {label: 'Temuan', value: 'Obat disimpan tidak sesuai suhu penyimpanan', highlight: 'tidak sesuai suhu'},
  klasifikasi: {label: 'Klasifikasi', options: ['Minor', 'Mayor', 'Kritis'], selected: 'Mayor', note: 'Ikuti yang tertulis di surat'},
  analisis: {label: 'Analisis', should: 'Disimpan sesuai suhu di label', fact: 'Disimpan di rak biasa'},
  penyebab: {label: 'Penyebab', value: 'Belum ada SOP penyimpanan, karyawan belum paham', highlight: 'Belum ada SOP'},
  perbaikan: {label: 'Perbaikan', value: 'Obat dipindah ke tempat sesuai suhu'},
  pencegahan: {label: 'Pencegahan', value: 'SOP penyimpanan + cek suhu harian', checklist: ['Buat SOP penyimpanan', 'Sosialisasi karyawan', 'Cek suhu harian']},
  timeline: {label: 'Timeline', value: '15 Januari', day: '15', month: 'JAN'},
  pic: {label: 'PIC', value: 'Apoteker Penanggung Jawab'},
  bukti: {label: 'Bukti', value: 'Foto + SOP + kartu suhu', thumbs: ['Foto', 'SOP', 'Kartu suhu']},
};

export const CTA = {
  text: '*Simpan* sebelum sidak berikutnya!',
  share: 'Share ke rekan apoteker',
  endTagline: 'Siap menghadapi sidak berikutnya',
};
