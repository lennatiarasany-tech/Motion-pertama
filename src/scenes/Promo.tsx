/**
 * Scene CTA aplikasi Apotek Digital: foto HP dari postingan, stiker Best Seller,
 * fitur bercentang, tombol "Coba gratis", badge toko aplikasi, lalu end card logo.
 */
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {ArrowRight, Check, MessageCircle} from 'lucide-react';
import {BRAND, CTA, FONT, PROMO} from '../config';
import {ease, pop, smooth} from '../anim';
import {useTimeline} from '../timeline';

export const promoTimes = (start: number, dur: number) => ({
  card: start + 4,
  sticker: start + 22,
  features: PROMO.features.map((_, i) => start + Math.round(dur * 0.16) + i * 7),
  button: start + Math.round(dur * 0.42),
  tap: start + Math.round(dur * 0.6),
});

export const Promo: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const s = tl.start('promo');
  const d = tl.dur('promo');
  const T = promoTimes(s, d);
  const endCard = tl.endCard;
  const t = (f - s) / 30;

  const card = smooth(f, T.card, 30);
  const sticker = pop(f, T.sticker, {damping: 8, stiffness: 150});
  const btn = pop(f, T.button, {damping: 11, stiffness: 150});
  const tapP = f >= T.tap ? Math.min(1, (f - T.tap) / 14) : 0;
  const pressed = f >= T.tap && f < T.tap + 6;
  const beat = ((f - T.button) % 30) / 30;
  const outP = ease(f, [endCard - 4, endCard + 8], [0, 1]);
  const reveal = ease(f, [endCard, endCard + 14], [0, 1]);

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{opacity: 1 - outP, filter: outP > 0 ? `blur(${outP * 12}px)` : undefined}}>
        {/* kartu foto HP */}
        <div
          style={{
            position: 'absolute', left: 250, top: 540, width: 580, height: 522, borderRadius: 44, overflow: 'hidden',
            boxShadow: '0 40px 80px rgba(20,60,140,0.30), 0 0 0 6px #fff',
            opacity: Math.min(1, card * 1.4),
            transform: `perspective(1600px) rotateX(${(1 - card) * 35}deg) rotateY(${Math.sin(t * 0.9) * 5}deg) translateY(${(1 - card) * 260 + Math.sin(t * 1.4) * 8}px) scale(${0.85 + card * 0.15})`,
          }}
        >
          <Img src={staticFile('cta/phone.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1.04 + t * 0.012})`}} />
          {/* kilau menyapu */}
          <div style={{position: 'absolute', top: 0, bottom: 0, width: 160, left: `${((f - s) % 90) / 90 * 160 - 30}%`, background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.35), transparent)'}} />
        </div>
        {/* stiker best seller */}
        <div
          style={{
            position: 'absolute', left: 150, top: 486, width: 176, height: 176, borderRadius: '50%', overflow: 'hidden',
            background: '#fff', border: '6px solid #fff', boxShadow: '0 16px 34px rgba(20,60,140,0.30)',
            transform: `scale(${sticker}) rotate(${-14 + Math.sin(t * 2) * 5}deg)`,
          }}
        >
          <Img src={staticFile('cta/bestseller.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        </div>

        {/* fitur bercentang */}
        <div style={{position: 'absolute', left: 50, right: 50, top: 1090, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12}}>
          {PROMO.features.map((feat, i) => {
            const p = pop(f, T.features[i], {damping: 12, stiffness: 170});
            return (
              <div
                key={feat}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 22px 10px 12px', borderRadius: 40, background: '#fff',
                  boxShadow: '0 8px 20px rgba(20,60,140,0.12)', fontFamily: FONT.family, fontWeight: 700, fontSize: 29, color: BRAND.navy,
                  opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * 30}px) scale(${0.8 + p * 0.2})`,
                  filter: p < 0.95 ? `blur(${(1 - Math.min(1, p)) * 6}px)` : undefined,
                }}
              >
                <div style={{width: 38, height: 38, borderRadius: 20, background: BRAND.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Check size={26} color="#fff" strokeWidth={3.4} />
                </div>
                {feat}
              </div>
            );
          })}
        </div>

        {/* tombol CTA */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
          <div style={{position: 'relative', transform: `scale(${btn * (pressed ? 0.94 : 1 + Math.sin(beat * Math.PI) * 0.03)})`}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 60, boxShadow: `0 0 0 ${beat * 22}px rgba(34,111,218,${0.35 * (1 - beat)})`}} />
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: 18, padding: '24px 46px', borderRadius: 60,
                background: `linear-gradient(90deg, ${BRAND.adBlue}, ${BRAND.adBlueDark})`, color: '#fff',
                fontFamily: FONT.family, fontWeight: 800, fontSize: 46, letterSpacing: -1, boxShadow: '0 18px 40px rgba(31,101,194,0.45)',
              }}
            >
              {PROMO.button}
              <ArrowRight size={48} strokeWidth={3} style={{transform: `translateX(${Math.sin(t * 6) * 5}px)`}} />
            </div>
            {/* ketukan jari */}
            {tapP > 0 && tapP < 1 && (
              <div
                style={{
                  position: 'absolute', left: '72%', top: '50%', width: 60 + tapP * 120, height: 60 + tapP * 120, borderRadius: '50%',
                  transform: 'translate(-50%, -50%)', border: '6px solid rgba(255,255,255,0.9)', opacity: 1 - tapP,
                }}
              />
            )}
            {f >= T.tap - 14 && f < T.tap + 20 && (
              <div
                style={{
                  position: 'absolute', left: '72%', top: '50%', width: 64, height: 64, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.85)', boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
                  transform: `translate(-50%, -50%) translate(${(1 - smooth(f, T.tap - 14, 12)) * 120}px, ${(1 - smooth(f, T.tap - 14, 12)) * 120}px) scale(${pressed ? 0.8 : 1})`,
                  opacity: 1 - ease(f, [T.tap + 10, T.tap + 20], [0, 1]),
                }}
              />
            )}
          </div>
        </div>

        {/* badge toko aplikasi + kontak */}
        <div
          style={{
            position: 'absolute', left: 0, right: 0, top: 1425, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26,
            opacity: smooth(f, T.button + 8, 14), transform: `translateY(${(1 - smooth(f, T.button + 8, 14)) * 20}px)`,
          }}
        >
          <Img src={staticFile('cta/stores.jpg')} style={{height: 58, borderRadius: 8}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontFamily: FONT.family, fontWeight: 700, fontSize: 28, color: BRAND.navy}}>
            <MessageCircle size={30} color={BRAND.green} strokeWidth={2.6} /> {PROMO.contact.replace('WhatsApp ', '')}
          </div>
        </div>
      </AbsoluteFill>

      {/* end card */}
      {reveal > 0 && (
        <AbsoluteFill style={{clipPath: `circle(${reveal * 150}% at 50% 50%)`, background: 'rgba(235,243,255,0.85)', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              background: '#fff', borderRadius: 48, padding: '70px 80px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36,
              boxShadow: '0 30px 80px rgba(20,60,140,0.22)', transform: `scale(${pop(f, endCard + 4, {damping: 11, stiffness: 120})}) translateY(${Math.sin((f - endCard) / 12) * 6}px)`,
            }}
          >
            <Img src={staticFile('logo-apotek-digital.png')} style={{height: 150}} />
            <div style={{fontFamily: FONT.family, fontWeight: 700, fontSize: 56, color: '#9AA3B5', lineHeight: 1}}>×</div>
            <Img src={staticFile('logo-digikes.png')} style={{height: 132}} />
            <div style={{height: 10, width: 520 * ease(f, [endCard + 14, endCard + 34], [0, 1]), borderRadius: 10, background: `linear-gradient(90deg, ${BRAND.green}, ${BRAND.adBlue})`}} />
            <div style={{fontFamily: FONT.family, fontWeight: 600, fontSize: 44, color: BRAND.navy, opacity: ease(f, [endCard + 20, endCard + 32], [0, 1])}}>{CTA.endTagline}</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
