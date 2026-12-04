import {Easing} from 'remotion';

// ====== WARNA ======
export const C = {
  // brand
  biru: '#1166d8',
  teal: '#0aa599',
  navy: '#152c3c',
  biruTua: '#185ab1',
  hijau: '#33ae6d',
  // pendukung
  oranye: '#F08A5D',
  kuning: '#FFC845',
  merah: '#E5484D',
  bg: '#F4F8FD',
  putih: '#FFFFFF',
  // UI aplikasi Digikes
  appBiru: '#1d5fd2',
} as const;

// Kelopak logo digikes (urutan muncul: hijau, teal, biru terang, biru tua)
export const KELOPAK = ['#5bac74', '#4ba299', '#3064d1', '#2c59ac'] as const;
export const GRADIEN_CTA = 'linear-gradient(180deg, #E8F2FD 0%, #FFFFFF 100%)';

export const GRADIEN_HERO = `linear-gradient(150deg, ${C.biru} 0%, #1278d0 40%, ${C.teal} 100%)`;

// ====== SAFE ZONE TikTok/Reels (px) ======
export const SAFE = {top: 220, bottom: 420, right: 120, left: 60};

// ====== GERAK ======
export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const SPRING = {damping: 16, stiffness: 140, mass: 0.9};
export const SPRING_BOUNCE = {damping: 14, stiffness: 180, mass: 0.8};

export const FONT_FAMILY_FALLBACK = "'Noto Color Emoji', sans-serif";
