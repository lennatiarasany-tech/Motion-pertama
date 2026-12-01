/**
 * ============================================================
 *  CONFIG VIDEO CAPA — SEMUA YANG SERING DIREVISI ADA DI SINI
 * ============================================================
 *  - Warna brand          → BRAND
 *  - Durasi tiap scene    → SCENES[].dur (detik)
 *  - Naskah VO / subtitle → SCENES[].vo
 *  - Kata yang diwarnai   → SCENES[].keywords
 *  - Isi tabel CAPA       → DOC_COLUMNS (isi sel, keterangan di bawah layar)
 *  - Kop dokumen          → DOC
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
  navy: '#1B3A6B', // warna teks logo
  adBlue: '#226FDA', // biru logo Apotek Digital
  adBlueDark: '#1F65C2',
  blueLight: '#8FB0FF', // kata kunci di atas latar gelap
  greenLight: '#6FE07F', // kata kunci di atas latar gelap
};

/**
 * Latar video.
 *  mode 'soft'  → latar terang lembut (warna brand pucat + grid halus)  ← dipakai sekarang
 *  mode 'video' → video navy→biru + grid (public/bg.mp4)
 */
export const BACKGROUND = {
  mode: 'soft' as 'soft' | 'video',
  /** warna latar soft: atas → bawah, plus cahaya hijau & biru yang bergeser */
  softTop: '#F3F8FF',
  softMid: '#E2EEFF',
  softBottom: '#CFE2FF',
  /** cahaya yang bergerak di latar soft */
  glow1: 'rgba(34,111,218,0.22)',
  glow2: 'rgba(59,139,235,0.22)',
  glow3: 'rgba(31,101,194,0.18)',
  video: 'bg.mp4',
  /** panjang video latar dalam frame (untuk diulang/loop) */
  videoFrames: 909,
  top: '#000002',
  mid: '#0C185C',
  bottom: '#1832B9',
};

/** Warna teks otomatis menyesuaikan latar */
export const THEME =
  BACKGROUND.mode === 'soft'
    ? {text: '#13294B', key: '#1F65C2', eyebrow: '#3BA94B', muted: '#6B7086', track: 'rgba(30,30,47,0.10)', subShadow: '0 2px 12px rgba(255,255,255,0.9)', spark: '#E5484D'}
    : {text: '#FFFFFF', key: '#6FE07F', eyebrow: '#6FE07F', muted: 'rgba(255,255,255,0.7)', track: 'rgba(255,255,255,0.18)', subShadow: '0 4px 18px rgba(0,0,20,0.75)', spark: '#FFE45C'};

