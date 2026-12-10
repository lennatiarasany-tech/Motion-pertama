import React from 'react';
import {Easing, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {PhoneMockup} from '../components/PhoneMockup';
import {KineticText} from '../components/KineticText';
import {fileExists} from '../components/AssetOrPlaceholder';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE5} from '../data';
import {S5} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

// Adegan 4 · "Karena kepuasan mitra adalah prioritas"
// HP Play Store → HP App Store (geser) → kartu rating
const PHONE_W = 540;
const PHONE_H = 1080;
const PHONE_TOP = 470;
const CARD_H = 190;
const CARD_GAP = 18;
const LIST_TOP = 190;
const VIEW_CENTER = 500;

const Stars: React.FC<{n: number; size: number}> = ({n, size}) => (
  <span style={{color: '#F5B301', fontSize: size, letterSpacing: 2}}>{'★'.repeat(n)}</span>
);

const StoreScreen: React.FC<{store: (typeof SCENE5.stores)[number]; highlights: number[]; frame: number}> = ({store, highlights, frame}) => {
  // Kalau tangkapan layar asli sudah ada → tampilkan & gulir pelan
  if (fileExists(store.screenshot)) {
    const y = interpolate(frame, [highlights[0] - 30, highlights[highlights.length - 1] + 40], [0, -500], {...clamp, easing: Easing.inOut(Easing.cubic)});
    return <Img src={staticFile(store.screenshot)} style={{width: '100%', transform: `translateY(${y}px)`}} />;
  }
  // Dummy: daftar ulasan, berhenti di ulasan yang di-highlight
  const targets = store.highlighted.map((idx) => -(LIST_TOP + idx * (CARD_H + CARD_GAP) + CARD_H / 2 - VIEW_CENTER));
  const keys: number[] = [highlights[0] - 25];
  const vals: number[] = [0];
  highlights.forEach((h, i) => {
    keys.push(h + 2, h + S5.highlightDur - 6);
    vals.push(targets[i], targets[i]);
  });
  const scroll = keys.length > 1 ? interpolate(frame, keys, vals, {...clamp, easing: Easing.inOut(Easing.cubic)}) : 0;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, transform: `translateY(${scroll}px)`, fontFamily: FONT}}>
      <div style={{height: LIST_TOP - 20, padding: '64px 28px 0', boxSizing: 'border-box'}}>
        <div style={{fontSize: 20, fontWeight: 700, color: store.toko === 'Play Store' ? '#01875F' : '#0A84FF', letterSpacing: 1}}>{store.toko.toUpperCase()}</div>
        <div style={{fontSize: 30, fontWeight: 700, color: COLORS.navy}}>Rating dan ulasan</div>
        <div style={{fontSize: 17, color: '#6B7785', marginTop: 2}}>[{store.screenshot.split('/').pop()}]</div>
      </div>
      {SCENE5.reviews.map((r, i) => {
        const hIdx = store.highlighted.indexOf(i);
        let h = 0;
        if (hIdx >= 0) {
          const hs = highlights[hIdx];
          h = interpolate(frame, [hs, hs + 8, hs + S5.highlightDur - 8, hs + S5.highlightDur], [0, 1, 1, 0], clamp);
        }
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 22,
              right: 22,
              top: LIST_TOP + i * (CARD_H + CARD_GAP),
              height: CARD_H,
              borderRadius: 18,
              background: '#fff',
              border: `${3 + h * 4}px solid ${h > 0.01 ? COLORS.teal : '#DDE1E6'}`,
              boxShadow: h > 0.01 ? `0 0 ${30 * h}px ${COLORS.teal}88` : 'none',
              padding: 20,
              boxSizing: 'border-box',
              transform: `scale(${1 + h * 0.06})`,
              zIndex: h > 0 ? 2 : 1,
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
              <div style={{width: 44, height: 44, borderRadius: 22, background: '#C5CCD3'}} />
              <div style={{fontSize: 22, fontWeight: 700, color: '#2A3440'}}>{r.nama}</div>
            </div>
            <div style={{marginTop: 8}}>
              <Stars n={r.bintang} size={24} />
            </div>
            <div style={{marginTop: 6, height: 13, width: '92%', borderRadius: 7, background: '#D5DAE0'}} />
            <div style={{marginTop: 8, height: 13, width: '70%', borderRadius: 7, background: '#D5DAE0'}} />
          </div>
        );
      })}
    </div>
  );
};

export const Scene5Rating: React.FC = () => {
  const frame = useCurrentFrame();
  const hazeP = smooth(frame, S5.titleIn, 22);
  const p1In = smooth(frame, S5.phone1In, 20);
  const swap = ease(frame, [S5.phoneSwap, S5.phoneSwap + S5.swapDur], [0, 1], Easing.inOut(Easing.cubic));
  const p2Out = ease(frame, [S5.phone2Out, S5.phone2Out + 18], [0, 1]);
  const phoneLeft = 475 - PHONE_W / 2;

  const phones = [
    {x: (1 - p1In) * 0 - swap * 1100, y: (1 - p1In) * 300, o: p1In, s: 1, hl: S5.highlights1},
    {x: (1 - swap) * 1100, y: 0, o: swap * (1 - p2Out), s: 1 - p2Out * 0.25, hl: S5.highlights2},
  ];

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />
      <Haze progress={hazeP} height={950} />

      <div style={{position: 'absolute', top: 200, left: 40, width: 870}}>
        <KineticText text={SCENE5.title} start={S5.titleIn + 6} fontSize={80} color={COLORS.navy} highlight={['prioritas']} />
      </div>

      {SCENE5.stores.map((st, i) => {
        const ph = phones[i];
        if (ph.o <= 0.001) return null;
        return (
          <div
            key={st.toko}
            style={{
              position: 'absolute',
              left: phoneLeft,
              top: PHONE_TOP,
              transform: `translate(${ph.x}px, ${ph.y}px) scale(${ph.s})`,
              opacity: ph.o,
            }}
          >
            <PhoneMockup width={PHONE_W} height={PHONE_H}>
              <StoreScreen store={st} highlights={ph.hl} frame={frame} />
            </PhoneMockup>
          </div>
        );
      })}

      {/* Kartu rating */}
      {frame >= S5.cardsIn - 2 &&
        SCENE5.ratings.map((r, i) => {
          const p = pop(frame, S5.cardsIn + i * 8, {damping: 12});
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: 50 + i * 440,
                top: 680,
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
    </SceneFade>
  );
};
