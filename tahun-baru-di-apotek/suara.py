"""Musik latar + efek suara, dibuat dari nol dengan numpy, digabung dengan VO. Keluaran: suara.wav"""
import numpy as np,wave,json
J=json.load(open('vo/susun.json')); AW=J['awal']; Fr=J['frasa']; SR=44100; DUR=AW[-1]; N=int(SR*DUR); rg=np.random.default_rng(7)
w=lambda i,j,k=0:Fr[f'{i},{j}'][k][1]; akhir=lambda i,j:Fr[f'{i},{j}'][-1][2]
mus=np.zeros((N+SR*4,2)); sfx=np.zeros_like(mus)
def put(b,x,t,v=1,pan=0):
    i=max(0,int(t*SR)); j=min(len(b),i+len(x)); x=x[:j-i]*v; b[i:j,0]+=x*(1-max(0,pan)*.6); b[i:j,1]+=x*(1+min(0,pan)*.6)
f=lambda m:440*2**((m-69)/12)
T=lambda d:np.arange(int(d*SR))/SR
def lp(x,fc):  # low/band shaping lewat FFT
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(q/fc)**4),len(x))
def bp(x,a,b):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X*((q/a)**2/(1+(q/a)**2))/(1+(q/b)**4),len(x))
cache={}
def uke(m):  # senar petik
    if ('u',m) not in cache:
        t=T(.9); w=sum(np.sin(2*np.pi*f(m)*k*t+k)*np.exp(-t*(3.5+k*1.9))/k**1.15*abs(np.sin(k*.6)) for k in range(1,11)); cache['u',m]=w*np.minimum(1,t/.002)*.5
    return cache['u',m]
def mar(m):
    if ('m',m) not in cache:
        t=T(.7); cache['m',m]=(np.sin(2*np.pi*f(m)*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*f(m)*3.93*t)*np.exp(-t*22))*np.minimum(1,t/.002)
    return cache['m',m]
def bas(m,d=.35):
    t=T(d); return (np.sin(2*np.pi*f(m)*t)+.35*np.sin(4*np.pi*f(m)*t))*np.exp(-t*5)*np.minimum(1,t/.005)
def pia(m,d=3.5):
    t=T(d); a=np.zeros_like(t)
    for k in range(1,9): a+=np.sin(2*np.pi*f(m)*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(1.0+k*.55))/k**1.5
    return a*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.1)
def shk(): 
    t=T(.07); return bp(rg.normal(size=len(t)),5000,11000)*np.exp(-t*55)
def kick():
    t=T(.22); return np.sin(2*np.pi*(50*t+3.2*(1-np.exp(-t*32))))*np.exp(-t*14)
def clap():
    t=T(.16); return bp(rg.normal(size=len(t)),900,3500)*np.exp(-t*30)

def whoosh(d=.35,a=400,z=3500):
    t=T(d); n=rg.normal(size=len(t)); k=t/d; e=np.sin(np.pi*k)**2; lo=lp(n,a*2); hi=bp(n,a,z); return (lo*(1-k)+hi*k)*e
def pop(p=520):
    t=T(.12); return np.sin(2*np.pi*(p*t+p*2.2*t*t*2))*np.exp(-t*30)*np.minimum(1,t/.002)
def ding(m,d=1.0):
    t=T(d); return (np.sin(2*np.pi*f(m)*t)+.3*np.sin(2*np.pi*f(m)*2.76*t)*np.exp(-t*8))*np.exp(-t*5)*np.minimum(1,t/.002)
def bel():
    t=T(2.2); return sum(a*np.sin(2*np.pi*392*r*t)*np.exp(-t*d) for r,a,d in[(1,1,1.8),(.5,.5,1.2),(2.0,.5,3),(2.99,.35,4),(4.2,.2,6)])*np.minimum(1,t/.003)
def langkah(): 
    t=T(.09); return lp(rg.normal(size=len(t)),900)*np.exp(-t*50)*2.5+np.sin(2*np.pi*110*t)*np.exp(-t*45)
def kertas():
    t=T(.11); return bp(rg.normal(size=len(t)),1800,8000)*np.exp(-t*32)
