"""Potong VO dari ElevenLabs, taruh di detik yang pas, lalu campur dengan musik (ducking) + SFX.
Hasil: assets/audio/vo/*.wav (potongan), assets/audio/campuran-vo.wav
"""
import numpy as np, wave, pathlib

SR = 44100
DUR = 54.45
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


bram, indah, maya, zul = (baca(SUMBER / f'{n}.wav') for n in ['bram', 'indah', 'maya', 'zulfa-narator'])
zb = baca(SUMBER / 'zulfa-bayangin.wav')

# (file, potongan, detik mulai di video) — potongan dari analisis jeda tiap file
def cepat(x, f):  # percepat tanpa mengubah nada (ffmpeg atempo)
    import subprocess, tempfile, os
    d = tempfile.mkdtemp(); i, o = os.path.join(d, 'i.wav'), os.path.join(d, 'o.wav')
    tulis(i, x); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', i, '-af', f'atempo={f}', o], check=True)
    return baca(o)


# Suara: Indah = asisten · Maya = apoteker · Bram = petugas Dinkes · Zulfa = narator & Bu Owner
# (file, potongan, detik mulai di video) — potongan dari analisis jeda tiap file
KLIP = {
    'vo-02-asisten':          (potong(indah, 0.06, 1.62), 0.95),
    'vo-03-apoteker-waduh':   (potong(maya, 0.05, 0.97), 2.45),
    'vo-06-apoteker-batin':   (potong(maya, 4.10, 5.85, fade=.15), 3.45),      # "Aduh... semoga aman..."
    'vo-04-dinkes-salam':     (gabung(potong(bram, 0.00, 0.80), potong(bram, 1.06, 2.36), jeda=.08), 5.25),
    'vo-05-apoteker-sapa':    (cepat(potong(maya, 1.00, 2.86), 1.08), 7.50),   # "Eh, siang, Pak!"
    # Zulfa narator & Bu Owner. File 22 dtk berisi: 08, 09, 10, 13, 14, 12. vo-07 file terpisah.
    'vo-07-narator':          (cepat(potong(zb, 0.06, 4.02), 1.06), 23.45),
    'vo-08-narator':          (potong(zul, 0.00, 2.66), 27.55),
    'vo-09-narator':          (potong(zul, 3.05, 5.22), 31.55),
    'vo-10-narator':          (potong(zul, 5.47, 7.24), 35.55),
    'vo-11-dinkes-laporan':   (potong(bram, 2.74, 4.10), 38.25),
    'vo-12-owner':            (potong(zul, 20.26, 22.10), 39.55),
    'vo-13-narator':          (potong(zul, 7.52, 12.42), 41.25),
    'vo-14-narator-cta':      (cepat(potong(zul, 12.58, 20.14), 1.03), 46.65),
}

# Dialog "minta data" (Bram) & jawaban gugup apoteker (Maya)
KLIP['vo-04b-dinkes-minta'] = (cepat(potong(baca(SUMBER / 'dinkes-minta.wav'), 0.00, 2.66), 1.04), 9.35)
KLIP['vo-05b-apoteker-bisa'] = (cepat(potong(baca(SUMBER / 'apoteker-bisa.wav'), 0.30, 2.74), 1.06), 11.95)

# Montase: gumaman apoteker (Maya) + Dinkes mencatat (Bram)
mon = baca(SUMBER / 'apoteker-montase.wav')
KLIP['vo-m1-lho-kok-beda']    = (cepat(potong(mon, 0.12, 1.58), 1.06), 14.35)
KLIP['vo-m2-fakturnya-mana']  = (cepat(potong(mon, 1.72, 3.62), 1.06), 15.95)
KLIP['vo-m3-belum-diisi']     = (cepat(potong(mon, 3.82, 6.20, fade=.1), 1.06), 17.90)
KLIP['vo-04c-dinkes-catat']   = (potong(baca(SUMBER / 'dinkes-catat.wav'), 0.10, 2.80), 20.30)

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
