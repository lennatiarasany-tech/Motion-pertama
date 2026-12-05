'use strict';
/* =====================================================================
   ADEGAN · semua detik penting ada di WAKTU (geser di sini bila VO
   rekamanmu lebih panjang/pendek).
   ===================================================================== */
/* Waktu adegan & klip VO dibuat oleh alat/susun_vo.py -> vo.js */
const VD = window.VO_DATA;
const WAKTU = VD.waktu;
const DUR = WAKTU.akhir;
const T = WAKTU;
const V = k => VD.pos[k][0], VE = k => VD.pos[k][1];
/* adegan yang animasinya dibuat utk VO kecepatan 1.0: waktunya diskalakan ke durasi baru */
const LAMA = { a6: 6.22, a7: 5.32, a9: 5.33, a11: 6.92, a12: 5.38, a14: 5.59, a17: 8.1, a18: 4.64 };
const URUT = Object.keys(T).filter(k => k !== 'akhir');
const R = k => { const i = URUT.indexOf(k), nx = i + 1 < URUT.length ? T[URUT[i + 1]] : T.akhir; return LAMA[k] / (nx - T[k]); };
const VS = (k, i) => VD.pos[k][0] + ((VD.sub[k] || [0])[i] || 0);
/* gerak mulut dari amplop suara VO (15 fps, patah-patah ala kartun) */
const mulut = (t, c) => { const a = VD.amp[c]; const f = Math.floor(t * 15) * 2; return clamp(((a[f] || 0) + (a[f + 1] || 0)) * .7, 0, 1); };

/* ---------- barisan karyawan (adegan 3, 10, 11, 14) ---------- */
const BARIS = { y: 1470, s: .95, wati: 140, sari: 340, rina: 540, dika: 740, ox: 935, oy: 1830, os: 1.3 };
function barisan(t, ek, opsi = {}) {
  interior({ menit: opsi.menit ?? 2, jamKe: opsi.jamKe ?? 8 });
  for (const id of ['wati', 'sari', 'rina', 'dika']) {
    const e = ek[id] || {};
    tokoh(id, Object.assign({ x: BARIS[id], y: BARIS.y, s: BARIS.s, t, pose: 'remas' }, e));
  }
  if (opsi.owner !== false) tokoh('owner', Object.assign({ x: BARIS.ox, y: BARIS.oy, s: BARIS.os, t, pose: 'lipat' }, ek.owner || {}));
}
const kp = id => id === 'owner' ? kepala('owner', BARIS.ox, BARIS.oy, BARIS.os) : kepala(id, BARIS[id], BARIS.y, BARIS.s);

/* =================== ADEGAN 1 · slip gaji (hook) =================== */
function adegan1(t) {
  const lt = t - T.a1;
  const Q1 = V('narator-02') + 1.2, Q3 = VS('narator-03', 1), Q2 = Q3 - .45;
  interior({});
  X.save(); X.fillStyle = 'rgba(244,232,212,.55)'; X.fillRect(0, 0, W, H); X.restore();
  const z = kf(lt, [[0, 1.18], [1.1, 1.0], [9, 1.06]]) + hentak(lt, Q1 + .4, .1) + hentak(lt, Q3, .16, .1, .8);
  const gt = lt > Q3 && lt < Q3 + .75 ? 9 : 0;
  X.save(); kamera(540 + nz(lt * 25, 1) * gt, 1010 + nz(lt * 25, 2) * gt, z, -.015);
  /* Sari mengintip dari balik slip */
  const kaget = lt > Q1 + .4, sangat = lt > Q3;
  tokoh('sari', {
    x: 540, y: 1330, s: 1.7, t, kaki: false, tanpaBayang: true, pose: [[-170, -330], [170, -330]],
    e: sangat ? { mata: 'berkaca', alis: 'cemas', mulut: 'goyang', keringat: 2, lirik: [0, .5] } : kaget ? { mata: 'lebar', alis: 'naik', keringat: 1, lirik: [0, .6] } : { mata: 'titik', alis: 'datar', lirik: [0, .7] },
  });
  const goyang = sangat ? nz(lt * 20, 4) * 4 : 0;
  slipGaji({
    x: 150, y: 760 + goyang, w: 780, h: 700, rot: -.02,
    isi: (x, y, w) => {
      const nx = x + w / 2, ny = y + 470;
      const k1 = E.out(seg(lt, Q1, Q1 + .4));
      teks('Rp1.500.000', nx, ny, 116, k1 > 0 ? '#9AA0A8' : '#2F8F57', 'center', { stroke: 0 });
      if (k1 > 0) { X.save(); garis([nx - 330, ny + 8, lerp(nx - 330, nx + 330, k1), ny - 8], 14, '#E8453C'); X.restore(); }
      const k2 = seg(lt, Q1 + .4, Q1 + .75);
      if (k2 > 0 && lt < Q3) angka('Rp1.350.000', nx, ny + 125, 92, '#E8453C', k2, lt, 0);
      const k3 = seg(lt, Q2, Q3);
      if (lt >= Q2) {
        X.save(); X.globalAlpha = lt < Q3 ? 1 : .35;
        teks('Rp1.350.000', nx, ny + 125, 92, '#E8453C');
        if (k3 > 0) garis([nx - 270, ny + 133, lerp(nx - 270, nx + 270, E.out(k3)), ny + 117], 12, '#E8453C');
        X.restore();
      }
    },
  });
  /* tangan memegang slip */
  for (const [hx, hy] of [[150, 1180], [930, 1150]]) { garis([hx, hy, hx + (hx < 540 ? -60 : 60), 1900], 7); tangan(hx, hy + goyang, 26); }
  X.restore();
  /* angka -600 ribu: hampir dipotong */
  const k4 = seg(lt, Q3, Q3 + .35);
  angka('Rp900.000?!', 540, 1580, 120, '#E8453C', k4, lt, lt < Q3 + .85 ? 6 : 1.5);
  chip('-Rp600.000', 540, 1730, 54, '#E8453C', '#FFFFFF', seg(lt, Q3 + .25, Q3 + .6), -.04);
  /* text overlay hook */
  const k0 = E.back(seg(lt, 0, .35));
  X.save(); X.translate(540, 380); X.scale(lerp(.7, 1, k0), lerp(.7, 1, k0)); X.globalAlpha = clamp(k0 * 3 + .4);
  rr(-490, -150, 990, 300, 40); X.fillStyle = 'rgba(0,0,0,.25)'; X.fill();
  rr(-500, -160, 990, 300, 40); fs('#FFFFFF', 8);
  teks('Gaji 1,5 juta,', 0, -80, 84, INK);
  const s2 = 'hampir dipotong 600 ribu', w2 = lebarTeks(s2, 74);
  const wa = lebarTeks('hampir dipotong ', 74), wb = lebarTeks('600 ribu', 74);
  rr(-48 - w2 / 2 + wa - 12, -16, wb + 24, 84, 18); X.fillStyle = '#FFD84D'; X.fill();
  teks(s2, -48, 26, 74, INK);
  emojiDatar(w2 / 2 - 48 + 52, 22, 40);
  X.restore();
}

/* =================== ADEGAN 2 · tutup shift, uang kurang =================== */
function adegan2(t) {
  const lt = t - T.a2;
  const B1 = V('narator-06') + .45 - T.a2, B2 = V('narator-06') + 1.6 - T.a2;
  const z = kf(lt, [[0, 1.0], [7, 1.14]]) + hentak(lt, B1, .1) + hentak(lt, B2, .14);
  X.save(); kamera(540, 1000 - lt * 8, z);
  interior({ menit: 5 + lt * 2, jamKe: 9 });
  const gerak = Math.sin(lt * 9) * 22;
  const e = lt < B1 ? { mata: 'titik', alis: 'datar', mulut: 'datar', lirik: [0, 1] }
    : lt < B2 ? { mata: 'lebar', alis: 'naik', mulut: 'O', keringat: 1, lirik: [0, .6] }
      : { mata: 'kaget', alis: 'cemas', mulut: 'goyang', keringat: 2 };
  tokoh('sari', { x: 430, y: 1560, s: 1.5, t, e, pose: lt < B1 ? [[-40 + gerak, -232], [55 - gerak * .5, -240]] : 'remas' });
  mejaKasir({ laci: 1, uang: 6, layar: '21:05' });
  X.restore();
  malam(.5, 300, 300);
  angka('-Rp50.000', 760, 620, 96, '#E8453C', seg(lt, B1, B1 + .3), lt, lt < B1 + .6 ? 5 : 1);
  angka('-Rp100.000', 470, 470, 128, '#E8453C', seg(lt, B2, B2 + .3), lt, lt < B2 + .6 ? 7 : 1.5);
  if (lt > B2) vinyet(.35 * seg(lt, B2, B2 + .4), '120,0,0');
}

