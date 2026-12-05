#!/usr/bin/env python3
"""Susun VO hasil ElevenLabs ke timeline video.
- Potong tiap file karakter per baris (assets/audio/vo/<karakter>.json dari potong_vo.py)
- Tempatkan berurutan per adegan, hitung awal tiap adegan (WAKTU)
- Tulis vo.js (WAKTU, waktu tiap klip, amplop suara utk gerak mulut) dan assets/audio/vo.wav
"""
import json, subprocess, pathlib
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent.parent
SR = 44100
VO = ROOT / 'assets' / 'audio' / 'vo'
TEMPO = 1.1   # VO dipercepat (pitch tetap)


def baca(f):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', f'atempo={TEMPO}', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, '<i2').astype(np.float32) / 32768


SRC = {c: baca(VO / f'{c}-asli.mp3') for c in ['narator', 'owner', 'wati', 'nenek']}
KLIP = {}
for c in SRC:
    for nama, a, b, _ in json.load(open(VO / f'{c}.json')):
        KLIP[nama] = [a, b]
# koreksi pencocokan otomatis (tangis di baris wati-02 membuat jedanya panjang)
KLIP['wati-02'] = [5.88, 9.08]
KLIP['wati-03'] = [9.47, 17.47]
# owner-04 dipecah dua supaya ada jeda tegang di tengah ancaman
KLIP['owner-04a'] = [12.12, 13.60]
KLIP['owner-04b'] = [14.11, 16.95]
KLIP = {k: [a / TEMPO, b / TEMPO] for k, (a, b) in KLIP.items()}


def sumber(nama): return nama.split('-')[0]


def potong(nama):
    a, b = KLIP[nama]; x = SRC[sumber(nama)]
    i, j = max(0, int((a - .04) * SR)), min(len(x), int((b + .12) * SR))
    y = x[i:j].copy(); f = int(.01 * SR); y[:f] *= np.linspace(0, 1, f); f2 = int(.04 * SR); y[-f2:] *= np.linspace(1, 0, f2)
    return y, a - .04


def sub_awal(nama, ambang=-38, minjeda=.25):
    """awal tiap potongan ucapan di dalam klip (detik relatif), dari deteksi jeda"""
    y, _ = potong(nama); blk = int(.01 * SR); n = len(y) // blk
    db = 20 * np.log10(np.sqrt((y[:n * blk].reshape(n, blk) ** 2).mean(1)) + 1e-9)
    on = db > ambang; out = []; diam = 99
    for k in range(n):
        if on[k] and diam * .01 >= minjeda: out.append(round(k * .01, 2))
        diam = 0 if on[k] else diam + 1
    return out


# ---- rencana: (nama adegan, [(jeda_sebelum, klip), ...], ekor)
RENCANA = [
    ('a1', [(.2, 'narator-01'), (.15, 'narator-02'), (.15, 'narator-03')], .45),
    ('a2', [(.2, 'narator-04'), (.25, 'narator-05'), (.25, 'narator-06')], .5),
    ('a3', [(.3, 'owner-01')], .45),
    ('a4', [(.2, 'narator-07'), (.3, 'narator-08'), (.4, 'wati-01')], .4),
    ('a5', [(.2, 'narator-09'), (.6, 'narator-10')], .4),
    ('a6', [(.2, 'narator-11')], 2.6),
    ('a7', [(.15, 'narator-12'), (.4, 'narator-13')], .4),
    ('a8', [(.2, 'narator-14'), (.4, 'owner-02'), (.3, 'nenek-01')], .4),
    ('a9', [(.2, 'narator-15')], .4),
    ('a10', [(1.6, 'narator-16'), (.25, 'owner-03')], .5),
    ('a11', [(.3, 'owner-04a'), (1.6, 'owner-04b')], .7),
    ('a12', [(.3, 'narator-17')], .3),
    ('a13', [(.4, 'wati-02')], .5),
    ('a14', [(.3, 'narator-18')], .4),
    ('a15', [(.6, 'wati-03')], .4),
    ('a16', [(.2, 'narator-19'), (.3, 'narator-20'), (.3, 'wati-04'), (.25, 'narator-21'), (.3, 'narator-22'), (.3, 'narator-23'), (.3, 'narator-24'), (.3, 'narator-25')], .4),
    ('a17', [(2.0, 'narator-26')], .5),
    ('a18', [(.3, 'narator-27')], .4),
    ('a19', [(.3, 'narator-28'), (.35, 'narator-29')], 1.4),
]
WAKTU, POS = {}, {}
t = 0.0
for adegan, isi, ekor in RENCANA:
    WAKTU[adegan] = round(t, 2)
    for jeda, k in isi:
        t += jeda; d = KLIP[k][1] - KLIP[k][0]
        POS[k] = [round(t, 2), round(t + d, 2)]; t += d
    t += ekor
WAKTU['akhir'] = round(t, 2)
DUR = t
N = int(DUR * SR) + SR

# ---- trek VO + amplop per karakter (30 fps) untuk gerak mulut
trek = np.zeros(N)
amp = {c: np.zeros(int(DUR * 30) + 2) for c in ['narator', 'owner', 'wati', 'nenek']}
for k, (a, b) in POS.items():
    y, _ = potong(k)
    i = int((a - .04) * SR); trek[i:i + len(y)] += y
    blk = SR // 30
    for f in range(len(y) // blk):
        fi = int((a - .04) * 30) + f
        if 0 <= fi < len(amp[sumber(k)]): amp[sumber(k)][fi] = max(amp[sumber(k)][fi], float(np.sqrt((y[f * blk:(f + 1) * blk] ** 2).mean())))
for c in amp:
    m = np.percentile(amp[c][amp[c] > 0], 95) if (amp[c] > 0).any() else 1
    amp[c] = np.clip(amp[c] / m, 0, 1).round(2)

# normalisasi VO: RMS aktif ±-18 dBFS
blk = int(.4 * SR); n = len(trek) // blk; r = np.sqrt((trek[:n * blk].reshape(n, blk) ** 2).mean(1)); r = r[r > 1e-3]
trek *= 10 ** (-18 / 20) / np.sqrt((r ** 2).mean()); trek = np.clip(trek, -.95, .95)
np.save(VO / 'vo_trek.npy', trek[:N].astype(np.float32))

js = 'window.VO_DATA = ' + json.dumps({'waktu': WAKTU, 'pos': POS, 'sub': {k: sub_awal(k) for k in POS}, 'amp': {c: amp[c].tolist() for c in amp}}) + ';\n'
(ROOT / 'vo.js').write_text(js)
json.dump({'waktu': WAKTU, 'pos': POS}, open(VO / 'rencana.json', 'w'), indent=1)
print('durasi', round(DUR, 2))
for a, _, _ in RENCANA: print(a, WAKTU[a])
