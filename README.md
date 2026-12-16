# Usability Testing — Redesign myUnand Mobile (Kelompok 5)

Aplikasi web statis untuk pengujian usability **Redesign UI/UX myUnand Mobile** yang dilengkapi:
- **Prototipe interaktif 9 layar** (Beranda, Kalender Akademik, Detail Kegiatan, Scan Presensi, Rekap Presensi, Notifikasi, Performa Akademik/KHS, KRS, Profil & Lainnya) dengan nuansa warna **UNAND (Hijau `#0F4D3F` & Emas `#D5A33F`)**.
- **10 Task berurutan (5 Skenario)** sesuai Dokumen Kebutuhan Pengujian Usability.
- **Timer presisi per task & per klik tombol** (mencatat waktu sejak mulai task dan jeda antar-klik dalam milidetik).
- **Kuesioner SUS (10 item skala 1–5)** beserta perhitungan skor otomatis.
- **Ekspor otomatis ke Google Sheets** (3 tab: `Sessions`, `Task_Timings`, `Click_Events`) + cadangan **Download CSV**.

## Cara Menghubungkan ke Google Sheets

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru (misalnya: `Hasil UT myUnand Mobile`).
2. Klik menu **Extensions → Apps Script**.
3. Hapus kode bawaan, lalu salin seluruh isi file `google-apps-script/Code.gs` ke editor Apps Script dan simpan (`Ctrl+S`).
4. Klik **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Klik **Deploy**, berikan izin akses, lalu salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Buka halaman web Usability Testing → klik tombol **Google Sheets** di pojok kanan atas → tempel URL tersebut → klik **Simpan Pengaturan**.

## Cara Hosting di GitHub Pages

1. Upload seluruh isi folder `myunand-usability-testing` (kecuali jika tidak perlu, `google-apps-script/` juga aman ikut ter-upload) ke repository GitHub.
2. Buka **Settings → Pages → Source: Deploy from branch (`main` / `/root`)**.
3. Akses URL GitHub Pages kalian dari smartphone atau desktop untuk memulai sesi pengujian.
