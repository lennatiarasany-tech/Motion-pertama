/* Tiruan persis aplikasi Digikes Supplier, ukuran 1728x1080 mengikuti screen record.
   Halaman = tangkapan asli (assets/app), pop-up digambar ulang supaya tajam saat di-zoom. Semua gerak dari t. */
const kl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),sg=(t,a,b)=>kl((t-a)/(b-a)),lp=(a,b,k)=>a+(b-a)*k,eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,eo=k=>1-Math.pow(1-k,3),bk=k=>1+2.4*Math.pow(k-1,3)+1.4*Math.pow(k-1,2);
const tx=(s,x,y,o='')=>`<div class="tx" style="left:${x}px;top:${y-10}px;${o}">${s}</div>`;
const tc=(s,x,y,o='')=>tx(s,x,y,'transform:translateX(-50%);'+o);
const cv=(x,y,r=0,c='#4A4F58',w=12)=>`<svg style="left:${x-w/2}px;top:${y-w/2}px;transform:rotate(${r}deg)" width="${w}" height="${w}" viewBox="0 0 12 12" fill="none" stroke="${c}" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"><path d="M1.500 4L6 8.500L10.500 4"/></svg>`;
const inp=(x,y,w,v='',fok=0,ph='')=>`<div class="in${fok?' fok':''}" style="left:${x}px;top:${y-18}px;width:${w}px"></div>`+tx(v+(fok?'<span style="position:static;border-left:1.300px solid #333;margin-left:1px"></span>':''),x+16,y,'color:#555A63');
const togel=(y,k)=>{const c=k>.5?'#0F64D7':'#C6CAD0';return `<div style="left:1182.500px;top:${y-10.5}px;width:33.500px;height:21px;border-radius:11px;background:${c}"></div><div style="left:${lp(1187,1198,k)}px;top:${y-6.5}px;width:13px;height:13px;border-radius:50%;background:#fff"></div>`};
const bar_=(y,jenis,n,k)=>{const h=jenis=='Halaman',w=h?70:46,c=h?'#0F64D7':'#08A397';return `<div style="left:580px;top:${y-13.5}px;width:${w}px;height:27px;border:1.200px solid ${c};border-radius:14px;color:${c};font-size:13px;line-height:24px;text-align:center;letter-spacing:.3px">${jenis}</div>`+tx(n,h?660.5:636.5,y,'font-weight:500;color:#1F232B')+togel(y,k)};
const kepala=(y,n,x,semua)=>cv(x-19,y)+tx(n,x,y,'font-weight:700;color:#1F232B')+`<div class="tx" style="right:${1728-1209}px;top:${y-10}px;font-weight:700;font-size:14.500px;letter-spacing:0;color:${semua?'#F4512C':'#0F64D7'}">${semua?'Nonaktifkan Semua':'Aktifkan Semua'}</div>`;
const bingkai=(x,w,judul,isi,batal)=>`<div style="left:${x}px;top:168px;width:${w}px;height:870px;border-radius:20px;background:#fff;box-shadow:0 10px 40px #0004;overflow:hidden"><div style="left:0;top:0;width:${w}px;height:73px;background:#0F64D7"></div></div>
 ${tx(judul,x+32,204,'font-weight:700;font-size:20.500px;letter-spacing:.9px;color:#fff')}<svg style="left:${x+w-49}px;top:199px" width="16" height="16" viewBox="0 0 16 16" stroke="#B9D2F7" stroke-width="5"><path d="M2 2L14 14M14 2L2 14"/></svg>
 ${isi}<div style="left:${x}px;top:940px;width:${w}px;height:98px;background:#fff;border-top:1.500px solid #E1E3E6;border-radius:0 0 20px 20px"></div>${tc(batal,x+w-197-(batal=='Kembali'?13:0),990,'font-weight:700;font-size:17.500px;color:#8D9197')}<div style="left:${x+w-138}px;top:963px;width:117px;height:54px;border-radius:7px;background:#08A397"></div>${tc('Simpan',x+w-79.5,990,'font-weight:700;font-size:17.500px;color:#fff')}`;
