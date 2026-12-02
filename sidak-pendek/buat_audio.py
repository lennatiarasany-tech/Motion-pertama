"""Musik latar + SFX sintetis (bebas lisensi) untuk versi pendek "Semuanya dikerjakan sendiri".
Detik diambil langsung dari objek WAKTU di scene.html, jadi ikut berubah kalau adegan digeser.
Hasil: assets/audio/musik.wav, sfx.wav, campuran.wav
"""
import numpy as np, wave, pathlib, re, json

SR = 44100
R = pathlib.Path(__file__).parent
OUT = R / 'assets' / 'audio'; OUT.mkdir(parents=True, exist_ok=True)

# ---- baca WAKTU dari scene.html ----
src = (R / 'scene.html').read_text()
js = src[src.index('const WAKTU = {') + len('const WAKTU = '):]
js = js[:js.index('};') + 1]
js = re.sub(r'//[^\n]*', '', js)
js = re.sub(r'([{,]\s*)([A-Za-z_]\w*)\s*:', r'\1"\2":', js)
js = re.sub(r',(\s*[}\]])', r'\1', js)
W = json.loads(js)
DUR = W['dur']; N = int(SR * DUR)
rs = np.random.default_rng(7)


def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a=.005, r=.1):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp_fast(x, w):
    if w <= 1: return x
    c = np.cumsum(np.insert(x, 0, 0)); y = (c[w:] - c[:-w]) / w
    return np.concatenate([y, np.zeros(len(x) - len(y))])
def add(buf, sig, at, gain=1., pan=0.):
    i = int(at * SR)
    if i >= len(buf) or i < 0: return
    sig = sig[:len(buf) - i]; l, r = np.sqrt(.5 * (1 - pan)), np.sqrt(.5 * (1 + pan))
    buf[i:i + len(sig), 0] += sig * gain * l * 1.41; buf[i:i + len(sig), 1] += sig * gain * r * 1.41


def pop(f=900):
    t = t_(.12); fr = f * (1 + 1.5 * np.exp(-t * 60)); return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35)
def ding(f=1320):
    t = t_(.9); return (np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*2.01*t) + .2*np.sin(2*np.pi*f*3*t)) * np.exp(-t*6) * env(len(t), .002, .05) * .6
def whoosh(d=.45):
    t = t_(d); n = rs.standard_normal(len(t)); k = np.linspace(.02, .25, len(t)); y = np.empty_like(n); acc = 0.
    for i in range(len(n)): acc += k[i] * (n[i] - acc); y[i] = acc
    return y * np.sin(np.pi * np.linspace(0, 1, len(t))) ** 2 * 2.2
def ketik():
    t = t_(.035); return rs.standard_normal(len(t)) * np.exp(-t * 200) * .5 + np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 150) * .2
def klik():
    t = t_(.05); return (rs.standard_normal(len(t)) * .6 + np.sin(2 * np.pi * 1800 * t)) * np.exp(-t * 120) * .6
def kilau():
    out = np.zeros(int(.8 * SR))
    for i, f in enumerate([1568, 2093, 2637, 3136]):
        d = ding(f)[:int(.6 * SR)] * .35; j = int(i * .06 * SR); out[j:j + len(d)] += d[:len(out) - j]
    return out
def goresan():
    t = t_(.12); n = rs.standard_normal(len(t)); return (n - lp_fast(n, 2)) * np.exp(-t * 18) * .5
def kertas(d):
    t = t_(d); n = rs.standard_normal(len(t)); n = n - lp_fast(n, 3)
    return n * (np.abs(np.sin(2 * np.pi * 7 * t)) ** 3) * env(len(t), .02, .2) * .9
def boing():   # efek lucu saat tokoh muncul dari bawah
    t = t_(.35); f = 180 + 260 * (1 - np.exp(-t * 14)) + 40 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 8)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), .005, .12) * .8
def bel():
    return np.concatenate([ding(1046)[:int(.45 * SR)], ding(784)]) * .9


