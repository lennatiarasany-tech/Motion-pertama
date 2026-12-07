#!/usr/bin/env python3
"""Musik latar + SFX sintetis + VO (Dhawa & Mahaputra) untuk 'Kamu nggak tahu siapa saya?'.
Hasil: assets/audio/musik.wav, sfx.wav, vo.wav, mix.wav (musik mengecil otomatis saat ada suara)."""
import subprocess
import numpy as np, wave, pathlib

SR = 44100
DUR = 83.6
N = int(SR * DUR)
rng = np.random.default_rng(7)
OUT = pathlib.Path(__file__).resolve().parent / 'assets' / 'audio'
OUT.mkdir(parents=True, exist_ok=True)


def db(x):
    return 10 ** (x / 20)


def note(n):  # MIDI -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def env(n, a=.005, d=.3, kurva=4.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-kurva * t / max(d, 1e-4))
    return e


# jangkar waktu (baru, lama) — SAMA dengan JANGKAR di scene.html: adegan diregangkan mengikuti VO
JANGKAR = [(0,0),(4.0,2.5),(6.2,4.0),(10.1,6.2),(13.8,8.0),(14.1,8.3),(15.6,9.0),(17.7,9.65),(18.9,10.1),(20.3,11.0),(20.5,11.1),(22.0,12.6),(24.1,13.8),(26.4,15.0),(28.3,16.9),(28.4,17.0),(31.9,19.3),(36.9,21.4),(37.45,21.95),(39.9,22.88),(40.05,23.05),(41.0,24.0),(41.3,24.3),(47.3,28.0),(47.5,28.2),(49.8,30.5),(54.9,33.6),(55.3,34.0),(55.6,34.3),(58.7,37.0),(63.8,41.0),(64.1,41.3),(65.9,43.0),(71.0,47.0),(76.6,53.0),(77.3,54.0),(83.6,57.0)]


def W(o):
    """waktu desain lama -> waktu video baru"""
    return float(np.interp(o, [b for a, b in JANGKAR], [a for a, b in JANGKAR]))


def K(n):
    """waktu video baru -> waktu desain lama"""
    return float(np.interp(n, [a for a, b in JANGKAR], [b for a, b in JANGKAR]))


WARP = [True]


def taruh(buf, sig, t0, g=1.0):
    if WARP[0]:
        t0 = W(t0)
    i = int(t0 * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[:j - i] * g


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lp_cepat(x, fc):  # low-pass satu kutub, vektor (lewat FFT sederhana)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / fc) ** 2)
    return np.fft.irfft(X, len(x))


def hp_cepat(x, fc):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= (f / fc) / np.sqrt(1 + (f / fc) ** 2)
    return np.fft.irfft(X, len(x))


def bp_cepat(x, f0, q=4):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= np.exp(-((f - f0) / (f0 / q)) ** 2)
    return np.fft.irfft(X, len(x))


# ---------------------------------------------------------------- instrumen
def pluck(freq, dur=.9, terang=.5):
    n = int(SR * dur)
    p = max(2, int(SR / freq))
    buf = rng.uniform(-1, 1, p)
    buf = lp_cepat(np.concatenate([buf] * 4), freq * 6)[:p] if terang < .5 else buf
    out = np.empty(n)
    for i in range(n):
        out[i] = buf[i % p]
        buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * env(n, .002, dur, 2.5)


def piano(freq, dur=2.0, g=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for k, a in [(1, 1), (2, .45), (3, .18), (4, .1), (5, .05)]:
        s += a * np.sin(2 * np.pi * freq * k * t * (1 + .0004 * k)) * np.exp(-t * (1.6 + k * .9))
    return s * np.minimum(1, t / .006) * g


def pad(freqs, dur, g=1.0):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for f in freqs:
        for det in (-.004, 0, .004):
            s += np.sin(2 * np.pi * f * (1 + det) * t + rng.uniform(0, 6))
    s /= len(freqs) * 3
    fade = np.minimum(1, np.minimum(t / .6, (dur - t) / .6))
    return lp_cepat(s, 1800) * np.clip(fade, 0, 1) * g


def bass(freq, dur):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * freq * t) + .3 * np.sin(4 * np.pi * freq * t)
    return s * env(n, .01, dur, 2.2)


def saw(freq, dur):
    n = int(SR * dur)
    t = np.arange(n) / SR
    return 2 * ((freq * t) % 1) - 1


def shaker(dur=.08):
    n = int(SR * dur)
    return hp_cepat(rng.uniform(-1, 1, n), 5000) * env(n, .004, dur, 5)


def kick(dur=.25):
    n = int(SR * dur)
    t = np.arange(n) / SR
    f = 50 + 90 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14)


