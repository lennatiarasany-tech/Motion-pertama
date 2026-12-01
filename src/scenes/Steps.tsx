import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, Search, ShieldCheck, Wrench} from 'lucide-react';
import {BRAND, FONT, STEPS} from '../config';
import {ease, pop} from '../anim';
import {useTimeline} from '../timeline';

const ICONS = [Search, Wrench, ShieldCheck, Camera];
/** posisi (0..1) di dalam scene saat tiap kartu muncul — ikuti VO */
export const STEP_FRACS = [0.14, 0.34, 0.52, 0.76];

export const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const s = tl.start('steps');
  const end = s + tl.dur('steps');
  const out = ease(f, [end - 10, end + 6], [0, 1]);
  const t = (f - s) / 30;

  const cardH = 150;
  const gap = 34;
  const top = 650;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${1 - out * 0.05})`,
        filter: out > 0 ? `blur(${out * 14}px)` : undefined,
        opacity: 1 - out,
      }}
    >
      {STEPS.map((step, i) => {
        const a = tl.at('steps', STEP_FRACS[i]);
        const p = pop(f, a, {damping: 16, stiffness: 120});
        const Icon = ICONS[i];
        const float = Math.sin(t * 2 + i) * 4;
        const color = i % 2 === 0 ? BRAND.green : BRAND.blue;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 70,
              right: 70,
              top: top + i * (cardH + gap),
              height: cardH,
              background: BRAND.white,
              borderRadius: 32,
              boxShadow: '0 20px 44px rgba(20,40,90,0.14)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 34px',
              gap: 30,
              opacity: Math.min(1, p * 1.4),
              transform: `perspective(1400px) rotateY(${(1 - p) * -35}deg) translateX(${(1 - p) * 260}px) translateY(${float}px)`,
              filter: p < 0.98 ? `blur(${(1 - Math.min(1, p)) * 10}px)` : undefined,
              borderLeft: `14px solid ${color}`,
            }}
          >
            <div
              style={{
                width: 92,
                height: 92,
                borderRadius: 50,
                background: color,
                color: '#fff',
                fontFamily: FONT.family,
                fontWeight: 800,
                fontSize: 50,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{flex: 1, fontFamily: FONT.family}}>
              <div style={{fontWeight: 800, fontSize: 42, letterSpacing: -1, color: BRAND.dark, lineHeight: 1.1}}>{step.title}</div>
              <div style={{fontWeight: 500, fontSize: 28, color: BRAND.muted}}>{step.en}</div>
            </div>
            <div
              style={{
                width: 88,
                height: 88,
                borderRadius: 24,
                background: i % 2 === 0 ? BRAND.greenSoft : BRAND.blueSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${pop(f, a + 6, {damping: 8, stiffness: 160})}) rotate(${Math.sin(t * 3 + i) * 6}deg)`,
              }}
            >
              <Icon size={50} color={color} strokeWidth={2.4} />
            </div>
          </div>
        );
      })}
      {/* garis alur di kiri */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {STEPS.slice(0, 3).map((_, i) => {
          const a = tl.at('steps', STEP_FRACS[i + 1]) - 6;
          const p = ease(f, [a, a + 12], [0, 1]);
          const y1 = top + i * (cardH + gap) + 122;
          const y2 = top + (i + 1) * (cardH + gap) + 26;
          return (
            <g key={i}>
              <line x1={164} x2={164} y1={y1} y2={y1 + (y2 - y1) * p} stroke={BRAND.blue} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
              {p > 0.95 && <polygon points={`152,${y2 - 14} 176,${y2 - 14} 164,${y2 + 2}`} fill={BRAND.blue} />}
            </g>
          );
        })}
      </svg>
      {/* lencana bulat "4 langkah" (gaya stiker) */}
      {(() => {
        const b = pop(f, s + 10, {damping: 9, stiffness: 140});
        return (
          <div
            style={{
              position: 'absolute', left: 870, top: 470, width: 150, height: 150, borderRadius: 100,
              background: BRAND.green, color: '#fff', fontFamily: FONT.family, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(20,40,90,0.25)', border: '6px solid #fff',
              transform: `scale(${b}) rotate(${-12 + Math.sin(t * 2) * 4}deg)`, zIndex: 5,
            }}
          >
            <div style={{fontWeight: 800, fontSize: 66, lineHeight: 0.9}}>{STEPS.length}</div>
            <div style={{fontWeight: 600, fontSize: 23}}>langkah</div>
          </div>
        );
      })()}
    </AbsoluteFill>
  );
};
