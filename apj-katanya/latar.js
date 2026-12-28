/* Latar apotek, properti, teks overlay, balon dialog */
const WK=['#f07f9f','#5a9be6','#ffd54f','#7dcf98','#f59a58','#b793e6'];
function kotakObat(x,y,i){const k=hash(i+3),w=WK[Math.floor(hash(i*2.3)*6)],h=92+Math.floor(k*3)*14;
  if(k>.72){R(x+8,y-h+22,60,h-22,14,w,INK,7);R(x+18,y-h,40,24,6,'#fff',INK,7);R(x+14,y-h+48,48,24,4,'#fff',null)}
  else{R(x,y-h,76,h,9,w,INK,7);c.globalAlpha=.85;R(x+12,y-h+18,52,26,5,'#fff',null);c.globalAlpha=.4;L(`M${x+16},${y-24} L${x+58},${y-24}`,7,'#fff');c.globalAlpha=1}}
function rak(x,y,w,baris,benih=0){R(x-24,y-24,w+48,baris*190+48,22,'#6f8f86');R(x,y,w,baris*190,12,'#d8effb',INK,8);
  const n=Math.floor((w-24)/92),pad=(w-n*92+16)/2;
  for(let b=0;b<baris;b++){const by=y+(b+1)*190-22;for(let i=0;i<n;i++)if(hash(benih+b*17+i*5)>.1)kotakObat(x+pad+i*92,by,benih+b*31+i);R(x,by,w,20,0,'#b9b4cf',INK,6)}
  c.save();c.globalAlpha=.22;P(`M${x+w*.12},${y} L${x+w*.34},${y} L${x+w*.12},${y+baris*190} L${x-0},${y+baris*190} L${x},${y+baris*100} Z`,'#fff',null);c.restore()}
function jam(x,y,r,hh,mm){O(x,y,r+14,r+14,HIJAU);O(x,y,r,r,'#fffdf5',INK,7);for(let i=0;i<12;i++){const a=i/12*TAU;L(`M${x+Math.cos(a)*r*.8},${y+Math.sin(a)*r*.8} L${x+Math.cos(a)*r*.88},${y+Math.sin(a)*r*.88}`,i%3?4:8)}
  const a=((hh%12)+mm/60)/12*TAU-Math.PI/2,b=mm/60*TAU-Math.PI/2;L(`M${x},${y} L${x+Math.cos(a)*r*.48},${y+Math.sin(a)*r*.48}`,11);L(`M${x},${y} L${x+Math.cos(b)*r*.7},${y+Math.sin(b)*r*.7}`,7);O(x,y,7,7,'#e25d52',INK,4)}
function salib(x,y,s,w=HIJAU){P(`M${x-s*.33},${y-s} h${s*.66} v${s*.67} h${s*.67} v${s*.66} h${-s*.67} v${s*.67} h${-s*.66} v${-s*.67} h${-s*.67} v${-s*.66} h${s*.67} Z`,w,INK,7)}
const LANTAI=1500;
function ruang(o={}){const g=c.createLinearGradient(0,0,0,LANTAI);g.addColorStop(0,o.atas||'#efe0c4');g.addColorStop(1,o.bawah||'#fbf1dc');c.fillStyle=g;c.fillRect(-900,-600,2900,LANTAI+600);
  R(-900,LANTAI-54,2900,54,0,'#cbb894',INK,8);const f=c.createLinearGradient(0,LANTAI,0,LANTAI+700);f.addColorStop(0,o.lantai||'#93bd8b');f.addColorStop(1,'#6f9c70');c.fillStyle=f;c.fillRect(-900,LANTAI,2900,1100);L(`M-900,${LANTAI} L2000,${LANTAI}`,9);
  c.save();c.globalAlpha=.16;for(let i=-8;i<16;i++)L(`M${540+(i-3)*150},${LANTAI} L${540+(i-3)*330},${LANTAI+900}`,6);[90,220,400].forEach(d=>L(`M-900,${LANTAI+d} L2000,${LANTAI+d}`,6));c.restore()}
function etalase(x,y,w,benih=5){R(x,y,w,300,14,'#f7f3ea');R(x+24,y+62,w-48,170,10,'#cfeaf7',INK,7);const n=Math.floor((w-70)/92);for(let i=0;i<n;i++)kotakObat(x+40+i*92,y+226,benih+i);
  R(x-20,y-10,w+40,54,14,HIJAU);c.save();c.globalAlpha=.35;P(`M${x+60},${y+66} L${x+130},${y+66} L${x+80},${y+228} L${x+30},${y+228} Z`,'#fff',null);c.restore()}
function pintuKaca(x,y,w,h){R(x,y,w,h,14,'#5c7f76');R(x+26,y+26,w-52,h-26,8,'#bfe6fb',INK,7);c.save();c.beginPath();c.rect(x+30,y+30,w-60,h-34);c.clip();O(x+w*.7,y+h*.3,60,60,'#ffe28a',null);O(x+w*.3,y+h*.95,170,190,'#9ed49a',null);O(x+w*.9,y+h,150,170,'#83c284',null);c.globalAlpha=.4;P(`M${x+60},${y+20} L${x+130},${y+20} L${x+60},${y+h} L${x-10},${y+h} Z`,'#fff',null);c.restore();O(x+w-52,y+h*.55,14,14,'#ffd54f',INK,6)}
function tanaman(x,y,s=1){grp(x,y,s,0,()=>{[[-60,-190,-.5],[0,-240,0],[60,-190,.5],[-84,-120,-.9],[84,-120,.9]].forEach(([a,b,r])=>grp(a*.6,b*.75,1,r,()=>P('M0,70 Q-46,0 0,-70 Q46,0 0,70 Z','#57ab6d',INK,7)));P('M-60,-100 L60,-100 L44,0 L-44,0 Z','#e08a5a')})}

