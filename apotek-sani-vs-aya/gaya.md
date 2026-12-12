# Lembar gaya — Apotek Sani vs Apotek Aya

- **Gaya**: stick figure kartun datar (badan garis tinta tebal, kepala bulat besar, baju berwarna), latar ilustrasi flat bertekstur ringan.
- **Kanvas**: 1080×1920 (9:16), 30 fps, ±76 dtk. Semua digambar dengan kode di `<canvas>`, tanpa gambar luar.
- **Tinta**: `#24232B`, garis tubuh 11 px (skala 1), kepala r 58.
- **Palet Apotek Aya** (dingin, mewah, sepi): putih `#F4F8FC`, biru `#2F6FD6`, kaca `#BFE3FF`.
- **Palet Apotek Sani** (hangat, sederhana, ramai): krem `#EFE2C4`, hijau `#3BA776`, kayu `#9A6B3F`.
- **Font**: Baloo 2 800 (text overlay, papan nama) · Fredoka 600 (balon dialog, label, checklist). Disimpan lokal di `assets/font/`.
- **Kamera**: selalu bergerak pelan (goyang halus), zoom-in "punch" pada ekspresi penting, zoom-out pada pengungkapan; transisi cut / slide cepat dengan blur gerak.
- **Split screen** (adegan 3–6): atas = Aya, bawah = Sani, garis pemisah putih tipis; sisi yang tidak bicara diredupkan 50% + gerak idle melambat.
- **Ekspresi**: mata (titik, setengah-kelopak, senang ^^, lebar, tertutup), alis, mulut (senyum, datar, cemberut, "o", bergelombang), pipi merona, keringat, kepulan napas.
- **Tanpa subtitle/narasi di layar**. Teks hanya: balon dialog, label apotek, text overlay naskah, checklist, papan "SOP PELAYANAN", end card.
- **Tanpa merek**: botol polos tanpa tulisan, "Merek X" hanya di dialog.
- **Tanda tangan gerak**: punch-zoom 0,3 dtk + kilau kecil saat karakter berekspresi.