/* =================== ADEGAN 3 · owner: tanggung bareng =================== */
function adegan3(t) {
  const lt = t - T.a3;
  const z = kf(lt, [[0, 1.0], [7.5, 1.1]]);
  X.save(); kamera(kf(lt, [[0, 540], [7.5, 600]]), 1080, z);
  const sedih = { mata: 'titik', alis: 'cemas', mulut: 'cemberut', lirik: [.4, .3] };
  barisan(t, {
    wati: { e: { mata: 'titik', alis: 'datar', mulut: 'kecil', lirik: [.6, 0] } },
    sari: { e: Object.assign({}, sedih, { keringat: 1 }) },
    rina: { e: sedih }, dika: { e: Object.assign({}, sedih, { mulut: 'datar' }) },
    owner: { e: { mata: 'sinis', alis: 'marah', mulut: 'datar', lirik: [-1, 0], bicara: mulut(t, 'owner') } },
  });
  X.restore();
  balon({ x: 70, y: 240, w: 940, teks: 'Kurang lagi ya? Seperti perjanjian awal kita, tanggung bareng ya. Semua yang jaga shift ganti.', nama: 'Owner', warna: CH.owner.tag, ekor: [880, 690], size: 54 }, muncul(t, V('owner-01') - .2, T.a4 + .1));
}

/* =================== ADEGAN 4 · Mbak Wati menenangkan =================== */
function adegan4(t) {
  const lt = t - T.a4;
  const S4 = V('wati-01') + 1.0 - T.a4;
  const z = kf(lt, [[0, 1.0], [8, 1.1], [14.6, 1.16]]);
  X.save(); kamera(kf(lt, [[0, 540], [8, 560]]), kf(lt, [[0, 1000], [8, 960]]), z);
  interior({});
  const sw = 1.45 * CH.wati.h, tx = (370 + 1.45 * 58 - 710) / sw, ty = (1560 - 1.45 * 318 - 1560) / sw;
  const tepuk = lt > .3 && lt < 3.6 ? Math.abs(Math.sin(lt * 8)) * 10 : 0;
  const sariE = lt < S4 ? { mata: 'titik', alis: 'cemas', mulut: 'cemberut', lirik: [-.3, .8], murung: kf(lt, [[0, .8], [S4 - .5, .8], [S4, 0]]) }
    : { mata: 'titik', alis: 'cemas', mulut: 'kecil', lirik: [.8, -.2], pipi: .4 };
  tokoh('sari', { x: 370, y: 1560, s: 1.45, t, e: sariE, kepalaDY: kf(lt, [[0, 8], [S4 - .4, 8], [S4, 0]]), miring: kf(lt, [[0, .06], [S4 - .4, .06], [S4, -.04]]) });
  tokoh('wati', {
    x: 710, y: 1560, s: 1.45, t, miring: -.07,
    e: { mata: 'senang', alis: 'naik', mulut: 'lebar', pipi: .7, bicara: mulut(t, 'wati') },
    pose: [[tx, ty - 8 + tepuk], [82, -142]],
  });
  mejaKasir({});
  /* hati & kilau kehangatan */
  for (let i = 0; i < 4; i++) {
    const a = T.a4 + .4 + i * .7, k = seg(t, a, a + 2.2);
    if (k > 0 && k < 1) { X.save(); X.globalAlpha = Math.sin(k * P); hati(560 + Math.sin(i * 2.3) * 60, 880 - k * 260, .9 + i * .1); X.restore(); }
  }
  kilau(860, 700, 22, t); kilau(250, 760, 16, t + 1);
  X.restore();
  /* lencana senior */
  const kb = seg(t, V('narator-08'), V('narator-08') + .4) * (1 - seg(t, VE('narator-08') + .2, VE('narator-08') + .5));
  if (kb > 0) {
    chip('Senior · 5 tahun', 760, 600, 46, '#F5C84A', INK, kb, .04);
    X.save(); X.globalAlpha = clamp(kb * 3); bintang(560, 590, 26, '#FFFFFF', 4); X.restore();
  }
  balon({ x: 70, y: 420, w: 940, teks: 'Sabar, Sar. Namanya kerja di apotek, ya begini.', nama: 'Mbak Wati', warna: CH.wati.tag, ekor: [700, 760], size: 56 }, muncul(t, V('wati-01') - .2, T.a5));
}

/* =================== ADEGAN 5 · kalender, -600 ribu, owner curiga =================== */
function kalender(t, lt) {
  X.fillStyle = '#F4E8D4'; X.fillRect(0, 0, W, H);
  const g = X.createRadialGradient(540, 900, 100, 540, 900, 1100); g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(200,170,130,.5)'); X.fillStyle = g; X.fillRect(0, 0, W, H);
  const prog = E.in(seg(lt, 0, 2.9)), hari = Math.min(31, 1 + Math.floor(prog * 30));
  const flip = (prog * 30) % 1;
  const z = 1 + hentak(lt, 2.95, .14) + lt * .02;
  X.save(); kamera(540, 900, z, nz(lt * 3) * .01);
  const cx = 540, cy = 860, w = 620, h = 640;
  rr(cx - w / 2 + 12, cy - h / 2 + 16, w, h, 30); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  rr(cx - w / 2, cy - h / 2, w, h, 30); fs('#FFFFFF', 8);
  X.save(); rr(cx - w / 2, cy - h / 2, w, 150, 30); X.clip(); X.fillStyle = '#E8453C'; X.fillRect(cx - w / 2, cy - h / 2, w, 150); X.restore();
  garis([cx - w / 2, cy - h / 2 + 150, cx + w / 2, cy - h / 2 + 150], 7);
  teks('OKTOBER', cx, cy - h / 2 + 80, 70, '#FFFFFF');
  for (const rx of [-180, 0, 180]) { rr(cx + rx - 14, cy - h / 2 - 40, 28, 76, 14); fs('#9AA3AE', 5); }
  teks(String(hari), cx, cy + 90, 300, INK);
  /* halaman yang sedang terbalik */
  if (hari < 31) {
    const sy = Math.cos(flip * P);
    X.save(); X.translate(cx, cy - h / 2 + 150); X.scale(1, sy);
    rr(-w / 2, 0, w, h - 150, 24); fs(sy > 0 ? '#FFFFFF' : '#EDEDED', 7);
    if (sy > .2) teks(String(Math.max(1, hari - 1)), 0, 240, 300, INK);
    X.restore();
  }
  X.restore();
  const v = Math.round(lerp(50000, 600000, prog) / 50000) * 50000;
  const besar = lt > 2.95;
  angka('-' + rupiah(besar ? 600000 : v), 540, 1430, besar ? 150 : lerp(80, 120, prog), '#E8453C', 1, lt, besar ? (lt < 3.3 ? 9 : 2) : 1);
  chip('kurang', 540, 1600, 50, INK, '#FFFFFF', seg(lt, .2, .5));
  if (besar) vinyet(.4, '140,0,0');
}
function adegan5b(t, lt) {
  const z = kf(lt, [[0, 1.0], [4, 1.12]]);
  X.save(); kamera(540, 1050, z);
  interior({});
  tokoh('owner', { x: 300, y: 1760, s: 1.55, t, pose: 'lipat', e: { mata: 'sinis', alis: 'marah', mulut: 'datar', lirik: [1, .2] } });
  tokoh('sari', { x: 790, y: 1730, s: 1.35, t, pose: 'remas', kepalaDY: 16, miring: .12, e: { mata: 'titik', alis: 'cemas', mulut: 'goyang', lirik: [0, 1], murung: 1, keringat: 2 } });
  /* tatapan tajam */
  const [ox, oy] = kepala('owner', 300, 1760, 1.55), [sx, sy] = kepala('sari', 790, 1730, 1.35);
  const k = E.out(seg(lt, .3, .7));
  for (const d of [-44, 44]) {
    X.save(); X.globalAlpha = .85;
    const x0 = ox + d * .9, y0 = oy, x1 = lerp(x0, sx - 40, k), y1 = lerp(y0, sy + 10 + d * .2, k);
    X.beginPath(); X.moveTo(x0, y0);
    for (let i = 1; i <= 8; i++) { const q = i / 8; X.lineTo(lerp(x0, x1, q), lerp(y0, y1, q) + (i % 2 ? -12 : 12)); }
    X.lineWidth = 10; X.strokeStyle = '#E8453C'; X.lineJoin = 'round'; X.stroke(); X.restore();
  }
  X.restore();
  vinyet(.5, '60,0,20');
}
function adegan5(t) {
  const lt = t - T.a5, pisah = V('narator-10') - .25 - T.a5;
  const kl = lt * 4.41 / pisah;
  if (lt < pisah) { kalender(t, kl); return; }
  const k = E.io(seg(lt, pisah, pisah + .28));
  if (k < 1) { X.save(); X.translate(-W * k, 0); kalender(t, kl); X.restore(); X.save(); X.translate(W * (1 - k), 0); adegan5b(t, lt - pisah); X.restore(); }
  else adegan5b(t, lt - pisah);
}

