import React from 'react';
import {APP, SALES, rupiah} from '../content';
import {C} from '../theme';
import {FONT} from '../fonts';

/* Tiruan layar aplikasi Digikes Supplier (Laporan Penjualan) — ukuran asli 1728×1150.
   Semua posisi absolut supaya kamera bisa zoom tepat ke elemen (lihat L di bawah). */
export const AW = 1728;
export const AH = 1150;

export const L = {
  sideW: 300,
  menuY: 220, menuH: 47,
  laporanY: 737,
  subY: 786, subItemH: 40,
  lpItem: {x: 16, y: 792, w: 268, h: 42},
  select: {x: 326, y: 226, w: 210, h: 42},
  date: {x: 1240, y: 226, w: 330, h: 42},
  tableY: 290, headH: 46, rowH: 56,
  col: {ck: 340, no: 380, nama: 440, kode: 670, hp: 830, terakhir: 1010, frek: 1200, total: 1350, act: 1570},
  dd: {x: 326, y: 274, w: 210, itemH: 40},
  modal: {x: 574, y: 236, w: 580, h: 494},
  cal: {x: 712, y0: 436, cw: (1136 - 712) / 7, ch: 36},
  simpan: {x: 1062, y: 676, w: 76, h: 36},
};
export const rowY = (i: number) => L.tableY + L.headH + i * L.rowH;

const MENU = ['Home', 'Dashboard', 'Penjualan', 'Persediaan', 'Pembelian', 'Konsinyasi Masuk', 'Konsinyasi Keluar', 'Program Promo', 'Keuangan', 'Akuntansi', 'Kontak'];
const ICON: Record<string, string> = {
  Home: 'M3 11l9-7 9 7v9H3z', Dashboard: 'M3 17l6-6 4 4 8-8', Penjualan: 'M6 2h9l4 4v16H6z', Persediaan: 'M3 12h8v8H3zM13 12h8v8h-8zM8 4h8v8H8z',
  Pembelian: 'M3 5h3l2 10h11l2-7H7', 'Konsinyasi Masuk': 'M3 18h18M6 18V8h12v10', 'Konsinyasi Keluar': 'M3 18h18M6 18V8h12v10',
  'Program Promo': 'M5 19L19 5M7 7h.01M17 17h.01', Keuangan: 'M3 6h18v12H3z', Akuntansi: 'M5 3h14v18H5zM8 7h8', Kontak: 'M12 5a4 4 0 110 8 4 4 0 010-8zM5 20c1-4 13-4 14 0',
  Laporan: 'M4 20V10M10 20V4M16 20v-8',
};
const OPSI = ['Hari & Tanggal', 'Produk', 'Kategori', 'Pelanggan', 'Ulasan Pelanggan', 'Pengguna', 'Sales/Pelayan', 'Produk Paket/Bundle'];

const abs = (x: number, y: number, w?: number, h?: number): React.CSSProperties => ({position: 'absolute', left: x, top: y, width: w, height: h});
const Ico: React.FC<{d: string}> = ({d}) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round"><path d={d} /></svg>
);

export type AppState = {
  pilihan: string;
  laporanOn: boolean;
  selectActive: number; // 0..1 sorot fokus
  dropdown: number; // 0..1 terbuka
  optionHover: number; // 0..1 sorot "Sales/Pelayan"
  dateActive: number;
  tanggal: string;
  modal: number; // 0..1
  range: number; // 0..1 progres blok tanggal 1–30
  rowP: (i: number) => number; // 0..1 baris muncul
  countP: (i: number) => number; // 0..1 counter omzet
  rekap: number; // 0..1 total di rekap
};