sfx = np.zeros((N, 2))
a0, a1 = W['A']; b0, b1 = W['B']; c0, c1 = W['C']; d0, d1 = W['D']
# A–B: sibuk menulis + kertas jatuh + gelembung tugas
t = a0 + .1
while t < b1 - .2: add(sfx, goresan(), t, .22, .2); t += .23
for i in range(int((b1 - a0) / 1.1)): add(sfx, kertas(.5), a0 + .6 + i * 1.1, .18, -.4 if i % 2 else .4)
for k, a in enumerate(W['tugas']): add(sfx, pop(800 + k * 90), a, .3)
# C: muncul dari bawah
add(sfx, boing(), c0, .45); add(sfx, pop(700), c0 + .45, .25); add(sfx, pop(1100), c0 + .95, .25)
# D: sapuan biru + kilau
add(sfx, whoosh(.55), d0 - .55, .5); add(sfx, kilau(), d0 + .05, .35); add(sfx, kilau(), d0 + 1.0, .2)
# E: ponsel
e0, e1 = W['E']; add(sfx, whoosh(.6), e0 + .95, .4); add(sfx, ding(1568), e0 + 3.1, .25)
# G: monitor
g0, g1 = W['G']; add(sfx, whoosh(.4), g0 - .15, .35); add(sfx, whoosh(.6), g0 + .35, .25)
# H: mengetik + tersimpan
h0, h1 = W['H']
for i in range(26): add(sfx, ketik(), h0 + .1 + i * .07 + (i % 3) * .012, .45)
add(sfx, whoosh(.3), h0 + 1.15, .35)
for i in range(18): add(sfx, ketik(), h0 + 1.8 + i * .075, .35)
add(sfx, ding(1760), W['simpan'], .3)
# I: laporan berganti
i0, i1 = W['I']
for k in range(4): add(sfx, whoosh(.25), i0 + k * (i1 - i0) / 4 - .1, .25)
# J: sidak
j0, j1 = W['J']; add(sfx, bel(), j0 + .05, .3); add(sfx, whoosh(.45), j0 + 1.3, .25); add(sfx, whoosh(.7), j0 + 2.05, .35)
for k, key in enumerate(['filter', 'tunjuk', 'print']): add(sfx, ding(1568 + k * 200), W['jT'][key], .22)
# CTA
C0, C1 = W['CTA']; T = W['ctaT']
add(sfx, kilau(), C0 + .05, .35); add(sfx, pop(900), C0 + .25, .3); add(sfx, pop(1000), T['praktis'], .25)
add(sfx, ding(1760), T['tenang'], .22); add(sfx, pop(1200), T['tombol'], .3); add(sfx, klik(), T['klik'] + .02, .6); add(sfx, kilau(), T['klik'] + .1, .3)

# ---------------- MUSIK ----------------
def pluck(f, d=.9):
    p = int(SR / f); buf = rs.uniform(-1, 1, p); out = np.zeros(int(d * SR))
    for i in range(len(out)):
        out[i] = buf[i % p]; buf[i % p] = .5 * (buf[i % p] + buf[(i + 1) % p]) * .996
    return out * env(len(out), .002, .15)

mus = np.zeros((N, 2)); cache = {}
def lagu(mulai, selesai, bpm, akor, bas, pola, vol=.16):
    beat = 60 / bpm; bar = 0; tb = mulai
    while tb < selesai - .1:
        ak = akor[bar % len(akor)]
        for j, idx in enumerate(pola):
            if tb + j * beat / 2 >= selesai: break
            f = ak[idx] * (2 if j in (2, 6) else 1); key = round(f, 1)
            if key not in cache: cache[key] = pluck(f)
            add(mus, cache[key], tb + j * beat / 2, vol, -.3 if j % 2 else .3)
        tt = t_(min(beat * 4, selesai - tb)); add(mus, np.sin(2 * np.pi * bas[bar % len(bas)] * 2 * tt) * np.exp(-tt * 1.2) * env(len(tt), .01, .2), tb, .28)
        for j in range(8):
            if tb + j * beat / 2 >= selesai: break
            sh = rs.standard_normal(int(.06 * SR)) * np.exp(-np.arange(int(.06 * SR)) / SR * 70)
            add(mus, sh - lp_fast(sh, 6), tb + j * beat / 2, .05 if j % 2 else .03, .5)
        bar += 1; tb += beat * 4
# bagian repot (A–C): minor, cepat, sedikit kocak
lagu(0, d0 - .3, 128, [[220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7], [164.8, 207.7, 246.9]],
     [55.0, 43.7, 49.0, 41.2], [0, 2, 1, 2, 0, 2, 1, 2], .13)
for i in range(int((d0 - .3) / .5)):
    tt = t_(.05); add(mus, np.sin(2 * np.pi * 2000 * tt) * np.exp(-tt * 90), .25 + i * .5, .05, .4 if i % 2 else -.4)
# bagian tenang (D → akhir): mayor, 104 bpm
lagu(d0 + .05, DUR, 104, [[261.6, 329.6, 392.0], [196.0, 246.9, 293.7], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6]],
     [65.4, 49.0, 55.0, 43.7], [0, 1, 2, 1, 0, 2, 1, 2])
fade = np.ones(N); nf = int(1.5 * SR); fade[-nf:] = np.linspace(1, 0, nf); mus *= fade[:, None]


def tulis(nama, x, target):
    x = x / (np.max(np.abs(x)) + 1e-9) * target
    with wave.open(str(OUT / nama), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
    return x

m = tulis('musik.wav', mus, .30); s = tulis('sfx.wav', sfx, .55); tulis('campuran.wav', m + s, .62)
print('audio ->', OUT, f'({DUR} dtk)')
