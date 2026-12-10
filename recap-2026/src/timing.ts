// ============================================================
// SEMUA DURASI DI SINI (dalam frame, 30 fps → 30 frame = 1 detik)
// Geser angka di sini untuk mengubah timing tanpa menyentuh animasi.
// ============================================================

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;

export const sec = (s: number) => Math.round(s * FPS);

// Durasi tiap scene
export const SCENES = {
  scene1Map: sec(12),
  scene2Testimoni: sec(13),
  scene3Fitur: sec(15),
  scene4Event: sec(15),
  scene5Rating: sec(13),
  scene6Ekosistem: sec(10),
  scene7Penutup: sec(7),
} as const;

export type SceneKey = keyof typeof SCENES;
export const SCENE_ORDER: SceneKey[] = [
  'scene1Map',
  'scene2Testimoni',
  'scene3Fitur',
  'scene5Rating',
  'scene4Event',
  'scene6Ekosistem',
  'scene7Penutup',
];

export const TOTAL_FRAMES = SCENE_ORDER.reduce((a, k) => a + SCENES[k], 0);

// Frame awal tiap scene (dihitung otomatis)
export const SCENE_START: Record<SceneKey, number> = (() => {
  let acc = 0;
  const out = {} as Record<SceneKey, number>;
  for (const k of SCENE_ORDER) {
    out[k] = acc;
    acc += SCENES[k];
  }
  return out;
})();

// Fade masuk/keluar di setiap batas scene
export const SCENE_FADE = 8;

// ---------- Detail internal per scene (relatif terhadap awal scene) ----------

export const S1 = {
  startZoom: 2.6, // zoom awal seluruh layar (relatif ke peta penuh)
  zoomOutStart: 12,
  zoomOutDur: 90,
  firstPin: 78, // pin pertama jatuh
  pinStagger: 4, // jeda antar pin ("tung tung tung"), 4 frame ≈ 0,13 dtk
  glowStart: 90, // peta berubah teal
  glowDur: 120,
  yearIn: 4, // "2026" besar muncul di awal
  yearShrink: 48, // "2026" mengecil & naik ke atas judul
  headerIn: 40, // siluet putih turun dari atas
  headerDur: 35,
  headlineIn: 62, // kata-kata judul muncul (detik ke-2)
  counterDur: 60, // angka 0 → 2000+
  sublineIn: 100,
  usingIn: 128, // baris "menggunakan Digikes · part of Apotek Digital"
};

export const S2 = {
  scrollReveal: 18, // rekaman video mitra terbuka melingkar dari tengah
  hazeIn: 6, // siluet biru transparan turun dari atas
  textIn: 14, // "Kami berkembang bersama, dan ini kata mereka"
  introEnd: 120, // cuplikan pertama mulai membesar dari tengah
  firstClipGrow: 18,
  clipDur: 90, // durasi tiap cuplikan (3 dtk) → 120 + 3 × 90 = 390 frame (13 dtk)
  clipTransition: 8,
};

export const S3 = {
  titleIn: 8, // "Puluhan fitur baru diluncurkan" di siluet putih atas
  laptopIn: 10,
  zoomStart: 40,
  zoomDur: 55,
  firstBubble: 105,
  bubbleStep: 32,
};

export const S4 = {
  titleIn: 6, // judul di siluet putih atas
  firstStrip: 40,
  stripStagger: 36, // ±1,2 dtk
  stripIn: 22,
};

export const S5 = {
  titleIn: 6,
  phone1In: 20, // HP Play Store masuk
  phoneSwap: 175, // HP Play Store keluar, HP App Store masuk
  swapDur: 22,
  phone2Out: 290,
  highlightDur: 44,
  highlights1: [55, 110], // highlight ulasan di HP Play Store
  highlights2: [215], // highlight ulasan di HP App Store
  cardsIn: 300, // kartu rating
};

export const S6 = {
  titleIn: 6,
  logoIn: 30,
  firstBranch: 60,
  branchStagger: 18,
  lineDur: 25,
};

export const S7 = {
  flipStart: 25,
  flipDur: 24,
  ctaIn: 75,
  ctaStep: 22,
  footerIn: 120,
};
