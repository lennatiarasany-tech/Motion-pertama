'use strict';
/* =====================================================================
   UANG KASIR SELALU KURANG · alat gambar, karakter, latar, efek
   Aturan: semua gambar adalah fungsi dari waktu t (detik). Tidak ada
   Date/random tanpa benih, supaya render MP4 sama dengan pratinjau.
   ===================================================================== */
const W = 1080, H = 1920, P = Math.PI, INK = '#222222';
const CV = document.getElementById('c');
let X = CV.getContext('2d');

/* ---------- 1. matematika ---------- */
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  out: k => 1 - Math.pow(1 - k, 3),
  in: k => k * k * k,
  back: k => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); },
  el: k => k <= 0 ? 0 : k >= 1 ? 1 : Math.pow(2, -9 * k) * Math.sin((k * 9 - .75) * 2.094) + 1,
};
const nz = (t, s = 0) => Math.sin(t * 1.31 + s * 7.13) * .5 + Math.sin(t * 2.71 + s * 3.37) * .3 + Math.sin(t * .613 + s * 1.71) * .2;
const hsh = n => { const s = Math.sin(n * 127.1 + 31.7) * 43758.5453; return s - Math.floor(s); };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* nilai kunci: kf(t, [[t0,v0],[t1,v1],...], easing) */
function kf(t, keys, ease = E.io) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const k = ease(seg(t, keys[i - 1][0], keys[i][0])); return lerp(keys[i - 1][1], keys[i][1], k); }
  }
  return keys[keys.length - 1][1];
}
/* pilih nilai diskret berdasarkan waktu: pick(t, [[0,'a'],[2,'b']]) */
function pick(t, keys) { let v = keys[0][1]; for (const [a, b] of keys) if (t >= a) v = b; return v; }
const rupiah = n => 'Rp' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/* ---------- 2. bentuk dasar ---------- */
function rr(x, y, w, h, r) { X.beginPath(); X.roundRect(x, y, w, h, r); }
function circ(x, y, r) { X.beginPath(); X.arc(x, y, r, 0, P * 2); }
function ell(x, y, rx, ry, rot = 0) { X.beginPath(); X.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, P * 2); }
function fs(fill, lw = 6, stroke = INK) {
  if (fill) { X.fillStyle = fill; X.fill(); }
  if (lw) { X.lineWidth = lw; X.strokeStyle = stroke; X.lineJoin = 'round'; X.lineCap = 'round'; X.stroke(); }
}
function garis(pts, lw = 6, c = INK) {
  X.beginPath(); X.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) X.lineTo(pts[i], pts[i + 1]);
  X.lineWidth = lw; X.strokeStyle = c; X.lineCap = 'round'; X.lineJoin = 'round'; X.stroke();
}
function teks(s, x, y, size, color = INK, align = 'center', o = {}) {
  X.font = `${o.w || 800} ${size}px Baloo, sans-serif`; X.textAlign = align; X.textBaseline = 'middle';
  if (o.stroke) { X.lineWidth = o.stroke; X.strokeStyle = o.sc || INK; X.lineJoin = 'round'; X.strokeText(s, x, y); }
  X.fillStyle = color; X.fillText(s, x, y);
}
function lebarTeks(s, size, w = 800) { X.font = `${w} ${size}px Baloo, sans-serif`; return X.measureText(s).width; }
function bungkus(s, maxW, size) {
  const words = s.split(' '), lines = []; let cur = '';
  for (const w of words) { const tt = cur ? cur + ' ' + w : w; if (lebarTeks(tt, size) > maxW && cur) { lines.push(cur); cur = w; } else cur = tt; }
  if (cur) lines.push(cur); return lines;
}
/* bintang 5 sudut */
function bintang(x, y, r, fill, lw = 4) {
  X.beginPath();
  for (let i = 0; i < 10; i++) { const a = -P / 2 + i * P / 5, rr_ = i % 2 ? r * .45 : r; X.lineTo(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_); }
  X.closePath(); fs(fill, lw);
}
/* emoji wajah datar 😶 digambar sendiri (tanpa font emoji) */
function emojiDatar(x, y, r) {
  circ(x, y, r); fs('#FFD34D', r * .1);
  ell(x - r * .33, y - r * .1, r * .1, r * .15); fs(INK, 0);
  ell(x + r * .33, y - r * .1, r * .1, r * .15); fs(INK, 0);
}

/* ---------- 3. KARAKTER ---------- */
/* Proporsi seri: kepala bulat besar bergaris tebal, badan bentuk sederhana,
   kaki garis, telapak oval hitam, tangan bulatan putih. Titik (0,0) = kaki. */
const HIJAU = '#57B27C', HIJAU_G = '#3E9563', NAVY = '#36426E';
const CH = {
  sari:  { nama: 'Sari', skin: '#F5D5B8', hair: '#8B5A34', hs: 'bob', kacamata: 1, top: '#FFFFFF', apron: HIJAU, apronD: HIJAU_G, pants: NAVY, ph: 0, tag: '#3E8FD6' },
  wati:  { nama: 'Mbak Wati', skin: '#EDC6A3', hair: '#4A3226', hs: 'cepol', top: '#E9B7C9', apron: HIJAU, apronD: HIJAU_G, pants: NAVY, ph: 1.3, tua: 1, h: 1.04, tag: '#E2803F' },
  owner: { nama: 'Owner', skin: '#F5D5B8', hair: '#1E1E26', hs: 'ownerBun', jas: 1, top: '#FFFFFF', inner: HIJAU, pants: NAVY, ph: 2.1, h: 1.03, tag: '#E5527A' },
  nenek: { nama: 'Nenek', skin: '#EBC4A0', hair: '#F3F3F3', hs: 'nenek', dress: '#9A6A92', ph: .7, tua: 2, h: .92, tag: '#8E62C2' },
  dika:  { nama: 'Dika', skin: '#E9BE97', hair: '#2A2420', hs: 'pendek', top: '#BFD9F2', apron: HIJAU, apronD: HIJAU_G, pants: NAVY, ph: 3.3 },
  rina:  { nama: 'Rina', skin: '#F2CFAE', hijab: '#8AA9D6', hs: 'hijab', top: '#F3E3B0', apron: HIJAU, apronD: HIJAU_G, pants: NAVY, ph: 4.1, h: .97 },
  pak:   { nama: 'Pembeli', skin: '#E5B990', hair: '#3A3A3A', hs: 'pendek', top: '#E9A35B', pants: '#5B5B5B', ph: 2.7, h: 1.02 },
  bu:    { nama: 'Pembeli', skin: '#F0CBA8', hijab: '#D98BA4', hs: 'hijab', dress: '#C7E3C0', ph: 5.2 },
  mas:   { nama: 'Pembeli', skin: '#DDB08A', hair: '#59402F', hs: 'pendek', top: '#9FC7A2', pants: '#4A4A6A', ph: 6.1, h: .98 },
};