/* =================== ADEGAN 6 · notifikasi ulasan → halaman ulasan ala peta =================== */
const SANS = "'Liberation Sans', Arial, Helvetica, sans-serif";
function tf(s, x, y, size, color = '#202124', align = 'left', w = 400) {
  X.font = `${w} ${size}px ${SANS}`; X.textAlign = align; X.textBaseline = 'middle'; X.fillStyle = color; X.fillText(s, x, y);
  return X.measureText(s).width;
}
/* baris teks dengan kata tebal: [['teks biasa',0],['tebal',1]] */
function tfKaya(parts, x, y, size, color = '#202124') { let cx = x; for (const [s, b] of parts) cx += tf(s, cx, y, size, color, 'left', b ? 700 : 400); }
function bintangBaris(x, y, r, n, gap, isi = '#F4B400', kosong = '#DADCE0') { for (let i = 0; i < 5; i++) bintang(x + i * gap, y, r, i < n ? isi : kosong, 0); }
function ikonKotak(x, y, gambar) { rr(x, y, 96, 96, 24); X.fillStyle = '#E8F0FE'; X.fill(); gambar(x + 48, y + 48); }
/* satu halaman ulasan, ukuran penuh 1080x1920. kB = 0..1 ulasan baru masuk */
function halamanUlasan(t, kB, sorot) {
  X.fillStyle = '#FFFFFF'; X.fillRect(0, 0, W, H);
  const x0 = 60;
  /* bar status */
  tf('21:47', x0, 70, 40, '#202124', 'left', 400);
  rr(930, 56, 70, 30, 7); X.lineWidth = 3; X.strokeStyle = '#202124'; X.stroke(); X.fillStyle = '#202124'; X.fillRect(936, 62, 44, 18);
  /* kepala */
  tf('Apotek Sehat', x0, 175, 62, '#202124', 'left', 400);
  const jml = kB > .5 ? 117 : 116, nilai = kB > .5 ? '3,9' : '4,0';
  let cx = x0 + tf(nilai + ' ', x0, 250, 38, '#5F6368');
  bintang(cx + 16, 248, 19, '#F4B400', 0); cx += 44;
  tf(`(${jml})  ·  Apotek  ·  `, cx, 250, 38, '#5F6368');
  cx += X.measureText(`(${jml})  ·  Apotek  ·  `).width; tf('Buka', cx, 250, 38, '#188038');
  X.fillStyle = '#E8EAED'; X.fillRect(0, 300, W, 3);
  /* alamat */
  ikonKotak(x0, 340, (ix, iy) => { X.beginPath(); X.arc(ix, iy - 8, 20, P * .85, P * 2.15); X.lineTo(ix, iy + 28); X.closePath(); X.fillStyle = '#1A73E8'; X.fill(); circ(ix, iy - 8, 8); X.fillStyle = '#E8F0FE'; X.fill(); });
  tf('Jl. Melati No. 12, Kec. Sukamaju', x0 + 130, 370, 38); tf('Kota Harapan  ·  350 m', x0 + 130, 420, 38, '#5F6368');
  X.fillStyle = '#E8EAED'; X.fillRect(0, 475, W, 3);
  /* baris rating */
  ikonKotak(x0, 510, (ix, iy) => bintang(ix, iy, 28, '#1A73E8', 0));
  cx = x0 + 130 + tf(nilai + '  ', x0 + 130, 558, 40);
  bintangBaris(cx + 22, 556, 20, kB > .5 ? 4 : 4, 44);
  tf(`·  ${jml} Ulasan`, cx + 240, 558, 40);
  garis([1000, 538, 1018, 558, 1000, 578], 5, '#5F6368');
  X.fillStyle = '#E8EAED'; X.fillRect(0, 640, W, 3);
  /* ringkasan */
  tf('Ringkasan ulasan', x0, 720, 54);
  const fr = [1, .13, .14, .02, lerp(.27, .34, E.out(seg(kB, .4, 1)))];
  for (let i = 0; i < 5; i++) {
    const y = 800 + i * 60;
    tf(String(5 - i), x0 + 8, y, 38, '#202124', 'center');
    rr(x0 + 50, y - 12, 560, 24, 12); X.fillStyle = '#E8EAED'; X.fill();
    rr(x0 + 50, y - 12, Math.max(24, 560 * fr[i]), 24, 12); X.fillStyle = '#F4B400'; X.fill();
  }
  tf(nilai, 845, 880, 130, '#202124', 'center');
  bintangBaris(735, 965, 20, 4, 54);
  tf(`(${jml})`, 845, 1020, 40, '#5F6368', 'center');
  /* daftar ulasan */
  const REV = [
    { a: 'R', c: '#12B5CB', q: [['"Pelayanannya ', 0], ['ramah', 1], [', obatnya ', 0], ['lengkap', 1], ['"', 0]], n: 5 },
    { a: 'D', c: '#795548', q: [['"Apoteknya ', 0], ['bersih', 1], [', tempat ', 0], ['parkir', 1], [' luas"', 0]], n: 4 },
    { a: 'S', c: '#7CB342', q: [['"', 0], ['Obat', 1], [' anak ada, ', 0], ['harga', 1], [' standar"', 0]], n: 5 },
  ];
  const hB = 230, kk = E.io(seg(kB, 0, .5)), kAlpha = seg(kB, .45, 1);
  let y = 1110;
  /* ulasan baru (bintang 1) */
  if (kB > 0) {
    X.save(); X.globalAlpha = kAlpha;
    X.translate(0, lerp(-30, 0, E.out(kAlpha)));
    if (sorot > 0) { rr(24, y - 50, W - 48, hB - 20, 26); X.fillStyle = `rgba(253,214,99,${.28 * sorot})`; X.fill(); X.lineWidth = 5; X.strokeStyle = `rgba(242,153,0,${.8 * sorot})`; X.stroke(); }
    circ(x0 + 52, y + 30, 48); X.fillStyle = '#9AA0A6'; X.fill(); tf('A', x0 + 52, y + 32, 50, '#FFFFFF', 'center');
    tfKaya([['"Harganya ', 0], ['mahal', 1], ['! Nggak dikasih', 0]], x0 + 140, y, 44);
    tfKaya([['struk', 1], [' lagi!"', 0]], x0 + 140, y + 58, 44);
    bintangBaris(x0 + 162, y + 122, 22, 1, 50);
    const bw = 120; rr(x0 + 430, y + 100, bw, 46, 23); X.fillStyle = '#D93025'; X.fill(); tf('Baru', x0 + 430 + bw / 2, y + 124, 32, '#FFFFFF', 'center', 700);
    X.restore();
  }
  y += hB * kk;
  for (const r of REV) {
    circ(x0 + 52, y + 30, 48); X.fillStyle = r.c; X.fill(); tf(r.a, x0 + 52, y + 32, 50, '#FFFFFF', 'center');
    tfKaya(r.q, x0 + 140, y + 10, 42);
    bintangBaris(x0 + 162, y + 76, 22, r.n, 50);
    y += 190;
  }
  rr(110, y + 10, 860, 110, 55); X.fillStyle = '#F1F3F4'; X.fill();
  tf('Ulasan lainnya  ›', 540, y + 66, 42, '#202124', 'center', 400);
}
function adegan6(t) {
  const lt = (t - T.a6) * R('a6') - 1.2, ting = .55;
  const kT = E.io(seg(lt, 1.45, 1.85));
  if (kT < 1) {
    const z = kf(lt, [[0, 1.0], [1.45, 1.06]]) + hentak(lt, ting, .06);
    const getar = lt > ting && lt < ting + .6 ? 1 : 0;
    X.save(); kamera(540, 1000, z);
    kamar(t, seg(lt, ting, ting + .2));
    X.save(); X.translate(540, 1030); X.rotate(-.05 + getar * Math.sin(lt * 90) * .025); X.translate(-540, -1030);
    for (const [hx, hy] of [[285, 1260], [795, 1290]]) garis([hx, hy, hx + (hx < 540 ? -40 : 40), 2100], 7);
    hp(290, 560, 500, 960, seg(lt, ting, ting + .15), () => {
      teks('21:47', 540, 760, 130, '#FFFFFF', 'center', { w: 700 });
      teks('Selasa, 14 Oktober', 540, 850, 36, 'rgba(255,255,255,.8)', 'center', { w: 700 });
      const kn = E.back(seg(lt, ting + .1, ting + .45));
      if (kn > 0) {
        X.save(); X.translate(0, lerp(-120, 0, kn));
        const tekan = lt > 1.2 && lt < 1.45 ? .96 : 1;
        X.translate(540, 985); X.scale(tekan, tekan); X.translate(-540, -985);
        rr(320, 920, 440, 130, 26); X.fillStyle = 'rgba(255,255,255,.92)'; X.fill();
        teks('Ulasan baru', 350, 960, 34, INK, 'left');
        bintang(362, 1010, 16, '#F5C42C', 3); for (let i = 1; i < 5; i++) bintang(362 + i * 38, 1010, 16, '#D5D9DF', 3);
        X.restore();
      }
    });
    tangan(285, 1260, 34);
    /* jempol mengetuk notifikasi */
    const kj = E.out(seg(lt, .95, 1.25));
    tangan(lerp(795, 600, kj), lerp(1290, 1000, kj), 34);
    for (let i = 0; i < 3; i++) {
      const k = seg(lt, ting + i * .12, ting + .7 + i * .12);
      if (k > 0 && k < 1) { X.save(); X.globalAlpha = 1 - k; for (const sg of [-1, 1]) { X.beginPath(); X.arc(540, 1030, 520 + k * 120, sg < 0 ? P * .85 : -P * .15, sg < 0 ? P * 1.15 : P * .15); fs(null, 8, '#FFE27A'); } X.restore(); }
    }
    X.restore();
    X.restore();
  }
  if (kT > 0) {
    /* halaman ulasan membesar dari layar HP sampai memenuhi layar */
    const sc = lerp(480 / 1080, 1, kT) * kf(lt, [[1.85, 1], [2.9, 1], [3.6, 1.08], [5, 1.1]]);
    const fy = kf(lt, [[1.85, 960], [2.9, 960], [3.6, 1030], [5, 1040]]);
    X.save(); X.translate(540, lerp(1040, 960, kT)); X.rotate(lerp(-.05, 0, kT)); X.scale(sc, sc); X.translate(-540, -fy);
    if (kT < 1) { rr(-20, -20, W + 40, H + 40, 90); X.fillStyle = '#1A1A1A'; X.fill(); }
    X.save(); rr(0, 0, W, H, kT < 1 ? 70 : 0); X.clip();
    halamanUlasan(t, seg(lt, 2.0, 2.8), seg(lt, 2.4, 2.6) * (.8 + .2 * Math.sin((lt - 2.4) * 6)));
    X.restore(); X.restore();
  }
}
/* =================== ADEGAN 7 · owner kaget membaca ulang =================== */
function adegan7(t) {
  const lt = (t - T.a7) * R('a7');
  const z = kf(lt, [[0, 1.25], [5.3, 1.5]]) + hentak(lt, .1, .14) + hentak(lt, 3.9, .1);
  const [hx, hy] = kepala('owner', 540, 1560, 1.6);
  X.save(); kamera(540, hy + 160, z);
  kamar(t, 1);
  const baca = lt > 1.2 && lt < 3.9;
  const e = baca ? { mata: 'sayu', alis: 'tegas', mulut: 'datar', lirik: [Math.sin(lt * 7) * .8, .9] }
    : lt >= 3.9 ? { mata: 'lebar', alis: 'naik', mulut: 'O', keringat: 1, lirik: [0, .8] }
      : { mata: 'kaget', alis: 'naik', mulut: 'O', lirik: [0, .5] };
  tokoh('owner', {
    x: 540, y: 1560, s: 1.6, t, e, kepalaDY: baca ? 6 : -4, pose: 'hpDua', tanpaBayang: true,
    pegang: () => { rr(-44, -330, 88, 150, 14); fs('#1A1A1A', 5); circ(0, -312, 6); fs('#444', 0); },
  });
  rr(-120, 1320, 1340, 400, 40); fs('#5866A0', 7);
  garis([-100, 1420, 1200, 1400], 5, '#47538A');
  /* cahaya layar di wajah */
  X.save(); X.globalCompositeOperation = 'screen'; const g = X.createRadialGradient(540, hy + 120, 20, 540, hy + 120, 420); g.addColorStop(0, 'rgba(160,200,255,.45)'); g.addColorStop(1, 'rgba(160,200,255,0)'); X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
  seru(hx + 150, hy - 150, seg(lt, .1, .35), 1.2);
  seru(hx - 150, hy - 140, seg(lt, 3.9, 4.15), 1);
  X.restore();
}

