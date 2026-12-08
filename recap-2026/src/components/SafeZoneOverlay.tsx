import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT, SAFE} from '../theme';

const line = '4px dashed rgba(255,40,40,0.9)';

export const SafeZoneOverlay: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', zIndex: 900}}>
    {/* 20% bawah */}
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: `${SAFE.bottom * 100}%`,
        borderTop: line,
        background: 'rgba(255,0,0,0.07)',
      }}
    />
    {/* 12% kanan */}
    <div
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        bottom: 0,
        width: `${SAFE.right * 100}%`,
        borderLeft: line,
        background: 'rgba(255,0,0,0.07)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 20,
        bottom: `calc(${SAFE.bottom * 100}% + 10px)`,
        color: 'rgba(255,80,80,0.95)',
        fontFamily: FONT,
        fontSize: 22,
        fontWeight: 700,
      }}
    >
      SAFE ZONE
    </div>
  </AbsoluteFill>
);
