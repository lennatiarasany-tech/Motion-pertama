/* Adegan. d = detik lokal di dalam adegan. Waktu a-b = detik video. */
const KU='#ffd54f';const kedip=t=>{const m=t%2.7;return m>2.5&&m<2.63?1:0};

function adegan1(d){ /* depan apotek -> zoom ke papan nama */
  const z=lerp(.80,1.13,io(seg(d,.25,1.9)))+.05*seg(d,1.9,5)-.07*back(seg(d,3.5,4))*seg(d,3.5,3.6),fy=lerp(1010,900,io(seg(d,.25,1.9)));
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#74c3f3');g.addColorStop(1,'#dff5ff');c.fillStyle=g;c.fillRect(0,0,W,H);
  kamera(z,540+nz(d,1)*8,fy,()=>{
    c.save();c.globalAlpha=.5;c.translate(880,40);c.rotate(d*.05);for(let i=0;i<14;i++){c.rotate(TAU/14);P('M0,0 L-50,900 L50,900 Z','#fff3b8',null)}c.restore();O(880,40,96,96,'#ffe27a');
    [[60,30,1],[520,-90,.7]].forEach(([x,y,s],i)=>grp(x+d*14*(i+1),y,s,0,()=>P('M-130,40 Q-170,-20 -90,-34 Q-60,-100 20,-70 Q90,-90 100,-24 Q170,-10 130,40 Z','#fff')));
    /* bangunan */
    R(-60,330,1200,1330,16,'#f6ead2');R(-110,150,1300,210,24,HIJAU);R(-80,176,1240,158,18,'#4fb277',null);
    c.font='800 150px Bal';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=INK;c.lineWidth=26;c.strokeText('APOTEK',590,268);c.fillStyle='#fff';c.fillText('APOTEK',590,268);salib(238,256,58,'#fff');
    /* jendela dan pintu */
    rak(-10,1010,460,3,40);pintuKaca(610,960,440,700);
    /* kanopi */
    for(let i=0;i<10;i++)P(`M${-90+i*126},${880} h126 v96 a63,48 0 0 1 -126,0 Z`,i%2?'#fff':HIJAU);
    R(-300,1650,1700,60,0,'#d8cdb6');c.fillStyle='#8fa2a8';c.fillRect(-300,1710,1700,700);L('M-300,1710 L1400,1710');c.save();c.globalAlpha=.2;for(let i=-4;i<12;i++)L(`M${540+(i-4)*170},1715 L${540+(i-4)*300},2400`,6);[1800,1930].forEach(y=>L(`M-300,${y} L1400,${y}`,6));c.restore();
    tanaman(1010,1660,1);
    /* aku berdiri di bawah papan */
    const ks=seg(d,3.3,3.7);
    tokoh({x:470,y:1700,s:.98,t:d,kepala:nz(d,4)*.03-.07*ks,t2:[lerp(300,262,ks)+Math.sin(d*9)*16*(1-ks),lerp(-590,-520,ks),1],
      f:{mata:'buka',kedip:kedip(d+.4),lihat:[lerp(.3,0,ks),lerp(-.9,0,ks)],alis:ks*.9,alisY:lerp(8,2,ks),mulut:ks>.4?'kaku':'lebar',keringat:ks>.5?(d-3.5)*.7:null}});
    /* papan nama praktik bergoyang */
    const ay=Math.sin(d*2.1)*.022*(1+2*(1-seg(d,1.7,3)));
    grp(540,400,1,ay,()=>{L('M-300,-10 L-300,60',12);L('M300,-10 L300,60',12);
      c.save();c.globalAlpha=.22;R(-406,68,836,372,26,INK,null);c.restore();
      R(-420,50,840,372,26,'#fffdf6',INK,12);R(-396,74,792,324,16,null,HIJAU,8);
      c.fillStyle='#1d5e3b';c.font='800 68px Bal';c.fillText('Apoteker',0,136);c.fillText('Penanggung Jawab:',0,206);L('M-330,254 L330,254',5,'#a9cfb6');
      c.fillStyle=INK;c.font='800 82px Bal';c.textAlign='left';c.fillText('apt.',-330,332);
      c.save();c.filter='blur(13px)';c.fillText('Xxxxx Xxxx',-168,332);c.restore();c.textAlign='center';
      [[-376,94],[376,94],[-376,378],[376,378]].forEach(p=>O(p[0],p[1],9,9,'#cfd6d9',INK,4))});
  });
  vinyet(.25);
  overlay([[{t:'Apoteker Penanggung'}],[{t:'Jawab… '},{t:'katanya',w:KU},{t:' 🙂',emo:1}]],1410,74,seg(d,2.7,3.15),-.025)}

