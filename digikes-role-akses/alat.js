const F=[];const f=(id,cls,h)=>F.push(`<div class="f ${cls}" id="${id}">${h}</div>`);
let sd=5;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
/* gudang: rak obat blur, sama seperti video referensi */
function gudang(dark){sd=5;let s='';const col=['#3B78D8','#35B37E','#E5484D','#FFC845','#F08A5D','#2FB5A8'];
 for(let r=0;r<4;r++){const y=260+r*355;
  for(let x=-20;x<1080;){const k=rn(),c=col[rn()*6|0];
   if(k<.3){const h=150+rn()*60;s+=`<rect x="${x}" y="${y-h}" width="135" height="${h}" fill="#D0AE82"/><rect x="${x+58}" y="${y-h}" width="18" height="${h}" fill="#BC9767"/><rect x="${x+16}" y="${y-h+26}" width="36" height="28" fill="#fff"/>`;x+=150}
   else if(k<.68){const h=100+rn()*60;s+=`<rect x="${x}" y="${y-h}" width="150" height="${h}" fill="#fff"/><rect x="${x}" y="${y-h}" width="150" height="34" fill="${c}"/><rect x="${x+20}" y="${y-h+55}" width="90" height="12" fill="#C6D3E2"/>`;x+=164}
   else{for(let i=0;i<3;i++)s+=`<rect x="${x+i*46}" y="${y-110}" width="36" height="110" rx="10" fill="#fff"/><rect x="${x+4+i*46}" y="${y-134}" width="28" height="30" rx="6" fill="${c}"/><rect x="${x+i*46}" y="${y-70}" width="36" height="30" fill="${c}" opacity=".4"/>`;x+=150}}
  s+=`<rect x="0" y="${y}" width="1080" height="24" fill="#E39A78"/>`}
 for(const x of [320,730])s+=`<rect x="${x}" y="60" width="40" height="1300" fill="#3E63A3"/>`;
 s+=`<rect x="365" y="-10" width="350" height="70" rx="12" fill="#7CC9B0"/>`;
 return `<svg width="1080" height="1920" style="left:0;top:0;background:#E9EFF7"><g filter="url(#bl)">${s}</g><defs><filter id="bl" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="7"/></filter>
 <linearGradient id="mj${dark?1:0}" x2="0" y2="1"><stop stop-color="${dark?'#54442F':'#E8EDF5'}"/><stop offset="1" stop-color="${dark?'#2B211B':'#CBD3DE'}"/></linearGradient></defs>
 <rect width="1080" height="1920" fill="${dark?'#141B26':'#fff'}" opacity="${dark?.72:.42}"/><rect y="1270" width="1080" height="650" fill="url(#mj${dark?1:0})"/></svg>
 ${dark?'<div style="inset:0;background:radial-gradient(ellipse 80% 60% at 50% 55%,#0000 40%,#000a),linear-gradient(#0008,#0000 35%)"></div>':''}`}