export const DigikesApp: React.FC<{s: AppState}> = ({s}) => {
  const total = SALES.reduce((a, b) => a + b.omzet, 0);
  const trx = SALES.reduce((a, b) => a + b.frek, 0);
  const hasRows = s.rowP(0) > 0;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: AW, height: AH, background: '#fff', fontFamily: FONT, color: '#1d2b38', overflow: 'hidden'}}>
      {/* browser */}
      <div style={{...abs(0, 0, AW, 70), background: '#f5e7ee', display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', fontSize: 20, color: '#3b3b3b'}}>
        ◀ ▶ ⟳
        <div style={{flex: 1, background: '#fbf1f5', borderRadius: 24, padding: '10px 22px', fontSize: 19}}>🔒 app.digikes.com/salesReport</div>☆ ⋮
      </div>
      {/* header */}
      <div style={{...abs(300, 70, AW - 300, 64), background: C.appBiru, color: '#fff', display: 'flex', alignItems: 'center', gap: 30, padding: '0 26px', fontSize: 13}}>
        <span style={{fontSize: 22}}>☰</span>
        <span>Kode Sesi<br /><b style={{fontSize: 14}}>{APP.kodeSesi}</b></span>
        <span>Pengguna<br /><b style={{fontSize: 14}}>{APP.pengguna}</b></span>
        <div style={{marginLeft: 'auto', display: 'flex', gap: 22, alignItems: 'center', fontSize: 16, fontWeight: 700}}>
          Tanya AI
          {['9+', '7', '', '', ''].map((b, i) => (
            <span key={i} style={{width: 26, height: 26, borderRadius: '50%', border: '3px solid #fff', position: 'relative'}}>
              {b ? <i style={{position: 'absolute', right: -12, top: -10, background: C.merah, color: '#fff', fontSize: 10, fontStyle: 'normal', borderRadius: 8, padding: '1px 4px'}}>{b}</i> : null}
            </span>
          ))}
        </div>
      </div>
      {/* sidebar */}
      <div style={{...abs(0, 70, 300, AH - 70), background: C.appBiru, color: '#fff'}}>
        <div style={{...abs(34, 14), display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, fontWeight: 700, lineHeight: 1.25}}>
          <div style={{width: 52, height: 52, borderRadius: '50%', background: '#fff', display: 'grid', placeItems: 'center'}}>
            <svg width={34} height={34} viewBox="0 0 24 24"><path d="M12 12L4 4c4 0 8 3 8 8zM12 12l8-8c0 4-3 8-8 8zM12 12l-8 8c0-4 3-8 8-8zM12 12l8 8c-4 0-8-3-8-8z" fill={C.teal} /></svg>
          </div>
          <div>{APP.namaPbf}<br /><span style={{fontWeight: 400}}>{APP.idPbf}</span></div>
        </div>
        <div style={{...abs(28, 90, 244, 40), border: `3px solid ${C.oranye}`, background: '#fff', borderRadius: 22, color: '#8a99a8', fontSize: 14, padding: '8px 16px'}}>Cari fitur disini</div>
      </div>
      {MENU.map((m, i) => (
        <div key={m} style={{...abs(30, L.menuY + i * L.menuH, 256, L.menuH), display: 'flex', alignItems: 'center', gap: 14, fontSize: 15, fontWeight: 700, color: '#fff'}}>
          <Ico d={ICON[m]} />{m}<span style={{marginLeft: 'auto', fontSize: 18}}>›</span>
        </div>
      ))}
      <div style={{...abs(30, L.laporanY, 256, L.menuH), display: 'flex', alignItems: 'center', gap: 14, fontSize: 15, fontWeight: 700, color: '#fff'}}>
        <Ico d={ICON.Laporan} />Laporan<span style={{marginLeft: 'auto', fontSize: 18}}>⌄</span>
      </div>
      <div style={{...abs(12, L.subY, 276, 134), background: '#fff', borderRadius: 12}} />
      {['Laporan Penjualan', 'Laporan Pembelian', 'Laporan Persediaan'].map((t, i) => (
        <div key={t} style={{...abs(L.lpItem.x + 4, L.lpItem.y + i * L.subItemH, 260, 38), borderRadius: 8, fontSize: 14, padding: '10px 22px',
          background: i === 0 && s.laporanOn ? '#e3eefc' : 'transparent', color: i === 0 && s.laporanOn ? C.appBiru : '#1d3a55', fontWeight: i === 0 && s.laporanOn ? 700 : 400}}>{t}</div>
      ))}
      {/* konten */}
      <div style={{...abs(326, 150), fontSize: 30, fontWeight: 700, color: C.appBiru}}>Laporan Penjualan</div>
      <div style={{...abs(334, 210), fontSize: 10, color: '#7d8fa1'}}>Pilihan Data</div>
      <div style={{...abs(L.select.x, L.select.y, L.select.w, L.select.h), border: `2px solid ${s.selectActive > 0.5 ? C.appBiru : '#cfd8e3'}`, borderRadius: 8, padding: '10px 14px', fontSize: 15,
        display: 'flex', justifyContent: 'space-between', boxShadow: `0 0 0 ${4 * s.selectActive}px rgba(29,95,210,.18)`}}>
        {s.pilihan}<span>{s.dropdown > 0.5 ? '▴' : '▾'}</span>
      </div>
      <div style={{...abs(550, 226, 330, 42), border: '2px solid #cfd8e3', borderRadius: 8, padding: '10px 14px', fontSize: 15, color: '#9aa7b4', display: 'flex', justifyContent: 'space-between'}}>Cari data<span>⌕</span></div>
      <div style={{...abs(1248, 210), fontSize: 10, color: '#7d8fa1'}}>Filter Tgl.</div>
      <div style={{...abs(L.date.x, L.date.y, L.date.w, L.date.h), border: `2px solid ${s.dateActive > 0.5 ? C.appBiru : '#cfd8e3'}`, borderRadius: 8, padding: '10px 14px', fontSize: 15,
        boxShadow: `0 0 0 ${4 * s.dateActive}px rgba(29,95,210,.18)`}}>📅 {s.tanggal}</div>
      <div style={{...abs(1584, 226, 44, 42), border: '2px solid #cfd8e3', borderRadius: 8, display: 'grid', placeItems: 'center'}}>⇅</div>
      <div style={{...abs(1640, 226, 44, 42), border: '2px solid #cfd8e3', borderRadius: 8, display: 'grid', placeItems: 'center'}}>⤓</div>
      {/* tabel */}
      <div style={{...abs(326, L.tableY, 1376, L.headH), borderTop: '2px solid #e8edf3', borderBottom: '1.5px solid #eef2f7', fontSize: 13, fontWeight: 700, color: '#2c3e50'}}>
        {(['No.', 'Nama', 'Kode Kontak', 'No. HP', 'Penjualan Terakhir', 'Frek. Penjualan', 'Total Penjualan', 'Actions'] as const).map((h, i) => (
          <span key={h} style={{position: 'absolute', left: [L.col.no, L.col.nama, L.col.kode, L.col.hp, L.col.terakhir, L.col.frek, L.col.total, L.col.act][i] - 326, top: 14}}>{h}</span>
        ))}
        <span style={{position: 'absolute', left: L.col.ck - 326, top: 13, width: 18, height: 18, border: '2px solid #9aa7b4', borderRadius: 4}} />
      </div>
      {!hasRows ? (
        <div style={{...abs(326, 520, 1376), textAlign: 'center', color: '#b0bcc8', fontSize: 15}}>Belum ada data — pilih data &amp; tanggal</div>
      ) : null}
      {SALES.map((r, i) => {
        const p = s.rowP(i);
        if (p <= 0) return null;
        const c = s.countP(i);
        const y = rowY(i);
        return (
          <div key={r.nama} style={{...abs(326, y, 1376, L.rowH), borderBottom: '1.5px solid #eef2f7', fontSize: 15, opacity: p, transform: `translateY(${(1 - p) * 24}px)`}}>
            <span style={{position: 'absolute', left: L.col.ck - 326, top: 18, width: 18, height: 18, border: '2px solid #9aa7b4', borderRadius: 4}} />
            {[[L.col.no, String(i + 1)], [L.col.kode, r.kode], [L.col.hp, r.hp], [L.col.terakhir, r.terakhir], [L.col.frek, `${Math.round(r.frek * c)}x`]].map(([x, t], k) => (
              <span key={k} style={{position: 'absolute', left: (x as number) - 326, top: 18}}>{t}</span>
            ))}
            <b style={{position: 'absolute', left: L.col.nama - 326, top: 18}}>{r.nama}</b>
            <b style={{position: 'absolute', left: L.col.total - 326, top: 18}}>{rupiah(r.omzet * c)},00</b>
            <span style={{position: 'absolute', left: L.col.act - 326, top: 10, border: `2px solid ${C.appBiru}`, color: C.appBiru, borderRadius: 8, fontSize: 13, fontWeight: 700, padding: '6px 18px'}}>Detail</span>
          </div>
        );
      })}
      <div style={{...abs(326, 1068, 1376, 54), borderRadius: 10, background: '#f6f9fd', border: '1.5px solid #e3ebf5', padding: '17px 20px', fontSize: 14}}>
        {hasRows ? (
          <>Rekap dari {APP.periodePanjang} &nbsp;&nbsp;&nbsp; Total Penjualan : <b style={{color: C.appBiru}}>{rupiah(total * s.rekap)}</b> &nbsp;&nbsp;&nbsp; Total Transaksi : <b style={{color: C.appBiru}}>{Math.round(trx * s.rekap)}x</b></>
        ) : (
          <>Rekap dari 4 Des 2026 s.d. 4 Des 2026 &nbsp;&nbsp;&nbsp; Total Penjualan : Rp 0</>
        )}
      </div>
      <div style={{...abs(1712, 150, 8, 620), borderRadius: 4, background: C.kuning}} />
      {/* dropdown Pilihan Data */}
      {s.dropdown > 0 ? (
        <div style={{...abs(L.dd.x, L.dd.y, L.dd.w), background: '#fff', borderRadius: 10, boxShadow: '0 10px 30px rgba(21,44,60,.25)', padding: '8px 0', zIndex: 3,
          transformOrigin: 'top', transform: `scaleY(${s.dropdown})`, opacity: s.dropdown}}>
          {OPSI.map((o) => {
            const on = o === 'Sales/Pelayan' ? s.optionHover : o === s.pilihan ? 1 : 0;
            return (
              <div key={o} style={{height: L.dd.itemH, fontSize: 14, padding: '11px 14px', margin: '0 6px', borderRadius: 6, background: on > 0.5 ? '#e3eefc' : 'transparent', color: on > 0.5 ? C.appBiru : '#2c3e50', fontWeight: on > 0.5 ? 700 : 400}}>{o}</div>
            );
          })}
        </div>
      ) : null}
      {/* modal Pilih Tanggal */}
      {s.modal > 0 ? (
        <>
          <div style={{...abs(0, 70, AW, AH - 70), background: `rgba(15,25,35,${0.55 * s.modal})`}} />
          <Modal p={s.modal} range={s.range} />
        </>
      ) : null}
    </div>
  );
};

