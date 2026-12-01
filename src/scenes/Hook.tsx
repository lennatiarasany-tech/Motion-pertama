import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {CheckCircle2} from 'lucide-react';
import {BRAND, FONT, HOOK} from '../config';
import {ease, pop, smooth} from '../anim';
import {KineticTitle} from '../components/Common';
import {useTimeline} from '../timeline';

/** Wajah kaget (pengganti emoji 😱 supaya tampil sama di semua komputer) */
const ShockFace: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="46" fill="#FFD43B" stroke="#E9A90C" strokeWidth="3" />
    <ellipse cx="34" cy="40" rx="8" ry="11" fill="#fff" />
    <ellipse cx="66" cy="40" rx="8" ry="11" fill="#fff" />
    <circle cx="34" cy="42" r="4" fill={BRAND.dark} />
    <circle cx="66" cy="42" r="4" fill={BRAND.dark} />
    <path d="M24 26 Q32 20 40 24" stroke={BRAND.dark} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <path d="M60 24 Q68 20 76 26" stroke={BRAND.dark} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <ellipse cx="50" cy="70" rx="10" ry="14" fill="#7A2E12" />
    <path d="M8 60 Q4 78 18 86" stroke="#9AD0FF" strokeWidth="6" fill="none" strokeLinecap="round" />
    <path d="M92 60 Q96 78 82 86" stroke="#9AD0FF" strokeWidth="6" fill="none" strokeLinecap="round" />
  </svg>
);

const Envelope: React.FC<{open: number; letter: number; stamp: number; check: number}> = ({open, letter, stamp, check}) => {
  // flap: 0 = tertutup, 1 = terbuka ke atas
  const ang = open * Math.PI;
  const tipY = 300 + 230 * Math.cos(ang);
  const flapBehind = Math.cos(ang) < 0;
  const paperY = 330 - letter * 300; // naik keluar amplop
  const flap = (
    <polygon points={`0,300 720,300 360,${tipY}`} fill={flapBehind ? '#D9E3FB' : '#F1F5FE'} stroke={BRAND.blue} strokeWidth={8} strokeLinejoin="round" />
  );
  return (
    <svg width="100%" viewBox="-20 -20 760 820" style={{overflow: 'visible'}}>
      {/* badan belakang */}
      <rect x={0} y={300} width={720} height={460} rx={28} fill="#D9E3FB" stroke={BRAND.blue} strokeWidth={8} />
      {flapBehind && flap}
      <defs>
        <clipPath id="envClip">
          <rect x={-100} y={-400} width={920} height={1150} />
        </clipPath>
      </defs>
      {/* kertas surat */}
      <g clipPath="url(#envClip)">
      <g transform={`translate(0 ${paperY})`}>
        <rect x={60} y={0} width={600} height={520} rx={18} fill="#fff" stroke="#C9D3EA" strokeWidth={4} />
        <rect x={60} y={0} width={600} height={18} rx={9} fill={BRAND.green} />
        <text x={360} y={96} textAnchor="middle" fontFamily={FONT.family} fontWeight={800} fontSize={44} fill={BRAND.blue}>
          {HOOK.letterTitle}
        </text>
        {[150, 196, 242, 288, 334].map((y, i) => (
          <rect key={y} x={110} y={y} width={i === 4 ? 260 : 500} height={18} rx={9} fill="#E4E9F4" />
        ))}
        {/* stempel */}
        <g transform={`translate(520 380) rotate(-14) scale(${stamp > 0 ? 2.2 - stamp * 1.2 : 0})`} opacity={Math.min(1, stamp * 2)}>
          <rect x={-120} y={-44} width={240} height={88} rx={14} fill="none" stroke={BRAND.red} strokeWidth={8} />
          <text x={0} y={16} textAnchor="middle" fontFamily={FONT.family} fontWeight={800} fontSize={44} fill={BRAND.red}>
            TEMUAN
          </text>
        </g>
      </g>
      </g>
      {/* kantong depan */}
      <polygon points="0,300 360,560 720,300 720,760 0,760" fill="#F1F5FE" stroke={BRAND.blue} strokeWidth={8} strokeLinejoin="round" />
      {!flapBehind && flap}
      {/* centang hijau CAPA */}
      {check > 0 && (
        <g transform={`translate(600 640) scale(${check})`}>
          <circle r={96} fill={BRAND.green} stroke="#fff" strokeWidth={10} />
          <path d="M-44 4 L-12 36 L48 -30" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const s = tl.start('hook');
  const r = f - s;
  const swap = tl.at('hook', 0.5);
  const end = s + tl.dur('hook');

  const enter = pop(f, s, {damping: 11, stiffness: 120});
  const shakeAmt = r < 44 ? Math.max(0, 1 - r / 44) : 0;
  const shake = Math.sin(r * 2.4) * 7 * shakeAmt;
  const open = smooth(f, s + 40, 16);
  const letter = pop(f, s + 50, {damping: 15, stiffness: 90});
  const stamp = smooth(f, s + 76, 8);
  const check = pop(f, swap + 10, {damping: 9, stiffness: 160});
  const face = pop(f, s + 18, {damping: 8, stiffness: 150});
  const faceOut = ease(f, [swap, swap + 10], [1, 0]);
  const float = Math.sin(r / 14) * 10;

  // keluar: zoom blur ringan sebelum wipe
  const out = ease(f, [end - 10, end + 4], [0, 1]);

  return (
    <AbsoluteFill style={{transform: `scale(${1 + out * 0.15})`, filter: out > 0 ? `blur(${out * 10}px)` : undefined, opacity: 1 - out * 0.6}}>
      <div style={{position: 'absolute', top: 1150, left: 60, right: 60}}>
        {f < swap + 10 && <KineticTitle text={HOOK.line1} start={s + 4} size={84} exitAt={swap} color={BRAND.white} keyColor={BRAND.greenLight} />}
      </div>
      <div style={{position: 'absolute', top: 1150, left: 60, right: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20}}>
        {f >= swap + 4 && (
          <>
            <KineticTitle text={HOOK.line2} start={swap + 4} size={84} color={BRAND.white} keyColor={BRAND.greenLight} />
            <CheckCircle2
              size={96}
              color={BRAND.greenLight}
              strokeWidth={2.6}
              style={{transform: `scale(${pop(f, swap + 18, {damping: 8, stiffness: 180})}) rotate(${(1 - pop(f, swap + 18)) * -90}deg)`}}
            />
          </>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 190,
          width: 700,
          top: 330,
          transform: `translateY(${(1 - enter) * 500 + float}px) rotate(${shake}deg) scale(${0.6 + enter * 0.4})`,
        }}
      >
        <Envelope open={open} letter={letter} stamp={stamp} check={check} />
      </div>
      {/* garis kejut */}
      {shakeAmt > 0 && r > 6 && (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {[-50, -20, 10].map((a, i) => {
            const len = 60 * Math.abs(Math.sin(r / 3 + i));
            const rad = (a * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={160 - Math.cos(rad) * 0}
                y1={690 + i * 60}
                x2={160 - Math.cos(rad) * len}
                y2={690 + Math.sin(rad) * len + i * 60}
                stroke={BRAND.stabilo}
                strokeWidth={10}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      )}
      <div
        style={{
          position: 'absolute',
          left: 820,
          top: 310,
          transform: `scale(${face * faceOut}) rotate(${Math.sin(r / 4) * 10}deg)`,
        }}
      >
        <ShockFace size={190} />
      </div>
    </AbsoluteFill>
  );
};
