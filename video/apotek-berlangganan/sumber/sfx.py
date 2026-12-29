import numpy as np,wave
sr=44100;R=np.random.RandomState(3)
def w(n,x):
    x=x/np.max(np.abs(x))*.8;k=min(len(x),300);x[-k:]*=np.linspace(1,0,k)
    f=wave.open(f'assets/audio/sfx-{n}.wav','wb');f.setparams((1,2,sr,0,'NONE',''));f.writeframes((x*32767).astype('<i2').tobytes());f.close()
T=lambda d:np.arange(int(d*sr))/sr
def sw(t,a,b,d):return np.sin(2*np.pi*np.cumsum(a+(b-a)*np.clip(t/d,0,1))/sr)
def lp(x,c):
    y=np.zeros_like(x);s=0
    for i in range(len(x)):
        s+=c[i]*(x[i]-s);y[i]=s
    return y
t=T(.5);e=np.sin(np.pi*t/.5)**2;w('whoosh',lp(R.randn(len(t)),.03+.25*e)*e)
t=T(.14);w('pop',sw(t,380,900,.1)*np.exp(-t*28))
t=T(.6);w('thud',sw(t,130,42,.18)*np.exp(-t*8)+.35*lp(R.randn(len(t)),np.full(len(t),.08))*np.exp(-t*22)*3)
t=T(.5);w('boing',np.sin(2*np.pi*np.cumsum(300+500*t+60*np.sin(2*np.pi*14*t))/sr)*np.exp(-t*6))
t=T(.28);w('stempel',sw(t,190,70,.08)*np.exp(-t*20)+.5*lp(R.randn(len(t)),np.full(len(t),.3))*np.exp(-t*55))
t=T(.06);w('tik',np.sin(2*np.pi*1500*t)*np.exp(-t*90))
t=T(.07);w('klik',np.sin(2*np.pi*2100*t)*np.exp(-t*110)+.5*R.randn(len(t))*np.exp(-t*250))
t=T(.45);w('error',sum(np.sign(np.sin(2*np.pi*f*t))*g for f,g in((196,.5),(147,.5)))*((t<.16)|((t>.21)&(t<.42)))*.5)
t=T(1.1);w('ding',sum(np.sin(2*np.pi*f*t)*np.exp(-t*d)*g for f,d,g in((1046,4,1),(1568,5,.6),(2093,7,.35))))
