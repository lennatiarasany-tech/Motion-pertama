"""Sintesis musik latar + SFX untuk video 'Selektif pilih aplikasi apotek' (tanpa VO).
Jalankan: python3 buat_audio.py  -> musik.wav, sfx.wav, campuran.wav (48 kHz stereo)
Semua deterministik (seed tetap)."""
import numpy as np, wave, os

SR = 48000
DUR = 94.0
import json as _json
WARP = _json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'warp.json')))
def W(t):
    """waktu adegan lama -> waktu video baru (sinkron VO)"""
    return float(np.interp(t, [b for a, b in WARP], [a for a, b in WARP]))
S1 = W(7.0)  # akhir adegan 1
N = int(SR * DUR)
rng = np.random.default_rng(7)
HERE = os.path.dirname(os.path.abspath(__file__))


def tulis(nama, st):
    st = np.clip(st, -1, 1)
    d = (st * 32767).astype(np.int16)
    with wave.open(os.path.join(HERE, nama), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes(d.reshape(-1).tobytes())


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(n, a, d, s, r, sl=None):
    """ADSR dalam detik; sl = panjang sustain."""
    a, d, r = int(a * SR), int(d * SR), int(r * SR)
    hold = max(n - a - d - r, 0)
    e = np.concatenate([np.linspace(0, 1, a, endpoint=False), np.linspace(1, s, d, endpoint=False),
                        np.full(hold, s), np.linspace(s, 0, r)])
    return np.pad(e, (0, max(0, n - len(e))))[:n]


def tambah(buf, t, sig, pan=0.0):
    i = int(t * SR)
    if i >= len(buf): return
    sig = sig[:len(buf) - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i:i + len(sig), 0] += sig * l * 1.414
    buf[i:i + len(sig), 1] += sig * r * 1.414


def lowpass(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / fc) ** 4)
    return np.fft.irfft(X, len(x))


def highpass(x, fc):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (fc / np.maximum(f, 1)) ** 4)
    return np.fft.irfft(X, len(x))


def reverb(st, dur=2.2, mix=.3):
    n = int(dur * SR)
    out = np.zeros_like(st)
    for ch in range(2):
        ir = rng.standard_normal(n) * np.exp(-np.linspace(0, 7, n))
        ir = lowpass(ir, 5000); ir /= np.sqrt(np.sum(ir ** 2))
        L = len(st) + n
        y = np.fft.irfft(np.fft.rfft(st[:, ch], L) * np.fft.rfft(ir, L), L)[:len(st)]
        out[:, ch] = st[:, ch] * (1 - mix) + y * mix
    return out


# ---------------- instrumen ----------------
def pad(f, dur, vol=.12, cerah=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.zeros(n)
    for det in (-0.12, 0, 0.12):
        ff = f * 2 ** (det / 12)
        for k, a in ((1, 1), (2, .35 * cerah), (3, .15 * cerah), (4, .06 * cerah)):
            s += a * np.sin(2 * np.pi * ff * k * t + rng.uniform(0, 6))
    s *= (1 + .15 * np.sin(2 * np.pi * .3 * t))
    return s / 6 * env(n, .9, .5, .85, 1.2) * vol


def keys(f, dur, vol=.16):
    """electric piano lembut (FM)"""
    n = int(dur * SR); t = np.arange(n) / SR
    mod = np.sin(2 * np.pi * f * 2 * t) * 1.2 * np.exp(-t * 4)
    s = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 1.6)
    s += .25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 6)
    return s * env(n, .004, .05, 1, .25) * vol


def bass(f, dur, vol=.22):
    n = int(dur * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .2 * np.sin(2 * np.pi * 2 * f * t)
    return s * env(n, .01, .2, .7, .15) * vol


def kick(vol=.5):
    n = int(.35 * SR); t = np.arange(n) / SR
    f = 50 + 70 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * vol


def snare(vol=.18):
    n = int(.25 * SR); t = np.arange(n) / SR
    s = highpass(rng.standard_normal(n), 1500) * np.exp(-t * 18) + .4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25)
    return lowpass(s, 6000) * vol


def hat(vol=.05):
    n = int(.06 * SR); t = np.arange(n) / SR
    return highpass(rng.standard_normal(n), 7000) * np.exp(-t * 70) * vol


