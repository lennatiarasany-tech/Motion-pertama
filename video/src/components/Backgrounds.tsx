import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {rng, wobble} from '../lib/anim';

/* ---------- Gudang PBF: rak obat (digambar dengan SVG) ---------- */
const warehouseSvg = (seed = 11) => {
  const r = rng(seed);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1160 2000" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs>
   <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe5ea"/><stop offset="1" stop-color="#c4ccd4"/></linearGradient></defs>
   <rect width="1160" height="2000" fill="url(#wall)"/>`;
  for (const x of [120, 520, 920])
    s += `<rect x="${x}" y="40" width="200" height="26" rx="10" fill="#fffbe8"/><ellipse cx="${x + 100}" cy="70" rx="220" ry="60" fill="#fff" opacity=".35"/>`;
  const levels = [380, 700, 1020, 1340, 1660];
  const bays = [[30, 390], [400, 760], [770, 1130]];
  for (const [x0, x1] of bays) {
    for (const y of levels) {
      let x = x0 + 20;
      while (x < x1 - 50) {
        const t = r();
        if (t < 0.22) {
          const n = 3 + Math.floor(r() * 3);
          const cap = pick(['#0aa599', '#1166d8', '#F08A5D', '#33ae6d', '#E5484D']);
          for (let k = 0; k < n && x < x1 - 40; k++) {
            const bh = 90 + r() * 40;
            s += `<rect x="${x}" y="${y - bh}" width="34" height="${bh}" rx="10" fill="#f7f9fb" stroke="#c9d2da" stroke-width="2"/><rect x="${x + 5}" y="${y - bh - 18}" width="24" height="22" rx="4" fill="${cap}"/><rect x="${x + 4}" y="${y - bh * 0.6}" width="26" height="${bh * 0.3}" fill="${cap}" opacity=".35"/>`;
            x += 40;
          }
          x += 10;
        } else {
          const bw = 70 + r() * 110, bh = 80 + r() * 150, carton = r() < 0.35;
          const col = pick(['#0aa599', '#1166d8', '#33ae6d', '#F08A5D', '#185ab1', '#FFC845']);
          if (carton)
            s += `<rect x="${x}" y="${y - bh}" width="${bw}" height="${bh}" rx="4" fill="#c8a777"/><rect x="${x + bw * 0.42}" y="${y - bh}" width="${bw * 0.16}" height="${bh}" fill="#b8955f"/><rect x="${x + 10}" y="${y - bh + 20}" width="${bw * 0.35}" height="26" fill="#efe6d4"/>`;
          else
            s += `<rect x="${x}" y="${y - bh}" width="${bw}" height="${bh}" rx="5" fill="#fbfcfd" stroke="#cfd7df" stroke-width="2"/><rect x="${x}" y="${y - bh + bh * 0.18}" width="${bw}" height="${bh * 0.22}" fill="${col}"/><rect x="${x + 10}" y="${y - bh * 0.45}" width="${bw * 0.6}" height="10" rx="5" fill="#9fb0bf"/><rect x="${x + 10}" y="${y - bh * 0.45 + 18}" width="${bw * 0.4}" height="8" rx="4" fill="#c3ced8"/>`;
          x += bw + 8;
        }
      }
      s += `<rect x="${x0 - 6}" y="${y}" width="${x1 - x0 + 12}" height="26" fill="#F08A5D"/><rect x="${x0 - 6}" y="${y + 20}" width="${x1 - x0 + 12}" height="6" fill="#c86a40"/>`;
    }
    s += `<rect x="${x0 - 24}" y="200" width="24" height="1800" fill="#185ab1"/><rect x="${x1}" y="200" width="24" height="1800" fill="#185ab1"/>`;
    for (let y = 230; y < 2000; y += 60)
      s += `<rect x="${x0 - 18}" y="${y}" width="12" height="20" rx="3" fill="#0f4690"/><rect x="${x1 + 6}" y="${y}" width="12" height="20" rx="3" fill="#0f4690"/>`;
  }
  s += `<rect x="420" y="120" width="320" height="64" rx="10" fill="#33ae6d"/><text x="580" y="164" font-size="34" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">RAK OBAT · B2</text>`;
  return s + '</svg>';
};

export const Warehouse: React.FC<{mode: 'dim' | 'bright'; drift?: number}> = ({mode, drift = 1}) => {
  const f = useCurrentFrame();
  const svg = useMemo(() => 'data:image/svg+xml;utf8,' + encodeURIComponent(warehouseSvg()), []);
  const filter = mode === 'dim' ? 'blur(7px) saturate(.4) brightness(.55)' : 'blur(9px) saturate(.9) brightness(1.04)';
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <img
        src={svg}
        style={{
          position: 'absolute', left: -60, top: -60, width: 1200, height: 2040, objectFit: 'cover', filter,
          transform: `translate(${wobble(f, 10 * drift, 0.4)}px, ${-f * 0.15 * drift}px) scale(1.03)`,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Latar terang bersih + blob gradien + grid kotak soft + sparkle ---------- */
export const LightBg: React.FC<{seed?: number}> = ({seed = 3}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#ffffff, #eef4fb)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -260 + wobble(f, 40, 0.3), top: 1350 + wobble(f, 30, 0.25, 1), width: 700, height: 700, borderRadius: '50%', background: '#1166d8', opacity: 0.1, filter: 'blur(90px)'}} />
      <div style={{position: 'absolute', left: 620 + wobble(f, 40, 0.3, 2), top: 60 + wobble(f, 30, 0.2, 3), width: 700, height: 700, borderRadius: '50%', background: '#0aa599', opacity: 0.12, filter: 'blur(90px)'}} />
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(17,102,216,.07) 2px, transparent 2px), linear-gradient(90deg, rgba(17,102,216,.07) 2px, transparent 2px)',
          backgroundSize: '72px 72px',
          backgroundPosition: `${f * 0.3}px ${f * 0.2}px`,
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 20%, #000 80%, transparent 100%)',
        }}
      />
      <Sparkles seed={seed} color="#FFC845" />
    </AbsoluteFill>
  );
};

export const Star: React.FC<{x: number; y: number; size: number; color: string; style?: React.CSSProperties}> = ({x, y, size, color, style}) => (
  <svg style={{position: 'absolute', left: x - size / 2, top: y - size / 2, ...style}} width={size} height={size} viewBox="0 0 40 40">
    <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16Z" fill={color} />
  </svg>
);

export const Sparkles: React.FC<{seed?: number; color?: string; count?: number; area?: [number, number, number, number]}> = ({
  seed = 1, color = '#FFC845', count = 7, area = [60, 240, 960, 1500],
}) => {
  const f = useCurrentFrame();
  const pts = useMemo(() => {
    const r = rng(seed * 97 + 13);
    return Array.from({length: count}, () => ({x: area[0] + r() * (area[2] - area[0]), y: area[1] + r() * (area[3] - area[1]), s: 18 + r() * 26, ph: r() * 6.28, sp: 0.6 + r() * 0.8}));
  }, [seed, count]);
  return (
    <>
      {pts.map((p, i) => {
        const k = Math.max(0, Math.sin(f * 0.09 * p.sp + p.ph));
        return <Star key={i} x={p.x} y={p.y} size={p.s} color={i % 3 === 0 ? '#0aa599' : color} style={{opacity: k * 0.9, transform: `scale(${0.4 + k * 0.6}) rotate(${f * 2}deg)`}} />;
      })}
    </>
  );
};
