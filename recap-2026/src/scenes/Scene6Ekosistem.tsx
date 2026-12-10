import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, pop, smooth} from '../components/anim';
import {BRAND, SCENE6} from '../data';
import {S6} from '../timing';
import {COLORS, FONT, LIGHT_CARD, SKY_BG} from '../theme';

// Adegan 6 · "Dan melebarkan sayap ke bisnis lainnya bersama Digikes"
const CX = 475;
const CY = 660; // logo Digikes
const CARD_W = 410;
const CARD_H = 300;
const CARDS = [
  {x: 50, y: 850},
  {x: 490, y: 850},
  {x: 50, y: 1180},
  {x: 490, y: 1180},
];
const ACCENTS = [COLORS.blue, COLORS.teal, COLORS.green, COLORS.purple];

export const Scene6Ekosistem: React.FC = () => {
  const frame = useCurrentFrame();
  const hazeP = smooth(frame, S6.titleIn, 22);
  const logoP = pop(frame, S6.logoIn, {damping: 10});
  const breathe = 1 + 0.015 * Math.sin(frame / 10);

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />
      <Haze progress={hazeP} height={800} />

      <div style={{position: 'absolute', top: 200, left: 20, width: 910}}>
        {SCENE6.title.map((t, i) => (
          <KineticText key={i} text={t} start={S6.titleIn + 6 + i * 16} fontSize={i === 0 ? 50 : 80} style={{flexWrap: 'nowrap', whiteSpace: 'nowrap'}} color={i === 0 ? COLORS.navy : COLORS.blue} />
        ))}
      </div>

      {/* Garis dari logo ke tiap cabang */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {CARDS.map((c, i) => {
          const tx = c.x + CARD_W / 2;
          const ty = c.y + 20;
          const len = Math.hypot(tx - CX, ty - CY);
          const start = S6.firstBranch + i * S6.branchStagger - 10;
          const draw = ease(frame, [start, start + S6.lineDur], [0, 1]);
          return (
            <line key={i} x1={CX} y1={CY} x2={tx} y2={ty} stroke={ACCENTS[i]} strokeWidth={5} strokeDasharray={len} strokeDashoffset={len * (1 - draw)} strokeLinecap="round" opacity={0.6} />
          );
        })}
      </svg>

      {/* Kartu cabang: logo + nama + keterangan */}
      {SCENE6.branches.map((b, i) => {
        const start = S6.firstBranch + i * S6.branchStagger;
        const p = pop(frame, start, {damping: 12});
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: CARDS[i].x,
              top: CARDS[i].y,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 30,
              ...LIGHT_CARD,
              borderTop: `8px solid ${ACCENTS[i]}`,
              boxSizing: 'border-box',
              padding: 24,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              fontFamily: FONT,
              transform: `translateY(${(1 - p) * 80}px) scale(${0.8 + 0.2 * p})`,
              opacity: interpolate(frame, [start, start + 8], [0, 1], clamp),
            }}
          >
            <div style={{width: 120, height: 120, flexShrink: 0}}>
              <AssetOrPlaceholder src={b.logo} labelSize={11} radius={28} fit="contain" />
            </div>
            <div style={{marginTop: 14, fontSize: 36, fontWeight: 700, color: COLORS.navy, lineHeight: 1.1}}>{b.nama}</div>
            <div style={{marginTop: 6, fontSize: 24, fontWeight: 400, color: 'rgba(27,43,59,0.7)'}}>{b.ket}</div>
          </div>
        );
      })}

      {/* Logo Digikes */}
      <div
        style={{
          position: 'absolute',
          left: CX - 170,
          top: CY - 75,
          width: 340,
          height: 150,
          transform: `scale(${logoP * breathe})`,
          borderRadius: 30,
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 20px 50px rgba(48,100,209,0.3)`,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 60,
          color: COLORS.blue,
          letterSpacing: 2,
        }}
      >
        {BRAND.name}
      </div>
    </SceneFade>
  );
};
