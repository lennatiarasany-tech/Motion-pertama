"""Musik latar + SFX sintetis (bebas lisensi) untuk Sidak Dinkes.
Hasil: assets/audio/musik.wav, assets/audio/sfx.wav, assets/audio/campuran.wav (musik+sfx, tanpa VO).
Jalankan: python3 buat_audio.py
"""
import numpy as np, wave, pathlib

SR = 44100
DUR = 54.45
N = int(SR * DUR)
OUT = pathlib.Path(__file__).parent / 'assets' / 'audio'
OUT.mkdir(parents=True, exist_ok=True)
rs = np.random.default_rng(7)


def t_(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.005, r=0.1):
    e = np.ones(n)
    na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na)
    e[-nr:] *= np.linspace(1, 0, nr)
    return e


def lowpass(x, k):  # filter satu kutub sederhana, k 0..1 (kecil = lebih gelap)
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x):
        acc += k * (v - acc); y[i] = acc
    return y


def lp_fast(x, width):  # rata-rata bergerak (cepat)
    if width <= 1: return x
    c = np.cumsum(np.insert(x, 0, 0))
    y = (c[width:] - c[:-width]) / width
    return np.concatenate([y, np.zeros(len(x) - len(y))])


GESER = [14.15]   # semua kejadian mulai detik 9 digeser karena ada adegan "Dinkes minta data" + montase


def add(buf, sig, at, gain=1.0, pan=0.0):
    if at >= 9.0: at += GESER[0]
    i = int(at * SR)
    if i >= len(buf): return
    sig = sig[: len(buf) - i]
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    buf[i:i + len(sig), 0] += sig * gain * l * 1.41
    buf[i:i + len(sig), 1] += sig * gain * r * 1.41


# ---------------- SFX ----------------
def pop(f=900):
    t = t_(0.12); fr = f * (1 + 1.5 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35)


def ding(f=1320):
    t = t_(0.9)
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.01 * t) + .2 * np.sin(2 * np.pi * f * 3 * t)) * np.exp(-t * 6) * env(len(t), .002, .05) * .6


def whoosh(d=0.45, naik=True):
    t = t_(d); n = rs.standard_normal(len(t))
    k = np.linspace(.02, .25, len(t)) if naik else np.linspace(.25, .02, len(t))
    y = np.empty_like(n); acc = 0.0
    for i in range(len(n)):
        acc += k[i] * (n[i] - acc); y[i] = acc
    sh = np.sin(np.pi * np.linspace(0, 1, len(t))) ** 2
    return y * sh * 2.2


def hit():
    t = t_(0.6)
    return (np.sin(2 * np.pi * 55 * t * (1 + .5 * np.exp(-t * 20))) * np.exp(-t * 6) + .3 * rs.standard_normal(len(t)) * np.exp(-t * 30)) * .9


def detak():
    t = t_(0.5)
    b = lambda d: np.sin(2 * np.pi * 50 * t) * np.exp(-((t - d) ** 2) / .0008) * (t >= d - .05)
    return (b(.03) + .7 * b(.22)) * .9


def langkah():
    t = t_(0.09)
    return lp_fast(rs.standard_normal(len(t)), 12) * np.exp(-t * 60) * 2.5 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 50) * .4


def tumbuk():
    t = t_(0.18)
    return lp_fast(rs.standard_normal(len(t)), 4) * np.exp(-t * 25) * .7


def bel_pintu():
    return np.concatenate([ding(1046) [:int(.45 * SR)], ding(784)]) * .9


def ketik():
    t = t_(0.035)
    return rs.standard_normal(len(t)) * np.exp(-t * 200) * .5 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .2


def klik():
    t = t_(0.05)
    return (rs.standard_normal(len(t)) * .6 + np.sin(2 * np.pi * 1800 * t)) * np.exp(-t * 120) * .6


def rewind(d=1.0):
    t = t_(d)
    f = 300 + 900 * (t / d) + 120 * np.sin(2 * np.pi * 9 * t)
    s = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * .15
    s += lp_fast(rs.standard_normal(len(t)), 3) * .25
    return s * env(len(t), .05, .1)


