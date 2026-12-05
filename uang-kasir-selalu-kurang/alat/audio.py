#!/usr/bin/env python3
"""Musik latar + SFX untuk 'Uang Kasir Selalu Kurang', disintesis dengan numpy (tanpa sampel dari luar).
Waktu adegan dibaca dari WAKTU di adegan.js.  Hasil: assets/audio/musik.wav, sfx.wav, campur.wav
Level: musik sekitar -20 dB (RMS ±-24 dBFS), SFX puncak ±-12 dBFS, ruang lapang untuk VO."""
import re, wave, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
import json
_vo = json.loads((ROOT / 'vo.js').read_text().split('=', 1)[1].rstrip().rstrip(';'))
T = {k: float(v) for k, v in _vo['waktu'].items()}
POS = _vo['pos']; SUB = _vo['sub']
DUR = T['akhir']
N = int(DUR * SR)
rng = np.random.default_rng(7)


def mf(m): return 440.0 * 2 ** ((m - 69) / 12)


def tt(d): return np.arange(int(d * SR)) / SR


def env(n, a=.005, r=.2, total=None):
    """amplop attack/release eksponensial"""
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4))
    return e * np.exp(-t / max(r, 1e-4))


def adsr(n, a, rel):
    t = np.arange(n) / SR; d = n / SR
    return np.clip(np.minimum(t / a, (d - t) / rel), 0, 1)


def lowpass(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (f / fc) ** 4), len(x))


def highpass(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * (1 - 1 / np.sqrt(1 + (f / fc) ** 4)), len(x))


def bandpass(x, lo, hi): return highpass(lowpass(x, hi), lo)


def add(buf, at, x, g=1.0):
    i = int(at * SR)
    if i >= len(buf) or i + len(x) <= 0: return
    if i < 0: x = x[-i:]; i = 0
    j = min(len(buf), i + len(x)); buf[i:j] += x[:j - i] * g


def saw(f, d, det=0.0):
    t = tt(d); return 2 * ((t * f * (1 + det)) % 1) - 1


# ---------------------------------------------------------------- instrumen
def epiano(m, d, v=1.0):
    f = mf(m); t = tt(d)
    x = np.sin(2 * np.pi * f * t) + .35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 6) + .12 * np.sin(2 * np.pi * 3.01 * f * t) * np.exp(-t * 9)
    x *= (1 + .15 * np.sin(2 * np.pi * 4.5 * t))
    return x * env(len(t), .004, .9) * adsr(len(t), .004, .08) * v


def piano(m, d, v=1.0):
    f = mf(m); t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.5 + k)) for k, a in [(1, 1), (2, .45), (3, .2), (4, .1)])
    return x * env(len(t), .003, 1.6) * adsr(len(t), .003, .15) * v


def bass(m, d, v=1.0):
    f = mf(m); t = tt(d)
    x = np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 2 * f * t)
    return x * env(len(t), .01, .5) * adsr(len(t), .01, .05) * v


def pad(ms, d, v=1.0, fc=1200):
    x = sum(saw(mf(m), d, det) for m in ms for det in (-.004, .0, .005))
    x = lowpass(x, fc) / (len(ms) * 3)
    return x * adsr(len(x), min(1.2, d / 3), min(1.2, d / 3)) * v


def kick(v=1.0):
    t = tt(.35); f = 45 + 80 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * v


def hat(v=1.0):
    x = highpass(rng.standard_normal(int(.06 * SR)), 7000); return x * env(len(x), .001, .018) * v


def snap(v=1.0):
    x = bandpass(rng.standard_normal(int(.15 * SR)), 1200, 5000); return x * env(len(x), .001, .05) * v


def heart(v=1.0):
    t = tt(.22); x = np.sin(2 * np.pi * (55 + 30 * np.exp(-t * 25)) * t) * np.exp(-t * 18)
    return x * v


# ---------------------------------------------------------------- musik
mus = np.zeros(N + SR)


