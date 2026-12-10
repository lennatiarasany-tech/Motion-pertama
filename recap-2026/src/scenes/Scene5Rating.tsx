import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {PhoneMockup} from '../components/PhoneMockup';
import {KineticText} from '../components/KineticText';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE5} from '../data';
import {S5} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

const PHONE_W = 720;
const PHONE_H = 1440;
const CARD_H = 230;
const CARD_GAP = 22;
const LIST_TOP = 210;
const VIEW_CENTER = 640;

const Stars: React.FC<{n: number; size: number}> = ({n, size}) => (
  <span style={{color: '#F5B301', fontSize: size, letterSpacing: 2}}>{'★'.repeat(n)}</span>
);

export const Scene5Rating: React.FC = () => {
  const frame = useCurrentFrame();

  // scroll: diam di tiap ulasan yang di-highlight
  const targets = SCENE5.highlighted.map((idx) => -(LIST_TOP + idx * (CARD_H + CARD_GAP) + CARD_H / 2 - VIEW_CENTER));
  const keys: number[] = [S5.highlights[0] - 25];
  const vals: number[] = [0];
  S5.highlights.forEach((h, i) => {
    keys.push(h + 2, h + S5.highlightDur - 6);
    vals.push(targets[i], targets[i]);
  });
  const scroll = interpolate(frame, keys, vals, {...clamp, easing: Easing.inOut(Easing.cubic)});

  const phoneIn = smooth(frame, S5.phoneIn, 20);
  const phoneOut = ease(frame, [S5.phoneOut, S5.phoneOut + 20], [0, 1]);
  const outro = ease(frame, [S5.textIn, S5.textIn + 28], [0, 1], Easing.out(Easing.cubic));
  const cardsY = interpolate(outro, [0, 1], [0, 110]);

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* ---- HP + ulasan ---- */}
      {phoneOut < 1 && (
        <div
          style={{
            position: 'absolute',
            left: 475 - PHONE_W / 2,
            top: 170,
            transform: `translateY(${(1 - phoneIn) * 200 + phoneOut * -80}px) scale(${1 - phoneOut * 0.25})`,
            opacity: (1 - phoneOut) * phoneIn,
          }}
        >
          <PhoneMockup width={PHONE_W} height={PHONE_H}>
            <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: `translateY(${scroll}px)`, fontFamily: FONT}}>
              <div style={{height: LIST_TOP - 30, padding: '80px 36px 0', boxSizing: 'border-box'}}>
                <div style={{fontSize: 36, fontWeight: 700, color: COLORS.navy}}>Rating dan ulasan</div>
                <div style={{fontSize: 22, color: '#6B7785', marginTop: 4}}>[Halaman ulasan dummy]</div>
              </div>
              {SCENE5.reviews.map((r, i) => {
                const hIdx = SCENE5.highlighted.indexOf(i);
                let h = 0;
                if (hIdx >= 0) {
                  const hs = S5.highlights[hIdx];
                  h = interpolate(frame, [hs, hs + 8, hs + S5.highlightDur - 8, hs + S5.highlightDur], [0, 1, 1, 0], clamp);
                }
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: 28,
                      right: 28,
                      top: LIST_TOP + i * (CARD_H + CARD_GAP),
                      height: CARD_H,
                      borderRadius: 22,
                      background: '#fff',
                      border: `${3 + h * 4}px solid ${h > 0.01 ? COLORS.teal : '#DDE1E6'}`,
                      boxShadow: h > 0.01 ? `0 0 ${30 * h}px ${COLORS.teal}88` : 'none',
                      padding: 24,
                      boxSizing: 'border-box',
                      transform: `scale(${1 + h * 0.05})`,
                      zIndex: h > 0 ? 2 : 1,
                    }}
                  >
                    <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                      <div style={{width: 56, height: 56, borderRadius: 28, background: '#C5CCD3'}} />
                      <div style={{fontSize: 26, fontWeight: 700, color: '#2A3440'}}>{r.nama}</div>
                    </div>
                    <div style={{marginTop: 10}}>
                      <Stars n={r.bintang} size={28} />
                    </div>
                    <div style={{marginTop: 8, height: 16, width: '92%', borderRadius: 8, background: '#D5DAE0'}} />
                    <div style={{marginTop: 10, height: 16, width: '70%', borderRadius: 8, background: '#D5DAE0'}} />
                  </div>
                );
              })}
            </div>
          </PhoneMockup>
        </div>
      )}

      {/* ---- Kartu rating besar ---- */}
      {frame >= S5.cardsIn - 2 &&
        SCENE5.ratings.map((r, i) => {
          const p = pop(frame, S5.cardsIn + i * 8, {damping: 12});
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 55 + i * 440,
                top: 620 + cardsY,
                width: 410,
                height: 440,
                borderRadius: 36,
                background: i === 0 ? COLORS.blue : COLORS.teal,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT,
                color: '#fff',
                boxShadow: '0 24px 50px rgba(27,43,59,0.25)',
                transform: `translateY(${(1 - p) * 120}px) scale(${0.7 + 0.3 * p})`,
                opacity: interpolate(frame, [S5.cardsIn + i * 8, S5.cardsIn + i * 8 + 8], [0, 1], clamp),
              }}
            >
              <div style={{fontSize: 70, color: '#FFD54A'}}>★</div>
              <div style={{fontSize: 110, fontWeight: 700, lineHeight: 1}}>{r.nilai}</div>
              <div style={{fontSize: 38, fontWeight: 700, marginTop: 14}}>{r.toko}</div>
            </div>
          );
        })}

      {/* Siluet putih + judul penutup */}
      <Haze progress={outro} height={900} />
      {frame >= S5.textIn && (
        <div style={{position: 'absolute', top: 250, left: 50, width: 850}}>
          <KineticText text={SCENE5.closing} start={S5.textIn + 6} fontSize={78} color={COLORS.navy} highlight={['prioritas']} />
        </div>
      )}
    </SceneFade>
  );
};
