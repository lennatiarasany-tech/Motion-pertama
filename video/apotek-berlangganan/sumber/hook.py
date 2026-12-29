import math,random
random.seed(4)
def shop(happy):
    aw=''.join(f'<path d="M{-300+i*75} -300h75l{(i-3)*4+2} 110a37 37 0 0 1-75 0z" fill="{"#2b62d9" if i%2==0 else "#fff"}"/>' for i in range(8))
    if happy: face='<g fill="none" stroke="#1c2b39" stroke-width="15" stroke-linecap="round"><path d="M-120-70q28-36 56 0M64-70q28-36 56 0"/></g><path d="M-52-40h104a52 52 0 0 1-104 0z" fill="#1c2b39"/><path d="M-26 0a30 22 0 0 1 52 0q-26 22-52 0z" fill="#fb7868"/><g fill="#ffb3a8"><circle cx="-150" cy="-30" r="22"/><circle cx="150" cy="-30" r="22"/></g>'
    else: face='<g fill="none" stroke="#1c2b39" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"><path d="M-128-92l48 26-48 26M128-92l-48 26 48 26"/><path d="M-60 12q15-26 30 0t30 0 30 0 30 0"/></g><path d="M190-110q34 46 0 62-34-16 0-62z" fill="#7fc4ff"/>'
    return f'''<g><rect x="-270" y="-230" width="540" height="330" rx="18" fill="#fff"/><path d="M200-230h70v312q0 18-18 18h-52z" fill="#d9e4f5"/>
<rect x="-290" y="70" width="580" height="38" rx="12" fill="#1f4bb0"/><path d="M-285-190h570v26h-570z" fill="#1c3a66" opacity=".14"/>{aw}<rect x="-306" y="-318" width="612" height="30" rx="12" fill="#1f4bb0"/>
{face}<g transform="translate(0 -370)"><rect x="-125" y="-50" width="250" height="96" rx="22" fill="#28a45f" stroke="#fff" stroke-width="8"/><text y="17" text-anchor="middle" font-size="48" font-weight="800" fill="#fff">APOTEK</text></g></g>'''
def svg(b):return f'<svg class="full" viewBox="0 0 1080 1920"><defs><filter id="s" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="30" stdDeviation="26" flood-color="#0b1c3a" flood-opacity=".35"/></filter><linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="#3a4c60"/><stop offset=".45" stop-color="#22313f"/><stop offset="1" stop-color="#121b26"/></linearGradient><filter id="mb"><feGaussianBlur stdDeviation="0 14"/></filter></defs>{b}</svg>'
def rays(cx,cy,c,o):return f'<g fill="{c}" opacity="{o}">'+''.join(f'<path d="M{cx} {cy}L{cx+1900*math.cos(a):.0f} {cy+1900*math.sin(a):.0f}L{cx+1900*math.cos(a+.13):.0f} {cy+1900*math.sin(a+.13):.0f}Z"/>' for a in [i*math.pi/12 for i in range(24)])+'</g>'
H=[]
# A beban
crack='<g fill="none" stroke="#8e2519" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"><path d="M250 1475l-70 40 20 46-95 60M400 1500l-26 74 40 44-30 80M690 1500l36 70-34 50 60 84M830 1475l74 34-12 52 90 44"/></g>'
dust=''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#ffe3dd" opacity=".9"/>' for x,y,r in [(150,1455,58),(85,1485,40),(225,1480,40),(935,1455,60),(1005,1488,42),(860,1482,38)])
deb=''.join(f'<rect x="{random.randint(40,1000)}" y="{random.randint(1130,1400)}" width="{(z:=random.randint(14,34))}" height="{z}" rx="5" transform="rotate({random.randint(0,80)} 540 1300)" fill="#8e2519" opacity=".55"/>' for _ in range(12))
H.append(('A','#f4604e',svg(rays(540,1100,'#ff8b7c',.45)+'<ellipse cx="540" cy="1500" rx="520" ry="70" fill="#c43f2f"/>'+crack+
 f'<g transform="translate(540 1400) scale(1.18 .74)">{shop(False)}</g>'+dust+
 '<g filter="url(#mb)" fill="#fff" opacity=".45"><rect x="170" y="430" width="16" height="250" rx="8"/><rect x="250" y="380" width="12" height="190" rx="6"/><rect x="890" y="430" width="16" height="250" rx="8"/><rect x="812" y="380" width="12" height="190" rx="6"/></g>'
 '<g transform="rotate(-4 540 850)" filter="url(#s)"><path d="M430 640a112 112 0 1 1 220 0" fill="none" stroke="#1a2633" stroke-width="52"/><path d="M345 640h390q34 0 42 32l92 352q12 46-38 46H249q-50 0-38-46l92-352q8-32 42-32z" fill="url(#w)"/><path d="M352 668h60L320 1030h-64z" fill="#fff" opacity=".12"/><text x="540" y="850" text-anchor="middle" font-size="116" font-weight="800" fill="#ffc53d">Rp</text><text x="540" y="990" text-anchor="middle" font-size="150" font-weight="800" fill="#fff" letter-spacing="-6">jutaan</text></g>')+
 '<h1 style="top:205px;font-size:96px;color:#fff">Bayar aplikasi<br><mark style="background:#1c2b39">mahal di awal?</mark></h1>'))