/* =================== ADEGAN 8 · owner bertanya ke nenek =================== */
function adegan8(t) {
  const lt = t - T.a8;
  const z = kf(lt, [[0, 1.0], [4, 1.0], [5, 1.1], [16.7, 1.16]]);
  X.save(); kamera(kf(lt, [[0, 600], [5, 560]]), kf(lt, [[0, 1000], [5, 1120]]), z);
  luarApotek(t);
  const telp = lt < 3.9;
  tokoh('owner', {
    x: 740, y: 1700, s: 1.35, t, pose: telp ? 'telinga' : 'diam',
    e: telp ? { mata: 'titik', alis: 'tegas', mulut: 'datar', lirik: [-.4, 0], bicara: bicara(t, T.a8 + .5, T.a8 + 3.6, 2) } : { mata: 'titik', alis: 'naik', mulut: 'datar', lirik: [-.8, .2], bicara: mulut(t, 'owner') },
    pegang: telp ? h => { X.save(); X.translate(h[1][0], h[1][1]); X.rotate(.3); rr(-18, -50, 36, 80, 8); fs('#1A1A1A', 5); X.restore(); } : null,
  });
  if (telp) for (let i = 0; i < 3; i++) { const k = ((lt * 1.2 + i / 3) % 1); X.save(); X.globalAlpha = 1 - k; X.beginPath(); X.arc(740 + 150, 1700 - 600, 30 + k * 60, -P * .4, P * .2); fs(null, 6, '#3E9563'); X.restore(); }
  const nx = kf(lt, [[0, -200], [1.6, -200], [3.6, 330]], E.lin);
  tokoh('nenek', {
    x: nx, y: 1700, s: 1.35, t, tas: 1, langkah: lt > 1.6 && lt < 3.6 ? lt * 9 : 0, condong: .05,
    pose: [[-96, -175], t > V('nenek-01') ? [150, -300 + Math.sin(lt * 3) * 20] : [82, -142]],
    e: { mata: t > V('nenek-01') - .1 && t < V('nenek-01') + .6 ? 'senang' : 'titik', alis: 'naik', mulut: 'senyum', pipi: .5, lirik: [.7, 0], bicara: mulut(t, 'nenek') },
  });
  X.restore();
  balon({ x: 90, y: 330, w: 900, teks: 'Bu, waktu itu yang melayani siapa?', nama: 'Owner', warna: CH.owner.tag, ekor: [780, 640], size: 56 }, muncul(t, V('owner-02') - .2, VE('owner-02') + .25));
  balon({ x: 50, y: 220, w: 980, teks: 'Yang sudah lama itu lho, Bu. Katanya sistemnya lagi rusak, struknya nggak bisa dicetak. Harganya juga naik, katanya dari distributor.', nama: 'Nenek', warna: CH.nenek.tag, ekor: [330, 770], size: 50 }, muncul(t, V('nenek-01') - .2, T.a9));
}

