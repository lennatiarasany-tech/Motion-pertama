#!/usr/bin/env python3
"""Musik latar + SFX untuk 'Apotek Sani vs Apotek Aya' — disintesis dengan numpy (tanpa sampel luar).

Hasil: assets/audio/soundtrack.wav (stereo 44,1 kHz, 76 dtk), level total ±-20 LUFS supaya VO
yang direkam sendiri tetap dominan di CapCut.

Suasana:  0–9    ceria & penasaran (marimba + pizzicato)
          9–40   komedi ringan (oom-pah tuba + pizz) — split screen
          40–55  lembut, mengantar ke twist
          55–59  HENING total (musik berhenti; 55–56 = jeda 1 detik sebelum "…dulu apotek saya.")
          59–76  hangat & penuh harapan (piano + pad)
"""
import numpy as np, wave, pathlib

SR = 44100
DUR = 108.2
N = int(SR * DUR)
rng = np.random.default_rng(7)
import re as _re, json as _json
_src = pathlib.Path(__file__).with_name('scene.html').read_text(encoding='utf-8')
WARP = _json.loads(_re.search(r'const WARP = (\[.*?\]);', _src).group(1))


def w(tc):
    """detik cerita -> detik video (kebalikan peta WARP di scene.html)"""
    for (a, ta), (b, tb) in zip(WARP, WARP[1:]):
        if tc <= tb:
            return a + (b - a) * (tc - ta) / (tb - ta) if tb > ta else a
    return WARP[-1][0]


TA1, TB1, TC1, TD0 = w(9.0), w(40.0), w(55.0), w(59.0) - .1
musik = np.zeros((N, 2))
sfx = np.zeros((N, 2))


def mf(m):
    return 440.0 * 2 ** ((m - 69) / 12)


NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def nm(s):  # 'C5', 'F#4', 'Bb3'
    n = NOTE[s[0]]; i = 1
    if s[i] == '#': n += 1; i += 1
    elif s[i] == 'b': n -= 1; i += 1
    return 12 * (int(s[i:]) + 1) + n


def add(buf, t0, sig, vol=1.0, pan=0.0):
    i0 = int(t0 * SR)
    if i0 >= N or i0 + len(sig) <= 0:
        return
    if i0 < 0:
        sig = sig[-i0:]; i0 = 0
    sig = sig[:N - i0]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    buf[i0:i0 + len(sig), 0] += sig * vol * l * 1.414
    buf[i0:i0 + len(sig), 1] += sig * vol * r * 1.414


def tt(d):
    return np.arange(int(d * SR)) / SR


def env(t, a=.005, dec=4.0, rel=None, dur=None):
    e = np.minimum(1, t / a) * np.exp(-t * dec)
    if dur is not None:
        e *= np.clip((dur - t) / .03, 0, 1)
    return e


# ---------------- instrumen ----------------
def marimba(f, d=.6):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 14)) * env(t, .003, 7)


def pizz(f, d=.4):
    t = tt(d)
    s = sum(np.sin(2 * np.pi * f * n * t) / n * np.exp(-t * (6 + 3 * n)) for n in range(1, 7))
    return s * env(t, .004, 5)


def tuba(f, d=.28):
    t = tt(d)
    s = sum(np.sin(2 * np.pi * f * n * t) * (1 / n ** 1.3) for n in range(1, 9))
    return s * np.minimum(1, t / .02) * np.clip((d - t) / .06, 0, 1) * .6


def bass(f, d=.45):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)) * env(t, .006, 3.5, dur=d)


def piano(f, d=2.4):
    t = tt(d)
    s = sum(np.sin(2 * np.pi * f * n * t * (1 + .0007 * n)) / n ** 1.6 * np.exp(-t * (1.1 + .9 * n)) for n in range(1, 8))
    return s * np.minimum(1, t / .004) * np.clip((d - t) / .2, 0, 1)


