#!/usr/bin/env python3
"""Musik latar + SFX untuk pelanggan-bermobil-baru (disintesis, tanpa sampel/kredit).
Hasil: assets/audio/musik.wav (musik saja, ±-20 LUFS), assets/audio/sfx.wav, assets/audio/campuran.wav
Jalankan: python3 buat_audio.py"""
import json, pathlib, re, subprocess, wave
import numpy as np

SR = 44100
DUR = 81.0
N = int(SR * DUR)
DIR = pathlib.Path(__file__).resolve().parent / 'assets' / 'audio'
DIR.mkdir(parents=True, exist_ok=True)
rng = np.random.default_rng(7)


def tt(d):
    return np.arange(int(SR * d)) / SR


def env(d, a=.005, dec=.3):
    t = tt(d)
    return np.minimum(1, t / max(a, 1e-4)) * np.exp(-t / dec)


def place(buf, sig, at, g=1.0):
    i = int(at * SR)
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += sig[:j - i] * g


def lowpass(x, fc):
    a = np.exp(-2 * np.pi * fc / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


def lp_fast(x, fc, n=2):
    # lowpass sederhana via konvolusi jendela (cepat untuk sinyal panjang)
    w = max(1, int(SR / fc / 2))
    k = np.ones(w) / w
    for _ in range(n):
        x = np.convolve(x, k, mode='same')
    return x


def hp_fast(x, fc):
    return x - lp_fast(x, fc, 1)


def mtof(m):
    return 440 * 2 ** ((m - 69) / 12)


# ---------------------------------------------------------------- MUSIK SANTAI (lo-fi ceria)
def musik_santai():
    out = np.zeros(N)
    bpm = 92
    beat = 60 / bpm
    bar = beat * 4
    chords = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]]  # Fmaj7 Em7 Dm7 Cmaj7
    roots = [41, 40, 38, 36]
    penta = [72, 74, 76, 79, 81, 84]
    r = np.random.default_rng(3)
    nbar = int(DUR / bar) + 1
    for b in range(nbar):
        t0 = b * bar
        ch = chords[b % 4]
        # keys: ketukan 1 dan "and" ketukan 2
        for off, g in [(0, .9), (beat * 1.5, .6), (beat * 3, .45)]:
            d = 1.4
            t = tt(d)
            s = sum(np.sin(2 * np.pi * mtof(m) * t) + .25 * np.sin(4 * np.pi * mtof(m) * t) for m in ch)
            place(out, s * env(d, .012, .55) * .055 * g, t0 + off + .012)
        # bass
        for off in [0, beat * 2, beat * 3.5]:
            d = .6
            t = tt(d)
            f = mtof(roots[b % 4])
            s = np.sin(2 * np.pi * f * t) + .3 * np.sin(4 * np.pi * f * t)
            place(out, s * env(d, .01, .28) * .22, t0 + off)
        # melodi marimba
        for k in range(8):
            if r.random() < .45:
                d = .5
                t = tt(d)
                f = mtof(r.choice(penta))
                s = np.sin(2 * np.pi * f * t) + .15 * np.sin(2 * np.pi * f * 4 * t)
                place(out, s * env(d, .003, .16) * .07, t0 + k * beat / 2 + (.04 if k % 2 else 0))
        # drum lembut
        for k in range(4):
            tb = t0 + k * beat
            if k in (0, 2):
                d = .25
                t = tt(d)
                f = 45 + 70 * np.exp(-t * 30)
                place(out, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .002, .09) * .35, tb)
            else:
                d = .12
                nn = hp_fast(rng.standard_normal(int(SR * d)), 1500)
                place(out, nn * env(d, .001, .03) * .09, tb)
        for k in range(8):
            d = .06
            nn = hp_fast(rng.standard_normal(int(SR * d)), 5000)
            place(out, nn * env(d, .001, .015) * (.05 if k % 2 else .03), t0 + k * beat / 2 + (.03 if k % 2 else 0))
    return out


