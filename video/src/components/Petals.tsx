import React from 'react';
import {KELOPAK} from '../theme';

// Bentuk kelopak logo digikes (kuadran kiri-atas, pusat di 0,0, ukuran 1). Diputar untuk 4 kuadran.
const PETAL = 'M0 0 C0 -0.45 -0.12 -0.9 -0.42 -1 L-0.86 -1 C-0.98 -1 -1 -0.94 -1 -0.82 L-1 -0.5 C-0.98 -0.18 -0.55 -0.02 0 0 Z';
// urutan: kiri-atas (hijau), kanan-atas (teal), kiri-bawah (biru terang), kanan-bawah (biru tua)
const XF = ['scale(1,1)', 'scale(-1,1)', 'scale(1,-1)', 'scale(-1,-1)'];

/** Empat kelopak; `p[i]` = progres 0..1 tiap kelopak (pop berurutan). */
export const Petals: React.FC<{size: number; cx: number; cy: number; p: number[]; gap?: number; style?: React.CSSProperties}> = ({size, cx, cy, p, gap = 0.04, style}) => (
  <svg style={{position: 'absolute', left: cx - size / 2, top: cy - size / 2, overflow: 'visible', ...style}} width={size} height={size} viewBox="-1 -1 2 2">
    {KELOPAK.map((c, i) => (
      <g key={i} transform={XF[i]}>
        <g transform={`translate(${-gap} ${-gap}) scale(${Math.max(0, p[i])})`}>
          <path d={PETAL} fill={c} />
        </g>
      </g>
    ))}
  </svg>
);
