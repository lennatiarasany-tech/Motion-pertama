import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

const COLS = 2;
const CELL_W = 410;
const CELL_H = 200;
const GAP = 20;
const GRID_W = CELL_W * COLS + GAP;
const GRID_LEFT = 475 - GRID_W / 2; // tengah area aman
const ROWS = Math.ceil(SCENE2.photos.length / COLS);
const GRID_H = ROWS * CELL_H + (ROWS - 1) * GAP;
const GRID_TOP = 860 - GRID_H / 2;
const SPLIT = 185; // jarak geser baris atas/bawah saat grid terbelah
const MID_Y = 860; // tengah celah (posisi tulisan & awal cuplikan 1)

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();

  const split = ease(frame, [S2.splitStart, S2.splitStart + S2.splitDur], [0, 1], Easing.inOut(Easing.cubic));
  const breathe = interpolate(frame, [0, S2.introEnd], [1.0, 1.04], clamp); // grid perlahan mendekat
  const haze = ease(frame, [S2.splitStart + 4, S2.splitStart + 30], [0, 1]);

  // cuplikan 1 membesar dari celah tengah
  const grow = ease(frame, [S2.introEnd, S2.introEnd + S2.firstClipGrow], [0, 1], Easing.inOut(Easing.cubic));
  const introOut = ease(frame, [S2.introEnd - 6, S2.introEnd + 6], [0, 1]);

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* ===== Grid foto testimoni ===== */}
      {grow < 1 && (
        <AbsoluteFill style={{transform: `scale(${breathe})`, transformOrigin: `475px ${MID_Y}px`}}>
          {SCENE2.photos.map((src, i) => {
            const start = i * S2.photoStagger;
            const p = pop(frame, start, {damping: 14, stiffness: 170});
            const o = interpolate(frame, [start, start + S2.photoAnim], [0, 1], clamp);
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            const dir = row < ROWS / 2 ? -1 : 1;
            return (
              <div
                key={src}
                style={{
                  position: 'absolute',
                  left: GRID_LEFT + col * (CELL_W + GAP),
                  top: GRID_TOP + row * (CELL_H + GAP) + dir * split * SPLIT,
                  width: CELL_W,
                  height: CELL_H,
                  opacity: o,
                  transform: `scale(${0.6 + 0.4 * p})`,
                  boxShadow: '0 10px 24px rgba(27,43,59,0.18)',
                  borderRadius: 18,
                }}
              >
                <AssetOrPlaceholder src={src} labelSize={20} radius={18} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* Siluet putih lembut di belakang tulisan */}
      <div
        style={{
          position: 'absolute',
          left: -200,
          right: -200,
          top: MID_Y - 260,
          height: 520,
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, #FFFFFF 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0) 100%)',
          filter: 'blur(20px)',
          opacity: haze * (1 - grow),
          pointerEvents: 'none',
        }}
      />

      {/* ===== Tulisan di tengah grid ===== */}
      {frame >= S2.introIn - 1 && grow < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 25,
            width: 900,
            top: MID_Y - 120,
            fontFamily: FONT,
            textAlign: 'center',
            opacity: 1 - introOut,
            transform: `scale(${1 - introOut * 0.1})`,
          }}
        >
          <div style={{display: 'flex', justifyContent: 'center', flexWrap: 'nowrap', whiteSpace: 'nowrap', columnGap: 12, fontSize: 43, fontWeight: 500, color: COLORS.navy}}>
            {SCENE2.introLine1.split(' ').map((w, i) => {
              const st = S2.introIn + i * 4;
              const p = pop(frame, st, {damping: 14, stiffness: 140});
              return (
                <span key={i} style={{display: 'inline-block', opacity: interpolate(frame, [st, st + 6], [0, 1], clamp), transform: `translateY(${(1 - p) * 30}px)`}}>
                  {w}
                </span>
              );
            })}
          </div>
          {(() => {
            const st = S2.introIn + SCENE2.introLine1.split(' ').length * 4 + 4;
            const p = pop(frame, st, {damping: 11, stiffness: 160});
            return (
              <div
                style={{
                  marginTop: 6,
                  fontSize: 104,
                  fontWeight: 700,
                  letterSpacing: -2,
                  color: COLORS.blue,
                  opacity: interpolate(frame, [st, st + 6], [0, 1], clamp),
                  transform: `scale(${0.7 + 0.3 * p})`,
                }}
              >
                {SCENE2.introLine2}
              </div>
            );
          })()}
        </div>
      )}

      {/* ===== Cuplikan testimoni ===== */}
      {SCENE2.clips.map((c, i) => {
        const start = S2.introEnd + i * S2.clipDur;
        const end = start + S2.clipDur;
        const isFirst = i === 0;
        const isLast = i === SCENE2.clips.length - 1;
        if (frame < start - (isFirst ? 0 : S2.clipTransition) || frame > end + S2.clipTransition) return null;

        // cuplikan 1: membesar dari celah tengah; cuplikan 2–3: masuk dari kanan
        const inP = isFirst ? grow : ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const textStart = start + (isFirst ? S2.firstClipGrow : 6);
        const quoteP = smooth(frame, textStart, 14);
        const labelP = smooth(frame, textStart + 8, 14);

        const box: React.CSSProperties = isFirst
          ? {
              left: interpolate(inP, [0, 1], [GRID_LEFT, 0]),
              top: interpolate(inP, [0, 1], [MID_Y - 140, 0]),
              width: interpolate(inP, [0, 1], [GRID_W, 1080]),
              height: interpolate(inP, [0, 1], [280, 1920]),
              borderRadius: interpolate(inP, [0, 1], [24, 0]),
              opacity: interpolate(inP, [0, 0.15], [0, 1], clamp),
            }
          : {left: 0, top: 0, width: 1080, height: 1920, transform: `translateX(${(1 - inP) * 1080}px)`};

        return (
          <div
            key={c.video}
            style={{
              position: 'absolute',
              overflow: 'hidden',
              zIndex: 10 + i,
              ...box,
              ...(outP > 0 ? {transform: `translateX(${-outP * 300}px)`, opacity: 1 - outP * 0.6} : {}),
            }}
          >
            <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${isFirst ? (interpolate(inP, [0, 1], [GRID_W, 1080]) - 1080) / 2 : 0}px, ${isFirst ? (interpolate(inP, [0, 1], [280, 1920]) - 1920) / 2 : 0}px) scale(${kenBurns})`}}>
              <AssetOrPlaceholder src={c.video} radius={0} labelSize={44} hint={`cuplikan ${i + 1} · ±${(S2.clipDur / 30).toFixed(1)} dtk`} />
              <AbsoluteFill style={{background: 'linear-gradient(transparent 50%, rgba(10,20,30,0.85) 82%)'}} />
            </div>
            {inP > 0.95 && (
              <>
                <div
                  style={{
                    position: 'absolute',
                    left: 70,
                    width: 820,
                    top: 1150,
                    fontFamily: FONT,
                    color: '#fff',
                    fontSize: 52,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    opacity: quoteP,
                    transform: `translateY(${(1 - quoteP) * 30}px)`,
                  }}
                >
                  {c.quote}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: 70,
                    top: 1400,
                    padding: '10px 20px',
                    borderRadius: 12,
                    background: COLORS.teal,
                    fontFamily: FONT,
                    color: '#fff',
                    fontSize: 30,
                    fontWeight: 700,
                    opacity: labelP,
                    transform: `translateX(${(1 - labelP) * -40}px)`,
                  }}
                >
                  {c.nama}, {c.apotek}, {c.kota}
                </div>
              </>
            )}
          </div>
        );
      })}
    </SceneFade>
  );
};
