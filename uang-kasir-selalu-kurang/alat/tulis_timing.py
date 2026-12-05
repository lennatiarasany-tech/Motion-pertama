#!/usr/bin/env python3
"""Tulis timing-vo.txt dari assets/audio/vo/rencana.json + naskah-suara.md"""
import json, re, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
R = json.load(open(ROOT / 'assets/audio/vo/rencana.json'))
W, P = R['waktu'], R['pos']
md = (ROOT / 'naskah-suara.md').read_text()
TEKS = {}
for m in re.finditer(r'### (\S+)\.mp3.*?\n```\n(.*?)\n```', md, re.S):
    TEKS[m.group(1)] = re.sub(r'\s+', ' ', re.sub(r'\[[^\]]*\]\s*', '', m.group(2))).strip()
o4 = TEKS.get('owner-04', '')
i = o4.find('.') + 1
TEKS['owner-04a'], TEKS['owner-04b'] = o4[:i].strip(), o4[i:].strip()
NAMA = {'narator': 'NARASI', 'owner': 'Owner', 'wati': 'Mbak Wati', 'nenek': 'Nenek'}
JUDUL = ['Slip gaji', 'Tutup shift, uang kurang', 'Owner', 'Mbak Wati menenangkan', 'Kalender & owner curiga',
         'Notifikasi ulasan', 'Owner kaget', 'Bertanya ke Nenek', 'Wajah owner berubah serius', 'Semua dikumpulkan',
         'Tatapan berhenti di Sari', 'Tangan Mbak Wati gemetar', 'Pengakuan', 'Semua kaget',
         'Kilas balik hitam-putih', 'Kilas balik sepia, tiga trik', 'Sari menatap Mbak Wati', 'Gaji utuh', 'End card']
dur = W['akhir']
out = ['TIMING VO · Uang Kasir Selalu Kurang',
       f'Video 1080x1920, 30 fps, durasi {dur:.1f} detik ({int(dur//60)}:{int(dur%60):02d})',
       'Format: mulai – selesai (detik)  |  [NARASI] atau [nama tokoh]  |  kalimat',
       'Catatan: VO dari ElevenLabs sudah dimasukkan ke video sesuai waktu di bawah.', '']
kunci = sorted(P, key=lambda k: P[k][0])
for n in range(1, 20):
    a = W[f'a{n}']; b = W.get(f'a{n+1}', dur)
    out.append(f'ADEGAN {n} · {JUDUL[n-1]} ({a:.1f} – {b:.1f})')
    if n == 17: out.append(f'{a:.1f} – {P["narator-26"][0]:.1f}  (HENING · musik berhenti)')
    for k in kunci:
        if a <= P[k][0] < b:
            s, e = P[k]
            out.append(f'{s:.1f} – {e:.1f}'.ljust(14) + f'[{NAMA[k.split("-")[0]]}]'.ljust(13) + TEKS.get(k, k))
    out.append('')
(ROOT / 'timing-vo.txt').write_text('\n'.join(out))