# ---------------------------------------------------------------- MUSIK TEGANG (adegan 7, 38–43)
def musik_tegang(a=38.0, b=43.0):
    out = np.zeros(N)
    d = b - a
    t = tt(d)
    cres = (t / d) ** 1.3
    # drone rendah D1 + A1
    drone = sum(np.sin(2 * np.pi * f * t) / (i + 1) for i, f in enumerate([36.7, 55, 73.4, 110]))
    place(out, drone * (.18 + .25 * cres), a)
    # ostinato senar staccato 8-an (140 bpm)
    step = 60 / 140 / 2
    notes = [50, 50, 53, 50, 51, 50, 53, 55]
    k = 0
    while k * step < d:
        f = mtof(notes[k % 8] - 12)
        dd = .2
        tk = tt(dd)
        s = sum(np.sin(2 * np.pi * f * h * tk) / h for h in range(1, 7))
        place(out, s * env(dd, .004, .07) * (.08 + .16 * (k * step / d)), a + k * step)
        k += 1
    # timpani tiap ketukan, makin keras
    for i in range(int(d / (60 / 140))):
        tb = i * 60 / 140
        dd = .5
        tk = tt(dd)
        f = 68 * (1 + .3 * np.exp(-tk * 20))
        place(out, np.sin(2 * np.pi * np.cumsum(f) / SR) * env(dd, .002, .22) * (.12 + .35 * tb / d), a + tb)
    # nada tinggi naik
    f = 520 + 700 * (t / d) ** 2
    place(out, np.sin(2 * np.pi * np.cumsum(f) / SR) * .03 * cres, a)
    # berhenti mendadak di b (fade 8 ms)
    i_b = int(b * SR)
    fade = int(.008 * SR)
    out[i_b:i_b + fade] *= np.linspace(1, 0, fade)
    out[i_b + fade:] = 0
    return out


# ---------------------------------------------------------------- SFX
def s_ting(d=1.4, f0=2093):
    t = tt(d)
    s = sum(np.sin(2 * np.pi * f0 * m * t) * g * np.exp(-t * (2.5 + m)) for m, g in [(1, 1), (1.5, .5), (2, .4), (3, .2)])
    return s * np.minimum(1, t / .002) * .5


def s_whoosh(d=.35, naik=True):
    nn = rng.standard_normal(int(SR * d))
    t = tt(d)
    shape = np.sin(np.pi * t / d) ** 2
    lo = lp_fast(nn, 2500, 2)
    hi = hp_fast(nn, 900)
    mix = (lo * (1 - t / d) + hi * (t / d)) if naik else (hi * (1 - t / d) + lo * (t / d))
    return mix * shape * .9


def s_thud(d=.4):
    t = tt(d)
    f = 55 + 60 * np.exp(-t * 25)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .001, .12)
    nn = lp_fast(rng.standard_normal(len(t)), 900) * env(d, .001, .04) * 3
    clack = hp_fast(rng.standard_normal(len(t)), 2500) * env(d, .0005, .012) * .6
    return (body + nn + clack) * .9


def s_klik(d=.08):
    return hp_fast(rng.standard_normal(int(SR * d)), 2000) * env(d, .0005, .01) * .8


def s_tok(f=820, d=.18):
    t = tt(d)
    s = np.sin(2 * np.pi * f * t) * np.exp(-t * 45) + .5 * np.sin(2 * np.pi * f * 2.7 * t) * np.exp(-t * 70)
    return (s + hp_fast(rng.standard_normal(len(t)), 3000) * env(d, .0005, .004) * .5) * .8


def s_hak(d=.09):
    t = tt(d)
    return (np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 90) * .5 + hp_fast(rng.standard_normal(len(t)), 3500) * env(d, .0003, .008)) * .55


def s_pop(f=600, d=.12):
    t = tt(d)
    f_ = f + 900 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f_) / SR) * env(d, .001, .035) * .7


def s_chime():
    a = s_ting(1.6, 1318.5) * .8
    b = s_ting(1.6, 1046.5) * .8
    out = np.zeros(int(SR * 2.1))
    out[:len(a)] += a
    i = int(.38 * SR)
    out[i:i + len(b)] += b[:len(out) - i]
    return out


def s_tick(f=2400, d=.05):
    t = tt(d)
    return np.sin(2 * np.pi * f * t) * np.exp(-t * 160) * .6


