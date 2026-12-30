"""Potong VO di jeda heningnya, sisipkan jeda tambahan, lalu hitung waktu adegan -> vo/vo.wav, waktu.js, timing-vo.txt"""
import json,subprocess,wave,numpy as np
# ===== ATUR JEDA DI SINI: [detik di MP3 asli, tambahan jeda (detik)] =====
JEDA=[[0,.15],[21.32,.35],[35.47,1.3],[38.3,1.5],[44.25,.2],[46.2,.5]]
EKOR=2.9   # waktu setelah kata terakhir (ajakan "Tag temanmu")
# =========================================================================
SR=44100; K=json.load(open('kata.json')); G=lambda t:t+sum(j for a,j in JEDA if t>=a)
raw=subprocess.run(['ffmpeg','-v','error','-i','vo/narator.mp3','-af','highpass=f=75,acompressor=threshold=-26dB:ratio=2.5:attack=8:release=120,volume=9.5dB,alimiter=limit=0.85:level=false','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,'<i2')/32768; SRC=len(x)/SR; DUR=round(G(SRC)+EKOR,2); X=np.zeros(int(DUR*SR)); n=int(.015*SR)
for (a,_),b in zip(JEDA,[j[0] for j in JEDA[1:]]+[SRC]):
    y=x[int(a*SR):int(b*SR)].copy(); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n); i=int(G(a)*SR); X[i:i+len(y)]+=y
F={}
for i,j,k,a,b in K: F.setdefault((i,j),[]).append([k,round(G(a),2),round(G(b)+.08,2)])
# ratakan volume tiap kalimat supaya bagian berbisik tetap terdengar
q=[(v[0][1]-.05,v[-1][2]+.05) for v in F.values()]; R=[20*np.log10(np.sqrt(np.mean(X[int(max(0,a)*SR):int(b*SR)]**2))+1e-9) for a,b in q]; T0=np.median(R)+1.5
g=[float(np.clip((T0-r)*.75,-3,8)) for r in R]; X*=10**(np.interp(np.arange(len(X))/SR,[t for a in q for t in a],[y for y in g for _ in(0,1)])/20); X=np.where(np.abs(X)>.7,np.sign(X)*(.7+.25*np.tanh((np.abs(X)-.7)/.25)),X)
w=wave.open('vo/vo.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(X,-1,1)*32767).astype('<i2').tobytes())
m=lambda i,j:F[i,j][0][1]; e=lambda i,j:F[i,j][-1][2]; U=F[4,0]
AW=[0,m(1,0)-.12,m(2,0)-.12,m(3,0)-.25,U[0][1]-.08,U[2][2]+.3,m(6,0)-.2,m(7,0)-.3,m(8,0)-.2,DUR]
# peta: [detik nyata, detik rancangan animasi]
P=[[[m(0,1)-.1,1.8],[m(0,2)-.1,3.6],[m(0,3)-.1,5.4],[AW[1],8]],
 [[m(1,3)-.08,4.2],[m(1,4)-.08,5.8],[m(1,5)-.08,7.4],[AW[2],9.2]],
 [[m(2,2)-.1,3.4],[m(2,3),4.9],[m(2,4),6],[AW[3],8]],
 [[m(3,1),1.1],[m(3,2),2.6],[e(3,2)-.35,3.9],[AW[4],6.5]],
 [[U[1][1]-.05,.8],[U[2][1]-.05,1.6],[AW[5],2.4]],
 [[m(5,0)-.1,1.8],[m(5,1),3.9],[m(5,2),5.7],[AW[6],7.4]],
 [[AW[7],3.2]],[[AW[8],6]],[[m(8,1),2.2],[e(8,1)+.2,4.2],[AW[9],6.5]]]
AD=[{'mulai':round(AW[i],3),'lama':round(AW[i+1]-AW[i],3),'peta':[[0,0]]+[[round(a-AW[i],3),d] for a,d in P[i]]} for i in range(9)]
json.dump({'awal':AW,'frasa':{f'{i},{j}':v for (i,j),v in F.items()}},open('vo/susun.json','w'),ensure_ascii=False)
open('waktu.js','w').write('/* dibuat oleh susun_vo.py, jangan diedit */\nconst ADEGAN='+json.dumps(AD)+';\nconst NARASI='+json.dumps([[v for (i,j),v in F.items() if i==s and s!=4 and not(s==1 and j>2)] for s in range(9)],ensure_ascii=False)+';\n')
open('timing-vo.txt','w').write(f'TIMING VO - TAHUN BARU DI APOTEK ({DUR:.2f} detik)\n\n'+'\n'.join(f'{v[0][1]:05.2f} - {v[-1][2]:05.2f} | {" ".join(q[0] for q in v)}' for v in F.values())+'\n')
print('durasi',DUR,'adegan',[round(a,2) for a in AW])
