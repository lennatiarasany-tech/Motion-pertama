/* ===================== ATUR DURASI DI SINI (detik) =====================
   Ganti angkanya, simpan, lalu jalankan: bash render.sh */
const DURASI_1_PESTA      = 8.0;  // 20.00 keluarga, kerabat, pameran | apotek
const DURASI_2_MELAYANI   = 9.2;  // 21.00 bakar-bakaran | tiga pembeli
const DURASI_3_JENDELA    = 8.0;  // 22.00 kembang api   | ngitung kembalian
const DURASI_4_BAKAR      = 6.5;  // 23.30 selfie        | bakar sosis di apotek
const DURASI_5_HITUNG     = 2.4;  // 3-2-1
const DURASI_6_MAKAN      = 7.4;  // 00.00 kembang api   | makan-makan di apotek
const DURASI_7_TELAT      = 3.2;  // 01.30 sudah tidur   | baru pulang
const DURASI_8_PAGI       = 6.0;  // 08.00 masih tidur   | berangkat lagi
const DURASI_9_KALENDER   = 6.5;  // kalender tanpa tanggal merah + ajakan

/* NARASI per adegan: [mulai, selesai, teks], detik dihitung dari awal adegan */
const NARASI=[
 [[.2,1.7,'Semua orang lagi pesta.'],[1.9,3.5,'Ada yang kumpul keluarga,'],[3.7,5.3,'kumpul sama kerabat,'],[5.5,7.6,'atau jalan-jalan ke pameran.']],
 [[.2,1.7,'Sedangkan petugas apotek…'],[1.9,2.8,'ya di apotek.'],[3,4,'Tetap melayani.']],
 [[.2,1.4,'Di luar, kembang api'],[1.5,3.1,'mulai menyala bersahutan.'],[3.4,4.7,'Aku nonton juga kok.'],[4.9,5.8,'Dari jendela.'],[6,7.7,'Sambil ngitung kembalian.']],
 [[.2,1,'Ya sudah.'],[1.1,3,'Kalau nggak bisa ikut pestanya,'],[3.1,4.9,'pestanya kita bawa ke apotek!']],
 [],
 [[1.8,3.7,'Kami juga makan-makan di apotek.'],[3.9,5.4,'Biar berasa tahun barunya.'],[5.7,6.9,'Sama-sama seru.']],
 [[.4,2,'Sampe telat pulang…']],
 [[.2,1.6,'Besoknya sudah 2027.'],[1.8,3.6,'Tahun baru, semangat baru…'],[3.9,5.7,'shift-nya tetap yang lama.']],
 [[.2,1.7,'Soalnya di kalender kami…'],[1.9,3.7,'nggak ada tanggal merah.']]];
/* ====================================================================== */
const LA=800,TINGGI=955; /* garis lantai & tinggi tiap panel */

/* ---------- panel & tulisan tetap ---------- */
function panel(y,f){c.save();c.beginPath();c.rect(0,y,1080,TINGGI);c.clip();c.translate(0,y);f();c.restore()}
function kam(z,x,y,f){c.save();c.translate(540,TINGGI/2);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
function label(y,isi,emo,warna){c.save();c.font='900 58px Nun,"Noto Color Emoji"';c.textBaseline='middle';c.textAlign='left';c.lineJoin='round';c.translate(56,y);c.rotate(-.02);c.strokeStyle=INK;c.lineWidth=20;c.strokeText(isi,0,4);c.fillStyle=warna;c.fillText(isi,0,0);c.fillText(emo,c.measureText(isi+' ').width+6,0);c.restore()}
function jamTengah(jam,tgl,t,warna='#fff'){c.fillStyle=INK;c.fillRect(0,948,1080,24);const k=.8+.2*back(seg(t,0,.25));grp(540,960,k,0,()=>{R(-270,-52,540,104,52,warna,INK,10);c.fillStyle=INK;c.textBaseline='middle';c.font='900 72px Nun';c.textAlign='left';c.fillText(jam,-232,5);c.font='800 38px Nun';c.textAlign='right';c.fillText(tgl,236,5)})}

/* ---------- langit & kembang api ---------- */
const WL=['#ff7a9c','#ffd54f','#7fe0ff','#9dffa8','#c79bff','#ffa25e'];
function malam(terang=0){const g=c.createLinearGradient(0,0,0,LA);g.addColorStop(0,'#1d2150');g.addColorStop(1,'#57508f');c.fillStyle=g;c.fillRect(-400,-300,1900,1700);for(let i=0;i<46;i++){c.globalAlpha=.35+.5*Math.abs(Math.sin(TT*1.7+i));O(hash(i)*1300-110,hash(i*3+1)*560-80,3.4,3.4,'#fff',null)}c.globalAlpha=1;if(terang){c.globalAlpha=terang;c.fillStyle='#ffb0c8';c.fillRect(-400,-300,1900,1700);c.globalAlpha=1}}
function ledak(x,y,q,r,i){if(q<=0||q>=1)return;const w=WL[i%6],d=out(q)*r,n=16;c.save();c.globalAlpha=(1-q*q*q)*.28;const g=c.createRadialGradient(x,y,0,x,y,d*1.3+1);g.addColorStop(0,w);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,d*1.3+1,0,TAU);c.fill();c.globalAlpha=1-Math.pow(q,4);
  for(let k=0;k<n;k++){const a=k/n*TAU+i,j=k%2?.68:1,X=x+Math.cos(a)*d*j,Y=y+Math.sin(a)*d*j+q*q*r*.22,X0=x+Math.cos(a)*d*j*lerp(.25,.8,q),Y0=y+Math.sin(a)*d*j*lerp(.25,.8,q)+q*q*r*.14;L(`M${X0},${Y0} L${X},${Y}`,9*(1-q*.5),k%2?'#fff6c9':w);O(X,Y,8*(1-q*.4),8*(1-q*.4),'#fff',null)}c.restore()}