/* posisi kepala di dunia (untuk efek & kamera) */
function kepala(id, x, y, s = 1) { const k = s * (CH[id].h || 1); return [x, y - 413 * k, 80 * k]; }

/* lengan dengan IK dua ruas: target tangan dalam koordinat badan */
function lengan(sx, sy, hx, hy, keluar, L1 = 92, L2 = 92) {
  let dx = hx - sx, dy = hy - sy, d = Math.hypot(dx, dy);
  const maxd = L1 + L2 - 1; if (d > maxd) { hx = sx + dx / d * maxd; hy = sy + dy / d * maxd; dx = hx - sx; dy = hy - sy; d = maxd; }
  d = Math.max(d, 1);
  const a = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1)), base = Math.atan2(dy, dx);
  const e1 = [sx + Math.cos(base + a) * L1, sy + Math.sin(base + a) * L1], e2 = [sx + Math.cos(base - a) * L1, sy + Math.sin(base - a) * L1];
  const el = (e1[0] * keluar > e2[0] * keluar) ? e1 : e2;
  garis([sx, sy, el[0], el[1], hx, hy], 6);
  return [hx, hy];
}
function tangan(x, y, r = 15) { circ(x, y, r); fs('#FFFFFF', 5); }

/* POSE: target tangan kanan (layar kanan) [x,y]; tangan kiri dicerminkan */
const POSE = {
  diam:    [[-82, -142], [82, -142]],
  lipat:   'lipat',
  pinggang:[[-112, -205], [112, -205]],
  remas:   [[-30, -150], [30, -150]],
  hitung:  [[-40, -235], [45, -240]],
  hp:      [[-82, -142], [18, -262]],
  hpDua:   [[-22, -262], [22, -262]],
  telinga: [[-82, -142], [70, -400]],
  tunjuk:  [[-82, -142], [235, -330]],
  tunjukKiri: [[-235, -330], [82, -142]],
  tutupMulut: [[-82, -142], [12, -372]],
  usap:    [[-82, -142], [52, -410]],
  angkat:  [[-170, -390], [170, -390]],
  dada:    [[-82, -142], [-5, -280]],
  lambai:  [[-82, -142], [175, -520]],
  saku:    [[-82, -142], [24, -170]],
};

function rambutBelakang(c) {
  const hs = c.hs;
  if (hs === 'bob') {
    X.beginPath(); X.moveTo(-104, 58); X.lineTo(-104, 0); X.arc(0, 0, 104, P, 2 * P); X.lineTo(104, 58);
    X.quadraticCurveTo(104, 76, 86, 76); X.lineTo(-86, 76); X.quadraticCurveTo(-104, 76, -104, 58); X.closePath(); fs(c.hair);
  } else if (hs === 'cepol') {
    circ(8, -96, 40); fs(c.hair);
    garis([-14, -112, 2, -122], 4, 'rgba(255,255,255,.35)');
  } else if (hs === 'ownerBun') {
    circ(66, -66, 38); fs(c.hair);
  } else if (hs === 'nenek') {
    circ(-4, -90, 32); fs(c.hair);
  } else if (hs === 'hijab') {
    X.beginPath(); X.moveTo(-98, 10); X.arc(0, 0, 100, P * 1.02, P * 1.98); X.lineTo(122, 168); X.quadraticCurveTo(0, 196, -122, 168); X.closePath(); fs(c.hijab);
  }
}
function rambutDepan(c) {
  const hs = c.hs;
  if (hs === 'bob') {
    X.beginPath(); X.arc(0, 0, 86, P * .93, P * 2.07);
    X.quadraticCurveTo(78, -30, 30, -44); X.quadraticCurveTo(-2, -50, -22, -66);
    X.quadraticCurveTo(-46, -30, -84, 20); X.closePath(); fs(c.hair);
    garis([-50, -62, -20, -76], 5, 'rgba(255,255,255,.35)');
  } else if (hs === 'cepol') {
    X.beginPath(); X.arc(0, 0, 85, P * 1.06, P * 1.94);
    X.quadraticCurveTo(50, -48, 0, -50); X.quadraticCurveTo(-50, -48, -82, -20); X.closePath(); fs(c.hair);
    garis([-40, -64, -8, -74, 24, -70], 5, 'rgba(220,220,220,.75)');
  } else if (hs === 'ownerBun') {
    X.beginPath(); X.arc(0, 0, 86, P * .9, P * 2.02);
    X.quadraticCurveTo(70, -36, 32, -48); X.quadraticCurveTo(-30, -58, -58, -24); X.quadraticCurveTo(-74, 0, -84, 26); X.closePath(); fs(c.hair);
    X.beginPath(); X.moveTo(-44, -50); X.quadraticCurveTo(-10, -74, 30, -62); X.lineWidth = 6; X.strokeStyle = 'rgba(255,255,255,.85)'; X.lineCap = 'round'; X.stroke();
  } else if (hs === 'nenek') {
    X.beginPath(); X.arc(0, 0, 85, P * 1.04, P * 1.96);
    X.quadraticCurveTo(40, -46, 0, -44); X.quadraticCurveTo(-44, -46, -82, -22); X.closePath(); fs(c.hair);
    garis([-36, -58, -10, -66], 4, '#C9C9C9'); garis([10, -62, 36, -58], 4, '#C9C9C9');
  } else if (hs === 'pendek') {
    X.beginPath(); X.arc(0, 0, 85, P * 1.02, P * 1.98);
    X.lineTo(62, -40); X.lineTo(44, -52); X.lineTo(26, -40); X.lineTo(8, -54); X.lineTo(-12, -42); X.lineTo(-32, -54); X.lineTo(-52, -40); X.lineTo(-70, -48); X.closePath(); fs(c.hair);
  } else if (hs === 'hijab') {
    X.beginPath(); X.arc(0, 0, 86, P * 1.08, P * 1.92); X.quadraticCurveTo(0, -38, -78, -30); X.closePath(); fs(c.hijab);
  }
}

