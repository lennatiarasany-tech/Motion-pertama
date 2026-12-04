// ====== SEMUA TEKS OVERLAY & DATA DUMMY ======
// Ganti teks/angka di sini. Kata dengan `hl` diberi blok warna yang tersapu.

export type Kata = {t: string; hl?: string; color?: string};

export const TEKS = {
  hook: {
    kecil: 'Owner PBF,',
    judul: [
      {t: 'Masih'}, {t: 'hitung'}, {t: 'omzet'}, {t: 'sales'}, {t: 'pakai'},
      {t: 'VLOOKUP?', hl: '#E5484D'},
    ] as Kata[],
    formula: "=VLOOKUP(B7;'Data Sales'!A:F;6;FALSE)",
  },
  masalah: {
    baris1: [{t: 'Sales'}, {t: 'banyak'}, {t: '=', color: '#F3A5A7'}, {t: '😩'}] as Kata[],
    baris2: [{t: 'rekap'}, {t: 'berhari-hari', hl: '#E5484D'}] as Kata[],
    kecil: 'Belum tentu akurat juga...',
  },
  transisi: {
    tapi: 'Tapi sekarang...',
    buka: [{t: 'Buka'}, {t: 'Digikes Supplier', hl: '#7ee0d6'}] as Kata[],
    bukaKecil: 'Dari laptop atau komputer kantor',
    url: 'app.digikes.com',
  },
  tutorial: {
    langkah: [
      {
        kecil: 'Masuk ke menu',
        judul: [{t: 'Laporan', color: '#1166d8'}, {t: 'Penjualan', color: '#1166d8'}] as Kata[],
        caption: [{t: 'Menu'}, {t: 'Laporan', color: '#1166d8'}, {t: '→ Laporan Penjualan'}] as Kata[],
      },
      {
        kecil: 'Pilihan data',
        judul: [{t: 'Sales/Pelayan', color: '#1166d8'}] as Kata[],
        caption: [{t: 'Pilih'}, {t: 'Sales/Pelayan', color: '#1166d8'}, {t: 'biar per sales'}] as Kata[],
      },
      {
        kecil: 'Atur periode',
        judul: [{t: 'Filter'}, {t: 'tanggal', color: '#1166d8'}] as Kata[],
        caption: [{t: '1 – 30 Nov 2026', color: '#1166d8'}, {t: '→ Simpan'}] as Kata[],
      },
    ],
    hasil: {
      kecil: 'Hasilnya',
      judul: [{t: 'Langsung'}, {t: 'muncul.', color: '#1166d8'}] as Kata[],
      caption: [{t: 'Omzet'}, {t: 'semua sales', color: '#1166d8'}, {t: 'dalam satu tabel'}] as Kata[],
      sticker: 'Langsung muncul! ⚡',
    },
    tertinggi: {
      kecil: 'Omzet tiap sales',
      judul: [{t: 'Kehitung'}, {t: 'otomatis.', color: '#1166d8'}] as Kata[],
      caption: [{t: '👑 Tertinggi:'}, {t: 'Rina', color: '#1166d8'}, {t: 'Rp 482.750.000'}] as Kata[],
    },
  },
  hasil: {
    judul1: [{t: 'Udah'}, {t: 'kehitung', hl: '#7ee0d6'}] as Kata[],
    judul2: [{t: 'otomatis!', hl: '#FFC845'}] as Kata[],
    kecil: 'Langsung tahu sales mana yang omzetnya paling tinggi 🏆',
  },
  cta: {
    judul1: 'Cukup 1 aplikasi',
    judul2: 'Digikes Supplier',
    kecil: 'Semua operasional PBF jadi lebih mudah',
    tombol: 'Coba sekarang → digikes.id',
  },
};

// Nama PBF contoh yang tampil di aplikasi
export const APP = {
  namaPbf: 'PBF Sehat Farma',
  idPbf: 'id sehatfarma',
  kodeSesi: 'B261201-1',
  pengguna: 'Owner',
  periode: '01/11/2026 - 30/11/2026',
  periodePanjang: '1 Nov 2026 s.d. 30 Nov 2026',
};

// ====== DATA SALES (dummy) — omzet dalam Rupiah ======
export const SALES = [
  {nama: 'Rina', kode: 'S-001', hp: '0812-3301-4410', terakhir: '30 Nov 2026', frek: 128, omzet: 482750000},
  {nama: 'Andi', kode: 'S-002', hp: '0813-5520-1187', terakhir: '30 Nov 2026', frek: 112, omzet: 416000000},
  {nama: 'Sari', kode: 'S-003', hp: '0857-2219-6604', terakhir: '29 Nov 2026', frek: 97, omzet: 356250000},
  {nama: 'Maya', kode: 'S-004', hp: '0812-7745-0912', terakhir: '30 Nov 2026', frek: 95, omzet: 350200000},
  {nama: 'Budi', kode: 'S-005', hp: '0821-4410-3356', terakhir: '28 Nov 2026', frek: 84, omzet: 304500000},
  {nama: 'Dedi', kode: 'S-006', hp: '0838-1092-7781', terakhir: '30 Nov 2026', frek: 81, omzet: 297000000},
  {nama: 'Yoga', kode: 'S-007', hp: '0819-6620-4473', terakhir: '29 Nov 2026', frek: 76, omzet: 268800000},
  {nama: 'Fajar', kode: 'S-008', hp: '0856-3318-2209', terakhir: '27 Nov 2026', frek: 63, omzet: 212400000},
];

// Data spreadsheet di adegan hook ('#N/A' = sel error)
export const SHEET = [
  ['Andi', 'FJ-2611-0021', 'Rp 416.000.000', 'Rp 400.000.000', '104%'],
  ['Rina', 'FJ-2611-0034', '#N/A', 'Rp 431.000.000', '#N/A'],
  ['Budi', 'FJ-2611-0047', 'Rp 304.500.000', '#N/A', '#N/A'],
  ['Sari', 'FJ-2611-0052', '#N/A', 'Rp 375.000.000', '#N/A'],
  ['Dedi', 'FJ-2611-0068', 'Rp 297.000.000', 'Rp 300.000.000', '99%'],
  ['Maya', 'FJ-2611-0071', '=VLOOKUP(B7;…', 'Rp 340.000.000', ''],
  ['Fajar', 'FJ-2611-0089', '#N/A', '#N/A', '#N/A'],
  ['Yoga', 'FJ-2611-0093', 'Rp 268.800.000', 'Rp 280.000.000', '96%'],
];

export const rupiah = (n: number) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