def bal(x,y,c,r=1):return f'<g><path d="M{x} {y+130*r}Q{(x+540)/2+20} {y+330} 540 1125" fill="none" stroke="#fff" stroke-width="5" opacity=".9"/><path d="M{x-14} {y+146*r}h28l-14-24z" fill="{c}"/><ellipse cx="{x}" cy="{y}" rx="{108*r}" ry="{130*r}" fill="{c}"/><ellipse cx="{x-38*r}" cy="{y-48*r}" rx="{22*r}" ry="{38*r}" fill="#fff" opacity=".45" transform="rotate(24 {x-38*r} {y-48*r})"/></g>'
cloud=lambda x,y,s,o:f'<g transform="translate({x} {y}) scale({s})" fill="#fff" opacity="{o}"><circle r="60"/><circle cx="75" cy="-26" r="76"/><circle cx="165" r="58"/><rect x="-10" y="0" width="180" height="60" rx="30"/></g>'
H.append(('A','#2b62d9',svg(rays(540,1000,'#4d80ec',.4)+cloud(60,1010,1,.35)+cloud(840,890,1.1,.35)+
 bal(330,850,'#fb7868',.95)+bal(750,850,'#28a45f',.95)+bal(430,730,'#7fb2ff',.9)+bal(660,725,'#f5a524',.9)+bal(545,815,'#ffc53d',1.05)+
 f'<g transform="translate(540 1455) rotate(-4) scale(.95)" filter="url(#s)">{shop(True)}</g>'+cloud(-30,1640,1.6,.95)+cloud(260,1700,1.5,.95)+cloud(560,1690,1.6,.95)+cloud(850,1640,1.6,.95)+'<rect y="1700" width="1080" height="220" fill="#fff"/>')+
 '<h1 style="top:205px;font-size:112px;color:#fff">Kenapa harus<br><mark style="background:#fff;color:#2b62d9">berlangganan?</mark></h1>'))
# B struk
def zig(x0,x1,y,up=1,n=24):
    st=(x1-x0)/n; return ''.join(f'L{x0+st*(i+.5):.1f} {y+18*up}L{x0+st*(i+1):.1f} {y}' for i in range(n))