/* EKSPRESI: {mata, alis, mulut, bicara, lirik:[x,y], pipi, keringat, air, murung} */
function wajah(c, e, t, kedipOK = true) {
  const lx = (e.lirik || [0, 0])[0], ly = (e.lirik || [0, 0])[1];
  const mata = e.mata || 'titik';
  const kedip = kedipOK && mata === 'titik' && ((t + (c.ph || 0) * 1.7) % 3.6) < .11;
  if (e.pipi) { X.globalAlpha = e.pipi; ell(-50, 30, 17, 10); X.fillStyle = '#F29A9A'; X.fill(); ell(50, 30, 17, 10); X.fill(); X.globalAlpha = 1; }
  if (c.tua) {
    garis([-62, -2, -54, 4], 3.5); garis([62, -2, 54, 4], 3.5);
    if (c.tua > 1) { garis([-60, 8, -52, 12], 3.5); garis([60, 8, 52, 12], 3.5); garis([-22, 62, -12, 66], 3.5); }
  }
  for (const sx of [-28, 28]) {
    const sg = Math.sign(sx);
    X.save();
    if (kedip || mata === 'tutup') { X.beginPath(); X.arc(sx, 0, 12, P * .15, P * .85); fs(null, 5); }
    else if (mata === 'senang') { X.beginPath(); X.arc(sx, 10, 13, P * 1.15, P * 1.85); fs(null, 5.5); }
    else if (mata === 'lebar') { circ(sx, 4, 17); fs('#FFFFFF', 4.5); circ(sx + lx * 7, 4 + ly * 6, 7.5); fs(INK, 0); }
    else if (mata === 'kaget') { circ(sx, 4, 17); fs('#FFFFFF', 4.5); circ(sx + lx * 5, 4 + ly * 5, 4.5); fs(INK, 0); }
    else if (mata === 'sayu') { ell(sx + lx * 5, 8 + ly * 3, 7.5, 7); fs(INK, 0); garis([sx - 13, 2, sx + 13, 2], 5); }
    else if (mata === 'sinis') { ell(sx + lx * 5, 6 + ly * 3, 7.5, 6.5); fs(INK, 0); garis([sx - 14, sg < 0 ? -2 : 3, sx + 14, sg < 0 ? 3 : -2], 5); }
    else if (mata === 'berkaca') {
      ell(sx + lx * 4, 6 + ly * 4, 12, 14); fs(INK, 0);
      circ(sx + lx * 4 - 4, 1 + ly * 4, 4.5); fs('#FFFFFF', 0); circ(sx + lx * 4 + 4, 11 + ly * 4, 2.5); fs('#FFFFFF', 0);
      X.beginPath(); X.arc(sx + lx * 4, 8 + ly * 4, 15, P * .15, P * .85); fs(null, 4, '#7EC8F0');
    }
    else if (mata === 'pejam') { garis([sx - 13, 6, sx, 0, sx + 13, 6], 5); }
    else if (mata === 'X') { garis([sx - 11, -6, sx + 11, 12], 5); garis([sx + 11, -6, sx - 11, 12], 5); }
    else { ell(sx + lx * 6, 4 + ly * 5, 7.5, 10); fs(INK, 0); }
    X.restore();
    /* alis */
    const al = e.alis;
    if (al === 'datar') garis([sx - 13, -26, sx + 13, -26], 5);
    else if (al === 'marah') garis([sx - 15 * sg, -18, sx + 13 * sg, -36], 5.5);
    else if (al === 'cemas') garis([sx - 15 * sg, -38, sx + 13 * sg, -22], 5);
    else if (al === 'naik') { X.beginPath(); X.arc(sx, -26, 14, P * 1.2, P * 1.8); fs(null, 5); }
    else if (al === 'tegas') garis([sx - 14 * sg, -22, sx + 13 * sg, -30], 5.5);
  }
  if (c.kacamata) {
    X.save(); for (const sx of [-28, 28]) { circ(sx, 4, 25); X.fillStyle = 'rgba(255,255,255,.12)'; X.fill(); fs(null, 5); }
    garis([-4, 2, 4, 2], 5); garis([-53, 0, -80, -6], 5); garis([53, 0, 80, -6], 5);
    garis([-38, -6, -30, -12], 3, 'rgba(255,255,255,.9)'); garis([18, -6, 26, -12], 3, 'rgba(255,255,255,.9)');
    X.restore();
  }
  /* mulut */
  const m = e.mulut || 'senyum', b = e.bicara || 0;
  if (b > .05 && m !== 'meringis') {
    const o = b;
    X.beginPath(); X.ellipse(0, 40, 14 + o * 3, 3 + o * 12, 0, 0, P * 2); fs('#7A2E33', 4.5);
  } else if (m === 'senyum') { X.beginPath(); X.arc(0, 24, 20, P * .22, P * .78); fs(null, 5); }
  else if (m === 'kecil') { X.beginPath(); X.arc(0, 32, 12, P * .25, P * .75); fs(null, 5); }
  else if (m === 'lebar') {
    X.beginPath(); X.moveTo(-26, 30); X.quadraticCurveTo(0, 74, 26, 30); X.closePath(); fs('#7A2E33', 5);
    X.save(); X.clip(); ell(0, 58, 14, 9); X.fillStyle = '#EE8D8D'; X.fill(); X.restore();
  }
  else if (m === 'datar') garis([-15, 40, 15, 40], 5);
  else if (m === 'cemberut') { X.beginPath(); X.arc(0, 60, 18, P * 1.22, P * 1.78); fs(null, 5); }
  else if (m === 'O') { ell(0, 44, 10, 14); fs('#7A2E33', 4.5); }
  else if (m === 'goyang') garis([-20, 44, -10, 38, 0, 44, 10, 38, 20, 44], 4.5);
  else if (m === 'meringis') { rr(-22, 32, 44, 18, 6); fs('#FFFFFF', 4.5); garis([-22, 41, 22, 41], 3); garis([-7, 32, -7, 50], 3); garis([8, 32, 8, 50], 3); }
  else if (m === 'licik') { X.beginPath(); X.moveTo(-16, 40); X.quadraticCurveTo(6, 46, 20, 30); fs(null, 5); }
  else if (m === 'gigit') { garis([-14, 42, 14, 42], 5); garis([-6, 42, -4, 48], 3); }
  /* air mata */
  if (e.air) {
    X.save(); X.globalAlpha = clamp(e.air);
    for (const sx of [-30, 30]) {
      const len = 30 + 60 * clamp(e.air);
      X.beginPath(); X.moveTo(sx - 5, 20); X.quadraticCurveTo(sx - 8, 20 + len * .6, sx - 2, 20 + len); X.quadraticCurveTo(sx + 6, 20 + len * .6, sx + 5, 20); X.closePath();
      fs('#8ED2F5', 3, '#4BA5D8');
      const dy = ((t * 1.4 + sx) % 1 + 1) % 1; ell(sx, 20 + len + dy * 40, 5, 7); fs('#8ED2F5', 2.5, '#4BA5D8');
    }
    X.restore();
  }
  if (e.murung) {
    X.save(); X.globalAlpha = e.murung * .8;
    for (let i = 0; i < 6; i++) garis([-55 + i * 22, -72 + (i % 2) * 6, -55 + i * 22, -30 + (i % 2) * 6], 4, '#5E6FA8');
    X.restore();
  }
  if (e.keringat) {
    const k = e.keringat, dy = ((t * .9) % 1) * 24;
    X.save(); X.globalAlpha = clamp(k);
    X.beginPath(); X.moveTo(86, -46 + dy); X.quadraticCurveTo(70, -14 + dy, 86, -10 + dy); X.quadraticCurveTo(102, -14 + dy, 86, -46 + dy); fs('#9BDAF7', 4, '#3E97CC');
    if (k > 1) { X.beginPath(); X.moveTo(-92, -30 + dy * .7); X.quadraticCurveTo(-106, -2 + dy * .7, -92, 2 + dy * .7); X.quadraticCurveTo(-78, -2 + dy * .7, -92, -30 + dy * .7); fs('#9BDAF7', 4, '#3E97CC'); }
    X.restore();
  }
}

