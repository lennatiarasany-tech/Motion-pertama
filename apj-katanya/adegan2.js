/* mulut bergerak mengikuti suara: true kalau suara sedang terdengar */
let TT=0;const bicara=(m,b=2)=>+(m[Math.floor(Math.round(TT*30)/3)*3]||0)>=b;
/* Adegan 2, 3, 4, 6, 8, 10, 12 */
function kilas(){/* kilas balik: warna hangat + pinggiran memudar */
  c.save();c.globalCompositeOperation='multiply';c.fillStyle='rgba(255,226,176,.55)';c.fillRect(0,0,W,H);c.restore();
  const g=c.createRadialGradient(540,900,620,540,940,1180);g.addColorStop(0,'rgba(255,244,220,0)');g.addColorStop(.6,'rgba(255,244,220,.45)');g.addColorStop(1,'rgba(255,246,226,.96)');c.fillStyle=g;c.fillRect(0,0,W,H)}
function konfeti(d,n,x0,y0,b=0){for(let i=0;i<n;i++){const a=hash(i+b)*TAU,v=300+hash(i*3+b)*900,t=d,px=x0+Math.cos(a)*v*(1-Math.exp(-2*t)),py=y0+Math.sin(a)*v*(1-Math.exp(-2*t))*.9+t*t*150;grp(px,py,1,i+t*6,()=>{c.scale(1,Math.cos(t*9+i));R(-15,-9,30,18,4,WK[i%6],INK,5)})}}
function topiToga(){P('M-86,-6 L-82,34 Q0,58 82,34 L86,-6 Z','#2c2c3a');P('M0,-62 L176,-14 L0,34 L-176,-14 Z','#3a3a4c');O(0,-14,9,9,KU,INK,4);L('M0,-14 L128,6 L134,58',11);L('M0,-14 L128,6 L134,58',5,KU);P('M124,56 L144,56 L150,96 L118,96 Z',KU,INK,5)}
function hp(x,y,s,r,isi){grp(x,y,s,r,()=>{c.save();c.globalAlpha=.2;R(-200,-380,436,810,60,INK,null);c.restore();R(-216,-400,432,800,58,'#33344a',INK,12);R(-190,-366,380,732,34,'#f4f7fb',INK,6);R(-46,-388,92,12,6,'#5b5d78',null);if(isi){c.save();c.beginPath();c.roundRect(-187,-363,374,726,32);c.clip();isi();c.restore()}})}

function adegan2(d){
  const lempar=seg(d,1.0,3.4),z=lerp(1.28,1,out(seg(d,0,.7)))+.0-.1*io(seg(d,1.0,1.8))+.12*io(seg(d,2.6,3.9)),fy=960-90*Math.sin(Math.PI*seg(d,1,3.2));
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7cc8f5');g.addColorStop(1,'#e8f7ff');c.fillStyle=g;c.fillRect(0,0,W,H);
  kamera(z,540+nz(d,1)*8,fy,()=>{
    c.save();c.globalAlpha=.45;c.translate(540,640);c.rotate(d*.12);for(let i=0;i<16;i++){c.rotate(TAU/16);P('M0,0 L-90,1700 L90,1700 Z','#fff6c9',null)}c.restore();
    [[140,360,1],[830,250,.8]].forEach(([x,y,s],i)=>grp(x+d*16*(i+1),y,s,0,()=>P('M-130,40 Q-170,-20 -90,-34 Q-60,-100 20,-70 Q90,-90 100,-24 Q170,-10 130,40 Z','#fff')));
    /* gedung kampus */R(-40,900,1160,620,8,'#f2e3c6');P('M-90,900 L540,640 L1170,900 Z','#dcc59a');O(540,810,56,56,'#fff',INK,9);
    for(let i=0;i<7;i++){R(20+i*160,930,74,540,6,'#fffaf0')}R(-90,1450,1260,60,6,'#dcc59a');
    c.fillStyle='#93c98a';c.fillRect(-400,1505,1900,1000);L('M-400,1505 L1500,1505');
    const l=(x,b,ram,s)=>tokoh({x,y:1590,s:.74,t:d+b,jenis:'bapak',baju:'toga',ky:0,f:{rambut:ram,mata:'senang',mulut:'lebar'},t1:[-170,-620+Math.sin(d*8+b)*30,-1],t2:[170,-620+Math.cos(d*8+b)*30,1]});
    l(150,0,'#4a3226');l(920,2,'#262530');
    const lom=Math.abs(Math.sin(seg(d,1.0,3.9)*Math.PI*4))*46*seg(d,.9,1.1);
    const ang=out(seg(d,.7,1.05));
    tokoh({x:540,y:1740-lom,s:1.24,t:d,baju:'toga',f:{mata:'senang',mulut:'lebar',kuncir:Math.sin(d*8)*.12},t1:[lerp(-120,-190,ang),lerp(-300,-690,ang),ang>.5?-1:1],t2:[lerp(140,200,ang),lerp(-640,-700,ang),1],
      palingDepan(){if(lempar<=0)grp(0,-738,.95,-.05,topiToga)}});
    if(lempar>0){const u=lempar,py=1740-1.14*808-900*4*u*(1-u)*.72;if(u<1)grp(540+60*u,py,1.12,u*TAU*1.5-.05,topiToga)}
    if(d>1.05)konfeti(d-1.05,46,540,900)});
  kilas()}

