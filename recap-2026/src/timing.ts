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
  'scene4Event',
  'scene5Rating',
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
  headerIn: 50, // siluet putih turun dari atas
  headerDur: 35,
  headlineIn: 60, // kata-kata judul muncul (detik ke-2)
  counterDur: 60, // angka 0 → 2000+
  sublineIn: 100,
};

export const S2 = {
  scrollReveal: 18, // rekaman scrolling terbuka melingkar dari tengah
  titleIn: 8, // judul kuning muncul kata per kata
  introEnd: 120, // cuplikan pertama mulai membesar dari tengah
  firstClipGrow: 18,
  clipDur: 90, // durasi tiap cuplikan (3 dtk) → 120 + 3 × 90 = 390 frame (13 dtk)
  clipTransition: 8,
};

export const S3 = {
  laptopIn: 0,
  zoomStart: 30,
  zoomDur: 55,
  firstBubble: 100,
  bubbleStep: 30,
  outroStart: 320, // balon hilang, siluet putih + teks penutup
};

export const S4 = {
  firstStrip: 10,
  stripStagger: 30, // ±1 dtk
  stripIn: 20,
  counterDelay: 10,
  counterDur: 40,
  outroStart: 260, // siluet putih + teks penutup
};

export const S5 = {
  phoneIn: 0,
  highlights: [40, 100, 160], // frame mulai highlight ulasan 1–3
  highlightDur: 46,
  phoneOut: 220,
  cardsIn: 236,
  textIn: 270, // siluet putih + teks penutup
};

export const S6 = {
  logoIn: 5,
  activeIconsIn: 30,
  activeLinesIn: 45,
  soonIconsIn: 95,
  soonLinesIn: 110,
  lineDur: 35,
  textIn: 170,
};

export const S7 = {
  flipStart: 25,
  flipDur: 24,
  ctaIn: 75,
  ctaStep: 22,
  footerIn: 120,
};
