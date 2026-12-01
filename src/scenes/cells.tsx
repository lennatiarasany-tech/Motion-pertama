/**
 * Isi tiap sel tabel CAPA. Semua animasi dihitung dari `local`
 * (frame sejak kolom aktif) dan `dur` (lama kolom aktif, frame).
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {AlertTriangle, CheckCircle2, FileText, Info, UserRound, Users, XCircle} from 'lucide-react';
import {BRAND, COLUMNS, FONT} from '../config';
import {ease, pop, smooth} from '../anim';

export type CellProps = {local: number; dur: number; active: boolean};

const txt: React.CSSProperties = {fontFamily: FONT.family, fontWeight: 500, color: BRAND.dark};

/** efek mesin ketik + kursor */
export const Typewriter: React.FC<{
  text: string;
  local: number;
  start: number;
  speed?: number; // huruf per frame
  size?: number;
  weight?: number;
  color?: string;
  highlight?: string;
  highlightMode?: 'stabilo' | 'underline';
  caret?: boolean;
  align?: 'left' | 'center';
}> = ({text, local, start, speed = 1.4, size = 44, weight = 600, color = BRAND.dark, highlight, highlightMode = 'stabilo', caret = true, align = 'left'}) => {
  const n = Math.max(0, Math.floor((local - start) * speed));
  const shown = Math.min(text.length, n);
  const typingDone = shown >= text.length;
  const doneAt = start + text.length / speed;
  const hlP = ease(local, [doneAt + 2, doneAt + 14], [0, 1]);
  const blink = Math.floor(local / 8) % 2 === 0;

  let pre = text;
  let hl = '';
  let post = '';
  if (highlight && text.includes(highlight)) {
    const i = text.indexOf(highlight);
    pre = text.slice(0, i);
    hl = highlight;
    post = text.slice(i + highlight.length);
  }
  const slice = (seg: string, offset: number) => seg.slice(0, Math.max(0, shown - offset));
  const hlStyle: React.CSSProperties =
    highlightMode === 'stabilo'
      ? {
          backgroundImage: `linear-gradient(${BRAND.stabilo}, ${BRAND.stabilo})`,
          backgroundSize: `${hlP * 100}% 42%`,
          backgroundPosition: '0 88%',
          backgroundRepeat: 'no-repeat',
        }
      : {
          backgroundImage: `linear-gradient(${BRAND.blue}, ${BRAND.blue})`,
          backgroundSize: `${hlP * 100}% 7px`,
          backgroundPosition: '0 100%',
          backgroundRepeat: 'no-repeat',
          color: BRAND.blue,
        };
  return (
    <div style={{...txt, fontSize: size, fontWeight: weight, color, lineHeight: 1.3, textAlign: align, minHeight: size * 1.3}}>
      <span>{slice(pre, 0)}</span>
      {hl && <span style={hlStyle}>{slice(hl, pre.length)}</span>}
      <span>{slice(post, pre.length + hl.length)}</span>
      {caret && local >= start && (!typingDone || local < doneAt + 24) && (
        <span style={{display: 'inline-block', width: 5, height: size * 1.05, background: BRAND.green, marginLeft: 4, verticalAlign: 'text-bottom', opacity: !typingDone || blink ? 1 : 0}} />
      )}
    </div>
  );
};

