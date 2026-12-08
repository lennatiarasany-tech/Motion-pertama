import {Easing, interpolate, spring} from 'remotion';
import {FPS} from '../timing';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** spring 0→1 mulai di frame `start` */
export const pop = (frame: number, start: number, cfg: {damping?: number; stiffness?: number; mass?: number} = {}) =>
  spring({frame: frame - start, fps: FPS, config: {damping: 12, stiffness: 160, mass: 0.8, ...cfg}});

/** spring halus tanpa memantul */
export const smooth = (frame: number, start: number, durationInFrames?: number) =>
  spring({frame: frame - start, fps: FPS, config: {damping: 200}, durationInFrames});

/** interpolate dengan easing inOut cubic + clamp */
export const ease = (frame: number, input: [number, number], output: [number, number], easing = Easing.inOut(Easing.cubic)) =>
  interpolate(frame, input, output, {...clamp, easing});