const HAK=[['Umum',0],['Penjualan',0],['Pembelian',0],['Persediaan',1],['Keuangan',0]];
const mRole=s=>bingkai(470,788,'Tambah Role',
 tx('Nama Role*',502,272)+inp(502,302.5,724,s.nama,s.fokus=='nama')+`<div style="left:502px;top:342px;width:724px;height:1px;background:#E4E6EA"></div>`+tx('Cari nama hak akses*',502,371)+inp(502,402.5,724)
 +`<div style="left:519px;top:508px;width:1.500px;height:432px;background:#DCDFE3"></div><div style="left:540px;top:555px;width:1.500px;height:236px;background:#DCDFE3"></div><div style="left:540px;top:838px;width:1.500px;height:102px;background:#DCDFE3"></div>`
 +kepala(484,'LAPORAN & ANALISIS',539)+kepala(531.5,'Dashboard',560)+HAK.map(([n,p],i)=>bar_(578.7+47.3*i,'Halaman','Dashboard '+n,p?s.tg:0)).join('')
 +kepala(815,'Laporan',560)+bar_(862,'Halaman','Laporan Penjualan',0)+bar_(909.3,'Data','Export Laporan Penjualan',0)+`<div style="left:1252px;top:242px;width:5px;height:27px;background:#B9BCC1"></div>`,'Batal');
const ROLE=['admin','Apoteker','Keuangan','Pengirim','Petugas Gudang','Sales'];
const mUser=s=>{const L=[['Nama Lengkap *',391.5,s.nl,'nl'],['Username',471,s.un,'un'],['Jabatan',551,'',''],['No.SIP',631,'',''],['No. HP',710.5,'',''],['Password *',790,s.pw,'pw'],['Ulangi Password Baru*',870,s.pw2,'pw2']];
 return bingkai(573,583,'Tambah Data User',tx('Peran *',604,272)+`<div class="in" style="left:604px;top:285px;width:520px;${s.dd?'border-color:#444':''}"></div>`+tx(s.peran+(s.dd&&!s.peran?'|':''),612,303.5)+`<div style="left:1090px;top:${s.dd?300:301}px;border:6.500px solid #0000;${s.dd?'border-bottom-color:#667080;border-top:0':'border-top-color:#667080;border-bottom:0'}"></div>`+tx('Lihat Hak Akses',1017,342,'font-weight:700;font-size:13px;letter-spacing:0;color:#0F64D7')
 +L.map(([n,y,v,k])=>tx(n,604,y)+inp(604,y+31,520,v,k&&s.fokus==k)).join('')+`<div style="left:1150px;top:242px;width:5px;height:616px;background:#C2C4C8"></div>`
 +(s.dd?`<div style="left:605px;top:325px;width:519px;height:${ROLE.length*46.4+18}px;background:#fff;border-radius:0 0 10px 10px;box-shadow:0 12px 34px #0003"></div>`+ROLE.map((r,i)=>(s.pilih==i?`<div style="left:615px;top:${331+46.4*i}px;width:499px;height:39px;border-radius:9px;background:#EDEEF0"></div>`:'')+tx(r,636,350.5+46.4*i,'font-size:14.500px')).join(''):''),'Kembali')};