const IconTile: React.FC<{local: number; color?: string; bg?: string; children: React.ReactNode; size?: number}> = ({local, color = BRAND.green, bg = BRAND.greenSoft, children, size = 150}) => {
  const p = pop(local, 0, {damping: 9, stiffness: 160});
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: bg,
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${p}) rotate(${(1 - p) * -30 + Math.sin(local / 12) * 4}deg)`,
        marginBottom: 34,
      }}
    >
      {children}
    </div>
  );
};

/* 1. Temuan */
export const CellTemuan: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.temuan;
  return (
    <div>
      <IconTile local={local - 4}>
        <FileText size={84} strokeWidth={2.2} />
      </IconTile>
      <div style={{borderLeft: `8px solid ${BRAND.green}`, paddingLeft: 24}}>
        <Typewriter text={`“${c.value}”`} local={local} start={14} size={50} highlight={c.highlight} />
      </div>
    </div>
  );
};

/* 2. Klasifikasi */
export const CellKlasifikasi: React.FC<CellProps> = ({local, dur}) => {
  const c = COLUMNS.klasifikasi;
  const chipAt = [0.22, 0.38, 0.54].map((x) => Math.round(dur * x));
  const selAt = Math.round(dur * 0.62);
  const sel = pop(local, selAt, {damping: 9, stiffness: 180});
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
      {c.options.map((o, i) => {
        const p = pop(local, chipAt[i], {damping: 11, stiffness: 170});
        const isSel = o === c.selected;
        const on = isSel && local >= selAt;
        const dim = !isSel && local >= selAt ? 0.4 : 1;
        return (
          <div
            key={o}
            style={{
              ...txt,
              height: 112,
              borderRadius: 60,
              border: `5px solid ${on ? BRAND.green : '#D5DBE8'}`,
              background: on ? BRAND.green : BRAND.white,
              color: on ? '#fff' : BRAND.dark,
              fontWeight: 700,
              fontSize: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 18,
              opacity: Math.min(1, p) * dim,
              transform: `translateX(${(1 - p) * 120}px) scale(${on ? 1 + sel * 0.06 : 1})`,
              boxShadow: on ? '0 12px 28px rgba(59,169,75,0.35)' : 'none',
            }}
          >
            {on && <CheckCircle2 size={50} strokeWidth={2.6} style={{transform: `scale(${sel})`}} />}
            {o}
          </div>
        );
      })}
      <div
        style={{
          ...txt,
          marginTop: 16,
          fontSize: 34,
          color: BRAND.blue,
          display: 'flex',
          gap: 12,
          alignItems: 'center',
          opacity: ease(local, [selAt + 6, selAt + 16], [0, 1]),
          background: BRAND.blueSoft,
          borderRadius: 18,
          padding: '16px 20px',
        }}
      >
        <Info size={40} strokeWidth={2.4} style={{flexShrink: 0}} />
        {c.note}
      </div>
    </div>
  );
};

/* 3. Analisis: Seharusnya vs Faktanya */
export const CellAnalisis: React.FC<CellProps> = ({local, dur}) => {
  const c = COLUMNS.analisis;
  const aAt = Math.round(dur * 0.25);
  const bAt = Math.round(dur * 0.55);
  const card = (label: string, value: string, at: number, good: boolean) => {
    const p = pop(local, at, {damping: 12, stiffness: 150});
    const Icon = good ? CheckCircle2 : XCircle;
    const col = good ? BRAND.green : BRAND.red;
    return (
      <div
        style={{
          background: good ? BRAND.greenSoft : BRAND.redSoft,
          borderRadius: 28,
          padding: '24px 26px',
          border: `4px solid ${col}`,
          opacity: Math.min(1, p),
          transform: `translateY(${(1 - p) * 60}px) scale(${0.85 + p * 0.15})`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12, color: col, ...txt, fontWeight: 800, fontSize: 32, letterSpacing: 2}}>
          <Icon size={40} strokeWidth={2.6} color={col} />
          {label}
        </div>
        <Typewriter text={value} local={local} start={at + 8} size={40} caret={false} />
      </div>
    );
  };
  const vs = pop(local, bAt - 4, {damping: 8, stiffness: 200});
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 0}}>
      {card('SEHARUSNYA', c.should, aAt, true)}
      <div style={{display: 'flex', justifyContent: 'center', margin: '-14px 0', zIndex: 2}}>
        <div
          style={{
            ...txt,
            width: 92,
            height: 92,
            borderRadius: 50,
            background: BRAND.dark,
            color: '#fff',
            fontWeight: 800,
            fontSize: 36,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${vs}) rotate(${(1 - vs) * 180}deg)`,
            border: '6px solid #fff',
          }}
        >
          VS
        </div>
      </div>
      {card('FAKTANYA', c.fact, bAt, false)}
    </div>
  );
};

/* 4. Penyebab */
export const CellPenyebab: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.penyebab;
  const q = pop(local, 0, {damping: 6, stiffness: 140});
  return (
    <div>
      <IconTile local={local - 2} color="#C98A00" bg="#FFF4D6">
        <AlertTriangle size={84} strokeWidth={2.2} style={{transform: `rotate(${Math.sin(local / 3) * 8 * Math.max(0, 1 - local / 40)}deg)`}} />
      </IconTile>
      <div style={{...txt, fontWeight: 800, fontSize: 40, color: BRAND.blue, marginBottom: 14, transform: `scale(${q})`, transformOrigin: 'left center'}}>Kenapa?</div>
      <Typewriter text={c.value} local={local} start={12} speed={1.8} size={46} highlight={c.highlight} highlightMode="underline" />
    </div>
  );
};

