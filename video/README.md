# Video Digikes Supplier — Omzet Sales (Remotion)

Format 1080×1920 (9:16), 30 fps, 27 detik → `out/digikes-supplier-omzet-sales.mp4`

## Render ulang
```bash
cd video
npm install
npm run render     # video MP4 → out/digikes-supplier-omzet-sales.mp4
npm run stills     # 1 gambar per adegan → out/stills/
npm run studio     # pratinjau interaktif di browser
```

## Mengganti teks, angka, warna, durasi
| Mau ganti | File |
|---|---|
| Semua teks overlay, data sales (nama, omzet, transaksi), nama PBF | `src/content.ts` |
| Warna brand & pendukung, easing, safe zone | `src/theme.ts` |
| Durasi/urutan scene, timing langkah tutorial | `src/timing.ts` |
| Gerak kamera zoom & kursor di tutorial | `CAM`, `CUR`, `MARKS` di `src/scenes/Tutorial.tsx` |
| Logo | `public/logo-digikes-supplier.png` (ganti dengan PNG asli, nama file sama) |

## Audio (opsional)
Taruh `public/music.mp3`, `public/vo.mp3`, dan `public/sfx/{whoosh,pop,ding}.mp3`, lalu render ulang.
Kalau belum ada, video dirender tanpa audio. Naskah VO + timecode: `vo-script.txt`.

## Struktur
- `src/scenes/` — Hook, Problem, Transition, Tutorial, Result, CTA
- `src/components/` — tiruan UI aplikasi Digikes, latar gudang, teks kinetik, kursor, dll.
- Font Ubuntu (400/500/700) disimpan lokal di `public/fonts/` supaya render tidak butuh internet.