def pad(fs, d, att=1.0):
    t = tt(d)
    s = np.zeros_like(t)
    for f in fs:
        for det in (-.004, .004):
            s += sum(np.sin(2 * np.pi * f * (1 + det) * n * t + n) / n ** 2 for n in range(1, 6))
    e = np.minimum(1, t / att) * np.clip((d - t) / att, 0, 1)
    return s * e / len(fs) * .5


def hat(d=.05):
    t = tt(d)
    n = rng.standard_normal(len(t))
    n = np.diff(n, prepend=0)
    return n * np.exp(-t * 70) * .25


def noise(d):
    return rng.standard_normal(int(d * SR))


def lowpass(x, a):  # filter 1-kutub sederhana
    y = np.zeros_like(x); acc = 0.0
    # vektorisasi lewat lfilter manual dalam blok
    from itertools import accumulate
    out = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc)
        out[i] = acc
    return out


def lp_fast(x, cutoff):
    X = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (fr / cutoff) ** 4)
    return np.fft.irfft(X, len(x))


def bp_fast(x, lo, hi):
    X = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    X *= (1 / (1 + (fr / hi) ** 4)) * (1 - 1 / (1 + (fr / lo) ** 4))
    return np.fft.irfft(X, len(x))


# ---------------- MUSIK ----------------
CH = {'C': ['C4', 'E4', 'G4'], 'Am': ['A3', 'C4', 'E4'], 'F': ['F3', 'A3', 'C4'], 'G': ['G3', 'B3', 'D4'],
      'Dm': ['D4', 'F4', 'A4'], 'Bb': ['Bb3', 'D4', 'F4'], 'Em': ['E4', 'G4', 'B4']}
ROOT = {'C': 'C2', 'Am': 'A1', 'F': 'F2', 'G': 'G2', 'Dm': 'D2', 'Bb': 'Bb1', 'Em': 'E2'}

# A: 0–9 ceria & penasaran, 112 bpm
b = 60 / 112
prog = ['C', 'Am', 'F', 'G'] * 2
mel = [['E5', None, 'G5', 'A5', None, 'G5', 'E5', None], ['C5', None, 'E5', 'F#5', 'G5', None, 'E5', None],
       ['A5', None, 'G5', 'F5', None, 'A5', 'C6', None], ['B5', None, 'G5', None, 'D5', 'F5', 'G5', None]] * 2
for bar, ch in enumerate(prog):
    t0 = .05 + bar * 4 * b
    if t0 > TA1: break
    add(musik, t0, bass(mf(nm(ROOT[ch]) + 12)), .5)
    add(musik, t0 + 2 * b, bass(mf(nm(ROOT[ch]) + 19)), .4)
    for i, n in enumerate(mel[bar]):
        tn = t0 + i * b / 2
        if n and tn < TA1: add(musik, tn, marimba(mf(nm(n))), .32, pan=.25)
    for k in range(8):
        tk = t0 + k * b / 2 + b / 4
        if tk < TA1: add(musik, tk, hat(), .5 if k % 2 else .3, pan=-.4)
    for k in (1, 3):
        for j, n in enumerate(CH[ch]):
            if t0 + k * b < TA1: add(musik, t0 + k * b, pizz(mf(nm(n) + 12)), .12, pan=-.2 + j * .2)

# B: 9–40 komedi ringan (oom-pah), 112 bpm
progB = ['F', 'C', 'G', 'C', 'F', 'C', 'Dm', 'G']
melB = [['A4', 'C5', 'F5', None], ['E5', None, 'G5', 'E5'], ['D5', 'B4', 'G4', None], ['C5', None, None, 'G4'],
        ['A4', 'C5', 'F5', 'A5'], ['G5', 'E5', 'C5', None], ['D5', 'F5', 'A5', 'F5'], ['G5', None, 'B4', None]]
