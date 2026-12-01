import {Easing, interpolate, spring} from 'remotion';
import {VIDEO} from './config';

const fps = VIDEO.fps;

/** spring 0→1 yang mulai di frame `start` */
export const pop = (frame: number, start: number, opts: {damping?: number; stiffness?: number; mass?: number; dur?: number} = {}) =>
  spring({
    frame: frame - start,
    fps,
    config: {damping: opts.damping ?? 12, stiffness: opts.stiffness ?? 140, mass: opts.mass ?? 0.7},
    durationInFrames: opts.dur,
  });

/** spring halus tanpa memantul */
export const smooth = (frame: number, start: number, dur = 18) =>
  spring({frame: frame - start, fps, config: {damping: 200}, durationInFrames: dur});

/** interpolasi dengan easing (tidak linear) */
export const ease = (frame: number, input: [number, number], output: [number, number], easing = Easing.bezier(0.33, 0, 0.2, 1)) =>
  interpolate(frame, input, output, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

export const sec = (s: number) => Math.round(s * fps);

/** pecah "teks *kata kunci* teks" jadi potongan {text, key} */
export const parseStars = (src: string) => {
  const parts: {text: string; key: boolean}[] = [];
  src.split(/(\*[^*]+\*)/g).forEach((chunk) => {
    if (!chunk) return;
    if (chunk.startsWith('*')) parts.push({text: chunk.slice(1, -1), key: true});
    else parts.push({text: chunk, key: false});
  });
  return parts;
};

/** kata-kata beserta penanda kata kunci */
export const starWords = (src: string) => {
  const out: {w: string; key: boolean}[] = [];
  parseStars(src).forEach((p) =>
    p.text
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => out.push({w, key: p.key})),
  );
  return out;
};