function kamar(){const g=c.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#f7d9b0');g.addColorStop(1,'#fdeccf');c.fillStyle=g;c.fillRect(-900,-600,2900,2100);
  R(90,420,380,460,14,'#fff');R(114,444,332,412,6,'#a9dcf7',INK,7);O(350,540,48,48,'#ffe27a',null);L('M280,444 L280,856',9);P('M60,400 Q150,640 70,900 L60,900 Z M500,400 Q410,640 490,900 L500,900 Z','#f28b82');
  R(660,520,300,210,10,'#fff');R(690,550,240,150,4,'#8ccaa1',INK,6);L('M730,610 L890,610',8,'#fff');L('M730,650 L850,650',8,'#fff');
  c.fillStyle='#d9a873';c.fillRect(-900,1500,2900,1200);L('M-900,1500 L2000,1500');O(540,1720,560,110,'#f6b7a6',INK,8)}
function adegan3(d){
  if(d<1.15){const p=d,z=1.02+.5*io(seg(d,.55,1.15));kamera(z,lerp(540,690,seg(z,1,1.5)),lerp(960,1010,seg(z,1,1.5)),()=>{kamar();
      const getar=Math.sin(d*90)*5*(d>.2&&d<.9?1:0);
      tokoh({x:420,y:1720,s:1.25,t:d,baju:'polos',kepala:.06,f:{mata:d>.35?'lebar':'buka',putar:.5,lihat:[.9,.4],mulut:d>.35?'o':'senyum',alisY:10},t1:[-140,-150,1],t2:[250,-420,1]});
      hp(745+getar,1160,.34,.06,()=>{c.fillStyle='#8ccaa1';c.fillRect(-190,-370,380,740);R(-150,-120,300,190,30,'#fff',INK,10)});
      if(d>.25)for(let i=0;i<3;i++){c.globalAlpha=1-((d*3+i/3)%1);const r=120+((d*3+i/3)%1)*120;L(`M${745+r*.8},${1160-r*.8} q26,40 10,80`,10,'#e25d52');L(`M${745-r*.8},${1160-r*.8} q-26,40 -10,80`,10,'#e25d52');c.globalAlpha=1}})}
  else if(d<3.35){const p=d-1.15;const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffe3ad');g.addColorStop(1,'#f9c795');c.fillStyle=g;c.fillRect(0,0,W,H);
    kamera(1.14-.14*out(seg(p,0,.35))+.1*seg(p,.35,2.2),540,960,()=>{hp(540,960,1.75,-.02+Math.sin(d*2)*.008,()=>{
      R(-200,-370,400,112,0,HIJAU,INK,6);O(-140,-306,34,34,'#fff',INK,5);salib(-140,-306,16,HIJAU);c.fillStyle='#fff';c.font='800 38px Nun';c.textAlign='left';c.textBaseline='middle';c.fillText('Apotek',-92,-306);
      const k=back(seg(p,.2,.5));grp(-170,-60,k,0,()=>{P('M14,-160 h292 q30,0 30,30 v180 q0,30 -30,30 h-276 q-30,0 -30,-30 v-224 z','#fff',INK,6);c.fillStyle=INK;c.font='800 32px Nun';c.textAlign='left';['Halo, kami sedang','mencari APJ. Bisa','interview besok?'].forEach((s,i)=>c.fillText(s,24,-92+i*50))});
      if(p>1.25){grp(170,170,back(seg(p,1.25,1.5)),0,()=>{P('M-14,-46 h-150 q-26,0 -26,26 v46 q0,26 26,26 h130 q26,0 26,-26 v-66 z','#b9e8c8',INK,6);for(let i=0;i<3;i++)O(-140+i*42,2-Math.max(0,Math.sin(p*12-i))*12,9,9,INK,null)})}
      R(-172,290,344,58,29,'#fff',INK,5)});
      /* jempol */O(890,1500,56,56,TANGAN,INK,14);L('M930,1540 L1180,1760',26);O(196,1560,56,56,TANGAN,INK,14);L('M156,1600 L-100,1820',26)})}
  else{const p=d-3.35,l=Math.abs(Math.sin(p*Math.PI*2.4)),z=1.12-.12*out(seg(p,0,.3))+.06*p/1.6;kamera(z,540,940,()=>{kamar();
      const dn=1-l;grp(540,1740,1,0,()=>{c.globalAlpha=1});
      tokoh({x:540,y:1740-l*190,s:1.28,t:d,baju:'polos',miring:Math.sin(p*7)*.05,f:{mata:'senang',mulut:'lebar',kuncir:(l-.5)*.5},t1:[-190,-680+l*40,-1],t2:[200,-680+l*40,1],palingDepan(){hp(212,-706+l*40,.17,.2,()=>{c.fillStyle='#8ccaa1';c.fillRect(-190,-370,380,740)})}});
      konfeti(p,34,540,900,50);for(let i=0;i<6;i++){const a=i/6*TAU+p;grp(540+Math.cos(a)*430,980+Math.sin(a)*430,.6+.4*Math.sin(p*9+i),a,()=>P('M0,-38 Q6,-6 38,0 Q6,6 0,38 Q-6,6 -38,0 Q-6,-6 0,-38 Z',KU,INK,6))}})}
  kilas()}

