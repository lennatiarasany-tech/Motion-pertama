#!/usr/bin/env python3
"""Pasang VO hasil ElevenLabs user ke video.
- Memotong file narator (satu file panjang) jadi klip per kalimat.
- Menghitung WARP: peta waktu baru -> waktu animasi lama, supaya animasi melambat
  di bagian yang VO-nya lebih panjang dari rencana (VO tidak dipotong/dipercepat).
- Menulis warp.json, assets/audio/vo/*.wav, vo.wav (semua VO di timeline), timing-vo.txt,
  dan menyuntikkan WARP ke scene.html.
Jalankan: python3 susun_vo.py  lalu  python3 buat_audio.py"""
import json, pathlib, re, subprocess
import numpy as np

SR = 44100
P = pathlib.Path(__file__).resolve().parent
SRC = P / 'assets' / 'audio' / 'sumber'
NAR = SRC / 'narator-dhawa.mp3'
RINA = SRC / 'rina-maya.mp3'
DIMAS = SRC / 'dimas-jonathan.mp3'
OUT = P / 'assets' / 'audio' / 'vo'
OUT.mkdir(parents=True, exist_ok=True)

# (nama, file, potong_a, potong_b, detik animasi lama, siapa, teks, adegan)
KLIP = [
    ('aku-01a', NAR, 0.00, 1.76, 0.8, 'Owner (narasi)', 'Apotek sudah tutup.', 1),
    ('aku-01b', NAR, 2.20, 4.38, 2.5, 'Owner (narasi)', 'Tapi aku masih duduk di sini.', 1),
    ('aku-02a', NAR, 4.92, 6.14, 5.3, 'Owner (narasi)', 'Tanggal 23.', 2),
    ('aku-02b', NAR, 6.64, 10.35, 6.5, 'Owner (narasi)', 'Artinya, dua hari lagi tim apotek harus gajian.', 2),
    ('aku-03', NAR, 10.62, 14.66, 9.3, 'Owner (narasi)', 'Dan di sebelahnya, tumpukan faktur yang harus dibayar bulan ini.', 3),
    ('aku-04a', NAR, 15.08, 16.67, 13.4, 'Owner (narasi)', 'Bulan ini apotek lagi sepi.', 4),
    ('aku-04b', NAR, 17.54, 20.52, 15.5, 'Owner (narasi)', 'Aku sudah lupa kapan terakhir kali menyentuh target.', 4),
    ('aku-04c', NAR, 20.85, 24.95, 18.2, 'Owner (narasi)', 'Ditambah persaingan harga di sekitar sini, margin makin tipis.', 4),
    ('aku-05', NAR, 25.13, 27.78, 21.4, 'Owner (narasi)', 'Aku lihat rak-rak obat itu.', 5),
    ('aku-06a', NAR, 28.20, 29.61, 23.4, 'Owner (suara hati)', 'Uangnya ada di sana...', 5),
    ('aku-06b', NAR, 29.98, 32.25, 25.0, 'Owner (suara hati)', 'Cuma perputarannya lagi lambat.', 5),
    ('aku-07', NAR, 32.61, 35.70, 27.4, 'Owner (narasi)', 'Aku buka m-banking, cek saldo rekening apotek.', 6),
    ('aku-08', NAR, 36.08, 39.74, 30.6, 'Owner (suara hati)', 'Kayaknya belum cukup buat gaji dan faktur bulan ini.', 6),
    ('aku-09a', NAR, 40.17, 41.08, 33.5, 'Owner (narasi)', 'Terus gimana?', 7),
    ('aku-09b', NAR, 41.43, 43.32, 35.0, 'Owner (narasi)', 'Anak-anak tetap harus gajian.', 7),
    ('aku-09c', NAR, 43.56, 45.58, 36.9, 'Owner (narasi)', 'Tagihan tetap harus dibayar.', 7),
    ('aku-09d', NAR, 46.27, 51.85, 38.9, 'Owner (narasi)', 'Jadi ya... gaji bagianku, bulan ini nggak aku ambil... lagi.', 7),
    ('aku-10a', NAR, 52.28, 55.38, 43.0, 'Owner (narasi)', 'Tapi anehnya... aku justru merasa senang.', 8),
    ('aku-10b', NAR, 55.55, 58.46, 45.6, 'Owner (narasi)', 'Saat notif gajian itu masuk.', 8),
    ('rina-01', RINA, 0.10, 3.40, 50.4, 'Karyawan 1 (Rina)', 'Alhamdulillah, akhirnya gajian!', 10),
    ('dimas-01', DIMAS, 0.10, 2.32, 52.9, 'Karyawan 2 (Dimas)', 'Langsung transfer ke ibu di kampung, ah.', 10),
    ('aku-11a', NAR, 58.75, 60.21, 55.3, 'Owner (narasi)', 'Lihat senyum lega mereka...', 11),
    ('aku-11b', NAR, 60.53, 64.86, 57.0, 'Owner (narasi)', 'rasanya langsung membayar lunas cemas yang semalam bikin aku susah tidur.', 11),
    ('aku-12a', NAR, 65.12, 68.12, 60.4, 'Owner (narasi)', 'Karena bukan cuma mereka yang menunggu gajian ini.', 12),
    ('aku-12b', NAR, 68.39, 69.97, 63.1, 'Owner (narasi)', 'Ada keluarga di baliknya.', 12),
    ('aku-13', NAR, 70.24, 74.11, 65.5, 'Owner (narasi)', 'Jadi, kapan terakhir kamu ambil gaji di apotekmu sendiri?', 13),
]
LAGI_SRC = 51.42           # kata "lagi" di file narator
LAGI_OLD = 41.3            # teks "lagi." di animasi lama
SENYUM_SRC = 53.74         # "aku justru merasa senang" di file narator
SENYUM_OLD = 45.0          # senyum owner di animasi lama
JEDA = 0.35                # jeda minimum antar klip
OLD_DUR = 70.0
EKOR = 1.8                 # detik setelah kalimat terakhir


