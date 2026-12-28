/* ===================== ATUR DURASI DI SINI (detik) =====================
   Ganti angkanya, simpan, lalu jalankan: bash render.sh
   Gerakan ikut memanjang/memendek sendiri, tidak perlu ubah yang lain. */
const DURASI_BAGIAN_1 = 3.5;   // "Buat apa saudara-saudara jadi apoteker…"
const DURASI_BAGIAN_2 = 5.0;   // "…untuk apa saudara cumlaude sampai botak…"
const DURASI_BAGIAN_3 = 4.0;   // "…yang paling penting buat apoteker itu adalah makan."
const DURASI_BAGIAN_4 = 3.5;   // twist setelah sound selesai

const PORSI_POTONGAN  = [1, 1, 1, 1, 1, 1];  // bagian 2: porsi 6 potongan (1 = sama rata, 1.5 = lebih lama)
const DETIK_KATA_MAKAN = 2.0;  // detik ke berapa DI DALAM bagian 3 kata "MAKAN" muncul
const TAHAN_TATAPAN    = 1.5;  // lama tatapan kosong di akhir bagian 4
/* ====================================================================== */

/* ---------- properti ---------- */
function topiToga(){P('M-86,-6 L-82,34 Q0,58 82,34 L86,-6 Z','#2c2c3a');P('M0,-62 L176,-14 L0,34 L-176,-14 Z','#3a3a4c');O(0,-14,9,9,'#ffd54f',INK,4);L('M0,-14 L128,6 L134,58',11);L('M0,-14 L128,6 L134,58',5,'#ffd54f');P('M124,56 L144,56 L150,96 L118,96 Z','#ffd54f',INK,5)}
function hujanKonfeti(t,n,b=0){for(let i=0;i<n;i++){const y=((hash(i+b)*2300+t*(260+hash(i*7+b)*340))%2300)-200,x=hash(i*3+b)*1240-80+Math.sin(t*2+i)*40;grp(x,y,.8+hash(i*5)*.6,i+t*3,()=>{c.scale(1,Math.cos(t*7+i));R(-15,-9,30,18,4,WK[i%6],INK,5)})}}
function kilau(x,y,s,t){grp(x,y,s*(.65+.35*Math.sin(t*9+x)),0,()=>P('M0,-46 Q7,-7 46,0 Q7,7 0,46 Q-7,7 -46,0 Q-7,-7 0,-46 Z','#fff6b0',INK,7))}
function sinar(x,y,t,w,n=18,a=.5,r=1900){c.save();c.globalAlpha*=a;c.translate(x,y);c.rotate(t);for(let i=0;i<n;i++){c.rotate(TAU/n);P(`M0,0 L${-r*Math.PI/n/2},${r} L${r*Math.PI/n/2},${r} Z`,w,null)}c.restore()}
/* buku tebal rebah: gambar sampul saja, tanpa tulisan */
function bukuRebah(x,y,w,h,i){const k=WK[i%6];R(x,y,w,h,8,k);R(x+w-26,y+9,20,h-18,3,'#fffaf0',INK,5);R(x+30,y,16,h,0,'rgba(255,255,255,.55)',INK,5);O(x+78,y+h/2,h*.2,h*.2,'#fff',INK,5)}
function buku(x,y,s,r,i){grp(x,y,s,r,()=>{R(-78,-100,156,200,10,'#fffaf0');R(-86,-108,156,200,10,WK[i%6]);R(-70,-108,14,200,0,'rgba(255,255,255,.5)',INK,5);if(i%3===0)salib(6,-8,32,'#fff');else if(i%3===1)grp(6,-8,1,.7,()=>{R(-16,-42,32,84,16,'#fff',INK,7);R(-16,0,32,42,16,'#f07f9f',INK,7)});else P('M6,-52 L46,-29 L46,17 L6,40 L-34,17 L-34,-29 Z','#fff',INK,8)})}
function bukuTerbuka(x,y,s,r=0){grp(x,y,s,r,()=>{P('M0,0 Q-70,-34 -150,-14 L-150,-120 Q-70,-140 0,-104 Z','#fffaf0');P('M0,0 Q70,-34 150,-14 L150,-120 Q70,-140 0,-104 Z','#fffaf0');for(let i=0;i<3;i++){L(`M-124,${-98+i*26} Q-70,${-112+i*26} -24,${-88+i*26}`,6,'#b9b4a8');L(`M124,${-98+i*26} Q70,${-112+i*26} 24,${-88+i*26}`,6,'#b9b4a8')}})}
function jas(x,y,s,r,k=0){grp(x,y,s,r,()=>{P(`M-92,-130 L92,-130 L${108+k*20},150 Q0,${170-k*30} ${-108+k*14},160 Z`,'#fff');L('M0,-130 L4,156',7);P(`M-92,-130 L${-190-k*20},${-20-k*50} L${-160-k*10},${24-k*50} L-100,-44 Z`,'#fff');P(`M92,-130 L${190+k*20},${-50+k*40} L${164+k*10},${2+k*40} L100,-44 Z`,'#fff');P('M-30,-130 L0,-84 L30,-130 Z','#e3e3ea',INK,7);R(-70,-50,48,34,7,'#3fae6c',INK,7)})}
function nasiBungkus(x,y,s,t){grp(x,y,s,0,()=>{c.save();c.globalAlpha=.2;O(0,26,300,40,INK,null);c.restore();
  P('M-300,-30 L-210,-96 L-70,-70 L60,-104 L214,-88 L306,-26 L236,30 Q0,66 -240,30 Z','#c79a63');P('M-300,-30 L-210,-96 L-190,-20 Z','#dbb27d',INK,6);P('M306,-26 L214,-88 L190,-18 Z','#dbb27d',INK,6);
  P('M-190,-14 Q-180,-150 -30,-156 Q90,-160 120,-60 Q150,-20 190,-14 Q0,40 -190,-14 Z','#fffdf4');for(let i=0;i<16;i++)L(`M${-130+hash(i)*220},${-120+hash(i*3)*96} l9,-5`,5,'#d9d2bd');
  O(92,-66,72,50,'#fff');O(98,-68,29,25,'#ffb52e',INK,7);O(90,-76,7,6,'#fff',null);
  P('M-150,-42 Q-160,-104 -92,-104 Q-34,-104 -40,-48 Q-60,-14 -106,-18 Q-146,-16 -150,-42 Z','#7d4427');L('M-126,-66 Q-104,-86 -76,-78',7,'#b87345');O(-22,-26,36,18,'#d8344f',INK,7);P('M140,-30 q24,-50 60,-34 q-6,40 -60,34 Z','#6fbf6b',INK,6);
  for(let i=0;i<3;i++){const p=(t*.7+i/3)%1;c.globalAlpha=(1-p)*.8;L(`M${-80+i*80},${-176-p*90} q26,-26 0,-52 q-26,-26 0,-52`,11,'#fff');c.globalAlpha=1}})}
