import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {APP, Kata, TEKS} from '../content';
import {LightBg} from '../components/Backgrounds';
import {DigikesApp, AW, AH, AppState, L} from '../components/DigikesApp';
import {Kinetic, Rise} from '../components/Kinetic';
import {Cursor} from '../components/Tap';
import {CaptionPill, StepPill, Sticker} from '../components/Ui';
import {clamp, ease, lerp, spr} from '../lib/anim';
import {C, EASE} from '../theme';

/* ====== Layar mockup (band monitor) ====== */
const BAND = {top: 600, h: 760, inset: 22};
const V = {x: 0, y: BAND.top + BAND.inset, w: 1080, h: BAND.h - BAND.inset * 2};

type Cam = {s: number; cx: number; cy: number};
const OUT: Cam = {s: 1080 / AW, cx: AW / 2, cy: AH / 2};

// Kamera: [frame, zoom, titik pusat di koordinat aplikasi]
const CAM: [number, Cam][] = [
  [0, OUT], [14, OUT],
  [34, {s: 2.1, cx: 150, cy: 812}], [66, {s: 2.1, cx: 150, cy: 812}],          // Langkah 1: menu Laporan Penjualan
  [88, {s: 2.0, cx: 430, cy: 412}], [134, {s: 2.0, cx: 430, cy: 412}],         // Langkah 2: Pilihan Data
  [152, {s: 1.9, cx: 1405, cy: 250}], [164, {s: 1.9, cx: 1405, cy: 250}],      // Langkah 3: Filter Tgl.
  [180, {s: 1.3, cx: 864, cy: 483}], [210, {s: 1.3, cx: 864, cy: 483}],        //   modal Pilih Tanggal
  [228, OUT], [262, OUT],                                                       // tabel muncul (zoom out)
  [278, {s: 1.6, cx: 640, cy: 364}], [298, {s: 1.6, cx: 1250, cy: 364}],       // zoom in + geser di baris Rina
];

const camAt = (f: number): Cam => {
  let i = 0;
  while (i < CAM.length - 1 && f > CAM[i + 1][0]) i++;
  if (i >= CAM.length - 1) return CAM[CAM.length - 1][1];
  const [f0, a] = CAM[i], [f1, b] = CAM[i + 1];
  const t = interpolate(f, [f0, f1], [0, 1], {...clamp, easing: EASE});
  return {s: lerp(a.s, b.s, t), cx: lerp(a.cx, b.cx, t), cy: lerp(a.cy, b.cy, t)};
};

const camXform = (c: Cam) => {
  let tx = V.w / 2 - c.cx * c.s, ty = V.h / 2 - c.cy * c.s;
  tx = Math.min(0, Math.max(V.w - AW * c.s, tx));
  ty = AH * c.s >= V.h ? Math.min(0, Math.max(V.h - AH * c.s, ty)) : (V.h - AH * c.s) / 2;
  return {tx, ty, s: c.s};
};

// Kursor: [frame, x, y] (koordinat aplikasi)
const CUR: [number, number, number][] = [
  [14, 900, 1000], [40, 150, 813], [50, 150, 813], [72, 330, 520], [90, 420, 247], [100, 420, 247], [112, 430, 542], [124, 430, 542],
  [146, 1250, 420], [158, 1400, 247], [166, 1400, 247], [174, 1105, 451], [178, 1105, 451], [192, 742, 631], [196, 742, 631], [202, 1100, 694], [222, 1100, 694],
];
const TAPS = [46, 94, 116, 160, 176, 192, 204];
const curAt = (f: number) => {
  let i = 0;
  while (i < CUR.length - 1 && f > CUR[i + 1][0]) i++;
  if (i >= CUR.length - 1) return {x: CUR[CUR.length - 1][1], y: CUR[CUR.length - 1][2]};
  const [f0, x0, y0] = CUR[i], [f1, x1, y1] = CUR[i + 1];
  const t = interpolate(f, [f0, f1], [0, 1], {...clamp, easing: EASE});
  return {x: lerp(x0, x1, t), y: lerp(y0, y1, t)};
};

// Penanda data (kotak oranye): [muncul, hilang, rect]
const MARKS: [number, number, {x: number; y: number; w: number; h: number}][] = [
  [36, 72, {x: 10, y: 786, w: 280, h: 54}],
  [104, 128, {x: 330, y: 518, w: 202, h: 46}],
  [156, 168, {x: 1230, y: 216, w: 350, h: 62}],
  [180, 210, {x: 566, y: 228, w: 596, h: 510}],
  [240, 264, {x: 316, y: 282, w: 1396, h: 46 + 8 * 56 + 12}],
  [272, 320, {x: 316, y: 332, w: 1396, h: 64}],
];

