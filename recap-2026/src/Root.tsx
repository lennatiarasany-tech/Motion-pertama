import React from 'react';
import {Composition} from 'remotion';
import {Recap2026, Recap2026Props} from './Recap2026';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timing';

const defaultProps: Recap2026Props = {
  showVO: true,
  showSafeZone: true,
  showDebug: true,
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Recap2026"
      component={Recap2026}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={defaultProps}
    />
    {/* Versi bersih tanpa overlay (untuk review gerakan saja) */}
    <Composition
      id="Recap2026-Clean"
      component={Recap2026}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
      defaultProps={{showVO: false, showSafeZone: false, showDebug: false}}
    />
  </>
);
