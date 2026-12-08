import React from 'react';
import {COLORS} from '../theme';

type Props = {
  width: number;
  height: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
};

/** Mockup HP sederhana (div): bodi, notch, layar. */
export const PhoneMockup: React.FC<Props> = ({width, height, children, style}) => {
  const bezel = Math.round(width * 0.035);
  return (
    <div
      style={{
        width,
        height,
        borderRadius: width * 0.12,
        background: '#0D151E',
        border: '3px solid #3A4A5C',
        padding: bezel,
        boxSizing: 'border-box',
        boxShadow: '0 40px 80px rgba(0,0,0,0.5)',
        position: 'relative',
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: width * 0.09,
          overflow: 'hidden',
          background: '#F1F3F5',
          position: 'relative',
        }}
      >
        {children}
        <div
          style={{
            position: 'absolute',
            top: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            width: width * 0.28,
            height: 34,
            borderRadius: 20,
            background: '#0D151E',
          }}
        />
      </div>
      <div style={{position: 'absolute', inset: 0, borderRadius: width * 0.12, boxShadow: `inset 0 0 0 2px ${COLORS.navy}`}} />
    </div>
  );
};