function meja(x,y,w){R(x,y,w,420,14,'#c98f58');R(x-26,y-34,w+52,58,14,'#e0a96d');R(x+50,y+80,w-100,220,12,'#b87e49',INK,7)}
function surat(d,tt){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d79d63');g.addColorStop(1,'#bd8149');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.14;for(let i=0;i<9;i++)L(`M-20,${i*240+60} Q540,${i*240+110} 1100,${i*240+40}`,7);c.restore();
  const z=tt?lerp(1.16,1.3,io(seg(d,0,1.1))):lerp(1,1.14,io(seg(d,0,2)));
  kamera(z,540,tt?1240:960,()=>grp(520,1000,1,-.025,()=>{c.save();c.globalAlpha=.2;R(-396,-560,830,1230,12,INK,null);c.restore();R(-415,-580,830,1230,12,'#fffdf6',INK,11);
    c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.font='800 66px Bal';c.fillText('SURAT KERJA SAMA',0,-480);L('M-330,-425 L330,-425',7);
    const gr=(y,w)=>L(`M-330,${y} L${-330+w},${y}`,13,'#d5d2cb');gr(-350,640);gr(-300,560);gr(-250,610);
    const m=tt?1:out(seg(d,.35,.9));c.fillStyle='#ffe26e';c.fillRect(-348,-180,700*m,176);
    c.textAlign='left';c.fillStyle=INK;c.font='800 60px Bal';c.fillText('Jam kerja:',-325,-132);c.font='900 84px Nun';c.fillText('07.00 – 17.00',-325,-52);
    gr(70,630);gr(120,580);gr(170,640);gr(220,420);
    c.fillStyle='#77746c';c.font='800 38px Nun';c.fillText('Tanda tangan,',30,320);L('M30,545 L340,545',6,'#a5a198');
    if(tt){const pj=[[50,500],[80,400],[110,510],[140,430],[160,505],[190,450],[205,500],[240,460],[260,500],[330,440]],n=seg(d,.15,.85)*(pj.length-1);c.beginPath();c.moveTo(...pj[0]);let ux=pj[0][0],uy=pj[0][1];for(let i=1;i<=Math.ceil(n);i++){const k=clamp(n-i+1);const a=pj[i-1],b=pj[i];ux=lerp(a[0],b[0],k);uy=lerp(a[1],b[1],k);c.lineTo(ux,uy)}c.strokeStyle='#2c4fa8';c.lineWidth=11;c.lineCap=c.lineJoin='round';c.stroke();
      const a=seg(d,.9,1.1)*70;grp(ux+a,uy-a,1,.6,()=>{P('M0,0 L-15,-44 L15,-44 Z','#ffe9b0',INK,7);R(-17,-250,34,208,9,'#5a8be0');});L(`M${ux+a+76},${uy-a-96} L${ux+500},${uy+190}`,24);O(ux+a+76,uy-a-96,44,44,TANGAN,INK,13)}}))}