/* pesta: n peluncur, tiap peluncur meledak berulang di tempat berbeda */
function pesta(t,n,x0,x1,y0,y1,r,benih=0){for(let i=0;i<n;i++){const u=t*.62+i/n,k=Math.floor(u),q=u-k,s=k*13+i*7+benih,x=lerp(x0,x1,(hash(s)*.5+((i*.618+k*.37)%1)*.5)),y=lerp(y0,y1,hash(s+5));if(q<.24){const p=out(q/.24),Y=lerp(LA,y,p);L(`M${x},${Y} L${x},${Y+60*(1-p)+14}`,8,'#ffe9a8')}else ledak(x,y,(q-.24)/.76,r*(.75+hash(s+2)*.5),Math.floor(hash(s+9)*6))}}
function kota(w='#2b2b55'){for(let i=0;i<12;i++){const h=110+hash(i*4)*190;R(-130+i*115,LA-90-h,118,h+120,4,w,null);for(let k=0;k<8;k++)if(hash(i*9+k)>.45){c.fillStyle='#ffd98a';c.fillRect(-108+i*115+(k%2)*44,LA-70-h+Math.floor(k/2)*44,20,22)}}}
function lampuTali(t,y=190){[[-60,560],[520,1140]].forEach(([a,b],j)=>{L(`M${a},${y} Q${(a+b)/2},${y+130} ${b},${y}`,7);for(let i=1;i<8;i++){const k=i/8,x=lerp(a,b,k),Y=y+4*65*k*(1-k),on=Math.sin(t*5+i*2+j)>-.3;if(on){c.globalAlpha=.3;O(x,Y+20,36,36,WL[(i+j)%6],null);c.globalAlpha=1}O(x,Y+20,14,18,on?WL[(i+j)%6]:'#8a87a6',INK,6)}})}
function halaman(t,terang){malam(terang);kota();}
function rumput(){c.fillStyle='#4f8f62';c.fillRect(-400,LA-90,1900,900);L(`M-400,${LA-90} L1500,${LA-90}`,9);for(let i=0;i<14;i++)L(`M${-20+i*88},${LA-30+hash(i)*110} l10,-22 l10,22`,6,'#3a7350')}

/* ---------- makanan & benda ---------- */
function asap(x,y,t,n=6,s=1){for(let i=0;i<n;i++){const q=(t*.55+i/n)%1;c.globalAlpha=(1-q)*.5;O(x+Math.sin(q*7+i*2)*34*s+(i%2?20:-20),y-q*300*s,(20+q*46)*s,(18+q*40)*s,'#f1eef5',null)}c.globalAlpha=1}
function sosis(x,y,s,r=0){grp(x,y,s,r,()=>{R(-52,-17,104,34,17,'#c9503f',INK,7);[-24,2,28].forEach(k=>L(`M${k-6},-8 l10,16`,5,'#7d2a22'))})}
function jagung(x,y,s,r=0){grp(x,y,s,r,()=>{P('M-60,0 Q-30,-28 40,-20 Q66,0 40,20 Q-30,28 -60,0 Z','#ffcf45',INK,7);for(let i=0;i<4;i++)L(`M${-28+i*20},-13 v26`,5,i%2?'#b5701f':'#e09a28');P('M-60,0 Q-40,-30 -14,-22 Q-34,0 -14,22 Q-40,30 -60,0 Z','#6fbf6b',INK,6)})}
function sate(x,y,s,r=0){grp(x,y,s,r,()=>{L('M0,60 L0,-58',9);L('M0,60 L0,-58',4,'#e6c58e');[-44,-14,16].forEach(k=>R(-20,k-14,40,28,10,'#9a5a30',INK,6))})}
function panggangan(x,y,s,t){grp(x,y,s,0,()=>{L('M-90,40 L-130,230 M90,40 L130,230',15);for(let i=0;i<7;i++){const h=30+Math.abs(Math.sin(t*9+i*1.7))*36;P(`M${-126+i*36},0 q-6,${-h*.6} 18,${-h} q24,${h*.4} 18,${h} Z`,i%2?'#ffb03a':'#ff7a3a',null)}
  P('M-170,0 L170,0 Q150,96 0,96 Q-150,96 -170,0 Z','#3c3f55');L('M-110,44 h60 M-20,54 h50 M60,42 h50',10,'#ff8a4a');R(-186,-14,372,20,8,'#aab0c0',INK,7);sosis(-108,-28,.95);jagung(0,-32,1.0);sosis(110,-28,.95);})}
function kipas(x,y,r){grp(x,y,1,r,()=>{L('M0,40 L0,0',13);P('M-54,-96 Q0,-120 54,-96 L42,4 Q0,18 -42,4 Z','#e0b070',INK,8);L('M-30,-86 L-22,2 M0,-92 L0,8 M30,-86 L22,2',5,'#b07f42')})}
function cahayaTangan(x,y,t){for(let i=0;i<12;i++){const a=i/12*TAU+t*3,l=26+hash(Math.floor(t*15)+i)*42;L(`M${x+Math.cos(a)*10},${y+Math.sin(a)*10} L${x+Math.cos(a)*l},${y+Math.sin(a)*l}`,6,i%2?'#ffd54f':'#fff')}O(x,y,10,10,'#fff',null)}
function terompet(x,y,r,t){grp(x,y,1,r,()=>{P('M0,-7 L96,-40 L96,40 L0,7 Z','#ff7a9c',INK,7);L('M34,-18 v36 M62,-28 v56',7,'#ffd54f');O(96,0,12,40,'#ffd54f',INK,7)})}
function topiPesta(w){P('M-54,8 L0,-118 L54,8 Q0,26 -54,8 Z',w,INK,8);L('M-34,-32 L30,-46 M-20,-72 L20,-76',8,'#fff');O(0,-122,17,17,'#ffd54f',INK,6)}
function konfeti(t,n,b=0){for(let i=0;i<n;i++){const y=(hash(i*2+b)*1100+t*(220+hash(i+b)*240))%1100-80;grp(hash(i*3+b)*1120-20+Math.sin(t*2+i)*30,y,.8,i+t*3,()=>{c.scale(1,Math.cos(t*6+i));R(-14,-8,28,16,4,WL[i%6],INK,4)})}}
const ORG=[{jenis:'bapak',warna:'#e7b35c',f:{rambut:'#4a3226'}},{jenis:'owner',warna:'#f1dfc6',f:{krdg:'#5a9be6',krdg2:'#3f78bd'}},{jenis:'bapak',warna:'#f07f9f',f:{rambut:'#7a4526',panjang:1}},{jenis:'bapak',warna:'#6fb7d8',f:{rambut:'#262530'}},{jenis:'owner',warna:'#d9e6c4',f:{krdg:'#b793e6',krdg2:'#8a68bb'}},
 /* pembeli yang hanya muncul di apotek */{jenis:'bapak',warna:'#8fae8b',f:{rambut:'#a5a5ad'}},{jenis:'owner',warna:'#f3c9b0',f:{krdg:'#e0a83e',krdg2:'#b78327'}},{jenis:'bapak',warna:'#a58fd8',f:{rambut:'#262530',panjang:1}},
 /* nenek */{jenis:'owner',warna:'#d8c3e8',f:{krdg:'#efe6d6',krdg2:'#cdbfa8'}},
 /* rekan kerja di apotek */{jenis:'owner',jas:1,f:{krdg:'#5fae9a',krdg2:'#3f8474'}},{jenis:'bapak',jas:1,f:{rambut:'#4a3226'}}];
