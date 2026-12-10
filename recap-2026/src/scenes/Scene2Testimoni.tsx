import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {Haze} from '../components/Haze';
import {KineticText} from '../components/KineticText';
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
  const hazeIn = smooth(frame, S2.hazeIn, 22);
  const lineP = smooth(frame, S2.textIn, 14);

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

      {/* ===== Siluet biru transparan + "ini kata mereka" ===== */}
      {grow < 1 && (
        <div style={{position: 'absolute', inset: 0, opacity: 1 - titleOut}}>
          <Haze progress={hazeIn} rgb="48,100,209" strength={0.82} height={1250} />
          <div
            style={{
              position: 'absolute',
              top: 300,
              left: 40,
              width: 870,
              textAlign: 'center',
              fontFamily: FONT,
              fontWeight: 500,
              fontSize: 50,
              color: 'rgba(255,255,255,0.92)',
              opacity: lineP,
              transform: `translateY(${(1 - lineP) * 20}px)`,
              textShadow: '0 4px 18px rgba(20,40,90,0.35)',
            }}
          >
            {SCENE2.topLine}
          </div>
          <div style={{position: 'absolute', top: 380, left: 20, width: 910}}>
            <KineticText
              text={SCENE2.mainLine}
              start={S2.textIn + 14}
              fontSize={104}
              wordStagger={5}
              color="#fff"
              style={{textShadow: '0 6px 24px rgba(20,40,90,0.4)', letterSpacing: -1.5}}
            />
          </div>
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
