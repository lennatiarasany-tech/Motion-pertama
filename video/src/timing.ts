// ====== TIMING (frame @30fps) — ubah durasi di sini ======
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// `from` = frame mulai, `dur` = durasi. Scene boleh tumpang tindih untuk transisi.
export const SCENE = {
  hook: {from: 0, dur: 92},          // 0:00–0:03
  problem: {from: 80, dur: 175},     // 0:03–0:07.5 (masuk dengan whip pan)
  transition: {from: 225, dur: 115}, // 0:07.5–0:11 (pecah → circle wipe → logo → laptop)
  tutorial: {from: 330, dur: 300},   // 0:11–0:21 (3 langkah + tabel)
  result: {from: 620, dur: 85},      // 0:21–0:23.5
  cta: {from: 695, dur: 115},        // 0:23.5–0:27 (tahan akhir >1 dtk)
} as const;

export const TOTAL_FRAMES = 810; // 27 detik

// Timing di dalam scene Tutorial (frame lokal)
export const TUT = {
  step1: 0,
  step2: 75,
  step3: 150,
  table: 225,
  zoomRina: 262,
} as const;

// Transisi
export const TR = 10;

/** Potongan VO (detik di file public/vo.mp3) dan kapan diputar di video (detik).
 *  Kalau VO direkam ulang, sesuaikan `dari`/`sampai` dengan jeda tiap kalimat. */
export const VO_CLIPS: {teks: string; dari: number; sampai: number; mulai: number}[] = [
  {teks: 'Owner PBF, masih hitung omzet sales pakai VLOOKUP?', dari: 0.05, sampai: 3.5, mulai: 0.2},
  {teks: 'Sales banyak, rekapnya bisa berhari-hari.', dari: 3.68, sampai: 7.55, mulai: 3.5},
  {teks: 'Tapi sekarang...', dari: 7.8, sampai: 8.92, mulai: 7.8},
  {teks: 'cukup buka Digikes Supplier.', dari: 8.95, sampai: 10.75, mulai: 9.35},
  {teks: 'Masuk Laporan Penjualan,', dari: 11.0, sampai: 12.55, mulai: 11.4},
  {teks: 'pilih data per sales,', dari: 12.66, sampai: 13.97, mulai: 13.6},
  {teks: 'lalu atur tanggalnya.', dari: 14.02, sampai: 15.6, mulai: 16.1},
  {teks: 'Omzet tiap sales langsung muncul!', dari: 15.8, sampai: 17.9, mulai: 18.6},
  {teks: 'Otomatis, langsung ketahuan siapa yang paling tinggi.', dari: 17.98, sampai: 21.1, mulai: 20.8},
  {teks: 'Coba Digikes Supplier sekarang juga!', dari: 21.22, sampai: 23.5, mulai: 24.3},
];
