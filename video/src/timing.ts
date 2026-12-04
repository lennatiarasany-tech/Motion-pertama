// ====== TIMING (frame @30fps) — ubah durasi di sini ======
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

// `from` = frame mulai, `dur` = durasi. Scene boleh tumpang tindih untuk transisi.
export const SCENE = {
  hook: {from: 0, dur: 92},          // 0:00–0:03
  problem: {from: 80, dur: 150},     // 0:02.7–0:06.7 (masuk dengan whip pan)
  transition: {from: 200, dur: 115}, // 0:06.7–0:10.5 (circle wipe → logo → laptop)
  tutorial: {from: 305, dur: 300},   // 0:10.2–0:20.2 (3 langkah + tabel)
  result: {from: 595, dur: 85},      // 0:19.8–0:22.7
  cta: {from: 670, dur: 115},        // 0:22.3–0:26.2 (tahan akhir >1 dtk)
} as const;

export const TOTAL_FRAMES = 785; // ±26,2 detik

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
  {teks: 'Owner PBF,', dari: 0.05, sampai: 0.98, mulai: 0.1},
  {teks: 'masih hitung omzet sales pakai VLOOKUP?', dari: 1.3, sampai: 3.45, mulai: 1.12},
  {teks: 'Sales', dari: 3.68, sampai: 4.07, mulai: 3.35},
  {teks: 'banyak, rekapnya', dari: 4.26, sampai: 5.48, mulai: 3.82},
  {teks: 'bisa berhari-hari.', dari: 5.77, sampai: 7.55, mulai: 5.12},
  {teks: 'Tapi sekarang...', dari: 7.8, sampai: 8.92, mulai: 6.97},
  {teks: 'cukup buka Digikes Supplier.', dari: 8.95, sampai: 10.75, mulai: 8.52},
  {teks: 'Masuk Laporan Penjualan,', dari: 11.0, sampai: 12.55, mulai: 10.57},
  {teks: 'pilih data per sales,', dari: 12.66, sampai: 13.97, mulai: 12.77},
  {teks: 'lalu atur tanggalnya.', dari: 14.02, sampai: 15.6, mulai: 15.27},
  {teks: 'Omzet tiap sales langsung muncul!', dari: 15.8, sampai: 17.9, mulai: 17.77},
  {teks: 'Otomatis, langsung ketahuan siapa yang paling tinggi.', dari: 17.98, sampai: 21.1, mulai: 19.97},
  {teks: 'Coba Digikes Supplier sekarang juga!', dari: 21.22, sampai: 23.5, mulai: 23.47},
];
