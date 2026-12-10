import React from 'react';
import {Img, OffthreadVideo, staticFile} from 'remotion';
import {getStaticFiles} from '@remotion/studio';
import {COLORS, FONT} from '../theme';

const VIDEO_EXT = /\.(mp4|mov|webm|m4v)$/i;

export const fileExists = (src: string): boolean => {
  try {
    const clean = src.replace(/^\/+/, '');
    return getStaticFiles().some((f) => f.name === clean);
  } catch {
    return false;
  }
};

type Props = {
  /** path relatif ke public/, mis. 'assets/foto-mitra-01.jpg' */
  src: string;
  style?: React.CSSProperties;
  fit?: 'cover' | 'contain';
  /** ukuran font label placeholder */
  labelSize?: number;
  /** teks tambahan di bawah nama file */
  hint?: string;
  radius?: number;
  /** kecepatan putar video (1 = normal, 2 = dua kali lebih cepat) */
  playbackRate?: number;
};

/**
 * Menampilkan aset asli (gambar / video) jika file ada di public/,
 * atau kotak abu-abu berlabel nama file jika belum ada.
 */
export const AssetOrPlaceholder: React.FC<Props> = ({
  src,
  style,
  fit = 'cover',
  labelSize = 22,
  hint,
  radius = 16,
  playbackRate = 1,
}) => {
  const base: React.CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: radius,
    overflow: 'hidden',
    position: 'relative',
    ...style,
  };

  if (fileExists(src)) {
    const media: React.CSSProperties = {width: '100%', height: '100%', objectFit: fit};
    return (
      <div style={base}>
        {VIDEO_EXT.test(src) ? (
          <OffthreadVideo src={staticFile(src)} muted playbackRate={playbackRate} style={media} />
        ) : (
          <Img src={staticFile(src)} style={media} />
        )}
      </div>
    );
  }

  const fileName = src.split('/').pop();
  return (
    <div
      style={{
        ...base,
        background: `repeating-linear-gradient(135deg, ${COLORS.placeholder} 0 18px, #4E5762 18px 36px)`,
        border: `3px dashed ${COLORS.placeholderStroke}`,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        fontFamily: FONT,
        color: 'rgba(255,255,255,0.85)',
        textAlign: 'center',
        padding: 8,
      }}
    >
      <div style={{fontSize: labelSize * 1.4, opacity: 0.6}}>{VIDEO_EXT.test(src) ? '▶' : '▢'}</div>
      <div style={{fontSize: labelSize, fontWeight: 700, wordBreak: 'break-all'}}>{fileName}</div>
      {hint ? <div style={{fontSize: labelSize * 0.75, opacity: 0.7}}>{hint}</div> : null}
    </div>
  );
};
