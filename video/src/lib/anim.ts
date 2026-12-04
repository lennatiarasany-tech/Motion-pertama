import {interpolate, spring, Easing} from 'remotion';
import {EASE, SPRING} from '../theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** 0→1 dengan easing bezier brand */
export const ease = (f: number, start: number, dur: number, easing = EASE) =>
  interpolate(f, [start, start + dur], [0, 1], {...clamp, easing});

/** spring 0→1 mulai `start` */
export const spr = (f: number, start: number, fps = 30, config: {damping: number; stiffness: number; mass?: number} = SPRING) =>
  spring({frame: f - start, fps, config});

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** generator acak dengan benih (deterministik) */
export const rng = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
};

/** goyang halus deterministik */
export const wobble = (f: number, amp: number, speed = 1, phase = 0) =>
  Math.sin(f * 0.11 * speed + phase) * amp * 0.6 + Math.sin(f * 0.27 * speed + phase * 2.3) * amp * 0.4;

export {Easing};
