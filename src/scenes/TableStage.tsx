/**
 * Scene 3–11: SATU tabel CAPA yang sama, kamera virtual pan/zoom
 * mengikuti kolom aktif, lalu mengecil di CTA.
 */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Bookmark, CalendarDays, Camera, CheckCircle2, FileText, HelpCircle, Search, Share2, ShieldCheck, Tags, UserRound, Wrench} from 'lucide-react';
import {BRAND, COLUMNS, CTA, FONT, SCENES, SceneId} from '../config';
import {ease, pop, smooth} from '../anim';
import {KineticTitle, LogoPair} from '../components/Common';
import {Timeline, useTimeline} from '../timeline';
import {
  BUKTI_SHUTTER,
  CellAnalisis,
  CellBukti,
  CellKlasifikasi,
  CellPencegahan,
  CellPenyebab,
  CellPerbaikan,
  CellPIC,
  CellProps,
  CellTemuan,
  CellTimeline,
} from './cells';

/* ---------- geometri tabel ---------- */
const COL_W = 600;
const GAP = 24;
const HEAD_H = 150;
const BODY_H = 680;
const COL_H = HEAD_H + GAP + BODY_H;
const STRIP_CY = 990; // titik tengah tabel di layar saat zoom
const GRID_COLS = 3;
const GRID_W = GRID_COLS * COL_W + (GRID_COLS - 1) * GAP;
const GRID_H = 3 * COL_H + 2 * GAP;

type ColDef = {key: keyof typeof COLUMNS; Icon: React.FC<any>; Cell: React.FC<CellProps>};
const COLS: ColDef[] = [
  {key: 'temuan', Icon: FileText, Cell: CellTemuan},
  {key: 'klasifikasi', Icon: Tags, Cell: CellKlasifikasi},
  {key: 'analisis', Icon: Search, Cell: CellAnalisis},
  {key: 'penyebab', Icon: HelpCircle, Cell: CellPenyebab},
  {key: 'perbaikan', Icon: Wrench, Cell: CellPerbaikan},
  {key: 'pencegahan', Icon: ShieldCheck, Cell: CellPencegahan},
  {key: 'timeline', Icon: CalendarDays, Cell: CellTimeline},
  {key: 'pic', Icon: UserRound, Cell: CellPIC},
  {key: 'bukti', Icon: Camera, Cell: CellBukti},
];

/** frame kapan tiap kolom mulai aktif (dipakai juga untuk efek suara) */
export const columnTimes = (tl: Timeline) => {
  const acts = [
    tl.at('temuan', 0.32),
    tl.start('klasifikasi'),
    tl.start('analisis'),
    tl.start('penyebab'),
    tl.start('perbaikan'),
    tl.start('pencegahan'),
    tl.start('timeline-pic'),
    tl.at('timeline-pic', 0.5),
    tl.start('bukti'),
  ];
  const ends = acts.map((a, i) => (i < acts.length - 1 ? acts[i + 1] : tl.start('cta')));
  return acts.map((act, i) => ({act, end: ends[i], dur: ends[i] - act}));
};

const stripPos = (i: number) => ({x: i * (COL_W + GAP), y: 0});
const gridPos = (i: number) => ({x: (i % GRID_COLS) * (COL_W + GAP), y: Math.floor(i / GRID_COLS) * (COL_H + GAP)});

type Cam = {cx: number; cy: number; s: number; sy: number};

const mix = (a: number, b: number, p: number) => a + (b - a) * p;

