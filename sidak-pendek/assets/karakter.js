// Pustaka karakter flat — meniru gaya seri Apotek Digital (Fitur Laporan Shift).
// Semua karakter digambar sebagai SVG dalam koordinat lokal: titik (0,0) = di antara kaki,
// kepala di sekitar y = -500. Skala & posisi diatur oleh pemanggil.

const WARNA = {
  ink: '#1E2433', navy: '#1F2738', blush: '#F08A8A',
  sepatu: '#3B4252',
};

function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// ---------- lengan ----------
// a1 = sudut lengan atas dari arah bawah (derajat, + = ke luar badan), a2 = sudut lengan bawah
function lengan(sisi, a1, a2, warna, kulit, opsi = {}) {
  const sx = sisi * 54, sy = -412, L1 = 92, L2 = 86;
  const r1 = (a1 * Math.PI) / 180 * sisi, r2 = (a2 * Math.PI) / 180 * sisi;
  const ex = sx + Math.sin(r1) * L1, ey = sy + Math.cos(r1) * L1;
  const hx = ex + Math.sin(r2) * L2, hy = ey + Math.cos(r2) * L2;
  const d = `M${sx},${sy} L${ex},${ey} L${hx},${hy}`;
  let s = `<path d="${d}" fill="none" stroke="${opsi.garis || 'rgba(30,36,51,.16)'}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${warna}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (opsi.manset) s += `<circle cx="${hx - Math.sin(r2) * 6}" cy="${hy - Math.cos(r2) * 6}" r="12.5" fill="${opsi.manset}"/>`;
  if (opsi.jempol) {
    s += `<circle cx="${hx}" cy="${hy}" r="14" fill="${kulit}"/><rect x="${hx - 5}" y="${hy - 34}" width="11" height="26" rx="5.5" fill="${kulit}"/>`;
  } else s += `<circle cx="${hx}" cy="${hy}" r="14" fill="${kulit}"/>`;
  return { svg: s, tangan: [hx, hy] };
}

// ---------- wajah ----------
function mata(x, y, jenis) {
  if (jenis === 'lebar') return `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${WARNA.ink}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5.5" fill="${WARNA.ink}"/>`;
  if (jenis === 'senyum') return `<path d="M${x - 9},${y + 3} Q${x},${y - 8} ${x + 9},${y + 3}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`;
  if (jenis === 'sipit') return `<path d="M${x - 9},${y} L${x + 9},${y}" stroke="${WARNA.ink}" stroke-width="4.5" stroke-linecap="round"/>`;
  if (jenis === 'kedip') return `<path d="M${x - 9},${y + 1} Q${x},${y - 7} ${x + 9},${y + 1}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return `<ellipse cx="${x}" cy="${y}" rx="6" ry="7.5" fill="${WARNA.ink}"/><circle cx="${x + 2}" cy="${y - 3}" r="2.2" fill="#fff"/>`;
}
function alis(x, y, miring, sisi) {
  // miring: + = ujung dalam turun (marah/fokus), - = ujung dalam naik (cemas)
  const dx = 10;
  return `<path d="M${x - dx * sisi},${y - miring * 0.0} L${x + dx * sisi},${y + miring}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round" opacity=".85"/>`;
}
function wajah(ekspresi, cy, opsi = {}) {
  const ex = 20, ey = cy + 2, by = cy - 20;
  let m = 'biasa', br = 0, brY = 0, mulut = '', keringat = false;
  switch (ekspresi) {
    case 'kaget': m = 'lebar'; br = -3; brY = -8;
      mulut = `<ellipse cx="0" cy="${cy + 30}" rx="8" ry="10" fill="#8E2F3A"/>`; break;
    case 'panik': m = 'lebar'; br = -7; brY = -4; keringat = true;
      mulut = `<path d="M-10,${cy + 32} Q-5,${cy + 26} 0,${cy + 32} Q5,${cy + 38} 10,${cy + 32}" fill="none" stroke="#8E2F3A" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'kaku': br = -6; brY = -2; keringat = true; // senyum kaku
      mulut = `<rect x="-17" y="${cy + 22}" width="34" height="14" rx="5" fill="#fff" stroke="${WARNA.ink}" stroke-width="3"/><path d="M-17,${cy + 29} L17,${cy + 29} M-6,${cy + 22} L-6,${cy + 36} M6,${cy + 22} L6,${cy + 36}" stroke="${WARNA.ink}" stroke-width="2"/>`; break;
    case 'lemas': m = 'sipit'; br = -6; brY = -2; keringat = true;
      mulut = `<path d="M-12,${cy + 33} Q0,${cy + 24} 12,${cy + 33}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'datar': m = 'sipit'; br = 1; brY = 2;
      mulut = `<path d="M-12,${cy + 29} L12,${cy + 29}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'senyum': m = 'senyum';
      mulut = `<path d="M-13,${cy + 26} Q0,${cy + 38} 13,${cy + 26}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'pede': br = -2; brY = -4;
      mulut = `<path d="M-15,${cy + 24} L15,${cy + 24} Q14,${cy + 40} 0,${cy + 40} Q-14,${cy + 40} -15,${cy + 24} Z" fill="#8E2F3A"/><path d="M-13,${cy + 25} L13,${cy + 25} L12,${cy + 30} L-12,${cy + 30} Z" fill="#fff"/>`; break;
    case 'santai': m = 'kedip';
      mulut = `<path d="M-15,${cy + 24} L15,${cy + 24} Q14,${cy + 38} 0,${cy + 38} Q-14,${cy + 38} -15,${cy + 24} Z" fill="#8E2F3A"/><path d="M-13,${cy + 25} L13,${cy + 25} L12,${cy + 29} L-12,${cy + 29} Z" fill="#fff"/>`; break;
    case 'tanya': br = 0; brY = 0;
      mulut = `<path d="M-9,${cy + 30} L9,${cy + 28}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'serius': br = 4; brY = 0;
      mulut = `<path d="M-11,${cy + 30} L11,${cy + 30}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    case 'puas': m = 'senyum';
      mulut = `<path d="M-14,${cy + 25} Q0,${cy + 39} 14,${cy + 25}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`; break;
    default: // netral
      mulut = `<path d="M-11,${cy + 27} Q0,${cy + 35} 11,${cy + 27}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }
  let s = `<circle cx="-33" cy="${cy + 16}" r="10" fill="${WARNA.blush}" opacity=".45"/><circle cx="33" cy="${cy + 16}" r="10" fill="${WARNA.blush}" opacity=".45"/>`;
  s += mata(-ex, ey, m) + mata(ex, ey, m);
  if (ekspresi === 'tanya') {
    s += `<path d="M-30,${by + 2} L-10,${by + 4}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/><path d="M10,${by - 2} Q20,${by - 12} 30,${by - 6}" fill="none" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`;
  } else if (br !== 0 || brY !== 0) {
    s += `<path d="M-30,${by + brY - br} L-11,${by + brY + br}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/><path d="M30,${by + brY - br} L11,${by + brY + br}" stroke="${WARNA.ink}" stroke-width="4" stroke-linecap="round"/>`;
  }
  s += mulut;
  if (opsi.kacamata) {
    s += `<g fill="none" stroke="#3A2A22" stroke-width="4"><circle cx="-20" cy="${ey}" r="15"/><circle cx="20" cy="${ey}" r="15"/><path d="M-5,${ey} L5,${ey} M-35,${ey - 2} L-48,${ey - 6} M35,${ey - 2} L48,${ey - 6}"/></g>`;
  }
  if (opsi.kumis) s += `<path d="M-16,${cy + 22} Q-8,${cy + 15} 0,${cy + 20} Q8,${cy + 15} 16,${cy + 22} Q8,${cy + 25} 0,${cy + 23} Q-8,${cy + 25} -16,${cy + 22} Z" fill="${opsi.kumis}"/>`;
  if (keringat) s += `<path d="M52,${cy - 38} Q60,${cy - 24} 58,${cy - 16} Q52,${cy - 10} 47,${cy - 17} Q46,${cy - 26} 52,${cy - 38} Z" fill="#8DC3F0" stroke="#5E9BD6" stroke-width="2"/>`;
  return s;
}