# ---------------- musik ----------------
mus = np.zeros((N, 2))
# Adegan 1 (0 - S1 dtk): Am - F - Dm - E, lambat, suram
CH1 = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]]
L1 = S1 / 4
for k, ch in enumerate(CH1):
    for i, m in enumerate(ch):
        tambah(mus, k * L1, lowpass(pad(hz(m), L1 + .6, .11, .5), 1800), pan=(i - 1) * .4)
    tambah(mus, k * L1, bass(hz(ch[0] - 24), L1 - .2, .16))
# piano tunggal yang turun pelan
for k, m in enumerate((76, 72, 71, 69, 72, 69, 65, 64, 65, 62, 64, 68)):
    tambah(mus, .4 + k * (S1 - 1.2) / 12, keys(hz(m), 1.8, .065), pan=.2)

# Adegan 2-akhir (7-67 dtk): C - G - Am - F, 96 bpm, lo-fi santai positif
BPM = 96; B = 60 / BPM; BAR = 4 * B
PROG = [[48, [60, 64, 67, 71]], [43, [59, 62, 67, 74]], [45, [60, 64, 69, 72]], [41, [60, 65, 69, 76]]]
t0 = S1; bar = 0
MEL = [[76, 0, 1], [79, 1.5, .5], [76, 2, 1], [74, 3, 1]], [[74, 0, 1.5], [71, 1.5, .5], [74, 2, 2]], \
      [[72, 0, 1], [76, 1, 1], [79, 2, 1.5], [76, 3.5, .5]], [[77, 0, 1], [76, 1, 1], [74, 2, 2]]
while t0 < DUR - .5:
    root, ch = PROG[bar % 4]
    akhir = t0 + BAR > W(63.0)
    for i, m in enumerate(ch):
        tambah(mus, t0, pad(hz(m), BAR + .3, .055, .8), pan=(i - 1.5) * .3)
    # keys: rhythm chord stab di ketukan 1 dan 2.5 dan 3
    for bt in (0, 1.5, 2.5):
        for m in ch:
            tambah(mus, t0 + bt * B + rng.uniform(0, .012), keys(hz(m), .9, .045), pan=-.2)
    tambah(mus, t0, bass(hz(root), 2 * B, .2)); tambah(mus, t0 + 2.5 * B, bass(hz(root), 1.4 * B, .17))
    if bar >= 2 and not akhir and (bar // 4) % 2 == 0:  # melodi muncul setelah 2 bar, selang-seling 4 bar
        for m, bt, ln in MEL[bar % 4]:
            tambah(mus, t0 + bt * B, keys(hz(m), ln * B + .4, .075), pan=.25)
    if bar >= 1:
        for b in range(4):
            if b in (0, 2): tambah(mus, t0 + b * B, kick(.42))
            if b in (1, 3) and bar >= 2: tambah(mus, t0 + b * B, snare(.13))
            for h in (0, .5):
                tambah(mus, t0 + (b + h) * B + (.03 if h else 0), hat(.035 if h else .05), pan=.3)
        if bar % 2 == 1: tambah(mus, t0 + 3.5 * B, kick(.3))
    t0 += BAR; bar += 1

# fade adegan 1 -> 2, fade akhir
tt = np.arange(N) / SR
g = np.ones(N)
g *= np.clip((tt - 0) / 1.2, 0, 1)
g *= np.clip((DUR - tt) / 2.5, 0, 1)
mus = lowpass_st = np.stack([lowpass(mus[:, 0], 9000), lowpass(mus[:, 1], 9000)], 1)
mus = reverb(mus, 2.4, .28) * g[:, None]
# vinyl crackle tipis
crk = (rng.random(N) > .9994) * rng.standard_normal(N) * .05
mus += lowpass(highpass(crk + rng.standard_normal(N) * .0015, 800), 6000)[:, None] * g[:, None]

# ---------------- SFX ----------------
fx = np.zeros((N, 2))
_tambah = tambah
def tambah(buf, t, sig, pan=0.0):
    """SFX ditulis dengan waktu adegan lama; dipetakan ke waktu video baru"""
    return _tambah(buf, W(t) if buf is fx else t, sig, pan)


def whoosh(dur=.45, naik=True, vol=.22):
    n = int(dur * SR); t = np.arange(n) / SR
    noise = rng.standard_normal(n)
    lo = lowpass(highpass(noise, 200), 900); hi = lowpass(highpass(noise, 1500), 5000)
    p = np.clip(t / dur, 0, 1); p = p if naik else 1 - p
    out = lo * (1 - p) + hi * p * .8
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    return out * e * vol


def pop(f=600, vol=.35):
    n = int(.12 * SR); t = np.arange(n) / SR
    fr = f * (1 + 1.2 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 35) * vol


def ting(f=1568, vol=.22):
    n = int(1.2 * SR); t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6) + .3 * np.sin(2 * np.pi * f * 1.5 * t)
    return s * np.exp(-t * 3.5) * env(n, .002, .01, 1, .05) * vol


