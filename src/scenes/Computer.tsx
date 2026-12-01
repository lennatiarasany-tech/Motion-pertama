/**
 * Scene 3–11: layar komputer berisi dokumen "Laporan CAPA" (format BPOM, 11 kolom).
 * Kursor mengklik sel, isi diketik, kamera zoom ke tiap kolom yang dibahas,
 * keterangan tampil di panel bawah. Di akhir: zoom out, stempel LENGKAP, CTA, end card.
 */
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {Bookmark, CheckCircle2, FileImage, FileText, Lightbulb, Paperclip, Share2} from 'lucide-react';
import {BRAND, CTA, DOC, DOC_COLUMNS, DOC_INTRO, DocColumn, FONT} from '../config';
import {ease, pop, smooth} from '../anim';
import {KineticTitle, LogoPair} from '../components/Common';
import {Timeline, useTimeline} from '../timeline';

/* ================= geometri ================= */
const SW = 2100; // lebar layar (px dokumen)
const SH = 1312;
const K = 0.46; // skala layar → monitor
const BEZEL = 18;
const CHIN = 64;
const MON_W = SW * K + BEZEL * 2;
const MON_H = SH * K + BEZEL + CHIN;
/** titik tengah kamera di layar video (antara judul atas & panel bawah) */
const CAM_X = 540;
const CAM_Y = 880;
const PANEL = {x: 44, y: 1252, w: 992, h: 186}; // panel keterangan

const TABLE_X = 60;
const T_NUM = 480; // baris nomor kolom
const T_HEAD = 516; // baris judul kolom
const T_ROW1 = 626; // baris isi
const T_ROW2 = 956;
const T_ROW3 = 1076;
const T_END = 1196;
const CELL_PAD = 14;
const CELL_FONT = 22;

const colX: number[] = [];
DOC_COLUMNS.reduce((x, c) => {
  colX.push(x);
  return x + c.width;
}, TABLE_X);

/** kolom yang dibahas (punya keterangan), urut */
const STEP_COLS = DOC_COLUMNS.map((c, i) => ({c, i})).filter((x) => x.c.desc);

/* ================= jadwal ================= */
export type ColTime = {
  idx: number; // indeks kolom di DOC_COLUMNS
  col: DocColumn;
  act: number;
  end: number;
  dur: number;
  click: number; // frame klik sel (absolut)
  typeStart: number; // frame mulai mengetik (absolut)
  typeFrames: number; // lama mengetik
  speed: number; // huruf per frame
  pick?: number; // frame klik pilihan (dropdown / kalender)
};

export const computerTimes = (tl: Timeline): ColTime[] => {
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
  return STEP_COLS.map(({c, i}, k) => {
    const act = acts[k];
    const end = k < acts.length - 1 ? acts[k + 1] : tl.start('cta');
    const dur = end - act;
    const click = act + 14;
    let typeStart = click + 5;
    let pick: number | undefined;
    if (c.options) {
      pick = act + Math.round(dur * 0.62);
      typeStart = pick + 1;
    }
    if (c.key === 'timeline') {
      pick = act + Math.round(dur * 0.5);
      typeStart = pick + 2;
    }
    if (c.files) typeStart = click + 26;
    const len = c.value.length;
    const avail = Math.max(10, end - 10 - typeStart);
    const speed = c.options ? 99 : Math.max(1.1, len / (avail * 0.75));
    const typeFrames = c.options ? 0 : Math.ceil(len / speed);
    return {idx: i, col: c, act, end, dur, click, typeStart, typeFrames, speed, pick};
  });
};

