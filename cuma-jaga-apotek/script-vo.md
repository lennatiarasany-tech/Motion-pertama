# Script VO — "Cuma Jaga Apotek"

Generate di ElevenLabs → **Text to Speech**.
- **Model:** Eleven v3 (atau Eleven v4 kalau ada). Tag dalam kurung siku seperti `[whispers]` diucapkan sebagai ekspresi, bukan dibaca.
- **Satu kalimat = satu file.** Download sebagai MP3, lalu **ganti nama file persis seperti kolom "Nama file"**.
- Kirim semua file ke sini (boleh sekaligus). Aku yang mengatur waktunya supaya pas dengan gambar.

## Suara tiap tokoh

| Tokoh | Suara di ElevenLabs (Voice Library) |
|---|---|
| Narator + Nara | **Dhawa – Storytelling, Calm & Cinematic** |
| Bu Ratmi | **Siti – Clean, chill, expressive, casual** |
| Bu Sri | **Indah – Expressive, Clean, Deep, Relaxed** |
| Bapak | **Arthur – Wise Indonesian Narrator** |
| Ibu | **Bunaya Plg** (suara nenek 60-an) |

Cari nama suaranya di kolom pencarian Voice Library.

## Daftar kalimat

✅ = sudah jadi (tidak perlu dibuat lagi)

| # | Adegan | Tokoh / Suara | Teks (salin persis, termasuk tag) | Nama file |
|---|---|---|---|---|
| 1 | 1 · gosip pagi | Bu Ratmi / Siti | ✅ `[whispers] [mischievously] Eh, itu anaknya Pak Harjo, kan? Yang lulusan apoteker...` | `d01-ratmi.mp3` |
| 2 | 1 · gosip pagi | Bu Sri / Indah | `[whispers] [sarcastic] Sayang ya... kuliah mahal-mahal, ujungnya CUMA jaga apotek di kampung.` | `d02-sri.mp3` |
| 3 | 2 · hening | Narator / Dhawa | ✅ `[softly] Mereka benar. Aku memang cuma jaga apotek. [pause] Tapi... apa salahnya?` | `v03-nara.mp3` |
| 4 | 3 · flashback | Narator / Dhawa | `[warmly] Tiga tahun lalu, waktu baru lulus, aku melamar ke mana-mana. Panggilan interview datang satu per satu.` | `v04-nara.mp3` |
| 5 | 3 · flashback | Narator / Dhawa | ✅ `[excited] Sampai akhirnya... aku diterima di rumah sakit besar di Jakarta! [pause] [softly] Tapi... aku menolaknya.` | `v05-nara.mp3` |
| 6 | 4 · ruang tamu | Bapak / Arthur | `[elderly voice] [warmly] Kalau mau ke Jakarta, berangkat saja, Nduk. Bapak sama Ibu bisa sendiri, kok.` | `d06-bapak.mp3` |
| 7 | 4 · ruang tamu | Ibu / Bunaya Plg | `[tired] [softly] Iya... Ibu nggak apa-apa.` | `d07-ibu.mp3` |
| 8 | 4 · ruang tamu | Narator / Dhawa | `[sad] [softly] Mereka selalu bilang nggak apa-apa. Padahal Jakarta... dua belas jam dari rumah.` | `v08-nara.mp3` |
| 9 | 5 · montase | Narator / Dhawa | `[warmly] Jadi aku memilih yang dekat. Buatku sekarang, kesehatan mereka yang paling penting.` | `v09-nara.mp3` |
| 10 | 5 · kotak obat | Nara / Dhawa | `[happy] Yang pink sesudah makan ya, Bu.` | `d10-nara.mp3` |
| 11 | 5 · kotak obat | Ibu / Bunaya Plg | `[laughs] [happy] Siap, Bu Apoteker!` | `d11-ibu.mp3` |
| 12 | 5 · tensi | Nara / Dhawa | `[happy] Seratus tiga puluh per delapan puluh. Bagus, Pak!` | `d12-nara.mp3` |
| 13 | 5 · peta | Narator / Dhawa | `[warmly] Apotek ini lima menit dari rumah. Itu alasanku di sini.` | `v13-nara.mp3` |
| 14 | 6 · ketukan malam | Bu Sri / Indah | `[breathless] [crying] Mbak! Mbak Nara... suami saya sesak, nggak bisa napas... anak-anak saya semua di luar kota...` | `d14-sri.mp3` |
| 15 | 6 · ketukan malam | Nara / Dhawa | `[urgent] Ayo, Bu!` | `d15-nara.mp3` |
| 16 | 6 · rumah Bu Sri | Nara / Dhawa | `[calmly] Pak, tarik napas pelan-pelan... ikuti saya, ya.` | `d16-nara.mp3` |
| 17 | 7 · maaf | Bu Sri / Indah | `[sad] [softly] Maaf ya, Mbak... yang tadi pagi... [pause] dan terima kasih.` | `d17-sri.mp3` |
| 18 | 7 · maaf | Nara / Dhawa | `[warmly] Nggak apa-apa, Bu. Semoga Bapak cepat sehat.` | `d18-nara.mp3` |
| 19 | 8 · pulang | Narator / Dhawa | `[softly] Ternyata, cuma jaga apotek... cukup untuk menjaga orang-orang yang paling aku sayang.` | `v19-nara.mp3` |
| 20 | 8 · pesan moral | Narator / Dhawa | `[softly] Tidak semua yang terlihat cuma itu kecil. [pause] Ada yang memilih tinggal dekat... karena waktu bersama orang tua, tidak bisa diulang.` | `v20-nara.mp3` |

Perkiraan kredit untuk 17 kalimat yang belum jadi: ±1.250 kredit.

## Opsional — musik & efek suara

Kalau kreditnya cukup, buat juga di **Sound Effects** / **Music** ElevenLabs. Kalau tidak, bisa pakai musik bawaan TikTok.

| Nama file | Menu | Prompt (bahasa Inggris) |
|---|---|---|
| `musik-pizzicato.mp3` | Music | `playful light pizzicato strings, comedic gossip mood, 8 seconds, instrumental` |
| `musik-piano.mp3` | Music | `soft emotional solo piano, warm and hopeful, slow tempo, 60 seconds, instrumental` |
| `sfx-bisik.mp3` | Sound Effects | `two women whispering and gossiping softly, 3 seconds` |
| `sfx-ting.mp3` | Sound Effects | `bright cartoon ding chime, 1 second` |
| `sfx-notif.mp3` | Sound Effects | `phone email notification ping, 0.5 seconds` |
| `sfx-ketik.mp3` | Sound Effects | `typing on a laptop keyboard, 2 seconds` |
| `sfx-ketuk.mp3` | Sound Effects | `three loud urgent knocks on a metal shutter door at night, 1.5 seconds` |
| `sfx-lari.mp3` | Sound Effects | `fast running footsteps on a dirt road at night, 2 seconds` |
