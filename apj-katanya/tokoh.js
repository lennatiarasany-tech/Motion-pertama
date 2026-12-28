/* Alat gambar + semua tokoh. Semua gerak dihitung dari waktu t supaya render selalu sama. */
const cv=document.getElementById('cv'),c=cv.getContext('2d'),W=1080,H=1920;
const INK='#17171f',KULIT='#f3d3b3',HIJAU='#3f9a63',COKLAT='#5b3722',LW=9,TAU=Math.PI*2;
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

/* lengan dua ruas: bahu -> siku -> tangan */
function lengan(sx,sy,hx,hy,o={}){const n=o.n||150,b=o.siku??1,w=o.w||44;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy)||1;const m=2*n-2;if(d>m){hx=sx+dx/d*m;hy=sy+dy/d*m;dx=hx-sx;dy=hy-sy;d=m}
  const h=Math.sqrt(Math.max(0,n*n-d*d/4)),ex=sx+dx/2-dy/d*h*b,ey=sy+dy/2+dx/d*h*b;
  const g=`M${sx},${sy} L${ex},${ey} L${hx},${hy}`;O(hx+dx/d*4,hy+dy/d*4,w*.46,w*.46,KULIT);L(g,w);L(g,w-17,o.warna||'#fff');
  if(o.warna!=null||1)O(hx+dx/d*12,hy+dy/d*12,w*.45,w*.45,KULIT)}
function kaki(o,warna='#2c3550',tinggi=170){const j=o.jalan;const a=j!=null?Math.sin(j*TAU)*62:0,la=j!=null?Math.max(0,Math.cos(j*TAU))*40:0,lb=j!=null?Math.max(0,-Math.cos(j*TAU))*40:0;
  [[-42,a,la],[42,-a,lb]].forEach(([x,dx,up])=>{const fx=x+dx,fy=-14-up;L(`M${x},${-tinggi} Q${x+dx*.2+8},${-tinggi/2-up*.5} ${fx},${fy}`,30);L(`M${x},${-tinggi} Q${x+dx*.2+8},${-tinggi/2-up*.5} ${fx},${fy}`,13,warna);O(fx+(o.arah||0)*14,fy,40,17,INK,INK,4)})}

/* wajah: mata, alis, mulut. f={mata,alis,mulut,lihat:[x,y],putar,pipi,keringat,kantung,kacamata} */
function wajah(f,o={}){const tx=(f.putar||0)*38,[lx,ly]=f.lihat||[0,0],ey=o.mataY??10,dx=o.jarak??58,kd=f.kedip||0;
  if(f.pipi!==0){c.globalAlpha=f.pipi??.75;O(tx-98,ey+52,28,17,'#ee9a94',null);O(tx+98,ey+52,28,17,'#ee9a94',null);c.globalAlpha=1}
  for(const s of[-1,1]){const x=tx+s*dx;
    if(o.kacamata)O(x,ey,48,48,'#ffffff',INK,8);
    if(f.kantung){c.globalAlpha=f.kantung;L(`M${x-24},${ey+(o.kacamata?26:24)} Q${x},${ey+(o.kacamata?38:36)} ${x+24},${ey+(o.kacamata?26:24)}`,8,'#a883a8');c.globalAlpha=1}
    const m=kd>.5?'tutup':(f.mata||'buka'),px=x+lx*17,py=ey+ly*15;
    if(m==='senang')L(`M${x-24},${ey+10} Q${x},${ey-26} ${x+24},${ey+10}`,10);
    else if(m==='tutup')L(`M${x-24},${ey-2} Q${x},${ey+18} ${x+24},${ey-2}`,10);
    else{const r=m==='lebar'?12:15;if(!o.kacamata&&m!=='titik')O(x,ey,30,m==='lebar'?35:31,'#fff',INK,7);
      O(px,py,r,r*1.15,INK,null);O(px-5,py-6,4.5,4.5,'#fff',null);
      if(m==='sayu'||m==='sinis'){const rr=o.kacamata?44:30,cut=m==='sinis'?-4:-3,t=m==='sinis'?s*-9:s*7;
        c.save();c.beginPath();c.ellipse(x,ey,rr,rr,0,0,TAU);c.clip();P(`M${x-60},${ey-70} L${x+60},${ey-70} L${x+60},${ey+cut+t} L${x-60},${ey+cut-t} Z`,o.kelopak||'#e6bd99',INK,8);c.restore();if(o.kacamata)O(x,ey,48,48,null,INK,8);else O(x,ey,30,31,null,INK,7)}}
    const al=f.alis||0,ay=ey-(o.kacamata?66:58)-(f.alisY||0);
    /* alis>0 sedih (dalam naik), <0 marah (dalam turun) */
    L(`M${x-s*30},${ay-al*18} Q${x},${ay-9-Math.abs(al)*3} ${x+s*30},${ay+al*16}`,o.alisTebal||10,o.alisWarna||INK)}
  if(o.kacamata){L(`M${tx-10},${ey-6} Q${tx},${ey-16} ${tx+10},${ey-6}`,8)}
  const mx=tx*1.1+(f.mulutX||0),my=o.mulutY??76;
  const M={senyum:()=>L(`M${mx-30},${my} Q${mx},${my+30} ${mx+30},${my}`,10),
    lebar:()=>{P(`M${mx-42},${my-10} Q${mx},${my-2} ${mx+42},${my-10} Q${mx+36},${my+44} ${mx},${my+44} Q${mx-36},${my+44} ${mx-42},${my-10} Z`,'#8d2f3a');c.save();c.beginPath();c.ellipse(mx,my+38,22,14,0,0,TAU);c.clip();O(mx,my+38,22,14,'#ef7f86',null);c.restore()},
    datar:()=>L(`M${mx-28},${my+6} L${mx+28},${my+6}`,10),
    kaku:()=>L(`M${mx-34},${my+4} Q${mx-10},${my+14} ${mx+34},${my-6}`,10),
    masam:()=>L(`M${mx-38},${my+20} Q${mx},${my-14} ${mx+38},${my+20}`,11),
    sedih:()=>L(`M${mx-26},${my+16} Q${mx},${my-6} ${mx+26},${my+16}`,10),
    ombak:()=>L(`M${mx-36},${my+10} q9,-15 18,0 t18,0 t18,0 t18,0`,9),
    o:()=>O(mx,my+10,14,18,'#8d2f3a',INK,8)};(M[f.mulut||'senyum'])();
}
function keringat(f){if(f.keringat!=null){const k=f.keringat%1;c.globalAlpha=1-Math.pow(k,3);grp(166,-40+k*80,1,0,()=>{P('M0,-34 Q30,8 0,24 Q-30,8 0,-34 Z','#8fd3f5',INK,7)});c.globalAlpha=1}}