function mejaPutih(x,y,w,h=500){R(x,y,w,h,14,'#c98f58');R(x-26,y-34,w+52,58,14,'#e0a96d')}

/* ---------- BAGIAN 1: wisuda (rancangan 3,5 dtk) ---------- */
function aula(t){const g=c.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#7a2f45');g.addColorStop(.5,'#b9576a');g.addColorStop(1,'#e9a98f');c.fillStyle=g;c.fillRect(-900,-600,2900,2200);
  sinar(540,760,t*.12,'#ffe9b0',20,.32);
  P('M150,1420 L150,620 Q150,250 540,250 Q930,250 930,620 L930,1420 Z','#ffe7bd');P('M210,1420 L210,630 Q210,310 540,310 Q870,310 870,630 L870,1420 Z','#ffd793',INK,8);sinar(540,800,-t*.1,'#fff6d6',16,.35,560);
  for(const x of[-60,60,900,1020]){R(x,380,96,1060,4,'#fff3dc');for(let i=1;i<3;i++)L(`M${x+i*32},430 L${x+i*32},1400`,6,'#dcc39a');R(x-22,330,140,60,8,'#f3d9a4');R(x-22,1400,140,60,8,'#f3d9a4')}
  for(let i=0;i<9;i++)P(`M${-110+i*146},120 h146 v110 a73,64 0 0 1 -146,0 Z`,i%2?'#c93c4f':'#a82c40');R(-200,60,1500,76,8,'#ffd54f');
  /* lampu gantung */L('M540,130 L540,360',9);P('M400,400 Q540,500 680,400 L650,370 L430,370 Z','#ffd54f');[-120,-60,0,60,120].forEach(x=>{O(540+x,362-(x%120?12:0),16,24,'#fffbe0',INK,6)})
  c.fillStyle='#c9793f';c.fillRect(-900,1440,2900,1200);L('M-900,1440 L2000,1440');P('M330,1440 L750,1440 L1010,2300 L70,2300 Z','#d23b50',INK,8)}
