# python3 suara.py -> assets/audio/campuran.wav (VO + efek suara), lalu digabung ke role-akses-final.mp4 bila videonya ada
import re,subprocess,sys,os,wave,numpy as np
SR=48000;rg=np.random.default_rng(7)
W={k:float(x) for k,x in re.findall(r'(s\d|habis):([\d.]+)',re.search(r'const WAKTU=\{(.*?)\}',open('video.html').read())[1])}
# potongan VO: (dari, sampai, mulai diputar di detik). Dipotong hanya di bagian hening.
POTONG=[(0,16.22,.15),(16.22,19.0,18.33),(19.0,30.43,22.9)]
raw=subprocess.run(['ffmpeg','-v','error','-i','assets/audio/vo.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,'f4');n=int(W['habis']*SR);vo=np.zeros(n);fx=np.zeros((n,2))
for a,b,d in POTONG:
    p=x[int(a*SR):int(b*SR)].astype(float).copy();f=int(.012*SR);p[:f]*=np.linspace(0,1,f);p[-f:]*=np.linspace(1,0,f);i=int(d*SR);vo[i:i+len(p)]+=p[:n-i]
T=lambda d:np.arange(int(d*SR))/SR
def saring(s,lo,hi):
    F=np.fft.rfft(s);q=np.fft.rfftfreq(len(s),1/SR);return np.fft.irfft(F/(1+(q/hi)**4)*(1-1/(1+(q/lo)**4)),len(s))
def nada(f,d,redam):t=T(d);return np.sin(2*np.pi*f*t)*np.exp(-t*redam)*np.minimum(1,t/.004)
def pop(f=520):t=T(.13);return np.sin(2*np.pi*np.cumsum(f*(1+.7*np.exp(-t*45)))/SR)*np.exp(-t*32)*np.minimum(1,t/.003)
def klik():
    s=np.zeros(int(.12*SR))
    for o,g in((0,1),(.055,.55)):
        t=T(.02);k=(saring(rg.normal(size=len(t)),1500,6000)*.6+np.sin(2*np.pi*1900*t)*.5)*np.exp(-t*330);i=int(o*SR);s[i:i+len(k)]+=k*g
    return s
def tuts():t=T(.035);return (saring(rg.normal(size=len(t)),900,4500)+.4*np.sin(2*np.pi*310*t))*np.exp(-t*150)
def wus(d=.5):
    t=T(d);u=t/d;a=saring(rg.normal(size=len(t)),200,900);b=saring(rg.normal(size=len(t)),700,3200);return (a*(1-u)+b*u)*np.sin(np.pi*u)**2
def ting(fs=(1046.5,1568)):
    s=np.zeros(int(1.0*SR))
    for i,f in enumerate(fs):
        k=nada(f,.8,6)+.25*nada(2*f,.8,10);j=int(i*.09*SR);s[j:j+len(k)]+=k
    return s
def main(t,s,dB,pan=0):
    s=s/np.abs(s).max()*10**(dB/20);i=max(0,int(t*SR));s=s[:n-i];fx[i:i+len(s),0]+=s*min(1,1-pan);fx[i:i+len(s),1]+=s*min(1,1+pan)
def ketik(a,b,jml):
    for i in range(jml):main(a+(b-a)*(i+.5)/jml+rg.uniform(-.008,.008),tuts(),-25+rg.uniform(-2,2),.1)
NADA=[523,587,659,784,880]
for i in range(5):main(.3+i*.26,pop(NADA[i]),-25,[0,-.4,.4,-.2,.2][i])
s=W['s2'];main(s,wus(.45),-25);[main(s+.6+i*.2,pop(440+60*i),-27) for i in range(4)];main(s+1.55,nada(330,.35,9)+.6*nada(233,.35,9),-24)
main(W['s3']-.1,wus(.6),-20)
s=W['s4'];main(s,wus(.55),-25);ketik(s+.85,s+1.5,9);[main(s+1.95+i*.28,pop(NADA[i+1]),-24,p) for i,p in enumerate((0,-.4,.4))]
s5=lambda a:W['s5']+(a+.1)/5.9*(W['s6']-W['s5']);s6=lambda a:W['s6']+(a-6)/6.35*(W['s7']-W['s6'])
main(W['s5']-.4,wus(.6),-25)
for a in(1.15,1.85,3.5,4.55,5.7):main(s5(a),klik(),-17,.1)
for a in(6.85,7.55,8.3,8.75,9.4,10.05,10.72):main(s6(a),klik(),-17,.1)
main(s5(1.3),wus(.45),-28);main(s5(3.2),pop(600),-24);main(s5(3.55),pop(880),-21);main(s5(4.8),ting(),-19)
main(s6(6.95),wus(.45),-28);main(s6(11.2),ting((784,1175)),-20)
ketik(s5(1.95),s5(2.65),13);ketik(s6(8.85),s6(9.15),4);ketik(s6(9.45),s6(9.85),8);ketik(s6(10.1),s6(10.45),6)
s=W['s7'];main(s-.05,wus(.45),-24);[main(s+.3+i*.2,pop(NADA[i]),-26) for i in range(3)]
s=W['s8'];main(s-.1,wus(.5),-24);main(s+.68,pop(600),-24);main(s+1.25,pop(300)+0,-19)
s=W['s9'];main(s,wus(.5),-23);[main(s+.5+i*.13,pop(f),-22,p) for i,(f,p) in enumerate(((523,-.3),(659,.3),(784,-.3),(1046,.3)))]
main(s+1.2,wus(.4),-27);main(s+1.8,ting((1046.5,1318.5,1568)),-21);main(s+2.3,pop(700),-21);main(s+2.8,pop(880),-24)
tmp=[os.path.join('/tmp',f'role-{k}-{os.getpid()}.wav') for k in('vo','fx')]
def tulis(p,a):
    with wave.open(p,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(a,-1,1)*32767).astype('<i2').tobytes())
tulis(tmp[0],np.stack([vo,vo],1));tulis(tmp[1],fx)
# suara utama dinaikkan & dijaga puncaknya, efek menyusul di bawahnya
subprocess.run(['ffmpeg','-v','error','-y','-i',tmp[0],'-i',tmp[1],'-filter_complex','[0]highpass=f=70,volume=12dB,alimiter=limit=0.75:level=0:attack=3:release=60[a];[a][1]amix=inputs=2:normalize=0,alimiter=limit=0.8:level=0','-ar',str(SR),'assets/audio/campuran.wav'],check=True)
[os.remove(p) for p in tmp]
if '--gabung' in sys.argv:subprocess.run(['ffmpeg','-v','error','-y','-i','role-akses-tanpa-suara.mp4','-i','assets/audio/campuran.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','role-akses-final.mp4'],check=True)
