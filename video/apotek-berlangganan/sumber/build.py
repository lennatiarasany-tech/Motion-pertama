import sys
S=sys.argv[1]; peta=open(S+'/peta.txt').read()
def lx(a):return (a-94)*20
def ly(b):return (7-b)*20
kal=[(109.4,2.2),(109.65,1.9),(110.5,.9),(111.8,1.0),(112.5,1.5),(113.9,1.3),(114.6,1.5),(114.8,2.2),(115.1,2.7),(115.6,3.2),(115.6,4),(116,4.35),(117.2,4.3),(118,4.15),(119.6,4.3),(119.6,7.5),(109.4,7.5)]
poly=' '.join(f'{lx(a):.0f},{ly(b):.0f}' for a,b in kal)
pins=[(95.6,5.2),(98.7,3.4),(101.4,.4),(104.7,-3),(106.8,-6.3),(110.4,-7.1),(112.8,-7.5),(115.2,-8.5),(109.4,-.1),(114.6,-3.3),(116.9,-.6),(119.6,-5),(124.7,1.3),(121,-1.2),(123.6,-10.1),(128.2,-3.3),(131.4,-1),(140.4,-2.8),(137.8,-4.6)]
pin=lambda a,b,s=1:f'<g transform="translate({lx(a):.0f} {ly(b):.0f}) scale({s})"><ellipse rx="9" ry="3.5" fill="#1c2b39" opacity=".25"/><path d="M0 0C-5-9-14-15-14-26a14 14 0 1 1 28 0C14-15 5-9 0 0Z" fill="#2b62d9" stroke="#fff" stroke-width="2"/><path d="M-2.4-34h4.8v5.6h5.6v4.8h-5.6v5.6h-4.8v-5.6h-5.6v-4.8h5.6z" fill="#fff"/></g>'
pinsvg=''.join(pin(a,b,1.35) for a,b in sorted(pins,key=lambda p:-p[1]))
coin=lambda x,y,r,rot=0:f'<g transform="translate({x} {y}) rotate({rot})"><circle r="{r}" fill="#e79a17"/><circle r="{r}" cy="-5" fill="#ffc53d"/><circle r="{r*.76:.0f}" cy="-5" fill="none" stroke="#e79a17" stroke-width="4"/><text y="{r*.26-5:.0f}" text-anchor="middle" font-size="{r*.75:.0f}" font-weight="800" fill="#b36f05">Rp</text></g>'
bill=lambda x,y,rot,s=1,o=1:f'<g transform="translate({x} {y}) rotate({rot}) scale({s})" opacity="{o}"><rect x="-90" y="-45" width="180" height="90" rx="12" fill="#ff8d7e" stroke="#e25f4e" stroke-width="4"/><rect x="-76" y="-31" width="152" height="62" rx="8" fill="none" stroke="#ffd2cb" stroke-width="3"/><circle r="22" fill="#ffd2cb"/><text y="9" text-anchor="middle" font-size="24" font-weight="800" fill="#e25f4e">Rp</text></g>'
cek='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.6 4.6L19 7.6" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
hand=lambda x,y,s=210,r=-8:f'<div class="hand" style="left:{x}px;top:{y}px;font-size:{s}px;transform:rotate({r}deg)">👆🏾</div>'
def kepala(a,b,top=205,fs=98):return f'<h1 style="top:{top}px;font-size:{fs}px">{a}<br><mark>{b}</mark></h1>'
F=[]
F.append(('Pembuka: pertanyaan','''<div class="pill" style="top:232px">Pertanyaan calon mitra</div>
<div class="bubble"><div style="font-size:92px">Kenapa harus<br><mark>berlangganan?</mark></div></div>
<div class="ava"><span>🤷‍♀️</span></div><div class="nama"><b>Owner apotek</b>yang mau pakai aplikasi</div>
<div class="fl" style="left:850px;top:1120px;font-size:170px;transform:rotate(14deg)">?</div><div class="fl" style="left:740px;top:1230px;font-size:110px;transform:rotate(-12deg);opacity:.5">?</div>'''))
F.append(('Ga perlu bayar mahal di awal',kepala('Ga perlu bayar','mahal di awal!')+'''
<svg class="full" viewBox="0 0 1080 1920"><defs><filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="22" stdDeviation="22" flood-color="#1c3a66" flood-opacity=".22"/></filter></defs>
<path d="M540 640L300 850M540 640L780 850" stroke="#1c2b39" stroke-width="9"/><circle cx="540" cy="640" r="19" fill="#1c2b39"/>
<g transform="rotate(-3 540 1010)" filter="url(#sh)"><rect x="180" y="840" width="720" height="360" rx="44" fill="#fb7868"/>
<text x="540" y="935" text-anchor="middle" font-size="46" font-weight="700" fill="#ffe3de">Bayar di awal</text>
<text x="540" y="1095" text-anchor="middle" font-size="150" font-weight="800" fill="#fff" letter-spacing="-6">Rp jutaan</text></g>
<path d="M150 830L930 1215M930 830L150 1215" stroke="#1c2b39" stroke-width="24" stroke-linecap="round"/></svg>'''))
F.append(('Ga takut rugi jutaan rupiah',kepala('Ga takut rugi','jutaan rupiah')+f'''
<svg class="full" viewBox="0 0 1080 1920">{coin(190,770,52,-14)}{coin(905,720,62,12)}{coin(560,655,46,6)}{coin(930,1240,44,20)}{coin(130,1230,56,-10)}
<g filter="url(#sh2)"><defs><filter id="sh2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="26" stdDeviation="24" flood-color="#1c3a66" flood-opacity=".25"/></filter></defs>
<g>{bill(420,850,-14,1.35)}{bill(600,825,8,1.35)}</g>
<path d="M230 900q0-54 54-54h512q54 0 54 54v330q0 60-60 60H290q-60 0-60-60z" fill="#1f4bb0"/><path d="M230 935q0-40 40-40h540q40 0 40 40v295q0 60-60 60H290q-60 0-60-60z" fill="#2b62d9"/>
<path d="M254 950q0-30 30-30h512q30 0 30 30v275q0 40-40 40H294q-40 0-40-40z" fill="none" stroke="#7fa5f2" stroke-width="5" stroke-dasharray="18 14"/>
<path d="M850 1015H740a72 72 0 0 0 0 144h110z" fill="#1f4bb0"/><circle cx="748" cy="1087" r="26" fill="#ffc53d"/></g>
<g transform="translate(430 1090)"><path d="M0-165C50-125 100-112 145-110C150 30 95 120 0 165C-95 120-150 30-145-110C-100-112-50-125 0-165Z" fill="#28a45f" stroke="#fff" stroke-width="14"/><path d="M-62 4l44 46 84-92" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/></g></svg>'''))
def paket(x,h,nm,hot=False):
 return f'''<div class="pk {'hot' if hot else ''}" style="left:{x}px;height:{h}px;top:{1330-h}px"><small>Paket</small><b>{nm}</b>{'<u>Paling murah</u>' if hot else ''}<p></p><p></p>{'<p></p>' if h>520 else ''}{'<p></p>' if h>620 else ''}<em>{'Coba dulu' if hot else 'Pilih'}</em></div>'''
