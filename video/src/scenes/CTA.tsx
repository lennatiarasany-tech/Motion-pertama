import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {TEKS} from '../content';
import {Sparkles} from '../components/Backgrounds';
import {Kinetic, Rise} from '../components/Kinetic';
import {Logo} from '../components/Logo';
import {clamp, spr, wobble} from '../lib/anim';
import {C, EASE, GRADIEN_HERO, SPRING_BOUNCE} from '../theme';

const ICONS = [
  {c: C.biru, d: 'M3 10l9-6 9 6v10H3zM7 20v-7h10v7M7 16h10'},             // gudang
  {c: C.teal, d: 'M2 6h12v10H2zM14 10h4l3 3v3h-7M6 16a2 2 0 100 4 2 2 0 000-4zM17 16a2 2 0 100 4 2 2 0 000-4z'}, // truk
  {c: C.oranye, d: 'M6 2h9l4 4v16H6zM9 10h7M9 14h7M9 18h4'},               // faktur
  {c: C.hijau, d: 'M4 20V10M10 20V4M16 20v-8M22 20H2'},                     // laporan
];

/** Scene 5 — CTA: gradien biru-teal, logo + ikon operasional PBF mengorbit, tombol digikes.id berdenyut. */
export const CTA: React.FC<{dur: number}> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wipe = interpolate(f, [0, 14], [0, 1], {...clamp, easing: EASE});
  const logo = spr(f, 8, fps, {damping: 12, stiffness: 150, mass: 0.8});
  const orbit = spr(f, 14, fps, {damping: 18, stiffness: 100});
  const btn = spr(f, 50, fps, SPRING_BOUNCE);
  const pulse = 1 + 0.03 * Math.sin((f - 50) * 0.22) * (f > 60 ? 1 : 0);
  const ring = ((f - 50) % 40) / 40;
  return (
    <AbsoluteFill style={{background: GRADIEN_HERO, clipPath: `circle(${wipe * 1500}px at 540px 960px)`}}>
      <div style={{position: 'absolute', left: -250 + wobble(f, 60, 0.3), top: -150 + wobble(f, 50, 0.25, 1), width: 800, height: 800, borderRadius: '50%', background: '#4fa3ff', opacity: 0.45, filter: 'blur(80px)'}} />
      <div style={{position: 'absolute', left: 500 + wobble(f, 60, 0.3, 2), top: 1200 + wobble(f, 50, 0.2, 3), width: 800, height: 800, borderRadius: '50%', background: C.hijau, opacity: 0.4, filter: 'blur(80px)'}} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,.18) 2.5px, transparent 3px)', backgroundSize: '44px 44px', backgroundPosition: `${f * 0.4}px 0`}} />
      <Sparkles seed={21} color="#fff" count={8} />
      {/* orbit */}
      <div style={{position: 'absolute', left: 90, top: 370, width: 900, height: 560, borderRadius: '50%', border: '3px dashed rgba(255,255,255,.4)', opacity: orbit, transform: `scale(${0.8 + 0.2 * orbit}) rotate(${f * 0.2}deg)`}} />
      {/* logo + glow (tanpa kotak putih) */}
      <div style={{position: 'absolute', left: 140, top: 420, width: 800, height: 460, display: 'grid', placeItems: 'center',
        background: 'radial-gradient(closest-side, rgba(255,255,255,.88), rgba(255,255,255,.35) 60%, rgba(255,255,255,0))', transform: `scale(${logo})`, opacity: Math.min(1, logo * 2)}}>
        <Logo height={190} />
      </div>
      {ICONS.map((ic, i) => {
        const a = (i / 4) * Math.PI * 2 + f * 0.018 - 0.6;
        const x = 540 + Math.cos(a) * 450 * orbit, y = 650 + Math.sin(a) * 280 * orbit;
        const front = Math.sin(a) > 0;
        return (
          <div key={i} style={{position: 'absolute', left: x - 56, top: y - 56, width: 112, height: 112, borderRadius: '50%', background: 'rgba(255,255,255,.96)', display: 'grid', placeItems: 'center',
            boxShadow: '0 14px 30px rgba(8,40,90,.3)', opacity: orbit, transform: `scale(${front ? 1 : 0.82})`, zIndex: front ? 3 : 0}}>
            <svg width={58} height={58} viewBox="0 0 24 24" fill="none" stroke={ic.c} strokeWidth={2.1} strokeLinejoin="round" strokeLinecap="round"><path d={ic.d} /></svg>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 80, top: 1010, width: 860, textAlign: 'center'}}>
        <Kinetic words={[{t: TEKS.cta.judul1}]} start={22} size={82} color="#fff" style={{display: 'flex', justifyContent: 'center'}} />
        <Kinetic words={[{t: TEKS.cta.judul2, hl: 'rgba(255,255,255,.22)'}]} start={28} size={82} color="#fff" style={{display: 'flex', justifyContent: 'center'}} />
        <Rise start={40}><div style={{fontSize: 44, color: '#e6f4ff', marginTop: 24, fontWeight: 500}}>{TEKS.cta.kecil}</div></Rise>
      </div>
      {/* tombol CTA berdenyut */}
      <div style={{position: 'absolute', left: 150 - ring * 30, top: 1330 - ring * 30, width: 760 + ring * 60, height: 124 + ring * 60, borderRadius: 100,
        border: '4px solid rgba(255,255,255,.6)', opacity: f > 56 ? (1 - ring) * 0.8 : 0}} />
      <div style={{position: 'absolute', left: 150, top: 1330, width: 760, height: 124, borderRadius: 70, background: '#fff', color: C.biru, fontWeight: 700, fontSize: 52,
        display: 'grid', placeItems: 'center', boxShadow: '0 0 0 16px rgba(255,255,255,.22), 0 24px 50px rgba(8,40,90,.35)', transform: `scale(${btn * pulse})`, opacity: Math.min(1, btn * 2)}}>
        {TEKS.cta.tombol}
      </div>
    </AbsoluteFill>
  );
};