const mOk=k=>`<div style="left:528px;top:390px;width:672px;height:426px;border-radius:20px;background:#fff"></div><svg style="left:804px;top:440px" width="120" height="120" viewBox="0 0 120 120" fill="none"><circle cx="60" cy="60" r="55.500" stroke="#E3F3D9" stroke-width="5"/><path d="M31 63L51 81L92 40" stroke="#A5DC86" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${1-sg(k,.4,1)}"/></svg>${tc('Yeay, Berhasil!',864,622,'font-weight:700;font-size:38px;color:#545454;letter-spacing:.8px;line-height:20px')}${tc('Role berhasil dibuat',864,678,'font-size:23px;color:#545454')}<div style="left:826px;top:732px;width:76px;height:51px;border-radius:9px;background:#7066E0"></div>${tc('OK',864,757,'font-weight:500;font-size:20px;color:#fff')}`;
const USER=[['apt. Sari, S.Farm','apt.sari','Apoteker'],['Budi','budi.gudang','Petugas Gudang'],['Fajar','fajar.sales','Sales'],['Owner','owner','admin'],['Rina','rina.keu','Keuangan']];
function App(el){el.innerHTML=`<div class="dunia"><img src="assets/app/peran.png" width="1728" height="1080" style="left:0;top:0"><img src="assets/app/pengguna.png" width="1728" height="1080" style="left:0;top:0"><div class="pt"></div><div class="dm" style="left:0;top:127px;width:1728px;height:953px"></div><div class="mo" style="left:0;top:0;width:1728px;height:1080px;transform-origin:864px 500px"></div><div class="at"></div></div>`;
 const q=c=>el.querySelector(c),[im1,im2]=el.querySelectorAll('img');
 const umum=tx('Digikes | sehatfarma',63,26,'font-size:18.500px;letter-spacing:0;color:#3b3036')+tx('PBF Sehat Farma',139,160,'color:#fff;font-weight:700;font-size:16.500px')+tx('id sehatfarma',139,185,'color:#fff;font-size:18px')+tx('Kode Sesi',391,151,'color:#fff;font-size:12.500px')+tx('B261229-1',391,169,'color:#fff;font-weight:700')+tx('Pengguna',501,151,'color:#fff;font-size:12.500px')+tx('Owner',501,169,'color:#fff;font-weight:700')+'<svg style="left:1549px;top:73px" width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="16.500" fill="#0F64D7"/><circle cx="17" cy="13" r="6" fill="#fff"/><path d="M6 28c2-10 20-10 22 0" fill="#fff"/></svg>';
 const pr=ada=>{const r=['admin','Apoteker','Keuangan','Pengirim',...(ada?['Petugas Gudang']:[]),'Sales'];return r.map((r,i)=>tx(r,386.5,491.5+65.6*i)).join('')+`<div style="left:324px;top:${ada?853:787.5}px;width:1382px;height:140px;background:#fff"></div>`};
 let lama='';
 return s=>{const u=s.hal=='pengguna';im1.style.visibility=u?'hidden':'';im2.style.visibility=u?'':'hidden';
  const p=umum+(u?tx('Pengguna yang sudah terdaftar dapat langsung login melalui halaman <b style="position:static;color:#0F64D7">sehatfarma.apotekdigital.id/login</b>',380,298,'font-size:14.500px;letter-spacing:.1px;color:#1d3b5c')
   +USER.filter((r,i)=>i!=1||s.baru).map((r,i)=>{const y=470.5+65.6*i;return tx(r[0],386.5,y)+tc(r[1],769,y)+tc(r[2],1031,y)}).join('')+(s.baru?'':'<div style="left:324px;top:700px;width:1382px;height:66px;background:#fff"></div>'):pr(s.role));
  if(p!==lama){q('.pt').innerHTML=p;lama=p}
  q('.dm').style.background=s.modal=='ok'?`rgba(0,0,0,${.4*s.mk})`:`rgba(24,38,52,${.78*s.mk})`;
  const m=q('.mo');m.innerHTML=s.mk>0?(s.modal=='role'?mRole(s):s.modal=='user'?mUser(s):s.modal=='ok'?mOk(s.mk):''):'';m.style.opacity=kl(s.mk*1.6);m.style.transform=`scale(${.92+.08*bk(s.mk)})`;
  q('.at').innerHTML=(s.sorot?`<div style="left:${s.sorot[0]}px;top:${s.sorot[1]}px;width:${s.sorot[2]}px;height:${s.sorot[3]}px;border:3px solid #F08A5D;border-radius:10px;background:#F08A5D14;box-shadow:0 0 0 2px #fff9;opacity:${s.sk??1}"></div>`:'')
   +(s.kur?`<svg style="left:${s.kur[0]}px;top:${s.kur[1]}px;overflow:visible;transform-origin:0 0;transform:scale(${1.05/s.lihat[2]*(1-.14*s.klik)})" width="1" height="1"><circle r="${30+55*s.cin}" fill="none" stroke="#F08A5D" stroke-width="5" opacity="${s.cin>0?1-s.cin:0}"/><path d="M0 0V74L17 58L30 86L45 79L32 52L56 51Z" fill="#fff" stroke="#152B3C" stroke-width="6" stroke-linejoin="round" style="position:static;filter:drop-shadow(0 6px 6px #0005)"/></svg>`:'');
  let [x,y,z]=s.lihat;const hx=540/z,hy=358/z;x=kl(x,hx,1728-hx);y=kl(y,hy,1080-hy);q('.dunia').style.transform=`scale(${z}) translate(${hx-x}px,${hy-y}px)`;}}
/* ---- urutan aksi (detik) ---- */
const ketik=(s,t,a,b)=>s.slice(0,Math.round(s.length*sg(t,a,b)));
const KAM=[[0,864,540,.664],[.35,864,540,.664],[1,1300,330,1.15],[1.25,1300,330,1.15],[1.75,864,320,1.32],[2.7,864,330,1.36],[3.2,905,640,1.6],[3.9,905,645,1.62],[4.3,930,880,1.5],[4.65,930,880,1.5],[5.05,864,603,1.3],[5.9,864,603,1.36],
 [6,864,540,.664],[6.15,864,540,.664],[6.7,1300,330,1.15],[6.95,1300,330,1.15],[7.4,864,430,1.62],[8.5,864,430,1.66],[8.9,864,470,1.7],[9.8,864,470,1.7],[10.15,864,850,1.6],[10.8,864,850,1.6],[11.15,850,540,.95],[12.4,850,545,1.02],
 [12.45,905,640,1.3],[13.3,898,690,1.55],[15.2,898,692,1.58]];