function adegan5(d){ /* owner menitipkan Dede */
  const masuk=io(seg(d,0,1)),z=lerp(.96,1.05,io(seg(d,.2,2)))+.03*seg(d,2,5),k=io(seg(d,3.1,3.9));
  kamera(z,540+nz(d,2)*8,960,()=>{ruang();rak(80,560,920,4,10);jam(935,400,70,9,10);etalase(300,1290,860,70);tanaman(60,1520,1.1);
    const ox=lerp(-260,285,masuk)-45*k,lx=lerp(ox+236,600,k),ly=lerp(1345,1400,k)+Math.sin(d*8)*5;
    tokoh({x:822,y:1680,s:1.02,t:d,balik:true,kepala:-.05+nz(d,6)*.03,belakang1:true,
      f:{mata:k>.8?'senang':'lebar',kedip:0,lihat:[.55,.35],putar:.5,alis:.65,alisY:16,mulut:k>.8?'lebar':'o',pipi:.75},t1:[lerp(150,190,k),lerp(-400,-300,k),1],t2:[lerp(225,215,k),lerp(-370,-262,k),1]});
    tokoh({x:ox,y:1690,s:1.08,t:d+1,jenis:'owner',jalan:masuk<1?d*1.7:null,arah:1,belakang1:true,tanpa2:k<.6,kepala:.05,
      f:{mata:'senang',putar:.55,mulut:bicara(MULUT_O)?'lebar':'senyum',alis:.1,alisY:8,pipi:.6},
      t1:[lerp(190,-130,seg(k,.6,1)),lerp(-300,-150,seg(k,.6,1)),1],t2:[lerp(214,130,seg(k,.6,1)),lerp(-300,-150,seg(k,.6,1)),k<.9?1:-1],
      diBadan(){} });
    dede({x:lx,y:ly,s:.9,r:Math.sin(d*5)*.05,ayun:Math.sin(d*9),kepala:Math.sin(d*4)*.08,t1:[-104,-196+Math.sin(d*11)*24],t2:[116,-206+Math.cos(d*11)*24],f:{mata:'titik',mulut:'lebar',lihat:[.4,0],putar:.3,alisY:4}});
    /* tangan owner di depan Dede */
    if(k<.6){const hx=lx+30,hy=ly-34,g=`M${ox+96},1180 L${ox+106},1340 L${hx},${hy}`;garisLengan(g,hx+10,hy-4)}
  });
  vinyet(.28);
  balon(80,306,740,200,[330,640],['Mbak, titip Dede','sebentar, ya.'],seg(d,.9,1.3)*(1-seg(d,4.0,4.2)),66)}

