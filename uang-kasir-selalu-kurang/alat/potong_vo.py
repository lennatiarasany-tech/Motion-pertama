"""Pecah file VO per karakter jadi segmen ucapan (berdasar jeda), lalu cocokkan ke baris naskah dengan DP jumlah huruf."""
import re, subprocess, json, sys
def segmen(f, n=-38, d=.25):
    o = subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af',f'silencedetect=n={n}dB:d={d}','-f','null','-'],capture_output=True,text=True).stderr
    dur = float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
    ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)',o)]; se=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',o)]
    segs=[]; a=0.0
    for s,e in zip(ss,se):
        if s>a+.05: segs.append([a,s])
        a=e
    if dur>a+.05: segs.append([a,dur])
    return segs
def baris(md, pref):
    txt=open(md).read()
    return [(m.group(1), re.sub(r'\[[^\]]*\]','',m.group(2)).strip()) for m in re.finditer(r'### ('+pref+r'-\d+)\.mp3.*?\n\n```\n(.*?)\n```',txt,re.S)]
def cocok(segs, lines):
    import math
    chars=[max(4,len(re.sub(r'[^\w]','',l))) for _,l in lines]
    speech=sum(b-a for a,b in segs); rate=speech/sum(chars)
    S,L=len(segs),len(lines); INF=1e18
    best=[[INF]*(S+1) for _ in range(L+1)]; prv=[[0]*(S+1) for _ in range(L+1)]; best[0][0]=0
    for i in range(1,L+1):
        exp=chars[i-1]*rate
        for j in range(i,S+1):
            for k in range(i-1,j):
                if best[i-1][k]>=INF: continue
                dur=segs[j-1][1]-segs[k][0]
                gap = (segs[j][0]-segs[j-1][1]) if j<S else 1.0
                c=best[i-1][k]+(dur-exp)**2/exp - .8*min(gap,1.0)
                if c<best[i][j]: best[i][j]=c; prv[i][j]=k
    out=[]; j=S
    for i in range(L,0,-1):
        k=prv[i][j]; out.append((lines[i-1][0],segs[k][0],segs[j-1][1],lines[i-1][1])); j=k
    return out[::-1]
if __name__=='__main__':
    f,pref=sys.argv[1],sys.argv[2]
    r=cocok(segmen(f),baris('naskah-suara.md',pref))
    for x in r: print(f'{x[0]}  {x[1]:6.2f}-{x[2]:6.2f} ({x[2]-x[1]:4.2f}s)  {x[3]}')
    json.dump(r,open(f'assets/audio/vo/{pref}.json','w'),indent=1)