function wisudawan(x,y,s,t,o={}){tokoh({x,y,s,t:t+x,jenis:o.jenis||'bapak',baju:'toga',f:{mata:'buka',mulut:'senyum',lihat:[0,-.5],kedip:Math.sin(t*3+x)>.97?1:0,...o.f},t1:[-168,-640+Math.sin(t*3+x)*6,1],t2:[128,-170,-1],palingDepan(){grp(0,-742,.95,-.04,topiToga)}})}
function bagian1(d){
  if(d<2.15){const z=lerp(.92,1.16,io(seg(d,0,2)))+.05*back(seg(d,0,.3))*(1-seg(d,.3,.5));kamera(z,540,lerp(960,1010,seg(d,0,2)),()=>{aula(d);
      const K=[['#5a9be6','#3f78bd'],['#7dcf98','#549f6e'],['#b793e6','#8a68bb']];
      [90,315,765,990].forEach((x,i)=>wisudawan(x,1450,.72,d,i%2?{f:{rambut:'#4a3226'}}:{jenis:'owner',f:{krdg:K[i/2][0],krdg2:K[i/2][1]}}));
      [205,875].forEach((x,i)=>wisudawan(x,1590,.9,d,i?{jenis:'owner',f:{krdg:K[2][0],krdg2:K[2][1]}}:{f:{rambut:'#262530'}}));
      tokoh({x:540,y:1760,s:1.3,t:d,baju:'toga',kepala:-.03+Math.sin(d*2)*.02,f:{mata:d>1?'binar':'senang',mulut:'lebar',alis:.3,alisY:16,putar:.23},t1:[-196,-660,1],t2:[70,-330,1],palingDepan(){grp(0,-742,.95,-.05,topiToga)}});
      kilau(250,900,.9,d);kilau(830,820,1.1,d+1);kilau(800,1230,.7,d+2)});hujanKonfeti(d,46);vinyet(.25,'60,10,20')}
  else{const p=d-2.15,isak=Math.abs(Math.sin(p*13))*14;kamera(1.12-.08*out(seg(p,0,.25))+.05*p,540,960,()=>{c.save();aula(d);c.restore();
      for(let r=0;r<2;r++)for(let i=0;i<5;i++)R(-90+i*250+(r?0:-120),1000+r*110,230,420,50,r?'#8f2738':'#75202f');
      /* orang tua */for(const[x,j]of[[300,'owner'],[790,'bapak']]){R(x-215,1010,430,760,70,'#c93c4f');
        tokoh({x,y:1860+isak*(j==='owner'?1:.7),s:1.32,t:d,jenis:j,kepala:(j==='owner'?.1:-.1)+Math.sin(p*13)*.03,f:{mata:'tutup',mulut:'nangis',alis:1.1,alisY:4,air:d,krdg:'#5fae9a',krdg2:'#3f8474',rambut:'#77777f'},t1:j==='owner'?[-120,-190,1]:[-52,-575+Math.sin(p*16)*12,-1],t2:j==='owner'?[72,-575+Math.sin(p*16)*12,1]:[120,-190,-1],
          palingDepan(){const sx=j==='owner'?66:-58;grp(sx,-590+Math.sin(p*16)*12,1,.2,()=>P('M-40,-34 L30,-42 L46,20 L8,44 L-34,30 Z','#fff',INK,7))}})}
      for(let i=0;i<5;i++)R(-90+i*250,1690,230,400,50,'#a82c40')});hujanKonfeti(d,16,9);vinyet(.3,'60,10,20')}
  overlay([[{t:'Sumpah Apoteker'},{t:' ✨',emo:1}]],290,80,seg(d,.35,.7),-.03)}

