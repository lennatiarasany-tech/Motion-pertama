import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease, pop} from './anim';
import {COLORS, FONT, FONT_SCRIPT, HARD_SHADOW} from '../theme';

type Props = {
  title: string;
  script?: string;
  start: number;
  size?: number;
  wordStep?: number;
  width?: number;
};

/** Judul gaya Reels: kuning kapital tebal + bayangan tegas, tulisan tangan putih di bawahnya. */
export const ReelsTitle: React.FC<Props> = ({title, script, start, size = 128, wordStep = 7, width = 860}) => {
  const frame = useCurrentFrame();
  const words = title.split(' ');
  const scriptStart = start + words.length * wordStep + 4;
  const write = ease(frame, [scriptStart, scriptStart + 22], [0, 1], Easing.inOut(Easing.quad));
  return (
    <div style={{width, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: size * 0.22,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: size,
          lineHeight: 0.98,
          letterSpacing: -2,
          color: COLORS.yellow,
          textShadow: HARD_SHADOW,
          textAlign: 'center',
        }}
      >
        {words.map((w, i) => {
          const st = start + i * wordStep;
          const p = pop(frame, st, {damping: 11, stiffness: 200});
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                opacity: interpolate(frame, [st, st + 3], [0, 1], clamp),
                transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
      {script ? (
        <div
          style={{
            marginTop: size * 0.14,
            fontFamily: FONT_SCRIPT,
            fontSize: size * 0.66,
            color: '#FFFFFF',
            textShadow: '3px 3px 0 #2A1E10, 0 8px 20px rgba(0,0,0,0.5)',
            clipPath: `inset(-20% ${(1 - write) * 100}% -20% -5%)`,
            transform: `rotate(-3deg) translateY(${(1 - write) * 8}px)`,
            whiteSpace: 'nowrap',
          }}
        >
          {script}
        </div>
      ) : null}
    </div>
  );
};