def tawa(p=620):
    o=np.zeros(int(.75*SR))
    for i in range(4):
        t=T(.12); ff=p*(1+.12*i%.3)*(1+.25*np.sin(np.pi*t/.12)); ph=2*np.pi*np.cumsum(ff)/SR; w=(np.sin(ph)+.5*np.sin(2*ph)+.25*np.sin(3*ph))*np.sin(np.pi*t/.12)**1.5; a=int(i*.16*SR); o[a:a+len(w)]+=w
    return o
def duk(p=70):
    t=T(.25); return np.sin(2*np.pi*p*t)*np.exp(-t*16)+lp(rg.normal(size=len(t)),500)*np.exp(-t*35)

# ---------- MUSIK ----------
CH=[([60,64,67],36),([57,60,64],45),([53,57,60,65],41),([55,59,62,67],43)]
ME=[[79,None,76,79,84,None,83,84],[81,None,76,None,72,74,76,None],[77,None,81,84,81,None,77,None],[79,None,83,86,83,None,79,None]]
def pesta(t0,t1,bpm=126,v=1,naik=0):
    b=60/bpm/2; n=0; t=t0
    while t<t1-.05:
        bar=n//8; i=n%8; ch,rt=CH[bar%4]
        if i%2: 
            for q,m in enumerate(ch): put(mus,uke(m+12+naik),t+q*.01,.17*v,-.4)
        m=ME[bar%4][i]
        if m: put(mus,mar(m+naik),t,.24*v,.35)
        if i%4==0: put(mus,bas(rt+naik+(0 if i==0 else 7)),t,.32*v)
        if i%2==0: put(mus,kick(),t,.38*v)
        if i%4==2: put(mus,clap(),t,.17*v)
        put(mus,shk(),t+b/2,.1*v,.2); t+=b; n+=1
