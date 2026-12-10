import React from 'react';

/** Siluet (default putih; bisa biru transparan) lembut yang turun dari atas layar. progress 0 → 1. */
export const Haze: React.FC<{progress: number; height?: number; rgb?: string; strength?: number}> = ({
  progress,
  height = 1150,
  rgb = '255,255,255',
  strength = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: -200,
      right: -200,
      top: -250,
      height,
      background:
        `linear-gradient(to bottom, ${[
          [1, 0],
          [1, 28],
          [0.88, 42],
          [0.55, 58],
          [0.22, 74],
          [0, 100],
        ]
          .map(([a, pos]) => `rgba(${rgb},${a * strength}) ${pos}%`)
          .join(', ')})`,
      filter: 'blur(40px)',
      opacity: progress,
      transform: `translateY(${(1 - progress) * -450}px)`,
      pointerEvents: 'none',
    }}
  />
);