const Modal: React.FC<{p: number; range: number}> = ({p, range}) => {
  const M = L.modal;
  const days: {n: number; muted: boolean; idx: number}[] = [];
  [26, 27, 28, 29, 30, 31].forEach((n) => days.push({n, muted: true, idx: -1}));
  for (let n = 1; n <= 30; n++) days.push({n, muted: false, idx: n});
  [1, 2, 3, 4, 5, 6].forEach((n) => days.push({n, muted: true, idx: -1}));
  const filled = range <= 0 ? 0 : Math.max(1, Math.round(range * 30));
  return (
    <div style={{...abs(M.x, M.y, M.w, M.h), background: '#fff', borderRadius: 14, overflow: 'hidden', opacity: p, transform: `scale(${0.9 + 0.1 * p})`, boxShadow: '0 30px 80px rgba(0,0,0,.35)'}}>
      <div style={{height: 56, background: C.appBiru, color: '#fff', fontSize: 20, fontWeight: 700, padding: '16px 26px', display: 'flex', justifyContent: 'space-between'}}>Pilih Tanggal <span>×</span></div>
      {['Hari Ini', 'Kemarin', 'Pekan Ini', 'Pekan Lalu'].map((t, i) => (
        <div key={t} style={{...abs(22, 80 + i * 40), fontSize: 14, color: '#2c3e50'}}>{t}</div>
      ))}
      <div style={{...abs(138, 74, 206, 38), border: `2px solid ${C.appBiru}`, borderRadius: 6, textAlign: 'center', fontSize: 14, paddingTop: 9, color: C.appBiru}}>{filled > 0 ? '1 Nov 2026' : '4 Des 2026'}</div>
      <div style={{...abs(354, 74, 206, 38), border: `2px solid ${C.appBiru}`, borderRadius: 6, textAlign: 'center', fontSize: 14, paddingTop: 9, color: C.appBiru}}>{filled >= 30 ? '30 Nov 2026' : filled > 0 ? '…' : '4 Des 2026'}</div>
      <div style={{...abs(138, 128, 422), textAlign: 'center', fontSize: 14}}>◂ &nbsp; November ▾ &nbsp; 2026 ▾ &nbsp; ▸</div>
      {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d, i) => (
        <div key={d} style={{...abs(138 + i * L.cal.cw, 172, L.cal.cw), textAlign: 'center', fontSize: 13, color: '#7d8fa1'}}>{d}</div>
      ))}
      {days.map((d, k) => {
        const r = Math.floor(k / 7), c = k % 7;
        const inR = !d.muted && d.idx <= filled;
        const start = inR && (c === 0 || d.idx === 1);
        const end = inR && (c === 6 || d.idx === filled);
        return (
          <div key={k} style={{...abs(138 + c * L.cal.cw, 200 + r * L.cal.ch, L.cal.cw, 30), textAlign: 'center', fontSize: 13, paddingTop: 7,
            color: d.muted ? '#c7d0d9' : inR ? '#fff' : '#152c3c', background: inR ? C.appBiru : 'transparent',
            borderRadius: `${start ? 14 : 0}px ${end ? 14 : 0}px ${end ? 14 : 0}px ${start ? 14 : 0}px`}}>{d.n}</div>
        );
      })}
      <div style={{...abs(L.simpan.x - M.x, L.simpan.y - M.y), fontSize: 16, fontWeight: 700, color: C.appBiru}}>Simpan</div>
    </div>
  );
};