bar=lambda y:''.join(f'<rect x="{250+i*13}" y="{y}" width="{random.choice([4,6,9])}" height="110" fill="#1c2b39"/>' for i in range(45))
T=lambda y,a,b,s=50,w=700,c='#1c2b39':f'<text x="215" y="{y}" font-size="{s}" font-weight="{w}" fill="{c}">{a}</text><text x="865" y="{y}" text-anchor="end" font-size="{s}" font-weight="{w}" fill="{c}">{b}</text>'
D=lambda y:f'<path d="M215 {y}H865" stroke="#9fb0c3" stroke-width="5" stroke-dasharray="16 12"/>'
body=f'<text x="540" y="560" text-anchor="middle" font-size="62" font-weight="800" fill="#1c2b39">STRUK APLIKASI</text>{D(610)}'+T(700,'Bayar di awal','Rp jutaan')+T(790,'Belum tahu cocok','???')+T(880,'Kalau ga cocok','hangus')+D(940)+T(1050,'TOTAL','',74,800)
total='<g transform="rotate(-8 640 1150)"><rect x="330" y="1080" width="580" height="170" rx="24" fill="none" stroke="#e5402d" stroke-width="16"/><text x="620" y="1207" text-anchor="middle" font-size="122" font-weight="800" fill="#e5402d" letter-spacing="-3">RUGI?!</text></g>'
paper=f'<path d="M150 300H930V1560{zig(150,930,1560)[0:0]}'+'L150 1560Z" fill="#fff"/>'
teeth='<path d="M930 1555'+''.join(f'L{930-32.5*(i+.5):.1f} 1590L{930-32.5*(i+1):.1f} 1555' for i in range(24))+'Z" fill="#fff"/>'
full=paper+teeth+body+total+bar(1370)
printer='<g filter="url(#s)"><rect x="60" y="395" width="960" height="0"/></g>'
H.append(('B','#ffc53d',svg(rays(540,960,'#ffd978',.6)+f'<g transform="rotate(3 540 900)" filter="url(#s)">{full}</g>')+
 '<div style="left:0;top:0;width:1080px;height:470px;background:#ffc53d"></div><div style="left:70px;top:425px;width:940px;height:46px;border-radius:24px;background:#1c2b39;box-shadow:0 16px 24px #0003"></div><h1 style="top:205px;font-size:92px">Beli aplikasi,<br>eh <mark style="background:#e5402d">ternyata ga cocok</mark></h1><div class="em" style="left:20px;top:1375px;font-size:300px;transform:rotate(-10deg)">😱</div>'))
tear=[(150+i*39,960+(34 if i%2 else -26)+i*(-9)) for i in range(21)]
pt=lambda l:' '.join(f'{x:.0f},{y:.0f}' for x,y in l)
H.append(('B','#2b62d9',svg(rays(540,960,'#4d80ec',.4)+f'<defs><clipPath id="c1"><polygon points="100,-200 980,-200 {pt(tear[::-1])}"/></clipPath><clipPath id="c2"><polygon points="{pt(tear)} 980,1700 100,1700"/></clipPath></defs>'
 f'<g transform="translate(-30 -470) rotate(-9 540 700)" filter="url(#s)"><g clip-path="url(#c1)">{full}</g></g><g transform="translate(40 500) rotate(8 540 1200)" filter="url(#s)"><g clip-path="url(#c2)">{full}</g></g>'
 +''.join(f'<rect x="{random.randint(40,1000)}" y="{random.randint(560,1420)}" width="26" height="16" rx="3" fill="{random.choice(["#fff","#ffc53d","#fb7868"])}" transform="rotate({random.randint(-60,60)} 540 960)"/>' for _ in range(22)))+
 '<h1 style="top:790px;left:0;width:1080px;text-align:center;font-size:124px;color:#fff;text-shadow:0 8px 30px #12337a">Kenapa harus<br><mark style="background:#fff;color:#2b62d9;text-shadow:none">berlangganan?</mark></h1>'))
# C chat
def msg(x,y,t,rot=0,s=50,bg='#fff',c='#1c2b39',blur=0,z=2,side='l'):
    rr='44px 44px 44px 10px' if side=='l' else '44px 44px 10px 44px'
    return f'<div style="left:{x}px;top:{y}px;font-size:{s}px;background:{bg};color:{c};border-radius:{rr};padding:.55em .8em;font-weight:700;letter-spacing:-.03em;white-space:nowrap;transform:rotate({rot}deg);box-shadow:0 22px 50px #0b1c3a44;filter:blur({blur}px);z-index:{z}">{t}</div>'