def s_detak(d=.3):
    t = tt(d)
    f = 50 + 30 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(d, .003, .08) * 1.2


def s_dun(d=2.2):
    t = tt(d)
    f = 49 * (1 + .1 * np.exp(-t * 8))
    s = sum(np.sin(2 * np.pi * f * h * t) / h for h in range(1, 6)) * np.exp(-t * 1.6)
    hit = lp_fast(rng.standard_normal(len(t)), 1200) * env(d, .001, .1) * 1.5
    return (s * .7 + hit) * np.minimum(1, t / .004)


def s_krik(d=.24, f=4400):
    out = np.zeros(int(SR * d))
    for p in range(3):
        tp = tt(.028)
        pulse = np.sin(2 * np.pi * f * tp) * np.sin(np.pi * tp / .028) ** 2
        i = int(p * .05 * SR)
        out[i:i + len(pulse)] += pulse
    return out * .5


def s_tung(d=.9):
    t = tt(d)
    f = 392 * (1 - .04 * (1 - np.exp(-t * 6)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + .45 * np.sin(2 * ph) + .2 * np.sin(3 * ph)) * np.exp(-t * 5) * np.minimum(1, t / .002)
    return s * .6


def s_geser(d=.45):
    t = tt(d)
    nn = lp_fast(rng.standard_normal(len(t)), 1800) * np.sin(np.pi * t / d) ** 1.5
    return nn * 1.2


def s_mesin(d=2.2):
    t = tt(d)
    hum = sum(np.sin(2 * np.pi * f * t) / (i + 1) for i, f in enumerate([42, 84, 126]))
    road = lp_fast(rng.standard_normal(len(t)), 500) * 2
    shape = np.minimum(1, t / .5) * (1 - np.clip((t - 1.5) / .7, 0, 1))
    return (hum * .4 + road) * shape * .5


def s_beep(d=.16, f=2350):
    t = tt(d)
    return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .003) * np.clip((d - t) / .01, 0, 1) * .6


def norm(x, peak_db):
    p = np.max(np.abs(x)) or 1
    return x / p * 10 ** (peak_db / 20)


# ---------------------------------------------------------------- SFX TAMBAHAN
def s_scratch(d=.45):
    t = tt(d)
    f = 900 + 700 * np.sin(2 * np.pi * 7 * t) * np.exp(-t * 3)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR)
    nn = hp_fast(rng.standard_normal(len(t)), 1200)
    return (tone * .5 + nn * .6) * np.exp(-t * 5) * np.minimum(1, t / .003)


def s_kaching():
    out = np.zeros(int(SR * 1.2))
    place(out, s_tok(1400, .12), 0, .8)
    place(out, s_ting(1.0, 2637), .09, 1.0)
    place(out, s_ting(1.0, 3520), .17, .7)
    return out


def s_swish(d=.22):
    return s_whoosh(d, True)


def s_boing(d=.5):
    t = tt(d)
    f = 180 + 120 * np.sin(2 * np.pi * 9 * t) * np.exp(-t * 4)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) * .7


# ---------------------------------------------------------------- TIMELINE (sama dengan scene.html)
T = dict(s2=7.5, s2in=18.6, s3=21.7, s4=29.3, s5=39.0, b2=42.0, b3=44.4, s6=47.6, s6b=52.5, s7=57.0, pilih=64.15,
         s8=66.7, s9=69.7, s9b=71.1, s10=72.7, s11=75.6, tiga=4.8, sendiri=5.9, sultan=19.2, semua=27.9,
         kilau=11.25, pintuBuka=14.3, pintuTutup=15.1, ibuJalan=16.6,
         kotak=[34.05, 34.55, 35.1, 35.6, 36.05, 36.5], kembali=[73.0, 73.45, 73.9, 74.35, 74.8])
