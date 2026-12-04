import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Kata} from '../content';
import {ease, spr} from '../lib/anim';
import {SPRING_BOUNCE} from '../theme';

/** Teks kinetik: kata muncul satu per satu, kata kunci diberi blok warna yang tersapu kiri→kanan. */
export const Kinetic: React.FC<{
  words: Kata[];
  start: number;
  size: number;
  color?: string;
  stagger?: number;
  weight?: number;
  style?: React.CSSProperties;
  shadow?: string;
}> = ({words, start, size, color = '#152c3c', stagger = 4, weight = 700, style, shadow}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div style={{fontSize: size, fontWeight: weight, lineHeight: 1.1, letterSpacing: -1, color, ...style}}>
      {words.map((w, i) => {
        const s0 = start + i * stagger;
        const p = spr(f, s0, fps, SPRING_BOUNCE);
        const sweep = w.hl ? ease(f, s0 + 5, 10) : 0;
        const punch = w.hl ? 1 + 0.25 * Math.max(0, 1 - Math.abs(f - (s0 + 9)) / 7) * (f > s0 + 2 ? 1 : 0) : 1;
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              marginRight: '0.24em',
              position: 'relative',
              opacity: Math.min(1, p * 1.6),
              transform: `translateY(${(1 - p) * 0.55}em) scale(${(0.85 + 0.15 * p) * punch})`,
              color: w.color ?? color,
              textShadow: w.hl ? 'none' : shadow,
              zIndex: 0,
            }}
          >
            {w.hl ? (
              <span
                style={{
                  position: 'absolute',
                  left: '-0.12em',
                  top: '0.08em',
                  bottom: '0.0em',
                  width: `calc(${sweep * 100}% + ${sweep * 0.24}em)`,
                  background: w.hl,
                  borderRadius: 10,
                  zIndex: -1,
                }}
              />
            ) : null}
            {w.t}
          </span>
        );
      })}
    </div>
  );
};

/** Muncul sederhana (fade + naik) */
export const Rise: React.FC<{start: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number}> = ({
  start, children, style, dist = 30,
}) => {
  const f = useCurrentFrame();
  const p = ease(f, start, 14);
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dist}px)`, ...style}}>{children}</div>;
};
