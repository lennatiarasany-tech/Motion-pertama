"""Efek suara pendukung Digikes (disintesis sendiri, bebas royalti) -> digikes-final/sfx.wav
Waktu tiap efek = awal adegan di video full + waktu animasi di scene.html masing-masing.
Jalankan dari folder proyek: python3 digikes-final/sfx.py"""
import numpy as np, wave
SR = 44100; TOTAL = 78.8
M = [0, 20.1, 40.5, 53.2, 62.7, 68.8]     # awal adegan 1/2, 3, 4, 5, 6, 7 (sama dengan gabung.py)
A2 = 10.6; X = .9
n = int(TOTAL * SR); L = np.zeros(n); R = np.zeros(n)
rng = np.random.default_rng(11)
T = lambda d: np.arange(int(d * SR)) / SR
def taruh(sig, t, g=1.0, pan=0.0):
    i = int(t * SR); j = min(n, i + len(sig))
    if j <= i or i < 0: return
    s = sig[:j - i] * g; L[i:j] += s * np.sqrt((1 - pan) / 2); R[i:j] += s * np.sqrt((1 + pan) / 2)
def lowpass(x, a):   # satu kutub; a bisa array (sapuan)
    y = np.zeros_like(x); v = 0.0; a = np.broadcast_to(a, x.shape)
    for k in range(len(x)): v += a[k] * (x[k] - v); y[k] = v
    return y
def pop(f0=820):          # balon chat / kartu muncul
    t = T(.12); f = f0 * (1 - .45 * (1 - np.exp(-t / .018))); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .035) * np.minimum(1, t / .002)
def tik(f0=2600):         # klik rol angka
    t = T(.03); return (np.sin(2 * np.pi * f0 * t) * .6 + rng.standard_normal(len(t)) * .4) * np.exp(-t / .004)
def denting(f0=1046.5, d=1.6):   # bel lembut
    t = T(d); s = sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t / (d * .35 / r ** .5)) for r, a in [(1, 1), (2.0, .35), (3.01, .18), (4.2, .08)])
    return s * np.minimum(1, t / .003)
def whoosh(d=.7, naik=True):
    t = T(d); u = t / d; env = np.sin(np.pi * u) ** 2
    a = (.02 + .25 * (u if naik else 1 - u)) ; x = rng.standard_normal(len(t))
    return (lowpass(x, a) - lowpass(x, a * .15)) * env * 3
def sapu(d=.28):          # sapuan sorot / stabilo
    t = T(d); u = t / d; x = rng.standard_normal(len(t)); return (lowpass(x, .35) - lowpass(x, .08)) * np.sin(np.pi * u) * (u ** .5) * 1.5
def hentak():             # impact lembut
    t = T(.9); f = 45 + 60 * np.exp(-t / .05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .3) + lowpass(rng.standard_normal(len(t)), .12) * np.exp(-t / .06) * .8
def plop():
    t = T(.18); f = 420 * np.exp(-t / .05) + 140; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .05) * np.minimum(1, t / .002)
def kilau(d=1.2):         # taburan kilau kecil
    t = T(d); s = np.zeros(len(t))
    for _ in range(14):
        i = rng.integers(0, len(t) - 4000); f = rng.uniform(2500, 4800); tt = T(.09)
        s[i:i + len(tt)] += np.sin(2 * np.pi * f * tt) * np.exp(-tt / .025) * rng.uniform(.3, 1)
    return s * np.sin(np.pi * t / d)