function adegan4(d){
  if(d>=1.1&&d<3.3)surat(d-1.1,false);else if(d>=4.9&&d<6.1)surat(d-4.9,true);
  else{const f=d<1.1?0:d<4.9?1:2,p=d-[0,3.3,6.1][f],z=[lerp(1.1,1,out(seg(p,0,.5))),lerp(1.12,1.3,io(seg(p,0,1.5))),lerp(1.22,1.08,out(seg(p,0,.6)))][f],fx=[540,430,600][f];
    kamera(z,fx+nz(d,2)*6,f===1?1000:960,()=>{ruang();rak(80,440,920,3,810);jam(890,320,62,10,0);tanaman(1040,1510,1);
      const angguk=f===2?Math.abs(Math.sin(p*8))*.09:0;
      tokoh({x:770,y:1690,s:1.12,t:d+1,jenis:'owner',balik:true,kepala:.03+angguk,ky:angguk*110,f:{mata:'senang',mulut:f===2?'lebar':'senyum',putar:.4},t1:[-70,-290,1],t2:[f===0?lerp(120,210,out(seg(p,.2,.8))):130,-300,1]});
      tokoh({x:290,y:1690,s:1.12,t:d,kepala:f===1?.1+Math.sin(p*7)*.03:.03,f:f===1?{mata:'buka',lihat:[.6,.9],putar:.3,mulut:'senyum',kedip:kedip(d)}:{mata:f===2?'senang':'buka',lihat:[.8,.2],putar:.5,mulut:f===2?'lebar':'senyum'},t1:[-30,-290,1],t2:f===2?[262,-370+Math.sin(p*16)*18,1]:[120,-296,1],baju:'polos'});
      if(f===2)tokoh_tangan(d);
      meja(60,1405,940);const sx=f===0?lerp(700,480,out(seg(p,.2,.8))):f===1?430:520;P(`M${sx-90},1362 L${sx+80},1362 L${sx+110},1400 L${sx-120},1400 Z`,'#fffdf6',INK,7);L(`M${sx-60},1380 L${sx+60},1380`,5,'#aaa')})}
  overlay([[{t:'07.00 – 17.00',w:KU},{t:' ✍️',emo:1}]],290,92,seg(d,1.5,1.9)*(1-seg(d,4.75,4.9)),-.03);kilas()}
function tokoh_tangan(){}

function adegan6(d){/* cilukba */
  const buka=d<.75?0:d<1.75?1:d<2.45?0:1,kb=buka?back(seg(d,d<2?.75:2.45,d<2?.95:2.65)):0,z=1.02+.1*kb+.03*d/4;
  kamera(z,500+nz(d,2)*6,1010,()=>{ruang();rak(80,450,920,4,620);jam(930,320,62,14,0);
    tokoh({x:930,y:1640,s:.98,t:d+2,jenis:'bapak',balik:true,f:{mata:'senang',mulut:'senyum',putar:.4},t2:[150,-330,1]});
    tokoh({x:290,y:1690,s:1.26,t:d,kepala:buka?.1:Math.sin(d*10)*.03,f:{mata:'senang',mulut:'lebar',putar:.35,kuncir:kb*.2},t1:buka?[-215,-620,-1]:[-52,-560,-1],t2:buka?[225,-620,1]:[70,-560,1],
      palingDepan(){if(!buka){for(const x of[-62,58]){for(let i=0;i<4;i++)R(x-52+i*26,-672+(i%3?0:12),26,84,13,TANGAN,INK,7);R(x-52,-624,104,76,30,TANGAN,INK,8);R(x-46,-632,92,30,8,TANGAN,null)}}}});
    etalase(-60,1420,1240,640);
    dede({x:655,y:1384-kb*Math.abs(Math.sin(d*11))*34,s:1.16,balik:true,ayun:Math.sin(d*10)*(buka?1:.3),kepala:buka?Math.sin(d*12)*.1:-.05,t1:buka?[-124,-210+Math.sin(d*18)*22]:[-100,-60],t2:buka?[124,-210-Math.sin(d*18)*22]:[100,-60],f:buka?{mata:'senang',mulut:'lebar',putar:.3}:{mata:'lebar',mulut:'o',lihat:[.9,-.4],putar:.5}});
    R(770,1352,90,60,9,'#fff',INK,7);salib(815,1382,17,'#e25d52');
    if(buka){const p=d-(d<2?.75:2.45);for(let i=0;i<7;i++){const a=-Math.PI/2+(i-3)*.42,r=230+170*out(seg(p,0,.4));c.globalAlpha=1-seg(p,.4,.8);L(`M${290+Math.cos(a)*r},${990+Math.sin(a)*r} L${290+Math.cos(a)*(r+54)},${990+Math.sin(a)*(r+54)}`,13,KU);c.globalAlpha=1}}
  });vinyet(.22)}

