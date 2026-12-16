class MyUnandPrototype {
  constructor(containerEl, onActionCallback) {
    this.el = containerEl;
    this.onAction = onActionCallback;
    this.currentScreen = 'beranda';
    this.history = [];
    this.state = {
      notifFilter: 'Semua',
      notifReadIds: new Set(),
      presensiSemester: 'Ganjil 2026/2027',
      reminderSet: false,
      torchOn: false,
      activeSheet: null,
      profile: {
        name: 'Satoshi Nakamoto',
        nim: '2411515000',
        prodi: 'S1 Teknik Komputer',
        email: 'satoshi.2411515000@student.unand.ac.id',
        phone: '0812-3456-7890'
      },
      notifications: [
        { id: 'n1', cat: 'KRS', time: '08.15', title: 'Penandatanganan Kartu Ujian sebelum 5 Oktober', body: 'Harap mengunduh dan mencetak Kartu Ujian, lalu minta tanda tangan Dosen Pembimbing Akademik sebelum batas akhir 5 Oktober pukul 23.59 WIB.' },
        { id: 'n2', cat: 'Presensi', time: '13.41', title: 'Presensi Sistem Tertanam dan IOT berhasil', body: 'Kehadiran pertemuan 7 pada Ruang H2.7 telah tercatat pukul 13.40 WIB.' },
        { id: 'n3', cat: 'Akademik', time: 'Kemarin', title: 'Jadwal UTS telah diterbitkan', body: 'Ujian Tengah Semester berlangsung 06–16 Oktober 2026. Lihat rincian ruang dan waktu di menu Kalender Akademik.' },
        { id: 'n4', cat: 'Kegiatan', time: '30 Sep', title: 'Kuliah Umum Keamanan Siber', body: 'Pendaftaran dibuka hingga 02 Oktober 2026 di Convention Hall Kampus Limau Manis. Kuota terbatas 250 peserta.' },
        { id: 'n5', cat: 'Sistem', time: '28 Sep', title: 'Pemutakhiran profil mahasiswa', body: 'Pastikan nomor telepon dan email pemulihan masih aktif untuk menerima notifikasi akademik.' }
      ],
      events: [
        { id: 'e1', day: '02', mon: 'OKT', title: 'Kuliah Umum Keamanan Siber di Era AI', sub: '09.00–11.30 WIB • Convention Hall', dateFull: 'Jumat, 02 Oktober 2026', timeFull: '09.00–11.30 WIB • Registrasi 08.30', location: 'Convention Hall, Kampus Limau Manis', org: 'Fakultas Teknologi Informasi', desc: 'Pelajari ancaman siber terkini, praktik keamanan data, dan peluang karier bersama praktisi industri. Sesi dilanjutkan dengan tanya jawab dan studi kasus untuk mahasiswa.', note: 'Hadir 15 menit lebih awal, dan tunjukkan QR pendaftaran. Kuota 250 peserta.', tag: 'Kegiatan Akademik' },
        { id: 'e2', day: '05', mon: 'OKT', title: 'Batas Penandatanganan Kartu Ujian', sub: '23.59 • Fakultas Teknologi Informasi', dateFull: 'Senin, 05 Oktober 2026', timeFull: 'Maksimal 23.59 WIB', location: 'Portal Akademik / Ruang PA FTI', org: 'Bagian Akademik FTI', desc: 'Mahasiswa wajib memastikan seluruh mata kuliah UTS sudah ditandatangani oleh Dosen Pembimbing Akademik agar dapat mengikuti ujian.', note: 'Bawa KRS cetak dan KTM saat menemui Dosen PA.', tag: 'Batas Waktu' },
        { id: 'e3', day: '06', mon: 'OKT', title: 'Ujian Tengah Semester', sub: '06–16 Oktober • Jadwal per mata kuliah', dateFull: '06 – 16 Oktober 2026', timeFull: 'Sesuai jadwal masing-masing kelas', location: 'Gedung Kuliah Bersama / Lab FTI', org: 'Universitas Andalas', desc: 'Pelaksanaan Ujian Tengah Semester Ganjil 2026/2027. Pastikan hadir 15 menit sebelum ujian dimulai.', note: 'Wajib membawa Kartu Ujian yang telah disahkan.', tag: 'Ujian' }
      ],
      selectedEventId: 'e1'
    };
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

  goBack(label = 'Tombol Kembali') {
    const prev = this.history.pop() || 'beranda';
    this.navigate(prev, label, false);
  }

  trackClick(label, toScreen = null) {
    this.onAction({
      label,
      fromScreen: this.currentScreen,
      toScreen: toScreen || this.currentScreen
    });
  }

  statusBar(variant = 'light') {
    const cls = variant === 'green' ? 'on-green' : variant === 'dark' ? 'on-dark' : '';
    return `
      <div class="proto-status-bar ${cls}">
        <span>09.41</span>
        <span>5G • 100%</span>
      </div>
    `;
  }

  bottomNav(activeTab) {
    const tabs = [
      { id: 'beranda', label: 'Beranda', icon: '🏠' },
      { id: 'kalender', label: 'Kalender', icon: '📅' },
      { id: 'presensi', label: 'Presensi', icon: '⛶' },
      { id: 'notifikasi', label: 'Notifikasi', icon: '🔔' },
      { id: 'profil', label: 'Lainnya', icon: '⊞' }
    ];
    return `
      <nav class="proto-bottom-nav">
        ${tabs.map(t => `
          <button class="nav-item ${activeTab === t.id ? 'active' : ''}" data-nav="${t.id}" data-label="Nav: ${t.label}">
            <span class="nav-icon-wrap">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  render() {
    this.el.classList.toggle('dark-mode', this.currentScreen === 'scan');
    let html = '';
    switch (this.currentScreen) {
      case 'beranda': html = this.renderBeranda(); break;
      case 'kalender': html = this.renderKalender(); break;
      case 'detail_kegiatan': html = this.renderDetailKegiatan(); break;
      case 'scan': html = this.renderScan(); break;
      case 'presensi': html = this.renderPresensi(); break;
      case 'notifikasi': html = this.renderNotifikasi(); break;
      case 'performa': html = this.renderPerforma(); break;
      case 'krs': html = this.renderKrs(); break;
      case 'profil': html = this.renderProfil(); break;
      default: html = this.renderBeranda();
    }
    if (this.state.activeSheet) {
      html += this.renderSheet(this.state.activeSheet);
    }
    this.el.innerHTML = html;
    this.bindEvents();
  }

  renderBeranda() {
    return `
      ${this.statusBar('green')}
      <div class="proto-welcome">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="proto-avatar">SN</div>
          <div>
            <div style="font-size:11px;opacity:.85;">Selamat pagi,</div>
            <div style="font-size:17px;font-weight:800;">${this.state.profile.name}</div>
            <div style="font-size:11px;opacity:.85;">${this.state.profile.prodi} • ${this.state.profile.nim}</div>
          </div>
        </div>
        <button class="proto-circle-btn dark" data-nav="notifikasi" data-label="Ikon Lonceng Beranda">🔔</button>
      </div>
      <div class="proto-scroll">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="proto-pill pill-gold">🎓 Ganjil 2026/2027</span>
          <span style="font-size:11.5px;color:var(--unand-muted);font-weight:600;">Kamis, 1 Oktober</span>
        </div>

        <button class="proto-scan-banner" data-nav="scan" data-label="Banner Scan Presensi">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="scan-icon-box">⛶</div>
            <div>
              <div style="font-size:15px;font-weight:700;">Scan Presensi</div>
              <div style="font-size:11.5px;opacity:.8;">Siap untuk kelas berikutnya pukul 13.30</div>
            </div>
          </div>
          <span style="font-size:18px;">→</span>
        </button>

        <div>
          <div class="proto-section-head">
            <h3>Jadwal hari ini</h3>
            <button class="proto-link-btn" data-nav="kalender" data-label="Lihat semua Jadwal">Lihat semua</button>
          </div>
          <div class="proto-card clickable" data-sheet="jadwal_detail" data-label="Kartu Jadwal Hari Ini">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <div style="display:flex;gap:12px;align-items:center;">
                <div>
                  <div style="font-size:14px;font-weight:800;color:var(--unand-green);">13.30</div>
                  <div style="font-size:11px;color:var(--unand-muted);">- 16.00</div>
                </div>
                <div>
                  <div style="font-size:13.5px;font-weight:700;">Sistem Tertanam dan IOT</div>
                  <div style="font-size:11.5px;color:var(--unand-muted);">Ruang H2.7 • Kelas B</div>
                </div>
              </div>
              <span class="proto-pill pill-green">Hari ini</span>
            </div>
          </div>
        </div>

        <div>
          <div class="proto-section-head"><h3>Ringkasan akademik</h3></div>
          <div class="kpi-grid-3">
            <div class="stat-card clickable" data-nav="performa" data-label="Kartu IPK Beranda">
              <div style="font-size:11px;color:var(--unand-muted);">IPK</div>
              <div style="font-size:21px;font-weight:800;margin:2px 0;">3.00</div>
              <div style="font-size:11px;color:var(--unand-success);font-weight:700;">+0.08</div>
            </div>
            <div class="stat-card clickable" data-nav="performa" data-label="Kartu IPS Beranda">
              <div style="font-size:11px;color:var(--unand-muted);">IPS</div>
              <div style="font-size:21px;font-weight:800;margin:2px 0;">3.00</div>
              <div style="font-size:11px;color:var(--unand-muted);">Semester 4</div>
            </div>
            <div class="stat-card clickable" data-nav="krs" data-label="Kartu SKS Beranda">
              <div style="font-size:11px;color:var(--unand-muted);">SKS</div>
              <div style="font-size:21px;font-weight:800;margin:2px 0;">80</div>
              <div style="font-size:11px;color:var(--unand-muted);">Lulus</div>
            </div>
          </div>
        </div>

        <div>
          <div class="proto-section-head"><h3>Akses cepat</h3></div>
          <div class="quick-grid-2">
            <button class="quick-btn" data-nav="krs" data-label="Akses Cepat: KRS">
              <span style="font-size:18px;">📋</span>
              <span>KRS</span>
            </button>
            <button class="quick-btn" data-nav="performa" data-label="Akses Cepat: Performa Akademik">
              <span style="font-size:18px;">📊</span>
              <span>Performa Akademik</span>
            </button>
          </div>
        </div>

        <button class="alert-banner" data-sheet="pengumuman" data-label="Kartu Pengumuman Batas Akademik">
          <div class="scan-icon-box" style="width:38px;height:38px;">📢</div>
          <div style="flex:1;">
            <div style="font-size:10px;font-weight:800;color:var(--unand-gold-text);">BATAS AKADEMIK • 4 HARI LAGI</div>
            <div style="font-size:13px;font-weight:700;color:var(--unand-ink);">Batas Penandatanganan Kartu Ujian</div>
          </div>
          <span style="color:var(--unand-gold-text);font-weight:800;">›</span>
        </button>
      </div>
      ${this.bottomNav('beranda')}
    `;
  }

  renderKalender() {
    const days = [28,29,30,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,1];
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div>
          <div class="proto-header-title">Kalender Akademik</div>
          <div class="proto-header-sub">Ganjil 2026/2027</div>
        </div>
        <button class="proto-circle-btn" data-sheet="cari_agenda" data-label="Tombol Cari Kalender">🔍</button>
      </div>
      <div class="proto-scroll">
        <div class="proto-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <span style="font-weight:700;color:var(--unand-muted);">‹</span>
            <div style="text-align:center;">
              <div style="font-size:14px;font-weight:700;">Oktober 2026</div>
              <div style="font-size:11px;color:var(--unand-muted);">Hari ini, 1 Oktober</div>
            </div>
            <span style="font-weight:700;color:var(--unand-muted);">›</span>
          </div>
          <div class="cal-grid">
            ${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d => `<div class="cal-day-head">${d}</div>`).join('')}
            ${days.map((d, i) => {
              let cls = 'cal-cell';
              if (i === 3) cls += ' today';
              else if (d === 5 && i > 4) cls += ' event-gold';
              else if ((d === 6 || d === 4 || d === 11 || d === 18 || d === 25) && i > 4) cls += ' event-red';
              return `<button class="${cls}" data-label="Tanggal Kalender ${d}">${d}</button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:6px;margin-top:10px;flex-wrap:wrap;">
            <span class="proto-pill pill-mint">Akademik</span>
            <span class="proto-pill pill-gold">Batas waktu</span>
            <span class="proto-pill pill-red">Ujian</span>
          </div>
        </div>

        <div class="proto-section-head">
          <h3>Agenda mendatang</h3>
          <span class="proto-link-btn" style="cursor:default;">3 Agenda</span>
        </div>

        ${this.state.events.map(ev => `
          <div class="proto-card clickable" data-event="${ev.id}" data-label="Agenda: ${ev.title}">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:42px;height:42px;border-radius:10px;background:var(--unand-mint);display:grid;place-items:center;flex-shrink:0;">
                <div style="text-align:center;line-height:1.1;">
                  <div style="font-size:13px;font-weight:800;color:var(--unand-green);">${ev.day}</div>
                  <div style="font-size:9px;font-weight:700;color:var(--unand-green);">${ev.mon}</div>
                </div>
              </div>
              <div style="flex:1;">
                <div style="font-size:13px;font-weight:700;">${ev.title}</div>
                <div style="font-size:11px;color:var(--unand-muted);">${ev.sub}</div>
              </div>
              <span style="color:var(--unand-muted);">›</span>
            </div>
          </div>
        `).join('')}
      </div>
      ${this.bottomNav('kalender')}
    `;
  }

  renderDetailKegiatan() {
    const ev = this.state.events.find(e => e.id === this.state.selectedEventId) || this.state.events[0];
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div class="proto-header-left">
          <button class="proto-circle-btn" data-back="true" data-label="Kembali dari Detail Kegiatan">←</button>
          <div class="proto-header-title">Detail Kegiatan</div>
        </div>
        <button class="proto-circle-btn" data-toast="Tautan kegiatan disalin" data-label="Bagikan Kegiatan">⤴</button>
      </div>
      <div class="proto-scroll">
        <div style="border-radius:16px;padding:18px 14px 14px;background:linear-gradient(135deg,#08382F,#16845B);color:#fff;">
          <div style="display:flex;gap:6px;margin-bottom:46px;">
            <span class="proto-pill" style="background:rgba(255,255,255,.2);color:#fff;">${ev.tag}</span>
            <span class="proto-pill pill-green">Terbuka</span>
          </div>
        </div>
        <div>
          <h3 style="font-size:18px;font-weight:800;line-height:1.25;">${ev.title}</h3>
          <div style="font-size:11.5px;color:var(--unand-muted);margin-top:4px;">Diselenggarakan oleh ${ev.org}</div>
        </div>

        <div class="proto-card" style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <div style="font-size:10.5px;color:var(--unand-muted);">Tanggal</div>
            <div style="font-size:13px;font-weight:700;">${ev.dateFull}</div>
          </div>
          <div>
            <div style="font-size:10.5px;color:var(--unand-muted);">Waktu</div>
            <div style="font-size:13px;font-weight:700;">${ev.timeFull}</div>
          </div>
          <div>
            <div style="font-size:10.5px;color:var(--unand-muted);">Lokasi</div>
            <div style="font-size:13px;font-weight:700;">${ev.location}</div>
          </div>
        </div>

        <div>
          <h4 style="font-size:14px;font-weight:700;margin-bottom:4px;">Tentang kegiatan</h4>
          <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">${ev.desc}</p>
        </div>

        <div style="background:var(--unand-gold-soft);border-radius:12px;padding:12px;">
          <div style="font-size:12px;font-weight:700;color:var(--unand-gold-text);">Informasi penting</div>
          <div style="font-size:11.5px;color:var(--unand-gold-text);margin-top:3px;">${ev.note}</div>
        </div>

        <button class="btn-primary full" data-toggle-reminder="true" data-label="Tombol Ingatkan Saya">
          ${this.state.reminderSet ? '✓ Pengingat Aktif (1 hari sebelumnya)' : '🔔 Ingatkan saya • 1 hari sebelumnya'}
        </button>
      </div>
      ${this.bottomNav('kalender')}
    `;
  }

  renderScan() {
    return `
      ${this.statusBar('dark')}
      <div class="proto-app-header" style="color:#fff;">
        <div>
          <div class="proto-header-title">Scan Presensi</div>
          <div class="proto-header-sub" style="color:rgba(255,255,255,.7);">Arahkan kamera ke QR di ruang kelas</div>
        </div>
        <button class="proto-circle-btn dark" data-toggle-torch="true" data-label="Tombol Senter Scanner">
          ${this.state.torchOn ? '🔦' : '⚡'}
        </button>
      </div>
      <div class="proto-scroll">
        <div style="background:#142E25;border-radius:14px;padding:12px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:13.5px;font-weight:700;">Sistem Tertanam dan IOT</div>
            <div style="font-size:11px;opacity:.75;">13.30–16.00 • Ruang H2.7 • Pertemuan 6</div>
          </div>
          <span class="proto-pill pill-green">Aktif</span>
        </div>

        <div class="scanner-box">
          <div class="scanner-line"></div>
        </div>
        <div style="text-align:center;font-size:11.5px;opacity:.75;">Pastikan QR berada di dalam bingkai</div>

        <div class="proto-card clickable" data-toast="Presensi berhasil dikirim!" data-label="Konfirmasi QR Terdeteksi" style="background:#0F4D3F;border-color:#16845B;color:#fff;">
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="width:28px;height:28px;border-radius:50%;background:#16845B;display:grid;place-items:center;">✓</span>
            <div>
              <div style="font-size:13px;font-weight:700;">QR terdeteksi — siap dikirim</div>
              <div style="font-size:11px;opacity:.8;">Ketuk untuk kirim presensi kelas sekarang</div>
            </div>
          </div>
        </div>

        <button class="btn-secondary full" style="background:rgba(255,255,255,.1);color:#fff;border-color:rgba(255,255,255,.2);" data-nav="presensi" data-label="Tombol Lihat Rekap Presensi">
          📋 Lihat Rekap Presensi
        </button>
      </div>
      ${this.bottomNav('presensi')}
    `;
  }

  renderPresensi() {
    const courses = [
      { name: 'Kewirausahaan', meta: 'UNAND 2202 • Kelas A • ID 60251', pct: '100%', h: 13, a: 0, s: 0, i: 0, total: 13 },
      { name: 'Sistem tertanam dan IoT', meta: 'TKT 2201 • Kelas A • ID 60252', pct: '92.86%', h: 13, a: 1, s: 0, i: 0, total: 14 },
      { name: 'Perancangan VLSI', meta: 'TKT 2204 • Kelas B • ID 60253', pct: '83.33%', h: 10, a: 2, s: 0, i: 0, total: 12 },
      { name: 'Elektronika', meta: 'TKT 2210 • Kelas A • ID 60254', pct: '91.67%', h: 11, a: 1, s: 0, i: 0, total: 12 }
    ];
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div class="proto-header-title">Presensi</div>
        <div style="display:flex;gap:8px;">
          <button class="proto-circle-btn mint" data-nav="scan" data-label="Ikon Scan di Rekap Presensi">⛶</button>
          <button class="proto-circle-btn" data-toast="Minimal kehadiran UAS adalah 75%" data-label="Info Presensi">ⓘ</button>
        </div>
      </div>
      <div class="proto-scroll">
        <div class="chip-row">
          ${['Ganjil 2026/2027','Genap 2025/2026','Ganjil 2025/2026'].map(sem => `
            <button class="filter-chip ${this.state.presensiSemester === sem ? 'active' : ''}" data-sem="${sem}" data-label="Semester: ${sem}">${sem}</button>
          `).join('')}
        </div>
        <div class="chip-row">
          <span class="proto-pill pill-neutral">8 kelas</span>
          <span class="proto-pill pill-neutral">94 pertemuan</span>
          <span class="proto-pill pill-red">6 alpa</span>
          <span class="proto-pill pill-green">93.62% hadir</span>
        </div>
        <div class="proto-section-head">
          <h3>Rekap mata kuliah</h3>
          <span style="font-size:11.5px;color:var(--unand-muted);">8 mata kuliah</span>
        </div>
        ${courses.map(c => `
          <div class="proto-card clickable" data-toast="${c.name}: ${c.pct} kehadiran" data-label="Kartu Presensi ${c.name}">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
              <strong style="font-size:14px;">${c.name}</strong>
              <strong style="font-size:14px;color:var(--unand-green);">${c.pct}</strong>
            </div>
            <div style="font-size:11px;color:var(--unand-muted);margin-bottom:8px;">${c.meta}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div style="display:flex;gap:5px;">
                <span class="proto-pill pill-mint">H ${c.h}</span>
                <span class="proto-pill ${c.a > 0 ? 'pill-red' : 'pill-neutral'}">A ${c.a}</span>
                <span class="proto-pill pill-neutral">S ${c.s}</span>
                <span class="proto-pill pill-neutral">I ${c.i}</span>
              </div>
              <span class="proto-pill pill-neutral">${c.total} pertemuan</span>
            </div>
          </div>
        `).join('')}
      </div>
      ${this.bottomNav('presensi')}
    `;
  }

  renderNotifikasi() {
    const cats = ['Semua', 'Akademik', 'KRS', 'Kegiatan'];
    const filtered = this.state.notifications.filter(n => this.state.notifFilter === 'Semua' || n.cat === this.state.notifFilter);
    const unread = this.state.notifications.filter(n => !this.state.notifReadIds.has(n.id)).length;
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div>
          <div class="proto-header-title">Notifikasi</div>
          <div class="proto-header-sub">${unread} informasi belum dibaca</div>
        </div>
        <button class="proto-circle-btn" data-read-all="true" data-label="Tandai Semua Dibaca (Ikon)">✓</button>
      </div>
      <div class="proto-scroll">
        <div class="chip-row">
          ${cats.map(cat => `
            <button class="filter-chip ${this.state.notifFilter === cat ? 'active' : ''}" data-notif-filter="${cat}" data-label="Filter Notifikasi: ${cat}">${cat}</button>
          `).join('')}
        </div>
        <div class="proto-section-head">
          <span style="font-size:12px;color:var(--unand-muted);">Daftar Pesan</span>
          <button class="proto-link-btn" data-read-all="true" data-label="Tandai Semua Dibaca">Tandai semua dibaca</button>
        </div>
        ${filtered.map(n => {
          const isRead = this.state.notifReadIds.has(n.id);
          return `
            <div class="proto-card clickable" data-notif-id="${n.id}" data-label="Notifikasi: ${n.title}" style="${isRead ? 'opacity:0.75;' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span style="font-size:10px;font-weight:800;color:var(--unand-green);">${n.cat.toUpperCase()}</span>
                <span style="font-size:11px;color:var(--unand-muted);">${n.time} ${!isRead ? '• 🟢' : ''}</span>
              </div>
              <div style="font-size:13.5px;font-weight:700;margin-bottom:3px;">${n.title}</div>
              <div style="font-size:11.5px;color:var(--unand-muted);line-height:1.4;">${n.body}</div>
            </div>
          `;
        }).join('')}
      </div>
      ${this.bottomNav('notifikasi')}
    `;
  }

  renderPerforma() {
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div class="proto-header-left">
          <button class="proto-circle-btn" data-back="true" data-label="Kembali dari Performa Akademik">←</button>
          <div>
            <div class="proto-header-title">Performa Akademik</div>
            <div class="proto-header-sub">Rekap hingga Semester 3</div>
          </div>
        </div>
        <button class="proto-circle-btn" data-toast="Transkrip KHS diunduh (simulasi)" data-label="Unduh KHS">⬇</button>
      </div>
      <div class="proto-scroll">
        <div class="kpi-grid-3">
          <div class="stat-card dark-green">
            <div style="font-size:11px;opacity:.85;">IPK</div>
            <div style="font-size:21px;font-weight:800;">3.00</div>
            <div style="font-size:10.5px;color:#A7F3D0;">+0.08</div>
          </div>
          <div class="stat-card">
            <div style="font-size:11px;color:var(--unand-muted);">IPS</div>
            <div style="font-size:21px;font-weight:800;">3.00</div>
            <div style="font-size:10.5px;color:var(--unand-muted);">Semester 4</div>
          </div>
          <div class="stat-card">
            <div style="font-size:11px;color:var(--unand-muted);">SKS Lulus</div>
            <div style="font-size:21px;font-weight:800;">80</div>
            <div style="font-size:10.5px;color:var(--unand-muted);">dari 144</div>
          </div>
        </div>

        <div class="proto-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <div>
              <div style="font-size:14px;font-weight:700;">Tren IP Semester</div>
              <div style="font-size:11px;color:var(--unand-muted);">Stabil di target 3.00</div>
            </div>
            <span class="proto-pill pill-green">Naik 2,5%</span>
          </div>
          <svg viewBox="0 0 280 70" style="width:100%;height:70px;">
            <path d="M15 55 Q80 48 110 25 T200 22 T265 18" fill="none" stroke="#0F4D3F" stroke-width="3" stroke-linecap="round"/>
            <circle cx="15" cy="55" r="4" fill="#0F4D3F"/>
            <circle cx="105" cy="28" r="4" fill="#0F4D3F"/>
            <circle cx="185" cy="22" r="4" fill="#0F4D3F"/>
            <circle cx="265" cy="18" r="4" fill="#D5A33F"/>
          </svg>
        </div>

        <div class="proto-section-head"><h3>Ringkasan semester</h3></div>
        <div class="proto-card" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;">
          <div><div style="font-size:10px;color:var(--unand-muted);">Sem 1</div><strong>2.48</strong><div style="font-size:10px;">20 SKS</div></div>
          <div><div style="font-size:10px;color:var(--unand-muted);">Sem 2</div><strong>3.26</strong><div style="font-size:10px;">20 SKS</div></div>
          <div><div style="font-size:10px;color:var(--unand-muted);">Sem 3</div><strong>3.13</strong><div style="font-size:10px;">20 SKS</div></div>
          <div><div style="font-size:10px;color:var(--unand-muted);">Sem 4</div><strong>3.00</strong><div style="font-size:10px;">20 SKS</div></div>
        </div>

        <div class="proto-section-head"><h3>Hasil mata kuliah terbaru</h3></div>
        <div class="proto-card" style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;"><span>Perancangan Sistem Digital 1</span><span class="proto-pill pill-green">B</span></div>
          <div style="display:flex;justify-content:space-between;"><span>Sistem Basis Data</span><span class="proto-pill pill-green">A-</span></div>
          <div style="display:flex;justify-content:space-between;"><span>Keamanan Informasi 1</span><span class="proto-pill pill-green">B+</span></div>
        </div>
      </div>
      ${this.bottomNav('beranda')}
    `;
  }

  renderKrs() {
    const mk = [
      { sks: 3, code: 'TKT 2201', name: 'Sistem tertanam dan IoT', time: 'Kamis • 13.30–16.00 • H2.7', ok: true },
      { sks: 3, code: 'TKT 2204', name: 'Perancangan VLSI', time: 'Senin • 13.30–15.10 • H 2.1', ok: true },
      { sks: 2, code: 'TKT 2210', name: 'Elektronika', time: 'Senin • 13.30–15.10 • Lab Embedded', ok: false },
      { sks: 2, code: 'TKT 2213', name: 'Pengalaman pengguna', time: 'Rabu • 08.00–09.40 • E2.4', ok: true }
    ];
    return `
      ${this.statusBar()}
      <div class="proto-app-header">
        <div class="proto-header-left">
          <button class="proto-circle-btn" data-back="true" data-label="Kembali dari KRS">←</button>
          <div>
            <div class="proto-header-title">KRS</div>
            <div class="proto-header-sub">Ganjil 2026/2027</div>
          </div>
        </div>
        <button class="proto-circle-btn" data-toast="Batas maksimal pengambilan 24 SKS" data-label="Info KRS">ⓘ</button>
      </div>
      <div class="proto-scroll">
        <div class="stat-card dark-green">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:11px;opacity:.85;">SKS dipilih</div>
              <div style="font-size:26px;font-weight:800;">20 / 24</div>
            </div>
            <div style="text-align:right;">
              <span class="proto-pill pill-gold">Maks. 24 SKS</span>
              <div style="font-size:11px;margin-top:4px;opacity:.85;">Sisa 6 SKS</div>
            </div>
          </div>
          <div style="height:6px;background:rgba(255,255,255,.2);border-radius:999px;margin-top:10px;overflow:hidden;">
            <div style="width:83%;height:100%;background:var(--unand-gold);"></div>
          </div>
        </div>

        <div class="alert-banner" data-toast="Bentrok: Perancangan VLSI & Elektronika pada Senin 13.30" data-label="Tinjau Bentrok Jadwal KRS">
          <span style="font-size:16px;">⚠️</span>
          <div style="flex:1;font-size:12px;font-weight:600;color:var(--unand-gold-text);">1 bentrok jadwal perlu diperbaiki sebelum konfirmasi.</div>
          <strong style="font-size:12px;color:var(--unand-gold-text);">Tinjau</strong>
        </div>

        <div class="proto-section-head">
          <h3>Mata kuliah dipilih</h3>
          <button class="proto-link-btn" data-toast="Tambah mata kuliah dibuka (simulasi)" data-label="Tombol Tambah MK KRS">Tambah</button>
        </div>

        ${mk.map(m => `
          <div class="proto-card clickable" data-toast="${m.code} ${m.name} (${m.sks} SKS)" data-label="MK KRS: ${m.name}">
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="width:40px;height:40px;border-radius:10px;background:${m.ok ? 'var(--unand-mint)' : 'var(--unand-gold-soft)'};display:grid;place-items:center;font-size:11px;font-weight:800;color:${m.ok ? 'var(--unand-green)' : 'var(--unand-gold-text)'};">
                ${m.sks} SKS
              </div>
              <div style="flex:1;">
                <div style="font-size:10px;color:var(--unand-muted);font-weight:700;">${m.code}</div>
                <div style="font-size:13.5px;font-weight:700;">${m.name}</div>
                <div style="font-size:11px;color:var(--unand-muted);">${m.time}</div>
              </div>
              <span>${m.ok ? '✅' : '⚠️'}</span>
            </div>
          </div>
        `).join('')}

        <button class="btn-secondary full" data-toast="Selesaikan 1 bentrok jadwal terlebih dahulu" data-label="Tombol Konfirmasi KRS">
          Konfirmasi KRS
        </button>
      </div>
      ${this.bottomNav('beranda')}
    `;
  }

  renderProfil() {
    return `
      ${this.statusBar('green')}
      <div class="proto-welcome" style="padding-top:10px;padding-bottom:20px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <div class="proto-avatar">SN</div>
          <div>
            <div style="font-size:17px;font-weight:800;">${this.state.profile.name}</div>
            <div style="font-size:11.5px;opacity:.85;">NIM ${this.state.profile.nim}</div>
            <div style="font-size:11px;opacity:.85;">${this.state.profile.prodi} • Mahasiswa aktif</div>
          </div>
        </div>
        <button class="proto-circle-btn dark" data-sheet="edit_profil" data-label="Ikon Edit Profil">✎</button>
      </div>
      <div class="proto-scroll">
        <div style="font-size:11px;font-weight:700;color:var(--unand-muted);">AKUN & KAMPUS</div>
        <div class="proto-card" style="padding:4px 14px;">
          <div class="clickable" data-sheet="edit_profil" data-label="Menu Informasi Akun" style="padding:11px 0;border-bottom:1px solid var(--unand-border);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:13.5px;font-weight:700;">Informasi Akun</div>
              <div style="font-size:11px;color:var(--unand-muted);">Data pribadi dan kontak</div>
            </div>
            <span>›</span>
          </div>
          <div class="clickable" data-sheet="lokasi_kampus" data-label="Menu Lokasi Kampus" style="padding:11px 0;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:13.5px;font-weight:700;">Lokasi Kampus</div>
              <div style="font-size:11px;color:var(--unand-muted);">Kampus Limau Manis, Padang</div>
            </div>
            <span>›</span>
          </div>
        </div>

        <div style="font-size:11px;font-weight:700;color:var(--unand-muted);">DUKUNGAN & REFERENSI</div>
        <div class="proto-card" style="padding:4px 14px;">
          <div class="clickable" data-sheet="pusat_bantuan" data-label="Menu Pusat Bantuan" style="padding:11px 0;border-bottom:1px solid var(--unand-border);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:13.5px;font-weight:700;">Pusat Bantuan</div>
              <div style="font-size:11px;color:var(--unand-muted);">Panduan akademik dan presensi</div>
            </div>
            <span>›</span>
          </div>
          <div class="clickable" data-sheet="pengaturan" data-label="Menu Pengaturan" style="padding:11px 0;border-bottom:1px solid var(--unand-border);display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:13.5px;font-weight:700;">Pengaturan</div>
              <div style="font-size:11px;color:var(--unand-muted);">Notifikasi, keamanan, aksesibilitas</div>
            </div>
            <span>›</span>
          </div>
          <div class="clickable" data-sheet="tentang" data-label="Menu Tentang My UNAND" style="padding:11px 0;display:flex;justify-content:space-between;align-items:center;">
            <div>
              <div style="font-size:13.5px;font-weight:700;">Tentang My UNAND</div>
              <div style="font-size:11px;color:var(--unand-muted);">Versi 3.0.0</div>
            </div>
            <span>›</span>
          </div>
        </div>

        <button class="proto-card clickable" data-toast="Konfirmasi keluar akun" data-label="Tombol Keluar dari Akun" style="text-align:left;color:var(--unand-danger);font-weight:700;font-size:13.5px;">
          Keluar dari akun
        </button>
      </div>
      ${this.bottomNav('profil')}
    `;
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
    } else if (type === 'jadwal_detail') {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Sistem Tertanam dan IOT</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">Waktu: <strong>13.30 – 16.00 WIB</strong><br>Ruangan: <strong>Ruang H2.7 • Kelas B</strong><br>Dosen: Tim Pengajar Teknik Komputer</p>
        <button class="btn-primary full" data-nav="scan" data-label="Buka Scan dari Detail Jadwal">Buka Scan Presensi</button>
        <button class="btn-ghost full" data-close-sheet="true" data-label="Tutup Detail Jadwal">Tutup</button>
      `;
    } else {
      body = `
        <h3 style="font-size:16px;font-weight:800;">Informasi Layanan</h3>
        <p style="font-size:12.5px;line-height:1.5;color:var(--unand-muted);">My UNAND Mobile versi 3.0.0 — Redesign UI/UX Kelompok 5 Teknik Komputer Universitas Andalas.</p>
        <button class="btn-primary full" data-close-sheet="true" data-label="Tutup Sheet">Tutup</button>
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

  bindEvents() {
    this.el.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.navigate(btn.dataset.nav, btn.dataset.label || btn.dataset.nav);
      });
    });

    this.el.querySelectorAll('[data-back]').forEach(btn => {
      btn.addEventListener('click', () => this.goBack(btn.dataset.label));
    });

    this.el.querySelectorAll('[data-event]').forEach(card => {
      card.addEventListener('click', () => {
        this.state.selectedEventId = card.dataset.event;
        this.navigate('detail_kegiatan', card.dataset.label);
      });
    });

    this.el.querySelectorAll('[data-notif-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.notifFilter = btn.dataset.notifFilter;
        this.trackClick(btn.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-notif-id]').forEach(card => {
      card.addEventListener('click', () => {
        this.state.notifReadIds.add(card.dataset.notifId);
        this.trackClick(card.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-read-all]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.notifications.forEach(n => this.state.notifReadIds.add(n.id));
        this.trackClick(btn.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-sem]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.presensiSemester = btn.dataset.sem;
        this.trackClick(btn.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-toggle-reminder]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.reminderSet = !this.state.reminderSet;
        this.trackClick(btn.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-toggle-torch]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.state.torchOn = !this.state.torchOn;
        this.trackClick(btn.dataset.label);
        this.render();
      });
    });

    this.el.querySelectorAll('[data-sheet]').forEach(el => {
      el.addEventListener('click', () => {
        this.state.activeSheet = el.dataset.sheet;
        this.trackClick(el.dataset.label);
        this.render();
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

    this.el.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', () => {
        this.trackClick(el.dataset.label || 'Tombol');
        window.showWrapperToast(el.dataset.toast);
      });
    });
  }
}
