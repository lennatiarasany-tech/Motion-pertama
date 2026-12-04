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