function org(i,o){const b=ORG[i];tokoh({...b,...o,f:{...b.f,...o.f}})}

/* ---------- ruang apotek (panel bawah) ---------- */
function apotek(o={}){c.save();c.translate(0,LA-1500);ruang({atas:'#f0dcb6',bawah:'#fdf0d3',...o});c.restore()}
function jendela(x,y,w,h,isi){R(x-24,y-24,w+48,h+48,16,'#5c7f76');c.save();c.beginPath();c.rect(x,y,w,h);c.clip();isi();c.globalAlpha=.14;P(`M${x+w*.2},${y} h${w*.2} L${x+w*.1},${y+h} h${-w*.2} Z`,'#fff',null);c.restore();R(x,y,w,h,6,null,INK,7);L(`M${x+w/2},${y} v${h}`,18,INK);L(`M${x+w/2},${y} v${h}`,8,'#5c7f76')}
function kantong(x,y,s=1){grp(x,y,s,0,()=>{P('M-42,-10 L42,-10 L48,84 L-48,84 Z','#fff',INK,8);L('M-20,-10 Q0,-50 20,-10',8);salib(0,38,22)})}

/* ---------- 1. jam 20.00 ---------- */
function a1(d){kam(1+.03*d/4,540,500,()=>{halaman(d);lampuTali(d);rumput();
  org(4,{x:190,y:LA+20,s:.72,t:d,f:{mata:'senang',mulut:'lebar'},t1:[-130,-160,1],t2:[150,-520+Math.sin(d*9)*20,1],palingDepan(){sate(166,-590+Math.sin(d*9)*20,1.1,.25)}});
  org(2,{x:850,y:LA+20,s:.72,t:d,f:{mata:'senang',mulut:d%1<.5?'lebar':'kunyah'},t1:[-70,-420,-1],t2:[130,-160,-1],palingDepan(){jagung(-66,-478,1,-.8)}});
  const j=Math.abs(Math.sin(d*6))*50;dede({x:1000,y:LA+30-j,s:.72,f:{mata:'senang',mulut:'lebar'},t1:[-116,-230],t2:[96,-60]});cahayaTangan(1000-104,LA+30-j-200,d);
  org(0,{x:520,y:LA+20,s:.8,t:d,kepala:Math.sin(d*8)*.04,f:{mata:'senang',mulut:d%.8<.35?'lebar':'kunyah',putar:-.1},t1:[-86,-500+Math.sin(d*7.85)*20,-1],t2:[170,-330+Math.sin(d*16)*20,-1],palingDepan(){[-.5,-.1,.3].forEach(q=>sate(-92+q*50,-560+Math.sin(d*7.85)*20,.95,q));kipas(178,-360+Math.sin(d*16)*20,.5+Math.sin(d*16)*.4)}});
  asap(540,600,d,7);panggangan(540,680,.95,d)})}
/* tenda, bianglala, balon */
function pameran(t){malam();
  grp(330,430,1,0,()=>{L('M0,0 L-150,380 M0,0 L150,380',18);O(0,0,250,250,null,INK,16);O(0,0,250,250,null,'#ffd54f',6);for(let i=0;i<8;i++){const a=i/8*TAU+t*.5,X=Math.cos(a)*250,Y=Math.sin(a)*250;L(`M0,0 L${X},${Y}`,8,'#c9cbe6');O(X*.55,Y*.55,9,9,Math.sin(t*8+i)>0?'#fff6b0':WL[i%6],null);grp(X,Y,1,Math.sin(t*2+i)*.08,()=>{L('M0,0 L0,18',7);P('M-36,18 L36,18 L28,62 L-28,62 Z',WL[i%6],INK,7);P('M-40,18 Q0,-22 40,18 Z','#fff',INK,7)})}O(0,0,26,26,'#ff7a9c',INK,8)});
  rumput();[[640,'#ff7a9c'],[860,'#7fe0ff'],[1080,'#ffd54f']].forEach(([x,w])=>{R(x-90,560,180,170,0,'#fff3dc');for(let i=0;i<3;i++)R(x-90+i*60,560,30,170,0,w,null);R(x-90,560,180,170,0,null);P(`M${x-112},566 L${x},450 L${x+112},566 Z`,w);L(`M${x},450 L${x},410`,7);P(`M${x},408 l40,14 l-40,14 Z`,'#fff',INK,6)});
  lampuTali(t,150);
  R(570,168,390,92,14,'#e2452f');c.font='900 62px Nun';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.fillText('PAMERAN',765,218)}
function balonGas(x0,y0,x,y,w){L(`M${x0},${y0} Q${x+10},${(y+y0)/2} ${x},${y+50}`,5);O(x,y,42,52,w);O(x-14,y-18,9,13,'#fff',null)}
function aPameran(t){kam(1.03,540,500,()=>{pameran(t);
  org(3,{x:250,y:LA+60,s:.74,t,jalan:t*.9,f:{mata:'senang',mulut:'lebar',putar:.5},t2:[130,-420,1],palingDepan(){L('M136,-400 L136,-500',9);O(136,-540,58,48,'#ffb7d5',INK,8);O(110,-556,14,10,'#fff',null)}});
  org(2,{x:470,y:LA+70,s:.74,t:t+1,jalan:t*.9+.5,f:{mata:'binar',mulut:'lebar',putar:.5}});
  const x=690;dede({x,y:LA+36-Math.abs(Math.sin(t*6))*24,s:.76,ayun:Math.sin(t*9),f:{mata:'senang',mulut:'lebar'},t2:[104,-200]});balonGas(x+80,LA-130,x+120+Math.sin(t*2)*12,430,'#ff7a9c');
  org(0,{x:900,y:LA+70,s:.8,t:t+2,jalan:t*.9+.2,f:{mata:'senang',mulut:'senyum',putar:.4}})})}