/* ================= teks yang diketik ================= */
const TypedText: React.FC<{col: DocColumn; n: number; caret: boolean; hlP: number; f: number}> = ({col, n, caret, hlP, f}) => {
  const text = col.value;
  const shown = text.slice(0, n);
  const hl = col.highlight && text.includes(col.highlight) ? col.highlight : '';
  const hlStart = hl ? text.indexOf(hl) : -1;
  // render per baris, "Label:" di awal baris ditebalkan
  let offset = 0;
  const lines = shown.split('\n');
  return (
    <div style={{fontFamily: FONT.family, fontWeight: 500, fontSize: CELL_FONT, lineHeight: 1.35, color: BRAND.dark}}>
      {lines.map((ln, li) => {
        const lineStart = offset;
        offset += ln.length + 1;
        const m = /^([A-Za-z]{3,14}):/.exec(text.split('\n')[li] ?? '');
        const labelLen = m ? m[0].length : 0;
        const label = ln.slice(0, labelLen);
        const rest = ln.slice(labelLen);
        const labelColor = /harus/i.test(m?.[1] ?? '') ? BRAND.green : BRAND.red;
        // stabilo
        const parts: React.ReactNode[] = [];
        if (hl && hlStart >= lineStart + labelLen && hlStart < lineStart + ln.length + 1) {
          const a = hlStart - lineStart - labelLen;
          parts.push(<span key="a">{rest.slice(0, a)}</span>);
          parts.push(
            <span
              key="b"
              style={{
                backgroundImage: `linear-gradient(${BRAND.stabilo}, ${BRAND.stabilo})`,
                backgroundSize: `${hlP * 100}% 100%`,
                backgroundRepeat: 'no-repeat',
                borderRadius: 3,
              }}
            >
              {rest.slice(a, a + hl.length)}
            </span>,
          );
          parts.push(<span key="c">{rest.slice(a + hl.length)}</span>);
        } else parts.push(<span key="r">{rest}</span>);
        return (
          <div key={li} style={{marginBottom: li < lines.length - 1 ? 8 : 0}}>
            {label && <span style={{fontWeight: 700, color: labelColor}}>{label}</span>}
            {parts}
            {caret && li === lines.length - 1 && (
              <span style={{display: 'inline-block', width: 2.5, height: CELL_FONT * 1.15, background: BRAND.blue, marginLeft: 1, verticalAlign: 'text-bottom', opacity: Math.floor(f / 8) % 2 === 0 ? 1 : 0.15}} />
            )}
          </div>
        );
      })}
    </div>
  );
};

/* ================= kursor mouse ================= */
const Pointer: React.FC<{x: number; y: number; press: number}> = ({x, y, press}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, zIndex: 50}}>
    {press > 0 && (
      <div
        style={{
          position: 'absolute',
          left: -26 * (0.4 + press),
          top: -26 * (0.4 + press),
          width: 52 * (0.4 + press),
          height: 52 * (0.4 + press),
          borderRadius: 100,
          border: `3px solid ${BRAND.blue}`,
          opacity: 1 - press,
        }}
      />
    )}
    <svg width={30} height={42} viewBox="0 0 30 42" style={{position: 'absolute', left: -3, top: -2, filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.35))'}}>
      <path d="M2 2 L2 34 L10 27 L16 40 L22 37 L16 25 L27 25 Z" fill="#fff" stroke="#111" strokeWidth={2.4} strokeLinejoin="round" />
    </svg>
  </div>
);

