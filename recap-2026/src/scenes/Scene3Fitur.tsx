import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {LAPTOP_SCREEN_RATIO, LaptopMockup} from '../components/LaptopMockup';
import {KineticText} from '../components/KineticText';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE3} from '../data';
import {S3} from '../timing';
import {COLORS, FONT} from '../theme';

const SCREEN_W = 480; // lebar layar laptop saat kecil
const BEZEL = SCREEN_W * 0.03;
const CENTER_Y = 900; // tengah layar laptop di frame
const FULL_SCALE = 1080 / SCREEN_W; // layar memenuhi lebar frame

// posisi balon: 3 di atas layar, 3 di bawah (selang-seling)
const SLOT = [
  {x: 60, y: 300},
  {x: 60, y: 1300},
  {x: 500, y: 330},
  {x: 500, y: 1330},
  {x: 270, y: 440},
  {x: 270, y: 1420},
];

export const Scene3Fitur: React.FC = () => {
  const frame = useCurrentFrame();

  const appear = smooth(frame, S3.laptopIn, 20);
  const zoom = ease(frame, [S3.zoomStart, S3.zoomStart + S3.zoomDur], [0, 1], Easing.inOut(Easing.cubic));
  const outro = ease(frame, [S3.outroStart, S3.outroStart + 25], [0, 1]);
  const scale = interpolate(zoom, [0, 1], [0.9 * appear + 0.1, FULL_SCALE]) * interpolate(outro, [0, 1], [1, 0.82]);
  const laptopW = SCREEN_W + BEZEL * 2;
  const screenH = SCREEN_W * LAPTOP_SCREEN_RATIO;

  return (
    <SceneFade>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 47%, ${COLORS.darkBlue}55 0%, ${COLORS.navy} 65%)`}} />

      {/* Laptop: zoom dari tengah layar */}
      <div
        style={{
          position: 'absolute',
          left: 540 - laptopW / 2,
          top: CENTER_Y - screenH / 2 - BEZEL,
          transformOrigin: `${laptopW / 2}px ${screenH / 2 + BEZEL}px`,
          transform: `scale(${scale})`,
          opacity: interpolate(frame, [0, 10], [0, 1], clamp) * interpolate(outro, [0, 1], [1, 0.35]),
        }}
      >
        <LaptopMockup screenWidth={SCREEN_W}>
          <AssetOrPlaceholder src={SCENE3.screenRecord} radius={0} labelSize={14} />
        </LaptopMockup>
      </div>

      {/* Balon fitur */}
      {SCENE3.features.map((f, i) => {
        const start = S3.firstBubble + i * S3.bubbleStep;
        const p = pop(frame, start, {damping: 10, stiffness: 170});
        const o = interpolate(frame, [start, start + 6], [0, 1], clamp);
        const float = Math.sin((frame - start) / 18 + i) * 8;
        const color = f.kategori === 'mitra' ? COLORS.purple : COLORS.teal;
        const top = SLOT[i].y < CENTER_Y;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: SLOT[i].x,
              top: SLOT[i].y,
              opacity: o * (1 - outro),
              transformOrigin: top ? '50% 100%' : '50% 0%',
              transform: `translateY(${float}px) scale(${p * (1 - outro * 0.3)})`,
              fontFamily: FONT,
            }}
          >
            <div
              style={{
                background: color,
                color: '#fff',
                padding: '12px 26px',
                borderRadius: 28,
                boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
                minWidth: 260,
              }}
            >
              <div style={{fontSize: 19, fontWeight: 600, opacity: 0.85, textTransform: 'uppercase', letterSpacing: 1.5}}>
                {SCENE3.kategoriLabel[f.kategori]}
              </div>
              <div style={{fontSize: 38, fontWeight: 800}}>{f.label}</div>
            </div>
            {/* ekor balon */}
            <div
              style={{
                position: 'absolute',
                left: 60,
                [top ? 'bottom' : 'top']: -16,
                width: 0,
                height: 0,
                borderLeft: '16px solid transparent',
                borderRight: '16px solid transparent',
                [top ? 'borderTop' : 'borderBottom']: `18px solid ${color}`,
              }}
            />
          </div>
        );
      })}

      {/* Teks penutup */}
      {frame >= S3.outroStart && (
        <div style={{position: 'absolute', top: 1260, left: 70, width: 810}}>
          <KineticText text={SCENE3.closing} start={S3.outroStart + 10} fontSize={78} />
        </div>
      )}
    </SceneFade>
  );
};