const terang=`<div style="inset:0;background:radial-gradient(circle at 92% 24%,#BFE8E4aa,#0000 42%),radial-gradient(circle at 12% 84%,#C9DBF7bb,#0000 42%),linear-gradient(#fff,#EDF3FC 60%,#F7FAFF)"></div><div style="inset:0;background:linear-gradient(#5b8bd41c 2px,#0000 2px) 0 12px/72px 72px,linear-gradient(90deg,#5b8bd41c 2px,#0000 2px) 18px 0/72px 72px"></div>`;
const bintang=l=>l.map(([x,y,s,c])=>`<svg style="left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="-10 -10 20 20"><path transform="rotate(20)" d="M0-10Q1.500-1.500 10 0Q1.500 1.500 0 10Q-1.500 1.500-10 0Q-1.500-1.500 0-10" fill="${c}"/></svg>`).join('');
const ikon=(w,c)=>`<svg width="${w}" height="${w}" viewBox="0 0 100 100" style="display:block"><path d="M2 2C30 2 48 20 48 48C20 48 2 30 2 2" fill="${c[0]}"/><path d="M98 2C70 2 52 20 52 48C80 48 98 30 98 2" fill="${c[1]}"/><path d="M2 98V76C2 60 20 52 48 52C48 78 34 98 2 98" fill="${c[2]}"/><path d="M98 98V76C98 60 80 52 52 52C52 78 66 98 98 98" fill="${c[3]}"/></svg>`;
const OR=['#F08A5D','#F08A5D','#EE7F50','#EE7F50'];
const supplier=(x,y,s,st='')=>`<div style="left:${x}px;top:${y}px;transform-origin:0 0;transform:scale(${s});width:350px;height:100px;${st}"><div class="abs" style="left:0;top:4px">${ikon(92,OR)}</div><div class="abs" style="left:104px;top:-4px;color:#F08A5D;font-weight:500;font-size:29px">digikes <span style="font-size:24px">✦</span></div><div class="abs" style="left:103px;top:24px;font-weight:700;font-size:62px;color:#16202B;letter-spacing:-1px">supplier</div></div>`;
const kursor=(x,y,klik)=>`<svg style="left:${x-90}px;top:${y-90}px;z-index:9" width="220" height="220" viewBox="-90 -90 220 220">${klik?'<circle r="56" fill="none" stroke="#F08A5D" stroke-width="5" opacity=".75"/><circle r="80" fill="none" stroke="#F08A5D" stroke-width="3" opacity=".3"/>':''}<path d="M0 0V74L17 58L30 86L45 79L32 52L56 51Z" fill="#fff" stroke="#152B3C" stroke-width="6" stroke-linejoin="round" style="filter:drop-shadow(0 6px 6px #0005)"/></svg>`;
/* tokoh: badan setengah, titik 0,0 = tengah leher */
const kunci=(w,c='#fff')=>`<svg width="${w}" height="${w}" viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3" fill="${c}"/><path d="M8 10V7a4 4 0 018 0v3" fill="none" stroke="${c}" stroke-width="2.600"/></svg>`;
function orang(p,small){const K={
 apj:{kulit:'#E9B48C',baju:'#F4F7FA',dalam:'#10A597',hijab:'#10A597'},
 admin:{kulit:'#DFA67C',baju:'#1D5DD2',rambut:'#241A17',kaca:1},
 gudang:{kulit:'#C98D62',baju:'#1F3A5C',rambut:'#1B1412',topi:'#F08A5D'},
 sales:{kulit:'#E0A880',baju:'#F08A5D',rambut:'#2B1D17',dasi:0},
 keu:{kulit:'#EDBB95',baju:'#5B4BB7',rambut:'#33201A',bob:1}}[p];let s='';
 if(K.bob)s+=`<path d="M-88-120C-96-215 96-215 88-120L92-22Q60 6 40-20H-40Q-60 6-92-22Z" fill="${K.rambut}"/>`;
 s+=`<path d="M-175 330C-180 120-160 52-60 30H60C160 52 180 120 175 330Z" fill="${K.baju}"/>`;
 s+=`<path d="M-128 330C-130 230-128 190-118 160M128 330C130 230 128 190 118 160" stroke="#0002" stroke-width="7" fill="none"/>`;
 if(p=='apj')s+=`<path d="M-46 30L0 190L46 30Z" fill="${K.dalam}"/><path d="M-60 30L-84 100L0 210L84 100L60 30L0 190Z" fill="#DDE5EC"/><rect x="62" y="205" width="72" height="8" rx="4" fill="#C3CED8"/><path d="M78 205v-26M92 205v-34" stroke="#1D5DD2" stroke-width="8" stroke-linecap="round"/>`;
 s+=`<path d="M-34-30H34V34Q0 74-34 34Z" fill="${K.kulit}"/><path d="M-34 0Q0 36 34 0V14Q0 48-34 14Z" fill="#0002"/>`;
 if(p=='admin'||p=='sales')s+=`<path d="M-52 24L0 84L-26 110L-72 40ZM52 24L0 84L26 110L72 40Z" fill="#fff" opacity=".92"/>`;
 if(p=='keu')s+=`<path d="M-46 24L0 120L46 24L60 34L0 170L-60 34Z" fill="#fff"/>`;
 if(p=='gudang')s+=`<path d="M-95 45L-70 330M95 45L70 330" stroke="#F6E05E" stroke-width="24"/><text x="0" y="150" text-anchor="middle" font-weight="700" font-size="28" fill="#F08A5D">GUDANG</text>`;
 if(!K.hijab&&!K.bob)s+=`<circle cx="-80" cy="-92" r="17" fill="${K.kulit}"/><circle cx="80" cy="-92" r="17" fill="${K.kulit}"/>`;
 s+=`<path d="M-78-125C-78-195 78-195 78-125V-80C78-20 36 6 0 6S-78-20-78-80Z" fill="${K.kulit}"/>`;
 s+=`<ellipse cx="-31" cy="-88" rx="7.500" ry="10" fill="#1B2430"/><ellipse cx="31" cy="-88" rx="7.500" ry="10" fill="#1B2430"/><path d="M-45-112q14-9 27 0M18-112q14-9 27 0" stroke="#3a2620" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-5-66q5 7 10 0" stroke="#0003" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-24-44Q0-18 24-44Z" fill="#fff" stroke="#8c4a3a" stroke-width="4" stroke-linejoin="round"/><circle cx="-50" cy="-62" r="12" fill="#E5735A" opacity=".28"/><circle cx="50" cy="-62" r="12" fill="#E5735A" opacity=".28"/>`;
 if(K.kaca)s+=`<g fill="#fff3" stroke="#152B3C" stroke-width="5"><rect x="-56" y="-108" width="48" height="40" rx="14"/><rect x="8" y="-108" width="48" height="40" rx="14"/><path d="M-8-92h16"/></g>`;
 if(K.hijab)s+=`<path fill-rule="evenodd" d="M0-206C-120-206-112-90-104-20C-98 40-120 60-100 84Q0 130 100 84C120 60 98 40 104-20C112-90 120-206 0-206ZM0-160C48-160 66-130 66-92C66-36 34-4 0-4S-66-36-66-92C-66-130-48-160 0-160Z" fill="${K.hijab}"/><path d="M-60 20Q0 70 74 44" stroke="#0002" stroke-width="7" fill="none"/>`;
 else if(K.topi)s+=`<path d="M-86-132C-86-226 86-226 86-132Z" fill="${K.topi}"/><path d="M-92-136Q0-160 92-136Q104-118 84-118Q0-136-84-118Q-104-118-92-136Z" fill="#D9703F"/>`;
 else if(K.bob)s+=`<path d="M-84-100C-94-205 94-205 84-100C70-124 50-146 10-150C-30-150-66-130-84-100Z" fill="${K.rambut}"/>`;
 else if(p=='sales')s+=`<path d="M-84-104C-100-216 40-226 74-180C94-164 88-124 82-104C78-130 66-146 50-150C10-136-40-140-62-146C-76-134-80-120-84-104Z" fill="${K.rambut}"/>`;
 else s+=`<path d="M-84-104C-92-210 92-210 84-104C80-130 70-146 50-150H-50C-70-146-80-130-84-104Z" fill="${K.rambut}"/>`;
 return s}