function badan(c) {
  if (c.dress) {
    X.beginPath(); X.moveTo(-58, -330); X.quadraticCurveTo(-64, -338, -48, -338); X.lineTo(48, -338); X.quadraticCurveTo(64, -338, 58, -330); X.lineTo(90, -70); X.lineTo(-90, -70); X.closePath();
    fs(c.dress);
    X.save(); X.clip(); X.fillStyle = 'rgba(255,255,255,.55)';
    for (let i = 0; i < 14; i++) { circ(-70 + (i * 37) % 140, -300 + i * 17, 5); X.fill(); }
    X.restore();
    X.beginPath(); X.moveTo(-58, -330); X.quadraticCurveTo(-64, -338, -48, -338); X.lineTo(48, -338); X.quadraticCurveTo(64, -338, 58, -330); X.lineTo(90, -70); X.lineTo(-90, -70); X.closePath(); fs(null);
    return;
  }
  const path = () => { X.beginPath(); X.moveTo(-60, -326); X.quadraticCurveTo(-62, -338, -46, -338); X.lineTo(46, -338); X.quadraticCurveTo(62, -338, 60, -326); X.lineTo(72, -108); X.lineTo(-72, -108); X.closePath(); };
  path(); fs(c.top, 0);
  X.save(); path(); X.clip();
  if (c.jas) {
    X.fillStyle = c.inner; X.fillRect(-26, -345, 52, 240);
    X.fillStyle = c.pants; X.fillRect(-100, -146, 200, 50);
  } else {
    X.fillStyle = c.pants; X.fillRect(-100, -142, 200, 50);
  }
  X.restore();
  garis([-71, -144, 71, -144], 5);
  if (c.jas) {
    garis([-26, -338, -26, -146], 5); garis([26, -338, 26, -146], 5);
    garis([-26, -338, -8, -292], 5); garis([26, -338, 8, -292], 5);
    rr(-56, -282, 22, 22, 4); fs(HIJAU, 4);
  } else {
    X.beginPath(); X.moveTo(-26, -338); X.lineTo(0, -310); X.lineTo(26, -338); fs('#FFFFFF', 5);
  }
  path(); fs(null);
  if (c.apron) {
    garis([-28, -338, -44, -292], 14); garis([28, -338, 44, -292], 14);
    garis([-28, -338, -44, -292], 7, c.apron); garis([28, -338, 44, -292], 7, c.apron);
    X.beginPath(); X.moveTo(-46, -294); X.lineTo(46, -294); X.lineTo(54, -205); X.lineTo(58, -118); X.quadraticCurveTo(58, -104, 44, -104); X.lineTo(-44, -104); X.quadraticCurveTo(-58, -104, -58, -118); X.lineTo(-54, -205); X.closePath();
    fs(c.apron);
    rr(-30, -196, 60, 42, 8); fs(c.apronD, 4.5);
    rr(-36, -278, 30, 16, 3); fs('#FFFFFF', 3.5);
  }
}

/* drawChar: o = {x,y,s,t, e:ekspresi, pose:'nama'|[[lx,ly],[rx,ry]], miring, kepalaDY, condong, getar, alpha, tanpaBayang, kaki:true} */
function tokoh(id, o) {
  const c = CH[id], t = o.t || 0, s = (o.s || 1) * (c.h || 1);
  X.save();
  X.translate(o.x + (o.getar ? nz(t * 30, 3) * o.getar : 0), o.y);
  X.scale(s, s);
  if (o.alpha != null) X.globalAlpha = o.alpha;
  if (!o.tanpaBayang) { ell(0, 4, 135, 20); X.fillStyle = 'rgba(0,0,0,.15)'; X.fill(); }
  const hip = c.dress ? -74 : -112;
  if (o.kaki !== false) {
    const lg = o.langkah ? Math.sin(o.langkah) * 14 : 0;
    garis([-24, hip, -26 + lg, -14], 6); garis([24, hip, 26 - lg, -14], 6);
    ell(-34 + lg, -8, 26, 14); fs(INK, 0); ell(34 - lg, -8, 26, 14); fs(INK, 0);
  }
  const napas = Math.sin(t * 2.3 + (c.ph || 0)) * 3;
  X.translate(0, hip); X.rotate(o.condong || 0); X.translate(0, -hip);
  X.translate(0, napas * .5);
  if (c.hs === 'hijab') { X.save(); X.translate(0, -413 + (o.kepalaDY || 0)); X.rotate(o.miring || 0); rambutBelakang(c); X.restore(); }
  badan(c);
  /* tas belanja nenek */
  if (o.tas) {
    const [bx, by] = [-118, -150];
    garis([-96, -175, bx - 4, by - 30], 5); garis([-96, -175, bx + 30, by - 30], 5);
    rr(bx - 30, by - 34, 70, 74, 10); fs('#7FB86A', 5); garis([bx - 18, by - 10, bx + 28, by - 10], 3, '#4C8A3C'); garis([bx - 18, by + 10, bx + 28, by + 10], 3, '#4C8A3C');
  }
  /* lengan */
  let pose = o.pose || 'diam';
  if (typeof pose === 'string') pose = POSE[pose] || POSE.diam;
  const hands = [];
  if (pose === 'lipat') {
    lengan(-58, -318, 46, -238, -1, 84, 84); lengan(58, -318, -46, -248, 1, 84, 84);
    garis([-74, -250, 40, -238], 6); garis([74, -258, -40, -248], 6);
    tangan(46, -238); tangan(-46, -248);
  } else {
    const L = pose[0], R = pose[1];
    const lh = lengan(-58, -318, L[0], L[1], -1), rh = lengan(58, -318, R[0], R[1], 1);
    hands.push(lh, rh);
  }
  /* kepala */
  X.save(); X.translate(0, -413 + (o.kepalaDY || 0)); X.rotate(o.miring || 0);
  if (c.hs !== 'hijab') rambutBelakang(c);
  circ(0, 0, 80); fs(c.skin);
  rambutDepan(c);
  wajah(c, o.e || {}, t, o.kedip !== false);
  X.restore();
  /* tangan digambar paling depan */
  if (hands.length) { tangan(hands[0][0], hands[0][1]); tangan(hands[1][0], hands[1][1]); }
  if (o.pegang) o.pegang(hands, s);
  X.restore();
  return hands;
}