function kamera(z,fx,fy,f,r=0){c.save();c.translate(W/2,H/2);c.rotate(r);c.scale(z,z);c.translate(-fx,-fy);f();c.restore()}
function vinyet(a=.35,w='10,16,30'){const g=c.createRadialGradient(540,900,560,540,960,1240);g.addColorStop(0,`rgba(${w},0)`);g.addColorStop(1,`rgba(${w},${a})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
/* teks overlay: putih tebal bergaris gelap, muncul memantul. baris=[[{t,w}],...] */
function overlay(baris,y,ukuran,k,r=0){if(k<=0)return;c.save();c.translate(488,y);c.rotate(r);const s=back(clamp(k));c.scale(s,s);c.globalAlpha=clamp(k*3);
  c.font=`900 ${ukuran}px Nun,"Noto Color Emoji"`;c.textBaseline='middle';c.textAlign='left';c.lineJoin='round';
  baris.forEach((b,i)=>{const w=b.reduce((a,p)=>a+c.measureText(p.t).width,0);let x=-w/2;const yy=(i-(baris.length-1)/2)*ukuran*1.16;
    b.forEach(p=>{if(!p.emo){c.strokeStyle=INK;c.lineWidth=ukuran*.3;c.strokeText(p.t,x,yy+5)}x+=c.measureText(p.t).width});x=-w/2;b.forEach(p=>{c.fillStyle=p.w||'#fff';if(p.balik){const w1=c.measureText(p.t).width;c.save();c.translate(x+w1,0);c.scale(-1,1);c.fillText(p.t,0,yy);c.restore()}else c.fillText(p.t,x,yy);x+=c.measureText(p.t).width})});c.restore()}
function balon(x,y,w,h,ekor,baris,k,uk=58){if(k<=0)return;const s=back(clamp(k));grp(ekor[0],ekor[1],s,0,()=>{c.translate(-ekor[0],-ekor[1]);
  const bx=clamp(ekor[0],x+70,x+w-70);c.save();c.globalAlpha=.18;R(x+10,y+14,w,h,56,INK,null);c.restore();
  R(x,y,w,h,56,'#fff');P(`M${bx-34},${y+h-6} L${ekor[0]},${ekor[1]} L${bx+34},${y+h-6} Z`,'#fff');R(bx-38,y+h-26,76,22,0,'#fff',null);
  c.fillStyle=INK;c.font=`800 ${uk}px Nun`;c.textAlign='left';c.textBaseline='middle';let n=0;const kk=(KATA.find(v=>v.s==='o'&&v.k[0][0]===baris[0].split(' ')[0])||{k:[]}).k;baris.forEach((b,i)=>{let xx=x+w/2-c.measureText(b).width/2;const yy=y+h/2+(i-(baris.length-1)/2)*uk*1.18+4;b.split(' ').forEach(p=>{const q=kk[n],q2=kk[n+1];n++;c.fillStyle=!q||TT>=(q2?q2[1]:q[2])?INK:TT>=q[1]?'#d8344f':'#b4b4bd';c.fillText(p,xx,yy);xx+=c.measureText(p+' ').width})})})}

/* SUBTITLE berjalan: satu frasa tampil utuh, kata yang sedang diucapkan kuning dan membesar.
   PENGGAL = jumlah kata per frasa untuk tiap kalimat narator, urut */
const UK_SUB=78,PENGGAL=['3212','2','333','322','21','22','244','222','33','3223','2222','3','22','322','33','232','222','22','2221222','123','34','222'];let FRASA;
function siapkanSub(){FRASA=[];KATA.filter(v=>v.s==='n').forEach((v,n)=>{let i=0;for(const j of PENGGAL[n]){FRASA.push(v.k.slice(i,i+ +j));i+=+j}if(i!==v.k.length)throw Error('PENGGAL kalimat '+n)});
  FRASA=FRASA.map((k,i)=>({k,a:k[0][1]-.06,b:Math.min(k.at(-1)[2]+.4,FRASA[i+1]?FRASA[i+1][0][1]-.06:1e9)}))}
function subtitle(t,y){if(!FRASA)siapkanSub();const f=FRASA.find(f=>t>=f.a&&t<f.b);if(!f)return;c.save();c.font=`900 ${UK_SUB}px Nun`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  const sp=c.measureText(' ').width*1.55,w=f.k.map(k=>c.measureText(k[0]).width),tot=w.reduce((a,b)=>a+b,0)+sp*(w.length-1),pos=[];let x=-tot/2;w.forEach(l=>{pos.push(x+l/2);x+=l+sp});
  let akt=-1;f.k.forEach((k,i)=>{if(t>=k[1]-.05)akt=i});if(akt>=0&&t>f.k[akt][2]+.3)akt=-1;
  const m=seg(t,f.a,f.a+.12);grp(488,y+(1-out(m))*18,Math.min(1,840/tot)*(.85+.15*back(m)),0,()=>{c.globalAlpha=clamp(m*3);
    for(const garis of[1,0])f.k.forEach((k,i)=>{const s=i===akt?1+.1*back(seg(t,k[1]-.05,k[1]+.09)):1;grp(pos[i],0,s,0,()=>{if(garis){c.strokeStyle=INK;c.lineWidth=25;c.strokeText(k[0],0,5)}else{c.fillStyle=i===akt?'#ffd54f':'#fff';c.fillText(k[0],0,0)}})})});c.restore()}
