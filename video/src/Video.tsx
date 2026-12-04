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

// Efek suara: [nama file di public/sfx/, frame global, volume]. File yang tidak ada dilewati.
const SFX: [string, number, number][] = [
  ['typing', 6, 0.35], ['error', 60, 0.25],                       // Hook: ketik VLOOKUP, #N/A
  ['whoosh', 80, 0.5], ['stamp', 100, 0.5], ['stamp', 125, 0.5], ['stamp', 160, 0.5], // Masalah
  ['riser', 200, 0.3], ['whoosh', 225, 0.55], ['pop', 281, 0.45], // Transisi + logo
  ['typing', 309, 0.3], ['whoosh', 325, 0.45],                    // ketik URL, zoom ke layar
  ...[46, 94, 116, 160, 176, 192, 204].map((t): [string, number, number] => ['click', 330 + t, 0.6]), // tap di aplikasi
  ['sparkle', 590, 0.3],                                          // sorot Rina
  ['whoosh', 620, 0.45], ['ding', 652, 0.4],                      // Hasil + mahkota
  ['whoosh', 695, 0.5], ['pop', 711, 0.4], ['pop', 715, 0.4], ['pop', 719, 0.4], ['pop', 723, 0.4], // CTA: kelopak
  ['pop', 767, 0.45], ['sparkle', 777, 0.3],                      // tombol + URL
];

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
      {SFX.filter(([k]) => (AUDIO.sfx as readonly string[]).includes(k)).map(([k, t, v], i) => (
        <Sequence key={'sfx' + i} from={t} durationInFrames={fps * 2} name={`SFX ${k}`}><Audio src={staticFile(`sfx/${k}.mp3`)} volume={v} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
