import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {SCENES, SCENE_ORDER, SCENE_START} from '../timing';
import {VO} from '../data';
import {FONT} from '../theme';

/** Caption teks VO di bagian atas layar (pengganti audio sementara). */
export const VOCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const key = [...SCENE_ORDER].reverse().find((k) => frame >= SCENE_START[k]) ?? SCENE_ORDER[0];
  const local = frame - SCENE_START[key];
  const opacity = interpolate(local, [0, 10, SCENES[key] - 8, SCENES[key]], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 800}}>
      <div
        style={{
          position: 'absolute',
          top: 64,
          left: 60,
          width: 830,
          padding: '12px 20px',
          borderRadius: 14,
          background: 'rgba(0,0,0,0.45)',
          color: 'rgba(255,255,255,0.92)',
          fontFamily: FONT,
          fontSize: 26,
          lineHeight: 1.35,
          fontStyle: 'italic',
          opacity,
          boxSizing: 'border-box',
        }}
      >
        <span style={{fontStyle: 'normal', fontWeight: 800, color: '#FFD27A', marginRight: 10}}>VO</span>
        {VO[key]}
      </div>
    </AbsoluteFill>
  );
};
