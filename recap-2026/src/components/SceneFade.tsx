import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SCENE_FADE} from '../timing';
import {COLORS} from '../theme';

/** Wadah scene: latar (default navy) + fade singkat di awal & akhir scene. */
export const SceneFade: React.FC<{children: React.ReactNode; fadeIn?: boolean; fadeOut?: boolean; bg?: string}> = ({
  children,
  fadeIn = true,
  fadeOut = true,
  bg = COLORS.navy,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const a = fadeIn ? interpolate(frame, [0, SCENE_FADE], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 1;
  const b = fadeOut
    ? interpolate(frame, [durationInFrames - SCENE_FADE, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})
    : 1;
  return (
    <AbsoluteFill style={{background: bg}}>
      <AbsoluteFill style={{opacity: Math.min(a, b)}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
