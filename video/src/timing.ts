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
  {teks: 'Owner PBF, masih hitung omzet sales pakai VLOOKUP?', dari: 0.05, sampai: 3.45, mulai: 0.2},
  {teks: 'Sales banyak, rekapnya bisa berhari-hari.', dari: 3.68, sampai: 5.5, mulai: 3.7},
  {teks: 'Tapi sekarang...', dari: 5.74, sampai: 7.5, mulai: 7.6},
  {teks: 'cukup buka Digikes Supplier.', dari: 7.82, sampai: 10.72, mulai: 9.3},
  {teks: 'Masuk Laporan Penjualan,', dari: 11.0, sampai: 12.52, mulai: 12.1},
  {teks: 'pilih data per sales,', dari: 12.66, sampai: 13.94, mulai: 13.75},
  {teks: 'lalu atur tanggalnya.', dari: 14.02, sampai: 15.55, mulai: 16.1},
  {teks: 'Omzet tiap sales langsung muncul!', dari: 15.8, sampai: 17.85, mulai: 18.6},
  {teks: 'Otomatis, langsung ketahuan siapa yang paling tinggi.', dari: 17.98, sampai: 21.05, mulai: 20.8},
  {teks: 'Coba Digikes Supplier sekarang juga!', dari: 21.24, sampai: 23.45, mulai: 24.1},
];