# ---- adegan 1: peta ----
taruh(hentak(), .05, .55); taruh(whoosh(.8), 0, .25)
taruh(kilau(3.5), 2.4, .18)                                  # titik apotek menyala
for k, t in enumerate(np.linspace(2.35, 4.1, 14)): taruh(tik(3000), t, .05)   # angka menghitung
taruh(denting(1318.5, 1.2), 4.15, .22)                       # 2.000+
taruh(pop(700), 4.55, .3)                                    # & puluhan PBF
taruh(pop(900), 5.4, .18)                                    # di seluruh Indonesia
taruh(whoosh(.6), 8.55, .25); taruh(hentak(), 8.95, .45); taruh(denting(1046.5, 2), 8.97, .2)   # DIGIKES
# ---- adegan 2: testimoni ----
taruh(whoosh(.8), A2 - .3, .3)
taruh(pop(760), A2 + .6, .3); taruh(pop(880), A2 + 1.3, .26)
taruh(sapu(), A2 + 1.95, .35); taruh(denting(1568, 1.3), A2 + 2.25, .2)
# ---- adegan 3: fitur ----
s = M[1]; D = 1.0; F0 = D + 1.7
taruh(whoosh(.6), s - .1, .22)                                # dari testimoni
taruh(whoosh(.9), s + D, .25); taruh(pop(700), s + D + .2, .26); taruh(sapu(), s + D + .6, .3)
for i in range(8):
    a = s + F0 + i * 2.0
    taruh(whoosh(.35, False), a, .14, pan=.3); taruh(pop(780 + 40 * (i % 4)), a + .3, .3, pan=(-.3 if i % 2 else .3))
# ---- adegan 4: ulasan Play Store ----
s = M[2]; M0 = 3.3
taruh(whoosh(X, True), s - X * .5, .3)                        # transisi zoom
taruh(pop(720), s + .15, .26); taruh(sapu(), s + .85, .3)
taruh(pop(820), s + 1.0, .32); taruh(denting(1318.5, 1), s + 2.2, .16)   # kartu rating 4,9
for i in range(5):
    a = s + M0 + i * 1.8
    taruh(sapu(.25), a + .55, .22); taruh(pop(860 + 30 * i), a + .75, .38, pan=(.35 if i % 2 else -.35))   # balon testimoni
# ---- adegan 5: event ----
s = M[3]
taruh(whoosh(X, True), s - X * .5, .3)
taruh(pop(720), s + .15, .26); taruh(pop(820), s + .45, .26); taruh(sapu(), s + .85, .3)
for i in range(4): taruh(whoosh(.45), s + 2.3 + i * 1.7, .16); taruh(pop(900), s + 2.6 + i * 1.7, .22)
# ---- adegan 6: ekosistem ----
s = M[4]
taruh(whoosh(X, True), s - X * .5, .3)
for i in range(4): taruh(tik(1800), s + .55 + i * .07, .12)
taruh(denting(1046.5, 1.6), s + .8, .22)
for i in range(4): taruh(pop(640 + 60 * i), s + 1.25 + i * .1, .32, pan=[0, .4, 0, -.4][i])
for i in range(8): taruh(pop(1100 + 40 * i), s + 2.0 + i * .1, .14, pan=(.4 if i < 4 else -.4))
taruh(pop(760), s + 2.6, .26); taruh(sapu(), s + 3.2, .3)
# ---- adegan 7: 2027 tunas ----
s = M[5]
taruh(whoosh(X, True), s - X * .5, .3)
ts = s + .05; jeda = .035
while ts < s + 1.4: taruh(tik(2400), ts, .1); ts += jeda; jeda *= 1.12   # rol angka melambat
taruh(hentak(), s + 1.41, .35); taruh(denting(1318.5, 1.4), s + 1.45, .2)
taruh(plop(), s + .62, .45)                                   # biji jatuh
taruh(whoosh(1.0, True), s + .8, .18)                         # batang tumbuh
taruh(whoosh(1.4, True), s + .9, .12, pan=-.3); taruh(whoosh(1.4, True), s + 1.25, .12, pan=.3)   # gedung naik
taruh(denting(1046.5, 2), s + 1.85, .2); taruh(denting(1568, 2), s + 2.0, .16); taruh(kilau(2), s + 1.9, .2)   # logo mekar
for i in range(8): taruh(pop(1000 + 50 * i), s + 1.9 + i * .12, .1, pan=(i % 2) * .6 - .3)  # papan nama
taruh(pop(760), s + 2.5, .26); taruh(sapu(), s + 2.9, .3)

pk = max(np.abs(L).max(), np.abs(R).max()); L, R = L / pk * .9, R / pk * .9
x = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open('digikes-final/sfx.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(x.tobytes())
print('sfx.wav siap')
