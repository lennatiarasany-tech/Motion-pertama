import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, spring, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {IndonesiaMap, MAP_H, MAP_W, project} from '../components/IndonesiaMap';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE1} from '../data';
import {FPS, S1, SCENES} from '../timing';
import {COLORS, FONT} from '../theme';

const FIT = 930 / MAP_W; // peta penuh selebar 930 px (di luar safe zone kanan)
const SCREEN_X = 475; // tengah peta di layar saat zoom out
const SCREEN_Y = 1090;
const MAP_CENTER = {x: MAP_W / 2, y: MAP_H / 2};
const START_FOCUS = project(110, -5); // zoom in awal: sekitar Jawa–Kalimantan

// Grid latar ada di "dunia" yang sama dengan peta, jadi ikut ter-zoom
const GRID = 330; // ukuran kotak grid (unit peta) ≈ 64 px saat zoom out
const GRID_LINE = 10; // tebal garis (unit peta) ≈ 2 px saat zoom out
const WORLD = {x: -4000, y: -6000, w: 13000, h: 12000};

const PINS = SCENE1.pins.map((p) => project(p.lon, p.lat));

const Pin: React.FC<{frame: number; start: number; x: number; y: number}> = ({frame, start, x, y}) => {
  const f = frame - start;
  if (f < 0) return null;
  // jatuh + memantul ("tung")
  const drop = spring({frame: f, fps: FPS, config: {damping: 7, stiffness: 220, mass: 0.6}});
  const ty = (1 - drop) * -70;
  const sc = interpolate(f, [0, 4], [0.3, 1], clamp);
  // squash saat mendarat
  const squash = interpolate(f, [3, 6, 10], [0, 1, 0], clamp);
  const sx = sc * (1 + 0.22 * squash);
  const sy = sc * (1 - 0.18 * squash);
  // gelombang saat mendarat, lalu denyut pelan
  const ring = interpolate(f, [3, 24], [0, 1], clamp);
  const pulse = f > 30 ? interpolate((f - 30) % 60, [0, 40], [0, 1], clamp) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div
        style={{
          position: 'absolute',
          left: -9,
          top: -6,
          width: 18,
          height: 8,
          borderRadius: '50%',
          background: 'rgba(27,43,59,0.25)',
          transform: `scale(${drop})`,
        }}
      />
      {[ring, pulse].map((r, k) => (
        <div
          key={k}
          style={{
            position: 'absolute',
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: 26,
            border: `3px solid ${COLORS.pinRed}`,
            transform: `scale(${0.3 + r * 1.5})`,
            opacity: r > 0 && r < 1 ? (1 - r) * (k === 0 ? 0.9 : 0.35) : 0,
          }}
        />
      ))}
      <svg
        width={34}
        height={44}
        viewBox="-17 -43 34 44"
        style={{
          position: 'absolute',
          left: -17,
          top: -43,
          overflow: 'visible',
          transformOrigin: '50% 100%',
          transform: `translateY(${ty}px) scale(${sx}, ${sy})`,
        }}
      >
        <path d="M0,0 C-14,-16 -14,-40 0,-40 C14,-40 14,-16 0,0 Z" fill={COLORS.pinRed} stroke="#fff" strokeWidth={3} />
        <circle cy={-26} r={5.5} fill="#fff" />
      </svg>
    </div>
  );
};