// ---------- rambut / hijab ----------
const RAMBUT = {
  bob: (w) => ({
    belakang: `<path d="M-68,-505 Q-70,-575 0,-578 Q70,-575 68,-505 L70,-420 L-70,-420 Z" fill="${w}"/>`,
    depan: `<path d="M-60,-505 Q-62,-566 0,-568 Q62,-566 60,-505 L54,-528 Q30,-532 0,-530 Q-30,-532 -54,-528 Z" fill="${w}"/>`,
  }),
  panjang: (w) => ({
    belakang: `<path d="M-66,-505 Q-68,-578 0,-580 Q68,-578 66,-505 L64,-372 Q40,-362 30,-380 L-30,-380 Q-40,-362 -64,-372 Z" fill="${w}"/>`,
    depan: `<path d="M-60,-500 Q-64,-572 0,-570 Q60,-570 60,-505 Q40,-548 -6,-540 Q-36,-536 -52,-490 Z" fill="${w}"/>`,
  }),
  kuncir: (w) => ({
    belakang: `<path d="M30,-560 Q96,-560 92,-480 Q90,-410 96,-370 Q70,-360 58,-400 Q54,-460 40,-520 Z" fill="${w}"/><circle cx="44" cy="-560" r="11" fill="#D9545B"/>`,
    depan: `<path d="M-58,-500 Q-62,-570 0,-572 Q58,-570 58,-505 Q44,-548 4,-546 Q-30,-546 -48,-510 Z" fill="${w}"/>`,
  }),
  keriting: (w) => {
    let s = ''; const r = rng(7);
    for (let i = 0; i < 16; i++) { const a = Math.PI * (0.95 + i / 15 * 1.1); const R = 58 + r() * 6;
      s += `<circle cx="${Math.cos(a) * R}" cy="${-505 + Math.sin(a) * R}" r="${17 + r() * 5}" fill="${w}"/>`; }
    return { belakang: s, depan: `<path d="M-50,-520 Q0,-560 50,-520 Q30,-540 0,-538 Q-30,-540 -50,-520 Z" fill="${w}"/>` };
  },
  pendek: (w, uban) => ({
    belakang: `<path d="M-60,-500 Q-64,-574 0,-576 Q64,-574 60,-500 Z" fill="${w}"/>`,
    depan: `<path d="M-58,-498 Q-60,-570 0,-572 Q60,-570 58,-498 L54,-520 Q40,-548 -14,-540 L-20,-530 Q-44,-534 -54,-516 Z" fill="${w}"/>` +
      (uban ? `<path d="M-58,-498 L-56,-520 L-52,-500 Z M58,-498 L56,-520 L52,-500 Z" fill="${uban}"/>` : ''),
  }),
};

