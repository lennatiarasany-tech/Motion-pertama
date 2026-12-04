import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SALES, TEKS, rupiah} from '../content';
import {LightBg} from '../components/Backgrounds';
import {Confetti} from '../components/Confetti';
import {Kinetic, Rise} from '../components/Kinetic';
import {clamp, ease, spr} from '../lib/anim';
import {C, SPRING_BOUNCE} from '../theme';

/** Scene 4 — Hasil: peringkat omzet per sales, bar terisi, mahkota + confetti untuk omzet tertinggi. */
export const Result: React.FC<{dur: number}> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const top = SALES.slice(0, 5);
  const max = top[0].omzet;
  const cols = [C.hijau, C.teal, C.biru, C.biru, C.biruTua];
  const enter = interpolate(f, [0, 12], [0, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});
  return (
    <AbsoluteFill style={{clipPath: `inset(${(1 - enter) * 100}% 0 0 0 round ${(1 - enter) * 80}px ${(1 - enter) * 80}px 0 0)`}}>
      <LightBg seed={12} />
      <div style={{position: 'absolute', left: 80, top: 250, width: 880}}>
        <Kinetic words={TEKS.hasil.judul1} start={4} size={96} />
        <Kinetic words={TEKS.hasil.judul2} start={12} size={96} />
        <Rise start={22}><div style={{fontSize: 44, fontWeight: 500, color: '#36556b', marginTop: 22, lineHeight: 1.3}}>{TEKS.hasil.kecil}</div></Rise>
      </div>
      <Confetti x={200} y={770} start={34} seed={3} />
      <Confetti x={880} y={770} start={36} seed={8} />
      {top.map((s, i) => {
        const p = spr(f, 6 + i * 5, fps, {damping: 16, stiffness: 150});
        const bar = ease(f, 12 + i * 5, 22);
        const first = i === 0;
        const crown = spr(f, 32, fps, SPRING_BOUNCE);
        const glow = first ? interpolate(f, [32, 40], [0, 1], clamp) : 0;
        return (
          <div key={s.nama} style={{position: 'absolute', left: 100, top: 700 + i * 150, width: 840, height: 136, background: '#fff', borderRadius: 32,
            boxShadow: first ? `0 0 0 ${5 * glow}px ${C.hijau}, 0 20px 40px rgba(51,174,109,${0.3 * glow})` : '0 14px 34px rgba(21,44,60,.12)',
            display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 160}px) scale(${0.92 + 0.08 * p})`}}>
            <div style={{fontSize: 44, fontWeight: 700, color: first ? C.hijau : '#9aabbb', width: 50, textAlign: 'center'}}>{i + 1}</div>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: 40, fontWeight: 700, color: C.navy}}>
                <span>{s.nama}{first ? <span style={{display: 'inline-block', fontSize: 44, marginLeft: 10, transform: `scale(${crown}) rotate(${(1 - crown) * -40}deg)`}}>👑</span> : null}</span>
                <small style={{fontSize: 24, color: '#7d8fa1', fontWeight: 500}}>{Math.round(s.frek * bar)} transaksi</small>
              </div>
              <div style={{fontSize: 34, fontWeight: 700, color: cols[i], marginTop: 4}}>{rupiah(s.omzet * bar)}</div>
              <div style={{height: 20, marginTop: 12, background: '#e8eef5', borderRadius: 10, position: 'relative'}}>
                <i style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${(s.omzet / max) * 100 * bar}%`, background: cols[i], borderRadius: 10}} />
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
