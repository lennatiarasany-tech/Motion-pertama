/* ===== WAKTU: ubah durasi tiap adegan di sini (detik). Setelah VO ada, samakan dengan panjang kalimatnya. ===== */
const WAKTU = {
  /* VO penuh (satu file) mulai di detik ini; semua angka di bawah diturunkan dari waktu kata di VO */
  vo: .15,
  durasi: [1.70, 3.07, 6.48, 5.92, 4.43, 4.55, 5.78, 4.94, 8.80],
  /* momen di dalam adegan, dihitung dari awal adegan */
  a2: {jatuh: .42, lempar: 1.4, judul: 1.9}, a3: {judul: 1.15, nota: 1.15, lunas: 2.6, lemot: 3.75, error: 5.2},
  a4: {besar: 2.0, bulanan: 3.54, tahunan: 4.75, ketuk: 5.3}, a5: {ga: 1.6, stempel: 3.25}, a6: {kunci: .85, putar: 1.75, teks: 2.55},
  a7: {a: .12, b: 1.2, c: 2.9, stempel: 4.35}, a8: {hitung: .85, judul: .72, pin: 1.2, toko: 2.2, teks: 3.45},
  a9: {judul: 1.45, laptop: 1.05, trial: 4.05, web: 5.35, ketuk: 7.1}
};
const MULAI = []; WAKTU.durasi.reduce((a, d, i) => (MULAI[i] = a, a + d), 0);
const DUR = WAKTU.durasi.reduce((a, b) => a + b, 0), PINDAH = .5;
/* besar semua tulisan & elemen (1 = ukuran awal) */
const UKURAN = .85;
const id = s => document.getElementById(s);
/* atur translate/scale/rotate terpisah supaya rotasi asli elemen tidak tertimpa */
function o(el, p) { if (typeof el === 'string') el = id(el); const s = el.style;
  if ('x' in p || 'y' in p) s.translate = `${p.x || 0}px ${p.y || 0}px`;
  if ('s' in p || 'sx' in p) s.scale = `${p.sx ?? p.s ?? 1} ${p.sy ?? p.s ?? 1}`;
  if ('r' in p) s.rotate = p.r + 'deg';
  if ('op' in p) s.opacity = p.op;
  if ('b' in p) s.filter = p.b > .1 ? `blur(${p.b}px)` : 'none'; }
const pg = (t, a, d = .7) => E.pegas(seg(t, a, a + d));
const pop = (el, t, a, d = .45) => { const k = seg(t, a, a + d); o(el, {s: k <= 0 ? .001 : lerp(.3, 1, E.back(k)), op: Math.min(1, k * 5)}); };
const cap = (el, t, a) => { const k = seg(t, a, a + .22); o(el, {s: lerp(2.3, 1, E.in(k)) * (1 + .06 * Math.sin(seg(t, a + .22, a + .5) * Math.PI)), op: Math.min(1, k * 2.5)}); };
const naik = (el, t, a, y = 160, d = .55) => { const k = E.out(seg(t, a, a + d)); o(el, {y: (1 - k) * y, op: Math.min(1, k * 1.6)}); };
const getar = (t, a, d, amp) => { const k = seg(t, a, a + d); return k > 0 && k < 1 ? Math.sin((t - a) * 62) * amp * (1 - k) : 0; };
function kata(root, t, a, jeda = .09, mk0) { const ws = $$('.w', root), m = $('mark', root);
  ws.forEach((w, i) => { const k = E.out(seg(t, a + i * jeda, a + i * jeda + .42)); o(w, {y: (1 - k) * 58, op: k, b: (1 - k) * 14}); });
  if (m) { const z = mk0 ?? a + ws.length * jeda + .08, k = E.io(seg(t, z, z + .42)); m.style.clipPath = `inset(-6% ${(1 - k) * 102}% -12% -3%)`; m.style.scale = 1 + .05 * Math.sin(seg(t, z + .3, z + .6) * Math.PI); } }
