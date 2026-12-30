/* Alat gambar + semua tokoh. Semua gerak dihitung dari waktu t supaya render selalu sama. */
const cv=document.getElementById('cv'),c=cv.getContext('2d'),W=1080,H=1920;
const INK='#17171f',KULIT='#f3d7bd',HIJAU='#3f9a63',COKLAT='#5b3722',LW=9,TAU=Math.PI*2;
const lerp=(a,b,k)=>a+(b-a)*k,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),seg=(t,a,b)=>clamp((t-a)/(b-a));
const io=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,out=k=>1-Math.pow(1-k,3),back=k=>{const a=1.7;return 1+(a+1)*Math.pow(k-1,3)+a*Math.pow(k-1,2)};
const nz=(t,s=0)=>Math.sin(t*1.31+s*7.13)*.5+Math.sin(t*2.71+s*3.37)*.3+Math.sin(t*.613+s*1.71)*.2;
const hash=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};
function grp(x,y,s,r,f){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(s[0],s[1]);else c.scale(s,s);f();c.restore()}
function cat(isi,garis=INK,lw=LW){if(isi){c.fillStyle=isi;c.fill()}if(garis){c.strokeStyle=garis;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke()}}
function P(d,isi,garis=INK,lw=LW){const p=new Path2D(d);if(isi){c.fillStyle=isi;c.fill(p)}if(garis){c.strokeStyle=garis;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p)}}
function L(d,w=LW,g=INK){P(d,null,g,w)}
function O(x,y,rx,ry,isi,garis=INK,lw=LW){c.beginPath();c.ellipse(x,y,rx,ry??rx,0,0,TAU);cat(isi,garis,lw)}
function R(x,y,w,h,r,isi,garis=INK,lw=LW){c.beginPath();c.roundRect(x,y,w,h,r);cat(isi,garis,lw)}
function bayang(x,y,w){c.save();c.globalAlpha=.2;O(x,y,w,w*.14,'#12202a',null);c.restore()}

/* VARIAN tokoh utama. A = rambut kuncir + jas putih, B = kacamata + celemek hijau */
const V='A'; /* tokoh terpilih: A */
const KU2='#ffd54f',RAMBUT='#262530',TANGAN='#f6f6f6';
/* lengan: garis tipis + tangan bulat putih. Varian B: lengan baju putih tebal */
function garisLengan(g,hx,hy,tabung){if(tabung){L(g,46);L(g,28,'#fff');O(hx,hy,17,17,KULIT,INK,8)}else{L(g,15);O(hx,hy,20,20,TANGAN,INK,9)}}
function lengan(sx,sy,hx,hy,o={}){const n=150,b=o.siku??1;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=2*n-2;if(d>m){hx=sx+dx/d*m;hy=sy+dy/d*m;dx=hx-sx;dy=hy-sy;d=m}
  const h=Math.sqrt(Math.max(0,n*n-d*d/4))*.8,ex=sx+dx/2-dy/d*h*b,ey=sy+dy/2+dx/d*h*b;garisLengan(`M${sx},${sy} L${ex},${ey} L${hx},${hy}`,hx+dx/d*10,hy+dy/d*10,o.tabung)}
function kaki(o,tinggi=225){const j=o.jalan;const a=j!=null?Math.sin(j*TAU)*70:0,la=j!=null?Math.max(0,Math.cos(j*TAU))*44:0,lb=j!=null?Math.max(0,-Math.cos(j*TAU))*44:0;
  [[-44,a,la],[44,-a,lb]].forEach(([x,dx,up])=>{const fx=x+dx+(x<0?-4:6),fy=-18-up;L(`M${x},${-tinggi} Q${x+dx*.2+4},${-tinggi/2-up*.5} ${fx},${fy}`,16);O(fx+(o.arah?14:x<0?-10:8),fy,42,22,INK,INK,3)})}