/* ================= layar dokumen ================= */
const Screen: React.FC<{times: ColTime[]; f: number; inCta: boolean}> = ({times, f, inCta}) => {
  const activeT = times.find((t) => f >= t.act && f < t.end && !inCta);

  // posisi kursor: bergerak ke sel aktif lalu klik
  const targets: {t: number; x: number; y: number}[] = [{t: -1e9, x: 1500, y: 1150}];
  const clicks: number[] = [];
  times.forEach((t) => {
    targets.push({t: t.act - 2, x: colX[t.idx] + 40, y: T_ROW1 + 46});
    clicks.push(t.click);
    // setelah klik, kursor minggir supaya teks yang diketik terlihat
    if (!t.col.options && t.col.key !== 'timeline') targets.push({t: t.click + 6, x: colX[t.idx] + t.col.width * 0.7, y: T_ROW1 + 270});
    if (t.col.options && t.pick) {
      const optY = T_ROW1 + 70 + 1 * 52 + 26;
      targets.push({t: t.pick - 16, x: colX[t.idx] + 70, y: optY});
      clicks.push(t.pick);
    }
    if (t.col.key === 'timeline' && t.pick) {
      targets.push({t: t.pick - 16, x: colX[t.idx] + 164, y: T_ROW1 + 266});
      clicks.push(t.pick);
    }
  });
  let px = targets[0].x;
  let py = targets[0].y;
  for (let k = 1; k < targets.length; k++) {
    if (f < targets[k].t) break;
    const p = smooth(f, targets[k].t, 14);
    px = px + (targets[k].x - px) * p;
    py = py + (targets[k].y - py) * p;
  }
  const lastClick = clicks.filter((c) => c <= f).pop();
  const press = lastClick !== undefined && f - lastClick < 12 ? (f - lastClick) / 12 : 0;
  const pointerOn = ease(f, [times[0].act - 30, times[0].act - 16], [0, 1]) * (1 - ease(f, [times[times.length - 1].end - 6, times[times.length - 1].end + 4], [0, 1]));

  const tbBtn = (label: React.ReactNode, w = 46) => (
    <div style={{width: w, height: 46, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#444C5E', fontFamily: FONT.family, fontWeight: 700, fontSize: 24}}>{label}</div>
  );

  return (
    <div style={{position: 'relative', width: SW, height: SH, background: '#DDE3EC', overflow: 'hidden', fontFamily: FONT.family}}>
      {/* title bar */}
      <div style={{height: 60, background: '#EEF1F6', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 12, borderBottom: '1px solid #D5DBE6'}}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
          <div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />
        ))}
        <div style={{flex: 1, textAlign: 'center', fontSize: 22, fontWeight: 600, color: '#3A4252'}}>{DOC.fileName}</div>
        <LogoPair height={34} gap={14} sep={false} />
      </div>
      {/* toolbar */}
      <div style={{height: 80, background: '#F8FAFC', display: 'flex', alignItems: 'center', padding: '0 24px', gap: 10, borderBottom: '1px solid #D5DBE6'}}>
        <div style={{height: 46, padding: '0 16px', border: '1px solid #CBD3E1', borderRadius: 8, display: 'flex', alignItems: 'center', fontSize: 20, color: '#444C5E', gap: 30}}>
          Poppins <span>▾</span>
        </div>
        <div style={{height: 46, width: 70, border: '1px solid #CBD3E1', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, color: '#444C5E'}}>11</div>
        {tbBtn('B')}
        {tbBtn(<i>I</i>)}
        {tbBtn(<u>U</u>)}
        {tbBtn(<span style={{background: BRAND.stabilo, padding: '0 6px'}}>A</span>)}
        <div style={{width: 1, height: 40, background: '#D5DBE6', margin: '0 8px'}} />
        {tbBtn('≡')}
        {tbBtn('⊞')}
        {tbBtn(<Paperclip size={24} />)}
        <div style={{flex: 1}} />
        <div style={{height: 50, padding: '0 26px', borderRadius: 10, background: BRAND.green, color: '#fff', fontWeight: 700, fontSize: 22, display: 'flex', alignItems: 'center'}}>
          {inCta ? '✓ Tersimpan' : 'Simpan'}
        </div>
      </div>
      {/* halaman */}
      <div style={{position: 'absolute', left: 30, top: 165, width: SW - 60, height: 1300, background: '#fff', boxShadow: '0 4px 18px rgba(0,0,0,0.12)'}} />
      {/* kop */}
      <div style={{position: 'absolute', left: 70, top: 196}}>
        <LogoPair height={58} gap={18} sep={false} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 188, textAlign: 'center'}}>
        <div style={{fontSize: 46, fontWeight: 800, color: BRAND.navy, letterSpacing: 2}}>{DOC.title}</div>
        <div style={{fontSize: 24, fontWeight: 500, color: '#5B6478'}}>{DOC.subtitle}</div>
      </div>
      <div style={{position: 'absolute', left: 70, top: 300, fontSize: 21, color: BRAND.dark, lineHeight: '40px'}}>
        {DOC.fields.map(([k, v]) => (
          <div key={k} style={{display: 'flex'}}>
            <span style={{width: 220}}>{k}</span>
            <span style={{width: 24}}>:</span>
            <span style={{color: '#8A93A6'}}>{v}</span>
          </div>
        ))}
      </div>

      {/* ============ tabel ============ */}
      {DOC_COLUMNS.map((c, i) => {
        const t = times.find((x) => x.idx === i);
        const isActive = !!activeT && activeT.idx === i;
        const started = t ? f >= t.typeStart || (t.col.options && f >= (t.pick ?? 0)) : false;
        const x = colX[i];
        const border = '1.5px solid #9AA4B8';
        const local = t ? f - t.act : 0;
        const actP = isActive ? smooth(f, t!.act, 10) : 0;
        // isi
        let n = 0;
        if (t) n = Math.max(0, Math.min(c.value.length, Math.floor((f - t.typeStart) * t.speed)));
        if (t && c.options && f >= (t.pick ?? 1e9)) n = c.value.length;
        if (!t) {
          // kolom No: muncul saat kolom pertama aktif; Evaluasi tetap kosong
          n = c.key === 'no' && f >= times[0].act ? c.value.length : 0;
        }
        const typingDone = t ? f >= t.typeStart + t.typeFrames : true;
        const hlP = t && typingDone ? ease(f, [t.typeStart + t.typeFrames + 3, t.typeStart + t.typeFrames + 15], [0, 1]) : 0;
        return (
          <React.Fragment key={c.key}>
            {/* nomor kolom */}
            <div
              style={{
                position: 'absolute', left: x, top: T_NUM, width: c.width, height: T_HEAD - T_NUM,
                border, borderBottom: 'none', borderRight: i === DOC_COLUMNS.length - 1 ? border : 'none',
                background: isActive ? BRAND.green : '#F3F5F9', color: isActive ? '#fff' : '#7D869A',
                fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box',
              }}
            >
              ({c.kolom})
            </div>
            {/* judul kolom */}
            <div
              style={{
                position: 'absolute', left: x, top: T_HEAD, width: c.width, height: T_ROW1 - T_HEAD,
                border, borderRight: i === DOC_COLUMNS.length - 1 ? border : 'none',
                background: isActive ? `rgba(59,169,75,${0.18 + actP * 0.0})` : '#E9EFFB',
                color: BRAND.navy, fontSize: 19, fontWeight: 700, lineHeight: 1.25,
                display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 8px', boxSizing: 'border-box',
              }}
            >
              {c.header}
            </div>
            {/* sel baris 1 */}
            <div
              style={{
                position: 'absolute', left: x, top: T_ROW1, width: c.width, height: T_ROW2 - T_ROW1,
                border, borderTop: 'none', borderRight: i === DOC_COLUMNS.length - 1 ? border : 'none',
                padding: CELL_PAD, boxSizing: 'border-box',
                background: isActive ? '#F4F8FF' : '#fff',
                textAlign: c.key === 'no' ? 'center' : 'left',
              }}
            >
              {(started || (!t && n > 0)) && <TypedText col={c} n={n} caret={isActive && !(c.options && n > 0)} hlP={hlP} f={f} />}
              {/* lampiran bukti */}
              {c.files && t && (
                <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12}}>
                  {c.files.map((file, k) => {
                    const p = pop(f, t.click + 6 + k * 5, {damping: 13, stiffness: 150});
                    const Ico = /\.jpg|\.png/i.test(file) ? FileImage : FileText;
                    return (
                      <div
                        key={file}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 6, fontSize: 16, fontWeight: 600, color: BRAND.blue,
                          background: BRAND.blueSoft, borderRadius: 6, padding: '4px 8px',
                          opacity: Math.min(1, p * 1.5), transform: `translateX(${(1 - p) * 260}px) rotate(${(1 - p) * 8}deg)`,
                        }}
                      >
                        <Ico size={18} /> {file}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            {/* sorot sel aktif */}
            {isActive && (
              <div
                style={{
                  position: 'absolute', left: x - 2, top: T_ROW1 - 2, width: c.width + 4, height: T_ROW2 - T_ROW1 + 4,
                  border: `3.5px solid ${BRAND.blue}`, boxShadow: `0 0 0 ${actP * 6}px rgba(43,89,217,0.18)`, boxSizing: 'border-box', borderRadius: 2,
                  opacity: f >= (t?.click ?? 0) ? 1 : 0,
                }}
              />
            )}
            {/* baris 2 & 3 kosong */}
            {[T_ROW2, T_ROW3].map((y, r) => (
              <div
                key={y}
                style={{
                  position: 'absolute', left: x, top: y, width: c.width, height: (r ? T_END : T_ROW3) - y,
                  border, borderTop: 'none', borderRight: i === DOC_COLUMNS.length - 1 ? border : 'none', boxSizing: 'border-box',
                  fontSize: CELL_FONT, color: '#9AA4B8', textAlign: 'center', paddingTop: 12,
                }}
              >
                {c.key === 'no' ? r + 2 : ''}
              </div>
            ))}
          </React.Fragment>
        );
      })}

      {/* dropdown klasifikasi */}
      {times.map((t) => {
        if (!t.col.options || !t.pick) return null;
        const open = f >= t.click + 2 && f < t.pick + 8;
        if (!open) return null;
        const p = pop(f, t.click + 2, {damping: 14, stiffness: 220});
        const hover = f >= t.pick - 8 ? 1 : f >= t.click + 12 ? 0 : -1;
        return (
          <div
            key="dd"
            style={{
              position: 'absolute', left: colX[t.idx] + 8, top: T_ROW1 + 70, width: t.col.width + 60,
              background: '#fff', borderRadius: 10, boxShadow: '0 10px 28px rgba(0,0,0,0.25)', border: '1px solid #CBD3E1',
              transformOrigin: 'top left', transform: `scaleY(${p})`, overflow: 'hidden', zIndex: 20,
            }}
          >
            {t.col.options.map((o, k) => (
              <div
                key={o}
                style={{
                  height: 52, display: 'flex', alignItems: 'center', padding: '0 16px', fontSize: 22, fontWeight: 600,
                  background: hover === k ? (f >= t.pick! ? BRAND.green : BRAND.blueSoft) : '#fff',
                  color: hover === k && f >= t.pick! ? '#fff' : BRAND.dark,
                }}
              >
                {o}
              </div>
            ))}
          </div>
        );
      })}

      {/* kalender time line */}
      {times.map((t) => {
        if (t.col.key !== 'timeline' || !t.pick) return null;
        if (f < t.click + 2 || f >= t.pick + 10) return null;
        const p = pop(f, t.click + 2, {damping: 14, stiffness: 220});
        const days = Array.from({length: 35}, (_, d) => d - 2); // mulai Rabu
        return (
          <div
            key="cal"
            style={{
              position: 'absolute', left: colX[t.idx] - 10, top: T_ROW1 + 70, width: 7 * 44 + 40, padding: 20,
              background: '#fff', borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,0.28)', border: '1px solid #CBD3E1',
              transformOrigin: 'top left', transform: `scale(${p})`, zIndex: 20, boxSizing: 'border-box',
            }}
          >
            <div style={{fontSize: 22, fontWeight: 700, color: BRAND.navy, textAlign: 'center', marginBottom: 10, height: 36}}>Januari</div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 44px)', rowGap: 0}}>
              {['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, k) => (
                <div key={k} style={{height: 30, fontSize: 16, fontWeight: 700, color: '#8A93A6', textAlign: 'center'}}>{d}</div>
              ))}
              {days.map((d, k) => {
                const sel = d === 15 && f >= t.pick! - 1;
                const hov = d === 15 && f >= t.pick! - 8;
                return (
                  <div
                    key={k}
                    style={{
                      height: 40, fontSize: 18, fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: d < 1 || d > 31 ? 'transparent' : sel ? '#fff' : BRAND.dark,
                      background: sel ? BRAND.green : hov ? BRAND.blueSoft : 'transparent', borderRadius: 20,
                    }}
                  >
                    {d}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {pointerOn > 0.01 && (
        <div style={{opacity: pointerOn}}>
          <Pointer x={px} y={py} press={press} />
        </div>
      )}
    </div>
  );
};

/* ================= monitor ================= */
const Monitor: React.FC<{children: React.ReactNode}> = ({children}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: MON_W, height: MON_H + 170}}>
    {/* bayangan di lantai */}
    <div style={{position: 'absolute', left: MON_W / 2 - 330, top: MON_H + 128, width: 660, height: 60, borderRadius: '50%', background: 'rgba(20,40,90,0.22)', filter: 'blur(22px)'}} />
    {/* kaki */}
    <div style={{position: 'absolute', left: MON_W / 2 - 75, top: MON_H - 6, width: 150, height: 130, background: 'linear-gradient(90deg,#B7BFCC,#E6EAF0 45%,#C3CAD5)', clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 0 100%)'}} />
    <div style={{position: 'absolute', left: MON_W / 2 - 230, top: MON_H + 118, width: 460, height: 26, borderRadius: 16, background: 'linear-gradient(180deg,#EEF1F5,#B9C1CD)', boxShadow: '0 6px 14px rgba(20,40,90,0.18)'}} />
    {/* bodi */}
    <div style={{position: 'absolute', left: 0, top: 0, width: MON_W, height: MON_H, borderRadius: 30, background: '#16181F', boxShadow: '0 50px 90px rgba(20,40,90,0.30), 0 18px 30px rgba(20,40,90,0.18)'}} />
    {/* dagu perak */}
    <div style={{position: 'absolute', left: 0, top: MON_H - CHIN, width: MON_W, height: CHIN, borderRadius: '0 0 30px 30px', background: 'linear-gradient(180deg,#E9EDF2,#C7CED8)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{width: 26, height: 26, borderRadius: 13, background: 'linear-gradient(135deg,#3BA94B,#2B59D9)', opacity: 0.85}} />
    </div>
    <div style={{position: 'absolute', left: BEZEL, top: BEZEL, width: SW * K, height: SH * K, overflow: 'hidden', borderRadius: 6}}>
      <div style={{transform: `scale(${K})`, transformOrigin: '0 0'}}>{children}</div>
    </div>
    {/* kilap kaca */}
    <div style={{position: 'absolute', left: BEZEL, top: BEZEL, width: SW * K, height: SH * K, background: 'linear-gradient(115deg, rgba(255,255,255,0.10) 0%, transparent 32%)', pointerEvents: 'none'}} />
  </div>
);

/* ================= panel keterangan bawah ================= */
const Panel: React.FC<{f: number; times: ColTime[]; introStart: number; ctaStart: number; endCard: number}> = ({f, times, introStart, ctaStart, endCard}) => {
  const active = times.find((t) => f >= t.act - 4 && f < t.end - 4);
  const inCta = f >= ctaStart - 4;
  const key = inCta ? 'cta' : active ? active.col.key : 'intro';
  const since = inCta ? ctaStart - 4 : active ? active.act - 4 : introStart;
  const enter = smooth(f, since, 14);
  const panelIn = smooth(f, introStart + 6, 18) * (1 - ease(f, [endCard - 2, endCard + 8], [0, 1]));
  const desc = active ? active.col.desc : DOC_INTRO.desc;
  const tip = active ? active.col.tip : DOC_INTRO.tip;
  const line = ease(f, [since + 10, since + 26], [0, 1]);
  return (
    <div
      style={{
        position: 'absolute', left: PANEL.x, top: PANEL.y, width: PANEL.w, height: PANEL.h,
        background: 'rgba(255,255,255,0.96)', borderRadius: 32, boxShadow: '0 20px 44px rgba(20,40,90,0.14)',
        overflow: 'hidden', opacity: panelIn, transform: `translateY(${(1 - panelIn) * 60}px)`,
        filter: panelIn < 1 ? `blur(${(1 - panelIn) * 10}px)` : undefined,
        fontFamily: FONT.family,
      }}
    >
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 12, background: `linear-gradient(180deg, ${BRAND.green}, ${BRAND.blue})`}} />
      <div
        key={key}
        style={{
          position: 'absolute', left: 48, right: 36, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center',
          opacity: enter, transform: `translateY(${(1 - enter) * 24}px)`, filter: enter < 1 ? `blur(${(1 - enter) * 8}px)` : undefined,
        }}
      >
        {key === 'cta' ? (
          <div style={{display: 'flex', gap: 24, justifyContent: 'center'}}>
            {[
              {I: Bookmark, c: BRAND.green, label: 'Simpan'},
              {I: Share2, c: BRAND.blue, label: 'Share ke rekan'},
            ].map(({I, c, label}, i) => {
              const p = pop(f, ctaStart + 14 + i * 6, {damping: 9, stiffness: 160});
              const beat = ((f - ctaStart + i * 10) % 24) / 24;
              return (
                <div
                  key={label}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14, background: c, color: '#fff', borderRadius: 50, padding: '18px 34px 18px 24px',
                    fontWeight: 800, fontSize: 40, letterSpacing: -0.5, transform: `scale(${p * (1 + Math.sin(beat * Math.PI) * 0.05)})`,
                    boxShadow: `0 0 0 ${beat * 16}px ${c}${Math.round((1 - beat) * 90).toString(16).padStart(2, '0')}`,
                  }}
                >
                  <I size={44} strokeWidth={2.6} fill={i === 0 ? '#fff' : 'none'} /> {label}
                </div>
              );
            })}
          </div>
        ) : (
          <>
            <div style={{position: 'relative', alignSelf: 'flex-start', fontWeight: 700, fontSize: 36, letterSpacing: -0.5, color: BRAND.dark}}>
              {desc}
              <div style={{position: 'absolute', left: 0, bottom: -6, height: 6, width: `${line * 100}%`, background: BRAND.green, borderRadius: 4}} />
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 18}}>
              <Lightbulb size={36} color={BRAND.blue} strokeWidth={2.4} style={{flexShrink: 0}} />
              <KineticTitle text={tip ?? ''} start={since + 12} size={36} stagger={2} color={BRAND.muted} keyColor={BRAND.blue} align="left" underline={false} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* ================= panggung ================= */
export const ComputerStage: React.FC = () => {
  const f = useCurrentFrame();
  const tl = useTimeline();
  const times = computerTimes(tl);
  const s3 = tl.start('temuan');
  const ctaStart = tl.start('cta');
  const endCard = tl.at('cta', 0.62);
  const inCta = f >= ctaStart;

  /* ---- kamera: komputer maju & bergeser mengikuti kolom ---- */
  const ZOOM = 1.84 / K;
  const overview = {gx: MON_W / 2, gy: (MON_H + 160) / 2, s: 0.84};
  const focus = (t: ColTime) => ({gx: BEZEL + (colX[t.idx] + t.col.width / 2) * K, gy: BEZEL + ((T_HEAD + T_ROW1 + 230) / 2) * K, s: ZOOM});
  const keys: {t: number; v: {gx: number; gy: number; s: number}; dur: number; pan: boolean}[] = [
    {t: -1e9, v: overview, dur: 1, pan: false},
    ...times.map((t, k) => ({t: t.act - 8, v: focus(t), dur: k === 0 ? 34 : 26, pan: k > 0})),
    {t: ctaStart, v: {...overview, s: 0.8}, dur: 34, pan: false},
  ];
  let cam = keys[0].v;
  let dip = 0;
  let dir = 0;
  for (let k = 1; k < keys.length; k++) {
    if (f < keys[k].t) break;
    const p = smooth(f, keys[k].t, keys[k].dur);
    dir = Math.sign(keys[k].v.gx - cam.gx);
    cam = {gx: cam.gx + (keys[k].v.gx - cam.gx) * p, gy: cam.gy + (keys[k].v.gy - cam.gy) * p, s: cam.s + (keys[k].v.s - cam.s) * p};
    dip = keys[k].pan ? Math.sin(Math.PI * p) : 0;
  }
  const active = times.find((t) => f >= t.act && f < t.end);
  // saat diam: komputer terus maju pelan (dolly in)
  const push = active && !inCta ? ease(f, [active.act, active.end], [0, 0.05]) : 0;
  const S = cam.s * (1 + push) * (1 - dip * 0.22);
  const zoomP = Math.max(0, Math.min(1, (cam.s - overview.s) / (ZOOM - overview.s)));
  // tampilan utuh = sudut 3/4 (hero shot); saat zoom = menghadap kamera; saat pindah kolom = berputar ke arah gerak
  const enter = smooth(f, s3 - 14, 30);
  const idle = Math.sin(f / 40);
  const yaw = (1 - zoomP) * (-16 + idle * 2) - dir * dip * 10 + (1 - enter) * -25;
  const pitch = (1 - zoomP) * 9 + dip * 4 + (1 - enter) * 30;
  const lift = (1 - enter) * 700 - dip * 20;
  const tx = CAM_X - cam.gx * S;
  const ty = CAM_Y - cam.gy * S + lift;

  const stampP = pop(f, ctaStart + 30, {damping: 9, stiffness: 150});
  const reveal = ease(f, [endCard, endCard + 14], [0, 1]);
  const fadeMask = 'linear-gradient(180deg, transparent 0px, transparent 455px, #000 550px, #000 1212px, transparent 1300px)';

  return (
    <AbsoluteFill>
      {/* panggung komputer (memudar halus di bawah judul & di atas panel) */}
      <AbsoluteFill style={{maskImage: fadeMask, WebkitMaskImage: fadeMask, opacity: Math.min(1, enter * 1.5)}}>
        <AbsoluteFill style={{perspective: 2400, perspectiveOrigin: `${CAM_X}px ${CAM_Y}px`}}>
          <AbsoluteFill style={{transformOrigin: `${CAM_X}px ${CAM_Y}px`, transform: `rotateX(${pitch}deg) rotateY(${yaw}deg)`}}>
            <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${S})`}}>
              <Monitor>
                <Screen times={times} f={f} inCta={inCta} />
              </Monitor>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* stempel LENGKAP */}
      {inCta && (
        <div style={{position: 'absolute', left: 0, right: 0, top: CAM_Y - 140, display: 'flex', justifyContent: 'center'}}>
          <div
            style={{
              transform: `rotate(-10deg) scale(${stampP > 0 ? 2.2 - stampP * 1.2 : 0})`, opacity: Math.min(1, stampP * 2),
              border: `10px solid ${BRAND.green}`, borderRadius: 30, padding: '14px 40px', background: 'rgba(255,255,255,0.95)',
              color: BRAND.green, fontFamily: FONT.family, fontWeight: 800, fontSize: 88, letterSpacing: 6, display: 'flex', alignItems: 'center', gap: 18,
              boxShadow: '0 20px 50px rgba(20,40,90,0.3)',
            }}
          >
            <CheckCircle2 size={92} strokeWidth={2.8} /> LENGKAP
          </div>
        </div>
      )}

      <Panel f={f} times={times} introStart={s3 - 4} ctaStart={ctaStart} endCard={endCard} />

      {/* end card */}
      {reveal > 0 && (
        <AbsoluteFill style={{clipPath: `circle(${reveal * 150}% at 50% 50%)`, background: 'rgba(240,245,252,0.80)', backdropFilter: 'blur(14px)', alignItems: 'center', justifyContent: 'center'}}>
          <div
            style={{
              background: '#fff', borderRadius: 48, padding: '70px 80px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36,
              boxShadow: '0 30px 80px rgba(20,40,90,0.22)', transform: `scale(${pop(f, endCard + 4, {damping: 11, stiffness: 120})}) translateY(${Math.sin((f - endCard) / 12) * 6}px)`,
            }}
          >
            <Img src={staticFile('logo-apotek-digital.png')} style={{height: 150}} />
            <div style={{fontFamily: FONT.family, fontWeight: 700, fontSize: 56, color: '#9AA3B5', lineHeight: 1}}>×</div>
            <Img src={staticFile('logo-digikes.png')} style={{height: 132}} />
            <div style={{height: 10, width: 520 * ease(f, [endCard + 14, endCard + 34], [0, 1]), borderRadius: 10, background: `linear-gradient(90deg, ${BRAND.green}, ${BRAND.blue})`}} />
            <div style={{fontFamily: FONT.family, fontWeight: 600, fontSize: 44, color: BRAND.navy, opacity: ease(f, [endCard + 20, endCard + 32], [0, 1])}}>{CTA.endTagline}</div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