pesta(.05,AW[1]-.15)
def petik(t0,t1,pola,jarak,v=.28,bs=None):
    t=t0; i=0
    while t<t1-.1:
        m=pola[i%len(pola)]
        if m: put(mus,uke(m),t,v,-.2)
        if bs and i%4==0: put(mus,bas(bs[(i//4)%len(bs)]),t,.26)
        t+=jarak; i+=1
petik(AW[1]+.1,w(1,3)-.2,[57,None,60,None,55,None,59,None],.42,.27,[45,43])      # datar
t=w(1,3); i=0                                                                    # antrean makin panik
while t<AW[2]-.15:
    k=.34-.14*(t-w(1,3))/(AW[2]-w(1,3)); put(mus,uke([64,65,64,60][i%4]+(i//8)),t,.2,.2); 
    if i%4==0: put(mus,bas(40+i//8,.2),t,.26)
    t+=k; i+=1
def pad(ch,t0,d,v):
    t=T(d); e=np.minimum(1,t/.8)*np.minimum(1,(d-t)/.8)
    for m in ch: put(mus,(np.sin(2*np.pi*f(m)*t)+.4*np.sin(2*np.pi*f(m)*1.003*t)+.2*np.sin(4*np.pi*f(m)*t))*e,t0,v,(m%5-2)*.25)
L2=(AW[3]-AW[2])/4                                                               # melamun lihat kembang api
for q,(ch,rt) in enumerate(CH): 
    pad([m for m in ch],AW[2]+q*L2,L2+.7 if q<3 else L2,.05)
    for z,m in enumerate([ch[0]+12,ch[1]+12,ch[2]+12,ch[1]+24]): put(mus,mar(m),AW[2]+(q+z/4)*L2,.13,(z-1.5)*.3)
petik(AW[3]+.1,w(3,1)-.1,[57,None,None,55],.3,.26)                               # usil, lalu makin semangat
t=w(3,1); i=0; b=60/126/2
while t<AW[4]-.1:
    k=min(1,(t-w(3,1))/3.5); put(mus,bas([36,36,43,36,41,41,43,43][i%8],.2),t,.28)
    if i%2==0: put(mus,kick(),t,.2+.2*k)
    if i%4==2: put(mus,clap(),t,.12*k+.04)
    put(mus,shk(),t+b/2,.1); 
    if i%2: put(mus,uke([60,64,67,65][(i//2)%4]+12),t,.12+.1*k,-.3)
    t+=b; i+=1
pesta(AW[5]+.02,AW[6]-.1,132,1.1,2)
for q,(m,bs) in enumerate([(76,45),(72,None),(69,None),(67,41)]):                # nina bobo
    if AW[6]+.1+q*.55<AW[7]-.1: put(mus,pia(m,2.2),AW[6]+.1+q*.55,.2); 
    if bs: put(mus,pia(bs,2.2),AW[6]+.1+q*.55,.2)
petik(AW[7]+.15,AW[8]-.15,[52,None,55,None,51,None,48,None],.4,.32,[40,36])       # langkah gontai
petik(AW[8]+.1,w(8,1)-.35,[57,None,56,None],.45,.24)
put(mus,uke(48),akhir(8,1)+.25,.5); put(mus,bas(36,.6),akhir(8,1)+.25,.4)         # "plung" penutup
for q,m in enumerate([72,76,79,84]): put(mus,mar(m),akhir(8,1)+1.3+q*.13,.2,(q-1.5)*.3)
# ---------- EFEK ----------
S=lambda x,t,v=1,p=0:put(sfx,x,t,v,p)
def boom(jauh=0):
    t=T(1.5); n=rg.normal(size=len(t)); d=lp(n,170)*np.exp(-t*5)*5+np.sin(2*np.pi*(48*t+2.5*(1-np.exp(-t*18))))*np.exp(-t*7)*.8
    return lp(d,240)*1.0 if jauh else d+bp(n,600,4000)*np.exp(-t*16)*.55
def kretek():
    o=np.zeros(int(1.1*SR))
    for _ in range(34):
        a=int((.12+rg.random()*.85)*SR); t=T(.018); o[a:a+len(t)]+=bp(rg.normal(size=len(t)),2500,9000)*np.exp(-t*260)*(1-a/len(o))
    return o
def luncur():
    t=T(.55); p=900+1300*t/.55; return np.sin(2*np.pi*np.cumsum(p)/SR)*np.sin(np.pi*t/.55)**2*.35+bp(rg.normal(size=len(t)),1500,6000)*np.sin(np.pi*t/.55)**2*.25
def desis(d):
    t=T(d); n=bp(rg.normal(size=len(t)),2500,9000); return n*(.5+.5*np.abs(np.interp(t,np.linspace(0,d,int(d*14)+2),rg.random(int(d*14)+2))))*np.minimum(1,t/.2)*np.minimum(1,(d-t)/.2)
def trompet(p=440,d=.7):
    t=T(d); ph=2*np.pi*np.cumsum(p*(1+.02*np.sin(2*np.pi*22*t))*(1-.12*np.maximum(0,t/d-.75)*4))/SR; return lp(np.tanh(3*np.sin(ph)),2600)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)
def riuh(d):  # sorak: banyak suara vokal acak
    o=np.zeros(int(d*SR)); t=T(d)
    for _ in range(16):
        p=rg.uniform(170,460); g=np.cumsum(p*(1+.12*np.sin(2*np.pi*rg.uniform(.4,1.2)*t+rg.random()*6)+.02*np.sin(2*np.pi*rg.uniform(5,7)*t)))*2*np.pi/SR; o+=sum(np.sin(g*k)/k**.9 for k in range(1,9))*(.5+.5*np.sin(2*np.pi*rg.uniform(.5,1.5)*t+rg.random()*6))
    return bp(o,500,2200)/6*np.minimum(1,t/.15)*np.minimum(1,(d-t)/(.6*d))
def dengkur():
    t=T(.9); return lp(rg.normal(size=len(t)),420)*(.6+.4*np.sign(np.sin(2*np.pi*27*t)))*np.sin(np.pi*t/.9)**1.5
for q in range(1,4): S(whoosh(.3),w(0,q)-.18,.4)
S(riuh(1.6),0,.16); S(trompet(520,.5),.05,.07,.3); S(tawa(620),w(0,1)+.4,.09,-.3); S(tawa(480),w(0,2)+.5,.08,.3)
for a in AW[1:9]: S(whoosh(.35),a-.12,.4)
S(desis(AW[2]-AW[1]),AW[1],.035,-.2)
for q in range(3):
    S(ding(88,.5),AW[1]+.5+q*.5,.12); a=w(1,3+q); S(pop(520+q*90),a-.1,.45); S(kertas(),akhir(1,3+q)+.05,.35)
def kembang(t0,t1,jarak,v,jauh):
    t=t0
    while t<t1: S(luncur(),t-.5,v*.35,rg.uniform(-.7,.7)); p=rg.uniform(-.7,.7); S(boom(jauh),t,v,p); S(kretek(),t+.08,v*(.35 if jauh else .8),p); t+=jarak*rg.uniform(.7,1.3)
kembang(AW[2]+.55,AW[3]-.4,1.0,.42,1)
S(pop(430),w(2,3)+.35,.4); S(ding(91,.4),w(2,4)+.5,.12); S(ding(91,.4),w(2,4)+.75,.12)
S(desis(AW[4]-AW[3]),AW[3],.09); S(pop(560),AW[4]-1.75,.5); S(tawa(700),AW[4]-1.0,.12)
for q in range(3): S(duk(85+q*15),w(4,0,q)-.03,.8); S(ding(76+q*4,.5),w(4,0,q)-.03,.2)
S(whoosh(.8,300,6000),AW[5]-.75,.6)
S(boom(),AW[5],1.0); S(kretek(),AW[5]+.1,.9); S(riuh(3.2),AW[5]+.05,.34); S(trompet(466,.9),AW[5]+.15,.13,-.4); S(trompet(587,.7),AW[5]+.5,.10,.5)
kembang(AW[5]+.7,AW[6]-1.2,.62,.5,0)
S(tawa(660),w(5,2)+.5,.13,-.2); S(tawa(470),w(5,2)+.7,.11,.3)
S(duk(80),AW[6]+.05,.5); S(dengkur(),AW[6]+.5,.09,-.3)
for q in range(4): S(langkah(),AW[6]+.75+q*.36,.35,.2-q*.15)
S(dengkur(),AW[7]+.4,.08,-.3); S(dengkur(),AW[7]+3.2,.08,-.3)
for q in range(14): S(langkah(),AW[7]+.3+q*.46,.32,-.5+q*.06)
for q in range(6): S(kertas(),AW[8]+.45+q*.07,.25)
S(pop(330),w(8,1)+.35,.35); S(pop(620),akhir(8,1)+.45,.35)
i0=int((w(8,1)-.25)*SR); i1=int((akhir(8,1)+.2)*SR); mus[i0:i1]*=0; mus[i0-SR//5:i0]*=np.linspace(1,0,SR//5)[:,None]
# ---------- MIX ----------
mus*=10**(-22/20)/np.sqrt(np.mean(mus[:N]**2)); sfx*=10**(-9/20)/np.abs(sfx).max()
r=wave.open('vo/vo.wav'); vo=np.frombuffer(r.readframes(r.getnframes()),'<i2')/32768; vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
h=SR//100; e=np.array([np.sqrt(np.mean(vo[k:k+h]**2)) for k in range(0,N,h)]); on=e>.012; g=np.zeros(len(on)); v=0
for k in range(len(on)):
    tuju=1 if on[max(0,k-22):k+8].any() else 0; v+=(tuju-v)*(.22 if tuju>v else .06); g[k]=v
g=np.interp(np.arange(N)/h,np.arange(len(g)),g)[:,None]
def tulis(nama,x):
    x=x.copy(); q=int(.35*SR); x[-q:]*=np.linspace(1,0,q)[:,None]; o=wave.open(nama,'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
latar=mus[:N]*10**(-9*g/20)+sfx[:N]*10**(-10*g/20); tulis('suara.wav',np.tanh(latar+vo[:,None]*.95))
i=on[np.minimum(np.arange(N)//h,len(on)-1)]
for a in range(9):
    q=np.zeros(N,bool); q[int(AW[a]*SR):int(AW[a+1]*SR)]=1; q&=i; R=lambda x:20*np.log10(np.sqrt(np.mean(x[q]**2))+1e-9); print('adegan',a+1,'VO di atas latar (dB):',round(R(vo)-R(latar),1))
