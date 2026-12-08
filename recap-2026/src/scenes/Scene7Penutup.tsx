import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {KineticText} from '../components/KineticText';
import {clamp, ease, smooth} from '../components/anim';
import {BRAND, SCENE7} from '../data';
import {S7} from '../timing';
import {COLORS, FONT} from '../theme';

const YEAR_STYLE: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontFamily: FONT,
  fontWeight: 800,
  fontSize: 280,
  color: '#fff',
  backfaceVisibility: 'hidden',
  letterSpacing: -4,
};

export const Scene7Penutup: React.FC = () => {
  const frame = useCurrentFrame();

  // flip vertikal: 2026 berputar ke atas (0 → -90°), 2027 masuk dari bawah (90° → 0)
  const flip = ease(frame, [S7.flipStart, S7.flipStart + S7.flipDur], [0, 1], Easing.inOut(Easing.cubic));
  const oldRot = interpolate(flip, [0, 0.5], [0, -90], clamp);
  const newRot = interpolate(flip, [0.5, 1], [90, 0], clamp);
  const lift = smooth(frame, S7.ctaIn - 15, 25);
  const intro = smooth(frame, 0, 18);
  const flash = interpolate(frame, [S7.flipStart + S7.flipDur, S7.flipStart + S7.flipDur + 15], [1, 0], clamp) * (flip >= 1 ? 1 : 0);

  const footer = smooth(frame, S7.footerIn, 20);

  return (
    <SceneFade fadeOut={false}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, ${COLORS.darkBlue} 0%, ${COLORS.navy} 70%)`}} />

      {/* Angka tahun */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          width: 950,
          top: 480 - lift * 160,
          height: 320,
          perspective: 1200,
          transform: `scale(${(0.8 + 0.2 * intro) * (1 - lift * 0.25)})`,
          opacity: intro,
        }}
      >
        {flip < 0.5 && <div style={{...YEAR_STYLE, transform: `rotateX(${oldRot}deg)`, transformOrigin: '50% 50%'}}>{SCENE7.from}</div>}
        {flip >= 0.5 && (
          <div style={{...YEAR_STYLE, color: COLORS.teal, transform: `rotateX(${newRot}deg)`, textShadow: `0 0 ${80 * flash}px ${COLORS.teal}`}}>
            {SCENE7.to}
          </div>
        )}
      </div>

      {/* CTA (per baris) */}
      <div style={{position: 'absolute', top: 740, left: 60, width: 850, display: 'flex', flexDirection: 'column', gap: 6}}>
        {SCENE7.ctaLines.map((line, i) =>
          frame >= S7.ctaIn + i * S7.ctaStep - 1 ? (
            <KineticText key={i} text={line} start={S7.ctaIn + i * S7.ctaStep} fontSize={70} color={i === 1 ? COLORS.teal : '#fff'} />
          ) : null,
        )}
      </div>

      {/* Footer: logo + website + WA (di atas garis safe zone) */}
      <div
        style={{
          position: 'absolute',
          top: 1190,
          left: 60,
          width: 850,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          opacity: footer,
          transform: `translateY(${(1 - footer) * 40}px)`,
          fontFamily: FONT,
          color: '#fff',
        }}
      >
        <div style={{width: 300, height: 110}}>
          <AssetOrPlaceholder src={BRAND.logo} labelSize={18} radius={18} />
        </div>
        <div style={{fontSize: 40, fontWeight: 700}}>{BRAND.website}</div>
        <div style={{fontSize: 36, fontWeight: 600, color: COLORS.green}}>WA {BRAND.whatsapp}</div>
      </div>
    </SceneFade>
  );
};