const KUR=[[0,1250,760],[.3,1250,760],[.95,1633,239],[1.25,1633,239],[1.75,760,303],[2.7,800,330],[3.35,1199,721],[3.7,1199,721],[4.3,1178,990],[4.7,1178,990],[5.25,1010,860],[5.6,868,760],[6,1250,700],[6.1,1250,700],[6.65,1616,239],[6.95,1616,239],[7.4,1050,304],[7.65,1050,304],[8.15,790,537],[8.4,790,537],[8.7,760,423],[9.1,930,440],[9.35,930,502],[9.7,960,520],[10,900,821],[10.5,1076,990],[10.85,1076,990],[11.3,1300,640],[12.4,1240,560],[12.45,1250,900],[13.3,960,772],[15.2,975,776]];
const KLIK=[1.15,1.85,3.5,4.55,5.7,6.85,7.55,8.3,8.75,9.4,10.05,10.72];
const alur=(D,t)=>{let i=0;while(i<D.length-2&&t>=D[i+1][0])i++;const a=D[i],b=D[i+1],k=eio(sg(t,a[0],b[0]));return a.slice(1).map((v,j)=>lp(v,b[j+1],k))};
function keadaan(t){const s={lihat:alur(KAM,t),kur:alur(KUR,t),hal:t<5.95||t>=12.42?'peran':'pengguna',modal:'',mk:0,nama:'',tg:0,peran:'',dd:0,pilih:-1,nl:'',un:'',pw:'',pw2:'',fokus:'',baru:t>10.9,role:t>4.7};
 const c=KLIK.filter(k=>k<=t).pop()??-9;s.klik=t-c<.18?Math.sin(Math.PI*(t-c)/.18):0;s.cin=t-c<.45?(t-c)/.45:0;if(s.cin===0&&t-c<.45)s.cin=.01;
 if(t<4.7){s.modal='role';s.mk=sg(t,1.2,1.42);if(t>4.62)s.mk=1-sg(t,4.62,4.7)}else if(t<5.95){s.modal='ok';s.mk=eo(sg(t,4.72,5.1))}
 s.nama=ketik('Petugas Gudang',t,1.95,2.65);s.fokus=t>1.85&&t<2.8?'nama':'';s.tg=eo(sg(t,3.5,3.65));
 if(t>3.1&&t<4.2){s.sorot=[571,698,655,46];s.sk=sg(t,3.1,3.3)*(1-sg(t,4,4.2))}
 if(t>=5.95&&t<12.42){s.modal='user';s.mk=sg(t,6.9,7.12);if(t>10.8)s.mk=1-sg(t,10.8,10.9);s.dd=t>7.55&&t<8.3;s.pilih=t>8?4:-1;s.peran=t>=8.3?'Petugas Gudang':'';
  s.nl=ketik('Budi',t,8.85,9.15);s.un=ketik('budi.gudang',t,9.45,9.85);s.pw=ketik('••••••••',t,10.1,10.3);s.pw2=ketik('••••••••',t,10.25,10.45);s.fokus=t>8.75&&t<9.4?'nl':t>=9.4&&t<10.05?'un':t>=10.05&&t<10.5?'pw':'';
  if(t>11.2){s.sorot=[326,504,1378,64];s.sk=sg(t,11.2,11.4)}}
 if(t>=12.42){s.modal='role';s.mk=1;s.nama='Petugas Gudang';s.tg=1;s.fokus='';if(t>13){s.sorot=[571,745,655,46];s.sk=sg(t,13.1,13.35)}}
 return s}
/* potret diam untuk storyboard */
const T5=3.56,T6=8.24,T8=14.2;
/* teks di luar layar */
const J5=step(1,'Cukup buat','<span>Role <span class="b">akses peran</span></span>'),J6=step(2,'Lalu buatkan','<span>Akun <span class="b">tiap petugas</span></span>');
const J8=`<div class="jd ct" style="font-size:78px"><small class="b">Data di luar tugasnya</small>Nggak <span class="b">sembarang diakses</span></div>`;
const C5='<div class="cek"><span>Buat <span class="b">role</span>, pilih hak aksesnya</span></div>',C6='<div class="cek"><span>Akun Budi → <span class="b">Petugas Gudang</span></span></div>',C8='<div class="cek"><span>Keuangan <span class="b">nonaktif</span> untuk Gudang</span></div>';
const S8='<div class="stk" style="right:40px;top:560px;transform:rotate(-7deg)">Data aman! 🔒</div>';