t0 = TA1; bar = 0
while t0 < TB1:
    ch = progB[bar % 8]
    r = nm(ROOT[ch]) + 12
    for k in range(4):
        tk = t0 + k * b
        if tk >= TB1: break
        if k % 2 == 0:
            add(musik, tk, tuba(mf(r if k == 0 else r + 7)), .42)
        else:
            for j, n in enumerate(CH[ch]): add(musik, tk, pizz(mf(nm(n) + 12), .3), .11, pan=-.25 + j * .25)
        n = melB[bar % 8][k]
        if n and bar % 4 in (0, 1, 2): add(musik, tk + (b / 2 if bar % 2 else 0), marimba(mf(nm(n)), .5), .2, pan=.3)
        add(musik, tk + b / 2, hat(), .28, pan=-.5)
    t0 += 4 * b; bar += 1

# C: 40–55 lembut, 90 bpm
b2 = 60 / 90
progC = ['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'G']
t0 = TB1; bar = 0
while t0 < TC1:
    ch = progC[bar % 8]
    add(musik, t0, pad([mf(nm(n)) for n in CH[ch]], 4 * b2 + .6, .6), .16)
    add(musik, t0, bass(mf(nm(ROOT[ch]) + 12), 1.2), .32)
    arp = CH[ch] + [CH[ch][1]]
    for k in range(8):
        tk = t0 + k * b2 / 2
        if tk < TC1: add(musik, tk, pizz(mf(nm(arp[k % 4]) + 12), .5), .13, pan=(-.3 if k % 2 else .3))
    t0 += 4 * b2; bar += 1

# D: 59.3–76 hangat & penuh harapan, 76 bpm
b3 = 60 / 88
progD = ['F', 'Am', 'Bb', 'C', 'F', 'Dm', 'Bb', 'C', 'F']
t0 = TD0; bar = 0
while t0 < DUR - .5 and bar < len(progD):
    ch = progD[bar]
    last = bar == len(progD) - 1
    dur = (DUR - t0) if last else 4 * b3 + .8
    add(musik, t0, pad([mf(nm(n)) for n in CH[ch]], dur, 1.2), .2)
    add(musik, t0, piano(mf(nm(ROOT[ch]) + 12), min(dur, 3.0)), .3)
    arp = [CH[ch][0], CH[ch][1], CH[ch][2], CH[ch][1]]
    for k in range(8 if not last else 4):
        tk = t0 + k * b3 / 2
        if tk < DUR - .4: add(musik, tk, piano(mf(nm(arp[k % 4]) + 12), 2.0), .16 + .02 * (k % 2), pan=(-.25 if k % 2 else .25))
    if bar >= 4 and not last:  # melodi naik penuh harapan
        top = ['A5', 'C6', 'D6', 'E6'][bar - 4]
        add(musik, t0 + b3, piano(mf(nm(top)), 2.6), .14, pan=.1)
    if last:
        add(musik, t0 + .02, piano(mf(nm('F5')), 3.5), .16); add(musik, t0 + .04, piano(mf(nm('A5')), 3.5), .12)
    t0 += 4 * b3; bar += 1

# reverb sederhana (IR derau meluruh) untuk musik
ir_t = tt(1.6)
ir = rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.2) * .022
ir[0] = 1.0
for ch in range(2):
    L = len(musik) + len(ir)
    musik[:, ch] = np.fft.irfft(np.fft.rfft(musik[:, ch], L) * np.fft.rfft(np.roll(ir, ch * 37), L), L)[:len(musik)]

# otomasi volume musik
tm = np.arange(N) / SR
g = np.ones(N)
g *= np.where((tm >= TA1) & (tm < TB1), .78, 1)             # di bawah dialog split
g *= 1 - .85 * np.clip((tm - w(27.05)) / .12, 0, 1) * np.clip((w(28.6) - tm) / .3, 0, 1)   # ruang untuk "dun dun dunnn"
T53 = w(53.0)
g *= np.where((tm < T53) | (tm >= TC1), 1, 1 - (tm - T53) / (TC1 - T53) * .35)  # mengecil menjelang twist
g *= np.clip((TC1 - tm) / .04, 0, 1) * (tm < TC1) + (tm >= TD0) * np.clip((tm - TD0) / 2.5, 0, 1)
g *= np.clip((DUR - tm) / 1.5, 0, 1)
musik *= g[:, None]