function hijab(w, gelap) {
  return {
    belakang: `<path d="M-74,-500 Q-78,-588 0,-590 Q78,-588 74,-500 L92,-345 Q0,-325 -92,-345 Z" fill="${w}"/>`,
    depan: `<path d="M-74,-500 Q-78,-588 0,-590 Q78,-588 74,-500 Q66,-440 0,-436 Q-66,-440 -74,-500 Z M-50,-498 Q-52,-446 0,-444 Q52,-446 50,-498 Q50,-556 0,-556 Q-50,-556 -50,-498 Z" fill="${w}" fill-rule="evenodd"/>` +
      `<path d="M-60,-440 Q0,-410 60,-440 L80,-350 Q0,-330 -80,-350 Z" fill="${w}"/><path d="M-60,-440 Q0,-412 60,-440" fill="none" stroke="${gelap}" stroke-width="3" opacity=".4"/>`,
  };
}

// ---------- pakaian ----------
const BADAN = 'M-60,-404 Q-60,-430 -38,-432 L38,-432 Q60,-430 60,-404 L54,-228 L-54,-228 Z';
function pakaian(jenis, o) {
  switch (jenis) {
    case 'jas': // jas apoteker; o.dalam = warna baju dalam
      return `<path d="${BADAN}" fill="#F3F5F9" stroke="#CBD2DD" stroke-width="3"/>` +
        `<path d="M-24,-432 L24,-432 L0,-352 Z" fill="${o.dalam}"/>` +
        `<path d="M-24,-432 L-8,-340 L-4,-228 M24,-432 L8,-340 L4,-228" fill="none" stroke="#CBD2DD" stroke-width="3"/>` +
        `<path d="M-38,-432 L-20,-380 M38,-432 L20,-380" stroke="#DCE1EA" stroke-width="3"/>` +
        (o.idcard ? `<rect x="18" y="-330" width="30" height="38" rx="4" fill="#2E5BD0"/><rect x="22" y="-322" width="22" height="22" rx="2" fill="#fff"/><path d="M26,-314 L40,-314 M26,-308 L36,-308" stroke="#9AA6C0" stroke-width="2"/>` :
          `<rect x="20" y="-360" width="34" height="11" rx="3" fill="${o.tag || '#C8414B'}"/>`);
    case 'seragam': // seragam abu Apotek A, kerah merah
      return `<path d="${BADAN}" fill="${o.warna}"/>` +
        `<path d="M-34,-432 L0,-404 L34,-432 L26,-432 L0,-412 L-26,-432 Z" fill="#D9545B"/>` +
        `<rect x="18" y="-372" width="34" height="11" rx="3" fill="#fff"/><rect x="18" y="-372" width="9" height="11" rx="2" fill="#D9545B"/>`;
    case 'apron': // kasir Apotek B
      return `<path d="${BADAN}" fill="${o.warna}"/><path d="M-40,-380 L40,-380 L44,-228 L-44,-228 Z" fill="#F4F6F8"/><rect x="-22" y="-320" width="44" height="24" rx="4" fill="#CFE3DE"/>`;
    case 'khaki': // petugas Dinkes (baru): seragam dinas khaki
      return `<path d="${BADAN}" fill="#B9A274"/>` +
        `<path d="M-60,-412 L-30,-428 L-28,-418 L-58,-402 Z M60,-412 L30,-428 L28,-418 L58,-402 Z" fill="#8F7A4D"/>` +
        `<path d="M-26,-432 L0,-396 L26,-432 L16,-432 L0,-410 L-16,-432 Z" fill="#E9E2CF"/>` +
        `<path d="M0,-396 L0,-232" stroke="#9C8659" stroke-width="3"/>` +
        `<circle cx="0" cy="-370" r="3.5" fill="#6E5C38"/><circle cx="0" cy="-330" r="3.5" fill="#6E5C38"/><circle cx="0" cy="-290" r="3.5" fill="#6E5C38"/>` +
        `<rect x="-46" y="-378" width="32" height="30" rx="3" fill="#A88F60"/><path d="M-46,-378 L-14,-378 L-14,-368 L-46,-368 Z" fill="#8F7A4D"/>` +
        `<rect x="14" y="-376" width="34" height="10" rx="2" fill="#26324A"/><rect x="16" y="-374" width="10" height="6" fill="#E9C46A"/>` +
        `<path d="M-14,-432 L-4,-330 M14,-432 L4,-330" stroke="#2F6FD6" stroke-width="5"/>` +
        `<rect x="-14" y="-336" width="28" height="36" rx="4" fill="#fff" stroke="#2F6FD6" stroke-width="3"/><rect x="-8" y="-330" width="16" height="12" rx="2" fill="#8FB1EB"/>` +
        `<rect x="-55" y="-244" width="110" height="16" fill="#2A2A2E"/><rect x="-10" y="-246" width="20" height="20" rx="3" fill="#C9A646"/>`;
    case 'kaos':
      return `<path d="${BADAN}" fill="${o.warna}"/><path d="M-22,-432 Q0,-412 22,-432" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="5"/>`;
  }
}