/* Lemari pendingin animasi (untuk kolom Perbaikan) */
const Fridge: React.FC<{local: number}> = ({local}) => {
  const box = smooth(local, 6, 26); // kotak obat bergerak
  const door = ease(local, [0, 8], [0, 1]) * (1 - ease(local, [32, 42], [0, 1])); // pintu buka lalu tutup
  const cold = pop(local, 42, {damping: 8, stiffness: 160});
  const bx = 40 + box * 230;
  const by = 170 - Math.sin(box * Math.PI) * 120 + box * -40;
  return (
    <svg width={528} height={300} viewBox="0 0 528 300">
      {/* rak biasa */}
      <rect x={10} y={200} width={160} height={14} rx={7} fill="#C9D3EA" />
      <rect x={20} y={214} width={10} height={70} fill="#C9D3EA" />
      <rect x={150} y={214} width={10} height={70} fill="#C9D3EA" />
      {/* kulkas */}
      <rect x={250} y={20} width={210} height={270} rx={24} fill="#fff" stroke={BRAND.blue} strokeWidth={7} />
      <line x1={250} y1={110} x2={460} y2={110} stroke={BRAND.blue} strokeWidth={6} />
      <rect x={272} y={130} width={166} height={140} rx={10} fill={BRAND.blueSoft} />
      {/* pintu bawah (berayun) */}
      <g transform={`translate(250 110) scale(${1 - door * 0.85} 1)`}>
        <rect x={0} y={0} width={210} height={180} rx={20} fill="#F1F5FE" stroke={BRAND.blue} strokeWidth={7} />
        <rect x={170} y={30} width={12} height={60} rx={6} fill={BRAND.blue} />
      </g>
      <rect x={430} y={44} width={12} height={44} rx={6} fill={BRAND.blue} />
      {/* kotak obat */}
      {box < 0.98 && (
        <g transform={`translate(${bx} ${by})`}>
          <rect x={0} y={0} width={110} height={66} rx={10} fill={BRAND.green} />
          <rect x={44} y={14} width={22} height={38} rx={4} fill="#fff" />
          <rect x={36} y={22} width={38} height={22} rx={4} fill="#fff" />
        </g>
      )}
      {/* tanda dingin */}
      <g transform={`translate(490 56) scale(${cold}) rotate(${local * 2})`}>
        <circle r={38} fill={BRAND.blue} />
        {[0, 60, 120].map((a) => (
          <g key={a} transform={`rotate(${a})`} stroke="#fff" strokeWidth={5} strokeLinecap="round">
            <line x1={0} y1={-24} x2={0} y2={24} />
            <line x1={-8} y1={-18} x2={0} y2={-10} />
            <line x1={8} y1={-18} x2={0} y2={-10} />
            <line x1={-8} y1={18} x2={0} y2={10} />
            <line x1={8} y1={18} x2={0} y2={10} />
          </g>
        ))}
      </g>
    </svg>
  );
};

/* 5. Perbaikan */
export const CellPerbaikan: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.perbaikan;
  const done = pop(local, 50, {damping: 9, stiffness: 180});
  return (
    <div>
      <div style={{margin: '0 0 30px'}}>
        <Fridge local={local} />
      </div>
      <Typewriter text={c.value} local={local} start={22} speed={1.6} size={48} />
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 20, ...txt, color: BRAND.green, fontWeight: 700, fontSize: 36, transform: `scale(${done})`, transformOrigin: 'left center'}}>
        <CheckCircle2 size={44} strokeWidth={2.6} /> Sudah dilakukan
      </div>
    </div>
  );
};