function kepalaAku(f){
  P('M-170,108 Q-204,-50 -154,-126 Q-88,-196 0,-196 Q88,-196 154,-126 Q204,-50 170,108 Q146,142 100,122 L-100,122 Q-146,142 -170,108 Z',COKLAT);
  O(0,0,144,144,KULIT);
  wajah(f,{kacamata:true,jarak:57});
  P('M-149,34 Q-172,-150 0,-176 Q172,-150 149,34 Q146,-30 104,-74 Q50,-52 -14,-78 Q-62,-52 -112,-60 Q-144,-24 -149,34 Z',COKLAT);
  L('M-104,-112 Q-60,-150 -4,-152',11,'#8a5b3c');keringat(f)}
function kepalaOwner(f){
  O(-144,14,26,32,KULIT);O(144,14,26,32,KULIT);O(0,0,144,144,KULIT);
  c.globalAlpha=.5;L('M-40,-84 Q0,-92 40,-84',6,'#b98a66');c.globalAlpha=1;
  wajah({...f,pipi:f.pipi??.25},{jarak:56,mataY:-2,mulutY:88,alisTebal:18,alisWarna:'#2e2d35',kelopak:'#e2b892'});
  const tx=(f.putar||0)*42;
  L(`M${tx-8},18 Q${tx+20},42 ${tx-6},44`,8);
  P(`M${tx},56 Q${tx-34},40 ${tx-64},72 Q${tx-30},78 ${tx},68 Q${tx+30},78 ${tx+64},72 Q${tx+34},40 ${tx},56 Z`,'#3a3941',INK,6);
  P('M-148,6 Q-166,-120 -84,-158 Q0,-196 84,-158 Q166,-120 148,6 Q130,-20 124,-74 Q88,-112 30,-108 Q-40,-120 -122,-76 Q-130,-20 -148,6 Z','#3a3941');
  L('M-142,-14 Q-148,-54 -134,-86',10,'#a5a4ae');L('M142,-14 Q148,-54 134,-86',10,'#a5a4ae')}
function kepalaPasien(f,j){
  if(j==='hijab'){P('M-168,60 Q-190,-170 0,-184 Q190,-170 168,60 Q170,170 90,196 L-90,196 Q-170,170 -168,60 Z','#c98bb9');O(0,8,122,126,KULIT);wajah(f,{jarak:48});L('M-60,176 Q0,206 80,160',7,'#8f5a82')}
  else{O(0,0,144,144,KULIT);wajah(f);P('M-146,-6 Q-160,-160 0,-170 Q160,-160 146,-6 Q120,-80 60,-84 L-70,-84 Q-120,-80 -146,-6 Z','#8d8d96')}}
function kepalaDede(f){
  O(-116,14,20,24,KULIT);O(116,14,20,24,KULIT);O(0,0,118,114,KULIT);
  c.save();c.scale(.86,.86);wajah({pipi:.95,...f},{jarak:52,mataY:16,mulutY:62});c.restore();
  P('M-114,-20 Q-112,-122 0,-128 Q112,-122 114,-20 Q84,-74 34,-70 Q10,-52 -20,-74 Q-78,-74 -114,-20 Z',INK);
  L('M0,-126 Q-6,-168 -34,-172',11);L('M2,-126 Q12,-164 38,-162',11)}

