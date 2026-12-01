/**
 * Kepala editorial (gaya referensi): progress bersegmen + label kecil kapital
 * + judul besar tebal dua warna. Isi berganti mengikuti scene/kolom yang aktif.
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BRAND, CTA, DOC_INTRO, FONT, HOOK, LAYOUT, PROMO, SCENES, STEPS_HEAD, THEME} from '../config';
import {ease, smooth, starWords} from '../anim';
import {useTimeline} from '../timeline';
import {computerTimes} from '../scenes/Computer';

export const HEADER_TOP = LAYOUT.showEyebrow ? 282 : 268;

type Item = {from: number; eyebrow: string; headline: string; align: 'left' | 'center'; size: number};

const useItems = (): Item[] => {
  const tl = useTimeline();
  const times = computerTimes(tl);
  const items: Item[] = [
    {from: tl.start('hook') + 2, eyebrow: HOOK.eyebrow, headline: HOOK.line1, align: 'center', size: 84},
    {from: tl.at('hook', 0.5), eyebrow: HOOK.eyebrow, headline: HOOK.line2, align: 'center', size: 84},
    {from: tl.start('steps'), eyebrow: STEPS_HEAD.eyebrow, headline: STEPS_HEAD.headline, align: 'left', size: 80},
    {from: tl.start('temuan'), eyebrow: DOC_INTRO.eyebrow, headline: DOC_INTRO.headline, align: 'left', size: 80},
    ...times.map((t, k) => ({
      from: t.act - 6,
      eyebrow: `LANGKAH ${k + 1} · KOLOM ${t.col.kolom}`,
      headline: t.col.headline ?? t.col.header,
      align: 'left' as const,
      size: 80,
    })),
    {from: tl.start('cta'), eyebrow: CTA.eyebrow, headline: CTA.text, align: 'left', size: 74},
    {from: tl.start('promo'), eyebrow: PROMO.eyebrow, headline: PROMO.headline, align: 'left', size: 80},
  ];
  return items;
};

const Headline: React.FC<{item: Item; f: number; exit: number}> = ({item, f, exit}) => {
  const words = starWords(item.headline);
  const eb = smooth(f, item.from, 14);
  return (
    <div
      style={{
        position: 'absolute',
        left: 60,
        right: 60,
        top: 0,
        textAlign: item.align,
        opacity: 1 - exit,
        transform: `translateY(${-exit * 30}px)`,
        filter: exit > 0 ? `blur(${exit * 10}px)` : undefined,
      }}
    >
      {LAYOUT.showEyebrow && (
      <div
        style={{
          fontFamily: FONT.family,
          fontWeight: 700,
          fontSize: 27,
          letterSpacing: 4,
          color: THEME.eyebrow,
          opacity: eb,
          transform: `translateY(${(1 - eb) * 14}px)`,
          marginBottom: 6,
        }}
      >
        {item.eyebrow}
      </div>
      )}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: item.align === 'center' ? 'center' : 'flex-start',
          columnGap: item.size * 0.24,
          fontFamily: FONT.family,
          fontWeight: 800,
          fontSize: item.size,
          lineHeight: 1.06,
          letterSpacing: -item.size * 0.035,
        }}
      >
        {words.map((w, i) => {
          const s = item.from + 3 + i * 3;
          const p = smooth(f, s, 16);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                color: w.key ? THEME.key : THEME.text,
                opacity: p,
                transform: `translateY(${(1 - p) * 36}px)`,
                filter: p < 1 ? `blur(${(1 - p) * 12}px)` : undefined,
              }}
            >
              {w.w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Progress bersegmen: satu segmen per scene */
export const SegmentBar: React.FC = () => {
  const f = useCurrentFrame();
  if (!LAYOUT.showSegmentBar) return null;
  const tl = useTimeline();
  const n = SCENES.length;
  const gap = 10;
  const w = (960 - gap * (n - 1)) / n;
  return (
    <div style={{position: 'absolute', left: 60, top: HEADER_TOP - 26, display: 'flex', gap}}>
      {SCENES.map((s, i) => {
        const p = Math.max(0, Math.min(1, (f - tl.starts[i]) / tl.durs[i]));
        return (
          <div key={s.id} style={{width: w, height: 7, borderRadius: 4, background: THEME.track, overflow: 'hidden'}}>
            <div style={{width: `${p * 100}%`, height: '100%', background: BRAND.green, borderRadius: 4}} />
          </div>
        );
      })}
    </div>
  );
};

export const Header: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const items = useItems();
  const endCard = tl.endCard;
  let idx = -1;
  items.forEach((it, i) => {
    if (f >= it.from) idx = i;
  });
  if (idx < 0) return null;
  const cur = items[idx];
  const prev = idx > 0 ? items[idx - 1] : null;
  const prevExit = ease(f, [cur.from - 2, cur.from + 8], [0, 1]);
  const allOut = ease(f, [endCard - 4, endCard + 6], [0, 1]);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: HEADER_TOP, height: 260, opacity: 1 - allOut}}>
      {prev && prevExit < 1 && <Headline item={prev} f={f} exit={prevExit} />}
      <Headline item={cur} f={f} exit={0} />
    </div>
  );
};