// ---------- kaki ----------
function kaki(o) {
  const kL = o.kakiKiri || 0, kR = o.kakiKanan || 0, L = 220;
  const leg = (x, a) => { const r = a * Math.PI / 180; const fx = x + Math.sin(r) * L, fy = -232 + Math.cos(r) * L;
    return `<path d="M${x},-232 L${fx},${fy}" stroke="${o.celana || WARNA.navy}" stroke-width="32" stroke-linecap="butt"/>` +
      `<ellipse cx="${fx + (a > 15 ? 4 : 0)}" cy="${fy + 4}" rx="22" ry="11" fill="${WARNA.sepatu}"/>`; };
  return leg(-18, kL) + leg(18, kR);
}

// tampak belakang (dipakai untuk shot dari belakang bahu)
function pakaianBelakang(t) {
  const w = t.baju[0] === 'khaki' ? '#B9A274' : (t.baju[0] === 'jas' ? '#F3F5F9' : t.baju[1].warna);
  let s = `<path d="${BADAN}" fill="${w}"/><path d="M0,-428 L0,-236" stroke="rgba(0,0,0,.12)" stroke-width="3"/>`;
  if (t.baju[0] === 'khaki') s += `<path d="M-60,-412 L-30,-428 L-28,-418 L-58,-402 Z M60,-412 L30,-428 L28,-418 L58,-402 Z" fill="#8F7A4D"/><path d="M-22,-432 Q0,-420 22,-432" stroke="#2F6FD6" stroke-width="5" fill="none"/><rect x="-55" y="-244" width="110" height="16" fill="#2A2A2E"/><path d="M-50,-392 Q0,-380 50,-392" stroke="#A88F60" stroke-width="3" fill="none"/>`;
  return s;
}

