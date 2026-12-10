import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, smooth} from '../components/anim';
import {BRAND, SCENE7} from '../data';
import {S7} from '../timing';
import {COLORS, FONT, LIGHT_CARD, SKY_BG} from '../theme';

const YEAR_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: FONT,
  fontWeight: 700,
  fontSize: 280,
  backfaceVisibility: 'hidden',
  letterSpacing: -6,
};

export const Scene7Penutup: React.FC = () => {
  const frame = useCurrentFrame();

  // flip vertikal: 2026 berputar ke atas, 2027 masuk dari bawah
  const flip = ease(frame, [S7.flipStart, S7.flipStart + S7.flipDur], [0, 1], Easing.inOut(Easing.cubic));
  const oldRot = interpolate(flip, [0, 0.5], [0, -90], clamp);
  const newRot = interpolate(flip, [0.5, 1], [90, 0], clamp);
  const lift = smooth(frame, S7.ctaIn - 15, 25);
  const intro = smooth(frame, 0, 18);
  const haze = ease(frame, [0, 30], [0, 1]);
  const footer = smooth(frame, S7.footerIn, 20);

  return (
    <SceneFade bg={SKY_BG} fadeOut={false}>
      <SkyGrid drift={frame} />
      <Haze progress={haze} />

      {/* Angka tahun */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: 950,
          top: 480 - lift * 170,
          height: 320,
          perspective: 1200,
          transform: `scale(${(0.8 + 0.2 * intro) * (1 - lift * 0.25)})`,
          opacity: intro,
        }}
      >
        {flip < 0.5 && <div style={{...YEAR_STYLE, color: COLORS.navy, transform: `rotateX(${oldRot}deg)`}}>{SCENE7.from}</div>}
        {flip >= 0.5 && <div style={{...YEAR_STYLE, color: COLORS.blue, transform: `rotateX(${newRot}deg)`}}>{SCENE7.to}</div>}
      </div>

      {/* CTA per baris */}
      <div style={{position: 'absolute', top: 740, left: 50, width: 850, display: 'flex', flexDirection: 'column', gap: 6}}>
        {SCENE7.ctaLines.map((line, i) =>
          frame >= S7.ctaIn + i * S7.ctaStep - 1 ? (
            <KineticText key={i} text={line} start={S7.ctaIn + i * S7.ctaStep} fontSize={70} color={i === 1 ? COLORS.blue : COLORS.navy} />
          ) : null,
        )}
      </div>

      {/* Footer: logo + website + WA (di atas garis safe zone) */}
      <div
        style={{
          position: 'absolute',
          top: 1170,
          left: 125,
          width: 700,
          padding: '28px 0',
          borderRadius: 32,
          ...LIGHT_CARD,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          opacity: footer,
          transform: `translateY(${(1 - footer) * 40}px)`,
          fontFamily: FONT,
          color: COLORS.navy,
        }}
      >
        <div style={{width: 300, height: 100}}>
          <AssetOrPlaceholder src={BRAND.logo} labelSize={18} radius={18} />
        </div>
        <div style={{fontSize: 40, fontWeight: 700}}>{BRAND.website}</div>
        <div style={{fontSize: 36, fontWeight: 700, color: COLORS.green}}>WA {BRAND.whatsapp}</div>
      </div>
    </SceneFade>
  );
};
