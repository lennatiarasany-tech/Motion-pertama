import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

// Font Ubuntu (Google Fonts) disimpan lokal di public/fonts supaya render bisa jalan tanpa internet.
// Alternatif online: import {loadFont} from '@remotion/google-fonts/Ubuntu';
//                    loadFont('normal', {weights: ['400','500','700'], subsets: ['latin']});
export const UBUNTU = 'Ubuntu';
(['400', '500', '700'] as const).forEach((w) => {
  loadFont({family: UBUNTU, url: staticFile(`fonts/ubuntu-latin-${w}-normal.woff2`), weight: w});
});

export const FONT = `${UBUNTU}, 'Noto Color Emoji', sans-serif`;
