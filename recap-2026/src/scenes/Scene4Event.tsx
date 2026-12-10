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

// Adegan 5 · "Kami juga mendukung pertumbuhan apotek mitra"
const STRIP_H = 220;
const STRIP_GAP = 24;
const STRIP_W = 870;
const LEFT = 40;
const TOP = 540;
const ACCENTS = [COLORS.blue, COLORS.teal, COLORS.green, COLORS.purple];

export const Scene4Event: React.FC = () => {
  const frame = useCurrentFrame();
  const hazeP = smooth(frame, S4.titleIn, 22);

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />
      <Haze progress={hazeP} height={950} />

      <div style={{position: 'absolute', top: 230, left: 20, width: 910}}>
        {SCENE4.title.map((t, i) => (
          <KineticText key={i} text={t} start={S4.titleIn + 6 + i * 14} fontSize={i === 0 ? 58 : 68} color={COLORS.navy} highlight={['pertumbuhan']} style={{flexWrap: 'nowrap', whiteSpace: 'nowrap'}} />
        ))}
      </div>

      {SCENE4.strips.map((s, i) => {
        const start = S4.firstStrip + i * S4.stripStagger;
        const inP = ease(frame, [start, start + S4.stripIn], [0, 1], Easing.out(Easing.exp));
        const fromLeft = i % 2 === 1;
        const zoom = interpolate(frame, [start, start + 200], [1.12, 1], clamp);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: LEFT,
              top: TOP + i * (STRIP_H + STRIP_GAP),
              width: STRIP_W,
              height: STRIP_H,
              borderRadius: 26,
              ...LIGHT_CARD,
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              padding: 16,
              boxSizing: 'border-box',
              opacity: interpolate(inP, [0, 0.3], [0, 1], clamp),
              transform: `translateX(${(1 - inP) * (fromLeft ? -1000 : 1000)}px)`,
            }}
          >
            <div style={{width: 420, height: STRIP_H - 32, flexShrink: 0, borderRadius: 16, overflow: 'hidden'}}>
              <div style={{width: '100%', height: '100%', transform: `scale(${zoom})`}}>
                <AssetOrPlaceholder src={s.foto} labelSize={17} radius={0} hint="foto / video kegiatan" />
              </div>
            </div>
            <div style={{fontFamily: FONT, color: COLORS.navy}}>
              <div style={{width: 54, height: 8, borderRadius: 4, background: ACCENTS[i], marginBottom: 14}} />
              <div style={{fontSize: 44, fontWeight: 700, lineHeight: 1.1}}>{s.judul}</div>
            </div>
          </div>
        );
      })}
    </SceneFade>
  );
};
