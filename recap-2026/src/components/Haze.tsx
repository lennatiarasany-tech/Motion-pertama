import React from 'react';

/** Siluet putih lembut yang turun dari atas layar. progress 0 → 1. */
export const Haze: React.FC<{progress: number; height?: number}> = ({progress, height = 1150}) => (
  <div
    style={{
      position: 'absolute',
      left: -200,
      right: -200,
      top: -250,
      height,
      background:
        'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 28%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.55) 58%, rgba(255,255,255,0.22) 74%, rgba(255,255,255,0) 100%)',
      filter: 'blur(40px)',
      opacity: progress,
      transform: `translateY(${(1 - progress) * -450}px)`,
      pointerEvents: 'none',
    }}
  />
);