/* =================== ADEGAN 9 · wajah owner berubah serius =================== */
function ikonStruk(x, y, k, t) {
  if (k <= 0) return;
  const sc = lerp(.3, 1, E.back(clamp(k)));
  X.save(); X.translate(x, y + Math.sin(t * 3 + x) * 8); X.scale(sc, sc);
  circ(0, 0, 90); fs('#FFFFFF', 7);
  X.beginPath(); X.moveTo(-34, -50); X.lineTo(34, -50); X.lineTo(34, 46); for (let i = 0; i < 4; i++) { X.lineTo(34 - i * 17 - 8.5, 36); X.lineTo(34 - (i + 1) * 17, 46); } X.closePath(); fs('#F3F3F3', 5);
  for (const yy of [-28, -8, 12]) garis([-20, yy, 20, yy], 4, '#BBB');
  garis([-44, -44, 44, 44], 12, '#E8453C'); garis([44, -44, -44, 44], 12, '#E8453C');
  X.restore();
}
function adegan9(t) {
  const lt = (t - T.a9) * R('a9');
  const serius = lt > 2.68;
  const gelap = E.io(seg(lt, 2.55, 3.05));
  X.fillStyle = '#F4E8D4'; X.fillRect(0, 0, W, H);
  X.fillStyle = `rgba(30,30,50,${gelap * .85})`; X.fillRect(0, 0, W, H);
  garisFokus(540, 1150, t, .18 + gelap * .25, serius ? '#000' : '#9AA3AE');
  const z = kf(lt, [[0, 1.0], [5.3, 1.12]]) + hentak(lt, 2.68, .12);
  X.save(); kamera(540, 1150, z);
  tokoh('owner', {
    x: 540, y: 2420, s: 2.6, t, tanpaBayang: true, kaki: false,
    e: serius ? { mata: 'sinis', alis: 'marah', mulut: 'datar' } : { mata: 'kaget', alis: 'naik', mulut: 'O', lirik: [0, -.3] },
  });
  X.restore();
  ikonStruk(190, 470, seg(lt, .25, .5), t); ikonStruk(540, 330, seg(lt, .6, .85), t); ikonStruk(890, 470, seg(lt, .95, 1.2), t);
  vinyet(.3 + gelap * .3);
}

/* =================== ADEGAN 10 · semua dikumpulkan =================== */
function adegan10(t) {
  const lt = t - T.a10;
  const keluar = E.io(seg(lt, .9, 1.8));
  const z = lerp(2.4, 1.0, keluar), cx = lerp(65, 540, keluar), cy = lerp(520, 1020, keluar);
  const detik = Math.floor(lt * 1) ;
  X.save(); kamera(cx, cy, z);
  const netral = { mata: 'titik', alis: 'datar', mulut: 'datar' };
  barisan(t, {
    wati: { e: { mata: 'titik', alis: 'datar', mulut: 'kecil' } }, sari: { e: Object.assign({ keringat: .8 }, netral, { alis: 'cemas' }) },
    rina: { e: netral }, dika: { e: netral },
    owner: { e: { mata: 'sinis', alis: 'tegas', mulut: 'datar', lirik: [-1, 0], bicara: mulut(t, 'owner') } },
  }, { menit: 0 + detik * .1, jamKe: 8 });
  /* jarum detik */
  const ad = (detik / 60) * P * 2 - P / 2 + 1.2;
  garis([65, 520, 65 + Math.cos(ad) * 50, 520 + Math.sin(ad) * 50], 3, '#E8453C');
  X.restore();
  vinyet(.35);
  balon({ x: 110, y: 300, w: 860, teks: 'Saya sudah tahu siapa orangnya.', nama: 'Owner', warna: CH.owner.tag, ekor: [880, 700], size: 58 }, muncul(t, V('owner-03') - .2, T.a11));
}

/* =================== ADEGAN 11 · tatapan berhenti di Sari =================== */
function adegan11(t) {
  const lt = (t - T.a11) * R('a11');
  const targets = [['dika', 0, .7], ['rina', .7, 1.4], ['sari', 1.4, 9]];
  let gx, gy;
  const gerak = kf(lt, [[0, BARIS.dika], [.6, BARIS.dika], [.9, BARIS.rina], [1.4, BARIS.rina], [1.7, BARIS.sari]]);
  gx = gerak; gy = BARIS.y - 413 * BARIS.s;
  const zoomK = E.io(seg(lt, 1.9, 2.4)) * (1 - E.io(seg(lt, 6.1, 6.6)));
  const z = lerp(1.0, 2.0, zoomK), cx = lerp(540, BARIS.sari + 20, zoomK), cy = lerp(1020, gy + 60, zoomK);
  X.save(); kamera(cx, cy, z);
  const lirikO = (gx - BARIS.ox) / 600;
  const gulp = lt > 2.5 && lt < 6;
  const leher = gulp ? Math.max(0, Math.sin((lt - 2.6) * 5)) : 0;
  barisan(t, {
    wati: { e: { mata: 'titik', alis: 'cemas', mulut: 'datar', lirik: [.5, .3], keringat: .6 } },
    sari: { e: { mata: lt > 1.7 ? 'lebar' : 'titik', alis: 'cemas', mulut: gulp ? 'meringis' : 'datar', keringat: lt > 1.8 ? 2 : .5, lirik: [.6, 0] }, kepalaDY: -leher * 6, getar: lt > 1.8 && lt < 6 ? 2 : 0 },
    rina: { e: { mata: 'titik', alis: 'cemas', mulut: 'datar', lirik: [.6, 0] } },
    dika: { e: { mata: 'titik', alis: 'cemas', mulut: 'datar', lirik: [.6, 0] } },
    owner: { e: { mata: 'sinis', alis: 'marah', mulut: 'datar', lirik: [clamp(lirikO, -1, 0), -.2], bicara: mulut(t, 'owner') } },
  });
  /* garis tatapan owner */
  const [ox, oy] = kp('owner');
  X.save(); X.setLineDash([22, 18]); X.lineDashOffset = -lt * 80; X.globalAlpha = .75 * (1 - zoomK * .6);
  garis([ox - 40, oy, gx + 60, gy + 10], 8, '#E8453C'); X.restore();
  circ(gx, gy, 108 * (1 + Math.sin(lt * 8) * .03)); fs(null, 7, 'rgba(232,69,60,.7)');
  /* teguk ludah: benjolan leher */
  if (leher > 0) { const [sx, sy] = kp('sari'); ell(sx, sy + 86 - leher * 10, 14, 10); fs(CH.sari.skin, 4); }
  X.restore();
  vinyet(.35 + zoomK * .25);
  balon({ x: 60, y: 230, w: 960, teks: 'Saya kasih kesempatan sekarang. Kalau nggak ada yang ngaku, saya terpaksa langsung pecat.', nama: 'Owner', warna: CH.owner.tag, ekor: [960, 700], size: 54 }, muncul(t, T.a11 + .3, T.a12));
}

