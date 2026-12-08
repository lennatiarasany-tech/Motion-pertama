import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {clamp, ease, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2, SCENES} from '../timing';
import {COLORS, FONT} from '../theme';

const COLS = 2;
const CELL_W = 400;
const CELL_H = 190;
const GAP = 22;
const GRID_LEFT = (950 - (CELL_W * COLS + GAP)) / 2 + 10;
const GRID_TOP = 230;

export const S2_GRID_END = S2.photoStagger * (SCENE2.photos.length - 1) + S2.photoAnim + S2.gridHold;
export const S2_CLIP_DUR = Math.floor((SCENES.scene2Testimoni - S2_GRID_END) / SCENE2.clips.length);

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();

  // ---- Bagian A: grid foto ----
  const gridOut = ease(frame, [S2_GRID_END - 4, S2_GRID_END + S2.clipTransition], [0, 1]);

  return (
    <SceneFade>
      {gridOut < 1 && (
        <AbsoluteFill style={{opacity: 1 - gridOut, transform: `scale(${1 + gridOut * 0.25})`}}>
          {SCENE2.photos.map((src, i) => {
            const start = i * S2.photoStagger;
            const p = smooth(frame, start, S2.photoAnim);
            const o = interpolate(frame, [start, start + S2.photoAnim], [0, 1], clamp);
            const col = i % COLS;
            const row = Math.floor(i / COLS);
            return (
              <div
                key={src}
                style={{
                  position: 'absolute',
                  left: GRID_LEFT + col * (CELL_W + GAP),
                  top: GRID_TOP + row * (CELL_H + GAP),
                  width: CELL_W,
                  height: CELL_H,
                  opacity: o,
                  transform: `scale(${0.6 + 0.4 * p})`,
                }}
              >
                <AssetOrPlaceholder src={src} labelSize={22} />
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ---- Bagian B: 3 cuplikan video full screen ---- */}
      {SCENE2.clips.map((c, i) => {
        const start = S2_GRID_END + i * S2_CLIP_DUR;
        const end = start + S2_CLIP_DUR;
        if (frame < start - S2.clipTransition || frame > end + S2.clipTransition) return null;
        const inP = ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const isLast = i === SCENE2.clips.length - 1;
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const quoteP = smooth(frame, start + 6, 14);
        const labelP = smooth(frame, start + 14, 14);
        return (
          <AbsoluteFill
            key={c.video}
            style={{
              transform: `translateX(${(1 - inP) * 1080 - outP * 300}px)`,
              opacity: 1 - outP * 0.6,
              zIndex: i + 1,
            }}
          >
            <AbsoluteFill style={{transform: `scale(${kenBurns})`}}>
              <AssetOrPlaceholder src={c.video} radius={0} labelSize={44} hint={`cuplikan ${i + 1} · ±${(S2_CLIP_DUR / 30).toFixed(1)} dtk`} />
            </AbsoluteFill>
            <AbsoluteFill style={{background: 'linear-gradient(transparent 50%, rgba(10,20,30,0.85) 82%)'}} />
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
          </AbsoluteFill>
        );
      })}
    </SceneFade>
  );
};
