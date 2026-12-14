# Struktur Proyek PilahKu 
├─ src/
│  ├─ app/          LAYAR. Satu file = satu layar (Expo Router)
│  ├─ components/   potongan UI yang dipakai ulang
│  ├─ lib/          LOGIKA MURNI: SAW, ROC, IoU/NMS, sigmoid, nilai jual
│  ├─ data/         TABEL BERSUMBER: aturan Makassar, matriks SAW, harga BSU
│  ├─ db/           SQLite di HP (penyimpanan permanen)
│  ├─ services/     penghubung ke model AI (TFLite)
│  ├─ store/        state sementara selama app terbuka (sesi scan)
│  └─ theme/        warna, jarak, huruf (sama dengan mockup)
├─ assets/models/   file .tflite yang dibundel ke APK
├─ tests/           unit test logika (tanpa HP)
├─ ml/              training model di Google Colab (Python)
├─ supabase/        opsional, paling akhir: kumpulkan koreksi (tanpa akun)
└─ docs/            penjelasan struktur (file ini)