const hd = i => $('#c' + i + ' .hd');
['a1s','a1o','a2x','a2y','a5s','a5t','a8s'].forEach(k => id(k).style.transformOrigin = k === 'a1o' ? '0px 770px' : '0px 108px');
$$('#a3t .org').forEach(e => e.style.transformOrigin = '0px 440px');
$$('.pin').forEach(e => e.style.transformOrigin = '0px 0px'); $$('.bt').forEach(e => { e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 100%'; });
id('a3sp').style.transformOrigin = '50px 50px'; $$('.db').forEach(e => { e.style.transformBox = 'fill-box'; e.style.transformOrigin = '50% 50%'; });
['a1b','a6b','a9o'].forEach((k, i) => id(k).style.transformOrigin = '540px ' + [1240, 930, 920][i] + 'px');
id('a4a').style.transformOrigin = '50% 0'; id('a9r').style.pointerEvents = 'none';
const loncat = (t, a, d, h) => { const k = seg(t, a, a + d); return -Math.sin(k * Math.PI) * h; };
const napas = (t, s = 0) => ({sx: 1 - .012 * Math.sin(t * 5 + s), sy: 1 + .022 * Math.sin(t * 5 + s)});
const ketuk = (el, t, a, tujuan) => { const k = E.out(seg(t, a - .75, a - .1)), p = Math.sin(seg(t, a - .08, a + .22) * Math.PI);
  o(el, {x: (1 - k) * 260, y: (1 - k) * 420, s: 1 - .13 * p, op: Math.min(1, k * 3)}); if (tujuan) o(tujuan, {s: 1 - .045 * p}); };

const ADEGAN = [
t => { /* 1 · kenapa harus berlangganan */
  o('a1b', {s: lerp(.8, 1, E.out(seg(t, -.3, .6)))}); const l = loncat(t, -.1, .5, 70);
  o('a1s', {y: l, ...napas(t)}); o('a1o', {r: 2.5 * Math.sin(t * 3.4), sy: 1 + .012 * Math.sin(t * 6), sx: 1});
  pop('a1p', t, -.25, .4); pop('a1c', t, -.15, .5); id('a1c').style.transformOrigin = '22% 116%'; kata(hd(1), t, -.3, .12, .12);
  pop('a1q', t, .75); pop('a1r', t, 1.0); id('a1q').style.rotate = 10 * Math.sin(t * 5) + 'deg'; id('a1r').style.rotate = -12 * Math.sin(t * 4.4) + 'deg';
  const kd = Math.abs(t - 1.25) < .06 || Math.abs(t - 2.1) < .06 ? .1 : 1; $$('#a1o .mata').forEach(e => { e.style.transformOrigin = '0px -6px'; e.style.scale = '1 ' + kd; }); },
t => { /* 2 · apotek baru & beban */
  const J = WAKTU.a2.jatuh, L = WAKTU.a2.lempar; kata(hd(2), t, .05, .1, WAKTU.a2.judul);
  const j = E.in(seg(t, J - .4, J)), l = E.out(seg(t, L, L + .6)), kena = t >= J, bebas = t >= L;
  const gy = kena && !bebas ? 8 * Math.sin((t - J) * 34) * .35 : 0;
  const wx = lerp(540, 290, l), wy = (kena ? 912 : lerp(-420, 912, j)) + (bebas ? lerp(0, -135, l) - 60 * Math.sin(l * Math.PI) : 0) + gy;
  id('a2w').setAttribute('transform', `translate(${wx} ${wy}) rotate(${lerp(-3, -24, l)}) scale(${lerp(.98, .56, l)})`);
  let sx = 1.05, sy = 1.05, sad = false, x = 540;
  if (kena && !bebas) { const k = E.pegas(seg(t, J, J + .6)); sx = lerp(1.05, 1.2, k); sy = lerp(1.05, .74, k) + .008 * Math.sin(t * 40); sad = true; }
  if (bebas) { const k = E.pegas(seg(t, L, L + .8)); sx = lerp(1.2, 1.05, k); sy = lerp(.74, 1.05, k); x = lerp(540, 620, E.out(seg(t, L, L + .6))); }
  const y0 = 1535 - 108 * sy + (bebas ? loncat(t, L + .05, .45, 90) + loncat(t, L + .85, .4, 40) : 0);
  id('a2s').setAttribute('transform', `translate(${x} ${y0}) scale(${sx} ${sy})`); o('a2x', {op: sad ? 1 : 0}); o('a2y', {op: sad ? 0 : 1});
  o('a2m', {op: kena ? 1 - seg(t, L, L + .3) : 0}); o('a2n', {op: kena ? seg(t, L, L + .3) : 1}); pop('a2c', t, L + .5, .4);
  const d = seg(t, J, J + .55); $$('.db').forEach((e, i) => o(e, {x: (i < 2 ? -1 : 1) * d * 110, y: -d * 40, s: .4 + 1.1 * d, op: d > 0 && d < 1 ? 1 - d : 0}));
  id('c2').style.setProperty('--gx', getar(t, J, .4, 16) + 'px'); },
t => { /* 3 · ekspektasi, lemot, error */
  const Z = WAKTU.a3, a = t < Z.lemot, b = t >= Z.lemot && t < Z.error, c = t >= Z.error; kata(hd(3), t, .05, .1, Z.judul);
  naik('a3m', t, .1, 260); const g = getar(t, Z.error, .6, 22); if (t > .8) o('a3m', {x: g});
  o('a3a', {op: a ? 1 : 0}); o('a3b', {op: b ? 1 : 0}); o('a3c', {op: c ? 1 : 0});
  $$('.bt').forEach((e, i) => o(e, {sx: 1, sy: Math.max(.02, E.back(seg(t, .55 + i * .08, 1.05 + i * .08)))}));
  /* putaran loading yang tersendat */
  const u = t - Z.lemot, st = Math.floor(u / .42), fr = clamp((u / .42 - st) * 2.2); o('a3sp', {r: (st + E.io(fr)) * 95});
  pop('a3e', t, .55); pop('a3f', t, Z.lemot, .35); pop('a3g', t, Z.error, .35); id('a3e').style.visibility = a ? 'visible' : 'hidden'; id('a3f').style.visibility = b ? 'visible' : 'hidden';
  if (c) pop('a3d', t, Z.error, .4);
  naik('a3t', t, .35, 220); const gt = getar(t, Z.error, .7, 14); if (t > 1) o('a3t', {x: gt, y: 0});
  o('a3h', {op: a ? 1 : 0}); o('a3i', {op: b ? 1 : 0}); o('a3j', {op: c ? 1 : 0});
  const org = $$('#a3t .org'); o(org[0], {y: -Math.abs(Math.sin(t * 6)) * 12, s: 1}); const ks = E.pegas(seg(t, Z.lemot, Z.lemot + .5));
  o(org[1], {sx: 1, sy: lerp(1.08, 1, ks), r: 1.6 * Math.sin(t * 2.4), y: 0}); const kj = E.pegas(seg(t, Z.error, Z.error + .6)); o(org[2], {sx: lerp(.9, 1, kj), sy: lerp(1.16, 1, kj), r: 1.4 * Math.sin(t * 26) * (1 - .5 * seg(t, Z.error, Z.error + 1.3)), y: 0});
  const lir = E.io(seg(u, .45, .62)) - E.io(seg(u, .95, 1.1)); $$('.pupil').forEach(e => o(e, {x: lerp(-8, 5, lir), y: lerp(-1, 4, lir)}));
  $$('.tetes').forEach((e, i) => { const k = (t * 1.5 + i * .37) % 1; o(e, {y: k * 46, op: 1 - k * k}); });
  naik('a3n', t, Z.nota, 240); cap('a3l', t, Z.lunas); if (t > Z.nota + .6) o('a3n', {x: 0, y: 0}); id('a3n').style.rotate = getar(t, Z.error, .7, 4) + 'deg'; },
t => { /* 4 · semua paket, lalu Starter membesar */
  const Z = WAKTU.a4, k = E.io(seg(t, Z.besar, Z.besar + .55)); kata(hd(4), t, .05, .1, Z.besar + .05);
  ['a4a','a4b','a4c'].forEach((e, i) => { const m = E.out(seg(t, .15 + i * .14, .7 + i * .14)); o(e, {x: (1 - m) * 700, y: i ? k * 420 * i : 0, s: 1 - (i ? .12 * k : -.02 * Math.sin(seg(t, Z.besar - .2, Z.besar) * Math.PI)), op: Math.min(1, m * 2) * (i ? 1 - k : 1 - seg(t, Z.besar + .02, Z.besar + .16)), b: i ? k * 12 : 0}); });
  const n = id('a4k'), z = E.back(seg(t, Z.besar, Z.besar + .6)); n.style.clipPath = k < 1 ? `inset(${-(k * 20)}px ${-(k * 20)}px ${(1 - k) * 860}px ${-(k * 20)}px round 52px)` : 'none';
  o(n, {s: lerp(.98, 1.07, z), op: seg(t, Z.besar, Z.besar + .12)});
  $$('.ck', n).forEach((e, i) => { const m = E.out(seg(t, Z.besar + .35 + i * .075, Z.besar + .62 + i * .075)); o(e, {x: (1 - m) * 50, op: m}); });
  o('a4l', {x: (1 - k) * -500, op: .28 * k}); o('a4r', {x: (1 - k) * 500, op: .28 * k}); const s1 = $('#a4k .sorot1'), s2 = $('#a4k .sorot2'); [[s1, Z.bulanan], [s2, Z.tahunan]].forEach(([e, a]) => { const m = seg(t, a - .05, a + .75), q = Math.sin(m * Math.PI); e.style.transformOrigin = '0 50%'; const h = Math.min(1, q * 1.6); o(e, {s: 1 + (e === s1 ? .16 : 0) * h}); if (e === s2) e.style.color = `rgb(${lerp(28, 43, h)},${lerp(43, 98, h)},${lerp(57, 217, h)})`; });
  ketuk('a4h', t, Z.ketuk, 'a4t'); },
t => { /* 5 · kamu yang tentukan */
  const Z = WAKTU.a5; kata(hd(5), t, .05, .1, .3); let k = E.back(seg(t, .3, .85)); o('a5a', {x: (1 - k) * -1450}); k = E.back(seg(t, Z.ga, Z.ga + .55)); o('a5b', {x: (1 - k) * 1450});
  o('a5s', {y: t < Z.ga ? -Math.abs(Math.sin(Math.max(0, t - .6) * 5.4)) * 42 : 0, ...napas(t)}); o('a5t', {r: 5 * Math.sin(t * 5), y: 0, ...napas(t, 1)}); cap('a5c', t, Z.stempel); },
t => { /* 6 · kunci menyalakan layar */
  const Z = WAKTU.a6, n = seg(t, Z.putar + .3, Z.putar + .5); kata(hd(6), t, .05, .1, .45); naik('a6m', t, .05, 260); o('a6b', {s: lerp(.8, 1, pg(t, Z.putar + .3))});
  const ked = n >= 1 ? 1 : (Math.floor(t * 28) % 2 ? .8 : .25) * (n > 0); o('a6d', {op: 1 - ked}); o('a6g', {op: ked * (.42 + .1 * Math.sin(t * 4))});
  const m = E.back(seg(t, Z.kunci, Z.kunci + .55)), q = E.io(seg(t, Z.putar, Z.putar + .35)), z = E.io(seg(t, Z.putar + .5, Z.putar + .85));
  o('a6k', {x: (1 - m) * -1450, y: (1 - m) * 200 + 5 * Math.sin(t * 3), r: 22 * q - 22 * z}); kata(id('a6c'), t, Z.teks, .09); },
t => { /* 7 · semua dapat */
  const Z = WAKTU.a7; kata(hd(7), t, .05, .09, .35); [['a7a', Z.a], ['a7b', Z.b], ['a7c', Z.c]].forEach(([e, a], i) => { const k = E.back(seg(t, a, a + .5)); o(e, {x: (1 - k) * (i % 2 ? -1450 : 1450)}); });
  o('a7i', {s: pg(t, Z.a + .3) * (1 + .04 * Math.sin(t * 5)), r: 4 * Math.sin(t * 3)}); o('a7j', {r: -4 * Math.sin(t * 4)}); const k = E.back(seg(t, Z.b + .4, Z.b + .85)); o('a7k', {x: (1 - k) * -90, y: (1 - k) * -40, s: Math.max(.01, k)});
  pop('a7l', t, Z.c + .3); cap('a7s', t, Z.stempel); },
t => { /* 8 · 2000+ apotek */
  const Z = WAKTU.a8, k = E.out(seg(t, .05, Z.hitung)); id('a8a').textContent = k >= 1 ? '2000+' : String(Math.round(k * 2000)); pop('a8n', t, -.1, .4); o('a8o', {op: seg(t, Z.toko, Z.toko + .3)}); if (t > Z.hitung) o('a8n', {s: 1 + .06 * Math.sin(seg(t, Z.hitung, Z.hitung + .3) * Math.PI)});
  kata(hd(8), t, Z.judul, .1); naik('a8m', t, .3, 120); $$('.pin').forEach((e, i) => { const m = E.out(seg(t, Z.pin + i * .09, Z.pin + .35 + i * .09)); o(e, {y: (1 - m) * -120, op: m, s: 1 + .05 * Math.sin(t * 5 + i)}); });
  const g = E.back(seg(t, Z.toko, Z.toko + .5)), h = E.back(seg(t, Z.teks, Z.teks + .5)), z = Math.max(.001, g * .72 + .28 * h), nn = napas(t); o('a8s', {y: loncat(t, Z.teks + .1, .45, 60), sx: z * nn.sx, sy: z * nn.sy}); kata(id('a8c'), t, Z.teks, .12); },
t => { /* 9 · ajakan */
  const Z = WAKTU.a9; kata(hd(9), t, .1, .2, Z.judul); o('a9o', {s: pg(t, Z.laptop - .1)});
  naik('a9p', t, Z.laptop - .3, 220, .45); const k = E.io(seg(t, Z.laptop, Z.laptop + .7)); id('a9l').style.transform = `perspective(1800px) rotateX(${lerp(-88, 0, k)}deg)`; o('a9d', {op: 1 - seg(t, Z.laptop + .6, Z.laptop + .85)});
  cap('a9s', t, Z.trial); if (t > Z.trial + .6) o('a9s', {s: 1 + .035 * Math.sin((t - Z.trial) * 5)});
  naik('a9k', t, Z.web - .15, 60, .4); const b = E.back(seg(t, Z.web, Z.web + .5)); ketuk('a9h', t, Z.ketuk, null); const p = Math.sin(seg(t, Z.ketuk - .08, Z.ketuk + .22) * Math.PI);
  o('a9t', {s: Math.max(.001, b) * (1 - .045 * p) * (1 + .018 * Math.sin(Math.max(0, t - Z.ketuk - .3) * 6)), op: Math.min(1, seg(t, Z.web, Z.web + .1))});
  const r = seg(t, Z.ketuk, Z.ketuk + .55); o('a9r', {s: .2 + r * 5, op: r > 0 && r < 1 ? .45 * (1 - r) : 0}); }
];
const sfx = (n, i, at, vol) => ({src: `assets/audio/sfx-${n}.wav`, at: +(MULAI[i - 1] + at).toFixed(3), vol});
const SCENE = {
  dur: DUR, sub: {gaya: 'mati'},
  audio: {vo: [{src: 'assets/audio/vo-penuh.mp3', at: WAKTU.vo, vol: 1}], music: null, sfx: [
    ...MULAI.slice(1).map((m, i) => sfx('whoosh', i + 2, -.25, .35)),
    sfx('pop', 1, .75, .4), sfx('thud', 2, WAKTU.a2.jatuh - .02, .8), sfx('boing', 2, WAKTU.a2.lempar, .4),
    sfx('stempel', 3, WAKTU.a3.lunas + .2, .5), sfx('tik', 3, WAKTU.a3.lemot + .1, .35), sfx('tik', 3, WAKTU.a3.lemot + .52, .35), sfx('tik', 3, WAKTU.a3.lemot + .94, .35), sfx('error', 3, WAKTU.a3.error, .45),
    sfx('pop', 4, .3, .3), sfx('pop', 4, .44, .3), sfx('pop', 4, .58, .3), sfx('ding', 4, WAKTU.a4.besar + .2, .45), sfx('klik', 4, WAKTU.a4.ketuk, .5),
    sfx('pop', 5, .5, .35), sfx('pop', 5, WAKTU.a5.ga + .2, .35), sfx('stempel', 5, WAKTU.a5.stempel + .2, .55),
    sfx('klik', 6, WAKTU.a6.putar + .25, .5), sfx('ding', 6, WAKTU.a6.putar + .4, .5), sfx('pop', 7, .5, .3), sfx('pop', 7, WAKTU.a7.b + .2, .3), sfx('pop', 7, WAKTU.a7.c + .2, .3), sfx('stempel', 7, WAKTU.a7.stempel + .2, .55),
    sfx('ding', 8, WAKTU.a8.hitung, .5), sfx('pop', 8, WAKTU.a8.toko + .1, .35), sfx('stempel', 9, WAKTU.a9.trial + .2, .55), sfx('klik', 9, WAKTU.a9.ketuk, .6), sfx('ding', 9, WAKTU.a9.ketuk + .15, .5)]},
  frame(t) {
    let geser = 0;
    MULAI.forEach((m, i) => { const el = id('c' + (i + 1)), akhir = m + WAKTU.durasi[i], h = PINDAH / 2, kin = i ? seg(t, m - h, m + h) : 1, kout = i < 8 ? seg(t, akhir - h, akhir + h) : 0;
      const on = (i === 0 || t > m - h) && (i === 8 || t < akhir + h); el.style.visibility = on ? 'visible' : 'hidden'; el.style.display = on ? 'block' : 'none'; geser += i ? E.io(kin) : 0; if (!on) return;
      const lt = t - m; ADEGAN[i](lt); const x = (1 - E.io(kin)) * W * 1.08 - E.io(kout) * W * 1.08, z = UKURAN * (1 + .03 * clamp(lt / WAKTU.durasi[i])), gx = parseFloat(el.style.getPropertyValue('--gx')) || 0;
      el.style.transform = `translate(${x + nz(t * .8, i) * 5 + gx}px,${nz(t * .7, i + 5) * 6}px) scale(${z})`;
      const k = kout > 0 ? kout : kin < 1 ? kin : 0, bl = Math.sin(k * Math.PI) * 34; if (bl > 1) { id('mbg').setAttribute('stdDeviation', bl.toFixed(1) + ' 0'); el.style.filter = 'url(#mbx)'; } else el.style.filter = 'none'; });
    id('kisi').style.transform = `translate(${-((geser * 460 + t * 9) % 92)}px,${-(t * 6 % 92)}px)`;
  }
};
