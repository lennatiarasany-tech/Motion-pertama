"""Efek suara & musik latar sintetis (tanpa kredit ElevenLabs).
Hasil: assets/audio/sfx_*.wav dan assets/audio/musik.wav"""
import numpy as np, wave, pathlib
SR = 44100
OUT = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'audio'
rng = np.random.default_rng(7)

def simpan(nama, x, stereo=None):
    x = np.asarray(x, dtype=np.float64)
    if stereo is None:
        st = np.stack([x, x], 1)
    else:
        st = stereo
    pk = np.max(np.abs(st)) or 1
    st = st / pk * 0.89
    with wave.open(str(OUT / nama), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())

def tambah(y, x, o, g=1.0):
    o = int(o); m = min(len(x), len(y) - o)
    if m > 0: y[o:o + m] += x[:m] * g
    return y

def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a, r):   # attack-exp decay
    t = np.arange(n) / SR
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / r)
def lp(x, fc):      # one-pole low pass
    a = np.exp(-2 * np.pi * fc / SR); y = np.zeros_like(x); p = 0.0
    for i, v in enumerate(x): p = (1 - a) * v + a * p; y[i] = p
    return y
def hp(x, fc): return x - lp(x, fc)
def bp(x, lo, hi): return hp(lp(x, hi), lo)
def bell(f, d, dec=.35, harm=((1, 1), (2.01, .45), (3.02, .2), (4.2, .1))):
    t = t_(d); y = sum(a * np.sin(2 * np.pi * f * m * t) * np.exp(-t / (dec / (1 + .6 * k))) for k, (m, a) in enumerate(harm))
    return y * np.minimum(1, t / .002)

# ---------------- SFX ----------------
def sfx_tap():
    n = int(SR * .09); t = t_(.09)
    klik = rng.normal(0, 1, n) * env(n, .0005, .006)
    tok = np.sin(2 * np.pi * (1500 - 6000 * t) * t) * env(n, .0008, .018)
    return hp(klik, 1500) * .6 + tok * .7

def sfx_ping():   # notifikasi: dua nada naik
    a = bell(1318.5, .7, .3); b = bell(1760, .9, .38)
    y = np.zeros(int(SR * 1.0)); tambah(y, a, 0, .8); tambah(y, b, SR * .11)
    return y

def sfx_whoosh(d=.45, lo=300, hi=4000, naik=True):
    n = int(SR * d); t = np.arange(n) / n
    no = rng.normal(0, 1, n)
    # sapuan filter: blok kecil dengan cutoff berubah
    y = np.zeros(n); blk = 512
    for s in range(0, n, blk):
        k = s / n; fc = lo + (hi - lo) * (k if naik else 1 - k)
        seg = no[s:s + blk]; y[s:s + blk] = bp(seg, fc * .5, fc * 1.6)
    e = np.sin(np.pi * np.clip(t, 0, 1)) ** 1.6
    return y * e

def sfx_pop():
    d = .14; t = t_(d); f = 700 * np.exp(-t * 18) + 220
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), .001, .045)
    return y + hp(rng.normal(0, 1, len(t)), 3000) * env(len(t), .0003, .004) * .3

def sfx_swipe(): return sfx_whoosh(.24, 800, 6000, True) * .8

def sfx_plip():   # tetesan
    d = .18; t = t_(d); f = 380 + 1400 * (1 - np.exp(-t * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), .002, .05)

def sfx_alert():  # peringatan rugi: dua nada turun, lembut
    y = np.zeros(int(SR * .55))
    for i, f in enumerate((660, 494)):
        t = t_(.22); s = (np.sign(np.sin(2 * np.pi * f * t)) * .25 + np.sin(2 * np.pi * f * t)) * env(len(t), .004, .08)
        tambah(y, lp(s, 3000), SR * .16 * i)
    return y

def sfx_sukses():  # chime mayor naik
    y = np.zeros(int(SR * 1.4))
    for i, f in enumerate((1046.5, 1318.5, 1568, 2093)):
        b = bell(f, 1.0, .4); tambah(y, b, SR * .075 * i, .8 if i < 3 else .55)
    return y

def sfx_kilau():   # shimmer logo
    y = np.zeros(int(SR * 1.6)); r = np.random.default_rng(3)
    for i in range(14):
        f = 2000 + r.random() * 3000; b = bell(f, .6, .18, ((1, 1), (2.7, .2))) * (1 - i / 16)
        tambah(y, b, SR * (.05 * i + r.random() * .03), .5)
    return tambah(y, sfx_whoosh(1.0, 2000, 9000, True) * .5, 0)

def sfx_riser():
    return sfx_whoosh(.6, 200, 7000, True) * 1.0

# ---------------- MUSIK 110 BPM, C mayor: C - G - Am - F ----------------
def ks(f, d, kec=.996, terang=.5):   # Karplus-Strong petik
    n = int(SR * d); N = max(2, int(SR / f))
    buf = rng.uniform(-1, 1, N); buf = lp(buf, 2500 + 4000 * terang)
    y = np.zeros(n); y[:N] = buf; y[N] = buf[-1]
    s0 = N + 1
    while s0 < n:
        e = min(n, s0 + N)
        y[s0:e] = kec * .5 * (y[s0 - N:e - N] + y[s0 - N - 1:e - N - 1]); s0 = e
    return y * np.minimum(1, np.arange(n) / 40)

