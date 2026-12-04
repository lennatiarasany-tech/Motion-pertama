import React from 'react';
import {Img, staticFile} from 'remotion';

// Logo asli (PNG transparan) — tinggi diatur, lebar mengikuti proporsi asli.
export const LOGO_RATIO = 373 / 113;
export const Logo: React.FC<{height: number; style?: React.CSSProperties}> = ({height, style}) => (
  <Img src={staticFile('logo-digikes-supplier.png')} style={{height, width: height * LOGO_RATIO, display: 'block', ...style}} />
);
