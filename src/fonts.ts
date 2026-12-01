import {loadFont} from '@remotion/fonts';
import {staticFile} from 'remotion';

const weights = ['500', '600', '700', '800'] as const;

export const fontsReady = Promise.all(
  weights.map((w) =>
    loadFont({
      family: 'Poppins',
      url: staticFile(`fonts/poppins-latin-${w}-normal.woff2`),
      weight: w,
      format: 'woff2',
    }),
  ),
);
