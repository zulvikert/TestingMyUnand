class MyUnandPrototype {
  constructor(containerEl, onActionCallback) {
    this.el = containerEl;
    this.onAction = onActionCallback;
    this.currentScreen = 'beranda';
    this.history = [];
    this.state = {
      activeSheet: null,
      profile: {
        email: 'satoshi.2411515000@student.unand.ac.id',
        phone: '0812-3456-7890'
      }
    };

    // Exact 390x844 coordinates extracted from Figma file 3RIkVXOKVAS7R4D5rXX5Xd
    this.screens = {
      beranda: {
        img: 'assets/screens/beranda.png',
        title: 'Beranda My UNAND',
        hotspots: [
          { x: 332, y: 52, w: 40, h: 40, to: 'notifikasi', label: 'Ikon Lonceng Notifikasi' },
          { x: 16, y: 167, w: 358, h: 74, to: 'scan', label: 'Banner Scan Presensi' },
          { x: 300, y: 254, w: 76, h: 24, to: 'kalender', label: 'Lihat semua Jadwal' },
          { x: 16, y: 282, w: 358, h: 74, toast: 'Jadwal Hari Ini: Sistem Tertanam dan IOT (13.30–16.00, Ruang H2.7)', label: 'Kartu Jadwal Hari Ini' },
          { x: 16, y: 503, w: 175, h: 65, to: 'krs', label: 'Akses Cepat: KRS' },
          { x: 200, y: 503, w: 175, h: 65, to: 'performa', label: 'Akses Cepat: Performa Akademik' },
          { x: 16, y: 584, w: 358, h: 66, sheet: 'pengumuman', label: 'Pengumuman Batas Penandatanganan Kartu Ujian' }
        ]
      },
      kalender: {
        img: 'assets/screens/kalender.png',
        title: 'Kalender Akademik',
        hotspots: [
          { x: 16, y: 458, w: 358, h: 68, to: 'detail_kegiatan', label: 'Agenda: Kuliah Umum Keamanan Siber' },
          { x: 16, y: 534, w: 358, h: 68, to: 'detail_kegiatan', label: 'Agenda: Batas Penandatanganan Kartu Ujian' },
          { x: 16, y: 610, w: 358, h: 68, to: 'detail_kegiatan', label: 'Agenda: Ujian Tengah Semester' }
        ]
      },
      detail_kegiatan: {
        img: 'assets/screens/detail_kegiatan.png',
        title: 'Detail Kegiatan Akademik',
        hotspots: [
          { x: 14, y: 46, w: 36, h: 36, to: 'kalender', label: 'Tombol Kembali (Detail Kegiatan)' },
          { x: 336, y: 46, w: 38, h: 38, toast: 'Tautan kegiatan disalin', label: 'Bagikan Kegiatan' },
          { x: 16, y: 688, w: 358, h: 48, toast: '✓ Pengingat diaktifkan (1 hari sebelumnya)', label: 'Tombol Ingatkan Saya' }
        ]
      },
      scan: {
        img: 'assets/screens/scan.png',
        title: 'Pemindai Presensi',
        hotspots: [
          { x: 336, y: 46, w: 38, h: 38, toast: 'Lampu senter scanner diubah', label: 'Tombol Senter Scanner' },
          { x: 16, y: 500, w: 358, h: 64, toast: '✓ Presensi QR berhasil dikirim!', label: 'Konfirmasi QR Terdeteksi' },
          { x: 97, y: 613, w: 197, h: 46, to: 'presensi', label: 'Tombol Lihat Rekap Presensi' }
        ]
      },
      presensi: {
        img: 'assets/screens/presensi.png',
        title: 'Presensi',
        hotspots: [
          { x: 280, y: 46, w: 42, h: 42, to: 'scan', label: 'Ikon Scan Presensi' },
          { x: 332, y: 46, w: 42, h: 42, toast: 'Minimal kehadiran UAS adalah 75%', label: 'Ikon Info Presensi' },
          { x: 16, y: 98, w: 118, h: 34, toast: 'Filter: Ganjil 2026/2027', label: 'Filter Semester Ganjil 2026/2027' },
          { x: 138, y: 98, w: 116, h: 34, toast: 'Filter: Genap 2025/2026', label: 'Filter Semester Genap 2025/2026' },
          { x: 258, y: 98, w: 116, h: 34, toast: 'Filter: Ganjil 2025/2026', label: 'Filter Semester Ganjil 2025/2026' }
        ]
      },
      notifikasi: {
        img: 'assets/screens/notifikasi.png',
        title: 'Notifikasi Akademik',
        hotspots: [
          { x: 334, y: 46, w: 40, h: 40, toast: '✓ Semua notifikasi ditandai dibaca', label: 'Tandai Semua Dibaca (Ikon)' },
          { x: 16, y: 96, w: 72, h: 30, toast: 'Kategori: Semua (8)', label: 'Filter Notifikasi: Semua' },
          { x: 92, y: 96, w: 74, h: 30, toast: 'Kategori: Akademik', label: 'Filter Notifikasi: Akademik' },
          { x: 170, y: 96, w: 50, h: 30, toast: 'Kategori: KRS', label: 'Filter Notifikasi: KRS' },
          { x: 224, y: 96, w: 70, h: 30, toast: 'Kategori: Kegiatan', label: 'Filter Notifikasi: Kegiatan' },
          { x: 16, y: 156, w: 358, h: 96, toast: 'Notifikasi KRS: Penandatanganan Kartu Ujian sebelum 5 Oktober', label: 'Kartu Notifikasi 1 (KRS)' },
          { x: 16, y: 260, w: 358, h: 86, toast: 'Notifikasi Presensi: Sistem Tertanam dan IOT berhasil', label: 'Kartu Notifikasi 2 (Presensi)' },
          { x: 16, y: 354, w: 358, h: 86, toast: 'Notifikasi Akademik: Jadwal UTS telah diterbitkan', label: 'Kartu Notifikasi 3 (Akademik)' }
        ]
      },
      performa: {
        img: 'assets/screens/performa.png',
        title: 'Performa Akademik',
        hotspots: [
          { x: 14, y: 46, w: 36, h: 36, to: 'beranda', label: 'Tombol Kembali (Performa Akademik)' },
          { x: 334, y: 46, w: 40, h: 40, toast: 'Transkrip KHS diunduh', label: 'Unduh Transkrip KHS' }
        ]
      },
      krs: {
        img: 'assets/screens/krs.png',
        title: 'KRS Rencana Studi',
        hotspots: [
          { x: 14, y: 46, w: 36, h: 36, to: 'beranda', label: 'Tombol Kembali (KRS)' },
          { x: 334, y: 46, w: 40, h: 40, toast: 'Batas maksimal pengambilan 24 SKS', label: 'Info KRS' },
          { x: 16, y: 220, w: 358, h: 52, toast: 'Bentrok: Perancangan VLSI & Elektronika (Senin 13.30)', label: 'Tinjau Bentrok Jadwal KRS' },
          { x: 16, y: 694, w: 358, h: 46, toast: 'Selesaikan 1 bentrok jadwal sebelum konfirmasi', label: 'Tombol Konfirmasi KRS' }
        ]
      },
      profil: {
        img: 'assets/screens/profil.png',
        title: 'Profil dan Lainnya',
        hotspots: [
          { x: 334, y: 112, w: 40, h: 40, sheet: 'edit_profil', label: 'Ikon Edit Profil' },
          { x: 16, y: 204, w: 358, h: 60, sheet: 'edit_profil', label: 'Menu Informasi Akun' },
          { x: 16, y: 264, w: 358, h: 60, sheet: 'lokasi_kampus', label: 'Menu Lokasi Kampus' },
          { x: 16, y: 362, w: 358, h: 60, sheet: 'pusat_bantuan', label: 'Menu Pusat Bantuan' },
          { x: 16, y: 422, w: 358, h: 60, sheet: 'pengaturan', label: 'Menu Pengaturan' },
          { x: 16, y: 482, w: 358, h: 60, sheet: 'tentang', label: 'Menu Tentang My UNAND' },
          { x: 16, y: 562, w: 358, h: 56, toast: 'Konfirmasi keluar akun', label: 'Tombol Keluar dari Akun' }
        ]
      }
    };

    // Exact Bottom Navigation coordinates from Figma (390x844)
    this.bottomNavHotspots = [
      { x: 8, y: 779, w: 73, h: 57, to: 'beranda', label: 'Nav: Beranda' },
      { x: 83, y: 779, w: 73, h: 57, to: 'kalender', label: 'Nav: Kalender' },
      { x: 158, y: 779, w: 73, h: 57, to: 'scan', label: 'Nav: Presensi' },
      { x: 234, y: 779, w: 73, h: 57, to: 'notifikasi', label: 'Nav: Notifikasi' },
      { x: 309, y: 779, w: 73, h: 57, to: 'profil', label: 'Nav: Lainnya' }
    ];
  }

  navigate(screen, label, pushHistory = true) {
    const from = this.currentScreen;
    if (pushHistory && from !== screen) {
      this.history.push(from);
    }
    this.currentScreen = screen;
    this.state.activeSheet = null;
    this.render();
    this.onAction({ label, fromScreen: from, toScreen: screen });
  }

  trackClick(label, toScreen = null) {
    this.onAction({
      label,
      fromScreen: this.currentScreen,
      toScreen: toScreen || this.currentScreen
    });
  }

  hotspotStyle(h) {
    const left = ((h.x / 390) * 100).toFixed(2);
    const top = ((h.y / 844) * 100).toFixed(2);
    const width = ((h.w / 390) * 100).toFixed(2);
    const height = ((h.h / 844) * 100).toFixed(2);
    return `left:${left}%;top:${top}%;width:${width}%;height:${height}%;`;
  }

  render() {
    const scr = this.screens[this.currentScreen] || this.screens.beranda;
    this.el.classList.toggle('dark-mode', this.currentScreen === 'scan');

    const allHotspots = [...scr.hotspots, ...this.bottomNavHotspots];

    let html = `
      <div class="figma-stage" id="figmaStage">
        <img class="figma-screen-img" src="${scr.img}" alt="${scr.title}" draggable="false" />
        ${allHotspots.map((h, idx) => `
          <button
            type="button"
            class="figma-hotspot"
            style="${this.hotspotStyle(h)}"
            data-hs-idx="${idx}"
            aria-label="${h.label}"
          ></button>
        `).join('')}
      </div>
    `;

    if (this.state.activeSheet) {
      html += this.renderSheet(this.state.activeSheet);
    }

    this.el.innerHTML = html;
    this.bindEvents(allHotspots);
  }

  renderSheet(type) {
    let body = '';
    if (type === 'pengumuman') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Batas Penandatanganan Kartu Ujian</h3>
        <span class="proto-pill pill-gold">Batas Akademik • 4 Hari Lagi</span>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">Seluruh mahasiswa diwajibkan mengunduh Kartu Ujian UTS melalui portal akademik dan meminta tanda tangan Dosen Pembimbing Akademik paling lambat <strong>Senin, 5 Oktober 2026 pukul 23.59 WIB</strong>.</p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Detail Pengumuman">Mengerti</button>
      `;
    } else if (type === 'edit_profil') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Informasi Akun</h3>
        <div class="form-group">
          <label>Email Mahasiswa</label>
          <input id="editEmailInput" type="email" value="${this.state.profile.email}" />
        </div>
        <div class="form-group">
          <label>Nomor Telepon</label>
          <input id="editPhoneInput" type="text" value="${this.state.profile.phone}" />
        </div>
        <button id="saveProfileBtn" class="btn-primary full" type="button">Simpan Perubahan</button>
        <button class="btn-ghost full" data-close-sheet="true" data-label="Batal Edit Profil">Tutup</button>
      `;
    } else if (type === 'pusat_bantuan') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Pusat Bantuan Akademik</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">• <strong>Kendala KRS / Nilai:</strong> Hubungi Bagian Akademik Fakultas atau Dosen PA.<br>• <strong>Scan Presensi Gagal:</strong> Pastikan GPS aktif dan kamera diberi izin.<br>• <strong>Helpdesk LPTIK UNAND:</strong> helpdesk@unand.ac.id</p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Pusat Bantuan">Tutup</button>
      `;
    } else if (type === 'pengaturan') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Pengaturan Aplikasi</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">• Notifikasi Push Akademik: <strong>Aktif</strong><br>• Pengingat Jadwal Kuliah (15 menit sebelum): <strong>Aktif</strong><br>• Bahasa Antarmuka: <strong>Indonesia</strong></p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Pengaturan">Tutup</button>
      `;
    } else if (type === 'lokasi_kampus') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Lokasi Kampus</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">Kampus Utama Universitas Andalas, Limau Manis, Kec. Pauh, Kota Padang, Sumatera Barat 25163.</p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Lokasi Kampus">Tutup</button>
      `;
    } else {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Tentang My UNAND</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">My UNAND Mobile versi 3.0.0 — Redesign UI/UX Kelompok 5 Teknik Komputer Universitas Andalas.</p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Tentang My UNAND">Tutup</button>
      `;
    }
    return `
      <div class="phone-sheet-backdrop" data-close-sheet="true">
        <div class="phone-sheet" onclick="event.stopPropagation()">
          ${body}
        </div>
      </div>
    `;
  }

  bindEvents(allHotspots) {
    const stage = this.el.querySelector('#figmaStage');
    if (stage) {
      stage.addEventListener('click', (e) => {
        if (e.target === stage || e.target.classList.contains('figma-screen-img')) {
          this.trackClick(`Tap layar (${this.currentScreen})`);
        }
      });
    }

    this.el.querySelectorAll('.figma-hotspot').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const h = allHotspots[Number(btn.dataset.hsIdx)];
        if (!h) return;
        if (h.to) {
          this.navigate(h.to, h.label);
        } else if (h.sheet) {
          this.state.activeSheet = h.sheet;
          this.trackClick(h.label);
          this.render();
        } else if (h.toast) {
          this.trackClick(h.label);
          window.showWrapperToast(h.toast);
        }
      });
    });

    this.el.querySelectorAll('[data-close-sheet]').forEach(el => {
      el.addEventListener('click', () => {
        this.state.activeSheet = null;
        this.trackClick(el.dataset.label || 'Tutup Sheet');
        this.render();
      });
    });

    const saveProfileBtn = this.el.querySelector('#saveProfileBtn');
    if (saveProfileBtn) {
      saveProfileBtn.addEventListener('click', () => {
        const emailEl = this.el.querySelector('#editEmailInput');
        const phoneEl = this.el.querySelector('#editPhoneInput');
        if (emailEl) this.state.profile.email = emailEl.value.trim() || this.state.profile.email;
        if (phoneEl) this.state.profile.phone = phoneEl.value.trim() || this.state.profile.phone;
        this.state.activeSheet = null;
        this.trackClick('Simpan Perubahan Profil');
        this.render();
        window.showWrapperToast('✓ Perubahan informasi akun berhasil disimpan');
      });
    }
  }
}
