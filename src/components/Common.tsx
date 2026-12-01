import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {BRAND, FONT, SCENES, VIDEO} from '../config';
import {ease, pop, smooth, starWords} from '../anim';
import {useTimeline} from '../timeline';

/* ---------------------------------------------------------------
 * Latar: abu sangat muda + gradasi bergeser + bentuk geometris
 * ------------------------------------------------------------- */
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / VIDEO.fps;
  const gx = 50 + Math.sin(t * 0.35) * 20;
  const gy = 30 + Math.cos(t * 0.28) * 15;
  const shapes = [
    {type: 'ring', x: 140, y: 420, r: 90, c: BRAND.green, sp: 0.5, ph: 0},
    {type: 'ring', x: 960, y: 1180, r: 130, c: BRAND.blue, sp: 0.4, ph: 1.4},
    {type: 'tri', x: 930, y: 380, r: 60, c: BRAND.blue, sp: 0.6, ph: 2.2},
    {type: 'tri', x: 120, y: 1500, r: 50, c: BRAND.green, sp: 0.55, ph: 0.7},
    {type: 'dot', x: 820, y: 1560, r: 18, c: BRAND.green, sp: 0.8, ph: 1.1},
    {type: 'dot', x: 240, y: 980, r: 14, c: BRAND.blue, sp: 0.7, ph: 2.9},
    {type: 'plus', x: 980, y: 760, r: 26, c: BRAND.green, sp: 0.65, ph: 0.3},
    {type: 'plus', x: 90, y: 720, r: 22, c: BRAND.blue, sp: 0.5, ph: 1.9},
  ];
  return (
    <AbsoluteFill style={{background: BRAND.bg, overflow: 'hidden'}}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${gx}% ${gy}%, ${BRAND.greenSoft} 0%, rgba(247,249,252,0) 45%),
                       radial-gradient(circle at ${100 - gx}% ${100 - gy * 0.6}%, ${BRAND.blueSoft} 0%, rgba(247,249,252,0) 50%)`,
        }}
      />
      {/* grid titik halus */}
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${BRAND.blue}22 2px, transparent 2px)`,
          backgroundSize: '48px 48px',
          backgroundPosition: `${(t * 6) % 48}px ${(t * 10) % 48}px`,
          opacity: 0.5,
          maskImage: 'linear-gradient(180deg, transparent 0%, black 30%, black 70%, transparent 100%)',
        }}
      />
      <svg width={VIDEO.width} height={VIDEO.height} style={{position: 'absolute'}}>
        {shapes.map((s, i) => {
          const dx = Math.sin(t * s.sp + s.ph) * 22;
          const dy = Math.cos(t * s.sp * 0.8 + s.ph) * 30;
          const rot = t * 12 * (i % 2 ? 1 : -1);
          const tr = `translate(${s.x + dx} ${s.y + dy}) rotate(${rot})`;
          if (s.type === 'ring')
            return <circle key={i} transform={tr} r={s.r} fill="none" stroke={s.c} strokeOpacity={0.18} strokeWidth={10} />;
          if (s.type === 'dot') return <circle key={i} transform={tr} r={s.r} fill={s.c} fillOpacity={0.25} />;
          if (s.type === 'tri')
            return (
              <polygon
                key={i}
                transform={tr}
                points={`0,${-s.r} ${s.r * 0.87},${s.r / 2} ${-s.r * 0.87},${s.r / 2}`}
                fill="none"
                stroke={s.c}
                strokeOpacity={0.2}
                strokeWidth={8}
                strokeLinejoin="round"
              />
            );
          return (
            <g key={i} transform={tr} stroke={s.c} strokeOpacity={0.25} strokeWidth={8} strokeLinecap="round">
              <line x1={-s.r} x2={s.r} y1={0} y2={0} />
              <line y1={-s.r} y2={s.r} x1={0} x2={0} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------
 * Logo kecil kiri atas
 * ------------------------------------------------------------- */
export const LogoPair: React.FC<{height?: number; gap?: number; vertical?: boolean}> = ({height = 64, gap = 18, vertical = false}) => (
  <div style={{display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap}}>
    <Img src={staticFile('logo-apotek-digital.png')} style={{height}} />
    <span style={{fontFamily: FONT.family, fontWeight: 700, fontSize: height * 0.55, color: BRAND.muted}}>×</span>
    <Img src={staticFile('logo-digikes.png')} style={{height}} />
  </div>
);

export const CornerLogo: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const endCardStart = tl.at('cta', 0.62);
  const inP = smooth(f, 4, 20);
  const outP = ease(f, [endCardStart, endCardStart + 10], [1, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        left: 48,
        top: 168,
        opacity: inP * outP,
        transform: `translateX(${(1 - inP) * -40}px)`,
        padding: '10px 20px',
        background: 'rgba(255,255,255,0.85)',
        borderRadius: 18,
        boxShadow: '0 6px 20px rgba(30,30,47,0.08)',
      }}
    >
      <LogoPair height={46} gap={10} />
    </div>
  );
};

/* ---------------------------------------------------------------
 * Progress bar tipis hijau paling atas
 * ------------------------------------------------------------- */
export const ProgressBar: React.FC = () => {
  const f = useCurrentFrame();
  const {total} = useTimeline();
  const p = Math.min(1, f / (total - 1));
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: 10, background: 'rgba(59,169,75,0.15)'}}>
      <div style={{width: `${p * 100}%`, height: '100%', background: BRAND.green, borderRadius: '0 6px 6px 0'}} />
    </div>
  );
};