/* wajah sederhana: mata garis/titik, mulut garis, pipi merah */
function mata1(x,y,s,f,u=1){const [lx,ly]=f.lihat||[0,0],m=(f.kedip||0)>.5?'tutup':(f.mata||'buka'),al=f.alis||0;
  grp(x,y,u,0,()=>{
    if(m==='senang')L('M-23,8 Q0,-24 23,8',11);
    else if(m==='binar'){O(0,0,25,31,INK,null);O(-8,-11,9,11,'#fff',null);O(9,10,5,6,'#fff',null);P('M8,-12 l3,-8 3,8 8,3 -8,3 -3,8 -3,-8 -8,-3 Z','#ffd54f',null)}
    else if(m==='kosong'){O(0,0,31,33,'#fff',INK,8);O(lx*13,ly*8,6.5,7,INK,null)}
    else if(m==='pusing'){let g='M0,0';for(let i=1;i<44;i++){const a=i*.36+(f.pt||0)*s,q=i*.62;g+=` L${(Math.cos(a)*q).toFixed(1)},${(Math.sin(a)*q).toFixed(1)}`}L(g,6)}
    else if(m==='tutup')L('M-23,-4 Q0,22 23,-4',11);
    else if(m==='sayu'||m==='sinis'){const k=m==='sinis'?-s*5:s*6;c.save();P(`M-40,${-4+k*1.3} L40,${-4-k*1.3} L40,40 L-40,40 Z`,null,null);c.beginPath();c.moveTo(-40,-3+k*1.5);c.lineTo(40,-3-k*1.5);c.lineTo(40,40);c.lineTo(-40,40);c.clip();O(lx*10,3,12,15,INK,null);c.restore();L(`M-27,${-3+k} L27,${-3-k}`,10)}
    else{const g=m==='lebar'?1.22:1;O(lx*12,ly*8,11.5*g,15.5*g,INK,null);O(lx*12-4,ly*8-6,4*g,4*g,'#fff',null)}
    if(f.panda){c.globalAlpha=f.panda;P('M-31,14 Q0,58 31,14 Q0,34 -31,14 Z','#6d5a80',null);c.globalAlpha=1}
    if(f.kantung){c.globalAlpha=f.kantung;L('M-20,24 Q0,35 20,24',6,'#a07f9c');c.globalAlpha=1}})}
function wajah(f,o={}){const tx=(f.putar||0)*(o.geser||34)+(o.x0||0),ey=o.mataY??10,dx=o.jarak??51;
  const pp=f.pipi??.9;if(pp){c.globalAlpha=pp;for(const s of[-1,1])O(tx+s*(dx+30),ey+44,27,17,'#ecaaa0',null);c.globalAlpha=1}
  for(const s of[-1,1]){const x=tx+s*dx;
    if(o.kacamata){c.globalAlpha=.55;O(x,ey,38,38,'#fff',null);c.globalAlpha=1}
    mata1(x,ey,s,f,o.kacamata?.86:1);
    if(o.kacamata)O(x,ey,38,38,null,INK,8);
    const al=f.alis||0;if(Math.abs(al)>.25&&!o.tanpaAlis){const ay=ey-(o.kacamata?56:42)-(f.alisY||0)*.6;L(`M${x-s*25},${ay-al*13} L${x+s*25},${ay+al*11}`,o.alisTebal||10)}}
  if(f.air!=null){for(const s of[-1,1]){const x=tx+s*dx,w=Math.sin(f.air*14+s)*3;P(`M${x-15},${ey+16} Q${x-22+w},${ey+70} ${x-17},${ey+116} Q${x},${ey+128} ${x+17},${ey+116} Q${x+22-w},${ey+70} ${x+15},${ey+16} Z`,'#8fd3f5',INK,6);L(`M${x-3},${ey+34+(f.air*160)%50} l0,18`,6,'#fff')}}
  const mx=tx,my=o.mulutY??70;
  const M={senyum:()=>L(`M${mx-24},${my} Q${mx},${my+20} ${mx+24},${my-2}`,11),
    lebar:()=>{P(`M${mx-36},${my-12} L${mx+36},${my-12} Q${mx+32},${my+34} ${mx},${my+34} Q${mx-32},${my+34} ${mx-36},${my-12} Z`,'#8d2f3a',INK,9);O(mx,my+22,15,7,'#ef7f86',null)},
    datar:()=>L(`M${mx-24},${my+4} L${mx+24},${my+4}`,11),
    kaku:()=>L(`M${mx-28},${my+6} Q${mx-6},${my+14} ${mx+28},${my-8}`,11),
    masam:()=>L(`M${mx-32},${my+18} Q${mx},${my-16} ${mx+32},${my+18}`,12),
    nangis:()=>{P(`M${mx-38},${my+34} Q${mx-34},${my-10} ${mx},${my-10} Q${mx+34},${my-10} ${mx+38},${my+34} Q${mx},${my+20} ${mx-38},${my+34} Z`,'#8d2f3a',INK,9)},
    kunyah:()=>L(`M${mx-13},${my+4} Q${mx},${my+10} ${mx+13},${my+4}`,11),
    sedih:()=>L(`M${mx-22},${my+14} Q${mx},${my-6} ${mx+22},${my+14}`,11),
    ombak:()=>L(`M${mx-32},${my+8} q8,-14 16,0 t16,0 t16,0 t16,0`,9),
    o:()=>O(mx,my+6,11,15,'#8d2f3a',INK,8)};(M[f.mulut||'senyum'])()}
