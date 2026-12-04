import React from 'react';
import {Composition} from 'remotion';
import {DigikesVideo} from './Video';
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from './timing';

export const RemotionRoot: React.FC = () => (
  <Composition id="DigikesOmzetSales" component={DigikesVideo} durationInFrames={TOTAL_FRAMES} fps={FPS} width={WIDTH} height={HEIGHT} />
);
