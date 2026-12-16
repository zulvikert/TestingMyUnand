const USABILITY_TASKS = [
  {
    id: '1A',
    scenarioId: 'Skenario 1',
    scenarioTitle: 'Jadwal Kuliah Hari Ini & Presensi Kelas',
    title: 'Cek Jadwal Kuliah Hari Ini',
    context: 'Kamu baru sampai di area kampus menjelang jam kuliah pagi ini dan ingin segera memastikan jadwal mata kuliah yang berlangsung hari ini beserta jam dan ruangannya.',
    instruction: 'Temukan jadwal mata kuliah yang berlangsung hari ini dan pastikan informasi waktu serta ruang kuliahnya.',
    startScreen: 'beranda',
    targetHint: 'Lihat kartu Jadwal hari ini di Beranda'
  },
  {
    id: '1B',
    scenarioId: 'Skenario 1',
    scenarioTitle: 'Jadwal Kuliah Hari Ini & Presensi Kelas',
    title: 'Buka Pemindai Presensi',
    context: 'Dosen sudah membuka sesi absen di kelas dan kamu perlu melakukan presensi segera melalui smartphone.',
    instruction: 'Buka fitur pemindai presensi hingga tampilan pemindaian QR siap digunakan.',
    startScreen: 'beranda',
    targetHint: 'Buka Scan Presensi'
  },
  {
    id: '2A',
    scenarioId: 'Skenario 2',
    scenarioTitle: 'Pengecekan KRS & Performa Akademik (KHS)',
    title: 'Periksa Daftar KRS & Total SKS',
    context: 'Di awal masa perkuliahan, kamu ingin memastikan mata kuliah apa saja yang sedang kamu ambil pada semester berjalan beserta total SKS-nya.',
    instruction: 'Buka halaman KRS, periksa daftar mata kuliah yang sedang diambil, dan pastikan informasi jumlah SKS yang tertera.',
    startScreen: 'beranda',
    targetHint: 'Buka halaman KRS'
  },
  {
    id: '2B',
    scenarioId: 'Skenario 2',
    scenarioTitle: 'Pengecekan KRS & Performa Akademik (KHS)',
    title: 'Lihat Performa Akademik (KHS)',
    context: 'Setelah mengecek KRS, kamu ingin melihat riwayat nilai atau performa akademik dari semester sebelumnya untuk mengevaluasi capaian belajarmu.',
    instruction: 'Buka halaman Performa Akademik dan lihat ringkasan atau riwayat nilai per semester.',
    startScreen: 'beranda',
    targetHint: 'Buka halaman Performa Akademik'
  },
  {
    id: '3A',
    scenarioId: 'Skenario 3',
    scenarioTitle: 'Kalender Akademik, Detail Kegiatan & Notifikasi',
    title: 'Cek Agenda di Kalender Akademik',
    context: 'Kamu ingin mengecek agenda kegiatan akademik yang akan datang pada kalender dan membaca informasi lengkap salah satu kegiatan tersebut agar tidak salah jadwal atau lokasi.',
    instruction: 'Buka Kalender Akademik, pilih salah satu kegiatan/agenda mendatang, dan periksa detail informasinya (tanggal, waktu, lokasi, serta deskripsi kegiatan).',
    startScreen: 'beranda',
    targetHint: 'Buka Kalender lalu pilih salah satu agenda'
  },
  {
    id: '3B',
    scenarioId: 'Skenario 3',
    scenarioTitle: 'Kalender Akademik, Detail Kegiatan & Notifikasi',
    title: 'Periksa Notifikasi Akademik',
    context: 'Kamu juga ingin memastikan tidak ada pemberitahuan atau notifikasi penting yang terlewat minggu ini.',
    instruction: 'Buka halaman Notifikasi, gunakan kategori/filter bila diperlukan, dan periksa isi salah satu notifikasi yang masuk.',
    startScreen: 'kalender',
    targetHint: 'Buka Notifikasi lalu klik salah satu pesan'
  },
  {
    id: '4A',
    scenarioId: 'Skenario 4',
    scenarioTitle: 'Akses Beranda, Ringkasan IPK/SKS & Pengumuman',
    title: 'Cek Ringkasan Akademik di Beranda',
    context: 'Kamu baru membuka aplikasi di HP saat istirahat kuliah karena ingin melihat ringkasan status akademikmu secara cepat.',
    instruction: 'Masuk/buka halaman Beranda dan temukan informasi ringkasan akademik utama (seperti IPK, IPS, dan SKS yang tampil).',
    startScreen: 'notifikasi',
    targetHint: 'Kembali ke Beranda dan cek Ringkasan akademik'
  },
  {
    id: '4B',
    scenarioId: 'Skenario 4',
    scenarioTitle: 'Akses Beranda, Ringkasan IPK/SKS & Pengumuman',
    title: 'Baca Detail Pengumuman Akademik',
    context: 'Kamu ingin memastikan apakah ada pengumuman kampus atau batas akademik terbaru yang perlu diperhatikan minggu ini.',
    instruction: 'Temukan pengumuman akademik di Beranda dan buka pengumuman tersebut untuk membaca detail isinya.',
    startScreen: 'beranda',
    targetHint: 'Klik kartu Batas Akademik / Pengumuman'
  },
  {
    id: '5A',
    scenarioId: 'Skenario 5',
    scenarioTitle: 'Manajemen Profil & Informasi/Bantuan Akademik',
    title: 'Perbarui Informasi Akun di Profil',
    context: 'Kamu menyadari ada data kontak/akun pada profil yang perlu dicek atau diperbarui agar informasi akademik tetap masuk.',
    instruction: 'Buka bagian profil pengguna, periksa data yang tersedia, dan lakukan perubahan pada informasi akun hingga muncul konfirmasi tersimpan.',
    startScreen: 'beranda',
    targetHint: 'Buka tab Lainnya → Informasi Akun → Simpan'
  },
  {
    id: '5B',
    scenarioId: 'Skenario 5',
    scenarioTitle: 'Manajemen Profil & Informasi/Bantuan Akademik',
    title: 'Cari Menu Bantuan & Layanan Akademik',
    context: 'Kamu juga ingin memastikan letak menu informasi tambahan atau bantuan akademik apabila sewaktu-waktu mengalami kendala saat memakai aplikasi.',
    instruction: 'Cari menu informasi tambahan/bantuan/pengaturan terkait layanan akademik di halaman Profil & Lainnya dan periksa isi halamannya.',
    startScreen: 'profil',
    targetHint: 'Buka Pusat Bantuan / Pengaturan / Lokasi Kampus'
  }
];

const SUS_QUESTIONS = [
  'Saya rasa saya akan sering menggunakan aplikasi ini.',
  'Saya merasa aplikasi ini terlalu rumit padahal seharusnya bisa lebih sederhana.',
  'Saya merasa aplikasi ini mudah untuk digunakan.',
  'Saya rasa saya membutuhkan bantuan teknis untuk dapat menggunakan aplikasi ini.',
  'Saya merasa berbagai fitur dalam aplikasi ini terintegrasi dengan baik.',
  'Saya merasa terlalu banyak ketidakkonsistenan dalam aplikasi ini.',
  'Saya membayangkan kebanyakan orang akan cepat belajar menggunakan aplikasi ini.',
  'Saya merasa aplikasi ini sangat membingungkan untuk digunakan.',
  'Saya merasa sangat percaya diri saat menggunakan aplikasi ini.',
  'Saya perlu mempelajari banyak hal terlebih dahulu sebelum bisa menggunakan aplikasi ini.'
];