export const TableStage: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const times = columnTimes(tl);
  const s3 = tl.start('temuan');
  const ctaStart = tl.start('cta');
  const endCard = tl.at('cta', 0.62);

  /* ----- layout: 0 = grid 3x3, 1 = strip horizontal ----- */
  const toStrip = s3 + Math.round(tl.dur('temuan') * 0.12);
  const layoutP = (i: number) => {
    const a = smooth(f, toStrip + i * 2, 26);
    const b = smooth(f, ctaStart + (8 - i) * 2, 26);
    return a * (1 - b);
  };

  /* ----- kamera ----- */
  const sGrid = Math.min(980 / GRID_W, 880 / GRID_H);
  const keys: {t: number; cam: Cam; dur: number; pan?: boolean}[] = [
    {t: s3 - 12, cam: {cx: GRID_W / 2, cy: GRID_H / 2, s: sGrid, sy: STRIP_CY}, dur: 1},
    ...times.map((c, i) => ({
      t: i === 0 ? toStrip : c.act - 4,
      cam: {cx: stripPos(i).x + COL_W / 2, cy: COL_H / 2, s: 1, sy: STRIP_CY},
      dur: i === 0 ? times[0].act - toStrip + 6 : 22,
      pan: i > 0,
    })),
    {t: ctaStart, cam: {cx: GRID_W / 2, cy: GRID_H / 2, s: 0.235, sy: 860}, dur: 30},
  ];
  let cam = keys[0].cam;
  let panDip = 0;
  for (let k = 1; k < keys.length; k++) {
    if (f < keys[k].t) break;
    const p = smooth(f, keys[k].t, keys[k].dur);
    const a = cam;
    const b = keys[k].cam;
    cam = {cx: mix(a.cx, b.cx, p), cy: mix(a.cy, b.cy, p), s: mix(a.s, b.s, p), sy: mix(a.sy, b.sy, p)};
    panDip = keys[k].pan ? Math.sin(Math.PI * p) : 0;
  }
  // zoom ringan saat kolom aktif + tarik mundur sedikit saat pindah kolom
  const activeIdx = times.findIndex((c) => f >= c.act && f < c.end);
  const push = activeIdx >= 0 ? ease(f, [times[activeIdx].act, times[activeIdx].end], [0, 0.045]) : 0;
  const s = cam.s * (1 + push) * (1 - panDip * 0.12);
  const tx = 540 - cam.cx * s;
  const ty = cam.sy - cam.cy * s;

  /* ----- masuk (zoom blur dari scene 2) ----- */
  const enter = ease(f, [s3 - 12, s3 + 6], [0, 1]);
  const enterScale = 0.75 + enter * 0.25;

  /* ----- judul kinetik per scene ----- */
  const titleScenes: SceneId[] = ['temuan', 'klasifikasi', 'analisis', 'penyebab', 'perbaikan', 'pencegahan', 'timeline-pic', 'bukti'];
  const introEnd = times[0].act - 4;

  /* ----- flash kamera (bukti) ----- */
  const shutter = times[8].act + BUKTI_SHUTTER;
  const flash = f >= shutter ? interpolate(f, [shutter, shutter + 2, shutter + 12], [0, 0.95, 0], {extrapolateRight: 'clamp'}) : 0;

  /* ----- CTA ----- */
  const inCta = f >= ctaStart;
  const stampP = pop(f, ctaStart + 26, {damping: 9, stiffness: 150});
  const iconsP = (i: number) => pop(f, tl.at('cta', 0.18) + i * 6, {damping: 9, stiffness: 150});
  const reveal = ease(f, [endCard, endCard + 16], [0, 1]);

  return (
    <AbsoluteFill>
      {/* ---------- tabel ---------- */}
      <AbsoluteFill style={{opacity: enter, filter: enter < 1 ? `blur(${(1 - enter) * 14}px)` : undefined, transform: `scale(${enterScale})`}}>
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
          {COLS.map((col, i) => {
            const t = times[i];
            const m = layoutP(i);
            const gp = gridPos(i);
            const sp = stripPos(i);
            const x = mix(gp.x, sp.x, m);
            const y = mix(gp.y, sp.y, m);
            const local = f - t.act;
            const isActive = f >= t.act && f < t.end && !inCta;
            const isDone = f >= t.end || (inCta && f >= t.act);
            const started = local >= 0;
            const dimmed = !isActive && !inCta && f >= times[0].act ? (isDone ? 0.72 : 0.5) : 1;
            const activeP = isActive ? smooth(f, t.act, 12) * (1 - smooth(f, t.end - 6, 8)) : 0;
            const label = (COLUMNS[col.key] as {label: string}).label;
            const badge = pop(f, t.act + 2, {damping: 8, stiffness: 170}) * (1 - ease(f, [t.end - 6, t.end + 2], [0, 1]));
            return (
              <div key={col.key} style={{position: 'absolute', left: x, top: y, width: COL_W, height: COL_H, opacity: dimmed}}>
                {/* header */}
                <div
                  style={{
                    height: HEAD_H,
                    borderRadius: 32,
                    background: isActive ? BRAND.green : isDone ? BRAND.greenSoft : BRAND.white,
                    border: `4px solid ${isActive || isDone ? BRAND.green : '#DCE2EE'}`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 22,
                    padding: '0 28px',
                    boxShadow: '0 10px 28px rgba(30,30,47,0.08)',
                    fontFamily: FONT.family,
                  }}
                >
                  <div
                    style={{
                      width: 84,
                      height: 84,
                      borderRadius: 50,
                      flexShrink: 0,
                      background: isActive ? '#fff' : isDone ? BRAND.green : BRAND.blueSoft,
                      color: isActive ? BRAND.green : isDone ? '#fff' : BRAND.blue,
                      fontWeight: 800,
                      fontSize: 46,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {isDone ? <CheckCircle2 size={56} strokeWidth={2.6} /> : i + 1}
                  </div>
                  <div style={{flex: 1, fontWeight: 700, fontSize: 50, color: isActive ? '#fff' : BRAND.dark}}>{label}</div>
                  <col.Icon size={58} strokeWidth={2.3} color={isActive ? '#fff' : isDone ? BRAND.green : BRAND.muted} />
                </div>
                {/* body */}
                <div
                  style={{
                    position: 'absolute',
                    top: HEAD_H + GAP,
                    left: 0,
                    width: COL_W,
                    height: BODY_H,
                    borderRadius: 36,
                    background: BRAND.white,
                    border: started ? `${4 + activeP * 3}px solid ${isActive ? BRAND.green : '#DCE2EE'}` : '4px dashed #CBD3E3',
                    boxShadow: `0 ${16 + activeP * 14}px ${36 + activeP * 30}px rgba(${isActive ? '59,169,75' : '30,30,47'},${0.1 + activeP * 0.18}), 0 0 0 ${activeP * 12}px rgba(59,169,75,0.18)`,
                    padding: 36,
                    boxSizing: 'border-box',
                    overflow: 'hidden',
                  }}
                >
                  {started ? (
                    <col.Cell local={local} dur={t.dur} active={isActive} />
                  ) : (
                    <div style={{display: 'flex', flexDirection: 'column', gap: 26, marginTop: 20}}>
                      {[0.9, 0.7, 0.8, 0.5].map((w, k) => (
                        <div key={k} style={{height: 30, width: `${w * 100}%`, borderRadius: 15, background: '#EEF1F7'}} />
                      ))}
                    </div>
                  )}
                </div>
                {/* badge nomor di atas kolom aktif */}
                {badge > 0.01 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: COL_W / 2 - 52,
                      top: -134 + Math.sin(local / 7) * 6,
                      width: 104,
                      height: 104,
                      borderRadius: 60,
                      background: BRAND.blue,
                      color: '#fff',
                      fontFamily: FONT.family,
                      fontWeight: 800,
                      fontSize: 58,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `scale(${badge})`,
                      boxShadow: '0 10px 24px rgba(43,89,217,0.35)',
                      border: '6px solid #fff',
                    }}
                  >
                    {i + 1}
                  </div>
                )}
              </div>
            );
          })}
          {/* stempel LENGKAP saat CTA */}
          {inCta && (
            <div
              style={{
                position: 'absolute',
                left: GRID_W / 2,
                top: GRID_H / 2,
                transform: `translate(-50%, -50%) rotate(-12deg) scale(${stampP > 0 ? 2.2 - stampP * 1.2 : 0})`,
                opacity: Math.min(1, stampP * 2),
                border: `26px solid ${BRAND.green}`,
                borderRadius: 80,
                padding: '50px 110px',
                background: 'rgba(255,255,255,0.92)',
                color: BRAND.green,
                fontFamily: FONT.family,
                fontWeight: 800,
                fontSize: 230,
                letterSpacing: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 50,
                whiteSpace: 'nowrap',
              }}
            >
              <CheckCircle2 size={260} strokeWidth={2.8} /> LENGKAP
            </div>
          )}
        </div>
      </AbsoluteFill>

      {/* ---------- judul kinetik di atas tabel ---------- */}
      <div style={{position: 'absolute', top: 262, left: 60, right: 60}}>
        {f >= s3 - 4 && f < introEnd + 8 && <KineticTitle text="Cara isi *laporan CAPA*" start={s3 + 2} size={62} exitAt={introEnd} />}
        {titleScenes.map((id) => {
          const def = SCENES.find((x) => x.id === id)!;
          const st = id === 'temuan' ? introEnd + 6 : tl.start(id);
          const en = tl.start(id) + tl.dur(id);
          if (f < st - 2 || f >= en + 6 || !def.title) return null;
          return <KineticTitle key={id} text={def.title} start={st} size={58} stagger={3} exitAt={en - 6} />;
        })}
        {inCta && f < endCard && <KineticTitle text={CTA.text} start={ctaStart + 6} size={74} stabilo keyColor={BRAND.dark} />}
      </div>

      {/* ---------- ikon simpan & share ---------- */}
      {inCta && f < endCard + 10 && (
        <div style={{position: 'absolute', top: 1218, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 70}}>
          {[
            {I: Bookmark, c: BRAND.green, label: 'Simpan'},
            {I: Share2, c: BRAND.blue, label: 'Share'},
          ].map(({I, c, label}, i) => {
            const p = iconsP(i);
            const beat = ((f - ctaStart + i * 8) % 24) / 24;
            const pulse = 1 + Math.sin(beat * Math.PI) * 0.08;
            return (
              <div key={label} style={{display: 'flex', alignItems: 'center', gap: 22, transform: `scale(${p})`}}>
                <div style={{position: 'relative', width: 150, height: 150}}>
                  <div style={{position: 'absolute', inset: 0, borderRadius: 100, border: `6px solid ${c}`, transform: `scale(${1 + beat * 0.5})`, opacity: 1 - beat}} />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: 100,
                      background: c,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: `scale(${pulse})`,
                      boxShadow: `0 14px 30px ${c}55`,
                    }}
                  >
                    <I size={76} color="#fff" strokeWidth={2.4} fill={i === 0 ? '#fff' : 'none'} />
                  </div>
                </div>
                <span style={{fontFamily: FONT.family, fontWeight: 700, fontSize: 50, color: BRAND.dark}}>{label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* ---------- flash kamera ---------- */}
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}

      {/* ---------- end card ---------- */}
      {reveal > 0 && (
        <AbsoluteFill
          style={{
            background: `linear-gradient(160deg, #FFFFFF 0%, ${BRAND.bg} 60%, ${BRAND.greenSoft} 100%)`,
            clipPath: `circle(${reveal * 150}% at 50% 50%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 50,
          }}
        >
          <div style={{transform: `scale(${pop(f, endCard + 6, {damping: 10, stiffness: 120})}) translateY(${Math.sin((f - endCard) / 12) * 6}px)`}}>
            <LogoPair height={130} gap={16} vertical />
          </div>
          <div
            style={{
              height: 10,
              width: 520 * ease(f, [endCard + 14, endCard + 34], [0, 1]),
              borderRadius: 10,
              background: `linear-gradient(90deg, ${BRAND.green}, ${BRAND.blue})`,
            }}
          />
          <div
            style={{
              fontFamily: FONT.family,
              fontWeight: 600,
              fontSize: 48,
              color: BRAND.dark,
              opacity: ease(f, [endCard + 20, endCard + 32], [0, 1]),
              transform: `translateY(${(1 - ease(f, [endCard + 20, endCard + 34], [0, 1])) * 30}px)`,
            }}
          >
            {CTA.endTagline}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
