import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, SCENE_ORDER, SCENE_START} from '../timing';
import {SCENE_LABELS} from '../data';

export const DebugLabel: React.FC = () => {
  const frame = useCurrentFrame();
  const key = [...SCENE_ORDER].reverse().find((k) => frame >= SCENE_START[k]) ?? SCENE_ORDER[0];
  const local = frame - SCENE_START[key];
  return (
    <AbsoluteFill style={{pointerEvents: 'none', zIndex: 1000}}>
      <div
        style={{
          position: 'absolute',
          top: 12,
          left: 12,
          padding: '6px 12px',
          background: 'rgba(0,0,0,0.7)',
          color: '#7CFFB2',
          fontFamily: 'monospace',
          fontSize: 22,
          borderRadius: 6,
        }}
      >
        {SCENE_LABELS[key]} · f{frame} (lokal {local}) · {(frame / FPS).toFixed(2)}s
      </div>
    </AbsoluteFill>
  );
};