/** Elemen tampilan yang bisa dinyalakan/dimatikan */
export const LAYOUT = {
  /** label kecil kapital di atas judul (mis. "LANGKAH 1 · KOLOM 2") */
  showEyebrow: false,
  /** garis progress bersegmen di atas judul */
  showSegmentBar: false,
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
   * Opsional: detik mulai tiap scene di dalam vo.mp3 (12 angka).
   * Contoh: [0, 6.1, 13.2, 18.0, 21.1, 26.3, 29.0, 33.2, 38.1, 43.0, 47.2, 52.1]
   * Kalau dikosongkan ([]) dan vo.mp3 ada, durasi scene diskalakan otomatis
   * sesuai panjang audio.
   */
  voCues: [0, 9.67, 16.8, 23.26, 28.2, 34.2, 37.75, 42.84, 48.44, 53.52, 57.87, 62.9] as number[],
  /**
   * Opsional: jeda (diam) di vo.mp3 dalam detik [mulai, selesai]. Dipakai supaya subtitle per kata
   * pas dengan ucapan. Bisa dicari dengan:
   *   ffmpeg -i public/vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null -
   */
  voSilences: [
    [4.58, 4.99], [7.92, 8.16], [9.39, 9.82], [10.38, 10.59], [11.87, 12.08], [14.89, 15.09], [16.49, 16.95],
    [19.36, 19.88], [20.38, 20.83], [22.89, 23.41], [23.84, 24.11], [25.14, 25.52], [26.09, 26.33], [27.9, 28.35],
    [28.78, 29.13], [33.81, 34.35], [34.68, 35.13], [35.72, 36.0], [37.43, 37.9], [38.36, 38.65], [42.54, 42.99],
    [43.43, 43.66], [48.15, 48.59], [49.06, 49.25], [50.63, 51.01], [51.63, 51.83], [53.25, 53.68], [54.27, 54.53],
    [55.5, 55.83], [57.57, 58.03], [58.74, 59.17], [62.83, 63.05], [64.73, 65.1], [66.45, 99],
  ] as [number, number][],
  /** Jeda ekstra di akhir video setelah VO selesai (detik) */
  tail: 0.5,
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
  | 'cta'
  | 'promo';

export type SceneDef = {
  id: SceneId;
  /** durasi default (detik) — dipakai kalau vo.mp3 belum ada */
  dur: number;
  /** naskah voice over (juga jadi subtitle) */
  vo: string;
  /** kata di subtitle yang diwarnai kuning */
  keywords?: string[];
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
  },
  {
    id: 'klasifikasi',
    dur: 3,
    vo: 'Dua, klasifikasinya: minor, mayor, atau kritis.',
    keywords: ['minor', 'mayor', 'kritis'],
  },
  {
    id: 'analisis',
    dur: 5,
    vo: 'Tiga, analisis: bandingkan aturan yang seharusnya dengan kondisi di apotek.',
    keywords: ['seharusnya', 'kondisi'],
  },
  {
    id: 'penyebab',
    dur: 3,
    vo: 'Empat, penyebab: kenapa ini bisa terjadi?',
    keywords: ['penyebab', 'kenapa'],
  },
  {
    id: 'perbaikan',
    dur: 4,
    vo: 'Lima, perbaikan: apa yang sudah kamu lakukan untuk membereskannya.',
    keywords: ['perbaikan', 'membereskannya'],
  },
  {
    id: 'pencegahan',
    dur: 5,
    vo: 'Enam, pencegahan: biasanya membuat SOP dan sosialisasi ke karyawan.',
    keywords: ['pencegahan', 'SOP', 'sosialisasi'],
  },
  {
    id: 'timeline-pic',
    dur: 5,
    vo: 'Tujuh, target tanggal selesai. Delapan, siapa penanggung jawabnya.',
    keywords: ['tanggal', 'selesai', 'penanggung', 'jawabnya'],
  },
  {
    id: 'bukti',
    dur: 4,
    vo: 'Sembilan, lampirkan bukti: foto dan dokumen pendukung.',
    keywords: ['bukti', 'foto', 'dokumen'],
  },
  {
    id: 'cta',
    dur: 5,
    vo: 'Simpan video ini, dan share ke rekan apoteker yang baru disidak!',
    keywords: ['Simpan', 'share'],
  },
  {
    id: 'promo',
    dur: 9,
    // Isi dengan kalimat VO terakhir persis seperti di vo.mp3 supaya subtitle-nya muncul.
    vo: '',
    keywords: ['lancar,', 'Apotek', 'Digital.', 'otomatis.', 'gratis'],
  },
];

/** Teks hook & langkah */
export const HOOK = {
  eyebrow: 'TUTORIAL CAPA UNTUK APOTEK',
  line1: 'Habis *disidak,* dapat surat ini?',
  line2: 'Ini cara membuat *CAPA*',
  letterTitle: 'SURAT TINDAK LANJUT',
};

/** Judul besar scene 2 */
export const STEPS_HEAD = {eyebrow: 'SEBELUM MULAI', headline: '*4 langkah* membuat CAPA'};

export const STEPS = [
  {title: 'Analisis Akar Masalah', en: 'Root Cause Analysis'},
  {title: 'Tindakan Perbaikan', en: 'Corrective Action'},
  {title: 'Tindakan Pencegahan', en: 'Preventive Action'},
  {title: 'Bukti Dukung', en: 'Evidence'},
];

/** Kop dokumen CAPA (format BPOM) yang tampil di layar komputer */
export const DOC = {
  fileName: 'Laporan-CAPA-Apotek.docx',
  title: 'LAPORAN CAPA',
  subtitle: 'Corrective Action & Preventive Action',
  fields: [
    ['Nama Sarana', 'Apotek ……………………'],
    ['Alamat', '……………………………………'],
    ['Tujuan Inspeksi', '……………………………………'],
    ['Tanggal Inspeksi', '……………………'],
  ] as [string, string][],
};

export type DocColumn = {
  key: string;
  /** judul kolom di tabel (sesuai format) */
  header: string;
  /** nomor kolom di format CAPA */
  kolom: number;
  /** lebar kolom di dokumen (px dokumen) */
  width: number;
  /** isi sel yang diketik. Baris baru = \n. "Label: isi" → label ditebalkan */
  value: string;
  /** bagian isi yang distabilo setelah diketik */
  highlight?: string;
  /** judul pendek (dipakai di label) */
  name?: string;
  /** judul besar di atas layar saat kolom ini dibahas (*kata* = diwarnai) */
  headline?: string;
  /** keterangan di panel bawah */
  desc?: string;
  /** tips di panel bawah (*kata* = diwarnai) */
  tip?: string;
  /** pilihan dropdown (kolom klasifikasi) */
  options?: string[];
  /** file lampiran (kolom bukti) */
  files?: string[];
};