// ---------- tokoh lengkap ----------
// t: {kulit, rambut:[jenis,warna,uban], hijab:[warna,gelap], baju:[jenis,opsi], lengan:{kiri:[a1,a2],kanan:[a1,a2]},
//     ekspresi, kacamata, kumis, condong, celana, kakiKiri, kakiKanan, pegang}
function tokoh(t) {
  const kulit = t.kulit, lw = t.lenganWarna || (t.baju[0] === 'jas' ? '#F3F5F9' : t.baju[1].warna);
  const kiri = lengan(-1, ...(t.lengan?.kiri || [11, 4]), lw, kulit, { jempol: t.jempol === 'kiri' });
  const kanan = lengan(1, ...(t.lengan?.kanan || [11, 4]), lw, kulit, { jempol: t.jempol === 'kanan' });
  let r = t.hijab ? hijab(...t.hijab) : RAMBUT[t.rambut[0]](t.rambut[1], t.rambut[2]);
  let s = `<g transform="rotate(${t.condong || 0} 0 -232)">`;
  s += r.belakang;
  if (!t.hijab) s += `<rect x="-13" y="-452" width="26" height="30" fill="${t.kulitGelap || kulit}"/>`;
  s += t.belakang ? pakaianBelakang(t) : pakaian(...t.baju);
  // kepala
  s += `<circle cx="-56" cy="-498" r="11" fill="${kulit}"/><circle cx="56" cy="-498" r="11" fill="${kulit}"/>`;
  s += `<circle cx="0" cy="-505" r="${t.hijab ? 52 : 57}" fill="${kulit}"/>`;
  if (t.belakang) s += `<path d="M-57,-505 Q-60,-574 0,-576 Q60,-574 57,-505 Q52,-480 30,-476 Q0,-470 -30,-476 Q-52,-480 -57,-505 Z" fill="${t.rambut ? t.rambut[1] : t.hijab[0]}"/>` + (t.rambut && t.rambut[2] ? `<path d="M-57,-505 Q-54,-484 -36,-478 L-40,-500 Z M57,-505 Q54,-484 36,-478 L40,-500 Z" fill="${t.rambut[2]}" opacity=".8"/>` : '');
  else { s += wajah(t.ekspresi || 'netral', -505, { kacamata: t.kacamata, kumis: t.kumis }); s += r.depan; }
  s += `</g>`;
  // lengan di atas badan (supaya tangan bisa di depan)
  const pre = kaki(t);
  const sLeng = `<g transform="rotate(${t.condong || 0} 0 -232)">${kiri.svg}${kanan.svg}${t.pegang ? t.pegang(kiri.tangan, kanan.tangan) : ''}</g>`;
  return { svg: pre + s + sLeng, tangan: { kiri: kiri.tangan, kanan: kanan.tangan } };
}

// ---------- daftar tokoh seri ----------
const TOKOH = {
  apotekerA: (e, l, x = {}) => ({ kulit: '#F2C29B', rambut: ['bob', '#4A3428'], baju: ['jas', { dalam: '#B8414B', tag: '#C8414B' }], kacamata: true, ekspresi: e, lengan: l, ...x }),
  kasirA: (e, l, x = {}) => ({ kulit: '#D9956A', rambut: ['kuncir', '#1E2230'], baju: ['seragam', { warna: '#7E8694' }], ekspresi: e, lengan: l, ...x }),
  karyawanA: (e, l, x = {}) => ({ kulit: '#8A5636', rambut: ['keriting', '#1A1716'], baju: ['seragam', { warna: '#5E6573' }], kumis: '#1A1716', ekspresi: e, lengan: l, ...x }),
  asistenA: (e, l, x = {}) => ({ kulit: '#E8A97E', hijab: ['#9B3A48', '#5E1F28'], baju: ['seragam', { warna: '#8C95A3' }], ekspresi: e, lengan: l, ...x }),
  owner: (e, l, x = {}) => ({ kulit: '#E3A57E', rambut: ['panjang', '#1E2230'], baju: ['jas', { dalam: '#2F6FE0', idcard: true }], ekspresi: e, lengan: l, ...x }),
  kasirB: (e, l, x = {}) => ({ kulit: '#C98458', hijab: ['#2F5DB8', '#1C3C80'], baju: ['apron', { warna: '#42A096' }], ekspresi: e, lengan: l, ...x }),
  dinkes: (e, l, x = {}) => ({ kulit: '#D49A6E', rambut: ['pendek', '#1E1C1C', '#9A9AA0'], baju: ['khaki', {}], lenganWarna: '#B9A274', celana: '#3A342C', kumis: '#2A2422', ekspresi: e, lengan: l, ...x }),
  pembeli: (warna, kulit, rambut, e = 'netral', x = {}) => ({ kulit, rambut, baju: ['kaos', { warna }], ekspresi: e, ...x }),
};