function aKeluarga(t){apotek({atas:'#ffd9a0',bawah:'#fff0cf',lantai:'#c98f58'});jendela(760,170,250,230,()=>{malam();pesta(t,2,780,1000,200,340,80,9)});R(90,230,250,190,8,'#fff');R(110,250,210,150,4,'#bfe6fb',INK,6);[[170,'#f3d7bd'],[260,'#f3d7bd']].forEach(([x,w])=>{O(x,330,30,30,w,INK,6);P(`M${x-34},398 Q${x},350 ${x+34},398 Z`,'#f07f9f',INK,6)});
  org(8,{x:140,y:LA+100,s:.78,t,kepala:.05,f:{mata:'senang',mulut:'senyum'},t1:[-110,-240,1],t2:[110,-330,-1]});org(0,{x:380,y:LA+100,s:.84,t:t+1,kepala:Math.sin(t*6)*.04,f:{mata:'senang',mulut:'lebar'},t2:[140,-340+Math.sin(t*7)*12,-1],palingDepan(){L(`M146,${-350+Math.sin(t*7)*12} l40,-50`,12,'#dfe6ea')}});
  org(1,{x:930,y:LA+100,s:.84,t:t+2,kepala:-.05,f:{mata:'senang',mulut:t%1<.5?'lebar':'senyum',putar:-.4},t1:[-140,-340,1]});dede({x:690,y:LA-60,s:.78,f:{mata:'binar',mulut:'lebar'},t1:[-110,-200+Math.sin(t*10)*20],t2:[110,-200-Math.sin(t*10)*20]});
  R(-60,690,1200,60,16,'#d99a5c');c.fillStyle='#b87b43';c.fillRect(-60,750,1200,300);L('M-60,752 H1140',8);
  /* tumpeng */O(540,700,170,30,'#fff');P('M440,694 L540,500 L640,694 Q540,724 440,694 Z','#ffcf45');P('M512,556 L540,500 L568,556 Q540,570 512,556 Z','#6fbf6b',INK,7);[430,480,600,650].forEach((x,i)=>O(x,700,24,15,i%2?'#e2452f':'#7d4427',INK,6));
  [[210,'#d8344f'],[850,'#6fbf6b']].forEach(([x,w])=>{O(x,706,88,20,'#fff',INK,7);O(x,696,56,16,w,INK,6)});asap(540,500,t,4,.5)}
function a1x(d){if(d<1.8)a5(d,2);else if(d<3.6)aKeluarga(d);else if(d<5.4)a2(d-3.6);else aPameran(d)}
function b1(d){/* sepi: petugas sendirian, melirik keluar */const l=d>1.8;apotek();rak(60,170,560,3,10);jam(1000,300,48,20,0);jendela(700,330,260,250,()=>{malam();pesta(d*.5,1,740,920,390,460,70,5)});
  tokoh({x:330,y:LA+70,s:.9,t:d,kepala:d>5.6?.1:-.03,f:{mata:d>5.6?'sayu':'buka',lihat:[l?.9:0,-.2],mulut:d>5.6?'sedih':'senyum',putar:l?.8:0,alis:d>5.6?.8:0,alisY:6},t1:[-60,-300,-1],t2:d>5.6?[70,-470,1]:[60,-300,1]});
  etalase(40,625,600,4)}
/* 21.00: tiga pembeli bergantian */
function b1b(d){apotek();rak(40,170,440,3,10);jam(560,250,46,21,0);
  const M=[4.2,5.8,7.4],aktif=d<M[0]?-1:d<M[1]?0:d<M[2]?1:2,sib=aktif>=0;
  [[7,975,.72,2],[6,800,.72,1],[5,625,.72,0]].forEach(([o,x,k,n])=>{const ya=aktif===n,q=d-M[n],b=q>1.05;org(o,{x:lerp(x+560,x,out(seg(d,.5+n*.5,1.5+n*.5))),y:LA+80,s:k,balik:true,t:d+n,jalan:d>.5+n*.5&&d<1.35+n*.5?d*1.9:undefined,ky:ya&&q<.4?-Math.sin(q/.4*Math.PI)*24:0,
    f:{mata:b?'senang':n===1?'sayu':'buka',mulut:ya&&q<1.2&&Math.sin(d*18)>0?'lebar':b?'senyum':'datar',alis:n===1&&!b?.8:0,alisY:4,putar:.5,keringat:n===1&&!b?d:null},t1:n===2?[40,-160,1]:[-130,-160,1],t2:n===1&&!b?[90,-590,1]:b?[180,-330,-1]:[135,-170,-1],palingDepan(){if(b)kantong(186,-310,.62)}})});
  const w=sib?Math.sin(d*7):0;
  tokoh({x:255,y:LA+70,s:.88,t:d,kepala:w*.08,f:{mata:sib?(aktif===2?'pusing':'lebar'):'senang',pt:d*8,mulut:sib?(aktif===2?'ombak':'kaku'):'senyum',putar:sib?w*.9:.6,lihat:[sib?w:.7,-.2],alis:sib?.6:0,alisY:10,keringat:sib?d*1.2:null},t1:sib?[-160,-360+w*80,1]:[-120,-240,1],t2:sib?[165,-360-w*80,-1]:[120,-240,-1],palingDepan(){if(sib){R(150,-450-w*80,54,68,8,'#5a9be6',INK,7);R(-206,-450+w*80,54,68,8,'#f07f9f',INK,7)}}});
  etalase(30,625,450,4);
  [['Mba, beli','tolak angin!',650],['Mba, beli','obat pusing!',800],['Mba,','ada koyo?',955]].forEach(([a,b,x],n)=>balon(615,75,410,180,[x,300],[a,b],seg(d,M[n],M[n]+.2)*(1-seg(d,M[n]+1.4,M[n]+1.55)),54))}


