#!/usr/bin/env python3
"""Musik latar (piano disintesis) + SFX untuk gaji-owner-apotek.
Tanpa VO. Hasil: assets/audio/musik.wav, assets/audio/sfx.wav, assets/audio/latar.wav (gabungan).
Musik dinormalkan ke sekitar -20 LUFS supaya rendah di bawah VO yang direkam sendiri.
Jalankan: python3 buat_audio.py"""
import json, pathlib, subprocess
import numpy as np

SR = 44100
_W = json.load(open(pathlib.Path(__file__).resolve().parent / 'warp.json'))
DUR = _W['dur']
N = int(SR * DUR)
_WN = np.array([w[0] for w in _W['warp']]); _WO = np.array([w[1] for w in _W['warp']])


def M(lama):
    """detik animasi lama -> detik video baru"""
    return float(np.interp(lama, _WO, _WN))

P0 = pathlib.Path(__file__).resolve().parent
DIR = P0 / 'assets' / 'audio'
DIR.mkdir(parents=True, exist_ok=True)
rs = np.random.default_rng(7)


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


NOTE = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}


def nm(s):
    """'A4' -> midi"""
    nama, okt = s[:-1], int(s[-1])
    return 12 * (okt + 1) + NOTE[nama]


def piano(f, dur, vel, cerah=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for h in range(1, 10):
        fh = f * h * np.sqrt(1 + 0.00035 * h * h)
        if fh > 16000:
            break
        amp = (1 / h ** (1.55 - 0.35 * (cerah - 1)))
        dec = np.exp(-t * (0.45 + 0.55 * h) * (f / 261.6) ** 0.35)
        out += amp * np.sin(2 * np.pi * fh * t + rs.uniform(0, 6.28)) * dec
    hammer = rs.normal(0, 1, n) * np.exp(-t * 180) * 0.04
    att = np.minimum(1, t / 0.005)
    rel = np.minimum(1, (dur - t) / 0.25)
    return (out + hammer) * att * np.clip(rel, 0, 1) * vel * 0.25


def pad(f, dur, vel):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for d in (-0.12, 0.0, 0.12):
        ff = f * 2 ** (d / 12)
        for h in (1, 2, 3):
            out += np.sin(2 * np.pi * ff * h * t + rs.uniform(0, 6.28)) / h ** 1.6
    env = np.minimum(1, t / 0.9) * np.clip((dur - t) / 1.2, 0, 1)
    return out * env * vel * 0.05


def bel(f, dur, vel):
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in ((1, 1, 2.2), (2.756, .45, 4.5), (5.404, .25, 8), (8.93, .12, 12)))
    return out * np.minimum(1, t / 0.002) * vel * 0.2


def taruh(buf, sig, at, pan=0.0):
    i = int(at * SR)
    if i >= N:
        return
    sig = sig[:N - i]
    l, r = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    buf[0, i:i + len(sig)] += sig * l
    buf[1, i:i + len(sig)] += sig * r


def reverb(buf, detik=2.4, basah=0.3):
    n = int(detik * SR)
    t = np.arange(n) / SR
    out = np.zeros_like(buf)
    for c in range(2):
        ir = rs.normal(0, 1, n) * np.exp(-t * 6.9 / detik)
        ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
        ir /= np.sqrt(np.sum(ir ** 2))
        m = len(buf[c]) + n
        size = 1 << (m - 1).bit_length()
        wet = np.fft.irfft(np.fft.rfft(buf[c], size) * np.fft.rfft(ir, size), size)[: len(buf[c])]
        out[c] = buf[c] * (1 - basah) + wet * basah
    return out


# ------------------------------------------------------------------ MUSIK
mus = np.zeros((2, N))