function tasBadan(){L('M-70,-470 L112,-210',16);L('M-70,-470 L112,-210',7,'#a5673f');R(84,-250,104,92,16,'#b87442');P('M84,-236 h104 v34 q-52,30 -104,0 z','#cf8a55',INK,6)}
function adegan8(d){
  const sore={atas:'#f0c79a',bawah:'#fbe3bd'};
  if(d<0){/* baca pesan mendadak, d -2..0 */const p=d+2,kg=seg(p,.55,.75);
    kamera(1+.16*back(kg)+.03*p,540,1000+60*kg,()=>{ruang(sore);jam(540,400,96,16,58);rak(-420,560,620,4,30);rak(860,560,620,4,60);const gt=p<.5?Math.sin(p*90)*5:0;
      tokoh({x:520,y:1730,s:1.24,t:d,kepala:.07-kg*.06,f:{mata:kg>.5?'lebar':'buka',lihat:kg>.5?[.7,.5]:[.8,.7],putar:.35,mulut:kg>.5?'o':'senyum',alis:kg*.9,alisY:14,keringat:kg>.5?p*.9:null,kuncir:kg*(1-kg)*1.5},t1:[-138,-150-kg*180,kg>.5?-1:1],t2:[190+gt,-420,1],palingDepan(){hp(206+gt,-440,.19,.12,()=>{c.fillStyle='#8ccaa1';c.fillRect(-190,-370,380,740);R(-150,-120,300,170,30,'#fff',INK,10)})}});
      if(kg>.5&&p<1.5)for(let i=0;i<3;i++){const a=-Math.PI/2+(i-1)*.38;L(`M${520+Math.cos(a)*205},${958+Math.sin(a)*205} L${520+Math.cos(a)*258},${958+Math.sin(a)*258}`,13,'#e25d52')}})}
  else if(d<2.35){/* jam -> aku kaget */const z=lerp(2.5,1.06,io(seg(d,1.0,1.7))),menit=d<.55?59:0,jm=d<.55?16:17,g=d>.55&&d<1.6?Math.sin(d*70)*7*(1-seg(d,.55,1.6)):0;
    kamera(z,540,lerp(520,980,io(seg(d,1.0,1.7))),()=>{ruang(sore);rak(-420,560,620,4,30);rak(860,560,620,4,60);
      grp(540,520,1,g*.012,()=>{jam(0,0,170,jm,menit)});
      if(d>.55&&d<1.4)for(const s of[-1,1])for(let i=0;i<3;i++)L(`M${540+s*(222+i*34)},${470-i*16} q${s*26},52 0,${104+i*30}`,11,'#e25d52');
      tokoh({x:540,y:1730,s:1.2,t:d,kepala:nz(d*5)*.02,f:{mata:'lebar',lihat:[0,-1],mulut:'o',alis:.7,alisY:16,keringat:d*1.1},t1:[-150,-400,-1],t2:[170,-420,1],palingDepan(){hp(188,-440,.17,.15,()=>{c.fillStyle='#8ccaa1';c.fillRect(-190,-370,380,740)})}})})}
  else if(d<3.75){/* lepas jas, ambil tas */const p=d-2.35,l=io(seg(p,.25,.7)),tas=p>.95;
    kamera(1.12-.08*out(seg(p,0,.3))+nz(d*6,1)*.004,540+nz(d*7,3)*10,980,()=>{ruang(sore);rak(80,430,920,4,30);L('M930,1500 L930,900',18);L('M880,930 L930,900 L980,930',14);
      if(l>.02){grp(lerp(540,926,l),lerp(1100,1090,l)-Math.sin(l*Math.PI)*260,1.0,l*TAU,()=>{P('M-90,-130 L90,-130 L104,160 L-104,160 Z','#fff');L('M0,-130 L0,160',7);P('M-90,-130 L-150,60 L-112,76 Z','#fff');P('M90,-130 L150,60 L112,76 Z','#fff')})}
      if(!tas)R(120,1410,150,120,20,'#b87442');
      tokoh({x:520,y:1730,s:1.22,t:d,miring:Math.sin(p*22)*.025,baju:l>.02?'polos':undefined,f:{mata:'lebar',lihat:[l>.5?-.9:.8,.2],mulut:'ombak',alis:.8,alisY:12,keringat:d*1.6,kuncir:Math.sin(p*20)*.2},t1:tas?[-70,-380,-1]:[lerp(-60,-230,seg(p,.6,.95)),lerp(-430,-250,seg(p,.6,.95)),1],t2:l<.98?[lerp(60,240,l),lerp(-430,-520,l),1]:[150+Math.sin(p*24)*30,-330,1],diBadan(){if(tas)tasBadan()}})})}
  else{/* lari keluar melewati meja owner */const p=d-3.75,x=lerp(-120,1720,seg(p,.0,2.3)),fx=lerp(420,1060,io(seg(p,.15,1.9)));
    kamera(1.04+.1*io(seg(p,2.2,3.1)),lerp(fx,780,io(seg(p,2.15,2.9))),980,()=>{ruang(sore);rak(-300,460,600,4,30);rak(480,460,640,4,90);jam(1210,620,70,17,0);pintuKaca(1300,620,470,884);
      const lewat=seg(p,1.0,1.25);
      tokoh({x:800,y:1640,s:1.08,t:d,jenis:'owner',balik:x<800,kepala:.03,f:{mata:p>.7?'lebar':'buka',lihat:[p>.7?.9:0,p>.7?0:.8],putar:p>.7?.5:.1,mulut:p>2.3?'datar':p>.8?'o':'senyum',alis:p>2.3?-.5:0,alisY:14},t1:[-90,-290,1],t2:[100,-290,1]});
      grp(0,0,1,0,()=>{meja(560,1360,500);P('M700,1318 L840,1318 L860,1352 L676,1352 Z','#fffdf6',INK,7)});
      if(x<1640){tokoh({x,y:1760,s:1.2,t:d,jalan:p*3.1,arah:1,miring:.15,baju:'polos',f:{mata:'lebar',lihat:[.9,0],putar:.7,mulut:'ombak',alis:.8,alisY:8,keringat:p*2,kuncir:-.35+Math.sin(p*30)*.2},t1:[-150+Math.sin(p*19)*90,-330,1],t2:[150+Math.sin(p*19+3)*70,-360,1],diBadan:tasBadan});
        for(let i=0;i<3;i++)L(`M${x-190-i*20},${1040+i*170} h-${170+i*40}`,11,'#fff');}
      for(let i=0;i<6;i++){const q=p-i*.32;if(q>0&&q<.6){const ax=lerp(-120,1720,i*.32/2.3);c.globalAlpha=1-q/.6;O(ax-60,1740-q*50,24+q*60,18+q*44,'#efe6d2',INK,6);c.globalAlpha=1}}})}
  vinyet(.26,'60,24,10');
  overlay([[{t:'17.00',w:KU},{t:', pulang'}],[{t:'tepat waktu '},{t:'🏃‍♀️',emo:1,balik:1}]],300,88,seg(d,2.45,2.85)*(1-seg(d,6.0,6.15)),-.03)}