# ---------------- SFX ----------------
def whoosh(d=.35, naik=False):
    n = noise(d); t = tt(d)
    e = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    x = bp_fast(n, 300, 2500 if not naik else 4000) * e
    return x / np.abs(x).max()


def pop(f=600):
    t = tt(.09)
    fr = f * (1 + 1.5 * np.exp(-t * 60))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 40)


def chime(fs, d=1.2):
    t = tt(d)
    s = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 3) + .3 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 7) for f in fs)
    return s / len(fs)


def ding(f=1320):
    t = tt(.5)
    return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t * 9)


def brass(notes, d):
    t = tt(d)
    s = sum(sum(np.sin(2 * np.pi * mf(nm(n)) * k * t) / k ** 1.1 for k in range(1, 10)) for n in notes)
    e = np.minimum(1, t / .025) * np.clip((d - t) / .12, 0, 1) * (1 + .15 * np.sin(2 * np.pi * 5.5 * t) * np.clip(t - .3, 0, 1))
    return s * e / len(notes)


def bwomp():
    t = tt(.55)
    fr = 300 * np.exp(-t * 2.2)
    s = sum(np.sin(2 * np.pi * np.cumsum(fr) * k / SR) / k for k in range(1, 6))
    return s * np.minimum(1, t / .01) * np.clip((.55 - t) / .1, 0, 1)


def angin(d):
    n = noise(d); t = tt(d)
    x = lp_fast(n, 600) * (.6 + .4 * np.sin(2 * np.pi * .7 * t)) * np.sin(np.pi * t / d)
    return x / np.abs(x).max()


def mobil(d):
    t = tt(d)
    f = 70 * (1 + .25 * np.tanh((d / 2 - t) * 2))
    s = sum(np.sin(2 * np.pi * np.cumsum(f) * k / SR) / k for k in range(1, 8)) + .4 * lp_fast(noise(d), 900)
    return s * np.exp(-((t - d / 2) / (d / 3.2)) ** 2)


def coret(d):
    n = noise(d); t = tt(d)
    m = (np.sin(2 * np.pi * 7 * t) > -.2).astype(float)
    x = bp_fast(n, 1500, 5000) * m * np.minimum(1, t / .02) * np.clip((d - t) / .05, 0, 1)
    return x / np.abs(x).max()


def kilauSfx():
    return sum(np.pad(ding(f), (int(i * .06 * SR), int(.8 * SR)))[:int(.8 * SR)] for i, f in enumerate([1568, 2093, 2637, 3136])) / 3


S = []  # (detik, sinyal, volume, pan)
S += [(.0, whoosh(.45), .5, 0), (.1, pop(500), .4, 0), (.24, pop(600), .4, 0), (.38, pop(700), .4, 0), (.55, pop(900), .5, 0), (.5, brass(['C4', 'E4', 'G4'], .25), .25, 0)]
S += [(2.15, whoosh(.3), .4, -.5), (2.35, kilauSfx(), .35, -.4)]
S += [(4.0, whoosh(.3), .4, .5), (5.9, whoosh(.3), .5, 0), (7.35, whoosh(.3), .55, .3), (7.5, angin(1.5), .4, 0)]
S += [(8.9, whoosh(.3), .5, 0), (9.15, chime([1046, 784], 1.0), .25, 0), (9.3, ding(1760), .15, .3)]
# pop balon dialog
import json, re
src = pathlib.Path(__file__).with_name('scene.html').read_text(encoding='utf-8')
for m in re.finditer(r"\{p: '([AS])', who: '\w+',\s+a: ([\d.]+), b: ([\d.]+), txt: '([^']*)'\}", src):
    p, a, b_, txt = m.group(1), float(m.group(2)), float(m.group(3)), m.group(4)
    parts = re.split(r'(?<=[.?!])\s+(?=[A-Z0-9])', txt)
    grup, cur = [], ''
    for q in parts:
        if cur and len((cur + ' ' + q).split()) > 9: grup.append(cur); cur = q
        else: cur = (cur + ' ' + q) if cur else q
    grup.append(cur)
    tot = sum(len(g.split()) for g in grup); acc = a
    for g_ in grup:
        S.append((acc - .03, pop(650 if p == 'A' else 820), .32, .2 if p == 'S' else -.2))
        acc += (b_ - a) * len(g_.split()) / tot