# ---------------------------------------------------------------- musik
mus = np.zeros(N)


def bagian_santai(t0, t1):
    bpm = 100
    b = 60 / bpm
    prog = [[60, 64, 67, 72], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]]
    root = [48, 45, 41, 43]
    t = t0
    i = 0
    while t < t1:
        c = prog[(i // 8) % 4]
        if i % 8 == 0:
            taruh(mus, bass(note(root[(i // 8) % 4]), b * 4) * .5, t)
            taruh(mus, pad([note(x) for x in c[:3]], b * 8) * .25, t)
        taruh(mus, pluck(note(c[[0, 2, 1, 3, 2, 1, 3, 2][i % 8]] + 12), .7) * .35, t)
        if i % 2 == 1:
            taruh(mus, shaker() * .12, t)
        if i % 4 == 0:
            taruh(mus, kick() * .25, t)
        t += b / 2
        i += 1


def bagian_tegang(t0, t1, kuat=1.0, naik=True):
    n = int((t1 - t0) * SR)
    tt = np.arange(n) / SR
    drone = lp_cepat(saw(note(33), t1 - t0) * .6 + saw(note(33) * 1.006, t1 - t0) * .6, 300)
    drone += .4 * np.sin(2 * np.pi * note(45) * tt)
    gain = (0.5 + 0.5 * tt / (t1 - t0)) if naik else np.ones(n)
    taruh(mus, drone * .35 * gain * kuat * np.minimum(1, tt / .3), t0)
    b = 60 / 120 / 2
    t = t0
    i = 0
    nada = [57, 57, 60, 57, 56, 57, 63, 57]
    while t < t1 - .05:
        fr = note(nada[i % 8])
        st = lp_cepat(saw(fr, .14) + saw(fr * 1.01, .14), 1400) * env(int(.14 * SR), .003, .12, 3)
        g = (.18 + .2 * (t - t0) / (t1 - t0)) if naik else .16
        taruh(mus, st * g * kuat, t)
        if i % 4 == 0:
            taruh(mus, kick(.3) * .45 * kuat, t)
        if i % 2 == 1:
            taruh(mus, shaker(.05) * .1 * kuat, t)
        t += b
        i += 1


def bagian_lembut(t0, t1):
    b = 60 / 72
    prog = [[53, 57, 60, 65], [57, 60, 64, 69], [50, 53, 57, 62], [48, 52, 55, 60]]
    t, i = t0, 0
    while t < t1:
        c = prog[(i // 4) % 4]
        if i % 4 == 0:
            taruh(mus, pad([note(x) for x in c[:3]], b * 4) * .3, t)
            taruh(mus, piano(note(c[0] - 12), 3) * .35, t)
        taruh(mus, piano(note(c[[1, 2, 3, 2][i % 4]] + 12), 2.2) * .28, t)
        t += b
        i += 1


def bagian_hangat(t0, t1):
    bpm = 88
    b = 60 / bpm
    prog = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
    t, i = t0, 0
    while t < t1:
        c = prog[(i // 8) % 4]
        if i % 8 == 0:
            taruh(mus, pad([note(x) for x in c], b * 4) * .32, t)
            taruh(mus, bass(note(c[0] - 24), b * 4) * .45, t)
            taruh(mus, piano(note(c[0]), 3) * .3, t)
        taruh(mus, pluck(note(c[[0, 1, 2, 1][i % 4]] + 12), .8) * .26, t)
        if i % 8 in (3, 7):
            taruh(mus, piano(note(c[2] + 12), 2) * .2, t)
        if i % 2 == 1:
            taruh(mus, shaker() * .08, t)
        t += b / 2
        i += 1


def bagian(fn, t0, t1, fi=.3, fo=.4, *a, keras=False):
    global mus
    t0, t1 = W(t0), W(t1)
    WARP[0] = False
    simpan = mus
    mus = np.zeros(N)
    fn(t0, t1, *a)
    i0, i1 = int(t0 * SR), int(t1 * SR)
    seg = mus[i0:i1 + int(SR * 3)].copy()
    tt = np.arange(len(seg)) / SR
    durasi = t1 - t0
    g = np.clip(np.minimum(tt / max(fi, 1e-3), 1), 0, 1)
    if keras:
        g = g * (tt < durasi)
    else:
        g = g * np.clip((durasi - tt) / max(fo, 1e-3), 0, 1)
    seg *= g
    rms = np.sqrt(np.mean(seg[seg != 0] ** 2) + 1e-12)
    seg *= db(-21.5) / rms
    mus = simpan
    taruh(mus, seg, t0)
    WARP[0] = True


bagian(bagian_santai, 0.0, 15.0, .2, .5)
bagian(bagian_tegang, 14.9, 22.88, .3, .4, keras=True)
bagian(lambda a, b: bagian_tegang(a, b, .7, False), 28.0, 34.1, .6, .6)
bagian(bagian_lembut, 34.0, 41.3, .8, .9)
bagian(bagian_hangat, 47.0, 57.0, .8, 1.8)

# ---------------------------------------------------------------- SFX
sfx = np.zeros(N)


def bel(f, dur=1.2):
    n = int(SR * dur)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .2 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 10)
    return s * np.exp(-t * 3) * np.minimum(1, t / .003)


def chime(t0, g=1):
    taruh(sfx, bel(note(88)) * .35 * g, t0)
    taruh(sfx, bel(note(84)) * .35 * g, t0 + .35)


def langkah(t0, t1, jarak, g=.5, berat=False):
    t = t0
    k = 0
    while t < t1:
        n = int(SR * (.12 if berat else .08))
        tt = np.arange(n) / SR
        thump = np.sin(2 * np.pi * (90 if berat else 140) * tt) * np.exp(-tt * (25 if berat else 40))
        klik = bp_cepat(rng.uniform(-1, 1, n), 2500 if berat else 3200, 2) * np.exp(-tt * 70)
        taruh(sfx, (thump * (1.0 if berat else .6) + klik * .8) * g * (1 if k % 2 else .85), t)
        t += jarak
        k += 1


def pop(t0, f=700, g=.35):
    n = int(SR * .12)
    tt = np.arange(n) / SR
    fr = f * (1 + 1.2 * np.exp(-tt * 40))
    taruh(sfx, np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-tt * 30) * g, t0)


def whoosh(t0, dur=.45, g=.35, naik=True):
    n = int(SR * dur)
    tt = np.arange(n) / SR
    no = rng.uniform(-1, 1, n)
    out = np.zeros(n)
    for k in range(8):
        a, b = k * n // 8, (k + 1) * n // 8
        fc = 400 + 3000 * ((k / 8) if naik else (1 - k / 8))
        out[a:b] = bp_cepat(no, fc, 1.5)[a:b]
    e = np.sin(np.pi * tt / dur) ** 2
    taruh(sfx, out * e * g * 2, t0)


def kertas(t0, dur=.35, g=.25):
    n = int(SR * dur)
    no = hp_cepat(rng.uniform(-1, 1, n), 2500)
    am = np.abs(lp_cepat(rng.uniform(-1, 1, n), 30)) * 4
    tt = np.arange(n) / SR
    taruh(sfx, no * am * np.sin(np.pi * tt / dur) * g, t0)


def tik(t0, g=.3, f=3000):
    n = int(SR * .02)
    tt = np.arange(n) / SR
    taruh(sfx, np.sin(2 * np.pi * f * tt) * np.exp(-tt * 300) * g, t0)


def boom(t0, g=.7):
    n = int(SR * .9)
    tt = np.arange(n) / SR
    f = 40 + 80 * np.exp(-tt * 12)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4.5)
    s += lp_cepat(rng.uniform(-1, 1, n), 600) * np.exp(-tt * 10) * .8
    taruh(sfx, s * g, t0)


def scratch(t0, g=.5):
    n = int(SR * .55)
    tt = np.arange(n) / SR
    rate = np.where(tt < .25, 1 - tt * 3, -.6 + (tt - .25) * 1.5)
    ph = np.cumsum(rate) / SR
    base = rng.uniform(-1, 1, int(SR * 2))
    idx = (np.abs(ph) * SR * 2).astype(int) % len(base)
    s = bp_cepat(base[idx], 1200, 1.2) + .5 * np.sin(2 * np.pi * 300 * np.abs(ph) * 8)
    taruh(sfx, s * np.exp(-tt * 3) * g, t0)


def thump(t0, g=.5):
    n = int(SR * .18)
    tt = np.arange(n) / SR
    taruh(sfx, (np.sin(2 * np.pi * 110 * tt) * np.exp(-tt * 22) + lp_cepat(rng.uniform(-1, 1, n), 900) * np.exp(-tt * 40) * .6) * g, t0)


def desis(t0, dur, g=.12):
    n = int(SR * dur)
    tt = np.arange(n) / SR
    s = hp_cepat(rng.uniform(-1, 1, n), 3500) * (np.abs(np.sin(tt * 7)) * .6 + .4)
    taruh(sfx, s * np.clip(np.minimum(tt / .1, (dur - tt) / .3), 0, 1) * g, t0)


def getar(t0, dur=.35, g=.4):
    n = int(SR * dur)
    tt = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * 150 * tt)) * (np.sin(2 * np.pi * 9 * tt) > -.3)
    taruh(sfx, lp_cepat(s, 400) * g, t0)


def ketik(t0, t1, g=.2):
    t = t0
    while t < t1:
        tik(t, g, 1800 + rng.uniform(-200, 200))
        t += rng.uniform(.07, .14)


def jangkrik(t0, t1, g=.18):
    t = t0
    while t < t1:
        for k in range(3):
            n = int(SR * .045)
            tt = np.arange(n) / SR
            s = np.sin(2 * np.pi * 4600 * tt) * np.sin(np.pi * tt / .045) * (1 + .5 * np.sin(2 * np.pi * 60 * tt))
            taruh(sfx, s * g, t + k * .06)
        t += rng.uniform(.55, .8)


def printer(t0, g=.25):
    n = int(SR * .35)
    tt = np.arange(n) / SR
    s = np.sign(np.sin(2 * np.pi * 220 * tt)) * (.6 + .4 * np.sin(2 * np.pi * 30 * tt))
    taruh(sfx, lp_cepat(s, 1500) * g * np.clip(np.minimum(tt / .02, (.35 - tt) / .05), 0, 1), t0)


def beep(t0, f=1400, dur=.12, g=.25):
    n = int(SR * dur)
    tt = np.arange(n) / SR
    taruh(sfx, np.sin(2 * np.pi * f * tt) * np.clip(np.minimum(tt / .005, (dur - tt) / .02), 0, 1) * g, t0)


def kilau(t0, g=.18):
    for k, f in enumerate([1568, 2093, 2637, 3136]):
        taruh(sfx, bel(f, .5) * g * .6, t0 + k * .05)


# --- adegan 1
chime(0.05, .8)
langkah(0.25, 2.4, .32, .35)
pop(2.5); kertas(2.95); pop(4.0, 820)
langkah(6.55, 7.5, .3, .3); thump(7.6, .25)
# --- adegan 2
kertas(8.35, .4, .3); desis(9.4, .5, .08); kilau(9.8)
# --- adegan 3
whoosh(10.8, .4, .35)
for i in range(int((12.4 - 11.1) / .055)):
    tik(11.1 + i * .055, .25 if i % 2 else .18, 3200 if i % 2 else 2600)
pop(11.3, 600, .3)
whoosh(12.45, .45, .3, False)
langkah(12.7, 13.4, .14, .3)
for k, tt_ in enumerate([13.45, 13.6, 13.7, 13.95]):
    pop(tt_, 600 + k * 120, .28)
chime(14.2, .7); whoosh(14.15, .5, .15)
# --- adegan 4
langkah(15.0, 16.9, .26, .5, berat=True)
pop(17.0, 650); pop(19.3, 820)
thump(21.55, .6); thump(21.8, .6)
boom(21.95, .55); whoosh(21.9, .3, .25)
scratch(22.85, .55)
whoosh(23.05, .25, .22); whoosh(23.1, .25, .18); pop(23.15, 900, .2); pop(23.2, 1000, .2)
# --- adegan 5
pop(24.3, 820, .25)
# --- adegan 6
boom(28.2, .35); desis(28.25, 2.2, .07); pop(30.5, 820)
whoosh(33.45, .5, .3)
# --- adegan 7
whoosh(36.55, .45, .25)
getar(37.25, .35, .35); bel(1, .1)
taruh(sfx, bel(note(91), .6) * .2, 37.4); taruh(sfx, bel(note(96), .6) * .15, 37.5)
ketik(38.4, 39.5, .15); whoosh(39.55, .25, .15)
whoosh(40.75, .3, .2, False)
# --- adegan 8
jangkrik(41.1, 46.9, .16)
langkah(42.45, 44.1, .34, .35, berat=True)
beep(44.15, 1500); printer(44.3); pop(44.55, 700, .3); kertas(44.55, .25, .2)
langkah(45.4, 46.2, .34, .3, berat=True); thump(46.3, .3)
# --- adegan 9 + 10
whoosh(46.8, .4, .3)
chime(49.0, .45); kertas(9.7, .3, .2); pop(9.75, 760, .25); pop(10.15, 880, .25)
whoosh(53.0, .9, .22, True)
pop(K(77.3), 700); pop(K(79.7), 800); pop(K(81.4), 900); kilau(K(81.6), .15)

# ---------------------------------------------------------------- tulis
def simpan(nama, x):
    x = np.clip(x, -1, 1)
    d = (np.repeat(x[:, None], 2, axis=1) * 32767).astype('<i2')
    with wave.open(str(OUT / nama), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())


# ---------------------------------------------------------------- VO
def baca(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype='<f4').astype(float)


VOD = OUT / 'vo'
dhawa, maha = baca(VOD / 'dhawa-semua.mp3'), baca(VOD / 'mahaputra-bapak.mp3')
# (sumber, potong dari, potong sampai, mulai di video)
KLIP = [(dhawa, 0.00, 3.47, 0.3), (dhawa, 3.92, 5.90, 4.0), (dhawa, 6.22, 9.97, 6.2), (dhawa, 10.32, 13.93, 10.1),
        (dhawa, 14.29, 20.24, 14.1), (dhawa, 20.59, 21.81, 20.5), (dhawa, 22.20, 23.98, 22.0), (dhawa, 24.34, 26.42, 24.1),
        (maha, 0.00, 3.20, 28.4), (dhawa, 26.79, 31.60, 31.9), (maha, 3.50, 6.05, 37.45), (dhawa, 31.96, 37.65, 41.3),
        (maha, 6.30, 8.20, 47.5), (dhawa, 37.98, 42.80, 49.8), (dhawa, 43.14, 45.92, 55.6), (dhawa, 46.27, 51.00, 58.7),
        (dhawa, 51.35, 52.91, 64.1), (dhawa, 53.27, 57.69, 65.9), (dhawa, 57.99, 62.68, 71.4), (dhawa, 63.08, 68.36, 77.3)]
vo = np.zeros(N)
for src, a0, a1, at in KLIP:
    i0, i1 = max(0, int((a0 - .06) * SR)), min(len(src), int((a1 + .12) * SR))
    c = src[i0:i1].copy()
    f = int(.012 * SR); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f)
    j = int((at - .06) * SR); vo[j:j + len(c)] += c[:N - j]
vo *= db(-17) / (np.sqrt(np.mean(vo[np.abs(vo) > 1e-3] ** 2)) + 1e-9)
# musik mengecil -9 dB saat VO bicara (halus)
aktif = (np.abs(lp_cepat(np.abs(vo), 8)) > db(-45)).astype(float)
lebar = int(.25 * SR); aktif = np.convolve(aktif, np.ones(lebar) / lebar, mode='same') > 0
duck = lp_cepat(np.where(aktif, db(-9), 1.0), 3)
# SFX dijaga di bawah ±-12 dBFS puncak
pk = np.max(np.abs(sfx)) + 1e-9
sfx *= db(-12) / pk
mix = mus * duck + sfx * np.where(aktif, db(-3), 1.0) + vo
pk = np.max(np.abs(mix))
if pk > db(-1.5):
    mix *= db(-1.5) / pk
simpan('vo.wav', vo)
simpan('musik.wav', mus)
simpan('sfx.wav', sfx)
simpan('mix.wav', mix)
rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x[x != 0] ** 2)) + 1e-12)
print('musik RMS %.1f dBFS, puncak %.1f dBFS' % (rms(mus), 20 * np.log10(np.max(np.abs(mus)) + 1e-12)))
print('sfx puncak %.1f dBFS · mix puncak %.1f dBFS' % (20 * np.log10(np.max(np.abs(sfx))), 20 * np.log10(np.max(np.abs(mix)))))
