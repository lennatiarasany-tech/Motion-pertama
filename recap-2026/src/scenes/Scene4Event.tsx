import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, smooth} from '../components/anim';
import {SCENE4} from '../data';
import {S4} from '../timing';
import {COLORS, FONT} from '../theme';

const STRIP_H = 220;
const STRIP_GAP = 28;
const STRIP_W = 870;
const LEFT = 60;
const TOP = 250;
const ACCENTS = [COLORS.blue, COLORS.teal, COLORS.green, COLORS.darkBlue];

export const Scene4Event: React.FC = () => {
  const frame = useCurrentFrame();
  const outro = smooth(frame, S4.outroStart, 25);

  return (
    <SceneFade>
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
              top: TOP + i * (STRIP_H + STRIP_GAP) - outro * 40,
              width: STRIP_W,
              height: STRIP_H,
              borderRadius: 26,
              background: 'rgba(255,255,255,0.07)',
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
            <div style={{fontFamily: FONT, color: '#fff'}}>
              <div style={{fontSize: 36, fontWeight: 700, lineHeight: 1.15}}>{s.judul}</div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 6}}>
                <span style={{fontSize: 84, fontWeight: 800, color: ACCENTS[i] === COLORS.darkBlue ? '#7FA6F0' : ACCENTS[i], fontVariantNumeric: 'tabular-nums'}}>{n}</span>
                <span style={{fontSize: 34, fontWeight: 600, color: COLORS.textMuted}}>{s.satuan}</span>
              </div>
            </div>
          </div>
        );
      })}

      {frame >= S4.outroStart && (
        <AbsoluteFill>
          <div style={{position: 'absolute', top: 1250, left: 60, width: 850}}>
            <KineticText text={SCENE4.closing} start={S4.outroStart + 6} fontSize={74} />
          </div>
        </AbsoluteFill>
      )}
    </SceneFade>
  );
};