def santai(a, b):
    bpm = 92; beat = 60 / bpm; bar = beat * 4
    prog = [[60, 64, 67, 71], [57, 60, 64, 67], [62, 65, 69, 72], [55, 59, 62, 65]]
    roots = [36, 33, 38, 31]
    n = int((b - a) / bar) + 1
    for i in range(n):
        t0 = a + i * bar
        ch, r = prog[i % 4], roots[i % 4]
        for m in ch: add(mus, t0, epiano(m, beat * 2.2, .16)); add(mus, t0 + beat * 2.5, epiano(m, beat * 1.6, .11))
        add(mus, t0, bass(r, beat * 1.8, .45)); add(mus, t0 + beat * 2, bass(r + 7, beat * 1.5, .35))
        for k in range(4):
            add(mus, t0 + k * beat, kick(.35) if k % 2 == 0 else snap(.12))
        for k in range(8): add(mus, t0 + k * beat / 2 + (.02 if k % 2 else 0), hat(.06 if k % 2 else .09))
        if i % 2 == 1:  # melodi kecil
            for k, m in enumerate([72, 74, 76, 79]): add(mus, t0 + beat * (k * .75), epiano(m, beat, .07))


def tegang(a, b, mulai_kuat=None):
    bpm = 100; beat = 60 / bpm; bar = beat * 4
    roots = [33, 33, 29, 28]
    n = int((b - a) / bar) + 1
    for i in range(n):
        t0 = a + i * bar
        if t0 >= b: break
        r = roots[i % 4]
        add(mus, t0, pad([r + 12, r + 19, r + 24], bar + .3, .22, 700))
        for k in range(8): add(mus, t0 + k * beat / 2, bass(r, beat * .45, .32 if k % 2 == 0 else .2))
        add(mus, t0, heart(.5)); add(mus, t0 + .22, heart(.35))
        add(mus, t0 + beat * 2, heart(.45)); add(mus, t0 + beat * 2 + .22, heart(.3))
        for k in range(16): add(mus, t0 + k * beat / 4, hat(.03 + (.03 if k % 4 == 0 else 0)))
        if mulai_kuat and t0 >= mulai_kuat:
            add(mus, t0, pad([r + 36, r + 43], bar, .08, 3000))


def hening_tegang(a, b):
    """drone rendah + denyut jantung pelan (adegan 10-14)"""
    d = b - a
    x = pad([33, 45, 52], d, .25, 400); add(mus, a, x)
    t = a
    while t < b - .3: add(mus, t, heart(.55)); add(mus, t + .25, heart(.38)); t += 1.1


def sedih(a, b):
    bpm = 66; beat = 60 / bpm; bar = beat * 4
    prog = [(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [55, 60, 64]), (40, [56, 59, 64])]
    n = int((b - a) / bar) + 1
    for i in range(n):
        t0 = a + i * bar
        if t0 >= b - .5: break
        r, ch = prog[i % 4]
        add(mus, t0, piano(r, bar, .35))
        add(mus, t0, pad([m - 12 for m in ch], bar + .4, .12, 900))
        arp = ch + [ch[1] + 12]
        for k, m in enumerate(arp): add(mus, t0 + k * beat, piano(m + 12, beat * 2, .18))
    # potong total di b (hening sebelum adegan 17)
    i = int(b * SR); fade = int(.4 * SR)
    mus[i - fade:i] *= np.linspace(1, 0, fade); mus[i:int(T['a18'] * SR)] = 0


def hangat(a, b):
    bpm = 78; beat = 60 / bpm; bar = beat * 4
    prog = [(41, [65, 69, 72, 76]), (36, [64, 67, 72]), (43, [62, 67, 71]), (36, [60, 64, 67, 72])]
    n = int((b - a) / bar) + 2
    seg = np.zeros(int((b - a + bar * 2) * SR))
    for i in range(n):
        t0 = i * bar
        r, ch = prog[i % 4]
        add(seg, t0, bass(r, bar * .9, .35))
        add(seg, t0, pad(ch, bar + .4, .18, 1600))
        for k in range(8): add(seg, t0 + k * beat / 2, epiano(ch[k % len(ch)] + 12, beat, .07))
        for k in range(8): add(seg, t0 + k * beat / 2, hat(.035))
    seg = seg[:int((b - a) * SR)]
    seg *= np.clip(np.arange(len(seg)) / (1.8 * SR), 0, 1)
    add(mus, a, seg)


