import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {SceneFade} from '../components/SceneFade';
import {SkyGrid} from '../components/SkyGrid';
import {Haze} from '../components/Haze';
import {AssetOrPlaceholder} from '../components/AssetOrPlaceholder';
import {LAPTOP_SCREEN_RATIO, LaptopMockup} from '../components/LaptopMockup';
import {KineticText} from '../components/KineticText';
import {clamp, ease, pop, smooth} from '../components/anim';
import {SCENE3} from '../data';
import {S3} from '../timing';
import {COLORS, FONT, SKY_BG} from '../theme';

const SCREEN_W = 480; // lebar layar laptop saat kecil
const BEZEL = SCREEN_W * 0.03;
const CENTER_Y = 960;
const FULL_SCALE = 1080 / SCREEN_W; // layar memenuhi lebar frame

// 3 balon di atas layar, 3 di bawah (selang-seling)
const SLOT = [
  {x: 50, y: 500},
  {x: 60, y: 1340},
  {x: 520, y: 470},
  {x: 520, y: 1330},
  {x: 290, y: 560},
  {x: 290, y: 1420},
];

export const Scene3Fitur: React.FC = () => {
  const frame = useCurrentFrame();

  const appear = smooth(frame, S3.laptopIn, 20);
  const zoom = ease(frame, [S3.zoomStart, S3.zoomStart + S3.zoomDur], [0, 1], Easing.inOut(Easing.cubic));
  const hazeP = smooth(frame, S3.titleIn, 22);
  const scale = interpolate(zoom, [0, 1], [0.9 * appear + 0.1, FULL_SCALE]);
  const laptopW = SCREEN_W + BEZEL * 2;
  const screenH = SCREEN_W * LAPTOP_SCREEN_RATIO;

  return (
    <SceneFade bg={SKY_BG}>
      <SkyGrid drift={frame} />

      {/* (siluet di belakang laptop & balon) */}
      <Haze progress={hazeP} height={900} />

      {/* Laptop: zoom sampai layar memenuhi lebar frame */}
      <div
        style={{
          position: 'absolute',
          left: 540 - laptopW / 2,
          top: CENTER_Y - screenH / 2 - BEZEL,
          transformOrigin: `${laptopW / 2}px ${screenH / 2 + BEZEL}px`,
          transform: `scale(${scale})`,
          opacity: interpolate(frame, [S3.laptopIn, S3.laptopIn + 10], [0, 1], clamp),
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
              opacity: o,
              transformOrigin: top ? '50% 100%' : '50% 0%',
              transform: `translateY(${float}px) scale(${p})`,
              fontFamily: FONT,
            }}
          >
            <div style={{background: color, color: '#fff', padding: '12px 26px', borderRadius: 26, boxShadow: '0 14px 30px rgba(27,43,59,0.25)', minWidth: 260}}>
              <div style={{fontSize: 19, fontWeight: 500, opacity: 0.9, textTransform: 'uppercase', letterSpacing: 1.5}}>{SCENE3.kategoriLabel[f.kategori]}</div>
              <div style={{fontSize: 38, fontWeight: 700}}>{f.label}</div>
            </div>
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

      {/* Judul di atas (muncul di awal) */}
      <div style={{position: 'absolute', top: 210, left: 40, width: 870}}>
        <KineticText text={SCENE3.title} start={S3.titleIn + 6} fontSize={84} color={COLORS.navy} highlight={['Puluhan', 'fitur']} />
      </div>
    </SceneFade>
  );
};