def kilau():
    out = np.zeros(int(.8 * SR))
    for i, f in enumerate([1568, 2093, 2637, 3136]):
        d = ding(f)[: int(.6 * SR)] * .35
        j = int(i * .06 * SR); out[j:j + len(d)] += d[: len(out) - j]
    return out


def ramai(d):
    t = t_(d); n = lp_fast(rs.standard_normal(len(t)), 40)
    am = .6 + .4 * np.sin(2 * np.pi * .7 * t) * np.sin(2 * np.pi * 1.9 * t)
    return n * am * 6 * env(len(t), .3, .6)


sfx = np.zeros((N, 2))
# Adegan 1–2
add(sfx, ramai(4.2), 0, .35)
for i in range(5): add(sfx, tumbuk(), .05 + i * .19, .35, .2)
for i in range(4): add(sfx, langkah(), .3 + i * .21, .5, -.5 + i * .12)
add(sfx, pop(), 1.05, .35)
add(sfx, hit(), 2.0, .55); add(sfx, whoosh(.35), 1.75, .35)
add(sfx, klik(), 2.15, .4, .2)  # alu jatuh
add(sfx, pop(700), 2.3, .3)
# Adegan 3
add(sfx, bel_pintu(), 3.95, .35)
for i in range(4): add(sfx, langkah(), 4.1 + i * .32, .25)
GESER[0] = 0
t = 4.4
while t < 23.0:
    add(sfx, detak(), t, .7); t += 1 / (1.3 if t < 9.3 else 1.5)
# Adegan 3b: Dinkes minta data + montase bukti masalah (9.3–15.5)
def buzz():
    tt = t_(.32); f = np.where(tt < .14, 180, 140)
    return np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * env(len(tt), .005, .05) * (tt < .13) + np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * (tt > .17) * env(len(tt), .005, .05) * .9
def kertas(d):
    tt = t_(d); n = rs.standard_normal(len(tt)); n = n - lp_fast(n, 3)
    return n * (np.abs(np.sin(2 * np.pi * 7 * tt)) ** 3) * env(len(tt), .02, .2) * .9
add(sfx, pop(950), 9.35, .3); add(sfx, pop(800), 11.95, .3)
for a, b in [(14.2, 15.8), (15.8, 17.75), (17.75, 20.15)]:
    add(sfx, whoosh(.3), a - .2, .45)
    add(sfx, buzz(), b - .6, .35)
add(sfx, kertas(.6), 14.3, .3); add(sfx, kertas(1.4), 15.85, .55)
# Dinkes mencatat: goresan pena
for i in range(9):
    tt = t_(.12); n = rs.standard_normal(len(tt)); add(sfx, (n - lp_fast(n, 2)) * np.exp(-tt * 18) * .5, 20.35 + i * .26 + (i % 2) * .05, .25, .3)
GESER[0] = 14.15
for a in [4.6, 6.1, 7.6]: add(sfx, pop(1000), a, .3)
add(sfx, pop(600), 7.9, .3)
# Rewind
add(sfx, rewind(1.05), 9.0, .45)
add(sfx, whoosh(.5), 9.95, .5)
add(sfx, kilau(), 10.45, .3)
# Adegan 5 (12.9–16.9)
add(sfx, whoosh(.55), 12.9, .25, -.3)
add(sfx, whoosh(.6), 13.95, .4)
add(sfx, pop(1100), 15.3, .3); add(sfx, ding(1568), 16.05, .3)
# Adegan 6 (16.9–20.9)
add(sfx, whoosh(.4), 16.75, .4)
add(sfx, whoosh(.6), 17.25, .3)
for i in range(11): add(sfx, ketik(), 18.0 + i * .065 + (i % 3) * .01, .5)
add(sfx, pop(950), 18.9, .3); add(sfx, pop(1150), 19.35, .3); add(sfx, ding(1760), 19.75, .25)
# Adegan 7 (20.9–23.9)
add(sfx, whoosh(.4), 20.75, .4)
add(sfx, pop(850), 22.05, .3)
for i in range(3): add(sfx, ding(1320 + i * 220), 22.35 + i * .3, .2)
# Adegan 8 (23.9–32.0)
add(sfx, whoosh(.4), 23.75, .4)
add(sfx, pop(800), 24.1, .28); add(sfx, pop(950), 25.3, .28)
add(sfx, whoosh(.45, False), 25.7, .25)
add(sfx, whoosh(.7), 26.45, .35)
add(sfx, ding(1568), 30.3, .25); add(sfx, ding(1760), 30.7, .25)
add(sfx, whoosh(.5), 31.65, .4)
# CTA (32.0–40.3)
add(sfx, kilau(), 32.05, .35)
add(sfx, pop(900), 32.3, .3); add(sfx, pop(1000), 32.75, .25)
add(sfx, ding(1568), 34.8, .25); add(sfx, ding(1760), 36.0, .25)
add(sfx, pop(1200), 38.2, .3)
add(sfx, klik(), 39.52, .6)
add(sfx, kilau(), 39.6, .3)