santai(0, T['a6'])
# adegan 5 bagian owner curiga: musik meredup
i0, i1 = int((T['a5'] + 3.2) * SR), int(T['a6'] * SR)
mus[i0:i1] *= np.linspace(1, .35, i1 - i0)
mus[int(T['a6'] * SR):] = 0
tegang(T['a6'], T['a10'], mulai_kuat=T['a8'])
hening_tegang(T['a10'], T['a15'])
sedih(T['a15'], T['a17'])
hangat(T['a18'], DUR)
# adegan 17: hening 2 detik, lalu dengung sangat pelan di bawah narasi
add(mus, T['a17'] + 2.0, pad([45, 52, 57], T['a18'] - T['a17'] - 2.0, .05, 500))
# fade akhir
fe = int(1.5 * SR); e = int(DUR * SR); mus[e - fe:e] *= np.linspace(1, 0, fe); mus[e:] = 0
mus = mus[:N]
# transisi lembut antar suasana
for b in [T['a6'], T['a10'], T['a15']]:
    i = int(b * SR); f = int(.08 * SR); mus[i - f:i + f] *= np.concatenate([np.linspace(1, .2, f), np.linspace(.2, 1, f)])

# ---------------------------------------------------------------- SFX
sfx = np.zeros(N + SR * 2)


def whoosh(d=.32, lo=300, hi=3500, v=1.0):
    x = rng.standard_normal(int(d * SR)); t = tt(d)
    x = bandpass(x, lo, hi) * np.sin(np.pi * t / d) ** 2
    return x * v


def pop(v=1.0):
    t = tt(.1); f = 900 * np.exp(-t * 25) + 250
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * v


def bell(ms, d=1.2, v=1.0, gap=.11):
    out = np.zeros(int((d + gap * len(ms)) * SR))
    for k, m in enumerate(ms):
        t = tt(d); f = mf(m)
        x = (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 6)) * np.exp(-t * 3.5)
        add(out, k * gap, x * env(len(t), .002, 5))
    return out * v


def stinger(v=1.0):
    t = tt(1.8)
    x = kick(1.2); out = np.zeros(len(t)); out[:len(x)] += x
    br = sum(saw(mf(m), 1.8, det) for m in (33, 40, 45) for det in (-.003, .004))
    br = lowpass(br, 900) * np.exp(-t * 1.6) * .25
    nz = lowpass(rng.standard_normal(len(t)), 2500) * np.exp(-t * 8) * .35
    return (out + br + nz) * v


def coret(d=.4, v=1.0):
    t = tt(d); x = bandpass(rng.standard_normal(len(t)), 2500, 7000)
    return x * (.6 + .4 * np.sin(2 * np.pi * 38 * t)) * np.sin(np.pi * t / d) * v


def buzz(v=1.0):
    t = tt(.22); x = np.sign(np.sin(2 * np.pi * 160 * t)) * .5 + np.sign(np.sin(2 * np.pi * 163 * t)) * .5
    return lowpass(x, 2500) * adsr(len(t), .005, .03) * v


def tik(hi=True, v=1.0):
    t = tt(.05); f = 2600 if hi else 1900
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 120) + highpass(rng.standard_normal(len(t)), 4000) * np.exp(-t * 200) * .3) * v


def getar(d=.55, v=1.0):
    t = tt(d); x = np.sin(2 * np.pi * 150 * t) * (np.sin(2 * np.pi * 9 * t) > 0)
    return lowpass(x, 600) * adsr(len(t), .01, .05) * v


def teguk(v=1.0):
    t = tt(.28); f = 520 * np.exp(-t * 7) + 140
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .28) ** 1.5
    return x * v


def langkah(v=1.0):
    t = tt(.08); return lowpass(rng.standard_normal(len(t)), 500) * np.exp(-t * 60) * v


def kertas(v=1.0):
    t = tt(.09); return bandpass(rng.standard_normal(len(t)), 1500, 6000) * np.exp(-t * 45) * v


def kring(v=1.0):
    b = bell([84, 91], 1.0, 1, .08); c = highpass(rng.standard_normal(int(.03 * SR)), 3000) * .6
    b[:len(c)] += c; return b * v


def rewind(v=1.0):
    d = .7; t = tt(d); f = 300 + 1800 * (t / d) ** 2
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * .4 + bandpass(rng.standard_normal(len(t)), 800, 6000) * .6
    return x * (t / d) ** 2 * v


def kilau_sfx(v=1.0): return bell([88, 91, 95, 100], .7, 1, .05) * v


def blip(v=1.0):
    t = tt(.12); return np.sin(2 * np.pi * 1200 * t) * np.exp(-t * 30) * v


