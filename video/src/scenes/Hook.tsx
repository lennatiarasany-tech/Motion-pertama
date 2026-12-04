import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {SHEET, TEKS} from '../content';
import {Warehouse} from '../components/Backgrounds';
import {Kinetic, Rise} from '../components/Kinetic';
import {Person} from '../components/Person';
import {clamp, ease, spr, wobble} from '../lib/anim';
import {C} from '../theme';

/** Scene 1 — Hook: admin gudang (dari belakang) mengetik VLOOKUP, sel #N/A berkedip merah. */
export const Hook: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // zoom cepat masuk + kamera goyang
  const z = spr(f, 0, fps, {damping: 18, stiffness: 110, mass: 1});
  const scale = 1.45 - 0.45 * z;
  const shakeX = wobble(f, 5, 2.2), shakeY = wobble(f, 4, 2.6, 1.3);
  // whip pan keluar
  const out = interpolate(f, [dur - 12, dur], [0, 1], {...clamp, easing: (t) => t * t});
  const typed = Math.floor(interpolate(f, [6, 58], [0, TEKS.hook.formula.length], clamp));
  return (
    <AbsoluteFill style={{background: '#12181e', transform: `translateX(${-out * 1080}px)`, filter: `blur(${out * 14}px)`}}>
      <AbsoluteFill style={{transform: `translate(${shakeX}px, ${shakeY}px) scale(${scale})`, transformOrigin: '540px 900px'}}>
        <Warehouse mode="dim" />
        <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(14,20,26,.85) 0%,rgba(14,20,26,.35) 32%,rgba(14,20,26,.2) 60%,rgba(14,20,26,.6) 100%)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1150, bottom: 0, background: 'linear-gradient(#4a4036,#2c251f)'}} />
        <div style={{position: 'absolute', left: 470, top: 1160, width: 140, height: 60, background: '#20262c', borderRadius: '0 0 20px 20px'}} />
        {/* monitor + spreadsheet */}
        <div style={{position: 'absolute', left: 110, top: 640, width: 860, height: 540, background: '#14191e', borderRadius: 22, padding: 18,
          boxShadow: '0 0 120px rgba(150,190,230,.25),0 30px 60px rgba(0,0,0,.6)'}}>
          <div style={{width: '100%', height: '100%', background: '#eef0f2', borderRadius: 8, overflow: 'hidden', filter: 'saturate(.6)'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: '#f8f9fa', borderBottom: '2px solid #c9ced4', fontSize: 24, color: C.navy}}>
              <b style={{fontStyle: 'italic', color: '#6b7680'}}>fx</b>
              <div style={{background: '#fff', border: '2px solid #1d7a3e', borderRadius: 6, padding: '6px 12px', flex: 1, fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 21, whiteSpace: 'nowrap', overflow: 'hidden'}}>
                {TEKS.hook.formula.slice(0, typed)}
                <span style={{display: 'inline-block', width: 3, height: 24, background: C.navy, verticalAlign: 'middle', marginLeft: 2, opacity: Math.floor(f / 8) % 2 ? 0 : 1}} />
              </div>
            </div>
            <table style={{borderCollapse: 'collapse', width: '100%', fontSize: 19, color: '#2b3640'}}>
              <tbody>
                <tr>{['', 'A', 'B', 'C', 'D', 'E'].map((h, i) => <th key={i} style={th}>{h}</th>)}</tr>
                <tr>{['1', 'Nama Sales', 'No. Faktur', 'Omzet', 'Target', '%'].map((h, i) => <td key={i} style={i === 0 ? rn : td}>{h}</td>)}</tr>
                {SHEET.map((row, r) => (
                  <tr key={r}>
                    <td style={rn}>{r + 2}</td>
                    {row.map((v, c) => {
                      const na = v === '#N/A';
                      const appear = 16 + (r * 5 + c * 3) % 30;
                      const blink = na && f > appear ? 0.55 + 0.45 * Math.abs(Math.sin((f - appear) * 0.35 + r)) : 1;
                      const sel = v.startsWith('=VLOOKUP');
                      return (
                        <td key={c} style={{...td, ...(na && f > appear ? {background: `rgba(253,227,228,${blink})`, color: C.merah, fontWeight: 700, boxShadow: `inset 0 0 0 2px rgba(229,72,77,${blink})`} : {}),
                          ...(sel ? {boxShadow: 'inset 0 0 0 3px #1d7a3e', fontFamily: 'DejaVu Sans Mono, monospace', fontSize: 16} : {})}}>
                          {na && f <= appear ? '' : v}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* keyboard */}
        <div style={{position: 'absolute', left: 130, top: 1190, width: 820, height: 260, perspective: 1100}}>
          <div style={{width: '100%', height: '100%', background: '#2a3036', borderRadius: 18, transform: 'rotateX(38deg)', transformOrigin: '50% 100%', padding: 16,
            display: 'grid', gridTemplateColumns: 'repeat(14,1fr)', gap: 8, boxShadow: '0 20px 30px rgba(0,0,0,.5)'}}>
            {Array.from({length: 56}, (_, i) => {
              const pressed = (Math.floor(f / 3) * 7 + i * 13) % 56 < 2;
              return <div key={i} style={{background: pressed ? '#6b7d8f' : '#3c444c', borderRadius: 6, boxShadow: pressed ? 'none' : '0 3px 0 #1a1e22'}} />;
            })}
          </div>
        </div>
        <Person hl={[370, 1340]} hr={[710, 1340]} lx={180} rx={880} sx={540} sy={1700} />
      </AbsoluteFill>
      {/* teks overlay */}
      <div style={{position: 'absolute', left: 80, top: 250, width: 860}}>
        <Rise start={4}><div style={{fontSize: 50, fontWeight: 500, color: '#c9d2da', marginBottom: 18, textShadow: '0 4px 18px rgba(0,0,0,.55)'}}>{TEKS.hook.kecil}</div></Rise>
        <Kinetic words={TEKS.hook.judul} start={12} size={92} color="#fff" shadow="0 4px 18px rgba(0,0,0,.55)" />
      </div>
      {/* vinyet */}
      <AbsoluteFill style={{background: 'radial-gradient(120% 80% at 50% 45%, transparent 55%, rgba(0,0,0,.45) 100%)', pointerEvents: 'none'}} />
    </AbsoluteFill>
  );
};

const th: React.CSSProperties = {border: '1.5px solid #c3c9cf', padding: '8px 9px', background: '#dfe3e7', fontWeight: 500, color: '#59646e', whiteSpace: 'nowrap'};
const td: React.CSSProperties = {border: '1.5px solid #c3c9cf', padding: '8px 9px', background: '#fff', whiteSpace: 'nowrap'};
const rn: React.CSSProperties = {...td, background: '#dfe3e7', color: '#59646e', textAlign: 'center'};