/* mulut bicara (tanpa VO, gerak berirama deterministik) */
const bicara = (t, a, b, sd = 0) => (t < a || t > b) ? 0 : clamp(Math.abs(Math.sin(t * 13 + sd)) * .8 + Math.sin(t * 5.3 + sd) * .25, 0, 1) * (seg(t, a, a + .1)) * (1 - seg(t, b - .1, b));

/* ---------- 4. BALON DIALOG ---------- */
function balon(o, k) {
  if (k <= 0) return;
  const size = o.size || 54, pad = 38, lh = size * 1.14;
  const lines = bungkus(o.teks, o.w - pad * 2, size);
  const h = lines.length * lh + pad * 1.35 + (o.nama ? 10 : 0);
  const cx = o.x + o.w / 2, cy = o.y + h / 2, sc = lerp(.6, 1, E.back(clamp(k)));
  X.save(); X.globalAlpha = clamp(k * 4); X.translate(cx, cy); X.scale(sc, sc); X.translate(-cx, -cy);
  rr(o.x + 9, o.y + 12, o.w, h, 42); X.fillStyle = 'rgba(0,0,0,.2)'; X.fill();
  let tail = null;
  if (o.ekor) {
    const [tx, ty] = o.ekor, bawah = ty > o.y + h / 2;
    const bx = clamp(tx, o.x + 80, o.x + o.w - 80), by = bawah ? o.y + h : o.y;
    tail = [bx, by, tx, ty, bawah];
  }
  rr(o.x, o.y, o.w, h, 42); fs('#FFFFFF', 7);
  if (tail) {
    const [bx, by, tx, ty, bawah] = tail, d = bawah ? -10 : 10;
    X.beginPath(); X.moveTo(bx - 30, by + d); X.lineTo(tx, ty); X.lineTo(bx + 30, by + d); X.closePath(); X.fillStyle = '#FFFFFF'; X.fill();
    garis([bx - 30, by, tx, ty, bx + 30, by], 7);
    X.fillStyle = '#FFFFFF'; X.fillRect(bx - 25, by - 6, 50, 12);
  }
  const ty0 = o.y + pad * .72 + (o.nama ? 10 : 0);
  lines.forEach((ln, i) => teks(ln, o.x + pad, ty0 + lh * (i + .5), size, INK, 'left'));
  if (o.nama) {
    const nw = lebarTeks(o.nama, 38) + 44;
    rr(o.x + 34, o.y - 30, nw, 56, 28); fs(o.warna || '#E5527A', 5.5);
    teks(o.nama, o.x + 34 + nw / 2, o.y - 1, 38, '#FFFFFF');
  }
  X.restore();
}
const muncul = (t, a, b, fadeIn = .35, fadeOut = .2) => t < a || t > b ? 0 : Math.min(seg(t, a, a + fadeIn), 1 - seg(t, b - fadeOut, b));

/* chip teks overlay */
function chip(s, x, y, size, bg, fg = '#FFFFFF', k = 1, rot = 0) {
  if (k <= 0) return;
  const w = lebarTeks(s, size) + size * 1.1, h = size * 1.45, sc = lerp(.4, 1, E.back(clamp(k)));
  X.save(); X.translate(x, y); X.rotate(rot); X.scale(sc, sc); X.globalAlpha = clamp(k * 4);
  rr(-w / 2 + 7, -h / 2 + 9, w, h, h / 2); X.fillStyle = 'rgba(0,0,0,.22)'; X.fill();
  rr(-w / 2, -h / 2, w, h, h / 2); fs(bg, 6);
  teks(s, 0, 3, size, fg);
  X.restore();
}
/* angka besar dengan goyang */
function angka(s, x, y, size, color, k = 1, t = 0, getar = 0) {
  if (k <= 0) return;
  const sc = lerp(.3, 1, E.back(clamp(k)));
  X.save(); X.translate(x + nz(t * 40, 1) * getar, y + nz(t * 40, 2) * getar); X.scale(sc, sc); X.globalAlpha = clamp(k * 4);
  teks(s, 6, 8, size, 'rgba(0,0,0,.25)', 'center', { stroke: size * .2, sc: 'rgba(0,0,0,.25)' });
  teks(s, 0, 0, size, color, 'center', { stroke: size * .2, sc: '#FFFFFF' });
  teks(s, 0, 0, size, color, 'center', { stroke: 5, sc: INK });
  teks(s, 0, 0, size, color, 'center');
  X.restore();
}