/* =================== ADEGAN 12 · tangan Wati gemetar =================== */
function adegan12(t) {
  const lt = (t - T.a12) * R('a12');
  const z = kf(lt, [[0, 1.0], [5.4, 1.12]]);
  X.save(); kamera(540, 1060, z, kf(lt, [[0, -.03], [5.4, .03]]));
  X.fillStyle = '#B7A88E'; X.fillRect(-600, -600, 2400, 3200);
  const gem = n => nz(t * 26, n) * 9;
  tokoh('wati', {
    x: 540, y: 1560, s: 3.2, t, kaki: false, tanpaBayang: true,
    pose: [[-34 + gem(1), -152 + gem(2)], [34 + gem(3), -150 + gem(4)]],
    e: { mata: 'titik', alis: 'cemas', mulut: 'goyang' },
    pegang: h => {
      /* kerutan celemek di genggaman */
      for (const [hx, hy] of h) for (const d of [-1, 1]) garis([hx + d * 18, hy - 26, hx + d * 40, hy - 70], 4, HIJAU_G);
    },
  });
  /* tetes keringat jatuh */
  for (let i = 0; i < 5; i++) {
    const p = ((lt * .8 + i * .23) % 1), x = 380 + hsh(i) * 340, y = lerp(250, 1300, E.in(p));
    X.save(); X.globalAlpha = 1 - p * .5; X.beginPath(); X.moveTo(x, y - 34); X.quadraticCurveTo(x - 18, y + 4, x, y + 8); X.quadraticCurveTo(x + 18, y + 4, x, y - 34); fs('#9BDAF7', 5, '#3E97CC'); X.restore();
  }
  X.restore();
  vinyet(.6);
}

/* =================== ADEGAN 13 · Wati mengaku =================== */
function adegan13(t) {
  const lt = t - T.a13;
  const z = kf(lt, [[0, 1.0], [4.1, 1.1]]);
  X.save(); kamera(540, 1150, z);
  interior({});
  X.fillStyle = 'rgba(30,30,60,.35)'; X.fillRect(-600, -600, 2400, 3200);
  tokoh('wati', {
    x: 540, y: 2080, s: 2.4, t, kaki: false, tanpaBayang: true, pose: 'remas', kepalaDY: 14, miring: -.08,
    e: { mata: 'berkaca', alis: 'cemas', mulut: 'goyang', lirik: [0, .6], air: kf(lt, [[0, 0], [.6, .3], [2.5, 1]]), murung: 1, bicara: mulut(t, 'wati') * .6 },
  });
  X.restore();
  vinyet(.5);
  balon({ x: 140, y: 300, w: 800, teks: 'Maaf, bu… saya khilaf.', nama: 'Mbak Wati', warna: CH.wati.tag, ekor: [560, 570], size: 64 }, muncul(t, V('wati-02') - .2, T.a14));
}

/* =================== ADEGAN 14 · semua menoleh kaget =================== */
function adegan14(t) {
  const lt = (t - T.a14) * R('a14');
  const zk = E.io(seg(lt, 1.7, 1.95));
  const [sx, sy] = kp('sari');
  const z = lerp(1.0, 2.1, zk), cx = lerp(540, sx - 40, zk), cy = lerp(1020, sy + 140, zk);
  if (zk > .5) { X.fillStyle = '#F4E8D4'; }
  X.save(); kamera(cx, cy, z);
  const noleh = E.back(seg(lt, .2, .45));
  const kaget = { mata: 'kaget', alis: 'naik', mulut: 'O', lirik: [-1, 0] };
  barisan(t, {
    wati: { e: { mata: 'berkaca', alis: 'cemas', mulut: 'goyang', air: 1, murung: 1, lirik: [0, .6] }, kepalaDY: 14, miring: -.08 },
    sari: { e: Object.assign({}, kaget, { mata: 'lebar' }), miring: -.12 * noleh, kepalaDY: -6 * noleh, pose: lt > .3 ? 'tutupMulut' : 'remas' },
    rina: { e: kaget, miring: -.1 * noleh }, dika: { e: kaget, miring: -.1 * noleh },
    owner: { e: { mata: 'sinis', alis: 'tegas', mulut: 'datar', lirik: [-1, -.3] } },
  });
  for (const id of ['rina', 'dika']) { const [hx, hy] = kp(id); seru(hx + 40, hy - 130, seg(lt, .3, .5), .7); }
  seru(sx + 30, sy - 150, seg(lt, .25, .5), .9);
  X.restore();
  if (zk > 0) garisFokus(540, 1150, t, .3 * zk);
}

/* =================== ADEGAN 15 · kilas balik: iri media sosial =================== */
function postingan(i, x, y, w, h) {
  rr(x, y, w, h, 24); fs('#FFFFFF', 5);
  X.save(); rr(x + 16, y + 70, w - 32, h - 90, 16); X.clip();
  const px = x + 16, py = y + 70, pw = w - 32, ph = h - 90;
  if (i % 3 === 0) {
    X.fillStyle = '#9ED3F2'; X.fillRect(px, py, pw, ph);
    X.fillStyle = '#4E9AD6'; X.fillRect(px, py + ph * .5, pw, ph * .2);
    X.fillStyle = '#F1DCA6'; X.fillRect(px, py + ph * .7, pw, ph * .3);
    circ(px + pw * .8, py + ph * .22, 34); X.fillStyle = '#FFE27A'; X.fill();
    X.save(); X.translate(px + pw * .3, py + ph * .72); garis([0, 0, 0, -150], 6); X.beginPath(); X.arc(0, -150, 90, P, 2 * P); X.closePath(); fs('#EE6E86', 5); X.restore();
    for (const fx of [.55, .68]) { const bx = px + pw * fx, by = py + ph * .88; circ(bx, by - 90, 22); fs('#F5D5B8', 4); garis([bx, by - 68, bx, by - 20], 4); garis([bx - 20, by - 60, bx, by - 50, bx + 20, by - 64], 4); garis([bx, by - 20, bx - 12, by], 4); garis([bx, by - 20, bx + 12, by], 4); }
  } else if (i % 3 === 1) {
    X.fillStyle = '#E9C9A3'; X.fillRect(px, py, pw, ph);
    ell(px + pw * .45, py + ph * .62, 120, 40); fs('#FFFFFF', 5);
    rr(px + pw * .45 - 80, py + ph * .3, 160, 140, 20); fs('#FFFFFF', 5);
    ell(px + pw * .45, py + ph * .3, 80, 22); fs('#B37A4C', 5); hati(px + pw * .45, py + ph * .3, .6, '#F3E3CD');
    rr(px + pw * .75, py + ph * .5, 80, 60, 10); fs('#F4A7B9', 5);
  } else {
    X.fillStyle = '#F6DDE6'; X.fillRect(px, py, pw, ph);
    const cols = ['#EE6E86', '#5A9BE0', '#F5C84A'];
    for (let j = 0; j < 3; j++) { const bx = px + 50 + j * 120, by = py + ph * .3 + (j % 2) * 30; rr(bx, by, 100, 130, 10); fs(cols[j], 5); X.beginPath(); X.arc(bx + 50, by, 26, P, 2 * P); fs(null, 5); }
  }
  X.restore();
  circ(x + 42, y + 36, 20); fs('#D5D9DF', 4); rr(x + 76, y + 26, 160, 20, 10); X.fillStyle = '#D5D9DF'; X.fill();
}
function adegan15(t) {
  const lt = t - T.a15;
  X.fillStyle = '#3B3B3B'; X.fillRect(0, 0, W, H);
  X.fillStyle = '#4A4A4A'; X.fillRect(0, 1500, W, 420);
  const z = kf(lt, [[0, 1.08], [9, 1.0]]);
  X.save(); kamera(540, 980, z);
  hp(240, 470, 600, 980, 1, () => {
    const off = lt * 150;
    for (let i = 0; i < 6; i++) postingan(i, 270, 540 + i * 390 - off, 540, 370);
  });
  tokoh('wati', {
    x: 250, y: 2020, s: 1.45, t, kaki: false, tanpaBayang: true, pose: [[-82, -142], [150, -330]],
    e: { mata: 'sayu', alis: 'cemas', mulut: 'cemberut', lirik: [.8, -.6], bicara: mulut(t, 'wati') * .7 },
  });
  X.restore();
  balon({ x: 50, y: 150, w: 980, teks: 'Teman-teman saya liburan, nongkrong, beli barang baru terus. Saya cuma… pengin kayak mereka.', nama: 'Mbak Wati', warna: CH.wati.tag, ekor: [230, 1450], size: 50 }, muncul(t, V('wati-03') - .2, T.a16));
}

