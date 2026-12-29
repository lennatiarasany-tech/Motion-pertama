import sys,re
S=sys.argv[1]
V3=open(S+"/v3.py").read(); exec(V3[:V3.index("fix=lambda")]); exec(V3[V3.index("def baru("):V3.index("F+=[s2a")])
def I(i,h):return re.sub(r'<(\w+)',rf'<\1 id="{i}"',h,count=1)
def sv(b,z=''):return f'<svg class="full" viewBox="0 0 1080 1920" style="{z}">{b}</svg>'
def H(top,fs,l1,l2='',i='',pad=''):
    w=lambda t:' '.join(f'<i class="w">{x}</i>' for x in t.split())
    return f'<h1 class="hd" {f"id={i}" if i else ""} style="top:{top}px;font-size:{fs}px">{"<br>".join(w(x) for x in l1.split("|"))}{f"<br><mark>{l2}</mark>" if l2 else ""}</h1>'
def G(i,x,y,isi,s=1,r=0,f=True):return f'<g transform="translate({x} {y}) rotate({r}) scale({s})" {"filter=\"url(#s)\"" if f else ""}><g id="{i}">{isi}</g></g>'
ow=lambda m,full=False:owner(m,full)
own_b=ow('bingung',True)
own_l=ow('lemot').replace(f'<g fill="{DK}"><circle cx="-24"',f'<g class="pupil" fill="{DK}"><circle cx="-24"')
tet=lambda o:o.replace('<path d="M0-22q20 26','<path class="tetes" d="M0-22q20 26')
P=[]
# 1
P.append('<div class="pill" id="a1p" style="top:210px">Pertanyaan calon mitra</div>'+sv(f'<g id="a1b">{B(1240,390)}</g>'+soft(560,1545,380)+G('a1s',725,1425,shop(True),.88))+
'<div class="bubble" id="a1c" style="top:335px;height:380px;padding:78px 66px;z-index:4"><div class="hd" style="font-size:104px;white-space:nowrap"><i class="w">Kenapa</i> <i class="w">harus</i><br><mark>berlangganan?</mark></div></div>'
+sv(G('a1o',265,1060,own_b,.64,0,False),'z-index:5')+I('a1q',E_(395,800,190,'<b style="color:#2b62d9">?</b>',10))+I('a1r',E_(110,850,120,'<b style="color:#7fa5f2">?</b>',-14)))
# 2
P.append(H(215,90,'Ga perlu bayar','mahal di awal!')+sv(f'<g id="a2m">{B(1080,420,"#ffe9e5")}</g><g id="a2n">{B(1080,420)}</g>'+soft(560,1540,390)+f'<g id="a2s" filter="url(#s)"><g id="a2x">{baru(False)}</g><g id="a2y">{baru(True)}</g></g>'
+'<g id="a2d">'+''.join(f'<circle class="db" cx="{x}" cy="1535" r="{r}" fill="#e9d3cf"/>' for x,r in [(180,46),(250,34),(830,34),(900,46)])+'</g><g id="a2w">'+beban(0,0,1,0)+'</g>'+G('a2c',480,650,sil(0,0,.8),1,0,False)))
# 3
def tab(i,isi):return f'<div class="ly" id="{i}">{isi}</div>'
tile=lambda i,m,bg:f'<div class="ly" id="{i}" style="background:{bg}"><svg width="500" height="420" viewBox="0 0 500 420"><g transform="translate(250 122) scale(.84)"><g class="org">{tet(m)}</g></g></svg></div>'
modal=re.sub(r'<div style="position:absolute;left:138px','<div id="a3d" style="position:absolute;left:138px',bad)
lem=lemot.replace('<path d="M50 12a','<path id="a3sp" d="M50 12a')
gd=re.sub(r'<rect x="(\d+)" y="(\d+)" width="56"',r'<rect class="bt" x="\1" y="\2" width="56"',good)
P.append(H(215,90,'Ga takut rugi','jutaan rupiah')+I('a3m',mon(tab('a3a',gd)+tab('a3b',lem)+tab('a3c',modal)))
+''.join(I(i,lab(l,c)) for i,l,c in [('a3e','Ekspektasi','#28a45f'),('a3f','Kok lemot…','#d98a06'),('a3g','Malah error!','#e5503e')])
+'<div id="a3t" style="left:110px;top:1165px;width:500px;height:420px;border-radius:52px;overflow:hidden">'+tile('a3h',ow('senang'),'#cdeedb')+tile('a3i',own_l,'#ffe8b8')+tile('a3j',ow('error'),'#ffcfc7')+'</div>'
+I('a3n',nota.replace('<div style="display:inline-block;border:8px','<div id="a3l" style="display:inline-block;border:8px')))
# 4
kb=kartu(0,130,True).replace('style="left:130px','style="z-index:3;box-shadow:0 40px 100px #2b62d966;transform-origin:50% 0;top:480px;left:130px').replace('<li>','<li class="ck">').replace('class="cb"','class="cb" id="a4t"').replace('class="bl"','class="bl sorot1"').replace('</s>Rp1.836.000 / tahun','</s><span class="sorot2" style="display:inline-block">Rp1.836.000 / tahun</span>')
P.append(H(215,88,'Coba dulu dari','paket termurah')+I('a4l',jauh(kartu(1,-560)))+I('a4r',jauh(kartu(2,820)))+I('a4a',baris(0,470))+I('a4b',baris(1,830))+I('a4c',baris(2,1190))+I('a4k',kb)+I('a4h',hand(800,1650,200)))
# 5
vsx=lambda i,y,bg,b,t,ill:I(i,vs3(y,bg,b,t,ill))
P.append(H(215,88,'Kamu yang','tentukan')+vsx('a5a',510,'#d9f3e4','Cocok?','Lanjut<br>langganan',G('a5s',700,335,shop(True),.64))+vsx('a5b',945,'#ffe5e0','Ga cocok?','Bisa berhenti',G('a5t',750,340,shop(True),.55))+I('a5c','<div class="stamp" style="left:200px;top:1400px;font-size:80px;z-index:6">Tanpa merasa rugi!</div>'))
# 6
k6=key.replace('style="left:150px;top:1075px;width:780px"','id="a6k" style="left:150px;top:1075px;width:780px"')
assert 'id="a6k"' in k6
P.append(H(215,84,'Langganan = kunci','layanan terbaik')+sv(f'<g id="a6b">{B(930,420)}</g>')+'<div id="a6g" style="left:140px;top:600px;width:800px;height:480px;border-radius:60px;background:#5b8df5;filter:blur(70px)"></div><div id="a6m" style="left:0;top:0;width:1080px;height:1920px"><div class="mon" style="position:absolute;left:110px;top:560px;width:860px;padding:22px"><img src="../assets/gambar/layar-kasir.png"><div id="a6d" style="position:absolute;inset:22px;border-radius:8px;background:#0f1626"></div></div><div style="position:absolute;left:480px;top:1125px;width:120px;height:90px;background:#aebbd2"></div><div style="position:absolute;left:370px;top:1200px;width:340px;height:36px;border-radius:50%;background:#bdc8dc"></div></div>'+k6
+'<div class="cap hd" id="a6c" style="top:1475px;left:72px;font-size:66px"><i class="w">Manfaat</i> <i class="w">&amp;</i> <i class="w">kemudahannya</i><br><span><i class="w">selalu</i> <i class="w">kamu</i> <i class="w">rasakan</i></span></div>')
# 7
P.append(H(215,84,'Langganan sudah','dapat semua ini')+I('a7a',r3(490,'<span>Fitur</span> semakin<br>lengkap',I('a7i',T_(80,45,200,'📊'))))
+I('a7b',r3(810,'Layanan<br><span>migrasi data</span>',I('a7j',E_(44,50,180,'📁'))+I('a7k',T_(190,100,150,'<img src="../assets/gambar/ikon-apotek-digital.png" style="width:116px">'))))
+I('a7c',r3(1130,'Layanan<br><span>tim support</span>','<img id="a7l" src="../assets/gambar/tim-support.png" style="left:68px;top:33px;width:224px;border-radius:50%">'))+'<div class="stamp" id="a7s" style="left:130px;top:1475px;font-size:80px;z-index:6">Tanpa biaya tambahan!</div>')
# 8
mpz=re.sub(r'<g transform="translate\((\d+) (-?\d+)\) scale\(1\.5\)">(.*?)</g>',r'<g transform="translate(\1 \2) scale(1.5)"><g class="pin">\3</g></g>',mp0)
P.append('<h1 id="a8n" style="top:215px;font-size:200px;letter-spacing:-10px;line-height:1"><mark style="padding:0 34px 10px 22px;min-width:665px"><b id="a8a" style="font-weight:700">2000+</b></mark></h1>'+H(452,70,'apotek di seluruh Indonesia|sudah berlangganan')+I('a8m',mpz)+sv('<g id="a8o">'+soft(540,1535,280)+'</g>'+G('a8s',540,1450,shop(True),.78))+'<div class="cap hd" id="a8c" style="top:1590px;left:0;width:1080px;text-align:center;font-size:68px"><i class="w">dan</i> <span><i class="w">bertumbuh</i> <i class="w">bersama</i></span></div>')
# 9
lp=laptop(90,665,.92).replace('<div style="position:absolute;left:72px;top:0;','<div id="a9l" style="transform-origin:50% 100%;position:absolute;left:72px;top:0;').replace('<div style="position:relative;width:792px;height:496px;border-radius:12px;overflow:hidden">','<div style="position:relative;width:792px;height:496px;border-radius:12px;overflow:hidden"><div id="a9d" style="position:absolute;inset:0;background:#0f1626;z-index:9"></div>')
P.append(H(300,80,'Berlangganan|Apotek Digital,','ga takut rugi!')+sv(f'<g id="a9o">{B(920,350)}</g>')+I('a9p',lp)
+'<div class="stamp" id="a9s" style="left:815px;top:478px;font-size:60px;line-height:1;background:#28a45f;padding:18px 30px 24px;transform:rotate(6deg);box-shadow:0 16px 36px #28a45f55;z-index:6">FREE<br>TRIAL<div style="font-size:36px;margin-top:8px">14 hari</div></div><div class="sub" id="a9k" style="top:1275px;left:110px;font-size:44px;z-index:5">Coba sekarang, kunjungi:</div><div class="btn" id="a9t" style="top:1350px;left:104px;width:820px;height:146px;font-size:58px;line-height:138px;padding-left:66px;z-index:5;overflow:hidden">apotekdigital.com<div id="a9r" style="position:absolute;left:690px;top:0;width:160px;height:160px;border-radius:50%;background:#fff"></div></div>'+I('a9h',hand(800,1425,190)))
body=''.join(f'<section class="f sc" id="c{i+1}">{x}</section>' for i,x in enumerate(P))
d=svg('');defs=d[d.index('<defs>'):d.index('</defs>')+7]
css=css.replace('.f:before{content:"";','.nof{').replace('.f{position:relative;','.fx{position:relative;').replace('.f>*{position:absolute}','.sc>*{position:absolute}')
css+='''
#stage{background:#fdfeff;font-family:J,"Noto Color Emoji";color:#1c2b39}#kisi{position:absolute;inset:-200px;background:linear-gradient(#e9f0f8 3px,transparent 3px) 0 0/92px 92px,linear-gradient(90deg,#e9f0f8 3px,transparent 3px) 0 0/92px 92px}
.sc{position:absolute;left:0;top:0;width:1080px;height:1920px;will-change:transform}.w{display:inline-block;font-style:normal}.sc mark{transform-origin:0 50%}
.ly{position:absolute;inset:0}.sc .ck{will-change:transform}
/* semua tulisan utama di tengah */
.sc h1,.sc #a6c,.sc #a9k{left:0!important;width:1080px;text-align:center}.sc mark{margin-left:0;transform-origin:50% 50%}.sc #a1c .hd{text-align:center}
.sc #a5c,.sc #a7s{left:0!important;right:0;margin:auto;width:max-content}.sc #a9t{left:130px!important;padding-left:0!important;text-align:center}'''
body=f'<svg width="0" height="0" style="position:absolute"><defs>{defs[6:-7]}<filter id="mbx" x="-15%" y="0" width="130%" height="100%"><feGaussianBlur id="mbg" stdDeviation="0 0"/></filter></defs></svg><div id="kisi"></div>'+body
doc='<!--@TITLE Kenapa harus berlangganan? · Apotek Digital-->\n<!--@RASIO 9:16-->\n<!--@HEAD-->\n<style>\n'+css+'\n</style>\n<!--@BODY-->\n'+body+'\n<!--@SCRIPT-->\n'+open(S+'/gerak.js').read()
assert 'class="sorot2"' in doc and 'sorot1' in doc
open('scene.html','w').write(doc.replace('../assets/','assets/'))
