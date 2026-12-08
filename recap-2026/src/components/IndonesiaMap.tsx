import React from 'react';

// Peta Indonesia DUMMY: pulau-pulau utama disederhanakan (lon/lat kasar).
// Koordinat SVG: x = (lon - 94) * 100, y = (7 - lat) * 100
export const MAP_W = 4800;
export const MAP_H = 1800;
export const project = (lon: number, lat: number) => ({x: (lon - 94) * 100, y: (7 - lat) * 100});

type LL = [number, number];
const ISLANDS: Record<string, LL[]> = {
  sumatra: [[95.3,5.6],[97.5,5.2],[98.7,3.8],[100.4,2.2],[101.5,1.8],[103.7,1.0],[104.5,-1.0],[106.0,-3.0],[105.8,-5.8],[104.5,-5.9],[102.3,-4.0],[100.4,-1.0],[99.0,1.0],[97.5,2.5],[95.9,4.0]],
  jawa: [[105.2,-6.8],[106.0,-5.9],[108.3,-6.3],[110.4,-6.9],[112.6,-6.9],[114.4,-7.7],[114.6,-8.7],[112.0,-8.3],[110.0,-8.1],[108.0,-7.8],[106.4,-7.4]],
  bali: [[114.5,-8.1],[115.7,-8.4],[115.2,-8.85]],
  nusaTenggara: [[116.0,-8.3],[117.0,-8.4],[119.0,-8.5],[120.0,-8.4],[122.0,-8.4],[124.5,-8.2],[125.0,-8.6],[123.0,-9.0],[121.0,-8.9],[119.0,-8.8],[117.0,-9.0],[116.0,-8.9]],
  timor: [[123.5,-10.2],[125.0,-9.2],[127.0,-8.4],[126.5,-9.0],[124.5,-10.0]],
  kalimantan: [[109.0,1.8],[109.6,2.0],[111.0,1.8],[113.0,3.2],[115.5,4.4],[117.0,7.0],[118.8,5.0],[118.0,4.0],[117.8,1.0],[119.0,0.8],[117.5,-1.0],[116.5,-3.5],[114.5,-4.0],[111.5,-3.5],[110.2,-2.9],[109.0,-0.5]],
  sulawesi: [[119.4,-5.5],[120.4,-5.6],[120.5,-3.0],[121.0,-2.6],[122.5,-4.7],[123.2,-5.5],[122.0,-3.0],[121.3,-1.8],[123.2,-0.9],[121.5,-0.9],[121.0,0.4],[124.0,0.5],[125.2,1.5],[124.3,1.2],[120.3,1.0],[119.8,-0.5],[118.8,-2.6],[119.5,-3.5]],
  halmahera: [[127.5,1.8],[128.0,2.2],[128.7,1.0],[128.0,0.5],[128.7,-0.5],[127.8,-0.3]],
  seram: [[128.0,-3.1],[130.8,-3.4],[130.5,-3.9],[128.2,-3.6]],
  buru: [[126.0,-3.2],[127.2,-3.2],[127.0,-3.8],[126.1,-3.7]],
  papua: [[131.0,-1.0],[132.5,-0.4],[134.0,-0.9],[135.0,-3.3],[137.5,-1.5],[141.0,-2.6],[141.0,-9.1],[139.0,-8.1],[138.0,-8.4],[137.8,-7.0],[136.0,-4.6],[134.0,-3.9],[132.8,-4.0],[132.0,-2.8],[133.5,-2.4],[132.0,-2.0]],
};

const toPath = (pts: LL[]) =>
  pts.map(([lon, lat], i) => {
    const {x, y} = project(lon, lat);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(0)},${y.toFixed(0)}`;
  }).join(' ') + ' Z';

const PATHS = Object.values(ISLANDS).map(toPath);

export const IndonesiaMap: React.FC<{fill: string; glow: number; children?: React.ReactNode}> = ({fill, glow, children}) => (
  <svg width={MAP_W} height={MAP_H} viewBox={`0 0 ${MAP_W} ${MAP_H}`} style={{overflow: 'visible'}}>
    <defs>
      <filter id="mapGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="40" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <g filter={glow > 0.01 ? 'url(#mapGlow)' : undefined}>
      {PATHS.map((d, i) => (
        <path key={i} d={d} fill={fill} stroke="rgba(255,255,255,0.25)" strokeWidth={6} strokeLinejoin="round" />
      ))}
    </g>
    {children}
  </svg>
);
