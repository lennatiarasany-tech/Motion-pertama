import React from 'react';
import {AbsoluteFill} from 'remotion';
import {COLORS, SKY_BG} from '../theme';

/** Latar biru muda + garis kotak halus (gaya adegan terang). `drift` menggeser grid pelan. */
export const SkyGrid: React.FC<{drift?: number; size?: number}> = ({drift = 0, size = 64}) => (
  <>
    <AbsoluteFill style={{background: SKY_BG}} />
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(${COLORS.gridLine} 2px, transparent 2px), linear-gradient(90deg, ${COLORS.gridLine} 2px, transparent 2px)`,
        backgroundSize: `${size}px ${size}px`,
        backgroundPosition: `${-drift * 0.25}px ${-drift * 0.4}px`,
      }}
    />
  </>
);
