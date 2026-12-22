# Simulasi CAT CPNS 2026

Aplikasi React 19, Tailwind CSS 4 dan Vite 7. Tiga pilihan formasi menggunakan lima bank soal. Semua data dimuat dari JSON saat situs dibuka. Server aplikasi dan basis data terpisah tidak diperlukan.

## Menjalankan proyek

Gunakan Node.js 22.16 atau versi 22 yang lebih baru beserta npm. Buka terminal di folder yang berisi package.json.

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite. Gunakan HTTP atau HTTPS agar browser dapat memuat modul dan JSON. Membuka index.html dengan klik ganda tidak didukung.

## Menambahkan soal

Edit **public/data/** di proyek sumber. Setiap baris tabel ini menunjukkan sepasang berkas. Buka berkas soal dan jawaban dari baris yang sama.

| Berlaku untuk | Soal dan opsi | Kunci dan pembahasan |
| --- | --- | --- |
| SKD ketiga formasi | skd.soal.json | skd.jawaban.json |
| SKB SPBE Kemenkum | spbe.soal.json | spbe.jawaban.json |
| SKB Pemeriksa Keimigrasian | imigrasi.soal.json | imigrasi.jawaban.json |
| SKB Pengaman Pemasyarakatan | pemasyarakatan.soal.json | pemasyarakatan.jawaban.json |
| SKB kedua formasi Kemenimipas | bersama.soal.json | bersama.jawaban.json |

### Contoh soal biasa

1. Di skd.soal.json, tambahkan koma setelah objek terakhir lalu tempel objek berikut sebelum tanda kurung siku penutup. Gunakan ID baru yang unik di semua paket. Huruf, angka, garis bawah dan tanda hubung diperbolehkan.

```json
{
  "id": "skd-111",
  "topik": "TIU",
  "soal": "Berapa 25% dari 320?",
  "pilihan": ["40", "60", "80", "100", "120"]
}
```

2. Di skd.jawaban.json, tambahkan koma setelah entri terakhir lalu salin entri di bawah ini sebelum kurung kurawal penutup. Abaikan kurung terluar contoh ini ketika menempel ke dalam objek yang ada.

```json
{
  "skd-111": {
    "kunci": "C",
    "pembahasan": "25% sama dengan seperempat. Hasil 320 dibagi 4 adalah 80."
  }
}
```

Kunci A sampai E mengikuti urutan asli lima pilihan dalam JSON. Saat opsi diacak, aplikasi ikut memindahkan kunci dan poinnya. Hindari menyebut huruf opsi di teks pembahasan. Untuk SKD gunakan topik TWK, TIU atau TKP. Pada SKB gunakan nama topik yang sesuai. Topik baru otomatis muncul di filter.

### Contoh TKP

Tambahkan soal dengan lima pilihan seperti contoh sebelumnya dan gunakan topik TKP. Untuk jawabannya, pakai bobot sesuai urutan asli A sampai E. Gunakan angka 1 sampai 5 masing-masing sekali. Pilihan dengan 5 poin menjadi kunci terbaik.

```json
{
  "skd-112": {
    "bobot": [2, 4, 5, 1, 3],
    "pembahasan": "Memastikan kebutuhan warga dan menjelaskan langkah yang dapat dilakukan membantu menyelesaikan masalah."
  }
}
```

Pastikan ID soal dan ID kunci sama. Jangan menduplikasi ID atau mengubah ID lama. Hindari koma setelah elemen terakhir. Selalu simpan dalam UTF-8.

## Memeriksa dan menerbitkan

```sh
npm run check
npm test
npm run build
npm run preview
```

Pemeriksaan menandai soal tanpa kunci atau pembahasan, topik SKD yang salah, ID soal ganda, pilihan tidak lengkap, dan bobot TKP tidak valid. Build menjalankan pemeriksaan lebih dahulu. Unggah **isi** folder dist ke hosting statis. index.html, assets, data, logo, ikon dan site.webmanifest harus berada dalam struktur hasil build.

Bila hanya memperbarui soal di hosting statis yang dikelola sendiri, unggah pasangan JSON dari public/data ke folder data pada hosting. Sinkronkan perubahan itu di proyek sumber agar build berikutnya tetap memuatnya. Jika memakai ZIP siap unggah, foldernya langsung bernama data. Situs privat yang telah terbit harus dipublikasikan ulang untuk menerima perubahan lokal.

## Catatan sesi

- Jumlah soal dan skor maksimum menyesuaikan isi berkas. Paket awal terdiri dari 110 SKD dan 100 SKB per formasi, dengan 360 soal unik. Seluruh soal dalam paket digunakan. Durasi, ambang SKD dan bobot integrasi tetap seperti versi awal. Bila ingin mempertahankan komposisi awal, ganti satu soal setiap kali menambah satu soal.
- Sesi yang telah dimulai menyimpan salinan data dan urutan opsi di localStorage pada browser dan alamat situs yang sama. Muat ulang halaman lalu pilih Ulangi untuk memulai dengan bank terbaru. Konfirmasi Ulangi mengganti hasil lama. Timer tetap berjalan saat halaman ditutup.
- Untuk kompatibilitas dengan sesi HTML sebelum migrasi, pertahankan ID dan urutan pilihan asli untuk soal lama. Logika pemulihan berada di src/bank.js.
- JSON dapat dilihat pengguna situs. Gunakan aplikasi ini untuk latihan mandiri. Untuk evaluasi rahasia, kunci dan pemeriksaan skor perlu dipindahkan ke server.

## Struktur kode

- src/main.jsx mengatur halaman, penyimpanan dan timer.
- src/Home.jsx mengatur pilihan formasi dan sesi.
- src/Exam.jsx mengatur navigasi, jawaban dan tanda ragu.
- src/Review.jsx mengatur skor, pembahasan, filter dan cetak.
- src/Visuals.jsx dan src/styles.css memuat identitas visual dan gaya responsif Tailwind.
- src/bank.js memuat data, validasi dan kalkulasi nilai.
- scripts/check.js dan tests/ memeriksa data serta perilaku penilaian.

