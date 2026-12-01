import React from 'react';
import {AbsoluteFill, Img, interpolate, Loop, OffthreadVideo, staticFile, useCurrentFrame} from 'remotion';
import {AUDIO, BACKGROUND, BRAND, FONT, SCENES, THEME, VIDEO} from '../config';
import {ease, pop, smooth, starWords} from '../anim';
import {useTimeline} from '../timeline';

/* ---------------------------------------------------------------
 * Latar: video gradasi navy→biru + grid (dari brand), diulang
 * ------------------------------------------------------------- */
export const Background: React.FC<{hasVideo: boolean}> = ({hasVideo}) => {
  const f = useCurrentFrame();
  const t = f / VIDEO.fps;
  if (BACKGROUND.mode === 'soft') {
    const blob = (x: number, y: number, r: number, c: string) => (
      <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', background: c, filter: 'blur(90px)'}} />
    );
    return (
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${BACKGROUND.softTop} 0%, ${BACKGROUND.softMid} 55%, ${BACKGROUND.softBottom} 100%)`, overflow: 'hidden'}}>
        {blob(200 + Math.sin(t * 0.3) * 120, 380 + Math.cos(t * 0.25) * 80, 340, BACKGROUND.glow2)}
        {blob(900 + Math.cos(t * 0.28) * 120, 900 + Math.sin(t * 0.22) * 120, 380, BACKGROUND.glow1)}
        {blob(300 + Math.cos(t * 0.2) * 100, 1550 + Math.sin(t * 0.3) * 80, 360, BACKGROUND.glow3)}
        {blob(850 + Math.sin(t * 0.26) * 90, 1750, 260, 'rgba(59,169,75,0.10)')}
        {/* grid halus */}
        <AbsoluteFill
          style={{
            backgroundImage: 'linear-gradient(rgba(43,89,217,0.07) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(43,89,217,0.07) 1.5px, transparent 1.5px)',
            backgroundSize: '120px 120px',
            backgroundPosition: `0 ${(t * 10) % 120}px`,
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 50%, black 30%, transparent 100%)',
          }}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${BACKGROUND.top} 0%, ${BACKGROUND.mid} 50%, ${BACKGROUND.bottom} 100%)`, overflow: 'hidden'}}>
      {hasVideo ? (
        <Loop durationInFrames={BACKGROUND.videoFrames}>
          <OffthreadVideo src={staticFile(BACKGROUND.video)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </Loop>
      ) : (
        <AbsoluteFill
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.12) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(255,255,255,0.12) 1.5px, transparent 1.5px)',
            backgroundSize: '140px 140px',
            backgroundPosition: `0 ${(t * 8) % 140}px`,
          }}
        />
      )}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${30 + Math.sin(t * 0.3) * 15}% ${70 + Math.cos(t * 0.25) * 10}%, rgba(59,169,75,0.16) 0%, transparent 40%),
                       radial-gradient(circle at ${75 + Math.cos(t * 0.35) * 12}% ${30 + Math.sin(t * 0.3) * 10}%, rgba(90,130,255,0.18) 0%, transparent 45%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------
 * Logo
 * ------------------------------------------------------------- */
export const LogoPair: React.FC<{height?: number; gap?: number; vertical?: boolean; sep?: boolean}> = ({height = 64, gap = 18, vertical = false, sep = true}) => (
  <div style={{display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap}}>
    <Img src={staticFile('logo-apotek-digital.png')} style={{height}} />
    {sep && <span style={{fontFamily: FONT.family, fontWeight: 700, fontSize: height * 0.55, color: BRAND.muted}}>×</span>}
    <Img src={staticFile('logo-digikes.png')} style={{height}} />
  </div>
);

/** Identitas brand: pil putih berisi 2 logo, di tengah atas sepanjang video */
export const IdentityBar: React.FC = () => {
  const f = useCurrentFrame();
  const inP = smooth(f, 0, 16);
  const shine = ((f % 150) / 150) * 1.6 - 0.3;
  return (
    <div style={{position: 'absolute', top: 156, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: inP, transform: `translateY(${(1 - inP) * -30}px)`}}>
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '12px 30px',
          background: BRAND.white,
          borderRadius: 60,
          boxShadow: BACKGROUND.mode === 'soft' ? '0 10px 30px rgba(30,40,80,0.12)' : '0 10px 30px rgba(0,0,0,0.35)',
        }}
      >
        <LogoPair height={50} gap={26} sep={false} />
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: 120,
            left: `${shine * 100}%`,
            background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.7), transparent)',
          }}
        />
      </div>
    </div>
  );
};