const props={apj:'<g transform="translate(95 215) rotate(8)"><rect x="-55" y="-75" width="110" height="145" rx="10" fill="#A7744A"/><rect x="-44" y="-58" width="88" height="118" fill="#fff"/><path d="M-30-34h60M-30-12h60M-30 10h40" stroke="#B8C6D6" stroke-width="7"/><rect x="-22" y="-86" width="44" height="22" rx="6" fill="#8794A3"/></g>',
 gudang:'<g transform="translate(0 255)"><rect x="-125" y="-70" width="250" height="180" fill="#D0AE82"/><rect x="-22" y="-70" width="44" height="180" fill="#BC9767"/><rect x="45" y="-45" width="58" height="40" fill="#fff"/><rect x="-145" y="0" width="46" height="66" rx="22" fill="#C98D62"/><rect x="99" y="0" width="46" height="66" rx="22" fill="#C98D62"/></g>',
 sales:'<g transform="translate(-60 220) rotate(-8)"><rect x="-80" y="-58" width="160" height="116" rx="14" fill="#152B3C"/><rect x="-69" y="-47" width="138" height="94" rx="6" fill="#EAF2FF"/><path d="M-50 28L-20 0L6 14L48-28" stroke="#34B06E" stroke-width="10" fill="none"/></g>',admin:'',keu:''};
const org=(p,x,y,s,pr=1)=>`<svg style="left:${x-220*s}px;top:${y-220*s}px" width="${440*s}" height="${550*s}" viewBox="-220 -220 440 550">${orang(p)}${pr?props[p]:''}</svg>`;
const muka=(p,w,bg)=>`<svg width="${w}" height="${w}" viewBox="-130 -215 260 260" style="border-radius:50%;background:${bg};flex:none">${orang(p)}</svg>`;
/* ikon menu */
const I={Home:'<path d="M4 12L12 5L20 12V20H4Z"/>',Dashboard:'<path d="M3 17L9 10L13 14L21 6"/>',Penjualan:'<path d="M6 3h9l4 4v14H6Z"/>',Persediaan:'<rect x="8" y="3" width="8" height="8"/><rect x="3" y="12" width="8" height="8"/><rect x="13" y="12" width="8" height="8"/>',Pembelian:'<path d="M3 5h3l2 10h10l2-7H7M9 19h.1M17 19h.1"/>',Keuangan:'<rect x="3" y="6" width="18" height="13" rx="1"/><path d="M3 10h18"/>',Akuntansi:'<rect x="5" y="3" width="14" height="18"/><path d="M8 7h8"/>',Kontak:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-8 16-8 16 0"/>',Laporan:'<path d="M5 20v-7M12 20V5M19 20V10"/>',Pengaturan:'<circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2 2M16.400 16.400l2 2M18.400 5.600l-2 2M7.600 16.400l-2 2"/>'};
const ic=(n,c='#fff')=>`<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${I[n]}</svg>`;
const mn=(n,y,o={})=>`<div class="mn abs" style="top:${y}px;${o.lock?'opacity:.42':''}">${ic(n)}<span>${n}</span>${o.lock?kunci(30):o.buka?'⌄':'›'}</div>`;
const step=(n,a,b)=>`<div class="jd ct" style="top:236px;font-size:78px"><div class="langkah"><i>${n}</i>Langkah ${n} dari 2</div><small class="b" style="margin-top:-6px">${a}</small>${b}</div>`;
