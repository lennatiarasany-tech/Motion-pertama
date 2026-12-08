import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {IndonesiaMap, MAP_H, MAP_W, project} from '../components/IndonesiaMap';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE1} from '../data';
import {S1, SCENES} from '../timing';
import {COLORS, FONT, SAFE} from '../theme';

const FIT = 930 / MAP_W; // peta penuh selebar 930 px (di luar safe zone kanan)
const SCREEN_X = 475; // tengah peta di layar
const SCREEN_Y = 1210;
const MAP_CENTER = {x: MAP_W / 2, y: MAP_H / 2};
// titik awal zoom in: sekitar Jawa
const START_FOCUS = project(110, -5);

// posisi pin di layar saat peta penuh
const PINS = SCENE1.pins.map((p) => {
  const u = project(p.lon, p.lat);
  return {...p, u, sx: SCREEN_X + (u.x - MAP_CENTER.x) * FIT, sy: SCREEN_Y + (u.y - MAP_CENTER.y) * FIT};
});
// Tinggi tiang tag dihitung otomatis: tiap tag dinaikkan satu tingkat
// sampai tidak menabrak tag lain (perkiraan ukuran tag di layar).
const TAG_H = 50;
const LEVEL_STEP = 58;
const tagWidth = (p: {apotek: string; kota: string}) => Math.max(p.apotek.length * 12.5, p.kota.length * 9) + 30;
const anchorOf = (x: number) => (x > SAFE.maxX - 110 ? 'right' : x < 90 ? 'left' : 'center');
const tagSpanX = (x: number, w: number) => {
  const a = anchorOf(x);
  return a === 'right' ? [x - w + 14, x + 14] : a === 'left' ? [x - 14, x - 14 + w] : [x - w / 2, x + w / 2];
};
const STEM: number[] = [];
{
  const placed: {x0: number; x1: number; y0: number; y1: number}[] = [];
  PINS.map((p, i) => ({p, i}))
    .sort((a, b) => a.p.sx - b.p.sx)
    .forEach(({p, i}) => {
      const [x0, x1] = tagSpanX(p.sx, tagWidth(p));
      for (let lvl = 0; lvl < 12; lvl++) {
        const stem = 36 + lvl * LEVEL_STEP;
        const y1 = p.sy - stem;
        const y0 = y1 - TAG_H;
        const hit = placed.some((r) => x0 < r.x1 + 6 && x1 > r.x0 - 6 && y0 < r.y1 + 6 && y1 > r.y0 - 6);
        if (!hit) {
          STEM[i] = stem;
          placed.push({x0, x1, y0, y1});
          break;
        }
      }
    });
}

