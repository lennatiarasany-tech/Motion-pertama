import React, {useMemo} from 'react';
import {useCurrentFrame} from 'remotion';
import {rng} from '../lib/anim';

const COLS = ['#33ae6d', '#FFC845', '#F08A5D', '#1166d8', '#0aa599'];
/** Confetti meledak dari satu titik (deterministik) */
export const Confetti: React.FC<{x: number; y: number; start: number; count?: number; seed?: number}> = ({x, y, start, count = 46, seed = 9}) => {
  const f = useCurrentFrame() - start;
  const parts = useMemo(() => {
    const r = rng(seed);
    return Array.from({length: count}, (_, i) => {
      const a = -Math.PI / 2 + (r() - 0.5) * Math.PI * 1.3;
      const v = 14 + r() * 22;
      return {vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: 10 + r() * 12, h: 6 + r() * 10, c: COLS[i % 5], rot: r() * 360, vr: (r() - 0.5) * 30};
    });
  }, [count, seed]);
  if (f < 0 || f > 60) return null;
  return (
    <>
      {parts.map((p, i) => {
        const t = f;
        const px = x + p.vx * t * 0.9;
        const py = y + p.vy * t + 0.9 * t * t;
        return <div key={i} style={{position: 'absolute', left: px, top: py, width: p.w, height: p.h, background: p.c, borderRadius: 3,
          transform: `rotate(${p.rot + p.vr * t}deg)`, opacity: Math.max(0, 1 - t / 60)}} />;
      })}
    </>
  );
};
