import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp} from '../lib/anim';

/** Kursor + ripple saat "klik" (posisi dalam koordinat layar) */
export const Cursor: React.FC<{x: number; y: number; taps: number[]; opacity?: number; color?: string}> = ({x, y, taps, opacity = 1, color = '#FFC845'}) => {
  const f = useCurrentFrame();
  let press = 1;
  const rings: React.ReactNode[] = [];
  taps.forEach((t, i) => {
    const d = f - t;
    if (d >= -3 && d <= 3) press = Math.min(press, 0.82 + 0.06 * Math.abs(d));
    if (d >= 0 && d < 22) {
      [0, 5].forEach((off, k) => {
        const dd = d - off;
        if (dd < 0) return;
        const p = interpolate(dd, [0, 17], [0, 1], clamp);
        const size = 40 + p * 150;
        rings.push(
          <div key={`${i}-${k}`} style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, borderRadius: '50%',
            border: `${6 - p * 3}px solid ${color}`, background: k === 0 ? `${color}33` : 'transparent', opacity: (1 - p) * opacity}} />,
        );
      });
    }
  });
  return (
    <>
      {rings}
      <svg style={{position: 'absolute', left: x - 6, top: y - 4, width: 70, height: 90, opacity, transform: `scale(${press})`, transformOrigin: '6px 4px',
        filter: 'drop-shadow(0 6px 8px rgba(21,44,60,.35))'}} viewBox="0 0 28 36">
        <path d="M2 2 L2 30 L9 23 L14 34 L19 32 L14 21 L24 21 Z" fill="#fff" stroke="#152c3c" strokeWidth={2.4} strokeLinejoin="round" />
      </svg>
    </>
  );
};
