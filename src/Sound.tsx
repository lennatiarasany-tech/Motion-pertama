import React from 'react';
import {Audio, Loop, Sequence, staticFile} from 'remotion';
import {AUDIO} from './config';
import {Timeline} from './timeline';
import {computerTimes} from './scenes/Computer';
import {STEP_FRACS} from './scenes/Steps';
import {promoTimes} from './scenes/Promo';

type SfxName = 'whoosh' | 'pop' | 'ding' | 'click' | 'typing';
type Sfx = {at: number; name: SfxName; vol?: number; len?: number};

/** Daftar efek suara, dihitung dari timeline supaya ikut bergeser saat durasi diubah */
export const buildSfx = (tl: Timeline): Sfx[] => {
  const cols = computerTimes(tl);
  const list: Sfx[] = [];
  const hook = tl.start('hook');
  const swap = tl.at('hook', 0.5);
  list.push({at: hook + 2, name: 'pop'});
  list.push({at: hook + 20, name: 'pop', vol: 0.7});
  list.push({at: hook + 76, name: 'pop', vol: 0.9});
  list.push({at: swap + 18, name: 'ding'});
  list.push({at: tl.start('steps') - 12, name: 'whoosh'});
  STEP_FRACS.forEach((fr) => list.push({at: tl.at('steps', fr), name: 'pop'}));
  list.push({at: tl.start('temuan') - 12, name: 'whoosh'});
  cols.forEach((c) => {
    list.push({at: c.act - 6, name: 'whoosh', vol: 0.55});
    list.push({at: c.click, name: 'click', vol: 1.3});
    if (c.pick) {
      list.push({at: c.pick, name: 'click', vol: 1.3});
      list.push({at: c.pick + 2, name: 'ding', vol: 0.7});
    }
    if (c.typeFrames > 0) list.push({at: c.typeStart, name: 'typing', vol: 0.9, len: c.typeFrames});
    if (c.col.files) c.col.files.forEach((_, k) => list.push({at: c.click + 6 + k * 5, name: 'pop', vol: 0.6}));
  });
  list.push({at: tl.start('cta'), name: 'whoosh'});
  list.push({at: tl.start('cta') + 24, name: 'ding'});
  const P = promoTimes(tl.start('promo'), tl.dur('promo'));
  list.push({at: tl.start('promo') - 8, name: 'whoosh'});
  list.push({at: P.sticker, name: 'pop'});
  P.features.forEach((x) => list.push({at: x, name: 'pop', vol: 0.7}));
  list.push({at: P.button, name: 'ding', vol: 0.7});
  list.push({at: P.tap, name: 'click', vol: 1.4});
  list.push({at: tl.endCard, name: 'whoosh'});
  list.push({at: tl.endCard + 8, name: 'ding', vol: 0.8});
  return list.filter((s) => s.at >= 0);
};

export const SoundTrack: React.FC<{tl: Timeline; hasVo: boolean; hasMusic: boolean}> = ({tl, hasVo, hasMusic}) => {
  const sfx = buildSfx(tl);
  // Kalau ada VO, efek suara dibuat lebih pelan supaya tidak menutupi suara.
  const base = AUDIO.sfxVolume * (hasVo ? 0.7 : 1);
  return (
    <>
      {hasVo && <Audio src={staticFile(AUDIO.voFile)} volume={AUDIO.voVolume} />}
      {hasMusic && (
        <Audio
          src={staticFile(AUDIO.musicFile)}
          loop
          volume={(f) => AUDIO.musicVolume * Math.min(1, f / 20) * Math.min(1, (tl.total - f) / 30)}
        />
      )}
      {sfx.map((s, i) =>
        s.name === 'typing' ? (
          <Sequence key={i} from={s.at} durationInFrames={Math.max(1, s.len ?? 30)} layout="none">
            <Loop durationInFrames={60} layout="none">
              <Audio src={staticFile('sfx/typing.mp3')} volume={base * (s.vol ?? 1)} />
            </Loop>
          </Sequence>
        ) : (
          <Sequence key={i} from={s.at} durationInFrames={45} layout="none">
            <Audio src={staticFile(`sfx/${s.name}.mp3`)} volume={base * (s.vol ?? 1)} />
          </Sequence>
        ),
      )}
    </>
  );
};
