# Video Tutorial CAPA — Apotek Digital × Digikes

Video vertikal 1080×1920 (Reels/TikTok), 30 fps, ±53 detik, dibuat dengan Remotion (React + TypeScript).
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
  logo-apotek-digital.png   ← placeholder, timpa dengan logo asli (PNG transparan)
  logo-digikes.png          ← placeholder, timpa dengan logo asli
  vo.mp3                    ← (opsional) voice over
  music.mp3                 ← (opsional) backsound, otomatis volume 15%
  sfx/                      ← whoosh, pop, ding, shutter (bisa ditimpa file sendiri)
  fonts/                    ← Poppins
src/
  config.ts                 ← ★ SEMUA teks, durasi, warna, volume ada di sini
  CapaTutorial.tsx          ← susunan layer video
  scenes/Hook.tsx           ← scene 1 (amplop surat)
  scenes/Steps.tsx          ← scene 2 (4 langkah)
  scenes/TableStage.tsx     ← scene 3–11 (tabel CAPA + kamera + CTA + end card)
  scenes/cells.tsx          ← isi & animasi tiap kolom tabel
  components/Common.tsx     ← latar, logo pojok, progress bar, subtitle, judul kinetik
  Sound.tsx                 ← jadwal efek suara
```

## Cara revisi

Hampir semua revisi cukup di **`src/config.ts`**. Simpan file → Studio langsung memperbarui pratinjau.

### Mengganti teks
- **Naskah VO / subtitle**: `SCENES[].vo`. Kata yang diwarnai hijau di subtitle: `SCENES[].keywords`.
- **Judul besar di atas tabel**: `SCENES[].title`. Kata di antara `*bintang*` akan berwarna + bergaris bawah.
- **Teks hook** (scene 1): `HOOK.line1`, `HOOK.line2`, `HOOK.letterTitle`.
- **4 langkah** (scene 2): `STEPS`.
- **Isi tabel CAPA**: `COLUMNS` (mis. `COLUMNS.timeline.value`, `.day`, `.month`;
  `COLUMNS.temuan.highlight` = bagian teks yang distabilo kuning).
- **CTA & end card**: `CTA`.

### Mengganti durasi
- `SCENES[].dur` = durasi tiap scene dalam detik. Semua animasi, subtitle, dan efek suara ikut menyesuaikan.
- **Kalau `public/vo.mp3` ada**, durasi dihitung otomatis:
  - tanpa cue → durasi default diskalakan supaya total = panjang VO + `AUDIO.tail`;
  - supaya pas per kalimat, isi `AUDIO.voCues` dengan detik mulai tiap scene di file VO (11 angka),
    contoh `[0, 6.1, 13.2, 18.0, 21.1, 26.3, 29.0, 33.2, 38.1, 43.0, 47.2]`.
- Pada scene 9, kolom PIC mulai di tengah scene — ubah angka `0.5` di `columnTimes()` (`src/scenes/TableStage.tsx`) kalau perlu.

### Mengganti warna & font
- `BRAND` di `config.ts`: `green`, `blue`, `dark`, `bg`, versi lembutnya (`greenSoft`, `blueSoft`),
  `stabilo` (kuning stabilo), `red` (khusus kartu "Faktanya").
- Font Poppins dimuat dari `public/fonts` (`src/fonts.ts`).

### Audio
- `AUDIO.musicVolume` (default 0.15), `AUDIO.sfxVolume`, `AUDIO.voVolume`.
- Efek suara otomatis dikecilkan 30% saat ada VO supaya tidak menutupi suara.
- Ganti bunyi efek: timpa file di `public/sfx/` dengan nama yang sama.
