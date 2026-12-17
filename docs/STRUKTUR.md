# Struktur Proyek PilahKu

```
├─ src/
│  ├─ app/          LAYAR. Satu file = satu layar (Expo Router)
│  ├─ components/   potongan UI yang dipakai ulang
│  ├─ lib/          LOGIKA MURNI: SAW, ROC, IoU/NMS, sigmoid, nilai jual
│  ├─ data/         TABEL BERSUMBER: aturan Makassar, matriks SAW, harga BSU
│  ├─ db/           SQLite di HP (penyimpanan permanen)
│  ├─ services/     penghubung ke model AI (TFLite)
│  ├─ store/        state sementara selama app terbuka (sesi scan)
│  └─ theme/        warna, jarak, huruf (sama dengan mockup)
├─ assets/
│  ├─ images/       logo dan gambar UI
│  ├─ sounds/       bunyi "bip" saat foto
│  └─ models/       file .tflite yang dibundel ke APK
├─ tests/           unit test logika (tanpa HP)
├─ ml/              training model di Google Colab (Python)
├─ supabase/        opsional, paling akhir: kumpulkan koreksi (tanpa akun)
└─ docs/            penjelasan struktur (file ini) dan SUMBER.md (daftar sumber)
```

## Layar

| Layar | File |
|---|---|
| Profil (pertanyaan awal) | `src/app/onboarding.js` |
| Scan | `src/app/(tabs)/index.js` |
| Hasil Deteksi | `src/app/hasil.js` |
| Detail item (organik / anorganik / B3 / residu + koreksi) | `src/app/item/[id].js` |
| Rangkuman | `src/app/summary.js` |
| Panduan olah (Takakura, Maggot, Eco enzyme, Biopori, serahkan ke petugas) | `src/app/olah/[metode].js`, isi di `src/data/panduanOlah.js` |
| Profile | `src/app/(tabs)/profile.js` |

## Titik sambung untuk tim backend

| Yang diganti | File | Catatan |
|---|---|---|
| Deteksi foto | `src/services/detector.js` → `detectPhoto()` | Sekarang data contoh. Kembalikan bentuk item yang sama. |
| Data contoh | `src/data/mockResults.js` | Hapus setelah model dan perhitungan asli jalan. |
| Koreksi pengguna | `src/store/sessionStore.js` → `addCorrection()` | Sekarang hanya disimpan sementara. |
| Nilai jual | `src/app/summary.js` → `hitungNilaiJual()` | Boleh dipindah ke `src/lib/`. |
