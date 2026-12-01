import {createContext, useContext} from "react";
import {PROMO, SCENES, SceneId, VIDEO} from './config';

export type Timeline = {
  /** frame mulai tiap scene */
  starts: number[];
  /** durasi tiap scene (frame) */
  durs: number[];
  total: number;
  /** frame mulai scene berdasarkan id */
  start: (id: SceneId) => number;
  dur: (id: SceneId) => number;
  /** frame absolut untuk posisi relatif (0..1) di dalam scene */
  at: (id: SceneId, frac: number) => number;
  /** frame mulai end card (logo) */
  endCard: number;
  /** true kalau vo.mp3 dipakai */
  vo: boolean;
};

export const buildTimeline = (durationsSec: number[], vo = false): Timeline => {
  const durs = durationsSec.map((d) => Math.max(1, Math.round(d * VIDEO.fps)));
  const starts: number[] = [];
  let acc = 0;
  for (const d of durs) {
    starts.push(acc);
    acc += d;
  }
  const idx = (id: SceneId) => SCENES.findIndex((s) => s.id === id);
  return {
    starts,
    durs,
    total: acc,
    start: (id) => starts[idx(id)],
    dur: (id) => durs[idx(id)],
    at: (id, frac) => starts[idx(id)] + Math.round(durs[idx(id)] * frac),
    endCard: starts[idx('promo')] + Math.round(durs[idx('promo')] * PROMO.endCardAt),
    vo,
  };
};

export const TimelineContext = createContext<Timeline>(buildTimeline(SCENES.map((s) => s.dur)));
export const useTimeline = () => useContext(TimelineContext);
export const TimelineProvider = TimelineContext.Provider;