DIALOG_A = [21.85, 24.05, 26.3, 39.15, 40.0, 42.15, 42.85, 44.55, 45.15, 64.2, 73.05, 75.9]
HARGA_A = [40.25, 43.05, 46.2]
ZOOM = [T['tiga'], T['sendiri'], T['sultan'], T['semua'], T['s6'] + .4, T['pilih'], T['s11'] + .5]
# VO: (file, sumber mulai, sumber selesai, taruh di detik)
VO = [('dhawa-apoteker.mp3', .05, 2.86, .3), ('dhawa-apoteker.mp3', 3.05, 7.2, 3.2), ('dhawa-apoteker.mp3', 7.45, 10.95, 7.75),
      ('dhawa-apoteker.mp3', 11.12, 13.48, 11.45), ('dhawa-apoteker.mp3', 13.53, 18.3, 13.85), ('dhawa-apoteker.mp3', 18.44, 21.3, 18.75),
      ('dhawa-apoteker.mp3', 21.4, 23.6, 24.05), ('dhawa-apoteker.mp3', 23.7, 25.75, 29.45), ('dhawa-apoteker.mp3', 25.85, 33.15, 31.55),
      ('dhawa-apoteker.mp3', 33.25, 34.75, 40.05), ('dhawa-apoteker.mp3', 34.8, 36.6, 42.9), ('dhawa-apoteker.mp3', 36.65, 38.0, 45.2),
      ('dhawa-apoteker.mp3', 38.05, 40.85, 47.75), ('dhawa-apoteker.mp3', 40.93, 43.45, 53.15), ('dhawa-apoteker.mp3', 43.53, 45.98, 57.25),
      ('dhawa-apoteker.mp3', 46.1, 47.8, 61.6), ('dhawa-apoteker.mp3', 47.82, 48.75, 73.05), ('dhawa-apoteker.mp3', 48.8, 51.6, 75.9),
      ('dhawa-apoteker.mp3', 51.6, 52.68, 78.7),
      ('yuni.mp3', 0.0, 2.1, 21.9), ('yuni.mp3', 2.22, 5.0, 26.3), ('yuni.mp3', 5.36, 6.25, 39.15), ('yuni.mp3', 6.46, 7.25, 42.15),
      ('yuni.mp3', 7.44, 8.2, 44.55), ('yuni.mp3', 8.82, 10.99, 64.2),
      ('bram.mp3', 0.0, 2.19, 50.75)]
VO_OPSIONAL = []  # semua jawaban harga sudah ada di rekaman Dhawa


def muat(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(float) / 32768


def lufs_arr(x):
    tmp = DIR / '.tmp.wav'; tulis(tmp, x); v = lufs(tmp); tmp.unlink(); return v


def tulis(path, x):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype('<i2').tobytes())


def lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True)
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r.stderr)[-1])


# ---------------------------------------------------------------- VO
VODIR = DIR / 'vo'
vo = np.zeros(N)
cache = {}
for f, a, b, at in VO:
    if f not in cache:
        x = muat(VODIR / f)
        target = 1 if f == 'bram.mp3' else 0       # helaan napas bapak dibuat jelas
        g = 10 ** ((-16 + target - lufs_arr(x)) / 20)   # tiap suara disamakan ±-16 LUFS
        cache[f] = x * g
    x = cache[f][int(a * SR):int(b * SR)].copy()
    fd = int(.02 * SR); x[:fd] *= np.linspace(0, 1, fd); x[-fd:] *= np.linspace(1, 0, fd)
    place(vo, x, at)
for f, at in VO_OPSIONAL:
    if (VODIR / f).exists():
        x = muat(VODIR / f); x *= 10 ** ((-16 - lufs_arr(x)) / 20); place(vo, x, at)

# ---------------------------------------------------------------- SFX
sfx = np.zeros(N)
add = lambda sig, at, db: place(sfx, norm(sig, db), at)
for at in [.45, T['s2'], T['s2in'], T['s3'], T['s4'], T['s5'], T['b2'], T['b3'], T['s6'], T['s6b'], T['s10'], T['s11']]:
    add(s_whoosh(), at - .05, -18)                     # transisi slide
for at in ZOOM:
    add(s_swish(), at - .08, -21)                      # zoom kejut
for i in range(9):                                     # beep pemindai kasir (adegan 1)
    at = .2 + (i + .43) * .9
    if at < T['s2'] - .1:
        add(s_beep(), at, -19)