/** 11 kolom sesuai format CAPA. Kolom dengan `desc` = dibahas di video (urut). */
export const DOC_COLUMNS: DocColumn[] = [
  {key: 'no', header: 'No', kolom: 1, width: 64, value: '1'},
  {
    key: 'temuan', headline: 'Tulis *temuan*', header: 'Temuan', kolom: 2, width: 210,
    value: 'Obat disimpan tidak sesuai suhu penyimpanan', highlight: 'tidak sesuai suhu',
    name: 'Temuan', desc: 'Diisi dengan temuan sesuai pemeriksaan', tip: 'Tulis *persis* seperti di surat',
  },
  {
    key: 'klasifikasi', headline: 'Pilih *klasifikasi*', header: 'Klasifikasi Temuan', kolom: 3, width: 165,
    value: 'Mayor', options: ['Minor', 'Mayor', 'Kritis'],
    name: 'Klasifikasi', desc: 'Diisi dengan kriteria pelanggaran', tip: 'Minor / *Mayor* / Kritis — ikuti surat',
  },
  {
    key: 'gap', headline: 'Buat *GAP analysis*', header: 'GAP Analysis', kolom: 4, width: 270,
    value: 'Seharusnya: obat disimpan sesuai suhu pada label.\nFaktanya: obat disimpan di rak biasa.',
    name: 'Analisis', desc: 'Diisi dengan analisis masalah', tip: 'Bandingkan *seharusnya* vs *faktanya*',
  },
  {
    key: 'penyebab', headline: 'Cari *penyebab*', header: 'Penyebab', kolom: 5, width: 200,
    value: 'Belum ada SOP penyimpanan; karyawan belum paham.', highlight: 'Belum ada SOP',
    name: 'Penyebab', desc: 'Diisi dengan penyebab terjadinya masalah', tip: '*Kenapa* ini bisa terjadi?',
  },
  {
    key: 'perbaikan', headline: 'Isi *perbaikan*', header: 'Corrective Action (Perbaikan)', kolom: 6, width: 220,
    value: 'Obat dipindahkan ke tempat penyimpanan sesuai suhu.',
    name: 'Perbaikan', desc: 'Diisi dengan tindakan perbaikan yang dilakukan', tip: 'Apa yang sudah *dibereskan*',
  },
  {
    key: 'pencegahan', headline: 'Isi *pencegahan*', header: 'Preventive Action (Pencegahan)', kolom: 7, width: 240,
    value: 'Membuat SOP penyimpanan, sosialisasi ke karyawan, dan cek suhu harian.',
    name: 'Pencegahan', desc: 'Diisi dengan tindakan pencegahan yang dilakukan', tip: 'Supaya *tidak terulang*',
  },
  {
    key: 'timeline', headline: 'Tentukan *time line*', header: 'Time Line', kolom: 8, width: 135,
    value: '15 Januari',
    name: 'Time Line', desc: 'Diisi dengan waktu penyelesaian', tip: 'Target *tanggal selesai*',
  },
  {
    key: 'pic', headline: 'Tentukan *PIC*', header: 'PIC (Person in Charge)', kolom: 9, width: 175,
    value: 'Apoteker Penanggung Jawab',
    name: 'PIC', desc: 'Diisi dengan personil yang bertanggung jawab', tip: '*Siapa* penanggung jawabnya',
  },
  {
    key: 'bukti', headline: 'Lampirkan *bukti*', header: 'Bukti Perbaikan', kolom: 10, width: 200,
    value: 'Foto, SOP, kartu suhu (terlampir)', files: ['Foto.jpg', 'SOP.pdf', 'Kartu-suhu.pdf'],
    name: 'Bukti', desc: 'Diisi dengan bukti perbaikan (lampiran)', tip: 'Lampirkan *foto & dokumen*',
  },
  {key: 'evaluasi', header: 'Evaluasi (Open/Close)', kolom: 11, width: 121, value: ''},
];

/** Panel keterangan saat pembuka scene 3 */
export const DOC_INTRO = {eyebrow: 'FORMAT CAPA · 11 KOLOM', headline: 'Cara isi *laporan CAPA*', name: 'Contoh Pengisian CAPA', desc: 'Format laporan CAPA: 11 kolom', tip: 'Kita isi *satu per satu*'};

/** Scene CTA aplikasi (gambar di public/cta/) */
export const PROMO = {
  eyebrow: 'APLIKASI APOTEK DIGITAL',
  headline: 'Sidak lancar pakai *Apotek Digital*',
  features: ['Notifikasi produk ED', 'Laporan otomatis', 'Kartu stok otomatis', 'Arsip SP & faktur', 'Lapor SIPNAP lebih mudah'],
  button: 'Coba gratis sekarang',
  contact: 'WhatsApp 0895-0877-3941',
  /** posisi end card (logo) di dalam scene promo, 0..1 */
  endCardAt: 0.66,
};

export const CTA = {
  eyebrow: 'SELESAI',
  text: '*Simpan* sebelum sidak berikutnya!',
  share: 'Share ke rekan apoteker',
  endTagline: 'Siap menghadapi sidak berikutnya',
};