const LELAH=[{mata:'buka',alis:.35,mulut:'senyum',kantung:0},{mata:'sayu',alis:.6,mulut:'datar',kantung:.7},{mata:'sayu',alis:1,mulut:'ombak',kantung:1}];
function kalender(d){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffe3ad');g.addColorStop(1,'#f7b98a');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.3;c.translate(540,1000);c.rotate(d*.25);for(let i=0;i<16;i++){c.rotate(TAU/16);P('M0,0 L-120,1600 L120,1600 Z','#fff',null)}c.restore();
  const n=lerp(1,30,seg(d,.1,1.35)),hari=Math.floor(n),fr=n-hari;
  const lembar=no=>{R(-330,-250,660,640,30,'#fffdf6',INK,12);c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.font='900 330px Nun';c.fillText(no,0,88)};
  kamera(1+.1*seg(d,0,1.6),540,960,()=>grp(520,1010,1,-.03+Math.sin(d*22)*.012,()=>{
    c.save();c.globalAlpha=.2;R(-310,-330,680,760,36,INK,null);c.restore();
    lembar(Math.min(30,hari+1));if(hari<30){const e=fr;grp(0,-250,[1,1-e*1.0],e*.12,()=>{c.translate(0,250);lembar(hari)});
      grp(-90-e*220,-120-e*420,.8,-.5-e*1.1,()=>{c.globalAlpha=.75;R(-200,-190,400,380,22,'#fffdf6',INK,10);c.globalAlpha=1})}
    R(-350,-370,700,150,34,'#e25d52',INK,12);[-200,200].forEach(x=>{O(x,-330,20,20,INK,null);L(`M${x},-330 Q${x},-430 ${x+34},-420`,18,'#cfd6d9')});
    c.fillStyle='#ffe9e6';for(let i=0;i<7;i++)O(-150+i*50,-284,11,11,i===0?KU:'#ffe9e6',null)}));
  overlay([[{t:'1 bulan',w:KU},{t:' kemudian…'}]],400,84,seg(d,.15,.55),-.03)}