add(s_mesin(3.2), T['s2'], -20)                        # mobil datang
add(s_ting(), T['kilau'], -11)                         # "ting" mobil kinclong
add(s_klik(), T['pintuBuka'], -18)                     # pintu mobil dibuka
add(s_thud(), T['pintuTutup'], -9)                     # pintu mobil ditutup
step = np.pi / 9.5
k = 0
while True:                                            # langkah sepatu hak ibu
    at = T['ibuJalan'] + k * step; k += 1
    if at > T['s2in'] + 1.35: break
    if not (T['s2in'] - .1 < at < T['s2in'] + .1):
        add(s_hak(), at, -21 if at < T['s2in'] else -18)
add(s_chime(), T['s2in'] + .05, -17)                   # bel pintu apotek
add(s_ting(1.0, 2637), T['sultan'] - .3, -17)          # "pelanggan sultan"
for at in DIALOG_A:
    add(s_pop(700), at, -25)                           # balon muncul
add(s_boing(), T['semua'], -17)                        # tangan ibu terbuka "semua mereknya"
for i, at in enumerate(T['kotak']):
    add(s_tok(780 + i * 25), at, -11)                  # "tok" tiap kotak
for i, at in enumerate(HARGA_A):
    add(s_pop(500, .16), at, -14)
    add(s_kaching() if i < 2 else s_ting(.8, 3136), at + .05, -15 if i < 2 else -19)
for k in range(9):
    add(s_tick(2400 if k % 2 == 0 else 1900), T['s6'] + .45 + k * .5, -22)   # tik-tok jam
for at in [55.6, 55.85, 56.3, 56.55]:
    add(s_detak(), at, -11)                            # deg-degan
add(s_dun(), T['pilih'] - .05, -11)                    # menjelang "Yang 12 ribu aja"
add(s_scratch(), T['s8'] - .05, -14)                   # musik berhenti mendadak
at = T['s8'] + .25
while at < T['s10'] + .3:                              # krik... krik...
    add(s_krik(), at, -19); add(s_krik(f=4150), at + .55, -23); at += 1.15
add(s_tung(), T['s9b'], -12)                           # "tung" saat saling tatap
for at in T['kembali']:
    add(s_geser(), at, -22); add(s_tok(520), at + .5, -20)
add(s_pop(800), T['s11'] + .5, -18)                    # tanda tanya CTA
add(s_pop(620, .16), T['s11'] + 1.2, -15); add(s_ting(1.2, 2093), T['s11'] + 1.25, -18)

# ---------------------------------------------------------------- MUSIK
santai = musik_santai()
tl = np.arange(N) / SR
g = np.clip(tl / .8, 0, 1)
g *= np.clip((T['s7'] + .1 - tl) / .4, 0, 1) + np.clip((tl - (T['s10'] + .4)) / 1.5, 0, 1)
g *= np.clip((DUR - tl) / 1.5, 0, 1)
musik = santai * np.clip(g, 0, 1) + musik_tegang(T['s7'], T['s8']) * .38
musik = norm(musik, -6)
I = lufs_arr(musik)
musik *= 10 ** ((-20 - I) / 20)                        # musik latar ±-20 LUFS
# ducking: musik turun ±6 dB saat ada VO
envv = np.abs(vo)
w = int(.05 * SR)
envv = np.convolve(envv, np.ones(w) / w, 'same')
aktif = (envv > 10 ** (-40 / 20)).astype(float)
k_ = np.ones(int(.35 * SR)) / int(.35 * SR)
duck = 1 - .5 * np.clip(np.convolve(aktif, k_, 'same') * 1.5, 0, 1)
musik_d = musik * duck

tulis(DIR / 'musik.wav', musik)
tulis(DIR / 'sfx.wav', sfx)
tulis(DIR / 'vo-gabung.wav', vo)
mix = musik_d + sfx + vo
mix = np.tanh(mix / .92) * .92
tulis(DIR / 'campuran.wav', mix)
print('VO', round(lufs(DIR / 'vo-gabung.wav'), 1), '| musik', round(lufs(DIR / 'musik.wav'), 1), '| campuran', round(lufs(DIR / 'campuran.wav'), 1), 'LUFS | puncak', round(20 * np.log10(np.max(np.abs(mix))), 1), 'dBFS')
