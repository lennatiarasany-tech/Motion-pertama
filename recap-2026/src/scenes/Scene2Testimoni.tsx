import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE2} from '../data';
import {S2} from '../timing';
import {COLORS, FONT, SAFE, SKY_BG} from '../theme';

// Grid 3 × 3 penuh sampai pinggir layar
const COLS = 3;
const ROWS = 3;
const GAP = 12;
const CELL_W = (1080 - (COLS - 1) * GAP) / COLS;
const CELL_H = (1920 - (ROWS - 1) * GAP) / ROWS;
const TEXT_IDX = SCENE2.textTile - 1;

const cellRect = (i: number) => ({
  x: (i % COLS) * (CELL_W + GAP),
  y: Math.floor(i / COLS) * (CELL_H + GAP),
});

// isi tiap kotak: foto (berurutan) atau kotak tulisan
const TILES = Array.from({length: COLS * ROWS}, (_, i) => {
  if (i === TEXT_IDX) return {kind: 'text' as const};
  const photoIdx = i < TEXT_IDX ? i : i - 1;
  return {kind: 'photo' as const, src: SCENE2.photos[photoIdx]};
});

// tulisan di kotak teks tetap di kiri garis safe zone
const TEXT_RECT = cellRect(TEXT_IDX);
const TEXT_PAD = 20;
const TEXT_MAX_W = Math.min(TEXT_RECT.x + CELL_W, SAFE.maxX) - TEXT_RECT.x - TEXT_PAD * 2;
const longest = Math.max(...SCENE2.textLines.flatMap((l) => l.split(' ')).map((w) => w.length));
const TEXT_SIZE = Math.min(72, Math.floor(TEXT_MAX_W / (longest * 0.56)));
const TEXT_CENTERED = TEXT_RECT.x + CELL_W <= SAFE.maxX; // kotak di area aman → tulisan rata tengah

// urutan muncul: kotak tulisan dulu, lalu foto-foto berurutan
const startOf = (i: number) => {
  if (i === TEXT_IDX) return S2.textTileIn;
  const order = i < TEXT_IDX ? i : i - 1;
  return S2.photosIn + order * S2.photoStagger;
};

export const Scene2Testimoni: React.FC = () => {
  const frame = useCurrentFrame();
  const breathe = interpolate(frame, [0, S2.introEnd], [1.0, 1.05], clamp); // grid perlahan mendekat
  const grow = ease(frame, [S2.introEnd, S2.introEnd + S2.firstClipGrow], [0, 1], Easing.inOut(Easing.cubic));
  // pusat zoom = kotak teks, supaya terasa "masuk" ke kotak itu
  const origin = `${TEXT_RECT.x + CELL_W / 2}px ${TEXT_RECT.y + CELL_H / 2}px`;

  // kata-kata di kotak teks (tiap kata muncul bergantian)
  let wordIdx = 0;

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* ===== Grid 3 × 3 ===== */}
      {grow < 1 && (
        <AbsoluteFill style={{transform: `scale(${breathe})`, transformOrigin: origin}}>
          {TILES.map((t, i) => {
            const start = startOf(i);
            const p = pop(frame, start, {damping: 14, stiffness: 170});
            const o = interpolate(frame, [start, start + S2.photoAnim], [0, 1], clamp);
            const r = cellRect(i);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: r.x,
                  top: r.y,
                  width: CELL_W,
                  height: CELL_H,
                  opacity: o,
                  transform: `scale(${0.6 + 0.4 * p})`,
                  borderRadius: 12,
                  overflow: 'hidden',
                }}
              >
                {t.kind === 'photo' ? (
                  <AssetOrPlaceholder src={t.src} labelSize={18} radius={12} />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 45%, #E6EFFC 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      padding: `0 ${TEXT_PAD}px`,
                      boxSizing: 'border-box',
                      fontFamily: FONT,
                    }}
                  >
                    <div style={{width: TEXT_MAX_W, textAlign: TEXT_CENTERED ? 'center' : 'left'}}>
                      {SCENE2.textLines.map((line, li) => {
                        const isBrand = li === SCENE2.textLines.length - 1;
                        return (
                          <div
                            key={li}
                            style={{
                              fontSize: isBrand ? TEXT_SIZE * 1.08 : TEXT_SIZE,
                              fontWeight: 700,
                              lineHeight: 1.08,
                              letterSpacing: -1,
                              color: isBrand ? COLORS.blue : COLORS.navy,
                              display: 'flex',
                              flexWrap: 'wrap',
                              justifyContent: TEXT_CENTERED ? 'center' : 'flex-start',
                              columnGap: TEXT_SIZE * 0.25,
                              marginTop: isBrand ? 6 : 0,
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
                  </div>
                )}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      {/* ===== Cuplikan testimoni ===== */}
      {SCENE2.clips.map((c, i) => {
        const start = S2.introEnd + i * S2.clipDur;
        const end = start + S2.clipDur;
        const isFirst = i === 0;
        const isLast = i === SCENE2.clips.length - 1;
        if (frame < start - (isFirst ? 0 : S2.clipTransition) || frame > end + S2.clipTransition) return null;

        // cuplikan 1: membesar dari kotak teks; cuplikan 2–3: masuk dari kanan
        const inP = isFirst ? grow : ease(frame, [start - S2.clipTransition, start], [0, 1], Easing.out(Easing.cubic));
        const outP = isLast ? 0 : ease(frame, [end - S2.clipTransition, end], [0, 1], Easing.in(Easing.cubic));
        const kenBurns = interpolate(frame, [start, end], [1.08, 1.0], clamp);
        const textStart = start + (isFirst ? S2.firstClipGrow : 6);
        const quoteP = smooth(frame, textStart, 14);
        const labelP = smooth(frame, textStart + 8, 14);

        // kotak awal cuplikan 1 = posisi kotak teks (memperhitungkan scale grid)
        const b = interpolate(S2.introEnd, [0, S2.introEnd], [1.0, 1.05], clamp);
        const cx = TEXT_RECT.x + CELL_W / 2;
        const cy = TEXT_RECT.y + CELL_H / 2;
        const from = {x: cx - (CELL_W / 2) * b, y: cy - (CELL_H / 2) * b, w: CELL_W * b, h: CELL_H * b};
        const w = isFirst ? interpolate(inP, [0, 1], [from.w, 1080]) : 1080;
        const h = isFirst ? interpolate(inP, [0, 1], [from.h, 1920]) : 1920;

        const box: React.CSSProperties = isFirst
          ? {
              left: interpolate(inP, [0, 1], [from.x, 0]),
              top: interpolate(inP, [0, 1], [from.y, 0]),
              width: w,
              height: h,
              borderRadius: interpolate(inP, [0, 1], [12, 0]),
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