export const Scene1Map: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENES.scene1Map;

  // ---- Kamera: zoom in → zoom out ----
  const z = ease(frame, [S1.zoomOutStart, S1.zoomOutStart + S1.zoomOutDur], [0, 1], Easing.inOut(Easing.cubic));
  const settle = interpolate(frame, [S1.zoomOutStart + S1.zoomOutDur, dur], [1, 1.03], clamp); // drift halus
  const scale = FIT * interpolate(z, [0, 1], [S1.startZoom, 1]) * settle;
  const camX = interpolate(z, [0, 1], [START_FOCUS.x, MAP_CENTER.x]);
  const camY = interpolate(z, [0, 1], [START_FOCUS.y, MAP_CENTER.y]);
  const camScreenY = interpolate(z, [0, 1], [1000, SCREEN_Y]);

  const glow = ease(frame, [S1.glowStart, S1.glowStart + S1.glowDur], [0, 1]);
  const fill = interpolateColors(glow, [0, 1], [COLORS.mapIdleLight, COLORS.teal]);

  // posisi layar mengikuti kamera (untuk pin & tag yang digambar di luar SVG)
  const toScreen = (u: {x: number; y: number}) => ({
    x: SCREEN_X + (u.x - camX) * scale,
    y: camScreenY + (u.y - camY) * scale,
  });

  // ---- Header: cahaya putih dari atas ----
  const hdr = ease(frame, [S1.headerIn, S1.headerIn + S1.headerDur], [0, 1], Easing.out(Easing.cubic));
  const count = Math.round(
    ease(frame, [S1.headlineIn + 4, S1.headlineIn + 4 + S1.counterDur], [0, SCENE1.headline.count], Easing.out(Easing.cubic)),
  );
  const words = [
    SCENE1.headline.before,
    `${count.toLocaleString('id-ID')}${SCENE1.headline.countSuffix}`,
    ...SCENE1.headline.after.split(' '),
  ];
  const subP = smooth(frame, S1.sublineIn, 18);

  return (
    <SceneFade fadeIn={false}>
      {/* Latar putih bergaris kotak halus (bergeser pelan) */}
      <AbsoluteFill style={{backgroundColor: COLORS.paper}} />
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.gridLine} 2px, transparent 2px), linear-gradient(90deg, ${COLORS.gridLine} 2px, transparent 2px)`,
          backgroundSize: '64px 64px',
          backgroundPosition: `${-frame * 0.25}px ${-frame * 0.4}px`,
        }}
      />
      {/* tint lembut supaya tidak datar: teal samar di sekitar peta, biru samar di tepi */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 80% 45% at 48% 62%, rgba(75,162,153,${0.06 + 0.08 * glow}) 0%, rgba(75,162,153,0) 70%),
            radial-gradient(ellipse 120% 90% at 50% 45%, rgba(255,255,255,0) 55%, rgba(48,100,209,0.08) 100%)`,
        }}
      />

      {/* Peta */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate(${SCREEN_X}px, ${camScreenY}px) scale(${scale}) translate(${-camX}px, ${-camY}px)`,
        }}
      >
        <IndonesiaMap fill={fill} glow={glow} />
      </div>

      {/* Pin + tag nama apotek */}
      {PINS.map((p, i) => {
        const t = S1.firstPin + i * S1.pinStagger;
        if (frame < t - 2) return null;
        const pos = toScreen(p.u);
        const s = pop(frame, t, {damping: 9, stiffness: 190});
        const ring = interpolate((frame - t) % 45, [0, 30], [0, 1], clamp);
        const tagP = pop(frame, t + S1.tagDelay, {damping: 13, stiffness: 170});
        const stem = STEM[i] * tagP;
        // tag di dekat tepi kanan rata kanan, supaya tidak masuk safe zone
        const anchor = anchorOf(p.sx);
        const anchorRight = anchor === 'right';
        const anchorLeft = anchor === 'left';
        return (
          <div key={i} style={{position: 'absolute', left: pos.x, top: pos.y}}>
            {/* gelombang */}
            <div
              style={{
                position: 'absolute',
                left: -24,
                top: -24,
                width: 48,
                height: 48,
                borderRadius: 24,
                border: `3px solid ${COLORS.orange}`,
                transform: `scale(${0.4 + ring * 1.4})`,
                opacity: (1 - ring) * 0.8 * s,
              }}
            />
            {/* tiang */}
            <div
              style={{
                position: 'absolute',
                left: -1.5,
                top: -stem,
                width: 3,
                height: stem,
                background: 'rgba(27,43,59,0.45)',
              }}
            />
            {/* tag nama apotek */}
            <div
              style={{
                position: 'absolute',
                zIndex: 3,
                top: -stem,
                left: 0,
                transformOrigin: anchorRight ? '100% 100%' : anchorLeft ? '0% 100%' : '50% 100%',
                transform: `translate(${anchorRight ? 'calc(-100% + 14px)' : anchorLeft ? '-14px' : '-50%'}, -100%) scale(${tagP})`,
                opacity: interpolate(frame, [t + S1.tagDelay, t + S1.tagDelay + 5], [0, 1], clamp),
                background: COLORS.navy,
                color: '#fff',
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 21,
                padding: '7px 13px',
                borderRadius: 10,
                whiteSpace: 'nowrap',
                boxShadow: '0 6px 16px rgba(27,43,59,0.25)',
                lineHeight: 1.1,
              }}
            >
              {p.apotek}
              <div style={{fontSize: 15, fontWeight: 600, color: '#8FD6CD'}}>{p.kota}</div>
            </div>
            {/* pin */}
            <svg width={40} height={52} viewBox="-20 -50 40 52" style={{position: 'absolute', zIndex: 2, left: -20, top: -50, transform: `scale(${s})`, transformOrigin: '50% 96%', overflow: 'visible'}}>
              <path d="M0,0 C-16,-18 -16,-46 0,-46 C16,-46 16,-18 0,0 Z" fill={COLORS.orange} stroke="#fff" strokeWidth={3} />
              <circle cy={-30} r={6} fill="#fff" />
            </svg>
          </div>
        );
      })}

      {/* Cahaya putih lembut di belakang keterangan (tanpa batas tegas) */}
      <div
        style={{
          position: 'absolute',
          left: -100,
          right: -100,
          top: 200,
          height: 520,
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.7) 45%, rgba(255,255,255,0) 100%)',
          opacity: hdr,
          transform: `scale(${0.85 + 0.15 * hdr})`,
          pointerEvents: 'none',
        }}
      />

      {/* Keterangan */}
      <div style={{position: 'absolute', top: 330, left: 50, width: 850, fontFamily: FONT, textAlign: 'center'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 18, fontSize: 70, fontWeight: 800, lineHeight: 1.12, color: COLORS.navy, letterSpacing: -1}}>
          {words.map((w, i) => {
            const st = S1.headlineIn + i * 4;
            const p = pop(frame, st, {damping: 14, stiffness: 140});
            const isCount = i === 1;
            return (
              <span
                key={i}
                style={{
                  display: 'inline-block',
                  opacity: interpolate(frame, [st, st + 6], [0, 1], clamp),
                  transform: `translateY(${(1 - p) * 40}px)`,
                  color: isCount ? COLORS.blue : undefined,
                  fontVariantNumeric: 'tabular-nums',
                  minWidth: isCount ? 205 : undefined,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 14,
            fontSize: 40,
            fontWeight: 600,
            color: COLORS.darkBlue,
            opacity: subP,
            transform: `translateY(${(1 - subP) * 20}px)`,
          }}
        >
          {SCENE1.subline}
        </div>
      </div>
    </SceneFade>
  );
};