def tik(vol=.12, f=2200):
    n = int(.03 * SR); t = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * t) + .5 * highpass(rng.standard_normal(n), 3000)) * np.exp(-t * 200) * vol


def tap(vol=.25):
    n = int(.08 * SR); t = np.arange(n) / SR
    return (lowpass(rng.standard_normal(n), 2500) * .6 + np.sin(2 * np.pi * 180 * t)) * np.exp(-t * 80) * vol


def chime(notes, gap=.09, vol=.14):
    n = int((len(notes) * gap + 1.5) * SR); s = np.zeros(n)
    for i, m in enumerate(notes):
        x = ting(hz(m), vol); j = int(i * gap * SR); s[j:j + len(x)] += x[:n - j]
    return s


def thump(vol=.4):
    n = int(.3 * SR); t = np.arange(n) / SR
    return np.sin(2 * np.pi * (70 + 60 * np.exp(-t * 25)) * t) * np.exp(-t * 12) * vol


# Adegan 1 (waktu VO langsung, lewat _tambah): helaan napas, balon data menggembung,
# balon terbang membangun apotek jaringan lantai demi lantai, papan nama & spanduk promo
def kembang(vol=.12):
    n = int(.42 * SR); tt = np.arange(n) / SR
    f = 260 + 520 * (tt / .42) ** 1.5
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / .42) ** 2 * vol + highpass(rng.standard_normal(n), 2500) * .02 * np.sin(np.pi * tt / .42)
def dengung(dur=.5, vol=.08):
    n = int(dur * SR); tt = np.arange(n) / SR
    sq = np.sign(np.sin(2 * np.pi * 120 * tt)) * .5 + np.sin(2 * np.pi * 240 * tt) * .5
    kedip = (np.sin(2 * np.pi * 9 * tt) > -.2).astype(float)
    return lowpass(sq, 1800) * kedip * np.exp(-tt * 3) * vol
n = int(1.3 * SR); tt2 = np.arange(n) / SR
_tambah(fx, 1.2, lowpass(highpass(rng.standard_normal(n), 300), 1400) * np.sin(np.pi * tt2 / 1.3) ** 2 * .09)
for i in range(5):
    _tambah(fx, .55 + i * .7, kembang(.1), (i - 2) * .2)
_tambah(fx, 4.35, whoosh(.45, True, .2)); _tambah(fx, 12.9, whoosh(.45, False, .18))
for i, lt in enumerate((5.9, 6.7, 7.5, 8.3, 9.1)):
    _tambah(fx, lt - 1.3, whoosh(.9, True, .05), .4)
    _tambah(fx, lt, thump(.32)); _tambah(fx, lt + .02, pop(300 + 40 * i, .14), .3)
_tambah(fx, 9.55, dengung(.6, .09), .3); _tambah(fx, 9.7, ting(1318, .08), .3)
for t0 in (11.4, 11.65, 11.9):
    _tambah(fx, t0, pop(520, .22), .35)
# Adegan 2a: cari "aplikasi apotek" -> hasil teratas -> klik -> website
tt4 = 15.0
while tt4 < 16.4:
    _tambah(fx, tt4, tik(.06, 3000 + rng.uniform(-400, 400)), rng.uniform(-.3, .3)); tt4 += rng.uniform(.08, .14)
_tambah(fx, 16.45, tap(.18)); _tambah(fx, 16.7, whoosh(.3, True, .07)); _tambah(fx, 17.4, ting(1760, .08))
_tambah(fx, 18.9, tap(.24)); _tambah(fx, 19.45, whoosh(.35, True, .12), .3)
# zoom masuk/keluar (close-up POV)
for t0 in (8.6, 18.0, 29.4, 36.4):
    tambah(fx, t0 - .1, whoosh(.45, True, .2))
for t0 in (14.3, 28.5, 35.5, 48.8):
    tambah(fx, t0 - .05, whoosh(.5, False, .16))
