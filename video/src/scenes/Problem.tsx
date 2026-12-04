import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SALES, TEKS} from '../content';
import {Warehouse} from '../components/Backgrounds';
import {Kinetic, Rise} from '../components/Kinetic';
import {clamp, ease, rng, spr, wobble} from '../lib/anim';
import {C} from '../theme';

/** Scene 2 — Masalah: tumpukan faktur bertambah, cap tanggal rekap berganti hari, jam berputar. */
export const Problem: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // whip pan masuk dari kanan
  const inP = interpolate(f, [0, 12], [1, 0], {...clamp, easing: (t) => 1 - (1 - t) * (1 - t)});
  const day = f < 45 ? 1 : f < 80 ? 2 : 3;
  const dayStart = day === 1 ? 20 : day === 2 ? 45 : 80;
  const stampP = spr(f, dayStart, fps, {damping: 12, stiffness: 220, mass: 0.7});
  const flip = ease(f, dayStart - 6, 8);
  const r = rng(5);
  const sheets = Array.from({length: 9}, (_, i) => ({t: 10 + i * 8, rot: (r() - 0.5) * 10 - 3, dx: (r() - 0.5) * 30}));
  const nLanded = sheets.filter((s) => f >= s.t).length;
  const topSales = SALES[(nLanded + 5) % SALES.length].nama;
  // kamera merayap pelan
  const push = 1 + f * 0.0006;
  return (
    <AbsoluteFill style={{background: '#161d24', transform: `translateX(${inP * 1080}px)`, filter: `blur(${inP * 14}px)`}}>
      <AbsoluteFill style={{transform: `scale(${push}) translate(${wobble(f, 3, 1.5)}px, ${wobble(f, 3, 1.3, 2)}px)`}}>
        <Warehouse mode="dim" />
        <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(14,20,26,.88) 0%,rgba(14,20,26,.35) 30%,rgba(14,20,26,.25) 70%,rgba(14,20,26,.7) 100%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1260, bottom: 0, background: 'linear-gradient(#4a4036,#2c251f)'}} />
        {/* jam dinding berputar cepat */}
        <svg style={{position: 'absolute', left: 740, top: 610}} width={190} height={190} viewBox="0 0 220 220">
          <circle cx="110" cy="110" r="96" fill="#e7eaed" stroke="#152c3c" strokeWidth="10" />
          {[0, 90, 180, 270].map((a) => <line key={a} x1="110" y1="26" x2="110" y2="42" stroke="#152c3c" strokeWidth="6" strokeLinecap="round" transform={`rotate(${a} 110 110)`} />)}
          <line x1="110" y1="110" x2="110" y2="48" stroke={C.merah} strokeWidth="8" strokeLinecap="round" transform={`rotate(${f * 24} 110 110)`} />
          <line x1="110" y1="110" x2="110" y2="66" stroke="#152c3c" strokeWidth="11" strokeLinecap="round" transform={`rotate(${f * 2} 110 110)`} />
          <circle cx="110" cy="110" r="12" fill="#152c3c" />
        </svg>
        {/* tumpukan kertas (tepi) */}
        {Array.from({length: Math.min(26, nLanded * 3)}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: 140 + ((i * 37) % 30) - 15, top: 1355 + i * 9, width: 540, height: 10, borderRadius: 3, background: '#e9e6df',
            boxShadow: '0 2px 3px rgba(0,0,0,.35)', transform: `rotate(${((i * 53) % 50) / 10 - 6.5}deg)`}} />
        ))}
        {/* faktur berjatuhan & menumpuk */}
        {sheets.map((s, i) => {
          const p = spr(f, s.t, fps, {damping: 15, stiffness: 160, mass: 0.8});
          if (f < s.t) return null;
          const isTop = i === nLanded - 1;
          return (
            <div key={i} style={{position: 'absolute', left: 150 + s.dx - (1 - p) * 1000, top: 690 + (1 - p) * 120, width: 520, height: 660, background: '#f3f1ec', borderRadius: 8,
              boxShadow: '0 6px 14px rgba(0,0,0,.35)', padding: '34px 36px', color: '#3b4650', fontSize: 22, transform: `rotate(${s.rot * (0.4 + 0.6 * p)}deg)`,
              filter: `brightness(${isTop ? 1 : 0.85}) blur(${(1 - p) * 4}px)`}}>
              <div style={{fontWeight: 700, fontSize: 30, color: C.navy, letterSpacing: 1}}>FAKTUR PENJUALAN</div>
              <div style={{marginTop: 12}}>No: FJ-2612-{String(140 + i).padStart(4, '0')} · Sales: <b>{isTop ? topSales : SALES[i % 8].nama}</b></div>
              {[90, 70, 82, 60, 76, 50].map((w, k) => <div key={k} style={{height: 12, borderRadius: 6, background: '#d6d3cc', margin: '16px 0', width: `${w}%`}} />)}
              <div style={{marginTop: 26, fontSize: 24}}>Total: Rp {(12 + ((i * 7) % 9)).toString()}.450.000</div>
            </div>
          );
        })}
        {/* cap REKAP n DES */}
        <div style={{position: 'absolute', left: 360, top: 1000, transform: `rotate(-12deg) scale(${2 - stampP})`, opacity: Math.min(1, stampP * 2),
          border: `6px solid ${C.merah}`, color: C.merah, borderRadius: 16, fontWeight: 700, padding: '8px 22px', textAlign: 'center', lineHeight: 1.05, fontSize: 30, background: 'rgba(243,241,236,.6)'}}>
          REKAP<br /><span style={{fontSize: 60}}>{day} DES</span>
        </div>
        {/* kalender meja: Hari ke-n (membalik) */}
        <div style={{position: 'absolute', left: 700, top: 1070, width: 230, borderRadius: 20, background: '#eceff1', overflow: 'hidden', boxShadow: '0 16px 30px rgba(0,0,0,.5)', textAlign: 'center', perspective: 600}}>
          <div style={{background: C.merah, color: '#fff', fontWeight: 700, fontSize: 30, padding: '10px 0', letterSpacing: 3}}>DES</div>
          <div style={{fontSize: 30, color: '#7b8590', paddingTop: 10}}>Hari ke-</div>
          <div style={{fontSize: 110, fontWeight: 700, color: C.merah, lineHeight: 1.05, paddingBottom: 14, transform: `rotateX(${(1 - flip) * 90}deg)`, transformOrigin: 'top'}}>{day}</div>
        </div>
        <div style={{position: 'absolute', left: 780, top: 1330, width: 110, height: 120, background: '#d8dde2', borderRadius: '10px 10px 30px 30px', boxShadow: '0 10px 20px rgba(0,0,0,.4)'}} />
        {/* faktur terbang (motion blur) */}
        {[0, 1].map((k) => {
          const t = ((f + k * 40) % 70) / 70;
          return (
            <div key={k} style={{position: 'absolute', left: 1100 - t * 1400, top: 820 + k * 300 + Math.sin(t * 6) * 40, width: 260, height: 330, background: '#f3f1ec', borderRadius: 8,
              transform: `rotate(${18 - t * 60}deg)`, filter: 'blur(4px)', opacity: 0.7}} />
          );
        })}
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 80, top: 250, width: 860}}>
        <Kinetic words={TEKS.masalah.baris1} start={10} size={90} color="#fff" shadow="0 4px 18px rgba(0,0,0,.55)" />
        <Kinetic words={TEKS.masalah.baris2} start={22} size={90} color="#fff" shadow="0 4px 18px rgba(0,0,0,.55)" />
        <Rise start={50}><div style={{fontSize: 46, color: '#c3ccd5', marginTop: 22, fontStyle: 'italic', textShadow: '0 4px 18px rgba(0,0,0,.55)'}}>{TEKS.masalah.kecil}</div></Rise>
      </div>
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)'}} />
    </AbsoluteFill>
  );
};