function keringat(f){if(f.keringat!=null){const k=f.keringat%1;c.globalAlpha=1-Math.pow(k,3);grp(f.kx||150,-60+k*80,1,0,()=>P('M0,-32 Q28,8 0,22 Q-28,8 0,-32 Z','#8fd3f5',INK,7));c.globalAlpha=1}}

function kepalaAku(f){
  if(V==='A'){
    const bt=f.botak||0;grp(152-bt*22,-34,1-bt*.5,.24+(f.kuncir||0),()=>O(8,-4,41,78,RAMBUT));
    O(0,0,150,148,KULIT);
    c.save();c.beginPath();c.ellipse(0,0,147,145,0,0,TAU);c.clip();P('M-190,30 L-146,4 Q-20,-62 80,-128 L120,-190 L-190,-190 Z',RAMBUT,null);if(!bt)L('M-124,-26 Q-92,-62 -46,-70 Q-88,-54 -124,-26',5,'#f6eee6');
    if(bt){O(-10,-128,128*bt,74*bt,KULIT,null);if(bt>.6)L('M-44,-122 Q-20,-138 8,-134',8,'#fff')}c.restore();
    if(bt>.5)[[-46,-140,-26],[-8,-148,6],[34,-143,30]].forEach(([x,y,q])=>L(`M${x},${y} q${q*.2},-26 ${q},-40`,6));
    O(0,0,150,148,null);wajah(f,{x0:-8});keringat({...f,kx:-150});
  }else{
    O(0,0,148,146,KULIT);
    c.save();c.beginPath();c.ellipse(0,0,146,144,0,0,TAU);c.clip();P('M-170,60 L-124,24 Q-92,-14 -36,-16 L124,-18 Q136,-4 142,36 L190,40 L190,-190 L-190,-190 Z','#2a1f1a',null);c.restore();
    L('M-146,20 L-150,46',12);L('M146,14 L149,38',12);O(0,0,148,146,null,INK,12);
    wajah({...f,pipi:(f.pipi??.9)*.5,putar:f.putar??.45},{kacamata:true,tanpaAlis:true,jarak:40,geser:62,mataY:6,mulutY:72});keringat(f)}}