def baca(path, a, b):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', str(path),
                          '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, '<i2').astype(np.float64) / 32768
    f = int(.03 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x


def lufs(path):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(path), '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    j = r.stderr[r.stderr.rindex('{'):r.stderr.rindex('}') + 1]
    return float(json.loads(j)['input_i'])


GAIN = {p: 10 ** ((-16.0 - lufs(p)) / 20) for p in (NAR, RINA, DIMAS)}   # semua suara disamakan ke -16 LUFS

# ---- tata waktu baru
anchor = [(0.0, 0.0)]   # (lama, baru)
posisi = []
prevO, prevN, prevEnd = 0.0, 0.0, 0.0
for k in KLIP:
    nama, f, a, b, o = k[:5]
    pjg = b - a
    n = max(prevN + (o - prevO), prevEnd + JEDA if posisi else o)
    anchor.append((o, n))
    if nama == 'aku-09d':
        anchor.append((LAGI_OLD, n + (LAGI_SRC - a)))
    if nama == 'aku-10a':
        anchor.append((SENYUM_OLD, n + (SENYUM_SRC - a)))
    posisi.append((k, n, pjg))
    prevO, prevN, prevEnd = o, n, n + pjg
    if nama == 'aku-09d':
        prevO, prevN = LAGI_OLD, n + (LAGI_SRC - a)
    if nama == 'aku-10a':
        prevO, prevN = SENYUM_OLD, n + (SENYUM_SRC - a)
akhir = prevEnd + EKOR
anchor.append((OLD_DUR, max(akhir, prevN + (OLD_DUR - prevO))))
anchor.sort()
dur = round(anchor[-1][1], 2)
warp = [[round(n, 3), round(o, 3)] for o, n in anchor]
(P / 'warp.json').write_text(json.dumps({'dur': dur, 'warp': warp}, indent=1))

# ---- klip & timeline VO
N = int(dur * SR) + SR
vo = np.zeros(N)
for (nama, f, a, b, o, *_), n, pjg in posisi:
    x = baca(f, a, b) * GAIN[f]
    i = int(n * SR)
    vo[i:i + len(x)] += x
    import wave
    with wave.open(str(OUT / f'{nama}.wav'), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
np.save(P / 'assets' / 'audio' / '.vo.npy', vo[:int(dur * SR)])

# ---- subtitle per kata (kata.js)
TANPA_SUB = {'aku-06a', 'aku-06b', 'aku-08', 'rina-01', 'dimas-01', 'aku-13'}   # teksnya sudah tampil di balon / CTA


def jeda_dalam(x, min_d=0.09, thr=0.012):
    f = int(.01 * SR)
    e = np.array([np.sqrt(np.mean(x[i:i + f] ** 2)) for i in range(0, len(x) - f, f)])
    sunyi = e < thr
    out, i = [], 0
    while i < len(sunyi):
        if sunyi[i]:
            j = i
            while j < len(sunyi) and sunyi[j]:
                j += 1
            if (j - i) * .01 >= min_d and i > 5 and j < len(sunyi) - 5:
                out.append((i * .01, j * .01))
            i = j
        else:
            i += 1
    awal = next((i for i, v in enumerate(sunyi) if not v), 0) * .01
    akhir = (len(sunyi) - next((i for i, v in enumerate(sunyi[::-1]) if not v), 0)) * .01
    return out, awal, akhir


def suku(w):
    return max(1, len(re.findall(r'[aiueo]+', w.lower()))) + (1 if re.search(r'[0-9]', w) else 0)


kata = []
for (nama, f, a, b, o, siapa, teks, adg), n, pjg in posisi:
    if nama in TANPA_SUB:
        continue
    x = baca(f, a, b)
    jd, awal, akhir = jeda_dalam(x)
    ws = teks.split()
    # pecah jadi frasa di tanda baca; jeda terpanjang dipasangkan ke batas frasa (berurutan)
    frasa, cur = [], []
    for w in ws:
        cur.append(w)
        if re.search(r'[.,?!…]$', w):
            frasa.append(cur); cur = []
    if cur:
        frasa.append(cur)
    nb = len(frasa) - 1
    pilih = sorted(sorted(jd, key=lambda p: p[1] - p[0], reverse=True)[:nb])
    if len(pilih) < nb:   # jeda kurang: gabungkan frasa tersisa
        frasa = frasa[:len(pilih)] + [sum(frasa[len(pilih):], [])]
    batas = [awal] + [v for p in pilih for v in p] + [akhir]
    for k, fr in enumerate(frasa):
        t0, t1 = batas[2 * k], batas[2 * k + 1]
        tot = sum(suku(w) for w in fr)
        c = t0
        for w in fr:
            d = (t1 - t0) * suku(w) / tot
            if not (nama == 'aku-09d' and w.startswith('lagi')):
                kata.append({'w': w, 't0': round(n + c, 3), 't1': round(n + c + d, 3)})
            c += d
(P / 'kata.js').write_text('window.KATA = ' + json.dumps(kata, ensure_ascii=False) + ';\n', encoding='utf-8')

# ---- timing-vo.txt
def mmss(s):
    return f'{int(s // 60):02d}:{s % 60:05.2f}'
NAMA_ADEGAN = {1: 'Malam, apotek tutup', 2: 'Kalender tanggal 23', 3: 'Tumpukan faktur', 4: 'Grafik penjualan turun', 5: 'Rak obat',
               6: 'Layar m-banking', 7: 'Bersandar, jam 23.40', 8: 'Hening, senyum tipis', 10: 'Karyawan mengobrol',
               11: 'Owner memperhatikan', 12: 'Chat ke ibu', 13: 'Owner menatap kamera'}
baris = ['TIMING VO - gaji-owner-apotek.mp4 (VO sudah terpasang di video)',
         f'Video: 1080x1920 (9:16), 30 fps, durasi {dur:.1f} detik',
         'Format: mulai - selesai (detik) | menit:detik | siapa | kalimat | file klip di assets/audio/vo/', '']
cur = None
for (nama, f, a, b, o, siapa, teks, adg), n, pjg in posisi:
    if adg != cur:
        baris.append(f'ADEGAN {adg} - {NAMA_ADEGAN[adg]}'); cur = adg
    baris.append(f'  {n:6.2f} - {n + pjg:6.2f}  | {mmss(n)} | {siapa} | {teks} | {nama}.wav')
baris += ['', 'Adegan 9 (pagi, notifikasi "ting" x3) tanpa suara.']
(P / 'timing-vo.txt').write_text('\n'.join(baris) + '\n', encoding='utf-8')

# ---- suntik ke scene.html
s = (P / 'scene.html').read_text(encoding='utf-8')
s = re.sub(r'const WARP = .*?;\n', f'const WARP = {json.dumps(warp)};\n', s, count=1)
(P / 'scene.html').write_text(s, encoding='utf-8')
print(f'durasi baru {dur:.2f} dtk · {len(posisi)} klip')
for (nama, *_), n, pjg in posisi:
    print(f'  {nama:9s} {n:6.2f}-{n + pjg:6.2f}')