/* ---------- 5. EFEK ---------- */
function seru(x, y, k, s = 1, warna = '#E8453C') {
  if (k <= 0) return;
  const sc = s * lerp(.2, 1, E.back(clamp(k)));
  X.save(); X.translate(x, y); X.scale(sc, sc); X.globalAlpha = clamp(k * 4);
  rr(-13, -78, 26, 68, 12); fs(warna, 5); circ(0, 14, 14); fs(warna, 5);
  for (const a of [-.9, -.35, .35, .9]) { const ca = Math.sin(a), sa = -Math.cos(a); garis([ca * 70 + (a > 0 ? 10 : -10), -30 + sa * 30, ca * 100 + (a > 0 ? 14 : -14), -40 + sa * 48], 6, INK); }
  X.restore();
}
function tanya(x, y, k, s = 1) {
  if (k <= 0) return;
  X.save(); X.translate(x, y); X.scale(s * lerp(.2, 1, E.back(clamp(k))), s * lerp(.2, 1, E.back(clamp(k)))); X.globalAlpha = clamp(k * 4);
  teks('?', 0, 0, 120, '#F5C84A', 'center', { stroke: 10 }); teks('?', 0, 0, 120, '#F5C84A');
  X.restore();
}
function kilau(x, y, r, t, warna = '#FFE27A') {
  const k = .6 + .4 * Math.sin(t * 6 + x);
  X.save(); X.translate(x, y); X.scale(k, k); X.rotate(t * .8);
  X.beginPath(); for (let i = 0; i < 8; i++) { const a = i * P / 4, q = i % 2 ? r * .28 : r; X.lineTo(Math.cos(a) * q, Math.sin(a) * q); } X.closePath(); fs(warna, 3.5);
  X.restore();
}
function hati(x, y, s, warna = '#EE6E86') {
  X.save(); X.translate(x, y); X.scale(s, s);
  X.beginPath(); X.moveTo(0, 18); X.bezierCurveTo(-34, -6, -18, -36, 0, -18); X.bezierCurveTo(18, -36, 34, -6, 0, 18); fs(warna, 4.5);
  X.restore();
}
function garisFokus(cx, cy, t, a = .5, warna = '#000', n = 46) {
  X.save(); X.globalAlpha = a; X.fillStyle = warna;
  const f = Math.floor(t * 12);
  for (let i = 0; i < n; i++) {
    const ang = i / n * P * 2 + hsh(i + f * 7) * .1, r0 = 520 + hsh(i * 3 + f) * 240, r1 = 1500, wd = .012 + hsh(i + 9) * .012;
    X.beginPath(); X.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    X.lineTo(cx + Math.cos(ang - wd) * r1, cy + Math.sin(ang - wd) * r1); X.lineTo(cx + Math.cos(ang + wd) * r1, cy + Math.sin(ang + wd) * r1); X.closePath(); X.fill();
  }
  X.restore();
}
function vinyet(a = .4, warna = '0,0,0') {
  const g = X.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .72);
  g.addColorStop(0, `rgba(${warna},0)`); g.addColorStop(1, `rgba(${warna},${a})`);
  X.fillStyle = g; X.fillRect(0, 0, W, H);
}
function kilat(a) { if (a <= 0) return; X.fillStyle = `rgba(255,255,255,${clamp(a)})`; X.fillRect(0, 0, W, H); }
/* butiran film (dibuat sekali) */
const GRAIN = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'), d = g.createImageData(256, 256), r = rng(11); for (let i = 0; i < d.data.length; i += 4) { const v = r() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } g.putImageData(d, 0, 0); return c; })();
function butiran(t, a = .12) {
  const f = Math.floor(t * 15); X.save(); X.globalAlpha = a; X.globalCompositeOperation = 'overlay';
  X.fillStyle = X.createPattern(GRAIN, 'repeat'); X.translate(-(f * 71) % 256, -(f * 137) % 256); X.fillRect(0, 0, W + 256, H + 256); X.restore();
}

/* ---------- 6. KAMERA ---------- */
function kamera(cx, cy, z, rot = 0) { X.translate(W / 2, H / 2); X.scale(z, z); X.rotate(rot); X.translate(-cx, -cy); }
/* hentakan zoom: 0 → puncak cepat → kembali pelan */
const hentak = (t, a, kuat = .12, durIn = .12, durOut = .6) => t < a ? 0 : t < a + durIn ? kuat * E.out(seg(t, a, a + durIn)) : kuat * (1 - E.io(seg(t, a + durIn, a + durIn + durOut)));

