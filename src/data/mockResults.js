// DATA CONTOH 
// Semua angka di sini (confidence, skor, berat, harga) BUKAN data asli.


const TAKAKURA = (skor, catatan) => ({ id: 'takakura', nama: 'Kompos Takakura', skor, catatan });
const MAGGOT = (skor, catatan) => ({ id: 'maggot', nama: 'Maggot BSF', skor, catatan, syarat: 'maggot' });
const BIOPORI = (skor, catatan) => ({ id: 'biopori', nama: 'Biopori', skor, catatan, syarat: 'halaman' });
const ECO = (skor, catatan) => ({ id: 'eco_enzyme', nama: 'Eco enzyme', skor, catatan });

export const MOCK_ITEMS = [
  // ORGANIK
  {
    nama: 'Nasi putih', kategori: 'organik', subOrganik: 'nasi_sayur_matang', jumlah: 1, confidence: 0.92, kondisi: null,
    detail: { rekomendasi: [
      TAKAKURA(1.0, 'Muat di kamar kos, cocok untuk sisa nasi dan sayur matang.'),
      MAGGOT(0.907, 'Proses paling cepat, sekitar 12 hari.'),
    ] },
  },
  {
    nama: 'Ayam bumbu', kategori: 'organik', subOrganik: 'daging_berminyak', jumlah: 1, confidence: 0.89, kondisi: null,
    detail: { rekomendasi: [
      MAGGOT(1.0, 'Daging, tulang, dan makanan berminyak paling cocok untuk maggot.'),
    ] },
  },
  {
    nama: 'Tulang ikan', kategori: 'organik', subOrganik: 'daging_berminyak', jumlah: 1, confidence: 0.84, kondisi: null,
    detail: { rekomendasi: [
      MAGGOT(1.0, 'Daging, tulang, dan makanan berminyak paling cocok untuk maggot.'),
    ] },
  },
  {
    nama: 'Kulit pisang', kategori: 'organik', subOrganik: 'kulit_buah_sayur_mentah', jumlah: 2, confidence: 0.88, kondisi: null,
    detail: { rekomendasi: [
      TAKAKURA(1.0, 'Muat di kamar kos, cocok untuk kulit buah.'),
      ECO(0.824, 'Bahan cocok, prosesnya lebih lama (90 hari).'),
    ] },
  },
  {
    nama: 'Sisa sayur mentah', kategori: 'organik', subOrganik: 'kulit_buah_sayur_mentah', jumlah: 1, confidence: 0.86, kondisi: null,
    detail: { rekomendasi: [
      TAKAKURA(1.0, 'Muat di kamar kos, cocok untuk sisa sayur.'),
      ECO(0.824, 'Bahan cocok, prosesnya lebih lama (90 hari).'),
    ] },
  },
  {
    nama: 'Daun kering', kategori: 'organik', subOrganik: 'daun_ranting', jumlah: 3, confidence: 0.81, kondisi: null,
    detail: { rekomendasi: [
      BIOPORI(0.935, 'Daun dan ranting paling cocok dimasukkan ke lubang biopori.'),
      TAKAKURA(0.796, 'Bisa, tapi daun bukan bahan utama Takakura.'),
    ] },
  },

  // ANORGANIK (harga dan berat: contoh, bukan data BSU)
  {
    nama: 'Gelas plastik', kategori: 'anorganik', jumlah: 3, confidence: 0.94, kondisi: 'kotor',
    detail: { bisaDijual: true, beratRataKg: 0.012, hargaPerKg: 3000, pKotor: 0.77 },
  },
  {
    nama: 'Kardus', kategori: 'anorganik', jumlah: 1, confidence: 0.9, kondisi: 'bersih',
    detail: { bisaDijual: true, beratRataKg: 0.25, hargaPerKg: 1500, pKotor: 0.12 },
  },
  {
    nama: 'Botol plastik', kategori: 'anorganik', jumlah: 2, confidence: 0.91, kondisi: 'bersih',
    detail: { bisaDijual: true, beratRataKg: 0.02, hargaPerKg: 3500, pKotor: 0.2 },
  },
  {
    nama: 'Kaleng minuman', kategori: 'anorganik', jumlah: 2, confidence: 0.93, kondisi: 'bersih',
    detail: { bisaDijual: true, beratRataKg: 0.015, hargaPerKg: 8000, pKotor: 0.18 },
  },
  {
    nama: 'Kertas HVS', kategori: 'anorganik', jumlah: 5, confidence: 0.87, kondisi: 'bersih',
    detail: { bisaDijual: true, beratRataKg: 0.005, hargaPerKg: 2000, pKotor: 0.08 },
  },
  {
    nama: 'Botol kaca', kategori: 'anorganik', jumlah: 1, confidence: 0.88, kondisi: 'kotor',
    detail: { bisaDijual: true, beratRataKg: 0.3, hargaPerKg: 500, pKotor: 0.64 },
  },

  // B3
  {
    nama: 'Baterai AA', kategori: 'b3', jumlah: 2, confidence: 0.95, kondisi: null,
    detail: { langkah: [
      'Simpan terpisah di wadah tertutup.',
      'Jangan dicampur dengan sampah lain.',
      'Serahkan ke TPSSSS-B3 atau depo sampah spesifik.',
    ] },
  },
  {
    nama: 'Lampu bekas', kategori: 'b3', jumlah: 1, confidence: 0.9, kondisi: null,
    detail: { langkah: [
      'Bungkus agar tidak pecah.',
      'Simpan terpisah dari sampah lain.',
      'Serahkan ke TPSSSS-B3 atau depo sampah spesifik.',
    ] },
  },

  // RESIDU
  {
    nama: 'Sachet kopi', kategori: 'residu', jumlah: 2, confidence: 0.9, kondisi: null,
    detail: { langkah: ['Masukkan ke wadah residu.', 'Pastikan tidak tercampur organik atau anorganik.', 'Residu diangkut ke TPA.'] },
  },
  {
    nama: 'Tisu bekas', kategori: 'residu', jumlah: 4, confidence: 0.86, kondisi: null,
    detail: { langkah: ['Masukkan ke wadah residu.', 'Pastikan tidak tercampur organik atau anorganik.', 'Residu diangkut ke TPA.'] },
  },
  {
    nama: 'Kertas minyak', kategori: 'residu', jumlah: 1, confidence: 0.83, kondisi: null,
    detail: { langkah: ['Masukkan ke wadah residu.', 'Pastikan tidak tercampur organik atau anorganik.', 'Residu diangkut ke TPA.'] },
  },
];