F.append(('Mulai dari paket paling murah','<h1 style="top:205px;font-size:92px">Coba dulu dari<br><mark>paket termurah</mark></h1>'+paket(72,500,'1',True)+paket(400,580,'2')+paket(728,680,'3')+hand(230,1262,210)+'<div class="cap" style="top:1400px;left:470px">Mulai dari yang<br><span>paling murah dulu</span></div>'))
F.append(('Cocok lanjut, tidak cocok berhenti',f'''<h1 style="top:205px;font-size:92px">Kamu yang<br><mark>tentukan</mark></h1>
<div class="card" style="top:520px"><i class="big" style="background:#28a45f">{cek}</i><div class="ct"><b>Cocok?</b>Lanjut <span>langganan</span></div><div class="cal">{''.join(f'<q>{cek}</q>' for _ in range(8))}<q class="n">+</q></div></div>
<div class="dash" style="top:905px"></div>
<div class="card" style="top:965px"><i class="big" style="background:#fb7868"><svg viewBox="0 0 24 24"><rect x="6.5" y="5.5" width="3.8" height="13" rx="1.4" fill="#fff"/><rect x="13.7" y="5.5" width="3.8" height="13" rx="1.4" fill="#fff"/></svg></i><div class="ct"><b>Ga cocok?</b>Bisa <span>berhenti</span></div><div class="tog"><s></s><small>Langganan<br>nonaktif</small></div></div>
<div class="stamp" style="left:245px;top:1385px">Tanpa merasa rugi!</div>'''))
F.append(('Kunci pelayanan terbaik','<h1 style="top:205px;font-size:86px">Langganan = kunci<br><mark>layanan terbaik</mark></h1>'+'''
<div class="scene"><div class="rak">'''+''.join(f'<div>{"".join(f"<i style=background:{c};height:{h}px></i>" for c,h in r)}</div>' for r in [[('#f5a524',66),('#fb7868',84),('#fb7868',70)],[('#6bd89a',74),('#7fb2ff',90),('#fb7868',62)],[('#fb7868',86),('#f5a524',60),('#6bd89a',80)]])+'''</div><div class="jendela"></div>
<div class="mon"><img src="../assets/gambar/layar-kasir.png"></div><div class="leher"></div><div class="kaki"></div><div class="meja"></div>
<svg class="kunci" viewBox="0 0 620 260"><g filter="url(#k)"><defs><filter id="k" x="-20%" y="-20%" width="140%" height="170%"><feDropShadow dx="0" dy="16" stdDeviation="12" flood-color="#1c3a66" flood-opacity=".35"/></filter></defs><path fill-rule="evenodd" d="M120 20a105 105 0 1 0 98 142h210v52h50v-52h30v72h52v-72h40v-68H218A105 105 0 0 0 120 20Zm0 62a43 43 0 1 1 0 86 43 43 0 0 1 0-86Z" fill="#e79a17"/><path fill-rule="evenodd" d="M120 10a105 105 0 1 0 98 142h210v52h50v-52h30v72h52v-72h40v-68H218A105 105 0 0 0 120 10Zm0 62a43 43 0 1 1 0 86 43 43 0 0 1 0-86Z" fill="#ffc53d"/></g><text x="395" y="133" text-anchor="middle" font-size="40" font-weight="800" fill="#8a5400">LANGGANAN</text></svg></div>
<div class="cap" style="top:1310px;left:108px">Manfaat &amp; kemudahannya<br><span>selalu kamu rasakan</span></div>'''))
def row(y,n,t,vis):return f'<div class="row" style="top:{y}px"><div class="vis">{vis}</div><div class="no">{n}</div><div class="rt">{t}</div></div>'
F.append(('Semua tanpa biaya tambahan','<h1 style="top:205px;font-size:86px">Langganan sudah<br><mark>dapat semua ini</mark></h1>'
+row(480,1,'<span>Fitur</span> semakin<br>lengkap','<div class="grid4"><i>🧾</i><i>📦</i><i>📊</i><i class="new">✨</i></div>')
+row(790,2,'Layanan<br><span>migrasi data</span>','<div class="mig"><i>📁</i><svg viewBox="0 0 80 40"><path d="M4 20h62M50 5l17 15-17 15" fill="none" stroke="#2b62d9" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg><i><img src="../assets/gambar/ikon-apotek-digital.png"></i></div>')
+row(1100,3,'Layanan<br><span>tim support</span>','<div class="sup"><img src="../assets/gambar/tim-support.png"><div>Siap bantu, kak! 😊</div></div>')
+'<div class="stamp" style="left:150px;top:1420px">Tanpa biaya tambahan!</div>'))
F.append(('2000+ apotek bertumbuh bersama',f'''<h1 style="top:205px;font-size:210px;letter-spacing:-12px;line-height:1"><mark style="padding:0 34px 10px 22px">2000+</mark></h1>
<h1 style="top:455px;font-size:78px">apotek di seluruh Indonesia<br>sudah berlangganan</h1>
<svg style="position:absolute;left:50px;top:690px;width:980px;overflow:visible" viewBox="0 0 942 380"><defs><mask id="m"><rect width="941" height="380" fill="#fff"/><polygon points="{poly}" fill="#000"/><rect x="{lx(115.5)}" y="-20" width="260" height="{ly(5.4)+20}" fill="#000"/><rect x="{lx(125)}" y="{ly(-8.3)}" width="50" height="40" fill="#000"/></mask></defs>
<g mask="url(#m)"><path d="{peta}" fill="#8fb1ee" transform="translate(0 7)"/><path d="{peta}" fill="#cfe0fd" stroke="#7fa5f2" stroke-width="1.5"/></g>{pinsvg}</svg>
<svg class="full" viewBox="0 0 1080 1920"><g fill="#2b62d9">{''.join(f'<rect x="{150+i*135}" y="{1475-h}" width="96" height="{h}" rx="18" opacity="{.25+.15*i}"/>' for i,h in enumerate([70,105,150,200,255,0]) if h)}</g><path d="M160 1375C420 1355 640 1300 880 1165" fill="none" stroke="#28a45f" stroke-width="16" stroke-linecap="round"/><path d="M822 1157l66 4-26 60" fill="none" stroke="#28a45f" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></svg>
<div class="cap" style="top:1510px;left:72px;">dan <span>bertumbuh bersama</span></div>'''))
F.append(('Ajakan: FREE TRIAL','''<img src="../assets/gambar/logo-apotek-digital.png" style="position:absolute;left:66px;top:232px"><img src="../assets/gambar/logo-digikes.png" style="position:absolute;left:426px;top:237px">
<h1 style="top:450px;font-size:88px">Berlangganan<br>Apotek Digital,<br><mark>ga takut rugi!</mark></h1>
<div class="sub" style="top:820px">Coba dulu sekarang:</div><div class="stamp" style="left:72px;top:925px;font-size:92px;background:#28a45f;transform:rotate(-3deg);box-shadow:0 18px 40px #28a45f55">FREE TRIAL</div>
<div class="sub" style="top:1130px">Kunjungi :</div><div class="btn" style="top:1200px">apotekdigital.com</div>'''+hand(745,1290,230)))
css='''@font-face{font-family:J;src:url(../assets/font/plus-jakarta-sans-latin-wght-normal.woff2);font-weight:200 800}
*{box-sizing:border-box;margin:0}body{font-family:J,"Noto Color Emoji";color:#1c2b39;width:1080px}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;background:#fdfeff linear-gradient(#e9f0f8 3px,transparent 3px) 0 70px/92px 92px;}
.f:before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#e9f0f8 3px,transparent 3px) 74px 0/92px 92px}.f>*{position:absolute}
.full{left:0;top:0;width:1080px;height:1920px}svg text{font-family:J}
h1,.bubble{font-weight:700;letter-spacing:-.04em;word-spacing:.06em;line-height:1.14}h1{left:72px;white-space:nowrap}
mark{background:#2b62d9;color:#fff;border-radius:14px;padding:0 .14em .05em .1em;display:inline-block;line-height:1.08;margin-top:.05em;margin-left:-.06em}
span{color:#2b62d9}.pill{left:50%;transform:translateX(-50%);background:#1c2b39;color:#fff;border-radius:60px;padding:16px 34px;font-size:42px;font-weight:700;white-space:nowrap}
.bubble{left:92px;top:395px;width:896px;height:400px;background:#fff;border-radius:64px;box-shadow:0 26px 60px #1c3a6630;padding:88px 66px}
.bubble:after{content:"";position:absolute;left:170px;bottom:-62px;border:solid transparent;border-width:64px 86px 0 18px;border-top-color:#fff}
.ava{left:152px;top:900px;width:260px;height:260px;border-radius:50%;background:#dbe9ff;box-shadow:0 20px 40px #1c3a6633;display:grid;place-items:center;font-size:170px}
.nama{left:446px;top:975px;font-size:38px;color:#4a6d7c;font-weight:500}.nama b{display:block;font-size:50px;color:#1c2b39}
.fl{color:#2b62d9;font-weight:800;opacity:.85}.hand{position:absolute;z-index:5;line-height:1;filter:drop-shadow(0 14px 14px #1c3a6640)}
.chip{background:#fff;border-radius:60px;box-shadow:0 14px 40px #1c3a6628;padding:20px 40px 20px 22px;font-size:42px;font-weight:700;display:flex;gap:20px;align-items:center;white-space:nowrap}.chip i{width:60px;height:60px;border-radius:50%;background:#28a45f;color:#fff;padding:8px}
.pk{width:290px;background:#fff;border-radius:40px;box-shadow:0 20px 50px #1c3a6626;padding:34px 28px;opacity:.62}.pk small{font-size:36px;font-weight:600;color:#4a6d7c;display:block}.pk b{font-size:104px;line-height:1.05;display:block}
.pk p{height:22px;border-radius:12px;background:#dfe7f2;margin-top:24px}.pk p:nth-of-type(2n){width:70%}.pk em{position:absolute;left:28px;right:28px;bottom:30px;height:84px;border-radius:44px;background:#dfe7f2;color:#6d8194;font:700 34px/84px J;text-align:center}
.pk.hot{opacity:1;border:8px solid #2b62d9;box-shadow:0 24px 60px #2b62d955;z-index:2;padding:26px 20px}.pk.hot em{background:#2b62d9;color:#fff;left:20px;right:20px}.pk.hot p{background:#cfe0fd}.pk u{position:absolute;top:-52px;left:10px;right:10px;text-align:center;background:#28a45f;color:#fff;border-radius:40px;font-size:33px;font-weight:700;text-decoration:none;padding:10px 0}
.cap{font-size:58px;font-weight:700;letter-spacing:-.035em;line-height:1.2;white-space:nowrap}
.card{left:72px;width:936px;height:320px;background:#fff;border-radius:48px;box-shadow:0 22px 56px #1c3a6628;display:flex;align-items:center;gap:34px;padding:0 44px}.big{width:120px;height:120px;border-radius:36px;color:#fff;padding:20px;flex:none}.ct{font-size:50px;font-weight:700;letter-spacing:-.035em;white-space:nowrap;flex:1}.ct b{display:block;font-size:68px;font-weight:800}
.cal{display:grid;grid-template-columns:repeat(3,72px);gap:12px}.cal q{quotes:none;width:72px;height:72px;border-radius:18px;background:#d8f3e3;color:#28a45f;padding:12px}.cal .n{background:#2b62d9;color:#fff;font:800 48px/46px J;text-align:center}
.dash{left:72px;width:936px;border-top:4px dashed #cbd9ea}.tog{text-align:center}.tog small{font-size:34px;font-weight:600;color:#4a6d7c;display:block;margin-top:16px;line-height:1.2}.tog s{display:block;width:190px;height:100px;border-radius:60px;background:#cfd8e3;position:relative}.tog s:after{content:"";position:absolute;left:10px;top:10px;width:80px;height:80px;border-radius:50%;background:#fff;box-shadow:0 6px 14px #0003}
.stamp{background:#2b62d9;color:#fff;font-weight:800;font-size:68px;letter-spacing:-.035em;word-spacing:.08em;padding:12px 32px 18px;border-radius:18px;transform:rotate(-4deg);box-shadow:0 18px 40px #2b62d955;white-space:nowrap}
.scene{left:108px;top:480px;width:864px;height:780px;border-radius:52px;border:7px solid #fff;overflow:hidden;background:linear-gradient(#f3f7ff,#dfe8f7);box-shadow:0 24px 60px #1c3a6633}.scene>*{position:absolute}
.rak{left:24px;top:50px;width:250px;background:#cddbf0;padding:12px}.rak div{height:136px;background:#fff;margin-bottom:12px;display:flex;align-items:end;gap:8px;padding:0 14px}.rak i{width:58px;border-radius:8px}
.jendela{right:30px;top:50px;width:230px;height:330px;border:12px solid #fff;background:linear-gradient(90deg,transparent 47%,#fff 47% 53%,transparent 53%),linear-gradient(transparent 47%,#fff 47% 51%,transparent 51%),linear-gradient(#ffe9b8,#ffd98a)}
.mon{left:125px;top:120px;width:610px;padding:16px;background:#1a2133;border-radius:24px;z-index:2;box-shadow:0 20px 40px #1c3a6640}.mon img{width:100%;display:block;border-radius:8px}.leher{left:385px;top:515px;width:90px;height:70px;background:#aebbd2;z-index:2}.kaki{left:300px;top:575px;width:260px;height:26px;border-radius:50%;background:#bdc8dc;z-index:2}.meja{left:0;right:0;top:545px;bottom:0;background:#d5dfee;border-top:9px solid #2b62d9}
.kunci{left:250px;top:490px;width:560px;z-index:3;transform:rotate(-9deg);overflow:visible}
.row{left:72px;width:936px;height:280px}.row>*{position:absolute}.vis{left:0;top:0;width:430px;height:270px;border-radius:40px;background:#eaf2ff;border:6px solid #fff;box-shadow:0 18px 44px #1c3a6628;display:grid;place-items:center}.no{left:474px;top:14px;width:84px;height:84px;border-radius:24px;background:#2b62d9;color:#fff;font:800 52px/84px J;text-align:center;box-shadow:0 10px 22px #2b62d955}.rt{left:474px;top:116px;font-size:56px;font-weight:700;letter-spacing:-.035em;line-height:1.18;white-space:nowrap}
.vis i{font-style:normal}.grid4{display:grid;grid-template-columns:repeat(2,150px);gap:14px}.grid4 i{height:106px;border-radius:24px;background:#fff;display:grid;place-items:center;font-size:62px}.grid4 .new{background:#2b62d9}
.mig{display:flex;gap:16px;align-items:center}.mig i{width:136px;height:150px;border-radius:30px;background:#fff;display:grid;place-items:center;font-size:84px;box-shadow:0 10px 24px #1c3a6620}.mig svg{width:80px}.mig img{width:108px}
.sup{display:flex;flex-direction:column;align-items:center;gap:8px}.sup img{width:168px;height:168px;border-radius:50%}.sup div{background:#fff;border-radius:24px;font-size:32px;font-weight:600;padding:8px 22px;white-space:nowrap}
.sub{left:74px;font-size:52px;font-weight:600;color:#4a6d7c}.btn{left:72px;width:900px;height:172px;border-radius:90px;background:#2b62d9;color:#fff;font-size:70px;font-weight:700;line-height:164px;padding-left:80px;letter-spacing:-.02em;box-shadow:0 24px 50px #2b62d960}
'''
open('visual/visual.html','w').write(f'<!doctype html><meta charset=utf-8><title>Visual Apotek Digital</title><style>{css}</style>'+''.join(f'<section class="f" id="v{i+1}">{h}</section>' for i,(n,h) in enumerate(F)))
