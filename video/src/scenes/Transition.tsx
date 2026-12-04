import React, {useMemo} from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {TEKS} from '../content';
import {Sparkles, Star, Warehouse} from '../components/Backgrounds';
import {Kinetic, Rise} from '../components/Kinetic';
import {Logo} from '../components/Logo';
import {clamp, ease, lerp, rng, spr} from '../lib/anim';
import {C, GRADIEN_HERO, SPRING_BOUNCE} from '../theme';

/** Transisi besar: spreadsheet pecah → tersedot ke titik → meledak jadi circle wipe biru-teal →
 *  "Tapi sekarang..." → logo muncul → laptop terbuka, ketik app.digikes.com → zoom masuk ke layar. */
export const Transition: React.FC<{dur: number}> = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const CX = 540, CY = 900;
  const tiles = useMemo(() => {
    const r = rng(21);
    const out: {x: number; y: number; w: number; h: number; c: string; d: number; rot: number}[] = [];
    for (let row = 0; row < 22; row++)
      for (let col = 0; col < 9; col++) {
        const x = col * 120 + 6, y = row * 88 + 4;
        const dist = Math.hypot(x + 57 - CX, y + 40 - CY);
        out.push({x, y, w: 108, h: 80, c: r() < 0.1 ? '#E5484D' : r() < 0.5 ? '#d9dde1' : '#eef0f2', d: dist, rot: (r() - 0.5) * 120});
      }
    return out;
  }, []);
  // fase
  const wipe = spr(f, 20, fps, {damping: 20, stiffness: 90, mass: 1});
  const tapiIn = spr(f, 24, fps, SPRING_BOUNCE);
  const tapiOut = ease(f, 50, 10);
  const light = spr(f, 50, fps, {damping: 20, stiffness: 90, mass: 1});
  const logoP = spr(f, 56, fps, {damping: 11, stiffness: 160, mass: 0.8});
  const toScreen = ease(f, 80, 16); // logo masuk ke layar laptop
  const lapRise = spr(f, 62, fps, {damping: 18, stiffness: 120});
  const lid = ease(f, 66, 18);
  const typed = Math.floor(interpolate(f, [84, 98], [0, TEKS.transisi.url.length], clamp));
  const load = ease(f, 92, 12);
  const zoom = interpolate(f, [dur - 16, dur], [0, 1], {...clamp, easing: (t) => t * t * t});
  const white = interpolate(f, [dur - 8, dur], [0, 1], clamp);

  // posisi logo: tengah atas → ke layar laptop
  const logoH = lerp(170, 92, toScreen);
  const logoCY = lerp(560, 960, toScreen);

  return (
    <AbsoluteFill style={{background: '#1d252d', overflow: 'hidden'}}>
      {/* 1. kotak-kotak spreadsheet runtuh lalu tersedot ke satu titik */}
      {f < 26
        ? tiles.map((t, i) => {
            const delay = t.d / 120;
            const fall = ease(f, 0 + delay * 0.6, 8);
            const suck = ease(f, 6 + delay * 0.9, 12);
            const x = lerp(t.x, CX - t.w / 2, suck);
            const y = lerp(t.y + fall * 40, CY - t.h / 2, suck);
            return (
              <div key={i} style={{position: 'absolute', left: x, top: y, width: t.w, height: t.h, background: t.c, borderRadius: 6,
                transform: `rotate(${t.rot * Math.max(fall * 0.15, suck)}deg) scale(${1 - suck * 0.9})`, opacity: 1 - suck * 0.6}} />
            );
          })
        : null}
      {/* kilat */}
      <div style={{position: 'absolute', left: CX - 80, top: CY - 80, width: 160, height: 160, borderRadius: '50%', background: '#fff',
        filter: 'blur(20px)', opacity: interpolate(f, [16, 21, 30], [0, 1, 0], clamp), transform: `scale(${interpolate(f, [16, 30], [0.3, 3], clamp)})`}} />
      {/* 2. circle wipe gradien biru–teal */}
      <AbsoluteFill style={{background: GRADIEN_HERO, clipPath: `circle(${wipe * 1500}px at ${CX}px ${CY}px)`}}>
        <Sparkles seed={4} color="#FFC845" count={9} />
        <div style={{position: 'absolute', left: CX - wipe * 1500, top: CY - wipe * 1500, width: wipe * 3000, height: wipe * 3000, borderRadius: '50%',
          boxShadow: 'inset 0 0 0 18px rgba(255,255,255,.35)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 760, textAlign: 'center', opacity: 1 - tapiOut, transform: `scale(${tapiIn * (1 + tapiOut * 0.4)})`}}>
          <div style={{fontSize: 136, fontWeight: 700, color: '#fff', lineHeight: 1.05, letterSpacing: -2, display: 'inline-block',
            transform: `scale(${1 + 0.08 * Math.sin(Math.min(1, (f - 24) / 14) * Math.PI)}, ${1 - 0.08 * Math.sin(Math.min(1, (f - 24) / 14) * Math.PI)}) rotate(-3deg)`,
            textShadow: '0 10px 0 rgba(8,40,90,.25)'}}>
            Tapi<br />sekarang...
          </div>
        </div>
      </AbsoluteFill>
      {/* 3. dunia terang: logo + laptop */}
      <AbsoluteFill style={{clipPath: `circle(${light * 1500}px at ${CX}px ${CY}px)`, transform: `scale(${1 + zoom * 2.6})`, transformOrigin: '540px 960px'}}>
        <Warehouse mode="bright" drift={0.5} />
        <AbsoluteFill style={{background: 'linear-gradient(180deg,rgba(244,248,253,.85),rgba(244,248,253,.45) 40%,rgba(244,248,253,.25))'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1250, bottom: 0, background: 'linear-gradient(#e9edf2,#cdd5de)'}} />
        {/* judul atas */}
        {f >= 66 ? (
          <div style={{position: 'absolute', left: 80, top: 250, width: 880}}>
            <Kinetic words={TEKS.transisi.buka} start={66} size={84} />
            <Rise start={76}><div style={{fontSize: 42, color: '#36556b', marginTop: 12, fontWeight: 500}}>{TEKS.transisi.bukaKecil}</div></Rise>
          </div>
        ) : null}
        {/* laptop */}
        <div style={{position: 'absolute', left: 90, top: 660 + (1 - lapRise) * 700, width: 900, perspective: 1600}}>
          <div style={{width: 900, height: 580, background: '#1b2630', borderRadius: '30px 30px 6px 6px', padding: '26px 26px 34px', position: 'relative',
            transformOrigin: '50% 100%', transform: `rotateX(${(1 - lid) * 82}deg)`, boxShadow: '0 30px 70px rgba(21,44,60,.35)'}}>
            <div style={{width: '100%', height: '100%', borderRadius: 8, overflow: 'hidden', position: 'relative', background: '#fff'}}>
              <div style={{height: 64, background: '#e9eef4', display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px'}}>
                {[C.merah, C.kuning, C.hijau].map((c) => <i key={c} style={{width: 16, height: 16, borderRadius: '50%', background: c}} />)}
                <div style={{flex: 1, marginLeft: 16, background: '#fff', borderRadius: 22, padding: '8px 22px', fontSize: 26, color: C.navy, border: `3px solid ${C.teal}`}}>
                  🔒 {TEKS.transisi.url.slice(0, typed)}
                  <span style={{display: 'inline-block', width: 3, height: 26, background: C.navy, verticalAlign: 'middle', marginLeft: 2, opacity: Math.floor(f / 7) % 2 ? 0 : 1}} />
                </div>
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 64, bottom: 0, background: GRADIEN_HERO}}>
                <div style={{position: 'absolute', left: 280, top: 330, width: 300, height: 12, borderRadius: 6, background: 'rgba(255,255,255,.3)', overflow: 'hidden', opacity: f > 90 ? 1 : 0}}>
                  <div style={{width: `${load * 100}%`, height: '100%', background: C.kuning}} />
                </div>
              </div>
            </div>
          </div>
          <div style={{width: 1000, height: 44, marginLeft: -50, background: 'linear-gradient(#cfd6de,#9aa6b2)', borderRadius: '4px 4px 40px 40px'}} />
        </div>
        {/* logo (pop, lalu masuk ke layar laptop) */}
        <div style={{position: 'absolute', left: 540 - (logoH * 3.3) / 2 - 60, top: logoCY - logoH / 2 - 60, width: logoH * 3.3 + 120, height: logoH + 120, display: 'grid', placeItems: 'center',
          background: 'radial-gradient(closest-side, rgba(255,255,255,.9), rgba(255,255,255,0))', transform: `scale(${logoP})`, opacity: Math.min(1, logoP * 2)}}>
          <Logo height={logoH} />
        </div>
        {f > 56 && f < 82
          ? [0, 1, 2, 3, 4].map((k) => {
              const a = -Math.PI / 2 + (k - 2) * 0.55;
              const d = 170 + ease(f, 58, 10) * 60;
              return <div key={k} style={{position: 'absolute', left: 540 + Math.cos(a) * d * 1.6 - 5, top: 560 + Math.sin(a) * d - 22, width: 10, height: 44, borderRadius: 5,
                background: C.kuning, transform: `rotate(${(a * 180) / Math.PI + 90}deg)`, opacity: 1 - ease(f, 70, 10)}} />;
            })
          : null}
        <Star x={170} y={520} size={44} color={C.kuning} style={{transform: `scale(${logoP}) rotate(${f * 3}deg)`}} />
        <Star x={900} y={760} size={30} color={C.teal} style={{transform: `scale(${logoP}) rotate(${-f * 3}deg)`}} />
        {/* bingkai fokus kuning sebelum zoom */}
        {f > dur - 22 ? (
          <svg style={{position: 'absolute', left: 100, top: 670, opacity: ease(f, dur - 22, 6)}} width={880} height={570} fill="none" stroke={C.kuning} strokeWidth={10} strokeLinecap="round">
            <path d="M10 70V10H70M810 10H870V70M870 500V560H810M70 560H10V500" />
          </svg>
        ) : null}
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#fff', opacity: white}} />
    </AbsoluteFill>
  );
};