LAMA = {'a6': 6.22, 'a7': 5.32, 'a9': 5.33, 'a11': 6.92, 'a12': 5.38, 'a14': 5.59, 'a17': 8.1, 'a18': 4.64}
URUT = [k for k in T if k != 'akhir']
def R(k):
    i = URUT.index(k); nx = T[URUT[i + 1]] if i + 1 < len(URUT) else T['akhir']
    return LAMA[k] / (nx - T[k]) if k in LAMA else 1.0
A = lambda k, d: T[k] + d / R(k)
V = lambda k: POS[k][0]
VE = lambda k: POS[k][1]
VS = lambda k, i: POS[k][0] + (SUB.get(k, [0]) + [0, 0, 0])[i]
# transisi geser -> whoosh
for k in ['a2', 'a4', 'a5', 'a8', 'a10', 'a16', 'a18', 'a19']: add(sfx, T[k] - .05, whoosh(.34), .55)
pisah5 = V('narator-10') - .25
K5 = (pisah5 - T['a5']) / 4.41
add(sfx, pisah5 - .05, whoosh(.34), .5)
pb, pc = V('wati-04') - .35, V('narator-22') - .3
add(sfx, pb - .05, whoosh(.34), .5); add(sfx, pc - .05, whoosh(.34), .5)
# adegan 1
Q1 = V('narator-02') + 1.2; Q3 = VS('narator-03', 1); Q2 = Q3 - .45
add(sfx, 0.0, pop(), .5)
add(sfx, Q1, coret(.4), .45); add(sfx, Q1 + .4, blip(), .3)
add(sfx, Q2, coret(.35), .4); add(sfx, Q3, stinger(), .55); add(sfx, Q3 + .25, pop(), .4)
# adegan 2
for k in range(30): add(sfx, A('a2', .1 + k * .19), kertas(), .25)
B1, B2 = V('narator-06') + .45, V('narator-06') + 1.6
add(sfx, B1, buzz(), .3); add(sfx, B2, buzz(), .35); add(sfx, B2 + .25, buzz(), .3)
# adegan 3
add(sfx, V('owner-01') - .2, pop(), .35)
# adegan 4
for k in range(7): add(sfx, A('a4', .5 + k * .39), langkah(), .35)
add(sfx, V('narator-08'), kilau_sfx(), .3); add(sfx, V('wati-01') - .2, pop(), .35)
# adegan 5: kalender + pukulan
for k in range(30):
    tk = 2.9 * (k / 30) ** (1 / 3)
    add(sfx, T['a5'] + tk * K5, kertas(), .3)
add(sfx, T['a5'] + 2.95 * K5, stinger(), .55)
add(sfx, pisah5 + .35, whoosh(.5, 120, 900), .5)
# adegan 6: ting! notifikasi (adegan digeser 1,2 dtk)
S6 = lambda d: T['a6'] + (1.2 + d) / R('a6')
add(sfx, S6(.5), getar(.6), .4)
add(sfx, S6(.55), bell([88, 93], 1.4, 1, .12), .5)
add(sfx, S6(1.25), blip(), .35); add(sfx, S6(1.45), whoosh(.4, 400, 5000), .4); add(sfx, S6(2.5), pop(), .4)
# adegan 7
add(sfx, A('a7', .1), stinger(), .45); add(sfx, A('a7', 3.9), blip(), .35)
# adegan 8: nada sambung, langkah nenek
for k in range(3): add(sfx, A('a8', .4 + k * 1.1), bell([81], .35, 1, 0), .15)
for k in range(10): add(sfx, A('a8', 1.6 + k * .2), langkah(), .35)
add(sfx, V('owner-02') - .2, pop(), .3); add(sfx, V('nenek-01') - .2, pop(), .3)
# adegan 9
for k, d in enumerate([.25, .6, .95]): add(sfx, A('a9', d), pop(), .35)
add(sfx, A('a9', 2.68), stinger(), .5)
# adegan 10-11: detak jam tik... tik...
t = T['a10']; h = True
while t < T['a12']:
    add(sfx, t, tik(h), .35 if t < T['a11'] else .22); h = not h; t += 1.0