function adegan7(d){const t=d;
  if(d<1.6)return kalender(d);
  const i=d<3?0:d<4.45?1:2,p=d-[1.6,3,4.45][i],z=1.13-.09*out(seg(p,0,.35))+.05*seg(p,.3,1.5),f={...LELAH[i],kedip:0};
  kamera(z,540+nz(d,3)*6,960,()=>{
    if(i===0){/* menyuapi */ruang();rak(80,470,920,4,120);tanaman(1010,1510,1.1);
      tokoh({x:330,y:1700,s:1.08,t:d,miring:.03,kepala:.09,belakang1:true,f:{...f,putar:.6,lihat:[.7,.4]},t1:[70,-300,-1],t2:[250+Math.sin(p*7)*26,-456,1],
        palingDepan(){const sx=262+Math.sin(p*7)*26;L(`M${sx},-462 L${sx+76},-486`,13);L(`M${sx},-462 L${sx+76},-486`,5,'#dfe6ea');O(sx+92,-490,24,14,'#ffe9b0',INK,7);P('M10,-318 L140,-318 Q132,-240 76,-240 Q18,-240 10,-318 Z','#f07f9f');O(75,-320,62,14,'#ffe9b0',INK,7)}});
      /* kursi makan */L('M690,1330 L650,1690',24);L('M890,1330 L930,1690',24);L('M690,1330 L650,1690',8,'#d79a5b');L('M890,1330 L930,1690',8,'#d79a5b');R(670,1080,240,270,30,'#e8ad6b');
      dede({x:790,y:1330,s:1.02,ayun:Math.sin(d*12),kepala:-.05+Math.sin(d*6)*.06,balik:true,t1:[-130,-150+Math.sin(d*14)*26],t2:[120,-150-Math.sin(d*14)*26],f:{mata:'titik',mulut:'o',putar:.4,lihat:[.6,0],alisY:6}});
      R(640,1262,300,44,18,'#f4c88d')}
    if(i===1){/* menidurkan di kursi tunggu */ruang({atas:'#dccfc0',bawah:'#efe3cf'});rak(80,430,920,4,220);
      const nf=Math.sin(d*3)*4;[0,1,2].forEach(n=>{const x=90+n*300;R(x,1190,280,220,30,'#4a8fc9');R(x-6,1390,292,56,20,'#3b78ac')});L('M110,1446 L110,1680',20);L('M970,1446 L970,1680',20);L('M80,1450 L1000,1450',16);
      tokoh({x:240,y:1690,s:1.06,t:d,miring:.05,kepala:.17+Math.sin(p*3)*.05,f:{...f,putar:.5,lihat:[.6,.5]},belakang1:true,t1:[60,-240,-1],t2:[262,-330+Math.sin(p*6)*22,1]});
      grp(620,1348,1,0,()=>{dede({x:250,y:0,s:1,r:-Math.PI/2+.06,kaki:'tidur',t1:[-40,-60],t2:[40,-60],f:{mata:'tutup',mulut:'senyum',alisY:2}});
        P(`M40,${-92+nf} Q160,${-122+nf} 300,${-78} L318,48 L48,48 Z`,'#f59a58');L(`M96,${-60} Q180,${-84+nf} 280,${-46}`,7,'#ffd9b8')});}
    if(i===2){/* gendong sambil melayani */ruang({atas:'#cfcac9',bawah:'#e3ddd2',lantai:'#86a886'});rak(80,430,920,4,320);
      tokoh({x:390,y:1660,s:1.1,t:d,miring:-.02,kepala:-.1+Math.sin(p*4)*.02,belakang1:true,f:{...f,putar:.35,lihat:[.4,.3],keringat:p*.8},t1:[-222,-300,1],t2:[250,-345,1],
        diDepan(){dede({x:-158,y:-262,s:.8,r:-.12,ayun:Math.sin(d*13),kepala:-.1+Math.sin(d*7)*.09,t1:[-128,-190+Math.sin(d*15)*36],t2:[70,-120],f:{mata:'senang',mulut:'lebar',putar:-.1}});const g='M-232,-312 L-66,-284';garisLengan(g,-54,-282,V==='B')},
        palingDepan(){R(246,-412,92,72,10,'#fff',INK,7);salib(292,-376,20,'#e25d52')}});
      tokoh({x:890,y:1670,s:1.0,t:d+2,jenis:'bapak',balik:true,f:{mata:'titik',mulut:'datar',putar:.45,lihat:[.5,0],alis:.5,alisY:6},t2:[165,-352,1]});
      etalase(-60,1425,1240,400)}
  });
  vinyet([.22,.32,.45][i]);
  overlay([[{t:'1 bulan',w:KU},{t:' kemudian…'}]],290,80,d<5.6?1:1-seg(d,5.6,5.8),-.03)}

function adegan9(d){ /* pagi, owner masam */
  const k=io(seg(d,1.5,2.3)),z=lerp(1.0,1.62,k)+.03*seg(d,2.3,4),fx=lerp(540,770,k),fy=lerp(960,1010,k);
  kamera(z,fx+nz(d,5)*6,fy,()=>{ruang();pintuKaca(40,640,440,866);rak(600,560,620,4,510);jam(540,430,78,7,0);
    c.save();c.globalAlpha=.3;P('M70,1500 L450,1500 L760,1960 L120,1960 Z','#fff3b0',null);c.restore();
    const m=out(seg(d,0,1)),tahu=seg(d,1.3,1.7);
    tokoh({x:lerp(60,262,m),y:1640,s:.98,t:d,jalan:m<.98?d*1.6:null,arah:1,kepala:.06-tahu*.03,f:{mata:tahu>.5?'buka':'senang',putar:.45,lihat:[.8,0],mulut:tahu>.5?'kaku':'lebar',alis:tahu*.8,alisY:12},t2:[298+Math.sin(d*13)*24*(1-tahu*.9),lerp(-590,-500,tahu),1]});
    tokoh({x:800,y:1700,s:1.14,t:d+.7,jenis:'owner',sedekap:true,balik:true,kepala:.05,f:{mata:'sinis',putar:.15,lihat:[lerp(-.7,.85,seg(d,2.5,2.8)),.3],alis:-1.1,alisY:16,mulut:'masam',pipi:0}});
    /* awan kusut di atas kepala */
    const a=back(seg(d,.7,1.1));grp(800,755+nz(d,8)*8,a,Math.sin(d*3)*.05,()=>{P('M20,40 L-14,96 L10,96 L-10,146 L48,80 L22,80 L44,40 Z','#ffd54f',INK,8);P('M-110,50 Q-160,40 -146,-6 Q-136,-46 -92,-38 Q-70,-100 -4,-78 Q50,-108 82,-44 Q140,-52 142,0 Q146,48 100,50 Z','#565769');L('M-70,-6 Q-40,-40 -10,-14',8,'#7f8096')});
  });
  vinyet(.3+.25*k,'30,20,50')}