S += [(16.3, bwomp(), .4, -.2)]
S += [(27.25, brass(['D3', 'F3', 'A3'], .32), .55, 0), (27.65, brass(['D3', 'F3', 'A3'], .32), .55, 0), (28.05, brass(['C#3', 'E3', 'G3', 'Bb3'], 1.5), .6, 0)]
S += [(28.45, kilauSfx(), .35, .3), (31.9, chime([1318, 1568, 2093], 1.0), .28, .2)]
S += [(39.9, whoosh(.3), .5, 0), (41.2, mobil(w(43.2) - w(41.2)), .35, 0), (43.35, whoosh(.5), .35, 0), (44.75, ding(1568), .2, .3)]
S += [(45.9, whoosh(.3), .5, 0), (46.2, pop(600), .35, 0)]
for i in range(5):
    S.append((46.8 + i * 1.05 + .12, ding(1046 * 2 ** (i * 2 / 12)), .3, 0))
S += [(52.95, whoosh(.9, True), .45, 0), (53.6, kilauSfx(), .25, 0)]
S += [(60.6, whoosh(.25), .2, 0), (61.6, coret(w(64.4) - w(61.6)), .16, .3), (64.5, coret(.5), .16, .3)]
for i in range(3):
    S.append((65.1 + i * .7, coret(.6), .14, .3))
S += [(67.9, whoosh(.3), .5, 0), (68.15, pop(700), .3, 0), (71.9, whoosh(.3), .5, 0), (72.15, pop(500), .45, 0), (72.35, pop(700), .45, 0), (72.7, pop(900), .45, 0)]
H0, H1 = w(55.0), w(56.0)
for t0, sig, v, pan in S:
    if 55.0 <= t0 < 56.0:
        continue  # jeda hening wajib
    add(sfx, w(t0), sig, v, pan)
sfx[int(H0 * SR):int(H1 * SR)] = 0

# ---------------- campur & level ----------------
def rms_db(x):
    return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)

aktif = np.abs(musik).sum(1) > 1e-6
musik *= 10 ** ((-23 - rms_db(musik[aktif])) / 20)   # musik latar ±-23 dBFS RMS
pk = np.abs(sfx).max()
sfx *= 10 ** (-10 / 20) / pk                       # puncak SFX -10 dBFS
mix = musik + sfx
mix *= min(1, 10 ** (-3 / 20) / np.abs(mix).max())
mix[int(H0 * SR):int(H1 * SR)] = 0
out = pathlib.Path(__file__).with_name('assets') / 'audio' / 'soundtrack.wav'
out.parent.mkdir(parents=True, exist_ok=True)
with wave.open(str(out), 'wb') as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes((np.clip(mix, -1, 1) * 32767).astype('<i2').tobytes())
print('tulis', out, f'musik RMS {rms_db(musik[aktif]):.1f} dBFS, puncak total {20*np.log10(np.abs(mix).max()):.1f} dBFS')


# =====================================================================
# VO (rekaman user dari ElevenLabs) -> dipotong per kalimat & ditempatkan
# =====================================================================
import subprocess
VO_DIR = pathlib.Path(__file__).with_name('assets') / 'audio' / 'vo'