# Bagian A (0–42 dtk): piano pelan & melankolis, 60 bpm, satu akor per 4 detik
A = [('A2', ['A3', 'C4', 'E4'], 'E5'), ('F2', ['F3', 'A3', 'C4'], 'C5'), ('C3', ['C4', 'E4', 'G4'], 'G4'), ('G2', ['G3', 'B3', 'D4'], 'B4'),
     ('A2', ['A3', 'C4', 'E4'], 'C5'), ('F2', ['F3', 'A3', 'C4'], 'A4'), ('D3', ['D4', 'F4', 'A4'], 'F4'), ('E2', ['E3', 'G#3', 'B3'], 'E4'),
     ('A2', ['A3', 'C4', 'E4'], 'E5'), ('F2', ['F3', 'A3', 'C4'], 'C5'), ('A2', ['A3', 'C4', 'E4'], 'A4')]
for i, (bas, ak, mel) in enumerate(A):
    t0 = 0.2 + i * 4.0
    if t0 > M(41.3) - 1.0:
        break
    v = 0.55 if i else 0.4
    taruh(mus, piano(midi(nm(bas)), 4.6, v * 0.9), t0, -0.2)
    taruh(mus, piano(midi(nm(bas) + 7), 3.0, v * 0.45), t0 + 2.0, -0.2)
    pola = [ak[0], ak[1], ak[2], ak[1]]
    for j, nn in enumerate(pola):
        taruh(mus, piano(midi(nm(nn) + 12), 2.4, v * 0.42), t0 + 0.5 + j * 0.9 + (0.03 if j % 2 else 0), 0.15)
    if i >= 1:
        taruh(mus, piano(midi(nm(mel) + 12), 3.4, v * 0.5), t0 + 1.5, 0.25)
    if i >= 4:
        taruh(mus, pad(midi(nm(ak[0])), 4.2, 0.8), t0, 0)
fadeA = np.ones(N)
tt = np.arange(N) / SR
F0 = M(41.3) - 1.6
fadeA[(tt > F0)] = np.clip(1 - (tt[tt > F0] - F0) / (M(42.0) - F0), 0, 1)
mus *= fadeA

# Bagian B (47–70 dtk): hangat & lebih cerah, 76 bpm, C mayor
musB = np.zeros((2, N))
beat = 60 / 76
B = [('F2', ['F4', 'A4', 'C5'], 'A5'), ('C3', ['E4', 'G4', 'C5'], 'G5'), ('G2', ['D4', 'G4', 'B4'], 'D5'), ('A2', ['C4', 'E4', 'A4'], 'E5'),
     ('F2', ['F4', 'A4', 'C5'], 'F5'), ('G2', ['D4', 'G4', 'B4'], 'G5'), ('C3', ['E4', 'G4', 'C5'], 'C6')]
t0 = M(47.0) + 0.15
_n = max(len(B), int(round((DUR - t0 - 4 * beat * 2.2) / (4 * beat))) + 1)
B = (B[:-1] * 4)[:_n - 1] + [B[-1]]
for i, (bas, ak, mel) in enumerate(B):
    akhir = i == len(B) - 1
    pjg = 4 * beat * (2.2 if akhir else 1)
    taruh(musB, piano(midi(nm(bas)), pjg + .6, .6, 1.2), t0, -0.25)
    taruh(musB, piano(midi(nm(bas) + 12), pjg, .3, 1.2), t0 + 2 * beat, -0.25)
    taruh(musB, pad(midi(nm(ak[0]) - 12), pjg + .8, 1.0), t0, 0)
    taruh(musB, pad(midi(nm(ak[1]) - 12), pjg + .8, .8), t0, 0)
    langkah = [ak[0], ak[1], ak[2], ak[1], ak[0], ak[2], ak[1], ak[2]]
    for j, nn in enumerate(langkah if not akhir else langkah[:4]):
        taruh(musB, piano(midi(nm(nn)), 1.8, .38 + .08 * (j % 2 == 0), 1.25), t0 + j * beat / 2, 0.2)
    taruh(musB, piano(midi(nm(mel)), 2.6, .42, 1.3), t0 + beat * (1.5 if i % 2 else 3), 0.3)
    if i % 2 == 0 or akhir:
        taruh(musB, bel(midi(nm(mel) + 12), 2.5, .5), t0, 0.35)
    t0 += 4 * beat
