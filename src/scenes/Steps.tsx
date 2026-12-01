import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Camera, Search, ShieldCheck, Wrench} from 'lucide-react';
import {BRAND, FONT, STEPS} from '../config';
import {ease, pop} from '../anim';
import {KineticTitle} from '../components/Common';
import {useTimeline} from '../timeline';

const ICONS = [Search, Wrench, ShieldCheck, Camera];
/** posisi (0..1) di dalam scene saat tiap kartu muncul — ikuti VO */
export const STEP_FRACS = [0.2, 0.4, 0.58, 0.76];

export const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const s = tl.start('steps');
  const end = s + tl.dur('steps');
  const out = ease(f, [end - 10, end + 6], [0, 1]);
  const t = (f - s) / 30;

  const cardH = 200;
  const gap = 34;
  const top = 540;

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${1 + out * 0.35})`,
        filter: out > 0 ? `blur(${out * 16}px)` : undefined,
        opacity: 1 - out,
      }}
    >
      <div style={{position: 'absolute', top: 290, left: 60, right: 60}}>
        <KineticTitle text="*4 Langkah* membuat CAPA" start={s + 4} size={80} color={BRAND.white} keyColor={BRAND.greenLight} />
      </div>
      {STEPS.map((step, i) => {
        const a = tl.at('steps', STEP_FRACS[i]);
        const p = pop(f, a, {damping: 13, stiffness: 130});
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
              borderRadius: 36,
              boxShadow: '0 14px 34px rgba(30,30,47,0.10)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 34px',
              gap: 30,
              opacity: Math.min(1, p * 1.4),
              transform: `translateX(${(1 - p) * 700}px) translateY(${float}px) rotate(${(1 - p) * 6}deg)`,
              borderLeft: `14px solid ${color}`,
            }}
          >
            <div
              style={{
                width: 110,
                height: 110,
                borderRadius: 60,
                background: color,
                color: '#fff',
                fontFamily: FONT.family,
                fontWeight: 800,
                fontSize: 60,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{flex: 1, fontFamily: FONT.family}}>
              <div style={{fontWeight: 700, fontSize: 46, color: BRAND.dark, lineHeight: 1.15}}>{step.title}</div>
              <div style={{fontWeight: 500, fontSize: 32, color: BRAND.muted, fontStyle: 'italic'}}>{step.en}</div>
            </div>
            <div
              style={{
                width: 104,
                height: 104,
                borderRadius: 28,
                background: i % 2 === 0 ? BRAND.greenSoft : BRAND.blueSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${pop(f, a + 6, {damping: 8, stiffness: 160})}) rotate(${Math.sin(t * 3 + i) * 6}deg)`,
              }}
            >
              <Icon size={60} color={color} strokeWidth={2.4} />
            </div>
          </div>
        );
      })}
      {/* garis alur di kiri */}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {STEPS.slice(0, 3).map((_, i) => {
          const a = tl.at('steps', STEP_FRACS[i + 1]) - 6;
          const p = ease(f, [a, a + 12], [0, 1]);
          const y1 = top + i * (cardH + gap) + 160;
          const y2 = top + (i + 1) * (cardH + gap) + 36;
          return (
            <g key={i}>
              <line x1={173} x2={173} y1={y1} y2={y1 + (y2 - y1) * p} stroke={BRAND.blue} strokeWidth={6} strokeDasharray="2 14" strokeLinecap="round" />
              {p > 0.95 && <polygon points={`161,${y2 - 14} 185,${y2 - 14} 173,${y2 + 2}`} fill={BRAND.blue} />}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