/* =================== ADEGAN 16 · kilas balik: tiga trik =================== */
function trikHarga(t, lt) {
  X.save(); kamera(540, 1040, kf(lt, [[0, 1.0], [4.3, 1.1]]));
  interior({});
  tokoh('wati', { x: 650, y: 1560, s: 1.45, t, pose: [[-230, -420], [82, -142]], e: { mata: 'titik', alis: 'naik', mulut: 'senyum', pipi: .3, lirik: [-.8, .2], bicara: bicara(t, T.a16 + .3, VE('narator-20') + .5, 4) } });
  mejaKasir({ printer: false });
  /* kotak obat di meja */
  rr(330, 1180, 150, 120, 12); fs('#5A9BE0', 6); rr(350, 1210, 110, 30, 6); fs('#FFFFFF', 4);
  tokoh('pak', { x: 240, y: 1920, s: 1.4, t, kaki: false, tanpaBayang: true, e: { mata: 'titik', alis: 'datar', mulut: 'datar', lirik: [.9, -.3] } });
  X.restore();
  /* label harga */
  const h0 = V('narator-20') - T.a16 - 2.43;
  const kn = seg(lt, h0 + 2.8, h0 + 3.1);
  X.save(); X.translate(330, 560); X.rotate(-.06);
  rr(-230, -110, 460, 220, 26); fs('#FFFFFF', 7);
  teks('Rp45.000', 0, -42, 76, kn > 0 ? '#9AA0A8' : INK);
  if (kn > 0) garis([-160, -38, lerp(-160, 160, E.out(kn)), -48], 10, '#E8453C');
  X.restore();
  angka('Rp60.000', 310, 630, 96, '#E8453C', seg(lt, h0 + 3.1, h0 + 3.4), lt, 0);
  const ka = E.back(seg(lt, h0 + 3.2, h0 + 3.5));
  if (ka > 0) { X.save(); X.translate(600, 620 - Math.sin(lt * 5) * 10); X.scale(ka, ka); X.beginPath(); X.moveTo(0, -70); X.lineTo(50, -10); X.lineTo(20, -10); X.lineTo(20, 60); X.lineTo(-20, 60); X.lineTo(-20, -10); X.lineTo(-50, -10); X.closePath(); fs('#E8453C', 6); X.restore(); }
}
function trikStruk(t, lt) {
  X.save(); kamera(540, 1040, kf(lt, [[0, 1.0], [4.3, 1.1]]));
  interior({});
  tokoh('wati', { x: 380, y: 1560, s: 1.45, t, miring: Math.sin(lt * 11) * .1 * (lt > .4 && lt < 3 ? 1 : 0), pose: [[-82, -142], [200, -150]], e: { mata: 'titik', alis: 'cemas', mulut: 'datar', lirik: [.6, .4], bicara: mulut(t, 'wati') } });
  mejaKasir({ kasir: false, lampuMerah: Math.floor(lt * 4) % 2 === 0 });
  tokoh('bu', { x: 830, y: 1930, s: 1.4, t, kaki: false, tanpaBayang: true, e: { mata: 'titik', alis: 'naik', mulut: 'datar', lirik: [-.8, -.2] } });
  const [bx, by] = kepala('bu', 830, 1930, 1.4);
  tanya(bx + 110, by - 140, seg(lt, .9, 1.2), .9);
  X.restore();
  balon({ x: 70, y: 500, w: 560, teks: 'struknya error', nama: 'Mbak Wati', warna: CH.wati.tag, ekor: [380, 730], size: 56 }, muncul(t, V('wati-04') - .2, V('narator-22') - .35));
}
function trikSaku(t, lt) {
  const M = V('narator-25') - (V('narator-22') - .3);
  X.save(); kamera(600, 1040, kf(lt, [[0, 1.0], [4.3, 1.1]]));
  interior({});
  const g2 = V('narator-23') - (V('narator-22') - .3) + .8, u = lt < g2 ? lt * 3.1 / g2 : lt - g2 + 3.1;
  const ambil = u < 2.3 ? E.io(seg(u, .6, 2.2)) : u < 3.0 ? 1 - E.io(seg(u, 2.3, 2.9)) : E.io(seg(u, 3.1, 4.7));
  const hx = lerp(70, 24, ambil), hy = lerp(-250, -175, ambil);
  tokoh('wati', {
    x: 820, y: 1560, s: 1.45, t, pose: [[-82, -142], [hx, hy]],
    e: { mata: 'sinis', alis: 'tegas', mulut: 'licik', lirik: [-1, 0] },
    pegang: h => { if (ambil < .95) { X.save(); X.translate(h[1][0], h[1][1]); X.rotate(-.4); rr(-40, -16, 80, 32, 5); fs('#7FC68E', 4); X.restore(); } },
  });
  mejaKasir({ laci: 1, printer: false });
  tokoh('pak', { x: 150, y: 1940, s: 1.3, t, kaki: false, tanpaBayang: true, e: { mata: 'titik', alis: 'datar', mulut: 'datar', lirik: [.2, -.3] } });
  tokoh('bu', { x: 390, y: 1960, s: 1.3, t, kaki: false, tanpaBayang: true, e: { mata: 'titik', alis: 'datar', mulut: 'datar', lirik: [-.6, 0] } });
  tokoh('mas', { x: 620, y: 1950, s: 1.3, t, kaki: false, tanpaBayang: true, e: { mata: 'titik', alis: 'cemas', mulut: 'datar', lirik: [.3, -.5] }, pose: 'hp' });
  if (ambil > .9) kilau(720, 1030, 24, t);
  X.restore();
  /* kekurangan ditanggung semua karyawan: 600 ribu dibagi 4 */
  for (let i = 0; i < 4; i++) angka('-Rp150.000', [270, 810, 270, 810][i], [330, 330, 470, 470][i], 66, '#E8453C', seg(lt, M + i * .25, M + .3 + i * .25), lt, 1);
}
function adegan16(t) {
  const lt = t - T.a16;
  const bagian = [[0, trikHarga], [V('wati-04') - .35 - T.a16, trikStruk], [V('narator-22') - .3 - T.a16, trikSaku]];
  let idx = 0; for (let i = 0; i < 3; i++) if (lt >= bagian[i][0]) idx = i;
  const a = bagian[idx][0], k = E.io(seg(lt, a, a + .28));
  if (idx > 0 && k < 1) {
    X.save(); X.translate(-W * k, 0); bagian[idx - 1][1](t, lt - bagian[idx - 1][0]); X.restore();
    X.save(); X.translate(W * (1 - k), 0); bagian[idx][1](t, lt - a); X.restore();
  } else bagian[idx][1](t, lt - a);
}

/* =================== ADEGAN 17 · Sari menatap Wati =================== */
function adegan17(t) {
  const lt = (t - T.a17) * R('a17');
  const z = kf(lt, [[0, 1.0], [8.1, 1.24]], E.lin);
  X.save(); kamera(560, 1120, z);
  interior({});
  X.fillStyle = 'rgba(40,50,80,.42)'; X.fillRect(-600, -600, 2400, 3200);
  tokoh('sari', {
    x: 600, y: 2090, s: 2.4, t, kaki: false, tanpaBayang: true, pose: 'remas',
    e: { mata: 'berkaca', alis: 'cemas', mulut: 'datar', lirik: [-.8, 0], air: kf(lt, [[0, 0], [5.0, 0], [6.8, .85]]) },
  });
  X.save(); X.filter = 'blur(14px) brightness(.55)';
  tokoh('wati', { x: -60, y: 2350, s: 2.9, t, kaki: false, tanpaBayang: true, miring: .1, kepalaDY: 20, e: { mata: 'tutup', alis: 'cemas', mulut: 'cemberut' } });
  X.restore();
  X.restore();
  vinyet(.55);
}