// Header & caption per fase
const PHASES: {start: number; step?: number; kecil: string; judul: Kata[]; caption: Kata[]}[] = [
  {start: 0, step: 1, ...TEKS.tutorial.langkah[0]},
  {start: 75, step: 2, ...TEKS.tutorial.langkah[1]},
  {start: 150, step: 3, ...TEKS.tutorial.langkah[2]},
  {start: 226, ...TEKS.tutorial.hasil},
  {start: 263, ...TEKS.tutorial.tertinggi},
];

export const Tutorial: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cam = camXform(camAt(f));
  const toScreen = (x: number, y: number) => ({x: V.x + cam.tx + x * cam.s, y: V.y + cam.ty + y * cam.s});

  const st: AppState = {
    pilihan: f >= 118 ? 'Sales/Pelayan' : 'Pengguna',
    laporanOn: f >= 46,
    selectActive: f >= 94 && f < 132 ? 1 : 0,
    dropdown: f < 96 ? 0 : f < 120 ? ease(f, 96, 8) : 1 - ease(f, 120, 8),
    optionHover: f >= 108 ? 1 : 0,
    dateActive: f >= 160 && f < 214 ? 1 : 0,
    tanggal: f >= 210 ? APP.periode : '04/12/2026 - 04/12/2026',
    modal: f < 162 ? 0 : f < 206 ? ease(f, 162, 10) : 1 - ease(f, 206, 10),
    range: f < 176 ? 0 : interpolate(f, [176, 192], [1 / 30, 1], clamp),
    rowP: (i) => ease(f, 232 + i * 4, 10),
    countP: (i) => ease(f, 232 + i * 4, 24),
    rekap: ease(f, 240, 26),
  };

  const ph = [...PHASES].reverse().find((p) => f >= p.start)!;
  const enter = interpolate(f, [0, 10], [0, 1], {...clamp, easing: EASE});
  const exit = interpolate(f, [dur - 10, dur], [0, 1], clamp);
  const cur = toScreen(curAt(f).x, curAt(f).y);
  const curOp = interpolate(f, [14, 20, 214, 222], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill style={{opacity: enter, transform: `scale(${1.12 - 0.12 * enter - exit * 0.06})`}}>
      <LightBg seed={7} />
      {/* header */}
      <div key={ph.start} style={{position: 'absolute', left: 60, top: 236, width: 900, textAlign: 'center'}}>
        {ph.step ? <StepPill n={ph.step} start={ph.start + 1} /> : null}
        <Rise start={ph.start + 2} dist={20}><div style={{fontSize: 44, fontWeight: 500, color: C.biru, marginBottom: 4}}>{ph.kecil}</div></Rise>
        <Kinetic words={ph.judul} start={ph.start + 5} size={80} style={{display: 'flex', justifyContent: 'center', flexWrap: 'wrap'}} />
      </div>
      {/* band monitor (mockup tetap) */}
      <div style={{position: 'absolute', left: 0, top: BAND.top, width: 1080, height: BAND.h, background: '#152c3c', boxShadow: '0 30px 60px rgba(21,44,60,.18)'}}>
        <div style={{position: 'absolute', left: 520, top: 8, width: 8, height: 8, borderRadius: 4, background: '#3b4a57'}} />
      </div>
      <div style={{position: 'absolute', left: V.x, top: V.y, width: V.w, height: V.h, overflow: 'hidden', background: '#eef2f7'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: AW, height: AH, transformOrigin: '0 0', transform: `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.s})`}}>
          <DigikesApp s={st} />
          {MARKS.map(([a, b, r], i) => {
            if (f < a || f > b + 6) return null;
            const p = spr(f, a, fps, {damping: 14, stiffness: 200});
            const o = interpolate(f, [b, b + 6], [1, 0], clamp);
            return (
              <div key={i} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h, border: `${5 / cam.s}px solid ${C.oranye}`, borderRadius: 14 / cam.s,
                background: 'rgba(240,138,93,.10)', boxShadow: `0 0 0 ${2 / cam.s}px rgba(255,255,255,.85)`, opacity: Math.min(1, p) * o, transform: `scale(${1.08 - 0.08 * p})`}} />
            );
          })}
        </div>
        {/* kilau kaca */}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,0) 40%, rgba(255,255,255,.08) 50%, rgba(255,255,255,0) 60%)', pointerEvents: 'none'}} />
      </div>
      <Cursor x={cur.x} y={cur.y} taps={TAPS} opacity={curOp} color={C.oranye} />
      {f >= 240 && f < 268 ? (
        <div style={{opacity: interpolate(f, [262, 268], [1, 0], clamp)}}>
          <Sticker text={TEKS.tutorial.hasil.sticker} start={240} x={540} y={540} size={40} />
        </div>
      ) : null}
      <CaptionPill key={'c' + ph.start} words={ph.caption} start={ph.start + 8} />
    </AbsoluteFill>
  );
};