/* ---------- 7. LATAR ---------- */
const KOTAK = ['#EE8FA8', '#5A9BE0', '#F5C84A', '#7BC98F', '#F29A55', '#EE8FA8', '#5A9BE0', '#F5C84A'];
function jam(x, y, r, menit, jamKe) {
  circ(x, y, r); fs('#FFFFFF', 6); circ(x, y, r - 10); fs(null, 2, '#BBB');
  for (let i = 0; i < 12; i++) { const a = i / 12 * P * 2; garis([x + Math.cos(a) * (r - 14), y + Math.sin(a) * (r - 14), x + Math.cos(a) * (r - 22), y + Math.sin(a) * (r - 22)], 4); }
  const am = menit / 60 * P * 2 - P / 2, aj = (jamKe + menit / 60) / 12 * P * 2 - P / 2;
  garis([x, y, x + Math.cos(aj) * r * .45, y + Math.sin(aj) * r * .45], 7);
  garis([x, y, x + Math.cos(am) * r * .7, y + Math.sin(am) * r * .7], 5);
  circ(x, y, 6); fs(INK, 0);
}
function papanApotek(x, y, w, h) {
  rr(x, y, w, h, 22); fs('#FFFFFF', 7);
  const s = h * .62; rr(x + 22, y + (h - s) / 2, s, s, 12); fs(HIJAU, 5);
  X.fillStyle = '#FFF'; X.fillRect(x + 22 + s * .4, y + (h - s) / 2 + s * .18, s * .2, s * .64); X.fillRect(x + 22 + s * .18, y + (h - s) / 2 + s * .4, s * .64, s * .2);
  teks('APOTEK SEHAT', x + 22 + s + (w - s - 22) / 2, y + h / 2 + 4, h * .5, '#3E9563');
}
/* interior apotek: o = {menit, jamKe, laci (0..1 buka), kasir:true, tanpaMeja} */
function interior(o = {}) {
  X.fillStyle = '#F4E8D4'; X.fillRect(-1200, -1200, W + 2400, 2550);
  X.fillStyle = '#E9DBC2'; X.fillRect(-1200, -1200, W + 2400, 150);
  garis([-1200, -50, W + 1200, -50], 6);
  /* lampu gantung */
  for (const lx of [260, 820]) { garis([lx, -50, lx, 70], 4); X.beginPath(); X.moveTo(lx - 50, 120); X.lineTo(lx - 22, 70); X.lineTo(lx + 22, 70); X.lineTo(lx + 50, 120); X.closePath(); fs(HIJAU, 5); }
  papanApotek(250, 170, 580, 110);
  /* rak obat */
  rr(130, 330, 820, 900, 18); fs('#E7CFAF', 7);
  rr(160, 360, 760, 860, 10); fs('#DDEFF8', 5);
  const rows = [560, 760, 960, 1160];
  rows.forEach((ry, ri) => {
    for (let i = 0; i < 9; i++) {
      const bw = 58 + (hsh(i + ri * 9) * 14 | 0), bh = 100 + (hsh(i * 3 + ri) * 50 | 0), bx = 182 + i * 81;
      rr(bx, ry - bh, bw, bh, 9); fs(KOTAK[(i + ri * 3) % KOTAK.length], 5);
      if (hsh(i + ri * 5) > .5) { rr(bx + 10, ry - bh + 22, bw - 20, 16, 5); fs('rgba(255,255,255,.7)', 0); }
    }
    garis([160, ry + 6, 920, ry + 6], 12, '#9AA3AE'); garis([160, ry + 6, 920, ry + 6], 3, '#7E8792');
  });
  /* jam dinding */
  jam(65, 520, 62, o.menit ?? 10, o.jamKe ?? 9);
  /* tanaman pot kanan */
  rr(985, 1140, 80, 90, 10); fs('#D98B5F', 6);
  for (const [a, l] of [[-.5, 120], [0, 150], [.5, 120], [-.25, 140], [.25, 135]]) { X.save(); X.translate(1025, 1145); X.rotate(a); ell(0, -l / 2, 18, l / 2); fs('#6DBE84', 5); X.restore(); }
  /* lantai */
  X.fillStyle = '#DCCDB2'; X.fillRect(-1200, 1230, W + 2400, 1600);
  garis([-1200, 1230, W + 1200, 1230], 6);
  X.save(); X.globalAlpha = .35;
  for (let i = -12; i < 26; i++) garis([i * 110, 1232, i * 160 - 540, 2900], 3, '#B9A98C');
  for (const yy of [1330, 1480, 1680, 1950]) garis([-1200, yy, W + 1200, yy], 3, '#B9A98C');
  X.restore();
}
/* meja kasir + etalase kaca di depan (digambar setelah tokoh) */
function mejaKasir(o = {}) {
  const top = 1300;
  rr(40, top, 1000, 46, 10); fs('#C98F5B', 7);
  rr(60, top + 46, 960, 330, 6); fs('#CFE8F5', 7);
  /* isi etalase */
  for (let i = 0; i < 10; i++) { const bx = 90 + i * 92, bh = 70 + (hsh(i + 40) * 40 | 0); rr(bx, top + 340 - bh, 64, bh, 8); fs(KOTAK[(i + 2) % KOTAK.length], 4.5); }
  garis([60, top + 200, 1020, top + 200], 8, '#9AA3AE');
  for (let i = 0; i < 9; i++) { const bx = 96 + i * 104; rr(bx, top + 190 - 80, 60, 80, 8); fs(KOTAK[(i + 5) % KOTAK.length], 4.5); }
  X.save(); X.globalAlpha = .45; X.fillStyle = '#FFFFFF';
  for (const sx of [180, 560, 820]) { X.beginPath(); X.moveTo(sx, top + 52); X.lineTo(sx + 60, top + 52); X.lineTo(sx - 60, top + 370); X.lineTo(sx - 120, top + 370); X.closePath(); X.fill(); }
  X.restore();
  rr(60, top + 46, 960, 330, 6); fs(null, 7);
  rr(40, top + 376, 1000, 60, 8); fs(HIJAU, 7);
  /* mesin kasir */
  if (o.kasir !== false) {
    const kx = 760;
    rr(kx, top - 150, 220, 150, 16); fs('#E9ECEF', 6);
    rr(kx + 22, top - 132, 120, 56, 8); fs('#2E3B4E', 5);
    teks(o.layar || '0', kx + 132, top - 103, 34, '#7CF0A6', 'right');
    for (let i = 0; i < 6; i++) { rr(kx + 150 + (i % 2) * 32, top - 132 + (i / 2 | 0) * 30, 24, 22, 5); fs('#CDD3DA', 3.5); }
    rr(kx + 22, top - 64, 176, 40, 8); fs('#CDD3DA', 4.5);
    /* laci uang */
    const laci = o.laci || 0;
    if (laci > 0) {
      const dy = laci * 34;
      rr(kx - 10, top - 26 + dy * .2, 240, 36 + dy, 8); fs('#BFC6CE', 6);
      for (let i = 0; i < 4; i++) { rr(kx + 8 + i * 54, top - 18 + dy * .2, 46, 20 + dy * .6, 4); fs(i % 2 ? '#7FC68E' : '#E58BA6', 3.5); }
    }
  }
  /* printer struk */
  if (o.printer !== false) {
    const px = 590;
    rr(px, top - 92, 130, 92, 14); fs('#F3F3F3', 6);
    rr(px + 20, top - 104, 90, 16, 5); fs('#3A3A3A', 4);
    if (o.struk) { rr(px + 30, top - 104 - o.struk, 70, o.struk, 3); fs('#FFFFFF', 4); for (let i = 1; i < o.struk / 18; i++) garis([px + 42, top - 104 - o.struk + i * 18, px + 88, top - 104 - o.struk + i * 18], 3, '#BBB'); }
    circ(px + 106, top - 46, 8); fs(o.lampuMerah ? '#E8453C' : '#6DD08C', 3);
  }
  /* kalkulator / tumpukan uang di meja */
  if (o.uang) {
    for (let i = 0; i < o.uang; i++) { X.save(); X.translate(300 + i * 6, top - 6 - i * 8); X.rotate(-.05 + i * .02); rr(-90, -20, 180, 34, 5); fs(i % 2 ? '#E58BA6' : '#7FC68E', 4.5); circ(0, -3, 9); fs(null, 3); X.restore(); }
  }
}
/* malam: gelapkan dunia + cahaya lampu */
function malam(a = .5, cx = 540, cy = 700) {
  X.save(); X.globalCompositeOperation = 'multiply'; X.fillStyle = `rgba(70,80,140,${a})`; X.fillRect(0, 0, W, H);
  X.globalCompositeOperation = 'screen';
  const g = X.createRadialGradient(cx, cy, 30, cx, cy, 700); g.addColorStop(0, 'rgba(255,220,150,.35)'); g.addColorStop(1, 'rgba(255,220,150,0)');
  X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
}

