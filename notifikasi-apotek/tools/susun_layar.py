"""Susun layar & kartu dari frame screen record asli (hanya potong-tempel baris, tidak menggambar ulang UI)."""
from PIL import Image
import pathlib
G = pathlib.Path(__file__).resolve().parent.parent / 'assets' / 'gambar'
op = lambda n: Image.open(G / f'{n}.png').convert('RGB')

def layar(src, rows, out, head=320):
    im = op(src); W, H = im.size
    c = Image.new('RGB', (W, H), 'white')
    c.paste(im.crop((0, 0, W, head)), (0, 0)); y = head
    for a, b in rows:
        if y >= 2214: break
        part = im.crop((0, a, W, b)); c.paste(part, (0, y)); y += b - a
    c.paste(im.crop((0, 2214, W, H)), (0, 2214))   # nav bar asli
    c.save(G / f'{out}.png')

def kartu(src, rows, out, bar=(112, 236)):
    im = op(src); W, _ = im.size
    h = (bar[1] - bar[0]) + sum(b - a for a, b in rows)
    c = Image.new('RGB', (W, h), 'white'); c.paste(im.crop((0, bar[0], W, bar[1])), (0, 0)); y = bar[1] - bar[0]
    for a, b in rows:
        c.paste(im.crop((0, a, W, b)), (0, y)); y += b - a
    c.save(G / f'{out}.png'); print(out, c.size)

# Stok mendekati kadaluarsa: baris FreshCare, Acnes, Aciclovir
layar('scr_kad2', [(1340, 1669), (1669, 1998), (1998, 2214)], 'l_kad', head=320)
kartu('scr_kad2', [(1341, 1669), (1670, 1998)], 'k_kad')
# Stok perlu diretur
layar('scr_retur', [(320, 679), (679, 1048), (1048, 1417), (1417, 1786)], 'l_retur')
kartu('scr_retur', [(320, 679), (680, 1048)], 'k_retur')
# Utang usaha mendekati jatuh tempo: TRISARA, PT Teknologi (157.196), PT Teknologi (694.436), KERTASARI
layar('scr_utang', [(320, 601), (601, 884), (1694, 1976), (1976, 2214)], 'l_utang')
kartu('scr_utang', [(320, 601), (602, 884)], 'k_utang')
# Baris notifikasi (untuk disorot / dikeluarkan sebagai kartu)
n = op('scr_notif')
for nama, (a, b) in {'n_retur': (237, 512), 'n_kad': (513, 746), 'n_harga': (1024, 1300), 'n_faktur': (1812, 2045)}.items():
    n.crop((0, a, 1080, b)).save(G / f'{nama}.png')