phone='<div class="ph"><div class="isl"></div><div class="hd"><img src="../assets/gambar/tim-support.png"><div>Tim Support<small>online</small></div></div></div>'
L=[(40,560,'Kok harus langganan?',-6,58,'#fff'),(390,700,'Ga bisa sekali bayar? 🤔',4,56,'#dbe9ff'),(90,850,'Mahal ga sih? 😅',-3,64,'#ffc53d'),(330,1000,'Kalau ga cocok gimana?',5,58,'#fff'),(30,1150,'Takut rugi, kak 😭',-5,68,'#fb7868'),(470,1300,'Bisa coba dulu?',6,60,'#dbe9ff')]
H.append(('C','#14224a',svg(rays(540,960,'#1d3166',.7))+phone+''.join(msg(x,y,t,r,s,b,'#fff' if b=='#fb7868' else '#1c2b39',0,3+i) for i,(x,y,t,r,s,b) in enumerate(L))+msg(-260,1560,'Kenapa harus…',10,120,'#fff',blur=9,z=20)+msg(640,1480,'Hmm 🤨',-14,100,'#dbe9ff',blur=7,z=20)+
 '<div class="badge">99+</div><h1 style="top:205px;font-size:96px;color:#fff;z-index:30">Ini yang paling<br><mark>sering ditanya!</mark></h1>'))
H.append(('C','#2b62d9',svg(rays(540,900,'#4d80ec',.45))+msg(-120,330,'Mahal ga sih? 😅',-14,70,'#ffc53d',blur=8)+msg(700,280,'Takut rugi, kak',12,64,'#fb7868','#fff',blur=8)+msg(-80,1420,'Bisa coba dulu?',12,76,'#dbe9ff',blur=8)+msg(620,1500,'Kalau ga cocok?',-9,72,blur=8)+
 '<div class="bubble" style="left:60px;top:560px;width:960px;height:520px;transform:rotate(-3deg);padding:120px 70px;z-index:5;box-shadow:0 50px 100px #0b1c3a66"><div style="font-size:108px;line-height:1.16">Kenapa harus<br><mark>berlangganan?</mark></div></div><div class="em" style="left:130px;top:1130px;font-size:300px;z-index:6">🤷‍♀️</div>'))
src=open('visual/visual.html').read(); css=src[src.index('<style>')+7:src.index('</style>')]
css+='''.em{line-height:1;filter:drop-shadow(0 18px 20px #0004)}.ph{left:165px;top:480px;width:750px;height:1250px;border-radius:90px;border:20px solid #0a1122;background:#eef3fc;overflow:hidden;transform:perspective(1900px) rotateX(14deg) rotateY(-14deg) rotate(4deg);box-shadow:0 60px 120px #0009}.ph>*{position:absolute}.hd{left:0;right:0;top:0;height:190px;background:#2b62d9;color:#fff;display:flex;gap:22px;align-items:end;padding:0 40px 24px;font-size:40px;font-weight:700}.hd img{width:88px;border-radius:50%}.hd small{display:block;font-size:26px;font-weight:500}.isl{z-index:2;left:50%;top:18px;width:190px;height:46px;margin-left:-95px;border-radius:30px;background:#0a1122}
.badge{left:800px;top:455px;z-index:25;background:#e5402d;color:#fff;font-size:72px;font-weight:800;border-radius:70px;padding:10px 34px;border:8px solid #14224a}
.g:before{opacity:.07}.g{background-size:92px 92px}'''
out=''.join(f'<section class="f g" id="v{i+1}" style="background:linear-gradient(#ffffff14 3px,transparent 3px) 0 70px/92px 92px,{bg}">{h}</section>' for i,(n,bg,h) in enumerate(H))
open('visual/hook.html','w').write(f'<!doctype html><meta charset=utf-8><title>Pilihan hook</title><style>{css}</style>{out}')