def musik(dur=30.5):
    bpm = 110; beat = 60 / bpm; n = int(SR * dur)
    L = np.zeros(n); R = np.zeros(n)
    def taruh(x, at, g=1, pan=0):
        o = int(SR * at)
        if o >= n: return
        x = x[:n - o]; L[o:o + len(x)] += x * g * (1 - max(0, pan)); R[o:o + len(x)] += x * g * (1 + min(0, pan))
    nada = lambda m: 440 * 2 ** ((m - 69) / 12)
    akor = [(48, [60, 64, 67, 72]), (43, [59, 62, 67, 71]), (45, [57, 60, 64, 69]), (41, [57, 60, 65, 69])]
    kick = (lambda t: np.sin(2 * np.pi * (50 + 90 * np.exp(-t * 35)) * t) * np.exp(-t * 9))(t_(.35))
    clap = bp(rng.normal(0, 1, int(SR * .18)), 900, 5000) * env(int(SR * .18), .001, .05)
    hat = hp(rng.normal(0, 1, int(SR * .05)), 7000) * env(int(SR * .05), .0005, .012)
    shaker = hp(rng.normal(0, 1, int(SR * .09)), 5000) * np.sin(np.pi * np.linspace(0, 1, int(SR * .09))) ** 2
    nb = int(dur / beat) + 1
    for b in range(nb):
        at = b * beat; bar = b // 4; ak = akor[bar % 4]; intro = at < 1.6
        if not intro:
            if b % 4 in (0, 2): taruh(kick, at, .9)
            if b % 4 in (1, 3): taruh(lp(clap, 4000), at, .16, .1)
            taruh(lp(hat, 11000), at + beat / 2, .07, -.3)
            taruh(lp(shaker, 9000), at + beat / 4, .03, .3); taruh(lp(shaker, 9000), at + 3 * beat / 4, .04, .3)
            # bas: not akar per setengah ketukan, sedikit sinkop
            for k, off in enumerate((0, .5, .75)):
                f = nada(ak[0] - 12 + (12 if k == 2 else 0)); d = beat * .45; t = t_(d)
                bs = (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * env(len(t), .005, .12)
                taruh(lp(bs, 900), at + off * beat, .55)
        # petikan akor (gitar/ukulele): pola 8 petik per bar
        pola = [0, 1, 2, 3, 2, 1, 2, 3]
        for k in range(2):
            idx = pola[(b % 4) * 2 + k]; f = nada(ak[1][idx])
            taruh(ks(f, beat * 1.4, .9965, .6), at + k * beat / 2, .32 if not intro else .22, (-.35 if k else .35))
        # bel melodi sederhana tiap 2 bar
        if b % 8 in (0, 3, 6) and not intro:
            m = {0: 76, 3: 79, 6: 74}[b % 8] + (0 if bar % 4 < 2 else -2)
            taruh(bell(nada(m), 1.2, .5), at, .12, .2)
    # pad lembut
    for bar in range(int(dur / (4 * beat)) + 1):
        ak = akor[bar % 4]; at = bar * 4 * beat; d = 4 * beat + .3; t = t_(d)
        pad = sum(np.sin(2 * np.pi * nada(m) * t + i) for i, m in enumerate(ak[1][:3]))
        pad *= np.minimum(1, t / .4) * np.minimum(1, (d - t) / .4)
        taruh(lp(pad, 1200), at, .05)
    st = np.stack([L, R], 1)
    # kompres halus
    st = np.tanh(st * 1.1) / np.tanh(1.1)
    return st

def haluskan(x):
    """Redam bunyi tajam: low-pass, fade masuk/keluar, gema ruang tipis."""
    x = lp(lp(np.asarray(x, dtype=np.float64), 4200), 6000)
    n = len(x); fi = min(n, int(SR * .008)); fo = min(n, int(SR * .06))
    x[:fi] *= np.linspace(0, 1, fi); x[n - fo:] *= np.linspace(1, 0, fo)
    y = np.concatenate([x, np.zeros(int(SR * .25))])
    for d, g in ((.019, .22), (.037, .16), (.061, .11), (.089, .07), (.13, .04)):
        tambah(y, lp(x, 2500) * g, SR * d)
    return y

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for nama, fn in [('tap', sfx_tap), ('ping', sfx_ping), ('whoosh', lambda: sfx_whoosh()), ('pop', sfx_pop),
                     ('swipe', sfx_swipe), ('plip', sfx_plip), ('alert', sfx_alert), ('sukses', sfx_sukses),
                     ('kilau', sfx_kilau), ('riser', sfx_riser)]:
        simpan(f'sfx_{nama}.wav', haluskan(fn())); print('sfx', nama)
    import sys
    if '--sfx-saja' not in sys.argv:
        m = musik(); simpan('musik.wav', None, m); print('musik', m.shape[0] / SR, 'dtk')
