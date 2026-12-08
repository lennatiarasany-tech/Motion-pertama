import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

// Kartu putih "Testimoni Mitra" di tengah layar
const CARD = {cx: 540, cy: 900, w: 620, h: 330};
const CARD_RECT = {x: CARD.cx - CARD.w / 2, y: CARD.cy - CARD.h / 2};
const TEXT_SIZE = 96;

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = ease(frame, [S2.introEnd, S2.introEnd + S2.firstClipGrow], [0, 1], Easing.inOut(Easing.cubic));

  // kartu
  const cardP = pop(frame, S2.cardIn, {damping: 13, stiffness: 150});
  const cardBreathe = interpolate(frame, [S2.cardIn + 20, S2.introEnd], [1, 1.04], clamp);

  // rekaman scrolling: terbuka melingkar dari kartu
  const reveal = ease(frame, [S2.scrollIn, S2.scrollIn + S2.scrollReveal], [0, 1], Easing.inOut(Easing.cubic));
  const scrollScale = interpolate(reveal, [0, 1], [1.15, 1]);

  let wordIdx = 0;

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* ===== Rekaman scrolling testimoni ===== */}
      {grow < 1 && (
        <Sequence from={S2.scrollIn} layout="none">
          <AbsoluteFill
            style={{
              clipPath: `circle(${reveal * 1250}px at ${CARD.cx}px ${CARD.cy}px)`,
              transform: `scale(${scrollScale})`,
              transformOrigin: `${CARD.cx}px ${CARD.cy}px`,
            }}
          >
            <AssetOrPlaceholder src={SCENE2.scrollVideo} radius={0} labelSize={40} playbackRate={SCENE2.scrollSpeed} />
            {/* sedikit gelap di sekitar kartu supaya kartu menonjol */}
            <AbsoluteFill
              style={{
                background: `radial-gradient(ellipse 70% 40% at ${CARD.cx}px ${CARD.cy}px, rgba(27,43,59,0.35) 0%, rgba(27,43,59,0.1) 70%)`,
              }}
            />
          </AbsoluteFill>
        </Sequence>
      )}

      {/* ===== Kartu "Testimoni Mitra" ===== */}
      {grow < 1 && (
        <div
          style={{
            position: 'absolute',
            left: CARD_RECT.x,
            top: CARD_RECT.y,
            width: CARD.w,
            height: CARD.h,
            borderRadius: 32,
            background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 55%, #E6EFFC 100%)',
            boxShadow: '0 30px 70px rgba(27,43,59,0.35)',
            transform: `scale(${(0.6 + 0.4 * cardP) * cardBreathe})`,
            opacity: interpolate(frame, [S2.cardIn, S2.cardIn + 6], [0, 1], clamp),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONT,
          }}
        >
          {SCENE2.textLines.map((line, li) => {
            const isBrand = li === SCENE2.textLines.length - 1;
            return (
              <div
                key={li}
                style={{
                  fontSize: TEXT_SIZE,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: -2,
                  color: isBrand ? COLORS.blue : COLORS.navy,
                  display: 'flex',
                  columnGap: TEXT_SIZE * 0.25,
                }}
              >
                {line.split(' ').map((w) => {
                  const st = S2.textIn + wordIdx++ * 6;
                  const wp = pop(frame, st, {damping: 13, stiffness: 150});
                  return (
                    <span
                      key={w}
                      style={{
                        display: 'inline-block',
                        opacity: interpolate(frame, [st, st + 6], [0, 1], clamp),
                        transform: `translateY(${(1 - wp) * 30}px)`,
                      }}
                    >
                      {w}
                    </span>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* ===== Cuplikan testimoni ===== */}
      {SCENE2.clips.map((c, i) => {
        const start = S2.introEnd + i * S2.clipDur;
        const end = start + S2.clipDur;
        const isFirst = i === 0;
        const isLast = i === SCENE2.clips.length - 1;
        if (frame < start - (isFirst ? 0 : S2.clipTransition) || frame > end + S2.clipTransition) return null;

        // cuplikan 1: membesar dari kartu; cuplikan 2–3: masuk dari kanan
        const inP = isFirst ? grow : ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const textStart = start + (isFirst ? S2.firstClipGrow : 6);
        const quoteP = smooth(frame, textStart, 14);
        const labelP = smooth(frame, textStart + 8, 14);

        // kotak awal cuplikan 1 = posisi kartu "Testimoni Mitra"
        const b = 1.04;
        const from = {x: CARD.cx - (CARD.w / 2) * b, y: CARD.cy - (CARD.h / 2) * b, w: CARD.w * b, h: CARD.h * b};
        const w = isFirst ? interpolate(inP, [0, 1], [from.w, 1080]) : 1080;
        const h = isFirst ? interpolate(inP, [0, 1], [from.h, 1920]) : 1920;

        const box: React.CSSProperties = isFirst
          ? {
              left: interpolate(inP, [0, 1], [from.x, 0]),
              top: interpolate(inP, [0, 1], [from.y, 0]),
              width: w,
              height: h,
              borderRadius: interpolate(inP, [0, 1], [32, 0]),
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