/** Watermark logo samar di tengah layar (supaya video tidak mudah dipotong) */
export const Watermark: React.FC<{opacity?: number}> = ({opacity = 0.13}) => {
  const tl = useTimeline();
  const f = useCurrentFrame();
  const endCard = tl.endCard;
  if (f >= endCard + 10) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', opacity}}>
      <div style={{transform: 'translateY(-160px) rotate(-14deg)', filter: 'grayscale(0.2)'}}>
        <LogoPair height={92} gap={40} sep={false} />
      </div>
    </AbsoluteFill>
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

const buildWords = (starts: number[], durs: number[], vo: boolean): Word[][] => {
  const fps = VIDEO.fps;
  const sil = vo ? AUDIO.voSilences.map(([a, b]) => [a * fps, b * fps]) : [];
  // tiap scene → daftar kata; waktu dibagi di sepanjang bagian "bersuara" (melewati jeda VO)
  return SCENES.map((s, i) => {
    const words = s.vo.split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const keys = (s.keywords ?? []).map((k) => k.toLowerCase());
    const w0 = starts[i] + (vo ? 0 : 6);
    const w1 = starts[i] + durs[i] - (vo ? 0 : 8);
    // potongan bersuara di dalam scene
    const segs: [number, number][] = [];
    let t = w0;
    for (const [a, b] of sil) {
      if (b <= t || a >= w1) continue;
      if (a > t) segs.push([t, a]);
      t = Math.max(t, b);
    }
    if (t < w1) segs.push([t, w1]);
    const speech = segs.reduce((acc, [a, b]) => acc + (b - a), 0);
    const toReal = (x: number) => {
      let acc = 0;
      for (const [a, b] of segs) {
        if (acc + (b - a) >= x) return a + (x - acc);
        acc += b - a;
      }
      return w1;
    };
    const weights = words.map((w) => w.length + 2 + (vo ? 0 : /[.,:?!]$/.test(w) ? 4 : 0));
    const sum = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    return words.map((w, k) => {
      const st = toReal((acc / sum) * speech);
      acc += weights[k];
      const en = toReal((acc / sum) * speech);
      return {w, start: st, end: en, key: keys.includes(clean(w))};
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
  const all = React.useMemo(() => buildWords(tl.starts, tl.durs, tl.vo).map(chunkWords), [tl]);
  // cari chunk aktif
  let active: Word[] | null = null;
  for (const scene of all) {
    if (!scene.length) continue;
    for (let i = 0; i < scene.length; i++) {
      const c = scene[i];
      const next = scene[i + 1];
      const s = c[0].start - 2;
      const e = next ? next[0].start - 2 : c[c.length - 1].end + 10;
      if (f >= s && f < e) active = c;
    }
  }
  if (!active) return null;
  const appear = smooth(f, active[0].start - 4, 6);
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        bottom: VIDEO.safeBottom + 6,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          padding: '6px 10px',
          fontFamily: FONT.family,
          fontWeight: 700,
          fontSize: 54,
          letterSpacing: -1,
          lineHeight: 1.22,
          textAlign: 'center',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 14,
          color: 'rgba(255,255,255,0.55)',
          transform: `translateY(${(1 - appear) * 12}px)`,
          opacity: appear,
          textShadow: THEME.subShadow,
        }}
      >
        {active.map((w, i) => {
          const p = smooth(f, w.start - 4, 8);
          const c = w.key ? THEME.key : THEME.text;
          return (
            <span key={i} style={{color: c, display: 'inline-block', opacity: p, filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined, transform: `translateY(${(1 - p) * 10}px)`}}>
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
