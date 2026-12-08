# Panduan Ganti Aset — Animatic Recap 2026 Digikes

Kamu tidak perlu menyentuh kode animasi. Cukup dua langkah:

1. **Taruh file asli** di `public/assets/` dengan nama persis seperti di tabel bawah.
   Begitu file ada, kotak abu-abu otomatis berganti jadi foto/video asli (lewat komponen `AssetOrPlaceholder`).
2. **Ubah teks/angka** di `src/data.ts` (kolom "Field di data.ts").

Kalau mau memakai nama file lain, ganti juga path-nya di `src/data.ts`.
Format yang dikenali: gambar `.jpg .png .webp`, video `.mp4 .mov .webm`.

---

## Aset file (`public/assets/`)

| Scene | Nama file | Isi | Ukuran/rasio disarankan | Field di `data.ts` |
|---|---|---|---|---|
| 2 | `foto-testimoni-01.jpg` … `foto-testimoni-08.jpg` | 8 foto testimoni mitra untuk grid 3 × 3 penuh layar (1 kotak lagi berisi tulisan) | tegak 9:16 (mis. 720×1280) | `SCENE2.photos` (otomatis 01–08) |
| 2 | `testimoni-1.mp4`, `testimoni-2.mp4`, `testimoni-3.mp4` | cuplikan video testimoni, full screen | 1080×1920 (9:16), minimal ±3,5 dtk | `SCENE2.clips[n].video` |
| 3 | `screen-record-aplikasi.mp4` | rekaman layar aplikasi di dalam laptop | 16:10 (mis. 1920×1200), ±10 dtk | `SCENE3.screenRecord` |
| 4 | `event-webinar.jpg` | foto Webinar Bisnis Apotek | ±3:2 | `SCENE4.strips[0].foto` |
| 4 | `event-biweekly.jpg` | foto Biweekly Training | ±3:2 | `SCENE4.strips[1].foto` |
| 4 | `event-sharing.jpg` | foto Sharing Session | ±3:2 | `SCENE4.strips[2].foto` |
| 4 | `event-konsultasi.jpg` | foto Konsultasi Privat | ±3:2 | `SCENE4.strips[3].foto` |
| 5 | `ulasan-playstore.png` | (opsional, belum dipakai) screenshot halaman ulasan | 9:19,5 | `SCENE5.screenshot` |
| 6 | `ikon-apotek-digital.png` | ikon produk Apotek Digital | persegi, PNG transparan, 512×512 | `SCENE6.products[0].icon` |
| 6 | `ikon-digikes-supplier.png` | ikon Digikes Supplier | persegi, 512×512 | `SCENE6.products[1].icon` |
| 6 | `ikon-segera-1.png`, `ikon-segera-2.png` | ikon produk "Segera hadir" (akan otomatis di-blur) | persegi, 512×512 | `SCENE6.products[2/3].icon` |
| 7 | `logo-digikes.png` | logo Digikes untuk penutup | PNG transparan ±3:1 | `BRAND.logo` |

> Catatan: logo "DIGIKES" di tengah scene 6 masih berupa teks (`BRAND.name`). Kalau mau diganti logo gambar, bilang saja — tinggal ganti satu blok di `Scene6Ekosistem.tsx` dengan `<AssetOrPlaceholder src={BRAND.logo} />`.

## Teks & angka (`src/data.ts`)

| Scene | Yang diganti | Field |
|---|---|---|
| Semua | Teks VO (caption atas) | `VO.scene1Map` … `VO.scene7Penutup` |
| 1 | Lokasi pin merah (38 provinsi). `lon`/`lat` = posisi pin di peta. Tambah/hapus baris untuk mengubah jumlah pin | `SCENE1.pins[n].kota`, `.lon`, `.lat` |
| 1 | Keterangan "Digunakan 2000+ Apotek & Puluhan PBF" + teks kecil di bawahnya | `SCENE1.headline` (`count` = angka yang naik), `SCENE1.subline` |
| 2 | Tulisan di kotak grid & posisi kotaknya (1–9) | `SCENE2.textLines`, `SCENE2.textTile` |
| 2 | Kutipan & label "[Nama], [Apotek], [Kota]" | `SCENE2.clips[n].quote`, `.nama`, `.apotek`, `.kota` |
| 3 | Nama fitur & kategori (`'mitra'` = ungu, `'regulasi'` = teal) | `SCENE3.features[n].label`, `.kategori` |
| 3 | Teks penutup | `SCENE3.closing` |
| 4 | Judul strip, angka (counter), satuan | `SCENE4.strips[n].judul`, `.angka`, `.satuan` |
| 4 | Teks penutup | `SCENE4.closing` |
| 5 | Nilai rating Play Store / App Store | `SCENE5.ratings[n].nilai` |
| 5 | Ulasan dummy & mana yang di-highlight | `SCENE5.reviews`, `SCENE5.highlighted` |
| 6 | Label produk | `SCENE6.products[n].label` |
| 6 | Teks penutup | `SCENE6.closing` |
| 7 | Tahun, CTA (per baris), website, WA | `SCENE7.from/to`, `SCENE7.ctaLines`, `BRAND.website`, `BRAND.whatsapp` |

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