/* tokoh dewasa. titik asal = telapak kaki. t1/t2 = tangan [x,y,arah siku] relatif titik asal */
function tokoh(o){const s=o.s||1;bayang(o.x,o.y+4,150*s);
  grp(o.x,o.y,[(o.balik?-1:1)*s,s],o.miring||0,()=>{const nap=Math.sin((o.t||0)*2.6)*4,jenis=o.jenis||'aku';
    c.translate(0,o.jalan!=null?-Math.abs(Math.sin(o.jalan*TAU))*14:0);
    const warna={aku:'#ffffff',owner:'#5d86cf',hijab:'#e9b7d8',bapak:'#e7b35c'}[jenis];
    kaki(o,jenis==='owner'?'#41454f':jenis==='hijab'?'#6d5a86':'#2c3550');
    const bl=jenis==='owner'?-98:-84,by=-430+nap*.5;
    const t1=o.t1||[-130,-150,1],t2=o.t2||[130,-150,-1];
    const la=()=>lengan(bl,by,t1[0],t1[1],{siku:t1[2],warna}),lb=()=>o.tanpa2||lengan(-bl,by,t2[0],t2[1],{siku:t2[2],warna});
    if(o.belakang1)la();if(o.belakang2)lb();
    if(jenis==='aku'){
      P('M-92,-470 Q0,-496 92,-470 L108,-160 L-108,-160 Z','#fff');
      P('M-58,-405 L58,-405 L64,-318 L112,-300 L120,-140 Q0,-126 -120,-140 L-112,-300 L-64,-318 Z',HIJAU);
      L('M-56,-405 L-66,-474',14);L('M56,-405 L66,-474',14);L('M-56,-407 L-66,-474',5,HIJAU);L('M56,-407 L66,-474',5,HIJAU);
      P('M-40,-262 L40,-262 L36,-196 Q0,-186 -36,-196 Z','#4fb277',INK,7);
      R(-4,-384,48,30,6,'#fff',INK,6);L('M8,-369 L32,-369',5,'#9aa');
      P('M-46,-482 L0,-440 L-30,-424 Z','#fff',INK,7);P('M46,-482 L0,-440 L30,-424 Z','#fff',INK,7);
    }else if(jenis==='owner'){
      P('M-112,-468 Q0,-496 112,-468 Q136,-300 118,-160 L-118,-160 Q-136,-300 -112,-468 Z',warna);
      R(-119,-190,238,36,6,'#3a3230');R(-20,-190,40,36,5,'#e3c264',INK,6);
      L('M0,-440 L0,-194',6);[-380,-320,-260].forEach(y=>O(0,y,6,6,'#fff',INK,4));
      P('M44,-392 L92,-392 L90,-338 Q68,-326 46,-338 Z','#6e95da',INK,6);L('M58,-412 L58,-382',8,'#e25d52');
      P('M-54,-486 L0,-432 L-40,-410 Z','#7ea3e4',INK,7);P('M54,-486 L0,-432 L40,-410 Z','#7ea3e4',INK,7);
    }else{P('M-94,-470 Q0,-496 94,-470 L116,-160 L-116,-160 Z',warna);if(jenis==='bapak')L('M0,-470 L0,-164',6)}
    if(o.diBadan)o.diBadan();
    if(o.sedekap){/* tangan dilipat di dada */
      const g1='M-104,-430 L-128,-318 L58,-326',g2='M104,-430 L128,-306 L-58,-292';
      L(g2,48);L(g2,31,warna);O(-70,-290,21,21,KULIT);L(g1,48);L(g1,31,warna);O(72,-328,21,21,KULIT)}
    const km=o.kepala||0;
    grp((o.kx||0),-606+nap+(o.ky||0),1,km,()=>{jenis==='aku'?kepalaAku(o.f||{}):jenis==='owner'?kepalaOwner(o.f||{}):kepalaPasien(o.f||{},jenis)});
    if(o.diDepan)o.diDepan();
    if(!o.sedekap){if(!o.belakang1)la();if(!o.belakang2)lb()}
    if(o.palingDepan)o.palingDepan()})}

/* Dede, asal = pantat/bawah badan */
function dede(o){grp(o.x,o.y,[(o.balik?-1:1)*(o.s||1),o.s||1],o.r||0,()=>{const a=o.ayun||0;
  if(o.kaki!=='tidur')[[-28,a],[28,-a]].forEach(([x,d])=>{const g=`M${x},-14 L${x+d*18+(x<0?-10:10)},56`;L(g,40);L(g,23,'#5c8fd6');O(x+d*20+(x<0?-14:14),66,27,17,'#e25d52',INK,7)});
  P('M-62,-138 Q0,-158 62,-138 L70,-6 Q0,14 -70,-6 Z','#ffd44d');P('M0,-98 l9,18 20,3 -14,14 3,20 -18,-9 -18,9 3,-20 -14,-14 20,-3 Z','#fff',INK,5);
  const t1=o.t1||[-120,-60],t2=o.t2||[120,-60];
  for(const[sx,t]of[[-54,t1],[54,t2]]){const g=`M${sx},-118 L${t[0]},${t[1]}`;L(g,38);L(g,21,'#ffd44d');O(t[0],t[1],18,18,KULIT)}
  grp(0,-242,1,o.kepala||0,()=>kepalaDede(o.f||{}))})}
