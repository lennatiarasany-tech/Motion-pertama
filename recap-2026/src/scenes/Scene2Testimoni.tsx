import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2} from '../timing';
import {COLORS, FONT, FONT_SCRIPT, SKY_BG} from '../theme';

// Area judul di tengah (juga titik awal cuplikan 1 membesar)
const CARD = {cx: 475, cy: 900, w: 820, h: 380};
const TITLE_SIZE = 128;
// bayangan tegas berlapis (gaya teks Reels)
const HARD_SHADOW = [1, 2, 3, 4, 5, 6, 7, 8].map((d) => `${d}px ${d}px 0 #2A1E10`).join(', ') + ', 0 14px 30px rgba(0,0,0,0.45)';

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = ease(frame, [S2.introEnd, S2.introEnd + S2.firstClipGrow], [0, 1], Easing.inOut(Easing.cubic));

  // rekaman scrolling: terbuka melingkar dari tengah
  const reveal = ease(frame, [S2.scrollIn, S2.scrollIn + S2.scrollReveal], [0, 1], Easing.inOut(Easing.cubic));
  const scrollScale = interpolate(reveal, [0, 1], [1.15, 1]);

  // judul & tulisan tangan
  const titleWords = SCENE2.title.split(' ');
  const textOut = ease(frame, [S2.introEnd - 8, S2.introEnd + 6], [0, 1]);
  const drift = interpolate(frame, [S2.titleIn, S2.introEnd], [1, 1.05], clamp);
  const write = ease(frame, [S2.subtitleIn, S2.subtitleIn + S2.subtitleDur], [0, 1], Easing.inOut(Easing.quad));

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* ===== Rekaman scrolling testimoni ===== */}
      {grow < 1 && (
        <AbsoluteFill
          style={{
            clipPath: `circle(${reveal * 1250}px at ${CARD.cx}px ${CARD.cy}px)`,
            transform: `scale(${scrollScale})`,
            transformOrigin: `${CARD.cx}px ${CARD.cy}px`,
          }}
        >
          <AssetOrPlaceholder src={SCENE2.scrollVideo} radius={0} labelSize={40} playbackRate={SCENE2.scrollSpeed} />
          {/* digelapkan supaya judul terbaca */}
          <AbsoluteFill
            style={{
              background: `radial-gradient(ellipse 85% 45% at ${CARD.cx}px ${CARD.cy}px, rgba(10,16,24,0.62) 0%, rgba(10,16,24,0.32) 75%)`,
            }}
          />
        </AbsoluteFill>
      )}

      {/* ===== Judul besar di tengah ===== */}
      {grow < 1 && (
        <div
          style={{
            position: 'absolute',
            left: CARD.cx - CARD.w / 2,
            top: CARD.cy - CARD.h / 2,
            width: CARD.w,
            height: CARD.h,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 1 - textOut,
            transform: `scale(${drift * (1 + textOut * 0.15)})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              columnGap: TITLE_SIZE * 0.22,
              fontFamily: FONT,
              fontWeight: 700,
              fontSize: TITLE_SIZE,
              lineHeight: 0.98,
              letterSpacing: -2,
              color: COLORS.yellow,
              textShadow: HARD_SHADOW,
              textAlign: 'center',
            }}
          >
            {titleWords.map((w, i) => {
              const st = S2.titleIn + i * S2.titleWordStep;
              const p = pop(frame, st, {damping: 11, stiffness: 200});
              return (
                <span
                  key={i}
                  style={{
                    display: 'inline-block',
                    opacity: interpolate(frame, [st, st + 3], [0, 1], clamp),
                    transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`,
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
          {/* tulisan tangan: tersingkap dari kiri ke kanan seperti ditulis */}
          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_SCRIPT,
              fontSize: 84,
              color: '#FFFFFF',
              textShadow: '3px 3px 0 #2A1E10, 0 8px 20px rgba(0,0,0,0.5)',
              clipPath: `inset(-20% ${(1 - write) * 100}% -20% -5%)`,
              transform: `rotate(-3deg) translateY(${(1 - write) * 8}px)`,
            }}
          >
            {SCENE2.subtitle}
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

        // cuplikan 1: membesar dari tengah; cuplikan 2–3: masuk dari kanan
        const inP = isFirst ? grow : ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const textStart = start + (isFirst ? S2.firstClipGrow : 6);
        const quoteP = smooth(frame, textStart, 14);
        const labelP = smooth(frame, textStart + 8, 14);

        // kotak awal cuplikan 1 = area judul di tengah
        const b = 1.0;
        const from = {x: CARD.cx - (CARD.w / 2) * b, y: CARD.cy - (CARD.h / 2) * b, w: CARD.w * b, h: CARD.h * b};
        const w = isFirst ? interpolate(inP, [0, 1], [from.w, 1080]) : 1080;
        const h = isFirst ? interpolate(inP, [0, 1], [from.h, 1920]) : 1920;

        const box: React.CSSProperties = isFirst
          ? {
              left: interpolate(inP, [0, 1], [from.x, 0]),
              top: interpolate(inP, [0, 1], [from.y, 0]),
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
              <AssetOrPlaceholder src={c.video} radius={0} labelSize={44} hint={`cuplikan ${i + 1} · ±${(S2.clipDur / 30).toFixed(1)} dtk`} />
              <AbsoluteFill style={{background: 'linear-gradient(transparent 50%, rgba(10,20,30,0.85) 82%)'}} />
            </div>
            {inP > 0.95 && (
              <>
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
              </>
            )}
          </div>
        );
      })}
    </SceneFade>
  );
};
