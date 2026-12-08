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
  scene1Map: sec(12), //  0–12 dtk
  scene2Testimoni: sec(13), // 12–25 dtk
  scene3Fitur: sec(15), // 25–40 dtk
  scene4Event: sec(15), // 40–55 dtk
  scene5Rating: sec(13), // 55–68 dtk
  scene6Ekosistem: sec(10), // 68–78 dtk
  scene7Penutup: sec(7), // 78–85 dtk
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
  photoStagger: 6, // jeda mulai antar foto (0,2 dtk)
  photoAnim: 9, // durasi animasi tiap foto (0,3 dtk)
  gridHold: 12, // diam sebentar setelah foto terakhir
  clipTransition: 8, // transisi cepat antar cuplikan
  // durasi tiap cuplikan dihitung otomatis dari sisa durasi scene
};

export const S3 = {
  laptopIn: 0,
  zoomStart: 35,
  zoomDur: 55,
  firstBubble: 110,
  bubbleStep: 28,
  outroStart: 320, // balon hilang, teks penutup muncul
};

export const S4 = {
  firstStrip: 10,
  stripStagger: 30, // ±1 dtk
  stripIn: 20,
  counterDelay: 10,
  counterDur: 40,
  outroStart: 270, // teks penutup muncul
};

export const S5 = {
  phoneIn: 0,
  highlights: [40, 100, 160], // frame mulai highlight ulasan 1–3
  highlightDur: 46,
  phoneOut: 225,
  cardsIn: 240,
  textIn: 290,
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