/* luar apotek (sesuai seri) */
function awan(x, y, s) { X.save(); X.translate(x, y); X.scale(s, s); X.fillStyle = '#FFFFFF'; for (const [a, b, r] of [[0, 0, 62], [70, -26, 70], [140, 0, 62], [70, 14, 64]]) { circ(a, b, r); X.fill(); } X.restore(); }
function luarApotek(t) {
  const g = X.createLinearGradient(0, -400, 0, 1300); g.addColorStop(0, '#A9CFEA'); g.addColorStop(1, '#E2EEF6');
  X.fillStyle = g; X.fillRect(-1200, -1200, W + 2400, 2500);
  circ(900, 260, 210); X.fillStyle = 'rgba(255,240,170,.35)'; X.fill(); circ(900, 260, 120); X.fillStyle = '#FBE07E'; X.fill();
  awan(40 + t * 6, 300, 1); awan(560 + t * 4, 220, .85); awan(320 + t * 5, 480, .8);
  /* rumah kiri */
  rr(-200, 1020, 330, 330, 0); fs('#9FC3D9', 6); X.beginPath(); X.moveTo(-230, 1030); X.lineTo(-30, 900); X.lineTo(170, 1030); X.closePath(); fs('#6F8FB8', 6);
  rr(20, 1120, 70, 80, 6); fs('#DCEFFA', 5);
  /* bangunan apotek */
  rr(300, 730, 860, 640, 0); fs('#F4E8D4', 7);
  rr(270, 690, 900, 80, 16); fs(HIJAU, 7);
  papanApotek(350, 810, 640, 110);
  rr(380, 980, 140, 300, 10); fs('#D6ECF8', 6); garis([380, 1100, 520, 1100], 5);
  rr(580, 970, 360, 400, 10); fs('#D6ECF8', 6);
  for (const [ry, cnt] of [[1060, 6], [1170, 6], [1280, 6]]) {
    for (let i = 0; i < cnt; i++) { rr(605 + i * 55, ry - 60, 40, 56, 7); fs(KOTAK[(i + ry) % KOTAK.length], 4); }
    garis([590, ry + 2, 930, ry + 2], 6, '#9AA3AE');
  }
  /* tanah */
  X.fillStyle = '#A9CC8F'; X.fillRect(-1200, 1360, W + 2400, 90); garis([-1200, 1360, W + 1200, 1360], 6);
  X.fillStyle = '#DCCBA6'; X.fillRect(-1200, 1450, W + 2400, 1500); garis([-1200, 1450, W + 1200, 1450], 6);
  X.fillStyle = 'rgba(150,120,80,.35)';
  const r = rng(5); for (let i = 0; i < 40; i++) { circ(r() * 1300 - 100, 1480 + r() * 600, 4 + r() * 6); X.fill(); }
}
/* kamar malam owner */
function kamar(t, terang = 0) {
  X.fillStyle = '#2A3358'; X.fillRect(-1200, -1200, W + 2400, 2600);
  rr(620, 300, 340, 420, 14); fs('#1B2245', 7); garis([790, 300, 790, 720], 6); garis([620, 510, 960, 510], 6);
  circ(860, 400, 46); X.fillStyle = '#F4EBC3'; X.fill(); circ(880, 388, 40); X.fillStyle = '#1B2245'; X.fill();
  for (const [sx, sy] of [[680, 360], [720, 620], [900, 620], [700, 460]]) kilau(sx, sy, 10, t, '#F4EBC3');
  X.fillStyle = '#252C4C'; X.fillRect(-1200, 1350, W + 2400, 1500); garis([-1200, 1350, W + 1200, 1350], 6);
  /* tempat tidur */
  rr(-100, 1150, 1300, 120, 30); fs('#3D4A7E', 7);
  rr(-120, 1260, 1340, 300, 30); fs('#5866A0', 7);
  if (terang > 0) {
    X.save(); X.globalCompositeOperation = 'screen'; X.globalAlpha = terang;
    const g = X.createRadialGradient(540, 1000, 40, 540, 1000, 900); g.addColorStop(0, 'rgba(170,210,255,.55)'); g.addColorStop(1, 'rgba(170,210,255,0)');
    X.fillStyle = g; X.fillRect(0, 0, W, H); X.restore();
  }
}
/* HP generik (tanpa logo) */
function hp(x, y, w, h, nyala, isi) {
  rr(x - 8, y - 8, w + 16, h + 16, 56); fs('#1A1A1A', 7);
  rr(x + 10, y + 10, w - 20, h - 20, 44);
  if (nyala > 0) {
    const g = X.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#4E6FB5'); g.addColorStop(1, '#8C6AB8');
    X.save(); X.clip(); X.fillStyle = '#0D0F18'; X.fillRect(x, y, w, h); X.globalAlpha = nyala; X.fillStyle = g; X.fillRect(x, y, w, h);
    if (isi) isi();
    X.restore();
  } else { X.fillStyle = '#0D0F18'; X.fill(); }
  rr(x + w / 2 - 60, y + 22, 120, 26, 13); X.fillStyle = '#1A1A1A'; X.fill();
}
/* kartu ulasan (overlay) */
function kartuUlasan(cx, cy, k, w = 860) {
  if (k <= 0) return;
  const h = 330, sc = lerp(.5, 1, E.back(clamp(k)));
  X.save(); X.translate(cx, cy); X.scale(sc, sc); X.globalAlpha = clamp(k * 4);
  rr(-w / 2 + 10, -h / 2 + 14, w, h, 36); X.fillStyle = 'rgba(0,0,0,.3)'; X.fill();
  rr(-w / 2, -h / 2, w, h, 36); fs('#FFFFFF', 7);
  circ(-w / 2 + 80, -h / 2 + 78, 42); fs('#B9C3CF', 5); teks('A', -w / 2 + 80, -h / 2 + 82, 46, '#FFFFFF');
  teks('Ulasan baru', -w / 2 + 145, -h / 2 + 60, 40, INK, 'left');
  teks('baru saja', -w / 2 + 145, -h / 2 + 102, 30, '#8A8F98', 'left', { w: 700 });
  for (let i = 0; i < 5; i++) bintang(-w / 2 + 70 + i * 66, -h / 2 + 168, 28, i === 0 ? '#F5C42C' : '#E3E6EA', 4);
  teks('"Harganya mahal! Nggak', -w / 2 + 42, -h / 2 + 232, 50, INK, 'left');
  teks('dikasih struk lagi!"', -w / 2 + 42, -h / 2 + 288, 50, INK, 'left');
  X.restore();
}
/* slip gaji */
function slipGaji(o) {
  const { x, y, w, h } = o;
  X.save(); X.translate(x + w / 2, y + h / 2); X.rotate(o.rot || 0); X.translate(-(x + w / 2), -(y + h / 2));
  rr(x + 12, y + 16, w, h, 20); X.fillStyle = 'rgba(0,0,0,.22)'; X.fill();
  rr(x, y, w, h, 20); fs('#FFFFFF', 7);
  X.save(); rr(x, y, w, 120, 20); X.clip(); X.fillStyle = o.warnaKepala || HIJAU; X.fillRect(x, y, w, 120); X.restore();
  garis([x, y + 120, x + w, y + 120], 6);
  teks('SLIP GAJI', x + w / 2, y + 64, 66, '#FFFFFF', 'center', { stroke: 8 }); teks('SLIP GAJI', x + w / 2, y + 64, 66, '#FFFFFF');
  teks('Nama', x + 50, y + 185, 40, '#8A8F98', 'left', { w: 700 }); teks(': Sari', x + 230, y + 185, 42, INK, 'left');
  teks('Bulan', x + 50, y + 245, 40, '#8A8F98', 'left', { w: 700 }); teks(': ' + (o.bulan || 'Oktober'), x + 230, y + 245, 42, INK, 'left');
  X.save(); X.setLineDash([14, 12]); garis([x + 40, y + 300, x + w - 40, y + 300], 4, '#BBB'); X.restore();
  teks('Gaji diterima', x + 50, y + 350, 40, '#8A8F98', 'left', { w: 700 });
  if (o.isi) o.isi(x, y, w, h);
  X.restore();
}