function kardus(x,y,w,h,i){R(x,y,w,h,8,['#d9a566','#cf975a','#e2b379'][i%3]);R(x+w*.42,y,w*.16,h*.36,0,'#f0d5a4',INK,6);L(`M${x+18},${y+h-30} h${w*.3}`,7,'#94673a')}
function gudang(){const g=c.createLinearGradient(0,0,0,1500);g.addColorStop(0,'#a9a7b8');g.addColorStop(1,'#cfcbd0');c.fillStyle=g;c.fillRect(-900,-600,2900,2100);c.fillStyle='#8f97a0';c.fillRect(-900,1500,2900,1300);L('M-900,1500 L2000,1500');
  c.save();c.globalAlpha=.35;P('M430,-100 L650,-100 L1060,1560 L20,1560 Z','#fff2c0',null);c.restore();L('M540,-200 L540,250',9);P('M470,300 Q480,240 540,240 Q600,240 610,300 Z','#5b6472');O(540,308,26,22,'#ffe98a',INK,6);
  R(-60,560,520,26,4,'#8d7a66');R(-60,860,520,26,4,'#8d7a66');R(-60,1160,520,26,4,'#8d7a66');[-40,430].forEach(x=>R(x,480,24,1020,4,'#8d7a66'));
  kardus(10,400,170,160,0);kardus(210,430,190,130,1);kardus(0,720,210,140,2);kardus(240,690,160,170,0);kardus(20,1000,160,160,1);kardus(210,1030,200,130,2);kardus(-20,1320,220,180,0)}
