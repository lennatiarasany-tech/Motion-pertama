import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, smooth} from '../components/anim';
import {SCENE4} from '../data';
import {S4} from '../timing';
import {COLORS, FONT, LIGHT_CARD, SKY_BG} from '../theme';

const STRIP_H = 220;
const STRIP_GAP = 26;
const STRIP_W = 870;
const LEFT = 50;
const TOP = 330; // posisi awal strip (turun 140 px saat judul muncul)
const ACCENTS = [COLORS.blue, COLORS.teal, COLORS.green, COLORS.purple];

export const Scene4Event: React.FC = () => {
  const frame = useCurrentFrame();
  const outro = ease(frame, [S4.outroStart, S4.outroStart + 28], [0, 1], Easing.out(Easing.cubic));

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {SCENE4.strips.map((s, i) => {
        const start = S4.firstStrip + i * S4.stripStagger;
        const inP = ease(frame, [start, start + S4.stripIn], [0, 1], Easing.out(Easing.exp));
        const cStart = start + S4.counterDelay;
        const n = Math.round(ease(frame, [cStart, cStart + S4.counterDur], [0, s.angka], Easing.out(Easing.cubic)));
        const pulse = 1 + 0.03 * Math.sin(Math.PI * interpolate(frame, [S4.outroStart + i * 3, S4.outroStart + 14 + i * 3], [0, 1], clamp));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: LEFT,
              top: TOP + outro * 140 + i * (STRIP_H + STRIP_GAP),
              width: STRIP_W,
              height: STRIP_H,
              borderRadius: 26,
              ...LIGHT_CARD,
              borderLeft: `10px solid ${ACCENTS[i]}`,
              display: 'flex',
              alignItems: 'center',
              gap: 30,
              padding: 18,
              boxSizing: 'border-box',
              opacity: interpolate(inP, [0, 0.3], [0, 1], clamp),
              transform: `translateX(${(1 - inP) * 1000}px) scale(${pulse})`,
            }}
          >
            <div style={{width: 300, height: STRIP_H - 36, flexShrink: 0}}>
              <AssetOrPlaceholder src={s.foto} labelSize={18} radius={14} />
            </div>
            <div style={{fontFamily: FONT, color: COLORS.navy}}>
              <div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.15}}>{s.judul}</div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6}}>
                <span style={{fontSize: 88, fontWeight: 700, color: ACCENTS[i], fontVariantNumeric: 'tabular-nums'}}>{n}</span>
                <span style={{fontSize: 34, fontWeight: 500, color: 'rgba(27,43,59,0.6)'}}>{s.satuan}</span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Siluet putih + judul penutup di atas */}
      <Haze progress={outro} height={900} />
      {frame >= S4.outroStart && (
        <div style={{position: 'absolute', top: 210, left: 50, width: 850}}>
          <KineticText text={SCENE4.closing} start={S4.outroStart + 6} fontSize={64} color={COLORS.navy} highlight={['mitra']} />
        </div>
      )}
    </SceneFade>
  );
};
