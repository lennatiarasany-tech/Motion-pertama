import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {ReelsTitle} from '../components/ReelsTitle';
import {clamp, ease, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2} from '../timing';
import {COLORS, FONT, FONT_SCRIPT, HARD_SHADOW, SKY_BG} from '../theme';

// Gaya Reels: video penuh layar + judul kuning di tengah
const CENTER = {x: 475, y: 900};
const START_BOX = {w: 820, h: 420}; // kotak awal cuplikan 1 membesar

const Darken: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 85% 45% at ${CENTER.x}px ${CENTER.y}px, rgba(10,16,24,0.62) 0%, rgba(10,16,24,0.32) 75%)`,
    }}
  />
);

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = ease(frame, [S2.introEnd, S2.introEnd + S2.firstClipGrow], [0, 1], Easing.inOut(Easing.cubic));
  const reveal = ease(frame, [0, S2.scrollReveal], [0, 1], Easing.inOut(Easing.cubic));
  const titleOut = ease(frame, [S2.introEnd - 8, S2.introEnd + 6], [0, 1]);
  const drift = interpolate(frame, [S2.titleIn, S2.introEnd], [1, 1.05], clamp);

  return (
    <SceneFade bg={SKY_BG} fadeIn={false}>
      <SkyGrid drift={frame} />

      {/* ===== Rekaman scrolling testimoni ===== */}
      {grow < 1 && (
        <AbsoluteFill
          style={{
            clipPath: `circle(${reveal * 1250}px at ${CENTER.x}px ${CENTER.y}px)`,
            transform: `scale(${interpolate(reveal, [0, 1], [1.15, 1])})`,
            transformOrigin: `${CENTER.x}px ${CENTER.y}px`,
          }}
        >
          <AssetOrPlaceholder src={SCENE2.scrollVideo} radius={0} labelSize={40} playbackRate={SCENE2.scrollSpeed} />
          <Darken />
        </AbsoluteFill>
      )}

      {/* ===== Judul kuning gaya Reels ===== */}
      {grow < 1 && (
        <div
          style={{
            position: 'absolute',
            left: CENTER.x - 430,
            top: CENTER.y - 210,
            width: 860,
            height: 420,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 1 - titleOut,
            transform: `scale(${drift * (1 + titleOut * 0.15)})`,
          }}
        >
          <ReelsTitle title={SCENE2.title} script={SCENE2.script} start={S2.titleIn} />
        </div>
      )}

      {/* ===== Cuplikan testimoni ===== */}
      {SCENE2.clips.map((c, i) => {
        const start = S2.introEnd + i * S2.clipDur;
        const end = start + S2.clipDur;
        const isFirst = i === 0;
        const isLast = i === SCENE2.clips.length - 1;
        if (frame < start - (isFirst ? 0 : S2.clipTransition) || frame > end + S2.clipTransition) return null;

        // cuplikan 1 membesar dari tengah; cuplikan 2–3 masuk cepat dari kanan
        const inP = isFirst ? grow : ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const textStart = start + (isFirst ? S2.firstClipGrow : 6);
        const quoteP = smooth(frame, textStart, 14);
        const labelP = smooth(frame, textStart + 10, 14);

        const w = isFirst ? interpolate(inP, [0, 1], [START_BOX.w, 1080]) : 1080;
        const h = isFirst ? interpolate(inP, [0, 1], [START_BOX.h, 1920]) : 1920;
        const box: React.CSSProperties = isFirst
          ? {
              left: interpolate(inP, [0, 1], [CENTER.x - START_BOX.w / 2, 0]),
              top: interpolate(inP, [0, 1], [CENTER.y - START_BOX.h / 2, 0]),
              width: w,
              height: h,
              borderRadius: interpolate(inP, [0, 1], [28, 0]),
              opacity: interpolate(inP, [0, 0.12], [0, 1], clamp),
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
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                width: 1080,
                height: 1920,
                transform: `translate(${(w - 1080) / 2}px, ${(h - 1920) / 2}px) scale(${kenBurns})`,
              }}
            >
              <AssetOrPlaceholder src={c.video} radius={0} labelSize={44} hint={`cuplikan ${i + 1} · ${(S2.clipDur / 30).toFixed(1)} dtk`} />
              <AbsoluteFill style={{background: 'linear-gradient(transparent 45%, rgba(10,16,24,0.75) 80%)'}} />
            </div>
            {inP > 0.95 && (
              <div style={{position: 'absolute', left: 60, width: 830, top: 1110, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
                <div
                  style={{
                    fontFamily: FONT,
                    fontWeight: 700,
                    fontSize: 64,
                    lineHeight: 1.1,
                    color: COLORS.yellow,
                    textShadow: HARD_SHADOW,
                    opacity: quoteP,
                    transform: `scale(${0.9 + 0.1 * quoteP})`,
                  }}
                >
                  {c.quote}
                </div>
                <div
                  style={{
                    marginTop: 22,
                    fontFamily: FONT_SCRIPT,
                    fontSize: 52,
                    color: '#fff',
                    textShadow: '3px 3px 0 #2A1E10, 0 8px 20px rgba(0,0,0,0.5)',
                    opacity: labelP,
                    transform: `rotate(-2deg) translateY(${(1 - labelP) * 12}px)`,
                  }}
                >
                  {c.nama}, {c.apotek}, {c.kota}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </SceneFade>
  );
};