/* ---------- 2. jam 22.00 ---------- */
function a2(d){kam(1.03-.03*d/4,540,500,()=>{halaman(d);lampuTali(d);rumput();const T=Math.floor(d*1.4)%4;
  [[0,150],[4,410],[2,670],[3,930]].forEach(([o,x],i)=>{const kalah=i===1||i===3,ak=T===i;org(o,{x,y:LA+130,s:.82,t:d+i,kepala:Math.sin(d*7+i*2)*.05,ky:ak?-12:0,f:{mata:kalah?'sayu':'senang',mulut:kalah?'masam':'lebar',alis:kalah?.7:0,putar:(1.5-i)*.25},t1:[-62,-330,-1],t2:ak?[86,-600+Math.sin(d*22)*16,1]:[66,-330,1],
    palingDepan(){if(kalah){c.globalAlpha=.95;[[-76,-570,30],[62,-650,24],[14,-520,20]].forEach(([a,b,r])=>O(a,b,r,r*.72,'#fff',null));c.globalAlpha=1}[-1,0,1].forEach(k=>grp(k*18-52,-356,1,k*.25-.1,()=>{R(-20,-62,40,62,6,'#fff',INK,6);P('M0,-46 l9,14 -9,14 -9,-14 Z',k?'#e2452f':INK,null)}));if(ak)grp(92,-650+Math.sin(d*22)*16,1,.2,()=>{R(-24,-38,48,72,7,'#fff',INK,7);P('M0,-22 l13,20 -13,20 -13,-20 Z','#e2452f',null)})}})});
  R(-60,700,1200,60,16,'#d99a5c');c.fillStyle='#b87b43';c.fillRect(-60,760,1200,300);L('M-60,762 H1140',8);[[330,690,.2],[420,694,-.3],[540,688,.1],[620,696,.5]].forEach(([x,y,r])=>grp(x,y+30,[1,.5],r,()=>R(-28,-38,56,76,7,'#fff',INK,6)));O(800,716,64,20,'#fff',INK,7);sosis(780,700,.7);sosis(826,698,.7,.2);R(180,640,56,84,8,'#f59a58',INK,7)})}
function b2(d){const lihat=seg(d,.6,.9),kaget=d>4.9;apotek();
  jendela(70,190,400,370,()=>{malam();c.save();c.translate(0,-120);kota();c.restore();pesta(d+.55,4,110,450,230,400,120,3)});
  org(6,{x:870,y:LA+110,s:.84,balik:true,t:d,f:{mata:d>3.2?'sinis':'buka',mulut:d>3.3&&d<5?(Math.sin(d*18)>0?'lebar':'datar'):d>5?'senyum':'senyum',alis:d>3.2?.6:0,alisY:8,putar:.6},t1:[-130,-160,1],t2:[200,-330+(d>3.2?Math.sin(d*14)*14:0),-1]});
  const uang=(x,y)=>grp(x,y,1,-.15,()=>{[1,0].forEach(k=>grp(k*12,-k*10,1,k*.15,()=>{R(-52,-28,104,56,5,k?'#9fc7e8':'#8fd09f',INK,6);O(0,0,14,14,'#fff',INK,4)}))});
  tokoh({x:570,y:LA+70,s:.9,t:d,balik:!kaget&&lihat>0,kepala:-.05,f:{mata:kaget?'lebar':lihat?'binar':'buka',mulut:kaget?'kaku':'lebar',putar:.7,alis:.3,alisY:16,keringat:kaget?d*1.2:null,lihat:[.7,-.3]},t1:!kaget&&lihat>0?[-200,-350,1]:[-120,-240,1],t2:!kaget&&lihat>0?[120,-240,-1]:[220,-350,-1],palingDepan(){if(!kaget&&lihat>0)uang(-210,-370);else uang(226,-370)}});
  etalase(290,625,430,8);balon(615,75,410,180,[880,310],['Mbak…','kembaliannya?'],seg(d,3.3,3.5)*(1-seg(d,5.6,5.8)),52)}
function a22(d){kam(1.02,540,500,()=>{pameran(d);pesta(d+.5,6,80,1020,130,380,170,20);[[4,170],[0,400],[1,640],[3,880]].forEach(([o,x],i)=>org(o,{x,y:LA+100,s:.74,t:d+i,kepala:-.05,f:{mata:i%2?'binar':'senang',lihat:[0,-1],mulut:(d+i*.4)%1.6<.9?'lebar':'o'},t1:i===1?[-150,-620,1]:[-130,-160,1],t2:i===3?[150,-640,1]:[130,-160,-1]}))})}
/* ---------- 3. jam 23.30 ---------- */
function a3(d){const kl=d%1.3,fl=kl>.9?1-seg(kl,.9,1.25):0;kam(1.02,540,500,()=>{halaman(d);lampuTali(d);rumput();
  org(3,{x:170,y:LA+80,s:.86,t:d,kepala:.1,f:{mata:'senang',mulut:'lebar'},t1:[-120,-220,1],t2:[60,-690,1]});org(1,{x:390,y:LA+90,s:.86,t:d+1,kepala:-.08,f:{mata:'binar',mulut:'senyum'},t1:[-60,-330,-1],t2:[70,-330,1],palingDepan(){jagung(0,-370,1.1,-.5)}});
  org(0,{x:620,y:LA+90,s:.86,t:d+2,kepala:.08,f:{mata:'senang',mulut:'lebar'},t1:[-130,-610+Math.sin(d*8)*12,1],t2:[100,-240,-1],palingDepan(){sate(-140,-660+Math.sin(d*8)*12,1.1,-.2);grp(0,-748,1,.1,()=>topiPesta('#ff7a9c'))}});
  dede({x:500,y:LA+60,s:.8,f:{mata:'senang',mulut:'lebar'},t1:[-110,-210],t2:[110,-210]});
  org(2,{x:830,y:LA+140,s:1.0,t:d,kepala:-.1,f:{mata:'senang',mulut:'lebar'},t1:[-130,-200,1],t2:[190,-640,1],palingDepan(){grp(-10,-748,1,-.1,()=>topiPesta('#7fe0ff'));grp(206,-690,1,-.15,()=>{R(-42,-70,84,140,14,'#3a3f5a');O(-14,-44,10,10,'#8fd3f5',INK,5)})}});
  });if(fl){c.globalAlpha=fl*.75;c.fillStyle='#fff';c.fillRect(0,0,1080,TINGGI);c.globalAlpha=1}}
function apotekLuar(m){/* bangunan apotek dari luar, m=1 malam */malam();
  R(-60,130,1200,LA-130,0,m?'#c9b6a6':'#f6e6c8');for(let i=0;i<9;i++)P(`M${-90+i*140},130 h140 v66 a70,48 0 0 1 -140,0 Z`,i%2?'#fff':HIJAU,INK,8);c.fillStyle=m?'#6d6f88':'#c9c4bb';c.fillRect(-60,LA,1200,400);L(`M-60,${LA} H1140`,9)}