function adegan10(d){const kata=['Kemarin repot banget.','Dede nggak ada','yang jagain…'];
  if(d<3.3){const stop=seg(d,1.0,1.25),jl=io(seg(d,2.1,3.1)),z=1.02+.1*back(stop)*.6+.16*io(seg(d,2.1,3.2));
    kamera(z,lerp(540,650,jl),980,()=>{gudang();R(740,640,330,866,10,'#7a5b45');R(766,668,278,838,6,'#96745a',INK,7);P('M1030,668 L1070,640 L1070,1506 L1030,1506 Z','#ffe9b0',INK,6);O(990,1090,17,17,KU,INK,6);
      const gx=Math.sin(d*7)*40*(1-stop);
      tokoh({x:lerp(500,640,jl),y:1740,s:1.18,t:d,jalan:jl>0&&jl<1?d*1.4:null,balik:stop<.5,kepala:stop*.05,f:stop<.5?{mata:'buka',putar:.4,lihat:[.6,.3],mulut:'senyum'}:{mata:'lebar',putar:.55,lihat:[1,-.1],mulut:'o',alis:.8,alisY:14},t1:[lerp(20,-60,jl),-330+gx*.5,1],t2:[lerp(170,150,jl),lerp(-340,-300,jl)+gx*.5,1],palingDepan(){if(jl<=0)grp(96,-340+gx*.5,1,0,()=>kardus(-90,-90,180,150,1))}});
      if(jl>0)kardus(330,1560,190,160,1);
      if(stop>0&&d<2.2)for(let i=0;i<3;i++){const a=-Math.PI/2+(i-1)*.38;L(`M${505+Math.cos(a)*205},${1005+Math.sin(a)*205} L${505+Math.cos(a)*258},${1005+Math.sin(a)*258}`,13,'#e25d52')}});
    vinyet(.42);balon(150,270,790,300,[930,690],kata,seg(d,.35,.7),66)}
  else{/* mengintip dari balik pintu */const p=d-3.3,z=lerp(1,1.75,io(seg(p,1.6,2.7)))+.02*p,k=io(seg(p,1.6,2.7));
    kamera(z,lerp(540,350,k),lerp(960,1040,k),()=>{ruang();rak(620,440,560,4,150);R(-120,560,560,946,10,'#6f8f86');R(-90,592,500,914,4,'#4a4a5c',INK,7);
      c.save();c.beginPath();c.rect(-90,592,500,1200);c.clip();const mu=out(seg(p,.1,.7));
      tokoh({x:lerp(60,218,mu),y:1700,s:1.16,t:d,miring:.1,kepala:.1,f:{mata:'lebar',kedip:kedip(p+.6),putar:.3,lihat:[p>2.6?.1:.9,p>2.6?.5:0],mulut:p>2.6?'sedih':'o',alis:.9,alisY:12,keringat:p>2.4?p*.5:null},tanpa2:true});c.restore();
      /* daun pintu */P('M-120,560 L150,600 L150,1560 L-120,1506 Z','#96745a');P('M-84,620 L112,650 L112,1050 L-84,1040 Z','#7a5b45',INK,6);O(122,1120,15,15,KU,INK,6);O(156,1130,20,20,TANGAN,INK,9);O(156,1172,20,20,TANGAN,INK,9);
      tokoh({x:835,y:1730,s:1.12,t:d+2,jenis:'owner',kepala:.06+Math.sin(d*5)*.03,f:{mata:'sinis',putar:.7,lihat:[.6,.2],alis:-.8,alisY:14,mulut:Math.sin(d*13)>0?'masam':'o',pipi:.5},t1:[-150,-250+Math.sin(d*5)*40,1],t2:[142,-560,1],palingDepan(){hp(140,-590,.16,.2,null)}})});
    vinyet(.34+.12*k)}
}