export const Scene1Map: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENES.scene1Map;

  // ---- Kamera seluruh layar: zoom in → zoom out ----
  const z = ease(frame, [S1.zoomOutStart, S1.zoomOutStart + S1.zoomOutDur], [0, 1], Easing.inOut(Easing.cubic));
  const settle = interpolate(frame, [S1.zoomOutStart + S1.zoomOutDur, dur], [1, 1.03], clamp); // drift halus
  const scale = FIT * interpolate(z, [0, 1], [S1.startZoom, 1]) * settle;
  const camX = interpolate(z, [0, 1], [START_FOCUS.x, MAP_CENTER.x]);
  const camY = interpolate(z, [0, 1], [START_FOCUS.y, MAP_CENTER.y]);
  const camScreenY = interpolate(z, [0, 1], [1000, SCREEN_Y]);
  const toScreen = (u: {x: number; y: number}) => ({
    x: SCREEN_X + (u.x - camX) * scale,
    y: camScreenY + (u.y - camY) * scale,
  });

  const glow = ease(frame, [S1.glowStart, S1.glowStart + S1.glowDur], [0, 1]);
  const fill = interpolateColors(glow, [0, 1], [COLORS.mapIdleLight, COLORS.teal]);

  // ---- Keterangan ----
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
  const useP = smooth(frame, S1.usingIn, 18);
  // "2026" besar di tengah → mengecil & naik ke atas judul
  const yearIn = pop(frame, S1.yearIn, {damping: 12, stiffness: 120});
  const yearMove = ease(frame, [S1.yearShrink, S1.yearShrink + 26], [0, 1], Easing.inOut(Easing.cubic));
  const yearScale = interpolate(yearMove, [0, 1], [1, 0.3]) * (0.7 + 0.3 * yearIn);
  const yearY = interpolate(yearMove, [0, 1], [860, 250]);

  return (
    <SceneFade fadeIn={false} fadeOut={false}>
      <AbsoluteFill style={{background: `linear-gradient(to bottom, ${COLORS.skyTop} 0%, ${COLORS.skyBottom} 100%)`}} />

      {/* ===== Dunia (grid + peta) — seluruhnya ikut zoom ===== */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate(${SCREEN_X}px, ${camScreenY}px) scale(${scale}) translate(${-camX}px, ${-camY}px)`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: WORLD.x,
            top: WORLD.y,
            width: WORLD.w,
            height: WORLD.h,
            backgroundImage: `linear-gradient(${COLORS.gridLine} ${GRID_LINE}px, transparent ${GRID_LINE}px), linear-gradient(90deg, ${COLORS.gridLine} ${GRID_LINE}px, transparent ${GRID_LINE}px)`,
            backgroundSize: `${GRID}px ${GRID}px`,
          }}
        />
        {/* rona teal lembut di sekitar peta */}
        <div
          style={{
            position: 'absolute',
            left: -1200,
            top: -1400,
            width: MAP_W + 2400,
            height: MAP_H + 2800,
            background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(75,162,153,${0.06 + 0.1 * glow}) 0%, rgba(75,162,153,0) 70%)`,
          }}
        />
        <div style={{position: 'absolute', left: 0, top: 0}}>
          <IndonesiaMap fill={fill} glow={glow} />
        </div>
      </div>

      {/* vignette biru tipis di tepi layar */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 90% at 50% 45%, rgba(255,255,255,0) 55%, rgba(48,100,209,0.08) 100%)'}} />

      {/* ===== Siluet putih dari atas (muncul bersama tulisan) ===== */}
      <div
        style={{
          position: 'absolute',
          left: -200,
          right: -200,
          top: -250,
          height: 1250,
          background:
            'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 28%, rgba(255,255,255,0.88) 42%, rgba(255,255,255,0.55) 58%, rgba(255,255,255,0.22) 74%, rgba(255,255,255,0) 100%)',
          filter: 'blur(40px)',
          opacity: hdr,
          transform: `translateY(${(1 - hdr) * -450}px)`,
          pointerEvents: 'none',
        }}
      />

      {/* ===== Pin merah: muncul satu per satu ===== */}
      {PINS.map((u, i) => {
        const pos = toScreen(u);
        return <Pin key={i} frame={frame} start={S1.firstPin + i * S1.pinStagger} x={pos.x} y={pos.y} />;
      })}

      {/* ===== "2026" ===== */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: 950,
          top: yearY - 170,
          height: 340,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 320,
          letterSpacing: -8,
          color: COLORS.blue,
          textShadow: `0 0 ${60 * (1 - yearMove)}px rgba(255,255,255,0.95), 0 12px 40px rgba(48,100,209,${0.25 * (1 - yearMove)})`,
          opacity: interpolate(frame, [S1.yearIn, S1.yearIn + 6], [0, 1], clamp),
          transform: `scale(${yearScale})`,
        }}
      >
        {SCENE1.year}
      </div>

      {/* Keterangan: baris 1 = "Digunakan 2.000+", baris 2 = sisanya */}
      <div style={{position: 'absolute', top: 330, left: 25, width: 900, fontFamily: FONT, textAlign: 'center'}}>
        {[words.slice(0, 2), words.slice(2)].map((line, li) => (
          <div
            key={li}
            style={{display: 'flex', flexWrap: 'nowrap', justifyContent: 'center', columnGap: 20, fontSize: 80, fontWeight: 700, lineHeight: 1.15, color: COLORS.navy, letterSpacing: -1.5, whiteSpace: 'nowrap'}}
          >
            {line.map((w, wi) => {
              const i = li === 0 ? wi : wi + 2;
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
                    minWidth: isCount ? 225 : undefined,
                    textAlign: 'left',
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
        ))}
        <div
          style={{
            marginTop: 14,
            fontSize: 44,
            fontWeight: 500,
            color: COLORS.darkBlue,
            opacity: subP,
            transform: `translateY(${(1 - subP) * 20}px)`,
          }}
        >
          {SCENE1.subline}
        </div>
        <div
          style={{
            marginTop: 8,
            fontSize: 40,
            fontWeight: 400,
            color: COLORS.darkBlue,
            opacity: useP,
            transform: `translateY(${(1 - useP) * 20}px)`,
          }}
        >
          {SCENE1.usingText} <b style={{color: COLORS.blue}}>{SCENE1.usingBrand}</b>
          <span style={{opacity: 0.6}}> · {SCENE1.partOf}</span>
        </div>
      </div>
    </SceneFade>
  );
};