function b3(d){apotekLuar(1);
  R(70,300,420,LA-300,10,'#5c7f76');R(96,326,368,LA-326,6,'#ffeec2',INK,7);c.save();c.beginPath();c.rect(100,330,360,LA-332);c.clip();rak(110,350,340,3,60);c.restore();
  R(600,330,300,200,10,'#5c7f76');R(624,354,252,152,6,'#ffeec2',INK,7);salib(750,430,50);
  const b=d>4,m=seg(d,3,3.7);org(7,{x:lerp(1240,915,out(m)),y:LA+110,s:.84,balik:true,t:d,jalan:m>0&&m<1?d*1.8:undefined,f:{mata:b?'binar':'buka',mulut:Math.sin(d*18)>0&&b&&d<5.8?'lebar':'senyum',putar:.6},t1:[-130,-160,1],t2:[b?190:138,b?-380:-150,-1]});
  const g=b&&d<5.2?.2:1;tokoh({x:320,y:LA+80,s:.9,t:d,kepala:Math.sin(d*8)*.05,f:{mata:d<.9?'tutup':b&&d<5.2?'lebar':'senang',mulut:d<.9?'datar':b&&d<5.2?'o':'lebar',putar:.6,lihat:[.8,-.1],pipi:1},t1:[-120,-240,1],t2:[180,-350+Math.sin(d*16)*22*g,-1],palingDepan(){kipas(188,-380+Math.sin(d*16)*22*g,.5+Math.sin(d*16)*.4*g)}});
  asap(570,560,d,7);panggangan(570,650,.95,d);balon(615,75,410,180,[910,310],['Obatnya satu,','sosisnya dua!'],seg(d,4.1,4.3)*(1-seg(d,6.2,6.4)),54)}
/* ---------- 4 & 5. hitung mundur + 00.00 ---------- */
function a5(d,baru){const g=baru?d:0;kam(baru?1+.05*(1-out(seg(d,0,.3))):1,540,500,()=>{halaman(d,baru?.25*(baru===1)*Math.abs(Math.sin(d*5))*(1-seg(d,0,1)):0);if(baru===1)pesta(d+.4,8,60,1020,150,400,210,40);lampuTali(d,120);rumput();
  [[0,130],[1,340],[2,560],[4,780],[3,980]].forEach(([o,x],i)=>{const l=baru?Math.abs(Math.sin(d*8+i*1.1))*60:0;org(o,{x,y:LA+80-l,s:.76,t:d,f:{mata:baru?'senang':'lebar',lihat:[0,-1],mulut:baru?'lebar':'o'},t1:baru?[-190,-650,-1]:[-62,-330,-1],t2:baru?[190,-650,1]:[62,-330,1],palingDepan(){grp(-6,-748,1,0,()=>topiPesta(WL[i]));if(baru&&i%2)terompet(20,-538,-.2+Math.sin(d*14)*.05,d)}})});
  });if(baru)konfeti(d,26)}
/* 00.00: bertiga makan-makan di apotek */
function b5(d,baru){kam(baru?lerp(1,1.06,io(seg(d,0,7))):1,540,480,()=>{apotek(baru?{atas:'#5a4f7d',bawah:'#8f7796',lantai:'#5f7f7a'}:{});
  jendela(80,150,920,440,()=>{malam();c.save();c.translate(0,-130);kota();c.restore();if(baru)pesta(d+.4,7,130,950,190,380,180,70)});
  const y=k=>baru&&d<1.7?-Math.abs(Math.sin(d*8+k))*44:0,kun=k=>(d*1.6+k)%1<.5,topi=w=>grp(-6,-748,1,0,()=>topiPesta(w)),makan=baru&&d>1.7,h=y(0),n=Math.sin(d*7);
  org(9,{x:215,y:LA+90+y(1),s:.84,t:d,kepala:Math.sin(d*4)*.04,f:{mata:'senang',mulut:baru?(makan&&!kun(0)?'kunyah':'lebar'):'senyum',putar:.4},t1:[-120,-230,1],t2:makan?[84,-500+n*24,1]:baru?[180,-640,1]:[110,-330,-1],palingDepan(){topi('#ffd54f');if(makan)jagung(76,-540+n*24,.95,-.4)}});
  org(10,{x:840,y:LA+90+y(2),s:.84,t:d+1,kepala:-Math.sin(d*4)*.04,f:{mata:baru?'senang':'buka',mulut:baru?(makan&&kun(.3)?'kunyah':'lebar'):'senyum',putar:-.4},t1:makan?[-100,-500-n*24,-1]:baru?[-180,-640,-1]:[-110,-330,1],t2:[120,-230,-1],palingDepan(){topi('#7fe0ff');if(makan)sate(-104,-560-n*24,.95,.3)}});
  tokoh({x:530,y:LA+90+h,s:.9,t:d,kepala:Math.sin(d*5)*.05,f:{mata:makan&&d<4?'binar':'senang',mulut:baru?(makan&&kun(.6)&&d<5.6?'kunyah':'lebar'):'senyum',alis:.4,alisY:18,pipi:1},t1:baru&&(!makan||d>5.6)?[-190,-640,-1]:[-110,-300,1],t2:makan?[110,-480+n*20,1]:baru?[190,-640,1]:[110,-300,-1],palingDepan(){topi('#ff7a9c');if(makan)sosis(112,-530+n*20,.95,1.3)}});
  R(60,640,960,52,14,'#e0a96d');c.fillStyle='#c98f58';c.fillRect(90,692,900,300);L('M90,692 V990 M990,692 V990',9);
  O(200,640,100,20,'#fff',INK,7);sosis(170,622,.8);sosis(230,624,.8,.15);O(440,640,96,20,'#fff',INK,7);jagung(410,620,.85);jagung(470,624,.85,.2);O(690,640,100,20,'#fff',INK,7);[-50,-10,30].forEach(q=>sate(690+q,622,.62,1.4));
  [[320,'#ff7a9c'],[575,'#ffd54f'],[850,'#7fe0ff']].forEach(([x,w])=>{L(`M${x+10},570 L${x+22},530`,7);P(`M${x-26},566 L${x+26},566 L${x+18},640 L${x-18},640 Z`,w,INK,7)});if(baru)asap(440,600,d,4,.45)});if(baru)konfeti(d,14,30)}
