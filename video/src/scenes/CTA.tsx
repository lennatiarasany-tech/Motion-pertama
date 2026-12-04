import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {TEKS} from '../content';
import {Sparkles} from '../components/Backgrounds';
import {Rise} from '../components/Kinetic';
import {Petals} from '../components/Petals';
import {clamp, ease, lerp, spr} from '../lib/anim';
import {C, GRADIEN_CTA, SPRING_BOUNCE} from '../theme';

// Geometri logo_digikes.png (355×82): kelopak x0–62, y1–62; wordmark mulai x74.
const PNG = {w: 355, h: 82, markCx: 31, markCy: 32, markSize: 64, wordX: 74};
const LOGO_W = 780;
const K = LOGO_W / PNG.w;
const LOGO_X = (1080 - LOGO_W) / 2;
const LOGO_Y = 640;

/** Scene 6 — Penutup & CTA: wipe 4 kelopak → kelopak pop berurutan → wordmark slide-in →
 *  crossfade ke logo_digikes.png → tombol "Coba Digikes Supplier" + URL. */
export const CTA: React.FC<{dur: number}> = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 1) wipe 4 kelopak: kelopak raksasa tumbuh dari tengah menutup layar, lalu membuka
  const wipeIn = [0, 2, 4, 6].map((d) => ease(f, d, 11));
  const wipeOut = ease(f, 14, 10);
  const bgVisible = f >= 13;

  // 2) kelopak logo pop berurutan (hijau, teal, biru terang, biru tua)
  const pop = [22, 26, 30, 34].map((t) => spr(f, t, fps, {damping: 11, stiffness: 190, mass: 0.7}));
  // 3) kelopak bergeser ke posisi logo, wordmark slide-in
  const move = ease(f, 44, 16);
  const markFinal = {cx: LOGO_X + PNG.markCx * K, cy: LOGO_Y + PNG.markCy * K, size: PNG.markSize * K * 1.02};
  const markCx = lerp(540, markFinal.cx, move);
  const markCy = lerp(760, markFinal.cy, move);
  const markSize = lerp(300, markFinal.size, move);
  const word = ease(f, 48, 16);
  // 4) crossfade ke PNG asli
  const xf = ease(f, 64, 8);
  // 5) tombol + URL
  const btn = spr(f, 72, fps, SPRING_BOUNCE);
  const pulse = f > 84 ? 1 + 0.03 * Math.sin((f - 84) * 0.2) : 1;
  const ring = f > 84 ? ((f - 84) % 36) / 36 : 0;

  return (
    <AbsoluteFill>
      {bgVisible ? (
        <AbsoluteFill style={{background: GRADIEN_CTA}}>
          <div style={{position: 'absolute', left: -200, top: 1250, width: 700, height: 700, borderRadius: '50%', background: '#1166d8', opacity: 0.08, filter: 'blur(90px)'}} />
          <div style={{position: 'absolute', left: 600, top: 150, width: 700, height: 700, borderRadius: '50%', background: '#0aa599', opacity: 0.1, filter: 'blur(90px)'}} />
          <Sparkles seed={31} color={C.kuning} count={6} />
          {/* kelopak (SVG) → lalu crossfade ke PNG */}
          <Petals size={markSize} cx={markCx} cy={markCy} p={pop} style={{opacity: 1 - xf}} />
          {/* wordmark "digikes" (potongan dari PNG) slide-in dari kanan */}
          <div style={{position: 'absolute', left: LOGO_X, top: LOGO_Y, width: LOGO_W, height: PNG.h * K, opacity: word * (1 - xf),
            clipPath: `inset(0 0 0 ${(PNG.wordX / PNG.w) * 100}%)`, transform: `translateX(${(1 - word) * 260}px)`}}>
            <Img src={staticFile('logo_digikes.png')} style={{width: LOGO_W, height: PNG.h * K}} />
          </div>
          {/* logo_digikes.png utuh */}
          <Img src={staticFile('logo_digikes.png')} style={{position: 'absolute', left: LOGO_X, top: LOGO_Y, width: LOGO_W, height: PNG.h * K, opacity: xf}} />
          {/* tombol pill biru berdenyut */}
          <div style={{position: 'absolute', left: 170 - ring * 26, top: 1010 - ring * 26, width: 740 + ring * 52, height: 128 + ring * 52, borderRadius: 100,
            border: `4px solid ${C.biru}`, opacity: (1 - ring) * 0.5 * (f > 84 ? 1 : 0)}} />
          <div style={{position: 'absolute', left: 170, top: 1010, width: 740, height: 128, borderRadius: 70, background: C.biru, color: '#fff', fontWeight: 700, fontSize: 54,
            display: 'grid', placeItems: 'center', boxShadow: '0 20px 44px rgba(17,102,216,.35)', transform: `scale(${btn * pulse})`, opacity: Math.min(1, btn * 2)}}>
            {TEKS.cta.tombol}
          </div>
          <Rise start={82} style={{position: 'absolute', left: 60, top: 1200, width: 900, textAlign: 'center'}}>
            <div style={{fontSize: 58, fontWeight: 700, color: C.teal, letterSpacing: -0.5}}>{TEKS.cta.url}</div>
          </Rise>
        </AbsoluteFill>
      ) : null}
      {/* wipe 4 kelopak */}
      {f < 26 ? (
        <Petals size={2900 * (1 + wipeOut * 0.6)} cx={540} cy={960} p={wipeIn} gap={0.02 + wipeOut * 0.5} style={{opacity: 1 - wipeOut}} />
      ) : null}
    </AbsoluteFill>
  );
};