function adegan11(d){ /* close-up terdiam */
  const z=1+.16*seg(d,0,4)-.0;
  latarKabur(1.35+.05*seg(d,0,4));
  c.fillStyle='rgba(70,84,120,.28)';c.fillRect(0,0,W,H);
  const g=c.createRadialGradient(520,860,60,520,860,760);g.addColorStop(0,'rgba(255,246,222,.5)');g.addColorStop(1,'rgba(255,246,222,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
  kamera(z,540,960,()=>{const lh=d<1?[0,0]:d<1.9?[lerp(0,-.7,out(seg(d,1,1.2))),.25]:[lerp(-.7,.1,out(seg(d,1.9,2.2))),lerp(.25,.45,seg(d,1.9,2.2))];
    tokoh({x:530,y:2420,s:2.55,t:d*.5,kepala:.045+nz(d*.5,3)*.015,f:{mata:'lebar',kedip:kedip(d+1.35),putar:-.8*io(seg(d,3.1,3.7)),lihat:d<3.1?lh:[lerp(.1,-1,io(seg(d,3.1,3.7))),.4],alis:1.15,alisY:-4,mulut:d>2.6?'sedih':'ombak',pipi:.4,keringat:d*.34+.12}})});
  vinyet(.6,'14,18,40')}

/* geser:1 = slide cepat. Lama adegan & peta waktu berasal dari waktu.js (mengikuti VO) */
const ISI={1:[adegan1],2:[adegan2,1],3:[adegan3],4:[adegan4,1],5:[adegan5,1],6:[adegan6],7:[adegan7],8:[adegan8,1],9:[adegan9],10:[adegan10,1],11:[adegan11],12:[adegan12]};
const peta=(P,d)=>{let i=1;while(i<P.length-1&&d>=P[i][0])i++;const[a,b]=[P[i-1],P[i]];return b[1]-a[1]>3?b[1]:lerp(a[1],b[1],seg(d,a[0],b[0]))};
const ADEGAN=WAKTU.reduce((r,w)=>{const a=r.length?r.at(-1).b:0,[f,g]=ISI[w.n];r.push({n:w.n,a,b:a+w.lama,g,f:d=>f(peta(w.peta,d))});return r},[]);
const DUR=ADEGAN.at(-1).b;
function gambar(t){TT=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';let i=ADEGAN.findIndex(s=>t>=s.a-1e-6&&t<s.b-1e-6);if(i<0)i=ADEGAN.length-1;const s=ADEGAN[i],d=Math.max(0,t-s.a);
  if(s.g&&d<.26){const k=io(d/.26),q=ADEGAN[i-1];for(const[f,dd,x]of[[q.f,q.b-q.a-.01,-W*k],[s.f,d,W*(1-k)]]){c.save();c.beginPath();c.translate(x,0);c.rect(0,0,W,H);c.clip();f(dd);c.restore()}}else s.f(d);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';subtitle(t,s.n===1?1590:1530)}
Promise.all(['800 40px Nun','900 40px Nun','800 40px Bal'].map(f=>document.fonts.load(f))).then(()=>{window.siap=true;gambar(+(new URLSearchParams(location.search).get('t')||0))});