envB = np.clip((tt - M(47.0)) / 0.9, 0, 1) * np.clip((DUR - 0.2 - tt) / 1.8, 0, 1)
mus += musB * envB * 0.62
mus = reverb(mus, 2.6, 0.32)
mus[:, (tt > M(42.0)) & (tt < M(47.0))] = 0.0          # hening total di adegan 8
mus *= np.clip((tt - 0.0) / 0.6, 0, 1)

# ------------------------------------------------------------------ SFX
sfx = np.zeros((2, N))


def noise(d):
    return rs.normal(0, 1, int(d * SR))


def lowpass(x, a):
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc)
        y[i] = acc
    return y


def lp_fast(x, cutoff):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / np.sqrt(1 + (f / cutoff) ** 4)
    return np.fft.irfft(X, len(x))


def bp(x, lo, hi):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= (1 / np.sqrt(1 + (f / hi) ** 4)) * (1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 4))
    return np.fft.irfft(X, len(x))


def whoosh(d=0.7, v=0.18, terang=1.0):
    n = noise(d)
    t = np.arange(len(n)) / SR
    env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2
    return bp(n, 300 * terang, 2500 * terang) * env * v


def ting(f, v=0.32):
    d = 1.6
    t = np.arange(int(d * SR)) / SR
    s = (np.sin(2 * np.pi * f * t) * np.exp(-t * 3.5) + .5 * np.sin(2 * np.pi * f * 2.01 * t) * np.exp(-t * 6)
         + .25 * np.sin(2 * np.pi * f * 3.0 * t) * np.exp(-t * 9))
    return s * np.minimum(1, t / .002) * v


def pop(f=520, v=0.2, d=0.12):
    t = np.arange(int(d * SR)) / SR
    fr = f * (1 + 1.2 * np.exp(-t * 40))
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.exp(-t * 30) * v


def klik(v=0.15):
    t = np.arange(int(.04 * SR)) / SR
    return bp(noise(.04), 1500, 6000) * np.exp(-t * 160) * v


def tik(v=0.07):
    t = np.arange(int(.05 * SR)) / SR
    return (bp(noise(.05), 2000, 7000) * np.exp(-t * 220) + np.sin(2 * np.pi * 3200 * t) * np.exp(-t * 300) * .5) * v


def kertas(v=0.08):
    d = .16
    t = np.arange(int(d * SR)) / SR
    return (bp(noise(d), 800, 5000) * np.exp(-t * 28) + np.sin(2 * np.pi * 110 * t) * np.exp(-t * 40) * .6) * v


def spidol(d=0.8, v=0.06):
    t = np.arange(int(d * SR)) / SR
    mod = 0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)
    return bp(noise(d), 2500, 7000) * mod * np.sin(np.pi * t / d) * v


def luncur(f0, f1, d, v):
    t = np.arange(int(d * SR)) / SR
    fr = f0 * (f1 / f0) ** (t / d)
    return np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / d) ** .5 * v


def boom(v=0.25):
    d = 2.2
    t = np.arange(int(d * SR)) / SR
    return (np.sin(2 * np.pi * 55 * t * (1 + .3 * np.exp(-t * 6))) * np.exp(-t * 1.6) + lp_fast(noise(d), 200) * np.exp(-t * 3) * .4) * v


def kicau(v=0.05):
    out = []
    for k in range(3):
        d = .09
        t = np.arange(int(d * SR)) / SR
        fr = 3200 + 1400 * np.sin(np.pi * t / d) + 300 * k
        out.append(np.sin(2 * np.pi * np.cumsum(fr) / SR) * np.sin(np.pi * t / d) * v)
        out.append(np.zeros(int(.05 * SR)))
    return np.concatenate(out)


_taruh = taruh


def taruhS(buf, sig, at, pan=0.0):
    _taruh(buf, sig, M(at), pan)


for at in (4.8, 9.0, 13.0, 21.5, 26.8, 30.1, 59.9, 64.7):
    taruhS(sfx, whoosh(.75, .16), at - .1)
