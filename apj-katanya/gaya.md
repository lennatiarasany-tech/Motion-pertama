# Gaya: seri stick figure apotek
- Garis tebal #17171f, warna datar, kepala besar, kaki garis tipis, rak obat warna-warni.
- Aku: rambut hitam belah samping + kuncir, jas putih, baju hijau muda, lencana hijau, lengan garis tipis, tangan bulat putih. Mata garis atau titik, pipi merah. (Pilihan user, bukan yang berkacamata.)
- Owner: ibu berkerudung merah marun, blus krem, rok ungu, bros kuning. Dede: kaus kuning bintang, jambul.
- Font: Nunito 900 (overlay), Nunito 800 (balon), Baloo 2 800 (papan). Aksen kuning #ffd54f.
- End card: latar apotek, teks di tembok kosong di atas rak.
- Overlay di dalam zona aman: x < 930, y 180-1620.
- Subtitle berjalan per frasa (Nunito 900, 78 px, kata aktif kuning), waktu kata di kata.json. Dialog owner menyala di balon. Tanpa logo brand. Mulut owner dan aku (adegan 12) mengikuti VO.
- Render penuh: `bash render.sh`. Waktu adegan dan posisi VO diatur di waktu.json; musik dan SFX di suara.py. Cek gambar: `node potret.js nama=detik`.
