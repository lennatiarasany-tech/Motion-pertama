# Naskah VO — Fitur Notifikasi Apotek Digital (29,8 dtk)

Untuk **ElevenLabs v3** (Eleven v3 membaca tag dalam kurung siku [ ] sebagai arahan emosi/jeda, tidak diucapkan).
Target ±2,7 kata/detik, santai tapi cepat, seperti VO video Dashboard Penjualan.

## A. Siap tempel — satu file utuh (paling mudah)
Salin seluruh blok ini ke ElevenLabs, generate sekali, kirim balik satu file. Nanti aku potong per kalimat.

```
[curious] Coba buka notifikasi di software apotekmu, [short pause] [surprised] ternyata... [pause]
[concerned] Ada produk yang mendekati kadaluarsa, [short pause]
ada produk yang perlu segera diretur minggu ini, [short pause]
ada tagihan yang mendekati jatuh tempo, [short pause]
dan ada harga produk yang berpotensi rugi, tapi harga jualnya belum diubah. [pause]
[confident] Semua yang bisa jadi kebocoran di apotek, langsung terdeteksi dengan cepat. [short pause]
[cheerful] Tinggal klik, datanya muncul, dan bisa segera ditindaklanjuti. [pause]
[excited] Coba gratis sekarang di apotek digital dot com!
```

## B. Siap tempel — per baris (kalau mau generate terpisah, simpan vo01.mp3 … vo09.mp3)

| File | Slot video (dtk) | Tempel ke ElevenLabs |
|---|---|---|
| vo01 | 0,0 – 2,4 | `[curious] Coba buka notifikasi di software apotekmu,` |
| vo02 | 2,4 – 3,4 | `[surprised] ternyata...` |
| vo03 | 3,5 – 6,9 | `[concerned] Ada produk yang mendekati kadaluarsa,` |
| vo04 | 7,1 – 10,6 | `[concerned] ada produk yang perlu segera diretur minggu ini,` |
| vo05 | 10,8 – 14,2 | `[concerned] ada tagihan yang mendekati jatuh tempo,` |
| vo06 | 14,4 – 18,8 | `[concerned] dan ada harga produk yang berpotensi rugi, tapi harga jualnya belum diubah.` |
| vo07 | 18,9 – 22,4 | `[confident] Semua yang bisa jadi kebocoran di apotek, langsung terdeteksi dengan cepat.` |
| vo08 | 22,5 – 25,3 | `[cheerful] Tinggal klik, datanya muncul, dan bisa segera ditindaklanjuti.` |
| vo09 | 25,9 – 29,3 | `[excited] Coba gratis sekarang di apotek digital dot com!` |

Total ±370 karakter teks ucapan (tag tidak dihitung sebagai ucapan, tapi ikut terhitung karakter di sebagian paket).

## Setelan
- Model: **Eleven v3** (tag [ ] hanya bekerja di v3). Kalau pakai Multilingual v2, hapus semua tag.
- Suara: perempuan, hangat, santai-meyakinkan (sama dengan VO Dashboard Penjualan bila ada).
- Stability: **Natural** (bukan Robust, supaya tag emosi terasa).
- Baris 6 dan 7 paling padat: kalau terlalu lambat, generate ulang baris itu saja.
- "apotek digital dot com" sengaja ditulis begitu supaya pengucapannya benar.
