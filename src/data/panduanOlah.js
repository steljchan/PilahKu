// Panduan cara mengolah sampah organik. Setiap panduan diringkas dari sumbernya

export const PANDUAN = {
  takakura: {
    nama: 'Kompos Takakura',
    ringkas: 'Kompos dalam keranjang berpori, bisa di dalam rumah atau kamar kos.',
    lama: 'Keranjang penuh sekitar 3 bulan, lalu kompos dimatangkan 2 minggu.',
    hasil: 'Kompos padat untuk pupuk tanaman.',
    cocok: 'Sisa nasi, sayur, dan kulit buah. Jangan masukkan minyak, lemak, daging mentah, dan tulang.',
    bahan: [
      'Keranjang berpori (keranjang belanja, bambu, atau kardus)',
      'Kardus atau kain untuk melapisi lubang besar',
      'Dedak dan sekam padi (1 : 1)',
      'Cairan fermentasi: yoghurt/ragi/tempe + air gula, atau kulit sayur/buah + air garam 1–2%',
      'Kain atau karung goni untuk penutup',
    ],
    langkah: [
      'Buat cairan fermentasi: campur bahan fermentasi dengan air gula (atau kulit sayur/buah dengan air garam 1–2%). Tutup longgar dan diamkan 3–5 hari sampai berbau asam-manis.',
      'Buat bibit kompos: campur dedak dan sekam 1 : 1, lalu siram cairan fermentasi sampai lembap (kadar air 40–60%).',
      'Tes kelembapan: genggam campuran. Pas jika tidak ada air menetes dan bentuknya tetap saat genggaman dibuka.',
      'Tutup dengan bahan yang bisa bernapas dan diamkan 3 hari sampai 1 minggu, sampai permukaannya tertutup jamur putih.',
      'Isi keranjang 60% dengan bibit kompos, tutup koran, lalu tutup kain.',
      'Setiap hari: cacah sampah kecil-kecil, peras airnya, masukkan, lalu aduk supaya mendapat udara. Tutup kembali.',
      'Saat keranjang penuh (sekitar 3 bulan), ambil sebagian kompos dan sisakan sebagian sebagai bibit berikutnya.',
      'Simpan kompos yang diambil di kardus atau karung selama 2 minggu sebelum dipakai sebagai pupuk.',
    ],
    sumber: [
      { judul: 'JICA (2014). Takakura Composting Method', url: 'https://www.jica.go.jp/english/our_work/thematic_issues/management/study_takakura.html' },
      { judul: 'Jiménez-Antillón dkk. (2018). Resources 7(4):84', url: 'https://doi.org/10.3390/resources7040084' },
    ],
  },

  maggot: {
    nama: 'Maggot BSF',
    ringkas: 'Larva lalat Black Soldier Fly memakan sampah organik. Larvanya bisa dijual sebagai pakan.',
    lama: 'Satu siklus 12 hari pemberian makan, panen di hari ke-13.',
    hasil: 'Larva untuk pakan ternak/ikan, dan sisa (kasgot) untuk dikomposkan.',
    cocok: 'Hampir semua sisa makanan, termasuk daging dan makanan berminyak. Jangan masukkan sampah berisi deterjen, pestisida, atau bahan kimia.',
    bahan: [
      'Wadah plastik (contoh di sumber: 40 × 60 × 17 cm)',
      'Larva umur 5 hari dari rumah maggot atau pembudidaya',
      'Sampah organik yang sudah dicacah',
      'Ayakan berlubang 3 mm untuk panen',
    ],
    langkah: [
      'Cacah sampah sampai sekitar 1–2 cm supaya mudah dimakan larva.',
      'Atur kadar air sampah sekitar 70–80%. Kalau terlalu basah (di atas 80%), tiriskan atau campur dengan bahan yang lebih kering.',
      'Masukkan sekitar 10.000 larva umur 5 hari ke satu wadah 40 × 60 × 17 cm. Satu wadah mengolah total 15 kg sampah per siklus (600–800 larva per kg sampah).',
      'Beri makan dalam tiga porsi sama besar (±5 kg) pada hari ke-1, ke-5, dan ke-8.',
      'Panen pada hari ke-13.',
      'Pisahkan larva dari sisa dengan ayakan 3 mm. Bilas dan tiriskan larva.',
      'Larva bisa dijual hidup. Untuk disimpan sebagai pakan, rebus sekitar 1 menit lalu keringkan sampai kadar air di bawah 10%; dijemur saja tidak membuat larva tahan lama.',
      'Komposkan sisa (kasgot) sekitar 2 bulan sebelum dipakai sebagai pupuk.',
    ],
    catatan: 'Panduan sumber ditulis untuk fasilitas pengolahan. Angka di atas untuk satu wadah; untuk rumah tangga, larva dan sampah bisa dikurangi dengan perbandingan yang sama (600–800 larva per kg).',
    sumber: [
      { judul: 'Dortmans dkk. (2017). Black Soldier Fly Biowaste Processing. Eawag', url: 'https://www.eawag.ch/fileadmin/Domain1/Abteilungen/sandec/publikationen/SWM/BSF/BSF_Biowaste_Processing_HR.pdf' },
      { judul: 'Naser El Deen dkk. (2023). Insects 14(2):204', url: 'https://doi.org/10.3390/insects14020204' },
    ],
  },

  eco_enzyme: {
    nama: 'Eco enzyme',
    ringkas: 'Cairan hasil fermentasi kulit buah dan sayur, untuk pembersih rumah atau pupuk cair.',
    lama: '90 hari (3 bulan) fermentasi.',
    hasil: 'Cairan pembersih, disinfektan, atau pupuk cair. Tidak untuk diminum.',
    cocok: 'Kulit buah dan sisa sayur segar. Jangan pakai sisa makanan matang, daging, atau minyak.',
    bahan: [
      'Toples plastik bertutup, dicuci bersih dari sabun',
      'Gula merah (atau gula aren/tebu/molase)',
      'Kulit buah dan sisa sayur segar',
      'Air bersih',
      'Perbandingan gula : bahan : air = 1 : 3 : 10 (contoh: 200 g gula, 600 g bahan, 2 liter air)',
    ],
    langkah: [
      'Potong kecil kulit buah dan sisa sayur.',
      'Masukkan bahan, air, dan gula ke toples dengan perbandingan 1 : 3 : 10, lalu aduk rata.',
      'Tutup rapat. Tulis tanggal mulai dan tanggal panen (90 hari lagi) di toples.',
      'Simpan di tempat yang tidak kena sinar matahari langsung.',
      'Selama minggu pertama, buka tutup dan aduk untuk membuang gas. Lalu buka dan aduk lagi pada hari ke-30 dan ke-60.',
      'Pada hari ke-90, saring cairannya dan masukkan ke botol.',
    ],
    sumber: [
      { judul: 'Nazurahani, Pasaribu & Ningsih (2022). JPPIPAI 2(1):16–22', url: 'https://jurnal.unimed.ac.id/2012/index.php/JPPIPAI/article/view/32613/17724' },
    ],
  },

  biopori: {
    nama: 'Biopori',
    ringkas: 'Lubang tegak di tanah yang diisi sampah organik. Membantu air hujan meresap dan menghasilkan kompos.',
    lama: 'Kompos dipanen sekitar 2–3 bulan.',
    hasil: 'Kompos di dalam lubang dan resapan air hujan.',
    cocok: 'Daun, pangkasan rumput, dan sampah dapur. Butuh halaman bertanah.',
    bahan: [
      'Bor biopori (atau linggis)',
      'Pipa paralon diameter 10 cm, panjang minimal 10 cm, untuk mulut lubang',
      'Kawat saringan untuk penutup',
    ],
    langkah: [
      'Pilih lokasi di halaman, taman, sekitar pohon, atau tempat yang dilewati aliran air hujan.',
      'Buat lubang tegak lurus dengan diameter 10 cm dan kedalaman 100 cm. Jangan sampai melewati muka air tanah.',
      'Jika membuat lebih dari satu, beri jarak 50–100 cm antarlubang.',
      'Perkuat mulut lubang dengan paralon 10 cm, atau adukan semen selebar 2–3 cm dan setebal 2 cm.',
      'Isi lubang dengan daun, pangkasan rumput, atau sampah dapur, lalu tutup dengan kawat saringan.',
      'Tambahkan sampah organik lagi setiap kali isinya menyusut.',
      'Setelah sekitar 2–3 bulan, ambil kompos dari dalam lubang dan isi kembali dengan sampah baru.',
    ],
    sumber: [
      { judul: 'Peraturan Menteri Negara LH No. 12 Tahun 2009 tentang Pemanfaatan Air Hujan, Lampiran II.C', url: 'https://jdih.kemenkoinfra.go.id/cfind/source/files/permen-lhk/mlh-p.12.pdf' },
    ],
  },

  komunal: {
    nama: 'Serahkan ke petugas / fasilitas bersama',
    ringkas: 'Kalau tidak bisa mengolah sendiri, sampah organik yang sudah dipilah bisa diserahkan untuk diolah bersama di lingkunganmu.',
    lama: 'Mengikuti jadwal petugas di lingkunganmu.',
    hasil: 'Diolah di fasilitas bersama, seperti TEBA, TPS3R, atau rumah maggot.',
    cocok: 'Semua sampah organik yang sudah dipisahkan dari anorganik dan residu.',
    bahan: ['Ember atau wadah khusus sampah organik, bertutup'],
    langkah: [
      'Pisahkan sampah organik di wadah sendiri. Jangan dicampur dengan anorganik atau residu.',
      'Tanyakan ke RT/RW atau kelurahan fasilitas apa yang tersedia: teba komposter, TPS3R, atau rumah maggot.',
      'Serahkan wadah organik ke petugas atau ke fasilitas tersebut sesuai jadwal di lingkunganmu.',
    ],
    catatan: 'Instruksi Wali Kota tetap mengutamakan pengolahan mandiri di rumah. Opsi ini untuk warga yang belum bisa mengolah sendiri.',
    sumber: [
      { judul: 'RRI (5 Agustus 2026). Camat Ujung Tanah: seluruh sampah warga tetap diangkut', url: 'https://rri.co.id/makassar/regional/2627803/camat-ujung-tanah-pastikan-seluruh-sampah-warga-tetap-diangkut' },
      { judul: 'RRI (26 Juli 2026). Camat Panakkukang: TPS3R, teba komposter, rumah maggot, dan petugas kebersihan disiapkan', url: 'https://rri.co.id/makassar/asta-cita/2599074/camat-panakkukang-ajak-warga-pilah-sampah-dari-rumah' },
      { judul: 'RRI (28 Juli 2026). Instruksi Wali Kota No. 3/2026: organik diolah lewat teba atau biopori', url: 'https://rri.co.id/makassar/regional/2606423/pemkot-makassar-wajibkan-pemilahan-sampah-organik-tak-lagi-berakhir-di-tpa' },
    ],
  },
};
