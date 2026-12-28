"""Musik latar + SFX, dibuat dari nol dengan numpy. Keluaran: suara.wav"""
import numpy as np, wave
import json
WK=json.load(open('waktu.json'))['adegan']; SR=44100; DUR=sum(a['lama'] for a in WK)
AW=[0]
for a in WK: AW.append(AW[-1]+a['lama'])   # awal adegan baru
AL=[0]
for a in WK: AL.append(AL[-1]+a['dulu'])   # awal adegan versi 64,5 dtk
def M(t):  # detik versi lama -> detik versi VO
    i=max(k for k in range(12) if t>=AL[k]-.07); d=max(0,t-AL[i]); p=WK[i]['peta']
    return AW[i]+float(np.interp(d,[q[1] for q in p],[q[0] for q in p]))+min(0,t-AL[i])
N=int(SR*DUR); rg=np.random.default_rng(7)
mus=np.zeros((N+SR*4,2)); sfx=np.zeros_like(mus)
def put(b,x,t,v=1,pan=0):
    i=int(t*SR); j=min(len(b),i+len(x)); x=x[:j-i]*v; b[i:j,0]+=x*(1-max(0,pan)*.6); b[i:j,1]+=x*(1+min(0,pan)*.6)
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

CH=[([60,64,67],36),([55,59,62,67],43),([57,60,64],45),([53,57,60,65],41)]
ME=[[76,None,79,76,84,None,79,None],[74,None,79,74,83,None,79,None],[72,None,76,72,81,None,76,79],[77,76,74,None,72,74,76,None]]
# Adegan 1: intro ringan, 2-6: ceria. 120 BPM
b=.5
def ceria(t0,t1,penuh):
    t=t0; n=0
    while t<t1-.05:
        bar=int(n//8); i=n%8; ch,rt=CH[bar%4]
        if i%2==1 or i==0:
            for q,m in enumerate(ch): put(mus,uke(m+(0 if m>56 else 12)),t+q*.012,.20 if i%2 else .14,-.4)
        me=ME[bar%4][i]
        if me and (penuh or bar%2==0): put(mus,mar(me),t,.24,.35)
        if penuh:
            if i%4==0: put(mus,kick(),t,.42); put(mus,bas(rt+(0 if i==0 else 7)),t,.32)
            if i%4==2: put(mus,clap(),t,.16)
            put(mus,shk(),t,.11,.2); put(mus,shk(),t+b/4,.06,.2)
        elif i%4==0: put(mus,bas(rt),t,.24)
        t+=b/2; n+=1
ceria(0.05,AW[1],False); ceria(AW[1],AW[6],True)
# Adegan 7: datar, satu nada diulang, makin jarang
t=AW[6]+.1; i=0
while t<AW[7]-.1:
    put(mus,uke(57 if i%4 else 53),t,.26*(1-i*.03),-.2); 
    if i%4==0: put(mus,bas(41-(i//4)%3),t,.26)
    t+=.5+.02*i; i+=1
# Adegan 8: terburu-buru, 172 BPM
tj=t=AW[7]+2.9; i=0; s8=60/172/4; pola=[64,71,69,71,64,72,71,69]
while t<AW[8]-.2:
    up=int((t-tj)//2.1)
    put(mus,uke(pola[i%8]+up),t,.22,.3 if i%2 else -.3)
    if i%4==0: put(mus,kick(),t,.38); put(mus,bas(40+up,.2),t,.3)
    if i%4==2: put(mus,shk(),t,.18)
    t+=s8; i+=1
for q in range(6): put(mus,uke(57 if q%2 else 64),AW[7]+.15+q*.42,.2)
# Adegan 9-10: canggung, petikan jarang dengan nada miring
for q,m in enumerate([48,None,54,None,47,53,None,None]*5):
    t=AW[8]+.4+q*.46
    if m and t<AW[10]-.6: put(mus,uke(m),t,.36,-.2); put(mus,mar(m+12),t+.01,.12,.3)
for t in(AW[8]+4.1,AW[9]+4.25,AW[10]-.9): put(mus,mar(66),t,.13,.4); put(mus,mar(65),t+.2,.13,.4)
H0,H1=int((AW[10]-.2)*SR),int(AW[10]*SR); mus[H0:H1]*=np.linspace(1,0,H1-H0)[:,None]; mus[H1:]=0
# Adegan 11 (56-60): hening total. Adegan 12: piano pelan
for t,ns in[(.05,[45,64]),(.75,[72]),(1.35,[71]),(2.0,[41,60,69]),(2.7,[67]),(3.3,[43,62,71]),(3.95,[67])]:
    for m in ns: put(mus,pia(m),AW[11]+t,.30 if m>50 else .34)

# ---- SFX ----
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
S=lambda x,t,v=1,p=0:put(sfx,x,M(t),v,p)
B=lambda x,t,v=1,p=0:put(sfx,x,t,v,p)
S(whoosh(1.2,300,2500),.3,.35); S(pop(),2.7,.5)
for t in(5,14,21,37.5,48.5): S(whoosh(),t-.06,.55)
S(whoosh(.7,500,5000),5.95,.6)                                  # lempar topi
for i,m in enumerate([84,88,91,96]): S(ding(m,.6),6.1+i*.07,.12)
S(lp(np.sign(np.sin(2*np.pi*85*T(.6))),500)*.5,9.2,.3)          # getar
S(ding(88),9.25,.30); S(ding(93),9.42,.30)                        # notifikasi
S(whoosh(.3),10.05,.4); S(pop(600),10.35,.45); S(pop(760),11.4,.3)
for t in(12.35,12.77,13.19): S(whoosh(.3,300,2500),t,.4)
for i,m in enumerate([79,84,88,91]): S(ding(m,.6),12.4+i*.08,.13)
S(kertas(),14.3,.6); S(whoosh(.25),15.05,.35); S(pop(),15.5,.45)
for i in range(7): S(kertas(),19.05+i*.1,.38+.1*(i%2))            # tanda tangan
S(ding(91,.6),20.15,.2)
S(pop(430),21.9,.5); S(tawa(700),22.6,.13,.1); S(whoosh(.3),24.1,.3); S(pop(700),24.9,.4); S(tawa(740),25.3,.15)
for t in(28.25,29.95): S(pop(640),t,.55); S(ding(88,.5),t,.16); S(tawa(760),t+.12,.18,.2); S(tawa(460),t+.3,.10,-.2)
for i in range(13): S(kertas(),31.6+i*.095,.6)                    # kalender
S(pop(),31.65,.45)
for t in(33.1,34.5,35.95): S(whoosh(.22),t-.06,.5)
S(tawa(780),36.3,.12,-.3)
S(lp(np.sign(np.sin(2*np.pi*85*T(.4))),500)*.5,37.5,.0); B(lp(np.sign(np.sin(2*np.pi*85*T(.4))),500)*.5,AW[7]+.1,.3); B(ding(88),AW[7]+.12,.25); B(pop(420),AW[7]+.6,.45)
for i in range(4): B(ding(96,.05),AW[7]+2.1+i*.18,.10)                # detik jam
for t in(2.85,3.75,4.65): B(bel(),AW[7]+t,.26)
S(whoosh(.45,300,3000),40.1,.65); S(pop(),39.95,.4)
S(kertas(),40.75,.5)
for i in range(17): S(langkah(),41.2+i*.152,.62*(1-max(0,i-10)*.1),-.5+i*.06)
S(duk(90),43.75,.7)                                               # pintu
S(ding(84,.8),44.6,.15); 
t=T(2.0); S(lp(rg.normal(size=len(t)),130)*np.exp(-t*2.2)*np.minimum(1,t/.08)*5,45.3,.42)  # gemuruh kecil
S(whoosh(.5,200,1500),46.0,.3)
S(duk(80),48.95,.5); S(pop(380),48.9,.45)
for i in range(3): S(langkah(),50.75+i*.33,.4)
S(duk(75),50.62,.55)
t=T(.55); S(np.sin(2*np.pi*np.cumsum(260+90*(t/.55)**2+14*np.sin(2*np.pi*17*t))/SR)*np.sin(np.pi*t/.55)*.6+bp(rg.normal(size=len(t)),700,2500)*np.sin(np.pi*t/.55)*.15,51.85,.13) # derit pintu
sfx[int((AW[10]-.05)*SR):int(AW[11]*SR)]=0
S(whoosh(.35),61.2,.3); S(pop(),61.55,.3); S(pop(620),62.3,.3); S(pop(760),62.8,.3)

def rms(x): return np.sqrt(np.mean(x[:int(AW[10]*SR)]**2))
mus*=10**(-23/20)/rms(mus); sfx*=10**(-11/20)/np.abs(sfx).max()
w=wave.open('vo/vo.wav'); vo=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768; vo=np.pad(vo,(0,max(0,N-len(vo))))[:N]
# musik & SFX mengecil saat ada suara
h=SR//100; e=np.array([np.sqrt(np.mean(vo[k:k+h]**2)) for k in range(0,N,h)]); on=(e>.012).astype(float)
g=np.zeros_like(on); v=0
for k in range(len(on)):
    tuju=1 if on[max(0,k-3):k+8].any() or on[max(0,k-22):k+1].any() else 0; v+=(tuju-v)*(.22 if tuju>v else .06); g[k]=v
g=np.interp(np.arange(N)/h,np.arange(len(g)),g)[:,None]
def tulis(nama,x):
    x=x.copy(); x[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]; w=wave.open(nama,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes())
latar=mus[:N]*10**(-6*g/20)+sfx[:N]*10**(-4*g/20)
tulis('suara.wav',np.tanh((latar+vo[:,None]*.95)*1.0)); tulis('suara-tanpa-vo.wav',mus[:N]+sfx[:N])
i=on[np.minimum(np.arange(N)//h,len(on)-1)]>0
print('durasi',DUR,'| selisih VO dan latar saat bicara (dB):',round(20*np.log10(np.sqrt(np.mean(vo[i]**2))/np.sqrt(np.mean(latar[i]**2))),1))