def muat_mp3(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, '<i2').reshape(-1, 2).astype(float) / 32768


# (file, potong_mulai, potong_akhir, ucapan_mulai_di_klip, detik_video_ucapan, volume, pembicara, teks)
KLIP = [
    ('narator-dhawa', 0.00, 11.02, 0.00, 0.30, 1, 'Narasi', 'Di jalan yang sama, ada dua apotek. Apotek Aya: baru, luas, ber-AC. Apotek Sani: kecil dan sederhana.'),
    ('narator-dhawa', 11.06, 15.30, 11.14, 11.70, 1, 'Narasi', 'Tapi yang selalu ramai justru Apotek Sani. Kenapa, ya?'),
    ('bapak-mahaputra', 0.00, 4.25, 0.00, 17.00, 1, 'Bapak A (layar atas)', 'Permisi, Mbak. Ada obat batuk merek X? Buat anak saya.'),
    ('sani-jessica', 0.00, 2.70, 0.00, 21.30, 1, 'Apoteker Sani (layar bawah)', 'Selamat siang, Pak! Ada yang bisa dibantu?'),
    ('bapak-mahaputra', 7.08, 9.98, 7.18, 24.00, 1, 'Bapak B (layar bawah)', 'Ada obat batuk merek X, Mbak? Buat anak saya.'),
    ('aya-defasyalala', 0.00, 1.72, 0.00, 26.95, 1, 'Apoteker Aya (layar atas)', 'Kosong, Pak.'),
    ('sani-jessica', 2.92, 8.45, 2.99, 28.82, 1, 'Apoteker Sani (layar bawah)', 'Anaknya umur berapa, Pak? Batuknya berdahak atau kering? Ada demam juga?'),
    ('bapak-mahaputra', 10.22, 13.68, 10.31, 34.33, 1, 'Bapak B (layar bawah)', 'Lima tahun. Berdahak, nggak demam.'),
    ('bapak-mahaputra', 4.50, 5.88, 4.58, 37.75, 1, 'Bapak A (layar atas)', 'Ada yang lain, nggak?'),
    ('aya-defasyalala', 1.95, 6.14, 2.02, 39.10, 1, 'Apoteker Aya (layar atas)', 'Lihat aja di rak sebelah, Pak. Yang botol oranye.'),
    ('sani-jessica', 8.72, 15.18, 8.79, 44.77, 1, 'Apoteker Sani (layar bawah)', 'Merek X lagi kosong, Pak. Tapi ini isinya sama, cocok untuk anak, dan harganya lebih hemat.'),
    ('bapak-mahaputra', 13.80, 15.49, 13.88, 51.11, 1, 'Bapak B (layar bawah)', 'Wah, boleh, Mbak!'),
    ('sani-jessica', 15.44, 24.69, 15.51, 52.92, 1, 'Apoteker Sani (layar bawah)', 'Diminum tiga kali sehari, satu sendok takar ini, ya. Kalau tiga hari belum membaik, sebaiknya dibawa ke dokter. Semoga adeknya cepat sembuh, Pak.'),
    ('bapak-mahaputra', 5.95, 6.80, 6.05, w(35.4), .45, 'Bapak A (layar atas, pelan)', '(menghela napas)'),
    ('aya-defasyalala', 6.20, 7.00, 6.28, w(35.4) + .9, .45, 'Apoteker Aya (layar atas, pelan)', '(cekikikan lihat HP)'),
    ('narator-dhawa', 15.48, 22.45, 15.56, 63.70, 1, 'Narasi', 'Satu pulang dengan lega. Satu lagi pulang dengan tangan kosong… lalu menyeberang jalan.'),
    ('narator-dhawa', 22.50, 29.20, 22.60, 70.90, 1, 'Narasi', 'Karena sering kali, yang membuat pasien kembali bukan bangunannya… tapi orang-orang di dalamnya.'),
    ('narator-dhawa', 29.30, 30.95, 29.39, 78.10, 1, 'Narasi', 'Dan Apotek Aya itu…'),
    ('narator-dhawa', 31.64, 33.48, 31.73, 80.75, 1, 'Narasi', '…dulu apotek saya.'),
    ('narator-dhawa', 33.62, 49.95, 33.71, 83.70, 1, 'Narasi', 'Saya pikir pasien datang karena bangunan yang bagus. Ternyata, mereka datang karena merasa diperhatikan. Sejak itu, saya bikin SOP pelayanan, supaya semua petugas melayani dengan cara yang sama… bukan cuma yang kebetulan ramah.'),
    ('narator-dhawa', 50.02, 53.25, 50.12, 100.40, 1, 'Narasi', 'Pelan-pelan, Apotek Aya mulai ramai lagi.'),
    ('narator-dhawa', 53.30, 56.92, 53.39, 104.30, 1, 'Narasi', 'Nah, apotekmu sudah punya SOP pelayanan seperti ini?'),
]
sumber = {}
for f in {k[0] for k in KLIP}:
    a = muat_mp3(VO_DIR / f'{f}.mp3')
    akt = a[np.abs(a).max(1) > .02]
    a *= 10 ** ((-17 - rms_db(akt)) / 20)        # samakan level tiap suara (±-17 dBFS RMS)
    sumber[f] = a
