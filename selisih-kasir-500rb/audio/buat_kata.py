"""Waktu kata dari VO yang sudah diolah (vo_peta.json + jeda mikro). Hasil: kata.js (window.KATA) untuk adegan & subtitle."""
import json, re, subprocess, pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent
peta = json.load(open(ROOT / 'audio/vo_peta.json'))['peta']
TEKS = ["Ada selisih uang di kasir?", "Siapa yang harus ganti?", "Jadi gini.", "Di apotek ini, semua petugas jualan pakai kasir yang sama.",
  "Hari itu lagi ramai, dan pas tutup shift terakhir...", "ada selisih 500 ribu!", "Mereka hitung ulang, cek semua transaksi, sampai cek mutasi rekening.",
  "Dua jam berlalu.", "Hasilnya?", "Nihil!", "Akhirnya mereka terpaksa patungan ganti...", "dan mulai saling curiga.", "Nah, beda cerita di apotek sebelah.",
  "Di sana, tiap kasir punya akun sendiri.",
  "Uang cash dicatat saat serah terima shift, pengeluaran operasional wajib langsung diinput, dan transaksi batal tetap terekam, nggak bisa dihapus.",
  "Tinggal cek laporan shift, langsung ketahuan di shift mana selisihnya terjadi, berapa nominalnya dan siapa petugasnya.",
  "Nggak sampai 10 menit.", "Masalahnya beres, dan transparan.",
  "Apoteknya pakai Apotek Digital, aplikasi apotek yang lengkap dengan fitur untuk mencegah kebocoran.", "Yuk, coba free trialnya sekarang!"]
assert len(TEKS) == len(peta)
r = subprocess.run(['ffmpeg', '-i', str(ROOT / 'assets/audio/vo.wav'), '-af', 'silencedetect=n=-30dB:d=0.05', '-f', 'null', '-'], capture_output=True, text=True).stderr
mikro = [(float(a) + float(b)) / 2 for a, b in zip(re.findall(r'silence_start: ([\d.]+)', r), re.findall(r'silence_end: ([\d.]+)', r))]
def bobot(w):
    v = max(1, len(re.findall(r'[aiueo]+', w.lower())))
    if re.search(r'\d', w): v += 2
    return v
kata = []
for (s, e), teks in zip([p['baru'] for p in peta], TEKS):
    frasa = [f.strip() for f in re.split(r'(?<=,)\s+', teks)]
    bw = [sum(bobot(w) for w in f.split()) for f in frasa]; tot = sum(bw)
    batas = [s]; acc = 0
    for i in range(len(frasa) - 1):
        acc += bw[i]; est = s + (e - s) * acc / tot
        dekat = [m for m in mikro if s + .2 < m < e - .2 and abs(m - est) < .7]
        batas.append(min(dekat, key=lambda m: abs(m - est)) if dekat else est)
    batas.append(e)
    for i, f in enumerate(frasa):
        a, b = batas[i], batas[i + 1]; ws = f.split(); bb = [bobot(w) for w in ws]; c = a
        for w, x in zip(ws, bb):
            d = (b - a) * x / sum(bb); kata.append({'w': w, 't0': round(c, 2), 't1': round(c + d * .94, 2)}); c += d
(ROOT / 'kata.js').write_text('window.KATA=' + json.dumps(kata, ensure_ascii=False) + ';\n')
json.dump({'potongan': [{'teks': t, 't0': p['baru'][0], 't1': p['baru'][1]} for t, p in zip(TEKS, peta)], 'kata': kata}, open(ROOT / 'audio/vo_kata.json', 'w'), ensure_ascii=False, indent=0)
print(len(kata), 'kata')
for t, p in zip(TEKS, peta): print(f"{p['baru'][0]:6.2f}-{p['baru'][1]:6.2f}  {t[:60]}")