/* 6. Pencegahan */
export const CellPencegahan: React.FC<CellProps> = ({local, dur}) => {
  const c = COLUMNS.pencegahan;
  const ticks = [0.5, 0.64, 0.78].map((x) => Math.round(dur * x));
  return (
    <div>
      <div style={{display: 'flex', gap: 22, marginBottom: 26}}>
        {[FileText, Users].map((I, i) => {
          const p = pop(local, 4 + i * 6, {damping: 9, stiffness: 160});
          return (
            <div
              key={i}
              style={{
                width: 120,
                height: 120,
                borderRadius: 32,
                background: i ? BRAND.blueSoft : BRAND.greenSoft,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${p}) translateY(${Math.sin(local / 10 + i) * 5}px)`,
              }}
            >
              <I size={66} color={i ? BRAND.blue : BRAND.green} strokeWidth={2.2} />
            </div>
          );
        })}
      </div>
      <Typewriter text={c.value} local={local} start={10} speed={1.8} size={44} />
      <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14}}>
        {c.checklist.map((item, i) => {
          const a = ticks[i] - 8;
          const p = pop(local, a, {damping: 13, stiffness: 160});
          const tick = pop(local, ticks[i], {damping: 8, stiffness: 200});
          return (
            <div key={item} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: Math.min(1, p), transform: `translateX(${(1 - p) * 60}px)`}}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  border: `4px solid ${BRAND.green}`,
                  background: local >= ticks[i] ? BRAND.green : '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <svg width={34} height={34} viewBox="0 0 34 34">
                  <path d="M6 18 L14 26 L28 9" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={40} strokeDashoffset={40 * (1 - Math.min(1, tick))} />
                </svg>
              </div>
              <span style={{...txt, fontSize: 36, fontWeight: 600}}>{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 7. Timeline */
export const CellTimeline: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.timeline;
  const p = pop(local, 0, {damping: 10, stiffness: 140});
  const flip = smooth(local, 10, 14);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div
        style={{
          width: 330,
          borderRadius: 40,
          overflow: 'hidden',
          background: '#fff',
          boxShadow: '0 18px 40px rgba(43,89,217,0.18)',
          border: `6px solid ${BRAND.blue}`,
          transform: `scale(${p}) rotate(${(1 - p) * 12}deg)`,
          marginBottom: 40,
          marginTop: 20,
        }}
      >
        <div style={{background: BRAND.blue, color: '#fff', ...txt, fontWeight: 800, fontSize: 52, textAlign: 'center', padding: '14px 0', letterSpacing: 6, position: 'relative'}}>
          {c.month}
        </div>
        <div style={{perspective: 600}}>
          <div
            style={{
              ...txt,
              fontWeight: 800,
              fontSize: 190,
              textAlign: 'center',
              color: BRAND.dark,
              lineHeight: 1.05,
              padding: '10px 0 20px',
              transform: `rotateX(${(1 - flip) * 90}deg)`,
              transformOrigin: 'top center',
            }}
          >
            {c.day}
          </div>
        </div>
      </div>
      <div style={{...txt, fontSize: 32, color: BRAND.muted}}>Target selesai</div>
      <Typewriter text={c.value} local={local} start={18} speed={1.2} size={56} weight={800} color={BRAND.blue} align="center" caret={false} />
    </div>
  );
};

/* 8. PIC */
export const CellPIC: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.pic;
  const p = pop(local, 0, {damping: 9, stiffness: 140});
  const ring = ease(local, [4, 30], [0, 1]);
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{position: 'relative', width: 300, height: 300, marginBottom: 40, marginTop: 20}}>
        <svg width={300} height={300} style={{position: 'absolute'}}>
          <circle cx={150} cy={150} r={140} fill="none" stroke={BRAND.green} strokeWidth={10} strokeDasharray={880} strokeDashoffset={880 * (1 - ring)} strokeLinecap="round" transform="rotate(-90 150 150)" />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 24,
            borderRadius: 200,
            background: BRAND.greenSoft,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${p})`,
          }}
        >
          <UserRound size={150} color={BRAND.green} strokeWidth={2} />
        </div>
      </div>
      <Typewriter text={c.value} local={local} start={14} speed={1.5} size={50} weight={700} align="center" />
    </div>
  );
};

/* Thumbnail bukti */
const Thumb: React.FC<{kind: number; label: string}> = ({kind, label}) => (
  <div style={{width: 160, background: '#fff', borderRadius: 16, padding: 10, boxShadow: '0 10px 24px rgba(30,30,47,0.18)'}}>
    <svg width={140} height={120} viewBox="0 0 140 120" style={{display: 'block', borderRadius: 10}}>
      {kind === 0 && (
        <>
          <rect width={140} height={120} fill="#CFE0FF" />
          <rect x={44} y={14} width={52} height={96} rx={8} fill="#fff" stroke={BRAND.blue} strokeWidth={4} />
          <line x1={44} y1={46} x2={96} y2={46} stroke={BRAND.blue} strokeWidth={4} />
          <rect x={52} y={56} width={36} height={14} rx={3} fill={BRAND.green} />
          <rect x={52} y={78} width={36} height={14} rx={3} fill={BRAND.green} />
        </>
      )}
      {kind === 1 && (
        <>
          <rect width={140} height={120} fill="#F7F9FC" />
          <rect x={22} y={10} width={96} height={104} rx={6} fill="#fff" stroke="#C9D3EA" strokeWidth={3} />
          <text x={70} y={38} textAnchor="middle" fontFamily={FONT.family} fontWeight={800} fontSize={20} fill={BRAND.green}>
            SOP
          </text>
          {[52, 66, 80, 94].map((y) => (
            <rect key={y} x={34} y={y} width={72} height={6} rx={3} fill="#D5DBE8" />
          ))}
        </>
      )}
      {kind === 2 && (
        <>
          <rect width={140} height={120} fill="#fff" />
          {[0, 1, 2, 3, 4].map((i) => (
            <line key={i} x1={12} x2={128} y1={18 + i * 22} y2={18 + i * 22} stroke="#E4E9F4" strokeWidth={2} />
          ))}
          <polyline points="14,70 36,58 58,64 80,50 102,56 126,46" fill="none" stroke={BRAND.blue} strokeWidth={5} strokeLinejoin="round" />
          <rect x={10} y={30} width={120} height={44} fill={BRAND.green} opacity={0.12} />
        </>
      )}
    </svg>
    <div style={{...txt, fontSize: 24, fontWeight: 700, textAlign: 'center', marginTop: 6}}>{label}</div>
  </div>
);

export const BUKTI_SHUTTER = 12; // frame "jepret" relatif kolom bukti

/* 9. Bukti */
export const CellBukti: React.FC<CellProps> = ({local}) => {
  const c = COLUMNS.bukti;
  const cam = pop(local, 0, {damping: 10, stiffness: 160});
  const squash = local >= BUKTI_SHUTTER && local < BUKTI_SHUTTER + 6 ? 0.86 : 1;
  const camShrink = smooth(local, BUKTI_SHUTTER + 14, 16);
  return (
    <div style={{position: 'relative'}}>
      <div
        style={{
          height: 230,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${cam * squash * (1 - camShrink * 0.45)}) translateY(${-camShrink * 60}px)`,
        }}
      >
        <svg width={230} height={190} viewBox="0 0 230 190">
          <rect x={10} y={40} width={210} height={140} rx={28} fill={BRAND.blue} />
          <rect x={70} y={16} width={80} height={40} rx={12} fill={BRAND.blue} />
          <circle cx={115} cy={110} r={50} fill="#fff" />
          <circle cx={115} cy={110} r={34} fill={BRAND.dark} />
          <circle cx={103} cy={98} r={10} fill="#fff" opacity={0.6} />
          <circle cx={186} cy={70} r={10} fill={local >= BUKTI_SHUTTER && local < BUKTI_SHUTTER + 10 ? BRAND.stabilo : '#9DB4F0'} />
        </svg>
      </div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: -40, height: 230}}>
        {c.thumbs.map((t, i) => {
          const a = BUKTI_SHUTTER + 12 + i * 7;
          const p = pop(local, a, {damping: 12, stiffness: 140});
          return (
            <div
              key={t}
              style={{
                transform: `translateY(${(1 - p) * -380}px) rotate(${(i - 1) * 6 + (1 - p) * 30}deg) scale(${0.5 + p * 0.5})`,
                opacity: Math.min(1, p * 2),
              }}
            >
              <Thumb kind={i} label={t} />
            </div>
          );
        })}
      </div>
      <div style={{marginTop: 30}}>
        <Typewriter text={c.value} local={local} start={BUKTI_SHUTTER + 34} speed={1.6} size={48} weight={700} align="center" />
      </div>
    </div>
  );
};

export const useLocal = (activation: number) => useCurrentFrame() - activation;