/* ---------- 6. pagi 08.00 ---------- */
function sobekan(x,y,s,merah,r=0){grp(x,y,s,r,()=>{R(-120,-150,240,310,12,'#fff');R(-120,-150,240,64,12,merah?'#e2452f':'#3a3f5a');c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font='900 40px Nun';c.fillText('JANUARI',0,-114);c.fillStyle=merah?'#e2452f':INK;c.font='900 190px Nun';c.fillText('1',0,30);c.font='800 36px Nun';c.fillText('JUMAT',0,132)})}
function a6(d,m){apotek(m?{atas:'#4a4f7d',bawah:'#7a7ba6',lantai:'#5f5a78'}:{atas:'#cfe0ee',bawah:'#eaf2f4',lantai:'#c9a57c'});jendela(690,190,300,280,()=>{if(m)return malam();c.fillStyle='#bfe6fb';c.fillRect(600,100,500,500);O(900,290,56,56,'#ffe28a',null)});P('M660,160 L760,160 Q750,360 680,500 L650,500 Z','#f59a58');P('M1022,160 L922,160 Q932,360 1000,500 L1030,500 Z','#f59a58');
  sobekan(200,370,.78,true,-.03);jam(470,340,78,m?1:8,m?30:0);
  const n=Math.sin(d*2.2)*8;[[190,0],[420,1],[650,2],[880,4]].forEach(([x,o],i)=>{R(x-150,560,300,190,60,'#fff');const b=ORG[o],f={...b.f,mata:'tutup',mulut:(d*.55+i*.25)%1<.5?'o':'senyum',pipi:1};grp(x,640+Math.sin(d*2.2+i)*5,.82,(i%2?.12:-.1),()=>b.jenis==='owner'?kepalaOwner(f):kepalaPasien(f))});
  P(`M-60,${740+n} Q120,${700+n} 300,${742+n} T660,${738+n} T1140,${736+n} L1140,1000 L-60,1000 Z`,'#5a9be6');for(let i=0;i<7;i++)O(40+i*170,850+(i%2)*50,26,26,'#a9cdf5',null);
  for(let i=0;i<6;i++){const q=(d*.4+i/6)%1,x=230+(i%3)*250+q*60;c.globalAlpha=1-q;c.save();c.font=`900 ${40+q*44}px Nun`;c.textAlign='center';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=12;c.strokeText('z',x,560-q*190);c.fillStyle='#fff';c.fillText('z',x,560-q*190);c.restore();c.globalAlpha=1}
  grp(1000,860,.9,.4,()=>terompet(-40,0,0,d))}
function b6(d,m){const x=m?lerp(560,60,seg(d,.7,3.2)):lerp(-130,560,seg(d,0,4.8)),j=m?d>.7:d<4.8;if(m)malam();else{const g=c.createLinearGradient(0,0,0,LA);g.addColorStop(0,'#8fd0f5');g.addColorStop(1,'#ffe6b8');c.fillStyle=g;c.fillRect(-20,-20,1120,1000);O(250,330,70,70,'#ffe28a',INK,8)}if(!m)for(const[a,b]of[[430,230],[90,470]])for(const[p,q,r]of[[-50,8,34],[0,-10,48],[52,8,34]])O(a+p+d*10,b+q,r*1.3,r,'#fff',null);
  for(let i=0;i<6;i++)R(-60+i*110,LA-150-hash(i+2)*150,112,400,4,m?'#2b2b55':'#a9c4c9',null);c.fillStyle=m?'#6d6f88':'#c9c4bb';c.fillRect(-20,LA,1120,400);L(`M-20,${LA} H1100`,9);
  /* bangunan */R(640,190,520,LA-190,0,m?'#a99a9c':'#f6e6c8');R(610,170,520,130,14,HIJAU);c.fillStyle='#fff';c.font='900 78px Nun';c.textAlign='left';c.textBaseline='middle';c.fillText('APOTEK',740,240);salib(682,236,34,'#fff');R(710,360,300,LA-360,10,'#5c7f76');R(734,384,252,LA-384,6,m?'#3a3f5a':'#d8effb',INK,7);R(780,470,160,70,10,'#fff',INK,7);c.fillStyle=m?'#d8344f':HIJAU;c.font='900 48px Nun';c.textAlign='center';if(m)c.font='900 42px Nun';c.fillText(m?'TUTUP':'BUKA',860,508);
  /* sisa pesta */terompet(110,LA+60,.2,d);[[300,40],[430,90],[560,50],[220,110],[700,80]].forEach(([a,b],i)=>grp(a,LA+b,1,i,()=>R(-14,-8,28,16,4,WL[i],INK,4)));
  tokoh({x,y:LA+70,s:.86,t:d,jalan:j?d*1.15:undefined,arah:1,balik:!!m,miring:.03,kepala:.1+Math.sin(d*7)*.03,palingDepan(){if(m)grp(-40,-742,1,-.35,()=>topiPesta('#ff7a9c'))},f:{mata:m?(d<1.1?'tutup':'sayu'):!j&&d<5.1?'tutup':'sayu',panda:m?.4:.95,mulut:m?(d<1.1?'o':'senyum'):'ombak',alis:.8,alisY:4,putar:.7,lihat:[.6,.4],pipi:.3,kuncir:Math.sin(d*7)*.12},t1:[-120,-170+Math.sin(d*7)*10,1],t2:[128,-160-Math.sin(d*7)*10,-1],diBadan(){L('M-86,-470 L92,-210',12,'#8a5a3a');P('M58,-250 L150,-250 L158,-150 L50,-150 Z','#c98f58',INK,8)}});
}

