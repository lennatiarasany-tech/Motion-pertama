# Panduan Ganti Aset — Animatic Recap 2026 Digikes

Kamu tidak perlu menyentuh kode animasi. Cukup dua langkah:

1. **Taruh file asli** di `public/assets/` dengan nama persis seperti di tabel bawah.
   Begitu file ada, kotak abu-abu otomatis berganti jadi foto/video asli (lewat komponen `AssetOrPlaceholder`).
2. **Ubah teks/angka** di `src/data.ts` (kolom "Field di data.ts").

Kalau mau memakai nama file lain, ganti juga path-nya di `src/data.ts`.
Format yang dikenali: gambar `.jpg .png .webp`, video `.mp4 .mov .webm`.

---

## Aset file (`public/assets/`)

Urutan adegan mengikuti naskah: 1 Peta · 2 Ini kata mereka · 3 Fitur · 4 Kepuasan mitra · 5 Pertumbuhan mitra · 6 Cabang Digikes · 7 2027.

| Adegan | Nama file | Isi | Ukuran/rasio disarankan | Field di `data.ts` |
|---|---|---|---|---|
| 2 | `scroll-testimoni.mp4` | rekaman layar video-video mitra (sudah terpasang) | 1080×1920 | `SCENE2.scrollVideo`, kecepatan `SCENE2.scrollSpeed` |
| 2 | `testimoni-1.mp4`, `testimoni-2.mp4`, `testimoni-3.mp4` | cuplikan video testimoni, layar penuh | 1080×1920 (9:16), minimal ±3,5 dtk | `SCENE2.clips[n].video` |
| 3 | `screen-record-aplikasi.mp4` | rekaman layar aplikasi di dalam laptop | 16:10 (mis. 1920×1200), ±10 dtk | `SCENE3.screenRecord` |
| 4 | `ulasan-playstore.png` | tangkapan layar ulasan Play Store (tegak, boleh panjang) | lebar 1080 | `SCENE5.stores[0].screenshot` |
| 4 | `ulasan-appstore.png` | tangkapan layar ulasan App Store | lebar 1080 | `SCENE5.stores[1].screenshot` |
| 5 | `kegiatan-biweekly-training.jpg` | foto/video Biweekly Training | ±2:1 | `SCENE4.strips[0].foto` |
| 5 | `kegiatan-kelas-sharing.jpg` | foto/video Kelas Sharing | ±2:1 | `SCENE4.strips[1].foto` |
| 5 | `kegiatan-konsultasi-privat.jpg` | foto/video Konsultasi Privat | ±2:1 | `SCENE4.strips[2].foto` |
| 5 | `kegiatan-training-gratis.jpg` | foto/video Training Gratis | ±2:1 | `SCENE4.strips[3].foto` |
| 6 | `logo-apotek-digital.png`, `logo-digikes-supplier.png`, `logo-cabang-3.png`, `logo-cabang-4.png` | logo tiap cabang Digikes | persegi, PNG transparan 512×512 | `SCENE6.branches[n].logo` |
| 7 | `logo-digikes.png` | logo Digikes untuk penutup | PNG transparan ±3:1 | `BRAND.logo` |

> Video kegiatan: ganti saja ekstensi di `data.ts` jadi `.mp4`.
> Kalau tangkapan layar ulasan belum ada, HP menampilkan daftar ulasan dummy.

## Teks & angka (`src/data.ts`)

| Adegan | Yang diganti | Field |
|---|---|---|
| Semua | Teks VO (caption atas) | `VO.scene1Map` … `VO.scene7Penutup` |
| 1 | Tahun besar di awal | `SCENE1.year` |
| 1 | Lokasi pin merah (`lon`/`lat`) | `SCENE1.pins` |
| 1 | "Digunakan 2.000+ Apotek & Puluhan PBF", baris kecil di bawahnya | `SCENE1.headline`, `SCENE1.subline`, `SCENE1.usingText/usingBrand/partOf` |
| 2 | Tulisan di siluet biru | `SCENE2.topLine`, `SCENE2.mainLine` |
| 2 | Kutipan & label "[Nama], [Apotek], [Kota]" | `SCENE2.clips[n]` |
| 3 | Judul, nama fitur & kategori (`'mitra'` ungu, `'regulasi'` teal) | `SCENE3.title`, `SCENE3.features` |
| 4 | Judul, ulasan yang di-highlight, nilai rating | `SCENE5.title`, `SCENE5.stores[n].highlighted`, `SCENE5.ratings` |
| 5 | Judul (2 baris), nama kegiatan | `SCENE4.title`, `SCENE4.strips[n].judul` |
| 6 | Judul (2 baris), nama & keterangan cabang | `SCENE6.title`, `SCENE6.branches[n].nama/.ket` |
| 7 | Tahun, CTA (per baris), website, WA | `SCENE7.from/to`, `SCENE7.ctaLines`, `BRAND.website`, `BRAND.whatsapp` |

> Catatan: di kode, adegan 4 (kepuasan) bernama `SCENE5`/`Scene5Rating` dan adegan 5 (pertumbuhan) bernama `SCENE4`/`Scene4Event` — urutannya ditukar sesuai naskah.

## Timing (`src/timing.ts`)

- Durasi tiap scene: `SCENES` (dalam frame, 30 frame = 1 detik; ada helper `sec(12)`).
- Detail di dalam scene (kapan pin muncul, jeda balon, dll.): objek `S1` … `S7`.
- Total durasi komposisi dihitung otomatis.

## Saat audio asli sudah ada

1. Taruh VO/musik di `public/assets/` (mis. `vo-full.mp3`, `musik.mp3`).
2. Tambahkan `<Audio src={staticFile('assets/vo-full.mp3')} />` di `src/Recap2026.tsx`.
3. Matikan caption VO lewat prop `showVO: false`.

## Perintah

```bash
npm install
npm run studio        # buka Remotion Studio (preview + geser timeline)
npm run render        # render preview 540×960 → out/animatic-recap-2026.mp4
npm run render:full   # render 1080×1920
```

Di Studio, panel "Props" kanan bisa mematikan `showVO`, `showSafeZone`, `showDebug`.
Ada juga komposisi `Recap2026-Clean` (semua overlay mati).
