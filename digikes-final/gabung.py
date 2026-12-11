"""Gabung adegan 1-7 dengan transisi "zoom tembus layar" + VO per kalimat.
Adegan lama memperbesar ke layar aplikasinya, adegan baru keluar memperkecil dari layar aplikasinya.
Jalankan dari folder proyek: python3 digikes-final/gabung.py   (butuh: pip install opencv-python-headless)"""
import subprocess, sys, numpy as np, cv2
PAKAI_MUSIK = '--musik' in sys.argv     # musik.py / sfx.py: sementara tidak dipakai
W, H, FPS = 1080, 1920, 30
F = ['digikes-peta/digikes-peta.mp4', 'digikes-adegan3/digikes-adegan3.mp4', 'digikes-adegan4/digikes-adegan4.mp4',
     'digikes-adegan5/digikes-adegan5.mp4', 'digikes-adegan6/digikes-adegan6.mp4', 'digikes-adegan7/B/B.mp4']
D = [float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout) for f in F]
X = .9; N = round(X * FPS)                 # lama transisi
# transisi ke adegan berikutnya: [jenis, titik zoom adegan lama, titik zoom adegan baru]
TR = [['fade', None, None],                              # 2 -> 3: awal adegan 3 sudah memudar dari testimoni
      ['zoom', (545, 1330), (540, 1290)],                # layar laptop -> layar HP
      ['zoom', (540, 1240), (540, 970)],                 # layar HP -> jendela kelas online
      ['zoom', (540, 980), (540, 1060)],                 # jendela kelas online -> logo Digikes
      ['zoom', (540, 1060), (540, 1000)]]                # logo Digikes -> tunas
ZM = 3.2                                                  # perbesaran puncak
MULAI = [0]
for d in D[:-1]: MULAI.append(MULAI[-1] + d - X)
TOTAL = MULAI[-1] + D[-1]
A2 = 10.6
VO = [(0.00, 9.60, 0.30, 'vo1'), (9.55, 12.38, A2 + .6 - .17), (12.38, 18.65, MULAI[1] + .6 - .30), (18.65, 22.00, MULAI[2] + .2 - .15),
      (22.00, 27.88, MULAI[3] + .2 - .23), (27.88, 33.30, MULAI[4] + .3 - .17), (33.30, 41.41, MULAI[5] + .2 - .18),
      (9.60, 13.48, MULAI[5] + 8.4 + .6 - .16, 'vo1')]   # CTA: Konsultasi gratis sekarang, kunjungi digikes.id

ss = lambda a, b, x: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, (x - a) / (b - a))))
def zoom(img, p, s, ke):   # perbesar s kali di titik p, sambil menggeser p ke titik 'ke'
    M = np.float32([[s, 0, ke[0] - s * p[0]], [0, s, ke[1] - s * p[1]]])
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
def zoomBlur(img, p, s, ke, kuat):   # blur gerak zoom: rata-rata beberapa skala berdekatan
    if kuat < .02: return zoom(img, p, s, ke)
    acc = np.zeros((H, W, 3), np.float32)
    n = 9
    for j in range(n): acc += zoom(img, p, s * (1 + kuat * .028 * j), ke).astype(np.float32)
    return (acc / n).astype(np.uint8)
def transisi(A, B, tr):
    jenis, pa, pb = tr; out = []
    for f in range(N):
        u = (f + .5) / N
        if jenis == 'fade': out.append(cv2.addWeighted(A[f], 1 - ss(0, 1, u), B[f], ss(0, 1, u), 0)); continue
        c = (W / 2, H / 2)
        ea = ss(0, .62, u) ** 1.4; sa = 1 + (ZM - 1) * ea; ka = (pa[0] + (c[0] - pa[0]) * ea, pa[1] + (c[1] - pa[1]) * ea)
        eb = 1 - ss(.38, 1, u); sb = 1 + (ZM - 1) * eb ** 1.4; kb = (pb[0] + (c[0] - pb[0]) * eb, pb[1] + (c[1] - pb[1]) * eb)
        bl = np.sin(np.pi * u)
        ia = zoomBlur(A[f], pa, sa, ka, bl) if u < .7 else None
        ib = zoomBlur(B[f], pb, sb, kb, bl) if u > .3 else None
        m = ss(.38, .62, u)
        out.append(ia if ib is None else ib if ia is None else cv2.addWeighted(ia, 1 - m, ib, m, 0))
    return out