const KRDG='#b4506a',KRDG2='#8f3a52';
function kepalaOwner(f){const KRDG=f.krdg||'#b4506a',KRDG2=f.krdg2||'#8f3a52';/* ibu paruh baya berkerudung */
  P('M-160,70 Q-196,-158 0,-172 Q196,-158 160,70 Q150,128 96,150 L-96,150 Q-150,128 -160,70 Z',KRDG);
  O(0,10,122,120,KULIT,INK,9);
  c.save();c.beginPath();c.ellipse(0,10,118,116,0,0,TAU);c.clip();P('M-130,-50 Q0,-112 130,-50 L130,-140 L-130,-140 Z',KRDG2,INK,8);c.restore();
  wajah({...f,pipi:f.pipi??.8},{jarak:46,mataY:12,mulutY:72,alisTebal:12});
  c.globalAlpha=.5;const tx=(f.putar||0)*34;for(const s of[-1,1])L(`M${tx+s*36},62 Q${tx+s*46},74 ${tx+s*42},88`,5,'#a8765c');c.globalAlpha=1;
  L('M-120,-84 Q-84,-130 -26,-142',9,'#d17c93')}
function dadaKerudung(f){const KRDG=f.krdg||'#b4506a',KRDG2=f.krdg2||'#8f3a52';P('M-104,-486 Q-124,-400 -40,-372 Q4,-342 50,-374 Q124,-404 104,-486 Z',KRDG);L('M-66,-440 Q-10,-388 74,-430',6,KRDG2);O(30,-404,12,12,'#ffd54f',INK,6)}
function kepalaPasien(f){if(f.panjang)P('M-150,-20 Q-176,-172 0,-172 Q176,-172 150,-20 L166,150 Q120,176 84,150 L-84,150 Q-120,176 -166,150 Z',f.rambut||'#9a9aa3');O(0,0,148,146,KULIT);wajah(f);c.save();c.beginPath();c.ellipse(0,0,145,143,0,0,TAU);c.clip();P('M-160,10 Q-126,-10 -112,-62 Q0,-104 112,-62 Q126,-10 160,10 L160,-190 L-160,-190 Z',f.rambut||'#9a9aa3',null);c.restore();O(0,0,148,146,null)}
function kepalaDede(f){O(0,0,118,114,KULIT);
  wajah({pipi:1,...f},{jarak:40,mataY:12,mulutY:52,geser:24});
  c.save();c.beginPath();c.ellipse(0,0,115,111,0,0,TAU);c.clip();P('M-130,-20 Q-60,-66 0,-64 Q70,-66 130,-20 L130,-140 L-130,-140 Z',RAMBUT,null);c.restore();O(0,0,118,114,null);
  L('M0,-112 Q-6,-156 -32,-160',11);L('M2,-112 Q12,-152 36,-150',11)}

