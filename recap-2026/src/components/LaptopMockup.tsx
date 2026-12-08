import React from 'react';

type Props = {
  /** lebar layar (px). Tinggi layar = 10/16 lebar. */
  screenWidth: number;
  children: React.ReactNode;
};

export const LAPTOP_SCREEN_RATIO = 10 / 16;

/** Mockup laptop sederhana: layar + bezel + alas. Titik (0,0) = pojok kiri atas bezel. */
export const LaptopMockup: React.FC<Props> = ({screenWidth, children}) => {
  const bezel = screenWidth * 0.03;
  const screenH = screenWidth * LAPTOP_SCREEN_RATIO;
  const baseW = screenWidth * 1.22;
  return (
    <div style={{position: 'relative', width: screenWidth + bezel * 2}}>
      <div
        style={{
          background: '#0D151E',
          border: '2px solid #44566A',
          borderRadius: bezel * 1.2,
          padding: bezel,
          boxShadow: '0 30px 60px rgba(0,0,0,0.45)',
        }}
      >
        <div style={{width: screenWidth, height: screenH, overflow: 'hidden', background: '#000', position: 'relative'}}>
          {children}
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: (screenWidth + bezel * 2 - baseW) / 2,
          width: baseW,
          height: screenWidth * 0.045,
          background: 'linear-gradient(#9AA6B2, #6B7785)',
          borderRadius: `0 0 ${screenWidth * 0.04}px ${screenWidth * 0.04}px`,
        }}
      />
    </div>
  );
};
