import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {AUDIO} from './config';
import {Timeline} from './timeline';
import {columnTimes} from './scenes/TableStage';
import {STEP_FRACS} from './scenes/Steps';
import {BUKTI_SHUTTER} from './scenes/cells';

type Sfx = {at: number; name: 'whoosh' | 'pop' | 'ding' | 'shutter'; vol?: number};

/** Daftar efek suara, dihitung dari timeline supaya ikut bergeser saat durasi diubah */
export const buildSfx = (tl: Timeline): Sfx[] => {
  const cols = columnTimes(tl);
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
  cols.forEach((c, i) => {
    list.push({at: c.act - 4, name: 'whoosh', vol: 0.6});
    list.push({at: c.act + 3, name: 'pop', vol: 0.8});
    if (i === 1) list.push({at: c.act + Math.round(c.dur * 0.62), name: 'ding'});
    if (i === 5) [0.5, 0.64, 0.78].forEach((x) => list.push({at: c.act + Math.round(c.dur * x), name: 'ding', vol: 0.7}));
    if (i === 8) {
      list.push({at: c.act + BUKTI_SHUTTER, name: 'shutter', vol: 1.2});
      [0, 1, 2].forEach((k) => list.push({at: c.act + BUKTI_SHUTTER + 12 + k * 7, name: 'pop', vol: 0.6}));
    }
  });
  list.push({at: tl.start('cta'), name: 'whoosh'});
  list.push({at: tl.start('cta') + 26, name: 'ding'});
  list.push({at: tl.at('cta', 0.62), name: 'whoosh'});
  list.push({at: tl.at('cta', 0.62) + 8, name: 'ding', vol: 0.8});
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
      {sfx.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={45} layout="none">
          <Audio src={staticFile(`sfx/${s.name}.mp3`)} volume={base * (s.vol ?? 1)} />
        </Sequence>
      ))}
    </>
  );
};