def baca(path):
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], stdout=subprocess.PIPE)
    while True:
        b = p.stdout.read(W * H * 3)
        if len(b) < W * H * 3: break
        yield np.frombuffer(b, np.uint8).reshape(H, W, 3)
    p.wait()

# 1) audio: VO dipoles dulu jadi satu file, lalu ditempel per kalimat (tanpa asplit: bisa macet)
POLES = ('highpass=f=80,equalizer=f=250:t=q:w=1:g=-2.5,equalizer=f=3500:t=q:w=1.2:g=2,equalizer=f=9000:t=q:w=1:g=1,'
         'acompressor=threshold=-20dB:ratio=3:attack=8:release=150:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=44100')
for src, dst in [('digikes-final/vo-full.mp3', 'digikes-final/.vo-poles.wav'), ('digikes-final/vo-adegan1.mp3', 'digikes-final/.vo1-poles.wav')]:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', POLES, dst], check=True)
VO = [(v[0], v[1], v[2], '.vo1-poles.wav' if len(v) > 3 else '.vo-poles.wav') for v in VO]
a = ['ffmpeg', '-y', '-loglevel', 'error']; fl = []
for j, (s, e, at, sumber) in enumerate(VO):
    a += ['-ss', f'{s}', '-t', f'{e - s}', '-i', 'digikes-final/' + sumber]
    fl.append(f'[{j}:a]afade=t=in:d=0.03,afade=t=out:st={e - s - .05:.3f}:d=0.05,adelay={int(at * 1000)}:all=1[a{j}]')
fl.append(''.join(f'[a{j}]' for j in range(len(VO))) + f'amix=inputs={len(VO)}:normalize=0:duration=longest,apad=whole_dur={TOTAL:.3f}[a]')
subprocess.run(a + ['-filter_complex', ';'.join(fl), '-map', '[a]', 'digikes-final/.vo-tempel.wav'], check=True)
# musik latar & efek suara hanya kalau diminta (--musik); bawaan: VO saja
if PAKAI_MUSIK:
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'digikes-final/.vo-tempel.wav', '-i', 'digikes-final/musik.wav', '-i', 'digikes-final/sfx.wav',
                    '-filter_complex', '[1:a]volume=-7dB[m];[0:a]asplit=2[v1][v2];[m][v1]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=450[md];'
                    '[2:a]volume=-11dB[fx];[md][v2][fx]amix=inputs=3:normalize=0:duration=first,alimiter=limit=0.9[a]', '-map', '[a]', 'digikes-final/.audio.wav'], check=True)
else:
    import shutil; shutil.copy('digikes-final/.vo-tempel.wav', 'digikes-final/.audio.wav')
import sys
if '--audio-saja' in sys.argv:   # ganti audio di video yang sudah ada, tanpa render ulang gambar
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', 'digikes-final/digikes-full.mp4', '-i', 'digikes-final/.audio.wav', '-map', '0:v', '-map', '1:a',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', 'digikes-final/.full-baru.mp4'], check=True)
    import os; os.replace('digikes-final/.full-baru.mp4', 'digikes-final/digikes-full.mp4'); print('audio diganti'); sys.exit()
# 2) video: alirkan frame tiap adegan, transisi dirakit di sambungan
enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                        '-i', 'digikes-final/.audio.wav', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-pix_fmt', 'yuv420p',
                        '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', 'digikes-final/digikes-full.mp4'], stdin=subprocess.PIPE)
ekor = None; ditulis = 0
for i, path in enumerate(F):
    n = round(D[i] * FPS); kepala = []
    for k, fr in enumerate(baca(path)):
        if k >= n: break
        if i > 0 and k < N:
            kepala.append(fr)
            if len(kepala) == N:
                for t in transisi(ekor, kepala, TR[i - 1]): enc.stdin.write(t.tobytes()); ditulis += 1
            continue
        if i < len(F) - 1 and k >= n - N:
            ekor = (ekor if ekor is not None and k > n - N else []) if False else ekor
            if k == n - N: ekor = []
            ekor.append(fr); continue
        enc.stdin.write(fr.tobytes()); ditulis += 1
enc.stdin.close(); enc.wait()
print('frame', ditulis, '=', round(ditulis / FPS, 2), 'dtk; adegan mulai', [round(m, 2) for m in MULAI])
