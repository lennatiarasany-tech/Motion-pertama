import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, pop} from '../components/anim';
import {BRAND, SCENE6} from '../data';
import {S6} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

const CX = 475;
const CY = 820;
const ICON = 190;
const POS = [
  {x: 235, y: 470},
  {x: 715, y: 470},
  {x: 235, y: 1170},
  {x: 715, y: 1170},
];

export const Scene6Ekosistem: React.FC = () => {
  const frame = useCurrentFrame();
  const logoP = pop(frame, S6.logoIn, {damping: 10});
  const breathe = 1 + 0.015 * Math.sin(frame / 10);

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />
      {/* cahaya putih lembut di belakang logo */}
      <div
        style={{
          position: 'absolute',
          left: CX - 450,
          top: CY - 450,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0) 65%)',
          opacity: logoP,
        }}
      />

      {/* Garis penghubung */}
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {POS.map((p, i) => {
          const soon = SCENE6.products[i].soon;
          const start = soon ? S6.soonLinesIn : S6.activeLinesIn;
          const len = Math.hypot(p.x - CX, p.y - CY);
          const draw = ease(frame, [start + (i % 2) * 6, start + (i % 2) * 6 + S6.lineDur], [0, 1]);
          return (
            <line
              key={i}
              x1={CX}
              y1={CY}
              x2={p.x}
              y2={p.y}
              stroke={soon ? 'rgba(27,43,59,0.25)' : COLORS.teal}
              strokeWidth={5}
              strokeDasharray={len}
              strokeDashoffset={len * (1 - draw)}
              strokeLinecap="round"
            />
          );
        })}
      </svg>

      {/* Ikon produk */}
      {SCENE6.products.map((pr, i) => {
        const start = pr.soon ? S6.soonIconsIn : S6.activeIconsIn + (i % 2) * 8;
        const p = pop(frame, start, {damping: 11});
        const lit = pr.soon ? 0 : ease(frame, [start + 10, start + 30], [0, 1]);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: POS[i].x - ICON / 2,
              top: POS[i].y - ICON / 2,
              width: ICON,
              transform: `scale(${p})`,
              opacity: interpolate(frame, [start, start + 6], [0, 1], clamp),
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              fontFamily: FONT,
            }}
          >
            <div
              style={{
                width: ICON,
                height: ICON,
                borderRadius: 44,
                filter: pr.soon ? 'blur(8px) grayscale(1)' : undefined,
                opacity: pr.soon ? 0.5 : 1,
                boxShadow: lit > 0 ? `0 0 ${50 * lit}px ${COLORS.teal}` : '0 14px 30px rgba(27,43,59,0.15)',
              }}
            >
              <AssetOrPlaceholder src={pr.icon} labelSize={15} radius={44} />
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: pr.soon ? 28 : 32,
                fontWeight: 700,
                color: pr.soon ? 'rgba(27,43,59,0.55)' : COLORS.navy,
                whiteSpace: 'nowrap',
                ...(pr.soon ? {padding: '6px 16px', border: '2px dashed rgba(27,43,59,0.35)', borderRadius: 20} : {}),
              }}
            >
              {pr.label}
            </div>
          </div>
        );
      })}

      {/* Logo tengah */}
      <div
        style={{
          position: 'absolute',
          left: CX - 180,
          top: CY - 90,
          width: 360,
          height: 180,
          transform: `scale(${logoP * breathe})`,
          borderRadius: 30,
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 20px 50px rgba(48,100,209,0.3)`,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 64,
          color: COLORS.blue,
          letterSpacing: 2,
        }}
      >
        {BRAND.name}
      </div>

      {frame >= S6.textIn && (
        <div style={{position: 'absolute', top: 1360, left: 50, width: 850}}>
          <KineticText text={SCENE6.closing} start={S6.textIn} fontSize={64} color={COLORS.navy} highlight={['Digikes,']} />
        </div>
      )}
    </SceneFade>
  );
};