taruhS(sfx, whoosh(1.1, .2, 1.6), 46.6)
taruhS(sfx, spidol(.8, .07), 5.7, .2)
for i in range(15):
    taruhS(sfx, kertas(.07 + .01 * (i % 3)), 9.3 + i * .1 + .3, -.2)
taruhS(sfx, luncur(520, 260, 3.9, .045), 13.7)
taruhS(sfx, pop(220, .18, .2), 17.6)
for i in range(3):
    taruhS(sfx, pop(700 + i * 90, .1), 18.15 + i * .2, -.3 + .3 * i)
taruhS(sfx, luncur(420, 200, 1.4, .03), 19.2)
taruhS(sfx, pop(480, .14), 23.2, .2)
taruhS(sfx, klik(.14), 27.75)
taruhS(sfx, pop(900, .06, .08), 28.7)
taruhS(sfx, pop(480, .14), 30.5, .2)
for s in range(33, 41):
    taruhS(sfx, tik(.075 if s < 39 else .05), s + .02, .4)
taruhS(sfx, boom(.22), 41.3)
taruhS(sfx, spidol(.6, .05), 47.2, .2)
for at, pn in ((47.4, -.6), (47.9, -.4), (48.3, -.7)):
    taruhS(sfx, kicau(.045), at, pn)
for at, f in zip((48.6, 49.1, 49.6), (1568, 1760, 2093)):
    taruhS(sfx, ting(f, .2), at, {1568: -.35, 1760: .35, 2093: 0}[f])
taruhS(sfx, pop(560, .14), 50.2, -.2)
taruhS(sfx, pop(620, .14), 52.7, .2)
taruhS(sfx, luncur(500, 1100, .25, .08), 60.6)
taruhS(sfx, pop(1200, .05, .06), 61.6)
taruhS(sfx, pop(760, .14), 63.3, -.2)
taruhS(sfx, pop(520, .16), 66.0)
taruhS(sfx, pop(680, .1), 66.5, .3)


def tulis(path, buf):
    b = np.clip(buf, -1, 1)
    pcm = (b.T * 32767).astype('<i2')
    import wave
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def ukur_lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    j = r.stderr[r.stderr.rindex('{'):r.stderr.rindex('}') + 1]
    return float(json.loads(j)['input_i'])


# normalisasi musik ke -20 LUFS
mus /= np.max(np.abs(mus)) + 1e-9
mus *= 0.5
tulis(DIR / 'musik.wav', mus)
L = ukur_lufs(DIR / 'musik.wav')
mus *= 10 ** ((-20.0 - L) / 20)
tulis(DIR / 'musik.wav', mus)
tulis(DIR / 'sfx.wav', sfx)
latar = mus + sfx
tulis(DIR / 'latar.wav', latar)
# VO (dari susun_vo.py) + ducking musik saat ada suara
vo = np.load(P0 / 'assets' / 'audio' / '.vo.npy')[:N]
vo = np.pad(vo, (0, N - len(vo)))
env = np.abs(vo)
k = int(.25 * SR)
env = np.convolve(env, np.ones(k) / k, mode='same')
env = np.clip(env / (np.percentile(env[env > 1e-4], 60) + 1e-9), 0, 1)
duck = 1 - 0.45 * env
akhir = mus * duck + sfx + np.vstack([vo, vo]) * 0.95
tulis(DIR / 'vo.wav', np.vstack([vo, vo]))
tulis(DIR / '.final-mentah.wav', akhir * 0.5)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(DIR / '.final-mentah.wav'), '-af', 'volume=2.0,alimiter=limit=0.89:level=false:attack=3:release=60',
                str(DIR / 'final.wav')], check=True)
(DIR / '.final-mentah.wav').unlink()
akhir = akhir * 0 + 0.89
print('musik LUFS:', round(ukur_lufs(DIR / 'musik.wav'), 1), '· VO LUFS:', round(ukur_lufs(DIR / 'vo.wav'), 1),
      '· final LUFS:', round(ukur_lufs(DIR / 'final.wav'), 1), '· puncak final dBFS:', round(20 * np.log10(np.max(np.abs(akhir)) + 1e-9), 1))