vo = np.zeros((N, 2))
baris = []
for f, a0, a1, u0, tv, vol, siapa, teks in KLIP:
    seg = sumber[f][int(a0 * SR):int(a1 * SR)].copy()
    fd = int(.012 * SR); r = np.linspace(0, 1, fd)[:, None]
    seg[:fd] *= r; seg[-fd:] *= r[::-1]
    mulai = tv - (u0 - a0)
    add(vo, mulai, seg[:, 0] * 0 + seg.mean(1), vol, 0)
    baris.append((tv, tv + (a1 - u0) - .1, siapa, teks))
vo[int(H0 * SR):int(H1 * SR)] = 0

# ducking musik saat ada VO
envl = np.abs(vo).max(1)
k = int(.25 * SR)
envl = np.convolve(envl, np.ones(k) / k, mode='same')
duck = 1 - .5 * np.clip(envl / .02, 0, 1)
final = vo + musik * duck[:, None] + sfx * .85
final[int(H0 * SR):int(H1 * SR)] = 0
tmp = pathlib.Path(__file__).with_name('assets') / 'audio' / '_final_raw.wav'
with wave.open(str(tmp), 'wb') as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR)
    wv.writeframes((np.clip(final * .5, -1, 1) * 32767).astype('<i2').tobytes())
outf = tmp.with_name('final-dengan-vo.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), str(outf)], check=True)
tmp.unlink()
print('tulis', outf)

# timing-vo.txt (detik di video baru)
def adegan(t):
    batas = [w(x) for x in (6, 9, 16, 23, 33, 40, 46, 53, 59, 68, 72)]
    return 1 + sum(t >= b for b in batas)
txt = ['TIMING VO — Apotek Sani vs Apotek Aya (versi mengikuti rekaman VO, durasi video %.1f detik, 30 fps)' % DUR,
       'Format: [mulai – selesai detik]  Pembicara: kalimat',
       'Catatan: detik %.2f–%.2f hening total (musik & suara berhenti) sebelum "…dulu apotek saya."' % (H0, H1), '']
last = 0
for a, b_, siapa, teks in sorted(baris):
    ad = adegan(a)
    if ad != last:
        txt.append(''); txt.append(f'— Adegan {ad} —'); last = ad
    txt.append(f'[{a:5.1f} – {b_:5.1f}]  {siapa}: {teks}')
pathlib.Path(__file__).with_name('timing-vo.txt').write_text('\n'.join(txt) + '\n', encoding='utf-8')
print('tulis timing-vo.txt')
