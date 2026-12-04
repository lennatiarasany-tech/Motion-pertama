import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {Kata} from '../content';
import {spr} from '../lib/anim';
import {C, SPRING_BOUNCE} from '../theme';

/** Pil keterangan putih dengan centang hijau (gaya caption tutorial) */
export const CaptionPill: React.FC<{words: Kata[]; start: number; top?: number}> = ({words, start, top = 1385}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spr(f, start, fps, SPRING_BOUNCE);
  const c = spr(f, start + 6, fps, SPRING_BOUNCE);
  return (
    <div style={{position: 'absolute', left: 60, top, maxWidth: 900, display: 'flex', alignItems: 'center', gap: 22, background: '#fff', borderRadius: 60,
      padding: '18px 36px 18px 18px', boxShadow: '0 14px 40px rgba(21,44,60,.14)', fontSize: 42, fontWeight: 500, color: C.navy, lineHeight: 1.15,
      opacity: Math.min(1, p * 1.5), transform: `translateY(${(1 - p) * 40}px) scale(${0.9 + 0.1 * p})`, transformOrigin: 'left center'}}>
      <div style={{width: 70, height: 70, borderRadius: '50%', background: C.hijau, display: 'grid', placeItems: 'center', flex: 'none', transform: `scale(${c})`}}>
        <svg width={40} height={40} viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={22} strokeDashoffset={22 * (1 - c)} /></svg>
      </div>
      <span>
        {words.map((w, i) => (
          <span key={i} style={{color: w.color ?? C.navy, fontWeight: w.color ? 700 : 500}}>{w.t}{i < words.length - 1 ? ' ' : ''}</span>
        ))}
      </span>
    </div>
  );
};

/** Stiker oranye (aksen) */
export const Sticker: React.FC<{text: string; start: number; x: number; y: number; size?: number; rot?: number}> = ({text, start, x, y, size = 48, rot = -7}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spr(f, start, fps, {damping: 12, stiffness: 200, mass: 0.7});
  const wig = Math.sin((f - start) * 0.25) * 2;
  return (
    <div style={{position: 'absolute', left: x, top: y, background: C.oranye, color: '#fff', fontWeight: 700, fontSize: size, padding: `${size * 0.3}px ${size * 0.6}px`,
      borderRadius: 30, border: '5px solid #fff', boxShadow: '0 8px 0 #c86a40, 0 24px 40px rgba(240,138,93,.4)', whiteSpace: 'nowrap',
      transform: `rotate(${rot + wig}deg) scale(${p})`, opacity: Math.min(1, p * 2), zIndex: 30}}>
      {text}
    </div>
  );
};

/** Badge langkah kuning kecil */
export const StepPill: React.FC<{n: number; start: number}> = ({n, start}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spr(f, start, fps, SPRING_BOUNCE);
  return (
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: C.kuning, color: C.navy, fontWeight: 700, fontSize: 32, borderRadius: 40,
      padding: '8px 24px 8px 8px', marginBottom: 14, boxShadow: '0 6px 0 #d9a21f', transform: `scale(${p})`}}>
      <span style={{width: 46, height: 46, borderRadius: '50%', background: C.navy, color: C.kuning, display: 'grid', placeItems: 'center', fontSize: 28}}>{n}</span>
      Langkah {n} dari 3
    </div>
  );
};