/* tokoh dewasa. asal = telapak kaki. t1/t2 = tangan [x,y,arah siku], 70 px di atas ukuran lama karena kaki lebih panjang */
function tokoh(o){const s=(o.s||1)*.92;bayang(o.x,o.y+4,150*s);
  grp(o.x,o.y,[(o.balik?-1:1)*s,s],o.miring||0,()=>{const nap=Math.sin((o.t||0)*2.6)*4,jenis=o.jenis||'aku',tb=jenis==='aku'&&V==='B';
    c.translate(0,o.jalan!=null?-Math.abs(Math.sin(o.jalan*TAU))*14:0);kaki(o);c.translate(0,-70);
    const bl=tb?-62:-98,by=(tb?-420:-448)+nap*.5,t1=o.t1||[-138,-150,1],t2=o.t2||[138,-150,-1];
    const la=()=>o.tanpa1||lengan(bl,by,t1[0],t1[1],{siku:t1[2],tabung:tb}),lb=()=>o.tanpa2||lengan(-bl,by,t2[0],t2[1],{siku:t2[2],tabung:tb});
    if(o.belakang1)la();if(o.belakang2)lb();
    if(o.baju==='toga'){P('M-104,-478 L104,-478 L156,-118 Q0,-96 -156,-118 Z','#2f3042');L('M0,-400 L0,-112',6,'#555770');P('M-66,-478 L0,-372 L66,-478 L36,-478 L0,-424 L-36,-478 Z',HIJAU,INK,7);L('M-70,-300 L-92,-130',8,KU2);L('M70,-300 L92,-130',8,KU2)}
    else if(o.baju==='polos'){R(-106,-478,212,330,4,'#8ccaa1');P('M-34,-478 L0,-432 L34,-478 Z',KULIT,INK,7);R(-106,-194,212,46,3,'#464f74')}
    else if(jenis==='aku'&&!tb){
      const g=c.createLinearGradient(0,-480,0,-150);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#e9e9ec');
      R(-106,-478,212,330,4,g);P('M-28,-478 L30,-478 L25,-190 L-20,-190 Z','#8ccaa1',INK,8);R(-106,-194,212,46,3,'#464f74');R(-74,-396,48,34,7,'#3fae6c',INK,7);
    }else if(tb){
      P('M-72,-390 L-72,-462 Q-68,-486 -40,-486 L40,-486 Q68,-486 72,-462 L72,-390 Z','#fff');
      P('M-84,-396 L84,-396 L92,-146 Q0,-134 -92,-146 Z','#4b9d6c',INK,10);
    }else if(jenis==='owner'){
      P('M-104,-478 L104,-478 L122,-146 L-122,-146 Z',o.warna||'#f1dfc6');L('M0,-380 L0,-240',6);[-330,-285].forEach(y=>O(0,y,6,6,'#fff',INK,4));
      P('M-114,-236 L114,-236 L132,-120 Q0,-106 -132,-120 Z','#6c5a8e');
    }else{R(-106,-478,212,330,4,o.warna||'#e7b35c');L('M0,-478 L0,-196',7);R(-106,-194,212,46,3,'#5b6472')}
    if(o.jas){R(-106,-478,212,330,4,'#fff');P('M-28,-478 L30,-478 L25,-190 L-20,-190 Z','#8ccaa1',INK,8);R(-106,-194,212,46,3,'#464f74');R(-74,-360,48,34,7,'#3fae6c',INK,7)}
    if(jenis==='owner')dadaKerudung(o.f||{});
    if(o.diBadan)o.diBadan();
    if(o.sedekap){L('M100,-440 L134,-306 L-58,-268',15);O(-68,-266,20,20,TANGAN);L('M-100,-440 L-134,-318 L64,-306',15);O(76,-306,20,20,TANGAN)}
    const dasar=jenis==='aku'?-608:jenis==='owner'?-606:-608;
    grp((o.kx||0),dasar+nap+(o.ky||0),1,o.kepala||0,()=>{jenis==='aku'?kepalaAku(o.f||{}):jenis==='owner'?kepalaOwner(o.f||{}):kepalaPasien(o.f||{})});
    if(o.diDepan)o.diDepan();
    if(!o.sedekap){if(!o.belakang1)la();if(!o.belakang2)lb()}
    if(o.palingDepan)o.palingDepan()})}

/* Dede, asal = pantat/bawah badan */
function dede(o){grp(o.x,o.y,[(o.balik?-1:1)*(o.s||1),o.s||1],o.r||0,()=>{const a=o.ayun||0;
  if(o.kaki!=='tidur')[[-28,a],[28,-a]].forEach(([x,d])=>{const g=`M${x},-14 L${x+d*18+(x<0?-10:10)},56`;L(g,15);O(x+d*20+(x<0?-14:14),62,25,15,INK,INK,3)});
  P('M-62,-138 Q0,-158 62,-138 L70,-6 Q0,14 -70,-6 Z','#ffd44d');P('M0,-98 l9,18 20,3 -14,14 3,20 -18,-9 -18,9 3,-20 -14,-14 20,-3 Z','#fff',INK,5);
  const t1=o.t1||[-120,-60],t2=o.t2||[120,-60];
  for(const[sx,t]of[[-54,t1],[54,t2]]){const g=`M${sx},-118 L${t[0]},${t[1]}`;L(g,14);O(t[0],t[1],16,16,TANGAN,INK,8)}
  grp(0,-242,1,o.kepala||0,()=>kepalaDede(o.f||{}))})}
