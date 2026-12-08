import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Font Ubuntu disimpan lokal di public/fonts (tidak butuh internet saat render)
const FAMILY = 'Ubuntu';
for (const weight of ['300', '400', '500', '700']) {
  loadFont({family: FAMILY, url: staticFile(`fonts/Ubuntu-${weight}.woff2`), weight});
}

export const FONT = `'${FAMILY}', system-ui, sans-serif`;

// Font tulisan tangan (aksen, seperti subjudul di konten Reels)
loadFont({family: 'Caveat Brush', url: staticFile('fonts/CaveatBrush-400.woff2'), weight: '400'});
export const FONT_SCRIPT = `'Caveat Brush', cursive`;

export const COLORS = {
  blue: '#3064D1',
  teal: '#4BA299',
  navy: '#1B2B3B', // latar utama
  darkBlue: '#2C59AE',
  green: '#5BAC72',
  orange: '#F28C28',
  pinRed: '#E5373A', // tag lokasi di peta
  yellow: '#F2D35B', // judul besar di atas video (gaya Reels)
  purple: '#6B5BD6', // balon "kebutuhan mitra"
  white: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.65)',
  mapIdle: '#5D7189', // abu-abu kebiruan (latar gelap)
  mapIdleLight: '#A3B6CE', // abu-abu kebiruan (latar terang)
  paper: '#F7FAFD', // latar putih adegan terang
  skyTop: '#E4EEFB', // latar biru muda (atas)
  skyBottom: '#BCD3F2', // latar biru muda (bawah)
  gridLine: 'rgba(48,100,209,0.09)',
  placeholder: '#56606B',
  placeholderStroke: '#8A949E',
  card: 'rgba(255,255,255,0.08)',
};

// Safe zone: 20% bawah & 12% kanan
export const SAFE = {
  bottom: 0.2,
  right: 0.12,
  // batas area aman (px, untuk 1080×1920)
  maxY: 1920 * 0.8, // 1536
  maxX: 1080 * 0.88, // 950
  // titik tengah area aman horizontal (untuk teks penting)
  centerX: (1080 * 0.88) / 2 + 40, // ±515
};

// Latar biru muda bergradasi (gaya adegan terang)
export const SKY_BG = `linear-gradient(to bottom, ${COLORS.skyTop} 0%, ${COLORS.skyBottom} 100%)`;