# ---------------- MUSIK ----------------
mus = np.zeros((N, 2))
# bagian tegang 0–9 dtk: dengung rendah + denting jam
t = t_(23.4)
dr = (np.sin(2 * np.pi * 55 * t) + .6 * np.sin(2 * np.pi * 82.4 * t) + .3 * np.sin(2 * np.pi * 110 * t * (1 + .002 * np.sin(2 * np.pi * .3 * t))))
dr *= (.55 + .45 * np.sin(2 * np.pi * .25 * t)) * env(len(t), 1.0, .4) * np.clip((t - .1) / 3, 0, 1) ** .5
add(mus, dr, 0, .22)
GESER[0] = 0
for i in range(46):
    tt = t_(.05); add(mus, np.sin(2 * np.pi * 2000 * tt) * np.exp(-tt * 90), .25 + i * .5, .06, .4 if i % 2 else -.4)
GESER[0] = 14.15
# pita berhenti saat rewind (dengung turun nada)
tt = t_(.5); add(mus, np.sin(2 * np.pi * np.cumsum(110 * (1 - tt / .5 * .8)) / SR) * env(len(tt), .01, .2), 9.0, .15)


def pluck(f, d=.9):
    p = int(SR / f); buf = rs.uniform(-1, 1, p); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % p]
        buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * env(len(out), .002, .15)


# bagian cerah 10,5–35 dtk: 104 bpm, C – G – Am – F, petikan + bas + shaker
BPM = 104; beat = 60 / BPM; start = 24.65
GESER[0] = 0
akor = [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]]
bas = [65.4, 49.0, 55.0, 43.7]
pola = [0, 1, 2, 1, 0, 2, 1, 2]
cache = {}
bar = 0; tb = start
while tb < DUR - .2:
    ak = akor[bar % 4]
    for j, idx in enumerate(pola):
        f = ak[idx] * (2 if j in (2, 6) else 1)
        key = round(f, 1)
        if key not in cache: cache[key] = pluck(f)
        add(mus, cache[key], tb + j * beat / 2, .16, -.3 if j % 2 else .3)
    tt = t_(beat * 4)
    b = np.sin(2 * np.pi * bas[bar % 4] * 2 * tt) * np.exp(-tt * 1.2) * env(len(tt), .01, .2)
    add(mus, b, tb, .28)
    for j in range(8):
        sh = rs.standard_normal(int(.06 * SR)) * np.exp(-np.arange(int(.06 * SR)) / SR * 70)
        add(mus, sh - lp_fast(sh, 6), tb + j * beat / 2, .05 if j % 2 else .03, .5)
    bar += 1; tb += beat * 4
# fade akhir
fade = np.ones(N); nf = int(1.5 * SR); fade[-nf:] = np.linspace(1, 0, nf)
mus *= fade[:, None]


def tulis(nama, x, target):
    x = x / (np.max(np.abs(x)) + 1e-9) * target
    with wave.open(str(OUT / nama), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    return x


m = tulis('musik.wav', mus, .30)   # musik rendah supaya VO tetap jelas
s = tulis('sfx.wav', sfx, .55)
tulis('campuran.wav', m + s, .62)
print('audio ->', OUT)
