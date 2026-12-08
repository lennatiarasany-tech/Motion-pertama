import React from 'react';
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {IndonesiaMap, MAP_H, MAP_W, project} from '../components/IndonesiaMap';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE1} from '../data';
import {S1, SCENES} from '../timing';
import {COLORS, FONT} from '../theme';

const FIT = 930 / MAP_W; // skala peta penuh (lebar 930 px, tetap di luar safe zone kanan)
const MAP_CENTER = {x: MAP_W / 2, y: MAP_H / 2};
const SCREEN_X = 500; // titik fokus kamera di layar (sedikit ke kiri karena safe zone kanan)
const SCREEN_Y = 800;

const PIN_XY = SCENE1.pins.map((p) => project(p.lon, p.lat));
const PIN_T = SCENE1.pins.map((_, i) => S1.firstPin + i * S1.pinStep);

export const Scene1Map: React.FC = () => {
  const frame = useCurrentFrame();
  const dur = SCENES.scene1Map;

  // ---- Kamera: pan kiri → kanan melewati tiap kota ----
  const panEase = Easing.inOut(Easing.quad);
  const camKeys = [0, ...PIN_T];
  const xs = [PIN_XY[0].x - 250, ...PIN_XY.map((p) => p.x)];
  const ys = [PIN_XY[0].y, ...PIN_XY.map((p) => p.y * 0.5 + MAP_CENTER.y * 0.5)];
  const panX = interpolate(frame, camKeys, xs, {...clamp, easing: panEase});
  const panY = interpolate(frame, camKeys, ys, {...clamp, easing: panEase});

  const zoomOut = ease(frame, [S1.zoomOutStart, S1.zoomOutStart + S1.zoomOutDur], [0, 1], Easing.inOut(Easing.cubic));
  const zoomIn = ease(frame, [0, PIN_T[0] + 10], [1.15, 1], Easing.out(Easing.cubic)); // sedikit push di awal
  const scale = FIT * interpolate(zoomOut, [0, 1], [S1.mapZoom * zoomIn, 1]);
  const camX = interpolate(zoomOut, [0, 1], [panX, MAP_CENTER.x]);
  const camY = interpolate(zoomOut, [0, 1], [panY, MAP_CENTER.y]);
  const screenX = interpolate(zoomOut, [0, 1], [SCREEN_X, 475]);
  // drift halus setelah zoom out agar tidak statis
  const drift = interpolate(frame, [S1.zoomOutStart + S1.zoomOutDur, dur], [1, 1.04], clamp);

  const glow = ease(frame, [S1.glowStart, S1.glowStart + S1.glowDur], [0, 1]);
  const fill = interpolateColors(glow, [0, 1], [COLORS.mapIdle, COLORS.teal]);

  const pinR = 26 / (scale * drift); // ukuran pin konstan di layar

  return (
    <SceneFade fadeIn={false}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, #243A50 0%, ${COLORS.navy} 70%)`}} />

      {/* Peta + pin */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transformOrigin: '0 0',
          transform: `translate(${screenX}px, ${SCREEN_Y}px) scale(${scale * drift}) translate(${-camX}px, ${-camY}px)`,
        }}
      >
        <IndonesiaMap fill={fill} glow={glow}>
          {PIN_XY.map((p, i) => {
            const s = pop(frame, PIN_T[i] - 4, {damping: 9, stiffness: 180});
            const ring = interpolate(frame - PIN_T[i], [0, 25], [0, 1], clamp);
            return (
              <g key={i} transform={`translate(${p.x}, ${p.y})`}>
                <circle r={pinR * (1 + ring * 2.2)} fill="none" stroke={COLORS.orange} strokeWidth={pinR * 0.25} opacity={(1 - ring) * (s > 0.05 ? 1 : 0)} />
                <g transform={`scale(${s})`}>
                  <path
                    d={`M0,0 C${-pinR},${-pinR * 1.2} ${-pinR},${-pinR * 2.4} 0,${-pinR * 2.4} C${pinR},${-pinR * 2.4} ${pinR},${-pinR * 1.2} 0,0 Z`}
                    fill={COLORS.orange}
                    stroke="#fff"
                    strokeWidth={pinR * 0.18}
                  />
                  <circle cy={-pinR * 1.65} r={pinR * 0.38} fill="#fff" />
                </g>
              </g>
            );
          })}
        </IndonesiaMap>
      </div>

      {/* "2026" di atas */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          width: 950,
          textAlign: 'center',
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: 150,
          letterSpacing: 4,
          color: '#fff',
          opacity: interpolate(frame, [0, 12], [0, 1], clamp),
          transform: `translateY(${(1 - smooth(frame, 0, 25)) * -30}px)`,
          textShadow: '0 10px 30px rgba(0,0,0,0.4)',
        }}
      >
        {SCENE1.yearLabel}
      </div>

      {/* Kartu nama apotek di sepertiga bawah */}
      {SCENE1.pins.map((p, i) => {
        const tin = PIN_T[i];
        const tout = i < PIN_T.length - 1 ? PIN_T[i + 1] : S1.zoomOutStart;
        if (frame < tin - 2 || frame > tout + 14) return null;
        const inP = smooth(frame, tin, 14);
        const outP = smooth(frame, tout, 12);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 70,
              top: 1200,
              width: 810,
              height: 150,
              borderRadius: 24,
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '0 36px',
              boxSizing: 'border-box',
              fontFamily: FONT,
              color: '#fff',
              opacity: inP * (1 - outP),
              transform: `translateY(${(1 - inP) * 90 - outP * 140}px)`,
            }}
          >
            <div style={{width: 64, height: 64, borderRadius: 32, background: COLORS.orange, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 30}}>
              {i + 1}
            </div>
            <div>
              <div style={{fontSize: 44, fontWeight: 800}}>{p.apotek}</div>
              <div style={{fontSize: 32, fontWeight: 600, color: COLORS.teal}}>{p.kota}</div>
            </div>
          </div>
        );
      })}

      {/* Counter akhir */}
      <div style={{position: 'absolute', top: 1110, left: 60, width: 830, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
        {SCENE1.stats.map((st, i) => {
          const start = S1.counterStart + i * 12;
          const p = pop(frame, start, {damping: 14});
          const o = interpolate(frame, [start, start + 8], [0, 1], clamp);
          const n = st.value === null ? 0 : Math.round(ease(frame, [start, start + S1.counterDur - i * 10], [0, st.value], Easing.out(Easing.cubic)));
          return (
            <div key={i} style={{fontFamily: FONT, color: '#fff', opacity: o, transform: `translateY(${(1 - p) * 40}px)`, display: 'flex', alignItems: 'baseline', gap: 18}}>
              <span style={{fontSize: 92, fontWeight: 800, color: i === 0 ? '#fff' : COLORS.teal, fontVariantNumeric: 'tabular-nums'}}>{st.format(n)}</span>
              <span style={{fontSize: 52, fontWeight: 700}}>{st.suffix}</span>
            </div>
          );
        })}
      </div>
    </SceneFade>
  );
};