/* ---------- BAGIAN 2: montase (tiap potongan dirancang 0,84 dtk) ---------- */
function malam(){const g=c.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#2b2f57');g.addColorStop(1,'#4a4d7c');c.fillStyle=g;c.fillRect(-900,-600,2900,2100);c.fillStyle='#3b3558';c.fillRect(-900,1500,2900,1200);L('M-900,1500 L2000,1500')}
function p1(d){malam();R(90,480,330,400,14,'#6b6f9e');R(114,504,282,352,6,'#141a3c',INK,7);O(300,610,52,52,'#ffeeb0',INK,6);O(280,598,44,44,'#141a3c',null);for(let i=0;i<7;i++)O(140+hash(i)*230,540+hash(i*3)*280,4,4,'#fff',null);
  jam(850,600,110,3,0);const g=c.createRadialGradient(250,1230,20,250,1230,620);g.addColorStop(0,'rgba(255,224,140,.75)');g.addColorStop(1,'rgba(255,224,140,0)');c.fillStyle=g;c.fillRect(-300,400,1700,1300);
  const ng=Math.pow(Math.abs(Math.sin(d*4.2)),3);tokoh({x:560,y:1760,s:1.42,t:d,baju:'polos',kepala:.06+ng*.12,ky:ng*26,f:{mata:'sayu',panda:.95,mulut:'ombak',alis:.8,alisY:4,pipi:.3,kuncir:.3},t1:[-150,-300,-1],t2:[150,-300,1]});
  mejaPutih(-60,1430,1200);bukuTerbuka(560,1420,1.35);[0,1,2,3,4,5].forEach(i=>bukuRebah(745+(i%3)*16,1328-i*68,280-(i%2)*22,66,i));[0,1,2].forEach(i=>bukuRebah(30+(i%2)*16,1328-i*68,210,66,i+3));
  L('M200,1190 L250,1010 L330,1060',16);P('M280,1000 L400,1050 L330,1150 L240,1080 Z','#ffd54f');}
function p2(d){ruang({atas:'#dfe6ea',bawah:'#f2f4ee',lantai:'#a9b8a4'});R(110,480,820,440,16,'#8a6a4c');R(136,506,768,388,8,'#fff',INK,7);
  const hex=(x,y,r)=>{let g='';for(let i=0;i<6;i++)g+=(i?'L':'M')+(x+Math.cos(i*TAU/6+.52)*r)+','+(y+Math.sin(i*TAU/6+.52)*r);L(g+'Z',9,'#2c4fa8')};hex(270,640,64);hex(381,640,64);L('M436,608 L490,576',9,'#2c4fa8');L('M215,672 L172,700',9,'#2c4fa8');L('M600,820 L600,590 M600,820 L860,820',9,'#3f9a63');L('M610,800 Q680,560 740,640 Q790,760 856,790',9,'#d8344f');[0,1,2].forEach(i=>L(`M190,${770+i*34} h${220-i*50}`,8,'#9aa'));
  const gm=Math.sin(d*60)*4;[[130,1530,.8,'#4a3226'],[950,1530,.8,'#8a5a3a']].forEach(([x,y,s,r])=>tokoh({x,y,s,t:d,f:{rambut:r,mata:'buka',lihat:[x<500?.5:-.5,-.8],mulut:'datar'},jenis:'bapak'}));
  /* asap */for(let i=0;i<9;i++){const q=(d*1.1+i/9)%1,x=540+(i%3-1)*95+Math.sin(q*6+i)*34;c.globalAlpha=1-q*q;O(x,1010-q*400,34+q*64,30+q*54,'#c9c9d2',INK,7);c.globalAlpha=1}
  tokoh({x:540+gm,y:1800,s:1.36,t:d,f:{mata:'pusing',pt:d*14,mulut:'ombak',pipi:1,alis:.6,alisY:20,kuncir:Math.sin(d*50)*.1},t1:[-88,-590,-1],t2:[104,-590,1]});
  c.save();c.globalAlpha=.32;grp(540+gm,1800-1.36*.92*678,1.36*.92,0,()=>O(0,0,146,144,'#e2452f',null));c.restore();
  mejaPutih(150,1590,780);bukuTerbuka(540,1580,1.25)}
function p3(d){ruang({atas:'#e7d3c8',bawah:'#f8ebdd'});sinar(700,900,d*.4,'#fff',16,.35);const n=26,j=seg(d,0,.22);
  for(let i=0;i<n;i++){const y=1660-i*36-(1-back(clamp(j*1.6-i/n*.6)))*900;R(560+Math.sin(i*2.3)*20,y,360,40,5,i%4===1?'#ffe9b0':i%4===3?'#d8effb':'#fffdf6',INK,7);L(`M${590+Math.sin(i*2.3)*20},${y+20} h${120+hash(i)*150}`,5,'#b9b4a8')}
  for(let i=0;i<3;i++){const q=(d*.9+i/3)%1;grp(620+i*130+Math.sin(q*6)*60,640+q*900,1,q*5+i,()=>{R(-60,-80,120,160,4,'#fffdf6',INK,7);[-40,-10,20].forEach(y=>L(`M-38,${y} h70`,5,'#b9b4a8'))})}
  tokoh({x:300,y:1720,s:1.36,t:d,kepala:-.12,f:{mata:'sayu',lihat:[.9,-.8],putar:.5,mulut:'datar',alis:1,alisY:6,keringat:d*1.1},t1:[-135,-140,1],t2:[135,-140,-1]})}
function p4(d){ruang({atas:'#cfe3e6',bawah:'#e9f5f3',lantai:'#8fb5b0'});c.save();c.globalAlpha=.5;for(let i=0;i<9;i++)for(let k=0;k<11;k++)R(-30+i*130,320+k*108,122,100,6,null,'#a9c9cc',5);c.restore();
  O(540,960,440,520,'#8a6a4c');O(540,960,404,484,'#e8f8ff',INK,8);const b=io(seg(d,.12,.6)),sis=Math.sin(d*11);
  tokoh({x:520,y:1860,s:1.62,t:d,baju:'polos',kepala:sis*.05,f:{mata:'kosong',lihat:[.2,-.9],mulut:'nangis',alis:1.2,alisY:12,botak:.25+.75*b,air:b>.5?d:null},t1:[-120,-420,-1],t2:[96+sis*36,-742+sis*18,1],
    palingDepan(){grp(76+sis*36,-752+sis*18,1,-.35,()=>{R(-74,-20,148,26,8,'#f07f9f',INK,7);for(let i=0;i<8;i++)L(`M${-62+i*18},6 v28`,7);for(let i=0;i<7;i++)L(`M${-50+i*16},22 q${(i-3)*9},36 ${(i-3)*14},74`,6,RAMBUT)})}});
  for(let i=0;i<44;i++){const q=((d*1.15+hash(i))%1),x=540+(hash(i*3)-.5)*620+Math.sin(q*7+i)*30;grp(x,760+q*1050,1,i+q*4,()=>L('M-30,0 Q-6,-26 12,0 T44,2',7,RAMBUT))}
  P('M120,1800 Q240,1680 400,1720 Q540,1640 690,1720 Q860,1680 980,1800 Q540,1880 120,1800 Z',RAMBUT);for(let i=0;i<16;i++)L(`M${170+i*48},${1740+hash(i)*30} q20,-40 44,-18`,6,'#4a4a58')}
function p5(d){ruang({atas:'#cfe6ec',bawah:'#eaf6f4',lantai:'#a7c4bd'});R(620,520,330,300,14,'#fff');R(644,544,282,252,6,'#a9dcf7',INK,7);
  /* tiang infus */L('M170,1640 L170,560',20);L('M170,1640 L170,560',8,'#d7dde2');L('M110,600 L170,560 L230,600',12);P('M70,610 h84 v130 q-42,40 -84,0 Z','#d8effb');c.fillStyle='#8fd3f5';c.fillRect(77,672,70,56);
  /* ranjang */R(150,1000,60,680,16,'#8fa2a8');R(960,1240,50,440,16,'#8fa2a8');R(180,1390,800,130,20,'#fff');P('M200,1390 Q190,1180 330,1160 Q480,1160 500,1390 Z','#fff');
  grp(400,1190+Math.sin(d*5)*4,1.32,-.2,()=>kepalaAku({mata:'sayu',panda:.9,lihat:[.9,.1],putar:.6,mulut:'ombak',alis:.8,alisY:4,pipi:.25,keringat:d}));
  P('M420,1330 Q560,1250 720,1290 Q900,1270 985,1360 L985,1560 L400,1560 Z','#5a9be6');L('M470,1370 Q620,1310 780,1350',9,'#a9cdf5');
  /* tangan + buku */garisLengan('M560,1330 L690,1270 L748,1140',750,1128);garisLengan('M470,1370 L360,1480 L300,1440',290,1432);R(268,1404,46,30,6,'#fff',INK,6);L('M112,762 Q90,1100 200,1200 Q300,1290 290,1406',8,'#d8344f');
  grp(770,1090+Math.sin(d*6)*6,1.25,.12,()=>{R(-86,-112,172,216,10,'#f59a58');salib(0,-6,38,'#fff')});kilau(900,960,.5,d)}
function p6(d){ruang({atas:'#ffe3ad',bawah:'#fff2d4'});sinar(540,760,d*.8,'#ffd54f',18,.45);const k=back(seg(d,0,.18));
  grp(540,690,k,0,()=>{R(-60,190,120,170,8,'#8fa2a8');R(-370,-250,740,470,30,'#33344a',INK,12);R(-336,-216,672,400,14,'#eafbef',INK,7);c.font='900 104px Nun';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#1d5e3b';c.fillText('LULUS UKAI',0,-10)});
  const l=Math.abs(Math.sin(d*11));tokoh({x:540,y:1850-l*50,s:1.16,t:d,f:{mata:'senang',mulut:'lebar',air:d,alis:1,alisY:22,kuncir:(l-.5)*.5},t1:[-205,-690,-1],t2:[215,-690,1]});hujanKonfeti(d+3,34,40)}
const POTONGAN=[p1,p2,p3,p4,p5,p6];
function bagian2(u){/* u = 0..1 */const T=PORSI_POTONGAN.reduce((a,b)=>a+b,0);let a=0,i=0;while(i<5&&u*T>=a+PORSI_POTONGAN[i]-1e-6)a+=PORSI_POTONGAN[i++];const q=clamp((u*T-a)/PORSI_POTONGAN[i]),d=q*.84;
  kamera(1.2-.18*out(seg(d,0,.16))+.07*seg(d,.16,.84),540+Math.sin(d*70)*9*(1-seg(d,0,.18)),960,()=>POTONGAN[i](d));vinyet(i===0?.5:.26);
  overlay([[{t:'UKAI arc',w:'#ff6b6b'},{t:' 💀',emo:1}]],290,104,i?1:seg(d,.05,.25),-.03+Math.sin(u*40)*.008)}

/* ---------- BAGIAN 3: lempar jas -> nasi bungkus (rancangan 4 dtk, "MAKAN" di detik 2) ---------- */
function bagian3(d){
  if(d<1.85){const p=d/1.85,up=out(seg(p,.22,1)),siap=io(seg(p,0,.2));/* slow motion */
    kamera(lerp(1.18,.98,io(seg(p,.1,.7)))+.03*p,540,lerp(1080,930,io(seg(p,.1,.7))),()=>{ruang({atas:'#584a7c',bawah:'#b07a8c',lantai:'#6f7f8c'});c.save();c.globalAlpha=.5;rak(70,640,940,4,30);c.restore();sinar(540,1000,p*.35,'#ffe9b0',20,.5);
      const G=c.createRadialGradient(540,900,40,540,900,760);G.addColorStop(0,'rgba(255,240,190,.75)');G.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=G;c.fillRect(-300,0,1700,1900);
      const B=[[-390,-560,1.15,1.2],[-250,-880,.95,-1.4],[330,-840,1.05,1.7],[410,-470,1.2,-1],[-430,-190,.9,.8],[430,-130,.95,-1.3],[60,-1060,.8,1.1]];
      if(up>0)B.forEach(([x,y,s,r],i)=>buku(540+x*up,1330+y*up+up*up*60,s*1.15,r*up*1.4,i));
      if(up>0){c.globalAlpha=1;for(let i=0;i<6;i++){grp(540+(hash(i)-.5)*900*up,1200-(300+hash(i*3)*700)*up,.9,i+up*3,()=>R(-50,-64,100,128,4,'#fffdf6',INK,6))}}
      tokoh({x:540,y:1760,s:1.3,t:d,kepala:lerp(.08,-.12,up),baju:up>0?'polos':undefined,miring:-.03*up,f:{mata:up>.1?'tutup':'sayu',mulut:up>.1?'lebar':'datar',alis:up>.1?.4:-.5,alisY:16,putar:.23,kuncir:up*.35},t1:[lerp(-60,-215,Math.max(siap*.2,up)),lerp(-430,-680,up),-1],t2:[lerp(60,225,Math.max(siap*.2,up)),lerp(-430,-680,up),1]});
      if(up>0)jas(560+60*up+345*Math.sin(Math.PI*Math.min(1,up*1.05)),1300-700*up,1.35,-.5+up*.95,Math.sin(up*7));
      for(let i=0;i<5;i++)kilau(160+i*190,500+((i*37)%5)*170,.7,d*1.5+i)});vinyet(.45,'30,10,50')}
  else{const p=d-1.85,z=lerp(1,1.32,io(seg(p,.35,1.5))),raih=io(seg(p,.35,1.1)),g=Math.sin(d*40)*3*seg(p,.4,.8);
    kamera(z+.12*(1-out(seg(p,0,.18))),540,lerp(960,1130,io(seg(p,.35,1.5))),()=>{ruang({atas:'#ffd98f',bawah:'#fff0c4'});sinar(540,1330,d*.5,'#fff',22,.6);
      tokoh({x:540+g,y:1800,s:1.5,t:d,baju:'polos',ky:raih*30,kepala:Math.sin(d*7)*.03,f:{mata:'binar',mulut:'lebar',alis:.6,alisY:24,putar:.23,pipi:1},t1:[lerp(-215,-186,raih),lerp(-420,-268,raih),1],t2:[lerp(215,186,raih),lerp(-420,-268,raih),-1]});
      /* iler */const il=seg(p,.6,1.6);L(`M568,${1062+raih*42} q6,${20+il*40} 0,${40+il*60}`,14);L(`M568,${1062+raih*42} q6,${20+il*40} 0,${40+il*60}`,6,'#bfe9ff');
      mejaPutih(-80,1500,1240);nasiBungkus(540,1470-Math.abs(Math.sin(d*6))*6,1.12,d);
      [[180,1270,1],[900,1290,1.1],[290,1130,.7],[800,1120,.75],[540,1590,.8],[130,1450,.7],[960,1470,.75]].forEach(([x,y,s],i)=>kilau(x,y,s,d*1.3+i*2))});vinyet(.2,'90,50,0');
    overlay([[{t:'MAKAN',w:'#ffd54f'},{t:' 🍛',emo:1}]],330,146,seg(p,.12,.4),-.04)}}

/* ---------- BAGIAN 4: twist (rancangan: 2 dtk aksi + tatapan) ---------- */
function bagian4(d,h){/* d 0..2 aksi, h 0..1 selama tatapan ditahan */
  const suap=io(seg(d,.05,.45)),buka=out(seg(d,.55,.75)),beku=d>1.0,tol=io(seg(d,1.3,2)),z=1.02+.05*seg(d,0,.5)+lerp(0,.2,tol)+.06*h;
  kamera(z,lerp(540,478,tol),lerp(960,985,tol),()=>{ruang({atas:'#f3dfbb',bawah:'#fdf1d8'});rak(-60,560,560,4,40);jam(692,598,68,15,0);
    /* pintu + bapak */R(700,700,400,806,12,'#5c7f76');R(728,728,344,778,6,'#bfe6fb',INK,7);c.save();c.beginPath();c.rect(732,732,336,770);c.clip();O(960,860,60,60,'#ffe28a',null);O(800,1500,170,180,'#9ed49a',null);c.restore();
    if(buka>0){tokoh({x:lerp(1180,905,buka),y:1600,s:1.0,t:d+h*1.5,jenis:'bapak',balik:true,kepala:beku?.04:Math.sin(d*20)*.05,f:{mata:'senang',mulut:d<1.25?'lebar':'senyum',putar:.5},t1:[-130,-150,1],t2:[215,-610+(d<1.3?Math.sin(d*24)*26:0),1]})}
    P(`M728,728 L${lerp(1072,790,buka)},${728-40*buka} L${lerp(1072,790,buka)},${1506+60*buka} L728,1506 Z`,'rgba(216,239,251,.92)');O(lerp(1040,772,buka),1130,14,14,'#ffd54f',INK,6);
    const kun=beku?0:Math.sin(d*26)*.02;
    tokoh({x:370,y:1790,s:1.46,baju:'polos',t:beku?0:d,kepala:kun+.03*(1-tol),f:{mata:d<.5?'binar':beku?'kosong':'senang',lihat:beku?[lerp(.95,.0,tol),0]:[0,0],putar:lerp(beku?.75:.23,.23,tol),mulut:suap<.75?'lebar':'kunyah',alis:beku?.55:.3,alisY:beku?10:20,pipi:1,kedip:h>.45&&h<.5?1:0},t1:[-125,-262,1],tanpa2:true,
      palingDepan(){const px=lerp(beku?.75:.23,.23,tol)*34-8,mx=lerp(150,px+6,suap),my=lerp(-300,-530,suap);L(`M${mx},${my} L${mx+128},${my+44}`,16);L(`M${mx},${my} L${mx+128},${my+44}`,7,'#dfe6ea');if(suap<.8){O(mx-14,my-4,30,18,'#dfe6ea',INK,7);O(mx-14,my-14,24,14,'#fffdf4',INK,6)}
        garisLengan(`M98,-448 L205,-372 L${mx+126},${my+52}`,mx+128,my+44);if(suap>.8){O(px+40,-512,6,5,'#fff',INK,4)}}});
    mejaPutih(-140,1520,760);nasiBungkus(300,1494,.86,beku?0:d)});
  vinyet(.2+.3*tol,'20,20,40');
  if(d>.68&&h<=0||d>.68&&tol<.98)balon(440,250,520,225,[850,650],['MBAK!','BELI OBAT!'],seg(d,.72,.9)*(1-seg(d,1.55,1.75)),84);
  overlay([[{t:'…jam 3 sore'},{t:' 🥲',emo:1}]],290,96,clamp(h*TAHAN_TATAPAN/.3),-.02)}

/* ---------- pengatur waktu ---------- */
const AWAL=[0,DURASI_BAGIAN_1,DURASI_BAGIAN_1+DURASI_BAGIAN_2,DURASI_BAGIAN_1+DURASI_BAGIAN_2+DURASI_BAGIAN_3],DUR=AWAL[3]+DURASI_BAGIAN_4;
function gambar(t){TT=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';let i=3;while(i&&t<AWAL[i]-1e-6)i--;const d=Math.max(0,t-AWAL[i]);
  if(i===0)bagian1(d*3.5/DURASI_BAGIAN_1);else if(i===1)bagian2(d/DURASI_BAGIAN_2);
  else if(i===2){const m=DETIK_KATA_MAKAN;bagian3(d<m?d/m*2:2+(d-m)/(DURASI_BAGIAN_3-m)*2)}
  else{const a=DURASI_BAGIAN_4-TAHAN_TATAPAN;bagian4(Math.min(2,d/a*2),clamp((d-a)/TAHAN_TATAPAN))}}
Promise.all(['800 40px Nun','900 40px Nun','800 40px Bal'].map(f=>document.fonts.load(f))).then(()=>{window.siap=true;const q=new URLSearchParams(location.search);if(q.has('t'))gambar(+q.get('t'));else if(q.has('putar')){const m=performance.now();(function f(){gambar(((performance.now()-m)/1000)%DUR);requestAnimationFrame(f)})()}else gambar(0)});