/* ---------- 7. kalender ---------- */
const MERAH_ORANG_LAIN=[1,3,5,10,17,24,31];
function kalender(x,y,w,merah,d){const k=w/600;grp(x,y,k,0,()=>{for(let i=0;i<7;i++)L(`M${70+i*77},-26 v44`,12);R(0,0,600,600,18,'#fff',INK,10);P('M0,18 Q0,0 18,0 H582 Q600,0 600,18 V104 H0 Z',merah.length?'#e2452f':'#3a3f5a',INK,9);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff';c.font='900 60px Nun';c.fillText('JANUARI 2027',300,56);
  c.font='800 32px Nun';'Min Sen Sel Rab Kam Jum Sab'.split(' ').forEach((h,i)=>{c.fillStyle=i===0&&merah.length?'#e2452f':'#7a7a86';c.fillText(h,60+i*80,140)});c.font='900 48px Nun';for(let n=1;n<=31;n++){const p=n+4,X=60+(p%7)*80,Y=200+Math.floor(p/7)*72,m=merah.includes(n);c.fillStyle=m?'#e2452f':INK;c.fillText(n,X,Y)}
  const q=io(seg(d,.35,.75));if(q>0){c.beginPath();c.ellipse(460,198,42,36,-.1,-1.6,-1.6+TAU*1.04*q);c.strokeStyle=merah.length?'#e2452f':INK;c.lineWidth=8;c.stroke()}})}
function a7(d){apotek({atas:'#ffe3ad',bawah:'#fff2d4',lantai:'#d9b27c'});kalender(80,225,530,MERAH_ORANG_LAIN,d);org(2,{x:840,y:LA+60,s:.84,t:d,kepala:Math.sin(d*6)*.06,f:{mata:'senang',mulut:'lebar',putar:-.3},t1:[-215,-560,-1],t2:[215,-600,1]});konfeti(d,14,5)}
function b7(d){const m=d>2.6,z=lerp(1,1.07,io(seg(d,2.4,3.2)));kam(z,500,478,()=>{apotek();rak(730,150,420,4,90);kalender(60,185,620,[],d-1.4);tokoh({x:860,y:LA+130,s:.94,t:m?0:d,kepala:m?0:-.06,f:{mata:m?'kosong':'sayu',lihat:[0,0],panda:.9,mulut:m?'datar':'ombak',alis:.6,alisY:m?12:4,putar:m?0:-.8,pipi:.6,kedip:d>4.5&&d<4.62?1:0},t1:[-130,-160,1],t2:[138,-150,-1]})})}
/* ---------- narasi berjalan: kata aktif kuning ---------- */
function narasi(i,d){for(const[a,b,x]of NARASI[i]){const nx=NARASI[i].find(q=>q[0]>a);if(d<a||d>=(nx?nx[0]:b+.35))continue;const w=x.split(' '),tot=w.reduce((p,q)=>p+q.length+2,0);let u=a,ak=-1;w.forEach((q,n)=>{if(d>=u)ak=n;u+=(b-a)*(q.length+2)/tot});if(d>b+.1)ak=-1;
  c.save();c.font='900 72px Nun';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';const sp=c.measureText(' ').width*1.4,l=w.map(q=>c.measureText(q).width),t=l.reduce((p,q)=>p+q,0)+sp*(w.length-1),m=seg(d,a,a+.14);
  grp(540,846,Math.min(1,940/t)*(.85+.15*back(m)),0,()=>{c.globalAlpha=clamp(m*3);for(const g of[1,0]){let X=-t/2;w.forEach((q,n)=>{grp(X+l[n]/2,0,n===ak?1.07:1,0,()=>{if(g){c.strokeStyle=INK;c.lineWidth=24;c.strokeText(q,0,5)}else{c.fillStyle=n===ak?'#ffd54f':'#fff';c.fillText(q,0,0)}});X+=l[n]+sp})}});c.restore();return}}

/* ---------- pengatur waktu ---------- */
const DS=[DURASI_1_PESTA,DURASI_2_MELAYANI,DURASI_3_JENDELA,DURASI_4_BAKAR,DURASI_5_HITUNG,DURASI_6_MAKAN,DURASI_7_TELAT,DURASI_8_PAGI,DURASI_9_KALENDER],RC=[8,9.2,8,6.5,2.4,7.4,3.2,6,6.5],DUR=DS.reduce((a,b)=>a+b,0);
const JAM=['20.00','21.00','22.00','23.30','23.59','00.00','01.30','08.00','08.00'],EMO=['😐','💊','🎆','🔥','⏳','🎉','🥱','💼'];
function gambar(t){TT=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=0,a=0;while(i<8&&t>=a+DS[i]-1e-6)a+=DS[i++];const d=clamp((t-a)/DS[i])*RC[i];
  const [fa,fb]=[[a1x,b1],[a1,b1b],[a22,x=>b2(x-1.45)],[a3,b3],[a5,b5],[x=>a5(x,1),x=>b5(x,1)],[x=>a6(x,1),x=>b6(x,1)],[a6,b6],[a7,b7]][i];panel(0,()=>fa(d));panel(965,()=>fb(d));
  if(i<8){label(i>5?120:175,'Orang lain',i>5?'😴':'🎉','#ffd54f');label(1062,'Petugas apotek',EMO[i],'#a9f0c0')}
  else{label(150,'Kalender orang lain','🎉','#ffd54f');label(1062,'Kalender petugas apotek','🥲','#a9f0c0')}
  jamTengah(JAM[i],i<5?'31 Des 2026':'1 Jan 2027',i===4||i===8?1:d,i===5?'#ffd54f':'#fff');narasi(i,d);
  if(i===8)overlay([[{t:'Tag temanmu yang jaga'}],[{t:'malam tahun baru',w:'#ffd54f'},{t:' 🥲',emo:1}]],832,58,seg(d,4.2,4.45));
  if(i===4){const n=Math.min(2,Math.floor(d/.8)),q=d-n*.8;grp(540,960,1.5-.5*out(seg(q,0,.2)),0,()=>{O(0,0,190,190,WL[n],INK,14);c.font='900 300px Nun';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=36;c.strokeText(3-n,0,18);c.fillStyle='#fff';c.fillText(3-n,0,12)})}
  if(i===5){if(d<1.7)overlay([[{t:'Selamat Tahun Baru!'}]],846,84,seg(d,.15,.4)*(1-seg(d,1.55,1.7)),-.02);const f=1-seg(d,0,.25);if(f){c.globalAlpha=f;c.fillStyle='#fff';c.fillRect(0,0,W,H);c.globalAlpha=1}}}
Promise.all(['800 40px Nun','900 40px Nun','800 40px Bal'].map(f=>document.fonts.load(f))).then(()=>{window.siap=true;const q=new URLSearchParams(location.search);if(q.has('t'))gambar(+q.get('t'));else if(q.has('putar')){const m=performance.now();(function f(){gambar(((performance.now()-m)/1000)%DUR);requestAnimationFrame(f)})()}else gambar(0)});