/* =================== ADEGAN 18 · gaji utuh =================== */
function adegan18(t) {
  const lt = (t - T.a18) * R('a18');
  interior({});
  X.fillStyle = 'rgba(255,214,150,.35)'; X.fillRect(0, 0, W, H);
  X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha = .5;
  for (let i = 0; i < 5; i++) { X.save(); X.translate(980, -100); X.rotate(.45 + i * .14 + Math.sin(t * .5 + i) * .02); X.fillStyle = 'rgba(255,230,160,.35)'; X.fillRect(-30, 0, 60 + i * 10, 2600); X.restore(); }
  X.restore();
  const z = kf(lt, [[0, 1.12], [4.6, 1.0]]);
  X.save(); kamera(540, 1010, z);
  tokoh('sari', {
    x: 540, y: 1330, s: 1.7, t, kaki: false, tanpaBayang: true, pose: [[-170, -330], [170, -330]],
    e: lt > 2.9 ? { mata: 'senang', alis: 'naik', mulut: 'kecil', pipi: .8 } : { mata: 'titik', alis: 'datar', mulut: 'datar', lirik: [0, .7] },
  });
  slipGaji({
    x: 150, y: 760, w: 780, h: 700, rot: .015, bulan: 'November',
    isi: (x, y, w) => {
      teks('Rp1.500.000', x + w / 2, y + 470, 116, '#2F8F57');
      const k = E.back(seg(lt, 3.0, 3.3));
      if (k > 0) { X.save(); X.translate(x + w - 120, y + 600); X.scale(k, k); X.rotate(-.15); circ(0, 0, 70); fs('rgba(87,178,124,.15)', 8, '#2F8F57'); garis([-32, 0, -8, 26, 36, -26], 14, '#2F8F57'); X.restore(); }
    },
  });
  for (const [hx, hy] of [[150, 1180], [930, 1150]]) { garis([hx, hy, hx + (hx < 540 ? -60 : 60), 1900], 7); tangan(hx, hy, 26); }
  for (let i = 0; i < 6; i++) kilau(120 + i * 170, 640 + (i % 2) * 120 + Math.sin(t * 2 + i) * 20, 18 + (i % 3) * 6, t + i);
  X.restore();
}

/* =================== ADEGAN 19 · end card =================== */
function adegan19(t) {
  const lt = t - T.a19;
  /* latar apotek, kamera mundur pelan */
  X.save(); kamera(540, kf(lt, [[0, 1000], [8.6, 980]]), kf(lt, [[0, 1.1], [8.6, 1.0]]));
  interior({});
  tokoh('rina', { x: 230, y: 1560, s: 1.2, t, e: { mata: 'senang', alis: 'naik', mulut: 'senyum', pipi: .5 } });
  tokoh('dika', { x: 850, y: 1560, s: 1.2, t, e: { mata: 'senang', alis: 'naik', mulut: 'senyum', pipi: .3 } });
  tokoh('sari', { x: 540, y: 1580, s: 1.35, t, pose: [[-82, -142], [175, -520 + Math.sin(lt * 8) * 30]], e: { mata: 'senang', alis: 'naik', mulut: 'lebar', pipi: .7 } });
  mejaKasir({ kasir: false, printer: false });
  for (let i = 0; i < 5; i++) kilau(150 + i * 200, 820 + (i % 2) * 90 + Math.sin(t * 2 + i) * 15, 16 + (i % 3) * 5, t + i);
  X.restore();
  X.fillStyle = 'rgba(255,236,200,.18)'; X.fillRect(0, 0, W, H);
  /* kartu pertanyaan */
  const k1 = seg(lt, .1, .45), k2 = seg(lt, .35, .7);
  const kc = E.back(seg(lt, 0, .4));
  X.save(); X.translate(540, 470); X.scale(lerp(.6, 1, kc), lerp(.6, 1, kc)); X.globalAlpha = clamp(kc * 3);
  rr(-470, -190, 960, 380, 46); X.fillStyle = 'rgba(0,0,0,.22)'; X.fill();
  rr(-480, -200, 960, 380, 46); fs('#FFFFFF', 8);
  X.restore();
  X.save(); X.translate(540, 400); const s1 = lerp(.5, 1, E.back(k1)); X.scale(s1, s1); X.globalAlpha = clamp(k1 * 3);
  teks('Pernah mengalami', 0, 0, 96, INK);
  X.restore();
  X.save(); X.translate(540, 540); const s2 = lerp(.5, 1, E.back(k2)); X.scale(s2, s2); X.globalAlpha = clamp(k2 * 3);
  const lw = lebarTeks('hal serupa?', 124); rr(-lw / 2 - 26, -62, lw + 52, 124, 30); X.fillStyle = '#FFD84D'; X.fill();
  teks('hal serupa?', 0, 6, 124, '#2F8F57');
  X.restore();
  chip('Cerita di kolom komentar ya!', 540, 760, 52, HIJAU, '#FFFFFF', seg(lt, .7, 1.0));
}

/* =================== URUTAN & TRANSISI =================== */
/* masuk: 'potong' = cut, 'geser' = slide cepat, 'kilat' = kilatan putih (masuk/keluar kilas balik) */
const ADEGAN = [
  [T.a1, adegan1, 'potong'], [T.a2, adegan2, 'geser'], [T.a3, adegan3, 'potong'], [T.a4, adegan4, 'geser'],
  [T.a5, adegan5, 'geser'], [T.a6, adegan6, 'potong'], [T.a7, adegan7, 'potong'], [T.a8, adegan8, 'geser'],
  [T.a9, adegan9, 'potong'], [T.a10, adegan10, 'geser'], [T.a11, adegan11, 'potong'], [T.a12, adegan12, 'potong'],
  [T.a13, adegan13, 'potong'], [T.a14, adegan14, 'potong'], [T.a15, adegan15, 'kilat', 'bw'], [T.a16, adegan16, 'geser', 'sepia'],
  [T.a17, adegan17, 'kilat'], [T.a18, adegan18, 'geser'], [T.a19, adegan19, 'geser'],
];
const FILTER = { bw: 'grayscale(1) contrast(1.12) brightness(.95)', sepia: 'sepia(.9) saturate(1.1) contrast(1.05) brightness(.97)' };
const BUF = document.createElement('canvas'); BUF.width = W; BUF.height = H;
const MAIN = CV.getContext('2d');
function gambarAdegan(i, t) {
  const [, fn, , fl] = ADEGAN[i];
  if (!fl) { X.save(); fn(t); X.restore(); return; }
  const prev = X, bx = BUF.getContext('2d');
  bx.setTransform(1, 0, 0, 1, 0, 0); bx.clearRect(0, 0, W, H);
  X = bx; X.save(); fn(t); X.restore(); X = prev;
  X.save(); X.filter = FILTER[fl]; X.drawImage(BUF, 0, 0); X.restore();
  /* bingkai film kilas balik */
  butiran(t, .16); vinyet(.55, fl === 'sepia' ? '60,35,10' : '0,0,0');
  X.save(); X.fillStyle = 'rgba(0,0,0,.85)';
  X.fillRect(0, 0, W, 26); X.fillRect(0, H - 26, W, 26);
  const f = Math.floor(t * 15); if (f % 7 === 0) { X.fillStyle = 'rgba(255,255,255,.25)'; X.fillRect((hsh(f) * W) | 0, 0, 3, H); }
  X.restore();
}
function drawAt(t) {
  t = clamp(t, 0, DUR - 1e-3);
  X = MAIN; X.setTransform(1, 0, 0, 1, 0, 0); X.filter = 'none'; X.globalAlpha = 1; X.globalCompositeOperation = 'source-over';
  X.fillStyle = '#000'; X.fillRect(0, 0, W, H);
  let i = 0; for (let j = 0; j < ADEGAN.length; j++) if (t >= ADEGAN[j][0]) i = j;
  const [a, , masuk] = ADEGAN[i];
  const dt = t - a;
  if (masuk === 'geser' && i > 0 && dt < .3) {
    const k = E.io(dt / .3);
    X.save(); X.translate(-W * k, 0); gambarAdegan(i - 1, t); X.restore();
    X.save(); X.translate(W * (1 - k), 0); gambarAdegan(i, t); X.restore();
    /* garis kecepatan */
    X.save(); X.globalAlpha = Math.sin(k * P) * .5; X.fillStyle = '#FFFFFF';
    for (let n = 0; n < 14; n++) X.fillRect(0, hsh(n + i * 20) * H, W, 4 + hsh(n) * 8); X.restore();
  } else gambarAdegan(i, t);
  if (masuk === 'kilat') kilat(1 - seg(dt, 0, .35));
}
window.drawAt = drawAt; window.DUR = DUR;
window.READY = Promise.all([document.fonts.load('800 60px Baloo'), document.fonts.load('700 60px Baloo')]).then(() => document.fonts.ready);
