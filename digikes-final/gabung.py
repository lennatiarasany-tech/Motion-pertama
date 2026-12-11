"""Gabung adegan 1-7 dengan crossfade + pasang VO per kalimat di awal tiap adegan.
Jalankan dari folder proyek: python3 digikes-final/gabung.py"""
import subprocess
F = ['digikes-peta/digikes-peta.mp4', 'digikes-adegan3/digikes-adegan3.mp4', 'digikes-adegan4/digikes-adegan4.mp4',
     'digikes-adegan5/digikes-adegan5.mp4', 'digikes-adegan6/digikes-adegan6.mp4', 'digikes-adegan7/B/B.mp4']
D = [21.0, 21.3, 13.6, 10.4, 7.0, 10.0]   # durasi tiap file
X = .8                                     # lama transisi
TRANS = ['circleopen', 'smoothup', 'smoothleft', 'zoomin', 'fadewhite']   # 2->3, 3->4, 4->5, 5->6, 6->7
MULAI = [0]
for d in D[:-1]: MULAI.append(MULAI[-1] + d - X)
TOTAL = MULAI[-1] + D[-1]
A2 = 10.6   # adegan 2 mulai di dalam file adegan 1
# potongan VO: [awal, akhir di file VO, waktu tempel di video]
VO = [(0.00, 9.55, 0.30),                          # 2026 ... memilih tumbuh bersama Digikes
      (9.55, 12.38, A2 + .6 - .17),                # Semua mitra sudah merasakan kemudahannya
      (12.38, 18.65, MULAI[1] + .6 - .30),         # Sepanjang tahun ini ... regulasi
      (18.65, 22.00, MULAI[2] + .2 - .15),         # karena kepuasan mitra selalu jadi prioritas kami
      (22.00, 27.88, MULAI[3] + .2 - .23),         # Kami tidak hanya memberi sistem ... bertumbuh
      (27.88, 33.30, MULAI[4] + .3 - .17),         # Dan kini ... untuk semua bisnis kesehatan
      (33.30, 41.41, MULAI[5] + .2 - .18)]         # 2027 ... partner cerdas untuk bisnismu
a = ['ffmpeg', '-y', '-loglevel', 'error']
for f in F: a += ['-i', f]
a += ['-i', 'digikes-final/vo-full.mp3']
vi = len(F); fl = []; prev = '0:v'
for i in range(1, len(F)):
    fl.append(f'[{prev}][{i}:v]xfade=transition={TRANS[i - 1]}:duration={X}:offset={MULAI[i]:.3f}[v{i}]'); prev = f'v{i}'
fl.append(f'[{prev}]format=yuv420p[v]')
# poles suara: buang dengung bawah, kurangi 'boomy', tambah kejernihan, kompresi halus, volume standar siaran
fl.append(f'[{vi}:a]highpass=f=80,equalizer=f=250:t=q:w=1:g=-2.5,equalizer=f=3500:t=q:w=1.2:g=2,equalizer=f=9000:t=q:w=1:g=1,'
          f'acompressor=threshold=-20dB:ratio=3:attack=8:release=150:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=44100,asplit={len(VO)}' + ''.join(f'[s{j}]' for j in range(len(VO))))
for j, (s, e, at) in enumerate(VO):
    fl.append(f'[s{j}]atrim={s}:{e},asetpts=PTS-STARTPTS,afade=t=in:d=.03,afade=t=out:st={e - s - .05:.3f}:d=.05,adelay={int(at * 1000)}:all=1[a{j}]')
fl.append(''.join(f'[a{j}]' for j in range(len(VO))) + f'amix=inputs={len(VO)}:normalize=0,apad,atrim=0:{TOTAL:.3f}[a]')
a += ['-filter_complex', ';'.join(fl), '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
      '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', 'digikes-final/digikes-full.mp4']
subprocess.run(a, check=True)
print('adegan mulai:', [round(m, 2) for m in MULAI], 'total', round(TOTAL, 2))
for s, e, at in VO: print(f'VO {s:5.2f}-{e:5.2f} -> {at:6.2f}..{at + e - s:6.2f}')
