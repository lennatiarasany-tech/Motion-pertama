import React from 'react';
import {useCurrentFrame} from 'remotion';

/** Admin gudang dilihat dari belakang: bahu, kepala, dua tangan yang sedang mengetik. */
const hand = (cx: number, cy: number, flip: boolean, rot: number, f: number, seed: number) => {
  const sk = '#d39b74', sd = '#b67f5b';
  let g = `<g transform="translate(${cx} ${cy}) scale(${flip ? -1 : 1} .55) rotate(${rot})">`;
  const fx = [-40, -14, 12, 36], fl = [72, 86, 82, 64];
  fx.forEach((x, i) => {
    // jari bergantian terangkat → efek mengetik
    const ph = Math.sin(f * 0.9 + i * 1.7 + seed * 2.1);
    const lift = ph > 0.55 ? -22 * (ph - 0.55) / 0.45 : 0;
    g += `<rect x="${x - 12}" y="${-40 - fl[i] + lift}" width="26" height="${fl[i] + 30}" rx="13" fill="${sk}" stroke="${sd}" stroke-width="2"/><rect x="${x - 7}" y="${-40 - fl[i] + lift + 6}" width="16" height="12" rx="6" fill="#ecc3a6"/>`;
  });
  g += `<path d="M-62 -10 Q-90 20 -78 50 L-50 40 Z" fill="${sk}" stroke="${sd}" stroke-width="2"/>`;
  g += `<path d="M-62 -40 Q0 -60 58 -40 L66 40 Q0 70 -60 40 Z" fill="${sk}" stroke="${sd}" stroke-width="2"/>`;
  g += `<path d="M-40 -32 Q0 -42 40 -32" stroke="${sd}" stroke-width="3" fill="none" opacity=".6"/>`;
  return g + '</g>';
};

export const Person: React.FC<{
  hl: [number, number]; hr: [number, number]; rl?: number; rr?: number;
  lx: number; rx: number; sx: number; sy: number; hw?: number; blur?: number; typing?: boolean;
}> = ({hl, hr, rl = -10, rr = -10, lx, rx, sx, sy, hw = 150, blur = 5, typing = true}) => {
  const f0 = useCurrentFrame();
  const f = typing ? f0 : 0;
  const bob = typing ? Math.sin(f0 * 0.7) * 3 : 0;
  const navy = '#22384a', navy2 = '#1a2c3b';
  const HL = [hl[0], hl[1] + bob], HR = [hr[0], hr[1] - bob];
  let s = `<defs><filter id="pbl"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>`;
  s += `<path d="M${lx - 70} 1920 L${lx - 40} 1920 L${HL[0] + 40} ${HL[1] + 50} L${HL[0] - 55} ${HL[1] + 40} Z" fill="${navy}"/>`;
  s += `<path d="M${rx + 40} 1920 L${rx + 70} 1920 L${HR[0] + 55} ${HR[1] + 40} L${HR[0] - 40} ${HR[1] + 50} Z" fill="${navy}"/>`;
  s += `<rect x="${HL[0] - 62}" y="${HL[1] + 30}" width="118" height="36" rx="14" fill="${navy2}" transform="rotate(${rl} ${HL[0]} ${HL[1] + 48})"/>`;
  s += `<rect x="${HR[0] - 56}" y="${HR[1] + 30}" width="118" height="36" rx="14" fill="${navy2}" transform="rotate(${rr} ${HR[0]} ${HR[1] + 48})"/>`;
  s += hand(HL[0], HL[1], false, rl, f, 0) + hand(HR[0], HR[1], true, rr, f, 1);
  if (typing) {
    const o = 0.4 + 0.4 * Math.abs(Math.sin(f0 * 0.5));
    s += `<g stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="${o}"><path d="M${HL[0] - 40} ${HL[1] - 100} l-14 -16M${HL[0] - 12} ${HL[1] - 110} l0 -20M${HR[0] + 30} ${HR[1] - 100} l14 -16"/></g>`;
  }
  s += `<g filter="url(#pbl)"><path d="M${sx - 460} 1920 Q${sx - 420} ${sy} ${sx} ${sy - 20} Q${sx + 420} ${sy} ${sx + 460} 1920 Z" fill="${navy2}"/>
      <rect x="${sx - 60}" y="${sy - 120}" width="120" height="140" fill="#9c6c4e"/>
      <ellipse cx="${sx}" cy="${sy - 230}" rx="${hw}" ry="${hw * 1.18}" fill="#1b1512"/>
      <ellipse cx="${sx - hw + 6}" cy="${sy - 210}" rx="18" ry="34" fill="#b67f5b"/>
      <text x="${sx}" y="${sy + 150}" font-family="sans-serif" font-weight="700" font-size="44" fill="#F08A5D" text-anchor="middle" opacity=".8">GUDANG</text></g>`;
  return <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920} dangerouslySetInnerHTML={{__html: s}} />;
};