# HP diangkat & dibalik, transisi layar
tambah(fx, 7.0, whoosh(.4, True, .15)); tambah(fx, 14.0, whoosh(.35, True, .12), .3)
tambah(fx, 29.5, whoosh(.35, True, .1), .3); tambah(fx, 32.15, whoosh(.3, True, .08), .3); tambah(fx, 36.3, whoosh(.35, True, .1), -.3)
tambah(fx, 53.95, whoosh(.45, True, .22), -.3)
tambah(fx, 40.55, whoosh(.45, True, .2)); tambah(fx, 48.45, whoosh(.45, False, .16))
# adegan 7: grafik laptop tumbuh, tooltip
tambah(fx, 43.1, whoosh(.9, True, .05)); tambah(fx, 45.0, tik(.08, 2600)); tambah(fx, 41.2, pop(700, .18), 0); tambah(fx, 41.35, pop(560, .18), -.4)
# angka 2000+ disorot
tambah(fx, 10.9, pop(900, .25)); tambah(fx, 10.95, ting(2093, .1))
# tap layar
for t0 in (13.8, 15.05, 32.0):
    tambah(fx, t0, tap(.22))
# ketik keyboard
for a, b in ((15.65, 18.6), (29.9, 30.85), (36.45, 37.1)):
    tt4 = a
    while tt4 < b:
        tambah(fx, tt4, tik(.06, 3000 + rng.uniform(-400, 400)), rng.uniform(-.3, .3))
        tt4 += rng.uniform(.08, .16)
# pop per gelembung chat
for t0, f in ((15.1, 620), (18.9, 620), (20.4, 520), (21.2, 520), (37.2, 620), (39.0, 520)):
    tambah(fx, t0, pop(f, .3))
# poin keamanan keluar dari layar
tambah(fx, 21.45, whoosh(.4, True, .14)); tambah(fx, 21.5, pop(500, .25))
for i in range(7):
    tambah(fx, 21.75 + i * .5, pop(560 + 70 * i, .22), (i % 2 - .5) * .5)
tambah(fx, 26.5, whoosh(.4, False, .12))
# hasil pencarian & sorotan
tambah(fx, 31.0, whoosh(.3, True, .06)); tambah(fx, 31.45, ting(1760, .06)); tambah(fx, 32.85, ting(1760, .06))
# centang hijau & ceklis "lebih tenang"
for t0 in (26.9, 39.3):
    tambah(fx, t0, chime([84, 88, 91], .07, .12))
tambah(fx, 33.6, chime([79, 84, 88, 91], .07, .12)); tambah(fx, 33.6, pop(600, .2))
tambah(fx, 35.0, whoosh(.35, False, .08))
# adegan 8: HP dibalik pamer logo + 3 centang di atas kepala
tambah(fx, 50.0, whoosh(.5, True, .14)); tambah(fx, 52.85, chime([91, 96], .08, .08))
for i, t0 in enumerate((51.0, 51.35, 51.7)):
    tambah(fx, t0, ting(hz(79 + 4 * i), .16), (i - 1) * .4)
# adegan 9: poster promo + punch + perisai
tambah(fx, 55.45, thump(.35)); tambah(fx, 55.45, pop(500, .3)); tambah(fx, 55.5, chime([79, 84, 88, 91], .06, .1))
tambah(fx, 57.2, thump(.3)); tambah(fx, 60.85, whoosh(.4, True, .14), .5)
tambah(fx, 61.35, pop(700, .25)); tambah(fx, 61.4, ting(1760, .1))
# penutup: karakter bertanya, 3 centang, logo
tambah(fx, 63.0, whoosh(.5, True, .08))
for i, t0 in enumerate((63.5, 63.68, 63.86)):
    tambah(fx, t0, ting(hz(84 + 3 * i), .14))
tambah(fx, 64.1, pop(700, .2))
fx = reverb(fx, 1.0, .12)

# ---------------- simpan ----------------
def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)

GAIN = 10 ** (-1.8 / 20)  # campuran ~ -20 LUFS (diukur dengan ffmpeg ebur128)
tulis('musik.wav', mus * .9 * GAIN)
tulis('sfx.wav', fx * GAIN)
mix = (mus * .9 + fx) * GAIN
tulis('campuran.wav', mix)
print('musik rms %.1f dB, sfx rms %.1f dB, campuran puncak %.2f' % (rms_db(mus), rms_db(fx), np.max(np.abs(mix))))