add(sfx, V('owner-03') - .2, pop(), .3); add(sfx, A('a11', .3), pop(), .3)
add(sfx, A('a11', 1.9), whoosh(.3, 200, 2000), .4)
add(sfx, A('a11', 2.6), teguk(), .5)
# adegan 12: tetes keringat
for k in range(10): add(sfx, A('a12', .3 + k * .5), blip(), .1)
# adegan 13-14
add(sfx, V('wati-02') - .2, pop(), .25)
add(sfx, A('a14', .25), stinger(), .5); add(sfx, A('a14', 1.7), whoosh(.25, 300, 4000), .5)
# adegan 15: masuk kilas balik
add(sfx, T['a15'] - .6, rewind(), .45)
for k in range(7): add(sfx, A('a15', .8 + k * 1.1), whoosh(.18, 1500, 6000), .18)
# adegan 16: tiga trik
h0 = V('narator-20') - 2.43
add(sfx, h0 + 2.8, coret(.3), .35); add(sfx, h0 + 3.1, kring(), .3)
for k in range(3): add(sfx, pb + .9 + k * .25, buzz(), .2)
g2 = V('narator-23') - pc + .8
U = lambda u: pc + (u * g2 / 3.1 if u < 3.1 else u - 3.1 + g2)
add(sfx, U(.6), kertas(), .4); add(sfx, U(2.1), kertas(), .4); add(sfx, U(2.3), kilau_sfx(), .2)
add(sfx, U(3.1), kertas(), .4); add(sfx, U(4.6), kertas(), .4)
for k in range(4): add(sfx, V('narator-25') + k * .25, pop(), .3)
# adegan 17: kembali berwarna, lalu hening
add(sfx, T['a17'], whoosh(.4, 600, 7000), .4)
# adegan 18-19: hangat
add(sfx, A('a18', 3.0), kilau_sfx(), .35); add(sfx, A('a18', 3.1), pop(), .3)
add(sfx, A('a19', .1), pop(), .35); add(sfx, A('a19', .35), pop(), .3); add(sfx, A('a19', .7), kilau_sfx(), .3)
sfx = sfx[:N]


# ---------------------------------------------------------------- level & simpan
def db(x): return 20 * np.log10(max(x, 1e-9))


def rms_aktif(x):
    blk = int(.4 * SR); n = len(x) // blk
    r = np.sqrt((x[:n * blk].reshape(n, blk) ** 2).mean(1)); r = r[r > 1e-4]
    return np.sqrt((r ** 2).mean())


mus *= 10 ** (-24 / 20) / rms_aktif(mus)          # musik ≈ -24 dBFS RMS (terdengar sekitar -20 dB)
for _ in range(3):                                  # limiter lembut: puncak musik tidak lewat ±-13 dBFS
    thr = 10 ** (-14 / 20); mus = thr * np.tanh(mus / thr); mus *= 10 ** (-24 / 20) / rms_aktif(mus)
sfx *= 10 ** (-12 / 20) / np.max(np.abs(sfx))      # puncak SFX -12 dBFS


def stereo(x, lebar=.0):
    return np.stack([x, x], 1)


def simpan(nama, x):
    x = np.clip(x, -1, 1); p = ROOT / 'assets' / 'audio' / nama; p.parent.mkdir(parents=True, exist_ok=True)
    d = (stereo(x) * 32767).astype('<i2')
    with wave.open(str(p), 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())
    print(f'{nama}: puncak {db(np.max(np.abs(x))):.1f} dBFS, RMS {db(rms_aktif(x)):.1f} dBFS')


# VO + ducking: musik turun ±6 dB saat ada suara bicara
vo = np.load(ROOT / 'assets' / 'audio' / 'vo' / 'vo_trek.npy')[:N]
vo = np.pad(vo, (0, max(0, N - len(vo))))
blk = SR // 50; nb = N // blk
lv = np.sqrt((vo[:nb * blk].reshape(nb, blk) ** 2).mean(1)) > .01
aktif = np.convolve(lv.astype(float), np.ones(25) / 25, 'same') > 0    # tahan ±0,25 dtk
g = np.where(aktif, 10 ** (-6 / 20), 1.0)
for k in range(1, len(g)): g[k] = g[k] if g[k] < g[k - 1] else g[k - 1] + (g[k] - g[k - 1]) * .08   # lepas pelan
for k in range(len(g) - 2, -1, -1): g[k] = min(g[k], g[k + 1] + .03)                                # turun sedikit lebih awal
duck = np.repeat(g, blk); duck = np.pad(duck, (0, N - len(duck)), constant_values=1.0)
simpan('musik.wav', mus); simpan('sfx.wav', sfx); simpan('vo.wav', vo)
mix = mus * duck + sfx + vo
mix = .89 * np.tanh(mix / .89)   # pembatas puncak -1 dBFS
simpan('campur.wav', mix)
simpan('campur-tanpa-vo.wav', mus + sfx)
