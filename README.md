# Video Tutorial CAPA — Apotek Digital × Digikes

Video vertikal 1080×1920 (Reels/TikTok), 30 fps, ±72 detik (mengikuti panjang VO), dibuat dengan Remotion (React + TypeScript).
Hasil render: `out/capa-tutorial.mp4`.

## Menjalankan

```bash
npm install
npm run studio      # pratinjau di Remotion Studio (http://localhost:3000)
npm run render      # render ke out/capa-tutorial.mp4 (h264)
npm run assets      # buat ulang logo/efek suara placeholder yang hilang
```

## Struktur

```
public/
  logo-apotek-digital.png   ← logo asli (PNG transparan)
  logo-digikes.png          ← logo asli (PNG transparan)
  bg.mp4                    ← video latar brand (gradasi navy→biru + grid), diulang otomatis
  vo.mp3                    ← (opsional) voice over
  music.mp3                 ← (opsional) backsound, otomatis volume 15%
  sfx/                      ← whoosh, pop, ding, click, typing (bisa ditimpa file sendiri)
  fonts/                    ← Poppins
src/
  config.ts                 ← ★ SEMUA teks, durasi, warna, volume ada di sini
  CapaTutorial.tsx          ← susunan layer video
  scenes/Hook.tsx           ← scene 1 (amplop surat)
  scenes/Steps.tsx          ← scene 2 (4 langkah)
  scenes/Promo.tsx          ← scene 12 (CTA aplikasi + end card logo)
  scenes/Computer.tsx       ← scene 3–11 (monitor + dokumen CAPA format BPOM, kursor,
                               efek ketik, zoom per kolom, panel keterangan, CTA, end card)
                               — komputer 3D yang maju, bergeser & berputar mengikuti tiap kolom
  components/Common.tsx     ← latar video, logo identitas + watermark, subtitle
  components/Header.tsx     ← progress bersegmen + label kecil + judul besar (berganti per langkah)
  Sound.tsx                 ← jadwal efek suara
```

## Cara revisi

Hampir semua revisi cukup di **`src/config.ts`**. Simpan file → Studio langsung memperbarui pratinjau.

### Mengganti teks
- **Naskah VO / subtitle**: `SCENES[].vo`. Kata yang diwarnai kuning di subtitle: `SCENES[].keywords`.
- **Judul besar di atas** (gaya editorial; label kecil & garis progress bisa dinyalakan lagi lewat `LAYOUT` di `config.ts`): `HOOK.eyebrow` + `HOOK.line1/line2` (scene 1),
  `STEPS_HEAD` (scene 2), `DOC_INTRO.eyebrow/headline` (pembuka tabel), `DOC_COLUMNS[].headline` (tiap kolom),
  `CTA.eyebrow` + `CTA.text` (akhir). Kata di antara `*bintang*` berwarna hijau.
- **Teks surat** (scene 1): `HOOK.letterTitle`.
- **4 langkah** (scene 2): `STEPS`.
- **Kop dokumen** (nama file, judul, Nama Sarana, Alamat, dst.): `DOC`.
- **Isi tabel CAPA** (11 kolom format BPOM): `DOC_COLUMNS`.
  - `value` = isi sel yang diketik (`\n` = baris baru, `Label:` di awal baris ditebalkan),
  - `highlight` = bagian yang distabilo kuning,
  - `name`, `desc`, `tip` = isi panel keterangan di bawah layar (`*kata*` di `tip` = berwarna),
  - `header`, `width` = judul & lebar kolom di dokumen.
- **Panel pembuka tabel**: `DOC_INTRO`.
- **CTA simpan/share & end card**: `CTA`.
- **CTA aplikasi Apotek Digital** (scene terakhir): `PROMO` (judul, daftar fitur, teks tombol, kontak, posisi end card).
  Gambarnya di `public/cta/` (`phone.jpg`, `bestseller.jpg`, `stores.jpg`), dipotong dari postingan Instagram.

### Mengganti durasi
- `SCENES[].dur` = durasi tiap scene dalam detik. Semua animasi, subtitle, dan efek suara ikut menyesuaikan.
- **Kalau `public/vo.mp3` ada**, durasi dihitung otomatis:
  - tanpa cue → durasi default diskalakan supaya total = panjang VO + `AUDIO.tail`;
  - supaya pas per kalimat, isi `AUDIO.voCues` dengan detik mulai tiap scene di file VO (12 angka),
    contoh `[0, 6.1, 13.2, 18.0, 21.1, 26.3, 29.0, 33.2, 38.1, 43.0, 47.2, 52.1]` (sekarang sudah diisi sesuai VO);
  - `AUDIO.voSilences` = daftar jeda di VO, supaya subtitle per kata pas dengan ucapan;
  - scene terakhir (promo) minimal sepanjang `dur` default-nya, walau VO sudah selesai.
- **Ganti VO baru?** Timpa `public/vo.mp3`, lalu perbarui `voCues` & `voSilences`
  (cari jeda dengan `ffmpeg -i public/vo.mp3 -af silencedetect=noise=-38dB:d=0.18 -f null -`).
  Pastikan `SCENES[].vo` sama persis dengan yang diucapkan.
- Pada scene 9, kolom PIC mulai di tengah scene — ubah angka `0.5` di `computerTimes()` (`src/scenes/Computer.tsx`) kalau perlu.

### Mengganti warna, latar & logo
- `BRAND` di `config.ts`: `green`, `blue`, `navy`, `dark`, versi lembut (`greenSoft`, `blueSoft`),
  `greenLight`/`blueLight` (kata kunci di atas latar gelap), `stabilo`, `red` ("Faktanya").
- Latar: `BACKGROUND.mode` di `config.ts`.
  - `'soft'` (sekarang): latar terang lembut. Warna: `softTop`, `softMid`, `softBottom`; cahaya hijau/biru bergerak + grid halus.
  - `'video'`: kembali ke video navy (`public/bg.mp4`, atur `BACKGROUND.videoFrames`).
  Warna teks judul/subtitle otomatis menyesuaikan lewat `THEME`.
- Logo: timpa `public/logo-apotek-digital.png` & `public/logo-digikes.png`. Logo tampil di pil identitas
  atas (sepanjang video), watermark samar di tengah, kop dokumen, title bar aplikasi, dan end card.
  Kekuatan watermark: prop `opacity` di `<Watermark />` (`src/CapaTutorial.tsx`, default 0.13).
- Font Poppins dimuat dari `public/fonts` (`src/fonts.ts`).

### Audio
- `AUDIO.musicVolume` (default 0.15), `AUDIO.sfxVolume`, `AUDIO.voVolume`.
- Efek suara otomatis dikecilkan 30% saat ada VO supaya tidak menutupi suara.
- Ganti bunyi efek: timpa file di `public/sfx/` dengan nama yang sama.
