import React from 'react';
import {CalculateMetadataFunction, Composition, staticFile} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {CapaTutorial, CapaProps} from './CapaTutorial';
import {AUDIO, BACKGROUND, SCENES, VIDEO} from './config';

const exists = async (file: string) => {
  try {
    const res = await fetch(staticFile(file), {method: 'HEAD'});
    return res.ok;
  } catch {
    return false;
  }
};

/**
 * Menentukan durasi tiap scene:
 *  - tanpa vo.mp3 → pakai SCENES[].dur dari config.ts
 *  - ada vo.mp3 + AUDIO.voCues diisi → durasi = jarak antar cue
 *  - ada vo.mp3 tanpa cue → durasi default diskalakan ke panjang audio
 */
const calculateMetadata: CalculateMetadataFunction<CapaProps> = async () => {
  const defaults = SCENES.map((s) => s.dur);
  const hasVo = await exists(AUDIO.voFile);
  const hasMusic = await exists(AUDIO.musicFile);
  const hasBgVideo = await exists(BACKGROUND.video);
  let durations = defaults;
  if (hasVo) {
    const voLen = await getAudioDurationInSeconds(staticFile(AUDIO.voFile));
    const cues = AUDIO.voCues;
    if (cues.length === SCENES.length) {
      // scene terakhir minimal sepanjang durasi default-nya (animasi CTA + end card butuh waktu)
      durations = cues.map((c, i) => (i < cues.length - 1 ? cues[i + 1] - c : Math.max(voLen - c + AUDIO.tail, defaults[i])));
    } else {
      const sum = defaults.reduce((a, b) => a + b, 0);
      const k = (voLen + AUDIO.tail) / sum;
      durations = defaults.map((d) => d * k);
    }
  }
  const total = durations.reduce((a, b) => a + Math.max(1, Math.round(b * VIDEO.fps)), 0);
  return {durationInFrames: total, props: {durations, hasVo, hasMusic, hasBgVideo}};
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CapaTutorial"
    component={CapaTutorial}
    width={VIDEO.width}
    height={VIDEO.height}
    fps={VIDEO.fps}
    durationInFrames={SCENES.reduce((a, s) => a + s.dur, 0) * VIDEO.fps}
    defaultProps={{durations: SCENES.map((s) => s.dur), hasVo: false, hasMusic: false, hasBgVideo: true}}
    calculateMetadata={calculateMetadata}
  />
);