/* latar buram dihitung sekali lalu dipakai ulang */
let _buram;function latarKabur(z){if(!_buram){const k=document.createElement('canvas');k.width=1300;k.height=2200;c.save();c.setTransform(1,0,0,1,0,0);const sn=document.createElement('canvas');
    /* gambar tajam dalam dua potong (atas, bawah) lalu dikaburkan */
    sn.width=1300;sn.height=2200;const s=sn.getContext('2d');const simpan=document.createElement('canvas');simpan.width=W;simpan.height=H;simpan.getContext('2d').drawImage(cv,0,0);
    for(const[ox,oy]of[[0,0],[220,0],[0,280],[220,280]]){c.setTransform(1,0,0,1,110-ox,140-oy);ruang({atas:'#a9b4c4',bawah:'#c5cddb',lantai:'#8ba39a'});rak(120,420,860,5,610);s.drawImage(cv,ox,oy)}
    const g=k.getContext('2d');g.filter='blur(9px) saturate(.45) brightness(.86)';g.drawImage(sn,0,0);c.setTransform(1,0,0,1,0,0);c.drawImage(simpan,0,0);c.restore();_buram=k}
  kamera(z,560,960,()=>c.drawImage(_buram,-110,-140))}
function latarBuram(){latarKabur(1.4);c.fillStyle='rgba(70,84,120,.28)';c.fillRect(0,0,W,H);const g=c.createRadialGradient(520,860,60,520,860,760);g.addColorStop(0,'rgba(255,246,222,.5)');g.addColorStop(1,'rgba(255,246,222,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
function adegan12(d){
  if(d<1.5){latarBuram();const m=io(seg(d,.25,.75));kamera(1.16-.06*io(seg(d,0,1.2)),540,960,()=>tokoh({x:530,y:2420,s:2.55,t:d*.5,kepala:lerp(.07,-.03,m),f:{mata:'lebar',kedip:d>.42&&d<.55?1:0,putar:lerp(-.8,.23,m),lihat:[lerp(-1,0,m),lerp(.3,0,m)],alis:lerp(.9,.7,m),alisY:-2,mulut:bicara(MULUT_N)?(Math.floor(TT*6)%2?'o':'lebar'):m>.6?'kaku':'datar',pipi:.6}}));vinyet(.6*(1-m*.4),'14,18,40')}
  if(d>1.25){const k=out(seg(d,1.25,1.6));c.save();c.translate(0,H*(1-k));c.beginPath();c.rect(0,0,W,H);c.clip();
    kamera(1.0+.05*seg(d,1.6,4.5),540,820,()=>{ruang();jam(905,120,62,7,5);rak(70,1050,940,2,720);tanaman(50,1540,1.15);tanaman(1010,1540,1.15);
      tokoh({x:488,y:1700,s:.98,t:d,kepala:Math.sin(d*2)*.05,f:{mata:'buka',kedip:kedip(d),mulut:bicara(MULUT_N)?(Math.floor(TT*6)%2?'o':'lebar'):'kaku',alis:.7,alisY:12,putar:.23},t1:[-235,-420+Math.sin(d*3)*10,1],t2:[235,-420+Math.sin(d*3)*10,-1]})});vinyet(.24);
    const b=(s,y,u,a,w)=>overlay([s],y,u,seg(d,a,a+.35),0);
    b([{t:'Pernah di'}],400,122,1.55);b([{t:'posisi ini?'}],545,122,1.65);
    b([{t:'Apa yang',w:KU}],725,112,2.3);b([{t:'kamu lakukan?',w:KU}],860,112,2.4);
    const kj=back(seg(d,2.8,3.1));if(kj>0)grp(488,1010+Math.sin(d*7)*16,kj,0,()=>{c.font='130px "Noto Color Emoji"';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#000';c.fillText('👇',0,0)});
    c.restore()}}