/* ---------------------------------------------------------------
 * Subtitle VO (per kata menyala), di atas zona aman bawah
 * ------------------------------------------------------------- */
type Word = {w: string; start: number; end: number; key: boolean};

const clean = (w: string) => w.replace(/[.,:?!]/g, '').toLowerCase();

const buildWords = (starts: number[], durs: number[]): Word[][] => {
  // tiap scene → daftar kata dengan waktu, dibobot panjang kata
  return SCENES.map((s, i) => {
    const words = s.vo.split(/\s+/).filter(Boolean);
    const keys = (s.keywords ?? []).map((k) => k.toLowerCase());
    const lead = 6; // frame jeda awal
    const usable = durs[i] - lead - 8;
    const weights = words.map((w) => w.length + 3 + (/[.,:?!]$/.test(w) ? 4 : 0));
    const sum = weights.reduce((a, b) => a + b, 0);
    let acc = starts[i] + lead;
    return words.map((w, k) => {
      const len = (weights[k] / sum) * usable;
      const word = {w, start: acc, end: acc + len, key: keys.includes(clean(w))};
      acc += len;
      return word;
    });
  });
};

/** pecah kata satu scene jadi baris-baris pendek (maks ±28 huruf) */
const chunkWords = (words: Word[]) => {
  const chunks: Word[][] = [];
  let cur: Word[] = [];
  let len = 0;
  words.forEach((w) => {
    if (cur.length && len + w.w.length > 28) {
      chunks.push(cur);
      cur = [];
      len = 0;
    }
    cur.push(w);
    len += w.w.length + 1;
    if (/[.?!:]$/.test(w.w) && len > 14) {
      chunks.push(cur);
      cur = [];
      len = 0;
    }
  });
  if (cur.length) chunks.push(cur);
  return chunks;
};

