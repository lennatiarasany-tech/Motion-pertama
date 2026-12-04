import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig} from 'remotion';
import {AUDIO} from './generated/audio';
import {SCENE, TOTAL_FRAMES, VO_CLIPS} from './timing';
import {FONT} from './fonts';
import {Hook} from './scenes/Hook';
import {Problem} from './scenes/Problem';
import {Transition} from './scenes/Transition';
import {Tutorial} from './scenes/Tutorial';
import {Result} from './scenes/Result';
import {CTA} from './scenes/CTA';

// Titik efek suara (frame global). File di public/sfx/ — opsional.
const SFX = {
  whoosh: [80, 227, 325, 695],
  pop: [281, 334, 406, 481, 570, 711, 715, 719, 723, 767],
  ding: [652],
};

export const DigikesVideo: React.FC = () => {
  const {fps} = useVideoConfig();
  const S = SCENE;
  return (
    <AbsoluteFill style={{background: '#000', fontFamily: FONT}}>
      <Sequence from={S.hook.from} durationInFrames={S.hook.dur} name="Hook"><Hook dur={S.hook.dur} /></Sequence>
      <Sequence from={S.problem.from} durationInFrames={S.problem.dur} name="Problem"><Problem dur={S.problem.dur} /></Sequence>
      <Sequence from={S.transition.from} durationInFrames={S.transition.dur} name="Transition"><Transition dur={S.transition.dur} /></Sequence>
      <Sequence from={S.tutorial.from} durationInFrames={S.tutorial.dur} name="Tutorial"><Tutorial dur={S.tutorial.dur} /></Sequence>
      <Sequence from={S.result.from} durationInFrames={S.result.dur} name="Result"><Result dur={S.result.dur} /></Sequence>
      <Sequence from={S.cta.from} durationInFrames={S.cta.dur} name="CTA"><CTA dur={S.cta.dur} /></Sequence>

      {/* ===== AUDIO (otomatis dilewati bila file belum ada) ===== */}
      {AUDIO.music ? (
        <Audio src={staticFile('music.mp3')}
          volume={(f) => 0.25 * interpolate(f, [0, 10, TOTAL_FRAMES - 20, TOTAL_FRAMES], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
      ) : null}
      {AUDIO.vo
        ? VO_CLIPS.map((c, i) => (
            <Sequence key={'vo' + i} from={Math.round(c.mulai * fps)} durationInFrames={Math.ceil((c.sampai - c.dari) * fps) + 1} name={`VO ${i + 1}`}>
              <Audio src={staticFile('vo.mp3')} trimBefore={Math.round(c.dari * fps)} trimAfter={Math.ceil(c.sampai * fps)} />
            </Sequence>
          ))
        : null}
      {(Object.keys(SFX) as (keyof typeof SFX)[]).map((k) =>
        AUDIO[k] ? SFX[k].map((t) => (
          <Sequence key={k + t} from={t} durationInFrames={fps * 2}><Audio src={staticFile(`sfx/${k}.mp3`)} volume={0.6} /></Sequence>
        )) : null,
      )}
    </AbsoluteFill>
  );
};
