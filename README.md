# RentalKu — Vercel Demo

Paket ini menyediakan **demo frontend statis** untuk melihat tampilan dan alur RentalKu di Vercel.

## Deploy ke Vercel
1. Ekstrak ZIP ini.
2. Upload folder hasil ekstrak ke repository GitHub.
3. Di Vercel pilih **Add New → Project**, lalu impor repository tersebut.
4. Biarkan Framework Preset pada **Other**.
5. Biarkan Build Command dan Output Directory kosong (atau gunakan `.` sebagai output directory jika diminta).
6. Klik **Deploy**.

Tidak diperlukan build command maupun environment variable untuk demo ini.

## Akun dan data contoh
Demo dibuka langsung pada Dashboard Admin. Data contoh tersedia untuk:
- 6 unit mobil
- 4 akun pengguna
- 5 transaksi

Seluruh data adalah fiktif. Perubahan status mobil dan penambahan mobil disimpan pada `localStorage` browser yang sedang digunakan. Tombol **Reset data demo** mengembalikan data awal. Ekspor transaksi tersedia dalam format CSV.

## Batasan penting
- Ini adalah **frontend demonstrasi**, bukan aplikasi rental produksi.
- Belum ada backend, database MySQL, autentikasi sungguhan, email aktivasi, upload foto, atau sinkronisasi antar pengguna/perangkat.
- Jangan masukkan data pribadi atau data pelanggan sungguhan.
- Folder `php-source/` berisi salinan source PHP asli (tanpa direktori `vendor/`) sebagai referensi. Source PHP tersebut tidak dijalankan oleh deployment statis Vercel.
- Untuk mengaktifkan sistem penuh, backend PHP perlu di-host pada layanan yang mendukung PHP dan database MySQL diletakkan pada layanan database terpisah, atau aplikasinya perlu dimigrasikan ke backend yang didukung.

## Struktur
- `index.html`, `style.css`, `app.js`: demo frontend yang dilayani Vercel.
- `vercel.json`: konfigurasi deployment statis.
- `php-source/`: source PHP asli untuk referensi.
