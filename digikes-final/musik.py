"""Musik latar Digikes (dibuat sendiri dengan sintesis, bebas royalti).
Corporate lembut 100 bpm, akor Cmaj9 - Am7 - Fmaj7 - G6, bagian mengikuti adegan.
Jalankan dari folder proyek: python3 digikes-final/musik.py  -> digikes-final/musik.wav"""
import numpy as np, wave
SR = 44100; BPM = 100; KETUK = 60 / BPM; BIRAMA = 4 * KETUK
TOTAL = 78.8
ADEGAN = [0, 20.1, 40.5, 53.2, 62.7, 68.8, TOTAL]      # awal tiap adegan di video full
n = int(TOTAL * SR); L = np.zeros(n); R = np.zeros(n)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
AKOR = [[48, 55, 59, 62, 64], [45, 52, 55, 60, 64], [41, 48, 52, 55, 60], [43, 50, 55, 59, 64]]   # Cmaj9, Am7, Fmaj7, G6
AKAR = [36, 33, 29, 31]
def ss(a, b, x): u = np.clip((x - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)
def taruh(sig, t, pan=0, g=1.0):
    i = int(t * SR); j = min(n, i + len(sig))
    if j <= i: return
    s = sig[:j - i] * g; L[i:j] += s * np.sqrt((1 - pan) / 2); R[i:j] += s * np.sqrt((1 + pan) / 2)
def energi(t):   # 0..1 per bagian
    if t < ADEGAN[1]: return .25 + .2 * ss(9, 12, t)
    if t < ADEGAN[4]: return .7
    if t < ADEGAN[5]: return .55 + .35 * ss(ADEGAN[4], ADEGAN[5], t)
    return 1.0
# pad: aditif lembut, satu akor per birama, crossfade antar birama
nb = int(np.ceil(TOTAL / BIRAMA)) + 1
for b in range(nb):
    t0 = b * BIRAMA; dur = BIRAMA + 1.2; tt = np.arange(int(dur * SR)) / SR
    env = ss(0, .6, tt) * (1 - ss(BIRAMA, dur, tt))
    sig = np.zeros_like(tt)
    for m in AKOR[b % 4]:
        for h in range(1, 6):
            for det in (-.07, .07):
                sig += np.sin(2 * np.pi * hz(m + det) * h * tt + h * 1.3) / h ** 1.8
    taruh(sig * env * .018, t0, pan=0)
# arpeggio pluk 1/8, pola naik-turun dua oktaf
for k in range(int(TOTAL / (KETUK / 2))):
    t0 = k * KETUK / 2; b = int(t0 // BIRAMA) % 4; ak = AKOR[b] + [x + 12 for x in AKOR[b]]
    pola = [0, 2, 4, 6, 8, 6, 4, 2]; m = ak[pola[k % 8]] + 12
    tt = np.arange(int(.6 * SR)) / SR; env = np.exp(-tt / .16) * ss(0, .004, tt)
    sig = (np.sin(2 * np.pi * hz(m) * tt) + .25 * np.sin(4 * np.pi * hz(m) * tt)) * env
    e = energi(t0); g = .06 * (.35 + .65 * e) * (1 - ss(TOTAL - 1.2, TOTAL, t0))
    taruh(sig, t0, pan=.45 if k % 2 else -.45, g=g)
# bass & drum (mulai adegan 3)
for k in range(int(TOTAL / KETUK)):
    t0 = k * KETUK
    if t0 < ADEGAN[1] - BIRAMA or t0 > TOTAL - 2.2: continue
    e = energi(t0); b = int(t0 // BIRAMA) % 4; ketuk = k % 4
    tt = np.arange(int(.5 * SR)) / SR
    if ketuk in (0, 2):
        bass = np.sin(2 * np.pi * hz(AKAR[b]) * tt) * np.exp(-tt / .35) * ss(0, .01, tt)
        taruh(bass, t0, g=.12 * e)
    if t0 >= ADEGAN[1] and not (ADEGAN[4] <= t0 < ADEGAN[4] + 2 * BIRAMA and ketuk % 2):
        f = 50 + 70 * np.exp(-tt / .04); kick = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / .18)
        taruh(kick, t0, g=.16 * e)
    if t0 >= ADEGAN[1]:
        rng = np.random.default_rng(k); nz = rng.standard_normal(int(.08 * SR)); nz = np.diff(nz, prepend=0)
        taruh(nz * np.exp(-np.arange(len(nz)) / SR / .02), t0 + KETUK / 2, pan=.3, g=.012 * e)
# riser lembut menuju adegan 7
tt = np.arange(int((ADEGAN[5] - ADEGAN[4]) * SR)) / SR
nz = np.random.default_rng(5).standard_normal(len(tt)); nz = np.convolve(nz, np.ones(30) / 30, 'same')
taruh(nz * ss(0, len(tt) / SR, tt) ** 2 * .05, ADEGAN[4])
# akor akhir
tt = np.arange(int(3.5 * SR)) / SR; sig = np.zeros_like(tt)
for m in [48, 55, 60, 64, 67, 72]: sig += np.sin(2 * np.pi * hz(m) * tt) * np.exp(-tt / 1.4)
taruh(sig * .03, TOTAL - 3.4)
# gema (reverb) sederhana via FFT
ir = np.random.default_rng(9).standard_normal(int(1.8 * SR)) * np.exp(-np.arange(int(1.8 * SR)) / SR / .45); ir /= np.abs(ir).sum() / 6
N = 1 << int(np.ceil(np.log2(n + len(ir))))
FI = np.fft.rfft(ir, N)
L = L + .22 * np.fft.irfft(np.fft.rfft(L, N) * FI, N)[:n]; R = R + .22 * np.fft.irfft(np.fft.rfft(R, N) * FI, N)[:n]
# fade awal/akhir + normalisasi
tt = np.arange(n) / SR; f = ss(0, 1.5, tt) * (1 - ss(TOTAL - 1.8, TOTAL, tt)); L *= f; R *= f
pk = max(np.abs(L).max(), np.abs(R).max()); L, R = L / pk * .85, R / pk * .85
x = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open('digikes-final/musik.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())
print('musik.wav', TOTAL, 'dtk')
