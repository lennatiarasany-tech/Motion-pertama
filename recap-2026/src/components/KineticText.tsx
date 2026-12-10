import React from 'react';
import {useCurrentFrame} from 'remotion';
import {interpolate} from 'remotion';
import {FONT} from '../theme';
import {pop, clamp} from './anim';

type Props = {
  text: string;
  start: number;
  fontSize?: number;
  color?: string;
  wordStagger?: number;
  style?: React.CSSProperties;
  align?: 'center' | 'left';
  /** kata yang diberi warna aksen (biru) */
  highlight?: string[];
  highlightColor?: string;
};

/** Teks kinetik: kata demi kata muncul (spring naik + fade). */
export const KineticText: React.FC<Props> = ({
  text,
  start,
  fontSize = 72,
  color = '#fff',
  wordStagger = 4,
  style,
  align = 'center',
  highlight = [],
  highlightColor = '#3064D1',
}) => {
  const frame = useCurrentFrame();
  const words = text.split(' ');
  return (
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 700,
        fontSize,
        lineHeight: 1.15,
        color,
        textAlign: align,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: fontSize * 0.28,
        letterSpacing: -0.5,
        ...style,
      }}
    >
      {words.map((w, i) => {
        const p = pop(frame, start + i * wordStagger, {damping: 14, stiffness: 140});
        const o = interpolate(frame - (start + i * wordStagger), [0, 6], [0, 1], clamp);
        return (
          <span key={i} style={{display: 'inline-block', color: highlight.includes(w) ? highlightColor : undefined, opacity: o, transform: `translateY(${(1 - p) * 40}px) scale(${0.85 + 0.15 * p})`}}>
            {w}
          </span>
        );
      })}
    </div>
  );
};
