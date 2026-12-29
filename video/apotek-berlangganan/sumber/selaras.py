import librosa,numpy as np,subprocess,sys,json,os
S=sys.argv[1];sr=16000;hop=160
y,_=librosa.load('assets/audio/vo-penuh.mp3',sr=sr)
K=[(0,1.42,"Kenapa harus berlangganan"),(1.76,4.55,"Supaya mitra kami nggak perlu bayar mahal di awal"),
(4.76,6.64,"Dan nggak takut rugi jutaan rupiah"),(7.05,9.52,"Udah bayar eh aplikasinya lemot"),(9.74,10.99,"malah eror"),
(11.32,16.93,"Mitra bisa coba dari paket paling murahnya bulanan atau tahunan"),(17.21,21.36,"Cocok lanjut langganan nggak cocok bisa berhenti tanpa merasa rugi"),
(21.60,25.90,"Berlangganan juga jadi kunci apotek digital buat selalu kasih pelayanan terbaik"),(26.21,31.68,"Fitur makin lengkap migrasi data sampai tim saport semua tanpa biaya tambahan"),
(31.93,36.62,"Dua ribu lebih apotek di seluruh indonesia sudah berlangganan dan bertumbuh bersama"),
(36.89,40.15,"Berlangganan apotek digital nggak takut rugi"),(40.40,44.0,"Coba dulu fri traielnya sekarang kunjungi apotekdigital dot kom")]
def F(x):
    m=librosa.feature.mfcc(y=x,sr=sr,n_mfcc=13,hop_length=hop,n_fft=400);d=librosa.feature.delta(m,width=5)
    z=np.vstack([m[1:],d[1:]*2]);e=librosa.feature.rms(y=x,hop_length=hop,frame_length=400);z=np.vstack([z,np.log(e+1e-4)*1.0])
    return (z-z.mean(1,keepdims=True))/(z.std(1,keepdims=True)+1e-6)
for a,b,t in K:
    ps=[];w=t.split()
    for i,k in enumerate(w):
        subprocess.run(['espeak-ng','-v','id','-s','170','-p','35','-w',S+'/w.wav',k],check=True);x,_=librosa.load(S+'/w.wav',sr=sr);x,_=librosa.effects.trim(x,top_db=35);ps.append(x)
    r=np.concatenate(ps);c=np.cumsum([0]+[len(x) for x in ps])/hop
    s=y[int(a*sr):int(b*sr)];A,B=F(r),F(s);D,p=librosa.sequence.dtw(A,B,metric='cosine',step_sizes_sigma=np.array([[1,1],[1,2],[2,1],[1,3],[3,1]]),weights_mul=np.array([1,1.2,1.2,1.6,1.6])) if .34<A.shape[1]/B.shape[1]<2.9 else librosa.sequence.dtw(A,B,metric='cosine')
    p=p[::-1];g=lambda f:a+np.interp(f,p[:,0],p[:,1])*hop/sr
    print(' '.join(f'{k}@{g(c[i]):.2f}' for i,k in enumerate(w)),f'| biaya {D[-1,-1]/len(p):.2f}')