export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const all = React.useMemo(() => buildWords(tl.starts, tl.durs).map(chunkWords), [tl]);
  // cari chunk aktif
  let active: Word[] | null = null;
  for (const scene of all) {
    for (let i = 0; i < scene.length; i++) {
      const c = scene[i];
      const next = scene[i + 1];
      const s = c[0].start - 2;
      const e = next ? next[0].start - 2 : c[c.length - 1].end + 10;
      if (f >= s && f < e) active = c;
    }
  }
  if (!active) return null;
  const appear = pop(f, active[0].start - 2, {damping: 16, stiffness: 220});
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: VIDEO.safeBottom + 30,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: 'rgba(30,30,47,0.88)',
          borderRadius: 26,
          padding: '20px 34px',
          fontFamily: FONT.family,
          fontWeight: 600,
          fontSize: 50,
          lineHeight: 1.25,
          textAlign: 'center',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 14,
          color: 'rgba(255,255,255,0.55)',
          transform: `translateY(${(1 - appear) * 24}px) scale(${0.94 + appear * 0.06})`,
          opacity: appear,
          boxShadow: '0 12px 30px rgba(30,30,47,0.25)',
        }}
      >
        {active.map((w, i) => {
          const on = f >= w.start;
          const now = f >= w.start && f < w.end;
          const c = on ? (w.key ? '#7DDB89' : BRAND.white) : 'rgba(255,255,255,0.45)';
          return (
            <span key={i} style={{color: c, display: 'inline-block', transform: `scale(${now ? 1.06 : 1})`}}>
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------
 * Judul kinetik: kata muncul satu-satu (mask reveal), *kata kunci*
 * berwarna + garis bawah tergambar
 * ------------------------------------------------------------- */
export const KineticTitle: React.FC<{
  text: string;
  start: number;
  size?: number;
  color?: string;
  keyColor?: string;
  stagger?: number;
  underline?: boolean;
  stabilo?: boolean;
  align?: 'center' | 'left';
  exitAt?: number;
}> = ({text, start, size = 72, color = BRAND.dark, keyColor = BRAND.green, stagger = 4, underline = true, stabilo = false, align = 'center', exitAt}) => {
  const f = useCurrentFrame();
  const words = starWords(text);
  const exit = exitAt !== undefined ? ease(f, [exitAt, exitAt + 8], [0, 1]) : 0;
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        columnGap: size * 0.26,
        rowGap: size * 0.05,
        fontFamily: FONT.family,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.18,
        color,
        opacity: 1 - exit,
        transform: `translateY(${-exit * 40}px)`,
        filter: exit > 0 ? `blur(${exit * 8}px)` : undefined,
      }}
    >
      {words.map((w, i) => {
        const s = start + i * stagger;
        const p = pop(f, s, {damping: 14, stiffness: 170});
        const lineP = ease(f, [s + 8, s + 20], [0, 1]);
        return (
          <span key={i} style={{display: 'inline-block', overflow: 'hidden', padding: '0 4px 10px', margin: '0 -4px -10px', position: 'relative'}}>
            {w.key && stabilo && (
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: size * 0.2,
                  height: size * 0.45,
                  width: `${lineP * 100}%`,
                  background: BRAND.stabilo,
                  opacity: 0.85,
                  borderRadius: 6,
                  transform: 'skewX(-8deg)',
                }}
              />
            )}
            <span
              style={{
                display: 'inline-block',
                position: 'relative',
                transform: `translateY(${(1 - p) * 110}%) scale(${w.key ? 0.8 + p * 0.2 : 1})`,
                color: w.key ? keyColor : color,
                fontSize: w.key ? size * 1.08 : size,
              }}
            >
              {w.w}
            </span>
            {w.key && underline && !stabilo && (
              <span
                style={{
                  position: 'absolute',
                  left: 4,
                  bottom: 6,
                  height: size * 0.09,
                  width: `calc(${lineP * 100}% - 8px)`,
                  background: keyColor,
                  borderRadius: 10,
                  opacity: 0.85,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};

/* ---------------------------------------------------------------
 * Transisi wipe: dua panel (hijau lalu biru) menyapu layar
 * ------------------------------------------------------------- */
export const Wipe: React.FC<{at: number; dir?: 1 | -1}> = ({at, dir = 1}) => {
  const f = useCurrentFrame();
  if (f < at - 12 || f > at + 14) return null;
  const a = ease(f, [at - 12, at + 2], [-1.3, 1.3]);
  const b = ease(f, [at - 8, at + 8], [-1.3, 1.3]);
  const panel = (x: number, c: string) => (
    <div
      style={{
        position: 'absolute',
        top: -300,
        bottom: -300,
        left: 0,
        width: VIDEO.width,
        background: c,
        transform: `translateX(${x * dir * VIDEO.width}px) skewX(-12deg)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {panel(a, BRAND.green)}
      {panel(b, BRAND.blue)}
    </AbsoluteFill>
  );
};

/** Nilai visibilitas scene (dengan sedikit tumpang tindih untuk transisi) */
export const useSceneWindow = (startF: number, durF: number, pad = 12) => {
  const f = useCurrentFrame();
  return f >= startF - pad && f < startF + durF + pad;
};

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export {interpolate};
