"""Potong VO, letakkan sesuai waktu.json -> vo/vo.wav (stereo sama, 44.1k), waktu.js (peta adegan + buka-tutup mulut), timing-vo.txt"""
import json,subprocess,wave,numpy as np
SR=44100; J=json.load(open('waktu.json')); K=json.load(open('kata.json')); KATA=[]; DUR=sum(a['lama'] for a in J['adegan']); X=np.zeros(int(DUR*SR)); XO=np.zeros_like(X); baris=[]; akhir=0
GAIN={'n':'10.5dB','o':'8dB'}; SRC={'n':'vo/narator.mp3','o':'vo/owner.mp3'}
for q,(s,a,b,at,tp,teks) in enumerate(J['vo']):
    KATA.append({'s':s,'k':[[w,round(at+x/tp,3),round(at+y/tp,3)] for w,x,y in K[q]]})
    d=(b-a)/tp
    r=subprocess.run(['ffmpeg','-v','error','-i',SRC[s],'-af',f'atrim={a}:{b},asetpts=PTS-STARTPTS,highpass=f=75,atempo={tp},acompressor=threshold=-24dB:ratio=2.5:attack=8:release=120,volume={GAIN[s]},alimiter=limit=0.85:level=false','-ac','1','-ar',str(SR),'-f','s16le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,'<i2')/32768; n=int(.02*SR); x=x.copy(); x[:n]*=np.linspace(0,1,n); x[-n:]*=np.linspace(1,0,n)
    i=int(at*SR); j=min(len(X),i+len(x)); X[i:j]+=x[:j-i]
    if s=='o': XO[i:j]+=x[:j-i]
    if at<akhir-.12: print('TUMPANG TINDIH',teks,akhir-at)
    akhir=at+len(x)/SR; baris.append(f'{at:05.2f} - {akhir:05.2f} | {"Owner " if s=="o" else "Narasi"} | {teks}')
if akhir>DUR: print('LEWAT AKHIR',akhir,DUR)
w=wave.open('vo/vo.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(X,-1,1)*32767).astype('<i2').tobytes())
env=lambda x:[int(min(9,30*np.sqrt(np.mean(x[int(k/30*SR):int((k+1)/30*SR)]**2)+1e-12))) for k in range(int(DUR*30))]
open('waktu.js','w').write('/* dibuat oleh susun_vo.py */\nconst WAKTU='+json.dumps(J['adegan'])+';\nconst MULUT_N="'+''.join(map(str,env(X-XO)))+'",MULUT_O="'+''.join(map(str,env(XO)))+'";\nconst KATA='+json.dumps(KATA,ensure_ascii=False)+';\n')
open('timing-vo.txt','w').write(f'TIMING VO - APJ, KATANYA (sesuai video final, {DUR:.2f} detik)\nmulai - selesai (detik) | siapa | kalimat\n\n'+'\n'.join(baris)+'\n')
print('durasi',DUR)
