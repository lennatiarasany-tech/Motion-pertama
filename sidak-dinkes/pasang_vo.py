"""Potong VO dari ElevenLabs, taruh di detik yang pas, lalu campur dengan musik (ducking) + SFX.
Hasil: assets/audio/vo/*.wav (potongan), assets/audio/campuran-vo.wav
"""
import numpy as np, wave, pathlib

SR = 44100
DUR = 35.0
R = pathlib.Path(__file__).parent
A = R / 'assets' / 'audio'
SUMBER = A / 'vo-sumber'          # wav mono 44.1k hasil konversi dari mp3 ElevenLabs
(A / 'vo').mkdir(exist_ok=True)


def baca(p):
    w = wave.open(str(p)); x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32768
    if w.getnchannels() == 2: x = x.reshape(-1, 2)
    return x


def tulis(p, x):
    with wave.open(str(p), 'wb') as w:
        ch = 1 if x.ndim == 1 else 2
        w.setnchannels(ch); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())


def potong(x, a, b, fade=.02):
    y = x[int(a * SR):int(b * SR)].copy(); n = int(fade * SR)
    y[:n] *= np.linspace(0, 1, n); y[-n:] *= np.linspace(1, 0, n)
    return y


def gabung(*bagian, jeda=.18):
    out = []
    for i, b in enumerate(bagian):
        out.append(b)
        if i < len(bagian) - 1: out.append(np.zeros(int(jeda * SR)))
    return np.concatenate(out)


bram, indah, maya, zulfa = (baca(SUMBER / f'{n}.wav') for n in ['bram', 'indah', 'maya', 'zulfa'])

# (file, potongan, detik mulai di video) — potongan dari analisis jeda tiap file
KLIP = {
    'vo-03-apoteker-waduh':   (potong(zulfa, 0.10, 1.00), 2.30),
    'vo-04-dinkes-salam':     (gabung(potong(bram, 0.00, 0.80), potong(bram, 1.06, 2.40), jeda=.12), 3.90),
    'vo-05-apoteker-sapa':    (potong(zulfa, 1.00, 4.05), 6.15),
    'vo-11-dinkes-laporan':   (potong(bram, 2.74, 4.10), 22.20),
    'vo-12-owner-ini':        (potong(indah, 0.05, 1.68), 23.50),
    'vo-14-narator-cta':      (potong(maya, 0.08, 7.08), 27.50),
}

N = int(SR * DUR)
vo = np.zeros(N)
for nama, (x, at) in KLIP.items():
    x = x / (np.max(np.abs(x)) + 1e-9) * .89          # samakan puncak tiap klip (±-1 dBFS)
    tulis(A / 'vo' / f'{nama}.wav', x)
    i = int(at * SR); vo[i:i + len(x)] += x[:N - i]
    print(f'{nama:24s} {at:5.2f} -> {at + len(x) / SR:5.2f} dtk')

# ducking: musik turun ±8 dB saat ada suara, naik pelan setelahnya
akt = np.abs(vo) > .02
w = int(.25 * SR); akt = np.convolve(akt.astype(float), np.ones(w) / w, 'same') > 0
env = np.where(akt, .4, 1.0)
k = 1 / (.12 * SR); g = np.empty(N); acc = 1.0
for i in range(0, N, 64):                            # haluskan per blok 64 sampel
    acc += (env[i] - acc) * min(1, k * 64 * (3 if env[i] < acc else 1)); g[i:i + 64] = acc
musik, sfx = baca(A / 'musik.wav'), baca(A / 'sfx.wav')
mix = musik * g[:, None] + sfx * (g[:, None] * .4 + .6) * .9 + vo[:, None] * 1.0
mix = mix / np.max(np.abs(mix)) * .93
tulis(A / 'campuran-vo.wav', mix)
print('-> assets/audio/campuran-vo.wav')
