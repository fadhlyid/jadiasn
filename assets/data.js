/* Kilat SKD — data: kamus keyword, dek kartu hafalan, gambar figural, generator hitung */
(function () {
  'use strict';
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- KAMUS KEYWORD: skor 5 vs hindari ---------- */
  window.KEYWORDS = {
    tkp: [
      {
        id: 'universal', icon: '⚡', name: 'Kata kerja universal',
        note: 'Berlaku di semua aspek TKP. Bandingkan KATA KERJA di awal opsi dulu.',
        good: ['segera', 'langsung', 'proaktif', 'berinisiatif', 'berkoordinasi', 'mempelajari', 'menyelesaikan', 'mencari solusi', 'memastikan tuntas', 'mengevaluasi', 'meningkatkan', 'membantu', 'mengantisipasi', 'mencari tahu penyebabnya', 'menindaklanjuti', 'mengupayakan', 'memperbaiki', 'mengoptimalkan', 'bertanggung jawab penuh', 'memprioritaskan'],
        bad: ['menunggu', 'menyerahkan', 'menunda', 'membiarkan', 'jika diminta', 'memahami saja', 'pasrah', 'menghindari', 'tergantung situasi', 'melempar tugas', 'mengeluh', 'ikut arus', 'nanti saja', 'cukup tahu', 'melihat dulu', 'acuh tak acuh', 'mengabaikan', 'menyalahkan keadaan', 'menolak', 'terserah atasan']
      },
      {
        id: 'pelayanan', icon: '🧓', name: 'Pelayanan Publik',
        note: 'Rumus: ramah + sesuai SOP + solusi + tuntas. Tidak ada orang istimewa.',
        good: ['ramah & sopan', 'sesuai SOP', 'memberi solusi/alternatif', 'tidak diskriminatif', 'mendengar keluhan dengan tenang', 'meminta maaf atas ketidaknyamanan', 'menindaklanjuti sampai tuntas', 'mendampingi langsung', 'menjelaskan prosedur dengan jelas', 'mendahulukan prioritas (lansia, disabilitas)', 'melayani sesuai nomor antrean', 'tetap melayani walau jam istirahat dekat', 'memberi informasi yang akurat', 'menampung kritik untuk perbaikan layanan', 'memastikan warga paham', 'mengutamakan kepuasan masyarakat', 'mengarahkan ke unit yang tepat sambil mengantar', 'menginformasikan perkembangan berkala'],
        bad: ['menolak tanpa solusi', 'melempar ke petugas lain', 'mendahulukan kerabat', 'membalas dengan marah', '“bukan tugas saya”', 'menerima berkas tak lengkap karena kasihan', 'menyuruh datang lagi tanpa kejelasan', 'meminta imbalan', 'melayani sambil main HP', 'menerima “uang rokok”', 'mempercepat layanan untuk yang membayar lebih', 'berdebat dengan warga', 'menutup loket lebih awal', 'menjawab seadanya', 'membeda-bedakan penampilan', 'mengabaikan keluhan via media sosial']
      },
      {
        id: 'jejaring', icon: '🤝', name: 'Jejaring Kerja',
        note: 'Rekan = mitra. Bantu & kolaborasi, bukan ambil alih atau bersaing.',
        good: ['berkolaborasi', 'berbagi informasi', 'membangun relasi lintas unit', 'menghargai pendapat', 'musyawarah mencari titik temu', 'membantu rekan tanpa mengambil alih', 'mengajak diskusi', 'menjaga komunikasi', 'membuka diri pada masukan', 'memanfaatkan jejaring untuk tugas', 'menjalin kerja sama dengan instansi lain', 'aktif di forum profesi', 'menjaga hubungan baik dengan mitra', 'berbagi praktik baik', 'menghubungi pihak terkait'],
        bad: ['bekerja sendiri', 'menyimpan informasi', 'menyalahkan rekan', 'memaksakan pendapat', 'bergaul hanya dengan yang sependapat', 'menghindari konflik dengan diam', 'mengambil alih tugas rekan', 'bersaing tidak sehat', 'memanfaatkan jejaring untuk kepentingan pribadi', 'menjelekkan rekan di belakang', 'hanya mau bekerja dengan teman dekat', 'menolak kerja sama lintas unit', 'mengklaim hasil kerja tim']
      },
      {
        id: 'sosbud', icon: '🌏', name: 'Sosial Budaya',
        note: 'Inklusif, empati, adaptif dengan lingkungan baru, tetap profesional.',
        good: ['menghargai perbedaan', 'beradaptasi dengan budaya setempat', 'empati', 'peduli lingkungan sosial', 'bergaul dengan siapa saja', 'mempelajari adat setempat', 'menjadi penengah', 'toleran', 'ikut kegiatan warga', 'belajar bahasa daerah setempat', 'menghormati hari besar agama lain', 'menyesuaikan diri dengan kebiasaan kantor baru', 'ikut kerja bakti', 'menjenguk rekan yang sakit'],
        bad: ['memilih-milih teman', 'menganggap budaya sendiri paling benar', 'menertawakan adat lain', 'menyendiri', 'acuh pada lingkungan', 'membanding-bandingkan daerah', 'berprasangka buruk', 'bercanda menyinggung SARA', 'menolak ditempatkan di daerah terpencil', 'memaksakan kebiasaan sendiri', 'hanya bergaul dengan satu suku', 'mengeluhkan daerah penempatan']
      },
      {
        id: 'tik', icon: '💻', name: 'Adaptasi TIK',
        note: 'Antusias belajar teknologi + bijak + jaga keamanan data. AI boleh, tapi dicek ulang.',
        good: ['mempelajari aplikasi baru', 'memanfaatkan teknologi untuk efisiensi', 'mengajari rekan', 'menjaga kerahasiaan data', 'memakai AI dengan bijak & mengecek ulang hasilnya', 'memverifikasi informasi sebelum dibagikan', 'mengikuti pelatihan digital', 'melapor bila ada kebocoran data', 'membuat cadangan (backup) data', 'memakai kata sandi kuat', 'memakai akun resmi untuk urusan dinas', 'mengusulkan digitalisasi layanan', 'mengunci komputer saat ditinggal', 'memperbarui aplikasi secara berkala'],
        bad: ['menolak teknologi', 'tetap manual karena nyaman', 'berbagi kata sandi', 'menyebar info belum terverifikasi', 'memakai hasil aplikasi/AI tanpa dicek', 'mengunggah data pribadi warga', 'menyerahkan urusan IT ke orang lain', 'mengeklik tautan mencurigakan', 'memakai Wi-Fi publik untuk data rahasia', 'memasang aplikasi bajakan', 'menyimpan data dinas di akun pribadi', 'gagap teknologi tapi enggan belajar']
      },
      {
        id: 'profesional', icon: '🎯', name: 'Profesionalisme',
        note: 'Tanggung jawab, kualitas, tepat waktu, belajar dari kesalahan.',
        good: ['bertanggung jawab', 'mengakui kesalahan & memperbaiki', 'tepat waktu', 'meningkatkan kompetensi', 'menerima kritik untuk perbaikan', 'memprioritaskan tugas utama', 'bekerja sesuai target & kualitas', 'menjaga integritas', 'memisahkan urusan pribadi & dinas', 'menyusun skala prioritas', 'melapor hasil kerja secara berkala', 'menyelesaikan tugas sebelum tenggat', 'meminta arahan bila belum jelas', 'menjaga netralitas ASN', 'taat kode etik'],
        bad: ['mencari kambing hitam', 'menutupi kesalahan', 'mengerjakan asal selesai', 'menunda pekerjaan', 'tersinggung dikritik', 'mendahulukan urusan pribadi', 'cepat puas', 'memakai fasilitas kantor untuk pribadi', 'titip absen', 'pulang sebelum waktunya', 'ikut kampanye politik', 'menerima tugas tanpa memahami', 'bekerja hanya saat diawasi', 'membocorkan rahasia jabatan']
      },
      {
        id: 'radikal', icon: '🕊️', name: 'Anti Radikalisme',
        note: 'Moderat + cek fakta + lapor ke pihak berwenang. Jangan main hakim sendiri.',
        good: ['menyaring informasi (cek fakta)', 'melaporkan ke pihak berwenang', 'mengajak dialog', 'toleran & moderat', 'memperkuat wawasan kebangsaan', 'menasihati dengan santun', 'mengikuti kegiatan kebangsaan', 'melapor ke aduan konten resmi', 'merangkul kembali yang terpapar', 'mendalami agama dari guru yang jelas', 'menjaga kerukunan umat beragama', 'mengajak keluarga bijak bermedia sosial'],
        bad: ['ikut menyebarkan', 'main hakim sendiri', 'mengucilkan', 'membiarkan paham radikal menyebar', 'menganggap kelompok lain sesat', 'terprovokasi', 'membalas di media sosial', 'menyerang balik', 'menyebut pemerintah thogut', 'ikut grup yang menolak Pancasila', 'menyimpan konten kekerasan', 'membenarkan aksi teror', 'menolak hormat bendera karena ideologi']
      },
      {
        id: 'kendali', icon: '🧘', name: 'Pengendalian Diri',
        note: 'Tenang, tidak reaktif, tetap sopan walau ditekan atau dihina.',
        good: ['tetap tenang', 'menahan emosi', 'introspeksi diri', 'menanggapi dengan kepala dingin', 'memaafkan', 'menjelaskan baik-baik', 'fokus pada solusi', 'menerima keputusan dengan lapang dada', 'tetap sopan walau dihina', 'mengambil jeda sebelum merespons'],
        bad: ['marah', 'membalas', 'tersinggung', 'mengungkit masalah lama', 'menyindir di media sosial', 'balas dendam', 'mengamuk', 'mogok kerja', 'curhat ke warga', 'mendiamkan rekan']
      },
      {
        id: 'tim', icon: '👥', name: 'Kerja Tim & Kepemimpinan',
        note: 'Sebagai ketua: libatkan, bagi tugas adil, beri contoh. Sebagai anggota: dukung keputusan tim.',
        good: ['membagi tugas sesuai kemampuan', 'memberi contoh', 'memotivasi anggota', 'mendengarkan semua anggota', 'mendelegasikan', 'menghargai kontribusi', 'mendukung keputusan tim', 'mengambil keputusan berdasarkan data', 'membimbing anggota baru', 'mengevaluasi kinerja tim', 'menengahi konflik anggota'],
        bad: ['otoriter', 'pilih kasih', 'mengerjakan semuanya sendiri', 'menyalahkan anggota di depan umum', 'mengambil keputusan sepihak', 'menolak hasil musyawarah tim', 'hanya memerintah', 'menghindari tanggung jawab sebagai ketua', 'bekerja hanya bila dipuji']
      },
      {
        id: 'inovasi', icon: '💡', name: 'Inovasi & Belajar',
        note: 'Haus belajar, berani mencoba cara baru yang lebih efektif — tetap sesuai aturan.',
        good: ['mencari cara kerja yang lebih efektif', 'mengusulkan ide perbaikan', 'belajar dari kegagalan', 'mengikuti pelatihan', 'membaca regulasi terbaru', 'meminta umpan balik', 'mencoba metode baru', 'berbagi ilmu ke rekan', 'belajar dari rekan yang lebih ahli', 'menerapkan hasil pelatihan'],
        bad: ['puas dengan cara lama', 'takut mencoba', 'menolak perubahan', '“dari dulu memang begini”', 'merasa sudah cukup pintar', 'menunggu disuruh belajar', 'mengikuti pelatihan hanya demi sertifikat', 'menyerah setelah gagal']
      }
    ],
    twk: [
      {
        id: 'nasionalisme', icon: '🇮🇩', name: 'Nasionalisme',
        note: 'Posisi TENGAH: saring + bangga + kembangkan. Ekstrem kiri/kanan salah.',
        good: ['menyaring budaya asing', 'bangga produk dalam negeri', 'mempromosikan budaya lokal', 'mengutamakan kepentingan bangsa', 'cinta tanah air secara wajar', 'memakai bahasa Indonesia dengan baik', 'mendaftarkan hak cipta budaya', 'mendukung UMKM lokal', 'mengharumkan nama bangsa lewat prestasi', 'belajar teknologi asing untuk kemajuan bangsa'],
        bad: ['chauvinis (bangsa sendiri paling hebat)', 'xenosentris (asing selalu lebih baik)', 'apatis/acuh', 'menolak total budaya asing', 'mengecam orang lain', 'bangga memakai produk luar saja', 'malu memakai bahasa daerah', 'menganggap budaya lokal kuno', 'melarang belajar bahasa asing']
      },
      {
        id: 'integritas', icon: '🛡️', name: 'Integritas',
        note: 'Urutan kekuatan: tolak + lapor resmi > tolak > diam > ikut.',
        good: ['menolak gratifikasi', 'melapor sesuai ketentuan (KPK/APIP)', 'mengembalikan pemberian', 'jujur walau merugikan diri', 'konsisten kata & perbuatan', 'transparan', 'melaporkan konflik kepentingan', 'menolak titipan dalam rekrutmen', 'mengembalikan kelebihan bayar', 'memakai anggaran sesuai peruntukan', 'melapor lewat whistleblowing system'],
        bad: ['“sekadar ucapan terima kasih”', 'menerima lalu dibagikan', 'menolak diam-diam', 'memviralkan dulu', 'menunda keputusan', '“semua orang juga begitu”', 'menerima karena nilainya kecil', 'mark-up anggaran', 'perjalanan dinas fiktif', 'nepotisme', 'menerima karena sudah selesai bertugas', 'pura-pura tidak tahu']
      },
      {
        id: 'belanegara', icon: '🪖', name: 'Bela Negara',
        note: 'Bela negara non-fisik sesuai profesi; tidak harus angkat senjata.',
        good: ['bekerja jujur & disiplin', 'berprestasi sesuai bidang', 'menjaga persatuan', 'rela berkorban', 'taat hukum', 'ikut menjaga keamanan lingkungan', 'membayar pajak tepat waktu', 'melawan hoaks', 'menjaga kelestarian alam', 'siskamling', 'mengikuti pendidikan bela negara'],
        bad: ['tawuran “membela nama baik”', 'kekerasan atas nama negara', 'hanya militer yang wajib', 'acuh pada ancaman non-militer', 'menghindari pajak', 'menyebar hoaks', 'merusak fasilitas umum', 'menjual data/rahasia negara']
      },
      {
        id: 'konsensus', icon: '🏛️', name: 'Pancasila & 4 Konsensus',
        note: 'Pilih musyawarah, keadilan sosial, persatuan di atas golongan.',
        good: ['musyawarah mufakat', 'mendahulukan kepentingan umum', 'menghormati keputusan bersama', 'keadilan sosial', 'persatuan di atas golongan', 'gotong royong', 'menghormati kebebasan beribadah', 'menghargai hak orang lain', 'melaksanakan hasil musyawarah dengan ikhlas', 'bersikap adil'],
        bad: ['memaksakan kehendak', 'voting sebelum musyawarah', 'mementingkan golongan', 'mengganti ideologi', 'separatisme', 'gaya hidup mewah di tengah kemiskinan', 'menolak hasil musyawarah', 'diskriminasi agama', 'monopoli usaha']
      },
      {
        id: 'bhinneka', icon: '🌈', name: 'Bhinneka Tunggal Ika',
        note: 'Inklusif: semua warga punya hak sama, beda bukan alasan mengucilkan.',
        good: ['inklusif', 'toleransi', 'menghargai keberagaman', 'melibatkan semua warga', 'dialog antarkelompok', 'menikmati kesenian daerah lain', 'tidak membeda-bedakan suku', 'menghormati tata cara ibadah orang lain'],
        bad: ['primordialisme', 'etnosentrisme', 'diskriminasi', 'mengucilkan pendatang', 'fanatisme sempit', 'stereotip suku', 'sukuisme dalam memilih pemimpin', 'ujaran kebencian']
      },
      {
        id: 'demokrasi', icon: '🗳️', name: 'Demokrasi & Hukum',
        note: 'Sampaikan aspirasi lewat jalur resmi, taat hukum, hormati hasil yang sah.',
        good: ['menyampaikan aspirasi lewat jalur resmi', 'menggunakan hak pilih', 'menghormati hasil pemilu yang sah', 'menggugat ke MK bila ada sengketa', 'demonstrasi damai dengan izin', 'menaati putusan pengadilan', 'kesamaan di depan hukum', 'menolak politik uang', 'kebebasan berpendapat yang bertanggung jawab'],
        bad: ['politik uang', 'golput karena malas', 'demonstrasi anarkis', 'main hakim sendiri', 'menolak hasil pemilu dengan kekerasan', 'menyebar fitnah lawan politik', 'kebal hukum karena jabatan', 'menghina pemimpin di media sosial']
      }
    ]
  };

  /* ---------- HAFALAN TWK ---------- */
  const HAFALAN = [
    ['Sejarah', 'BPUPKI dilantik tanggal?', '28 Mei 1945 — ketua dr. K.R.T. Radjiman Wedyodiningrat'],
    ['Sejarah', 'Sidang I BPUPKI (dasar negara)', '29 Mei – 1 Juni 1945'],
    ['Sejarah', 'Sidang II BPUPKI (rancangan UUD)', '10 – 17 Juli 1945'],
    ['Sejarah', 'Urutan usulan dasar negara di Sidang I BPUPKI', 'Muh. Yamin (29 Mei) → Soepomo (31 Mei) → Soekarno (1 Juni)'],
    ['Sejarah', 'Usulan Soekarno diperas jadi 3 dan 1 sila', 'Trisila: sosio-nasionalisme, sosio-demokrasi, ketuhanan · Ekasila: gotong royong'],
    ['Sejarah', 'Piagam Jakarta dirumuskan oleh … tanggal …', 'Panitia Sembilan (ketua Soekarno), 22 Juni 1945'],
    ['Sejarah', 'PPKI dibentuk? Ketua & wakil?', '7 Agustus 1945 — Soekarno & Moh. Hatta'],
    ['Sejarah', 'Hasil sidang PPKI 18 Agustus 1945', 'Sahkan UUD 1945, pilih Presiden & Wapres, Presiden dibantu komite nasional sementara'],
    ['Sejarah', 'Hasil sidang PPKI 19 Agustus 1945', '8 provinsi dan 12 departemen'],
    ['Sejarah', 'Hasil sidang PPKI 22 Agustus 1945', 'Bentuk KNIP, PNI (partai pelopor), dan BKR'],
    ['Sejarah', 'Perubahan sila 1 Piagam Jakarta menunjukkan nilai…', 'Persatuan di atas kepentingan golongan; toleransi'],
    ['Sejarah', 'Budi Utomo (Harkitnas)', '20 Mei 1908'],
    ['Sejarah', 'Sumpah Pemuda (Kongres Pemuda II)', '28 Oktober 1928'],
    ['Sejarah', 'Hari Bela Negara', '19 Desember (mengenang PDRI 1948)'],
    ['Sejarah', 'Hari Lahir vs Hari Kesaktian Pancasila', '1 Juni vs 1 Oktober'],
    ['Sejarah', 'Hari Konstitusi', '18 Agustus'],
    ['Sejarah', 'Amandemen UUD 1945', '4 kali: 1999, 2000, 2001, 2002'],
    ['Pasal', 'Pasal 1 ayat (1), (2), (3)', '(1) Kesatuan berbentuk republik · (2) Kedaulatan di tangan rakyat menurut UUD · (3) Negara hukum'],
    ['Pasal', 'Pasal 2 (1): MPR terdiri atas…', 'Anggota DPR dan anggota DPD yang dipilih melalui pemilu'],
    ['Pasal', 'Pasal 3: wewenang MPR', 'Ubah & tetapkan UUD, lantik Presiden/Wapres, berhentikan menurut UUD'],
    ['Pasal', 'Pasal 6A', 'Presiden & Wapres dipilih satu pasangan langsung oleh rakyat'],
    ['Pasal', 'Pasal 7', 'Masa jabatan 5 tahun, dapat dipilih kembali satu kali'],
    ['Pasal', 'Pasal 18', 'Pemerintahan daerah'],
    ['Pasal', 'Pasal 20 (1)', 'DPR memegang kekuasaan membentuk UU'],
    ['Pasal', 'Pasal 22', 'Perppu — dalam kegentingan yang memaksa'],
    ['Pasal', 'Pasal 22E', 'Pemilu luber jurdil setiap 5 tahun'],
    ['Pasal', 'Pasal 25A', 'NKRI negara kepulauan berciri Nusantara'],
    ['Pasal', 'Pasal 27 (1), (2), (3)', '(1) Sama di depan hukum · (2) Pekerjaan layak · (3) Hak & wajib ikut PEMBELAAN negara'],
    ['Pasal', 'Pasal 28A–28J', 'HAM · 28J (2): pembatasan HAM dengan UU'],
    ['Pasal', 'Pasal 28E', 'Bebas memeluk agama, berserikat, berkumpul, berpendapat'],
    ['Pasal', 'Pasal 29 (2)', 'Negara menjamin kemerdekaan memeluk agama & beribadat'],
    ['Pasal', 'Pasal 30 (1)', 'Hak & wajib ikut usaha PERTAHANAN DAN KEAMANAN'],
    ['Pasal', 'Pasal 31 (4)', 'Anggaran pendidikan minimal 20% APBN & APBD'],
    ['Pasal', 'Pasal 33 (1) dan (3)', '(1) Usaha bersama asas kekeluargaan · (3) Bumi, air, kekayaan alam dikuasai negara'],
    ['Pasal', 'Pasal 34 (1)', 'Fakir miskin & anak terlantar dipelihara negara'],
    ['Pasal', 'Pasal 35, 36, 36A, 36B', 'Bendera · Bahasa · Lambang & semboyan · Lagu kebangsaan'],
    ['Pasal', 'Pasal 37 (5)', 'Bentuk NKRI tidak dapat diubah'],
    ['Lembaga', 'Wewenang MK (Pasal 24C)', 'Uji UU vs UUD, sengketa kewenangan lembaga, bubarkan parpol, perselisihan hasil pemilu'],
    ['Lembaga', 'Hakim konstitusi', '9 orang: 3 dari MA, 3 DPR, 3 Presiden'],
    ['Lembaga', 'Komisi Yudisial (24B)', 'Usulkan hakim agung & jaga perilaku hakim'],
    ['Lembaga', 'BPK (23E)', 'Periksa pengelolaan keuangan negara — bebas & mandiri'],
    ['Lembaga', 'Hierarki peraturan (UU 12/2011)', 'UUD → Tap MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota'],
    ['Simbol', 'Lambang sila 1–5', 'Bintang · Rantai · Beringin · Kepala banteng · Padi & kapas'],
    ['Simbol', 'Bulu Garuda: sayap, ekor, pangkal ekor, leher', '17 · 8 · 19 · 45'],
    ['Simbol', 'Asal Bhinneka Tunggal Ika', 'Kitab Sutasoma, Mpu Tantular'],
    ['Simbol', 'Empat Konsensus Kebangsaan', 'Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika'],
    ['Simbol', 'UU Bendera, Bahasa, Lambang, Lagu', 'UU No. 24 Tahun 2009'],
    ['ASN', '5 nilai dasar bela negara (UU 23/2019)', 'Cinta tanah air · Sadar berbangsa & bernegara · Setia Pancasila · Rela berkorban · Kemampuan awal bela negara'],
    ['ASN', 'Core values “BerAKHLAK”', 'Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif'],
    ['ASN', 'UU ASN terbaru', 'UU No. 20 Tahun 2023'],
    ['Bahasa', 'Ejaan yang berlaku', 'EYD Edisi V (2022)'],
    ['Bahasa', 'Ciri paragraf induktif', 'Gagasan utama di akhir — “jadi”, “oleh karena itu”, “dengan demikian”'],
    ['Bahasa', 'Pemborosan kata favorit soal', 'para hadirin, agar supaya, adalah merupakan, sejak dari, demi untuk, banyak + kata ulang'],
    ['Bahasa', 'apotek/apotik · analisis/analisa · aktivitas/aktifitas', 'apotek · analisis · aktivitas'],
    ['Bahasa', 'nasihat/nasehat · risiko/resiko · praktik/praktek', 'nasihat · risiko · praktik'],
    ['Bahasa', 'jadwal/jadual · izin/ijin · ijazah/ijasah', 'jadwal · izin · ijazah'],
    ['Bahasa', 'kuitansi/kwitansi · sistem/sistim · kualitas/kwalitas', 'kuitansi · sistem · kualitas'],
    ['Bahasa', 'hakikat/hakekat · silakan/silahkan · sekadar/sekedar', 'hakikat · silakan · sekadar'],
    ['Bahasa', 'mengubah/merubah · telanjur/terlanjur · saksama/seksama', 'mengubah · telanjur · saksama']
  ];

  /* ---------- RUMUS & ATURAN TIU ---------- */
  const TIU = [
    ['Wajib', 'Mencari 50% · 25% · 20% · 10% · 5% dari suatu angka', 'Cukup DIBAGI:<br>50% → ÷ 2<br>25% → ÷ 4<br>20% → ÷ 5<br>10% → ÷ 10<br>5% → ÷ 20', '20% dari 350 = 350 ÷ 5 = 70 · 5% dari 800 = 800 ÷ 20 = 40'],
    ['Wajib', '25% dari 1.600 = ?', '1.600 ÷ 4 = 400', '25% artinya seperempat, jadi cukup bagi 4. Tidak perlu 25 × 1.600 ÷ 100'],
    ['Wajib', 'Mencari 12,5% · 6,25% · 4% · 2,5% dari suatu angka', 'Cukup DIBAGI:<br>12,5% → ÷ 8<br>6,25% → ÷ 16<br>4% → ÷ 25<br>2,5% → ÷ 40', '12,5% dari 640 = 640 ÷ 8 = 80 · 4% dari 300 = 300 ÷ 25 = 12'],
    ['Wajib', 'Mencari 33⅓% · 16⅔% · 11,1% · 14,3% · 8⅓% dari suatu angka', 'Cukup DIBAGI:<br>33⅓% → ÷ 3<br>16⅔% → ÷ 6<br>11,1% → ÷ 9<br>14,3% → ÷ 7<br>8⅓% → ÷ 12', '33⅓% dari 270 = 270 ÷ 3 = 90 · 14,3% dari 700 ≈ 700 ÷ 7 = 100'],
    ['Wajib', 'Mencari 75% · 40% · 60% · 80% · 150% dari suatu angka', 'Ubah ke pecahan ¾<br>⅖<br>⅗<br>⅘<br>1½ → BAGI dulu, baru KALI', '75% dari 120 = 120 ÷ 4 × 3 = 90 · 40% dari 250 = 250 ÷ 5 × 2 = 100'],
    ['Wajib', 'Desimal yang sering muncul: 0,5 · 0,25 · 0,333 · 0,125 · 0,2 · 0,75', 'Sama dengan pecahan ½ · ¼ · ⅓ · ⅛ · ⅕ · ¾', '0,25 × 480 = ¼ × 480 = 480 ÷ 4 = 120'],
    ['Wajib', 'Estimasi: 49,7 × 81,2 ≈ ?', 'Bulatkan dulu ke angka cantik: ≈ 50 × 80 = 4.000 → pilih opsi yang paling dekat', 'Opsi 2.800 · 4.036 · 5.200 · 6.400 → yang paling dekat 4.000 adalah 4.036'],
    ['Wajib', 'Kapan boleh pakai estimasi (pembulatan)?', 'Kalau jarak antar-opsi JAUH (beda 10–20% ke atas). Kalau opsi RAPAT → cek angka terakhir atau sisa 9', 'Opsi 120 · 180 · 240 → jauh, boleh dibulatkan. Opsi 1.204 · 1.206 · 1.208 → rapat, cek angka terakhir'],
    ['Wajib', 'Cara cepat membagi dengan 5 · 25 · 125', '÷ 5 = × 2 lalu ÷ 10<br>÷ 25 = × 4 lalu ÷ 100<br>÷ 125 = × 8 lalu ÷ 1.000', '340 ÷ 5 → 680 ÷ 10 = 68 · 700 ÷ 25 → 2.800 ÷ 100 = 28'],
    ['Wajib', 'Cara cepat mengali dengan 5 · 25 · 50', '× 5 = × 10 lalu ÷ 2<br>× 25 = × 100 lalu ÷ 4<br>× 50 = × 100 lalu ÷ 2', '48 × 5 → 480 ÷ 2 = 240 · 36 × 25 → 3.600 ÷ 4 = 900'],
    ['Wajib', 'Cara cepat mengali dengan 9 · 99', '× 9 = × 10 lalu kurangi angka itu sekali<br>× 99 = × 100 lalu kurangi sekali', '37 × 9 = 370 − 37 = 333 · 24 × 99 = 2.400 − 24 = 2.376'],
    ['Wajib', 'Angka terakhir dari bilangan kuadrat', 'Hanya bisa 0, 1, 4, 5, 6, 9. Berakhiran 2, 3, 7, 8 → pasti BUKAN hasil kuadrat', 'Mana yang hasil kuadrat: 482 · 529 · 533? 482 dan 533 langsung dicoret → 529 (= 23²)'],
    ['Wajib', 'Mencari akar (√) bilangan 3–4 digit, mis. √576', 'Angka terakhir 6 → akarnya berakhiran 4 atau 6 (24 atau 26). 576 lebih kecil dari 625 (= 25²) → pilih yang lebih kecil: 24', '√1.369: berakhiran 9 → 33 atau 37. 1.369 lebih besar dari 1.225 (= 35²) → 37'],
    ['Wajib', 'Mencari akar pangkat 3 (∛) bilangan 4–6 digit, mis. ∛39.304', '① Angka terakhir 4 → satuan akarnya 4 (tukar khusus: 2↔8, 3↔7). ② Buang 3 angka belakang → 39, letaknya di antara 27 (3³) dan 64 (4³) → puluhannya 3. Jawab 34', '∛12.167: angka terakhir 7 → satuan 3. Buang 3 angka → 12, di antara 8 (2³) dan 27 (3³) → 2. Jawab 23'],
    ['Rumus', 'Jarak · kecepatan · waktu', 'Jarak = Kecepatan × Waktu → Kecepatan = Jarak ÷ Waktu → Waktu = Jarak ÷ Kecepatan', '120 km dengan kecepatan 60 km/jam → waktu = 120 ÷ 60 = 2 jam'],
    ['Rumus', 'Dua kendaraan berpapasan · menyusul', 'Berpapasan (saling mendekat): waktu = jarak ÷ (v₁ + v₂). Menyusul (searah): waktu = jarak awal ÷ (v₂ − v₁)', 'Jarak 150 km, A 40 km/jam dan B 35 km/jam saling mendekat → 150 ÷ 75 = 2 jam'],
    ['Rumus', 'Bunga tunggal (tabungan/pinjaman)', 'Bunga = Modal × bunga% per tahun × lama (dalam tahun; kalau bulan → ÷ 12)', 'Rp2.000.000, bunga 6% per tahun, 6 bulan → 2.000.000 × 6% × ½ = Rp60.000'],
    ['Rumus', 'Harga jual kalau untung/rugi p%', 'Untung: modal × (100 + p)%. Rugi: modal × (100 − p)%', 'Modal 80.000, untung 25% → 80.000 × 125% = 100.000'],
    ['Rumus', 'Naik a% lalu turun a% (atau sebaliknya)', 'Hasil akhirnya selalu TURUN sebesar (a × a ÷ 100)%', 'Naik 20% lalu turun 20% → turun 20 × 20 ÷ 100 = 4%. Harga 100 → 120 → 96'],
    ['Rumus', 'Membagi total dengan perbandingan a : b', 'Bagian a = a ÷ (a + b) × total', 'Uang 60.000 dibagi A : B = 2 : 3 → A = 2/5 × 60.000 = 24.000'],
    ['Rumus', 'Rata-rata gabungan dua kelompok', '(banyak₁ × rata₁ + banyak₂ × rata₂) ÷ (banyak₁ + banyak₂)', '10 siswa rata-rata 70 dan 30 siswa rata-rata 80 → (700 + 2.400) ÷ 40 = 77,5'],
    ['Rumus', 'Nilai 1 data baru yang mengubah rata-rata', 'Nilai baru = (rata baru × banyak baru) − (rata lama × banyak lama)', 'Rata-rata 9 siswa = 70, masuk 1 siswa jadi 71 → 71 × 10 − 70 × 9 = 710 − 630 = 80'],
    ['Rumus', 'Jumlah 1 + 2 + 3 + … + n', 'n × (n + 1) ÷ 2', '1 + 2 + … + 20 = 20 × 21 ÷ 2 = 210'],
    ['Rumus', 'Suku ke-n deret yang selisihnya tetap', 'Uₙ = suku pertama + (n − 1) × selisih', '3, 7, 11, … → suku ke-10 = 3 + 9 × 4 = 39'],
    ['Rumus', 'Luas & keliling lingkaran', 'Luas = π × r × r. Keliling = 2 × π × r. Pakai π = 22/7 kalau r kelipatan 7', 'r = 7 → luas = 22/7 × 49 = 154 · keliling = 2 × 22/7 × 7 = 44'],
    ['Rumus', 'Peluang', 'Banyak kejadian yang diinginkan ÷ banyak semua kemungkinan', 'Peluang dadu keluar angka genap (2, 4, 6) = 3 ÷ 6 = ½'],
    ['Strategi', 'Nilai TIU: benar / salah / kosong', '5 / 0 / 0 → tidak ada minus, semua soal WAJIB terisi', 'Ragu antara 2 opsi? Tetap isi salah satu, peluang dapat 5 poin = 50%'],
    ['Strategi', 'Target cepat per soal saat ujian', 'TWK ±20 dtk<br>TKP ±20 dtk<br>TIU ±60 dtk → semua terisi ±60 menit, sisa ±40 menit', 'Sudah 60 detik di 1 soal TIU tapi belum ketemu arah? Isi tebakan, tandai, lanjut'],
    ['Strategi', 'Batas aman per soal (jangan lewat)', 'TWK 30 dtk · TKP 25 dtk · TIU 90 dtk', 'Lewat dari itu artinya kamu sudah keteteran → percepat soal berikutnya'],
    ['Strategi', 'Soal logika (silogisme, "jika…maka", negasi)', '⚡ KILAT ≤ 30 dtk — kerjakan langsung pakai jurus coret kata kembar', '"Semua A adalah B. Semua B adalah C." → B muncul 2×, coret → Semua A adalah C'],
    ['Strategi', 'Analogi kata', '⚡ KILAT — buat kalimat penghubung, lalu uji ke tiap opsi', 'DOKTER : PASIEN → "dokter merawat pasien" → GURU : MURID ("guru mendidik murid") cocok'],
    ['Strategi', 'Deret angka/huruf', '⚡ KILAT — arah → selisih → rasio → lompat. 45 dtk buntu → tebak + tandai', '5, 8, 11, 14, … → naik, selisih tetap 3 → 17'],
    ['Strategi', 'Soal gambar (figural)', '⚡ KILAT — cek satu ciri per kali (bentuk, warna, posisi…), coret opsi yang salah', 'Gambar berputar 90° tiap langkah → coret semua opsi yang arahnya tidak sesuai'],
    ['Strategi', 'Hitungan dengan opsi rapat', '⚡ KILAT — cek angka terakhir / sisa 9, tanpa hitung tuntas', '37 × 43 → opsi 1.591 · 1.592 · 1.593 → 7 × 3 = 21 → berakhiran 1 → 1.591'],
    ['Strategi', 'Perbandingan kuantitatif (P vs Q)', '🟡 SEDANG ≤ 60 dtk — bandingkan saja, jangan hitung tuntas', 'P = 25% dari 80, Q = 80% dari 25 → keduanya sama (20), tanpa menghitung panjang'],
    ['Strategi', 'Soal cerita (untung, umur, perbandingan)', '🟡 SEDANG — baca pertanyaannya dulu, lalu coba masukkan opsi', 'Ditanya umur adik? Coba opsi tengah dulu, cek apakah cocok dengan semua syarat'],
    ['Strategi', 'Penalaran induktif (bacaan + simpulan)', '🟡 SEDANG — coret yang mutlak → coret yang lewat data → coret yang bertentangan', 'Opsi "Semua warga pasti…" → coret (kata mutlak)'],
    ['Strategi', 'Analitis posisi/jadwal dengan banyak syarat', '🐢 LAMA — isi tebakan, tandai ragu, kerjakan di putaran 2', 'Soal 6 orang duduk melingkar + 6 syarat → tunda, jangan habiskan 3 menit di awal'],
    ['Strategi', '60 detik tanpa arah?', 'Isi tebakan terbaik → tandai ragu-ragu → lanjut. Jangan pernah dikosongkan', 'Coret 1–2 opsi yang jelas mustahil, lalu pilih dari sisanya'],
    ['Strategi', 'Waktu hampir habis, masih ada soal tertunda', 'Tebak cerdas: cek batas logis → harus bulat → kelipatan → estimasi', 'Ditanya jumlah orang → coret opsi pecahan (2,5 orang mustahil)'],
    ['Silogisme', 'Jurus inti silogisme', 'Coret kata yang muncul di KEDUA kalimat, sambung sisanya', 'Semua guru rajin. Semua yang rajin sukses. → "rajin" dicoret → Semua guru sukses'],
    ['Silogisme', 'Ada kata "sebagian" di salah satu kalimat?', 'Kesimpulannya ikut "sebagian". Kalau dua-duanya "sebagian" → tidak dapat disimpulkan', 'Sebagian siswa suka musik. Semua yang suka musik pandai bernyanyi. → Sebagian siswa pandai bernyanyi'],
    ['Silogisme', 'Ada kata "tidak/bukan" di salah satu kalimat?', 'Kesimpulannya ikut "tidak". Kalau dua-duanya negatif → tidak dapat disimpulkan', 'Semua dokter teliti. Tidak ada orang teliti yang ceroboh. → Tidak ada dokter yang ceroboh'],
    ['Logika', 'Kalimat "Jika p maka q" sama artinya dengan…', '① "Jika TIDAK q maka TIDAK p" (dibalik + ditidakkan) ② "TIDAK p ATAU q"', '"Jika hujan, jalan basah" = "Jika jalan tidak basah, berarti tidak hujan" = "Tidak hujan atau jalan basah"'],
    ['Logika', 'Lawan (negasi) dari "Jika p maka q"', '"p DAN tidak q"', 'Negasi "Jika hujan, jalan basah" → "Hujan DAN jalan tidak basah"'],
    ['Logika', 'Negasi "Semua A adalah B"', '"Ada / beberapa A yang BUKAN B"', 'Negasi "Semua pegawai disiplin" → "Ada pegawai yang tidak disiplin"'],
    ['Logika', 'Negasi "p dan q" · negasi "p atau q"', '"dan" berubah jadi "atau" (dan sebaliknya), lalu tiap bagian ditidakkan', 'Negasi "Ani rajin dan pintar" → "Ani tidak rajin ATAU tidak pintar"'],
    ['Logika', 'Pola kesimpulan dari "Jika p maka q"', '① p terjadi → q pasti terjadi ② q tidak terjadi → p pasti tidak terjadi ③ p→q dan q→r → p→r', 'Jika belajar maka lulus. Budi tidak lulus. → Budi tidak belajar (pola ②)'],
    ['Induktif', 'Saring simpulan bacaan: 3 lapis', '① Coret kata mutlak (pasti/semua/selalu) ② coret yang melebihi data ③ coret yang bertentangan', 'Data: "60% warga desa X petani" → coret "Semua warga petani" (mutlak) & "Petani desa X miskin" (tidak ada di data)'],
    ['Induktif', 'Ciri simpulan yang benar', 'Pakai kata hati-hati: cenderung, pada umumnya, kemungkinan besar', '"Sebagian besar warga desa X kemungkinan bekerja di pertanian" ✓'],
    ['Analitis', 'Urutan mengerjakan soal posisi/jadwal', 'Baca pertanyaan → gambar kotak → isi yang pasti → pasangan → larangan', '5 orang duduk berjajar: "A di ujung kiri" (pasti) → "B di sebelah C" (pasangan) → "D tidak di tengah" (larangan)'],
    ['Figural', 'Urutan cek soal gambar', 'Bentuk → isian/warna → posisi → rotasi → jumlah. Coret opsi setiap ketemu yang salah', 'Bentuk sudah benar semua? Lanjut cek warna, dst. Biasanya 2–3 ciri sudah cukup'],
    ['Deret', 'Langkah cepat mengerjakan deret', 'Arah (naik/turun) → selisih → rasio (× / ÷) → lompat (suku ganjil & genap terpisah)', '2, 6, 18, 54, … → selisih tidak tetap, tapi rasionya × 3 → 162'],
    ['Deret', 'Selisihnya bilangan ganjil berurutan (3, 5, 7, …)', 'Itu deret bilangan kuadrat', '1, 4, 9, 16, 25 → selisih 3, 5, 7, 9 → 1², 2², 3², 4², 5² → berikutnya 36'],
    ['Deret', 'Patokan urutan huruf', 'E = 5<br>J = 10<br>O = 15<br>T = 20<br>Y = 25 (ingat: EJOTY)', 'Huruf ke-17? T = 20 → mundur 3 → Q'],
    ['Pecahan', '12,5% · 37,5% · 62,5% · 87,5% sama dengan pecahan…', '1/8 · 3/8 · 5/8 · 7/8', '37,5% dari 160 = 160 ÷ 8 × 3 = 60'],
    ['Pecahan', '16,67% · 33,3% · 66,7% · 83,3% sama dengan pecahan…', '1/6 · 1/3 · 2/3 · 5/6', '83,3% dari 120 = 120 ÷ 6 × 5 = 100'],
    ['Pecahan', '1/7 · 1/9 · 1/11 · 1/12 dalam persen', '14,29% · 11,1% · 9,09% · 8,33%', '3/7 ≈ 3 × 14,29% ≈ 42,9%'],
    ['Pecahan', '1/16 · 1/20 · 1/25 · 1/40 dalam persen', '6,25% · 5% · 4% · 2,5%', '3/20 = 3 × 5% = 15%'],
    ['Hitung', 'a% dari b bisa dibalik jadi b% dari a', 'Hasilnya sama → pilih yang lebih gampang dihitung', '16% dari 25 = 25% dari 16 = 16 ÷ 4 = 4'],
    ['Hitung', 'Opsi hanya beda di angka terakhir', 'Hitung angka terakhirnya saja, tidak perlu hitung semua', '37 × 43 → opsi 1.591 · 1.592 · 1.593 → 7 × 3 = 21 → berakhiran 1 → 1.591'],
    ['Hitung', 'Opsi rapat dan angka terakhirnya sama', 'Cek "sisa 9": jumlahkan digit sampai tinggal 1 angka. Sisa(a × b) = sisa(a) × sisa(b)', '23 × 41: 2+3 = 5, 4+1 = 5 → 5 × 5 = 25 → 2+5 = 7. Opsi 943 (9+4+3 = 16 → 7 ✓) · 953 (17 → 8 ✗)'],
    ['Hitung', 'Membandingkan dua pecahan a/b vs c/d', 'Kali silang: bandingkan a × d dengan c × b', '5/7 vs 7/10 → 5 × 10 = 50 vs 7 × 7 = 49 → 5/7 lebih besar'],
    ['Hitung', 'P vs Q memakai variabel (x) tanpa batas', 'Curigai jawaban "tidak dapat ditentukan" — x bisa negatif, nol, atau pecahan', 'P = x, Q = x². x = 2 → Q lebih besar; x = ½ → P lebih besar → tidak dapat ditentukan'],
    ['Cerita', 'Persen untung/rugi dihitung dari…', 'MODAL (harga beli), bukan harga jual', 'Beli 80.000, jual 100.000 → untung 20.000 ÷ 80.000 = 25% (bukan 20%)'],
    ['Cerita', 'Kecepatan rata-rata pergi-pulang', '2 × v₁ × v₂ ÷ (v₁ + v₂), BUKAN (v₁ + v₂) ÷ 2', 'Pergi 60 km/jam, pulang 40 km/jam → 2 × 60 × 40 ÷ 100 = 48 km/jam (bukan 50)'],
    ['Cerita', 'Kerja bersama (A selesai a hari, B selesai b hari)', 'Waktu bersama = a × b ÷ (a + b) hari', 'A 6 hari, B 3 hari → 6 × 3 ÷ 9 = 2 hari'],
    ['Cerita', 'Kerja bersama tanpa menghitung', 'Pasti lebih cepat dari yang tercepat sendirian, tapi tidak lebih cepat dari separuhnya', 'A 6 hari, B 3 hari → jawaban di antara 1,5 dan 3 hari → opsi 2 hari'],
    ['Cerita', 'Diskon bertingkat 20% + 10%', '0,8 × 0,9 = 0,72 → total diskon 28%, BUKAN 30%', 'Harga 100.000 → setelah 20% = 80.000 → setelah 10% = 72.000'],
    ['Cerita', 'Soal cerita yang jawabannya 1 angka bulat', 'Masukkan opsi ke soal (uji opsi), mulai dari opsi tengah', 'Umur ayah 3× umur anak, jumlahnya 48. Coba 12 → 12 + 36 = 48 ✓ → anak 12 tahun'],
    ['Cerita', 'Perbandingan a : b → total yang mungkin', 'Totalnya harus kelipatan (a + b)', 'Kelereng A : B = 3 : 5 → total pasti kelipatan 8 → 40 ✓, 42 ✗'],
    ['Kuadrat', 'Hafalkan: 13² 14² 15² 16² 17² 18² 19²', '169 · 196 · 225 · 256 · 289 · 324 · 361', 'Dipakai untuk menebak akar: √289 → 17'],
    ['Kuadrat', 'Hafalkan: 21² 22² 23² 24² 25²', '441 · 484 · 529 · 576 · 625', '√529 → 23'],
    ['Pangkat 3', 'Hafalkan: 6³ 7³ 8³ 9³ 11³ 12³', '216 · 343 · 512 · 729 · 1.331 · 1.728', '∛512 → 8']
  ];

  /* ---------- DEK KARTU ---------- */
  const decks = [];
  KEYWORDS.tkp.forEach(a => decks.push({
    id: 'tkp-' + a.id, group: 'TKP', icon: a.icon, name: a.name,
    cards: [
      ...a.good.map(w => ({ f: w, b: '✅ <b>SKOR 5</b><br><small>' + a.name + '</small>', kind: 'good' })),
      ...a.bad.map(w => ({ f: w, b: '❌ <b>SKOR 1–2</b> (hindari)<br><small>' + a.name + '</small>', kind: 'bad' }))
    ]
  }));
  KEYWORDS.twk.forEach(a => decks.push({
    id: 'twk-' + a.id, group: 'TWK nilai', icon: a.icon, name: a.name,
    cards: [
      ...a.good.map(w => ({ f: w, b: '✅ <b>SKOR 5</b> (jawaban benar)<br><small>' + a.name + '</small>', kind: 'good' })),
      ...a.bad.map(w => ({ f: w, b: '❌ <b>SKOR 0</b> (jebakan)<br><small>' + a.name + '</small>', kind: 'bad' }))
    ]
  }));
  const ICON = { Sejarah: '📜', Pasal: '⚖️', Lembaga: '🏛️', Simbol: '🦅', ASN: '🎖️', Bahasa: '🔤', Silogisme: '🔗', Logika: '🔄', Induktif: '🔍', Analitis: '🗓️', Figural: '🧩', Deret: '📈', Pecahan: '🍕', Hitung: '🧮', Cerita: '🧾', Kuadrat: '²', 'Pangkat 3': '³' };
  function groupDecks(rows, group, prefix) {
    const by = {};
    rows.forEach(([c, f, b, x]) => (by[c] = by[c] || []).push(x ? { f, b, x } : { f, b }));
    Object.keys(by).forEach(c => decks.push({ id: prefix + c.toLowerCase().replace(/[^a-z0-9]+/g, ''), group, icon: ICON[c] || '📘', name: c, cards: by[c] }));
  }
  groupDecks(HAFALAN, 'TWK hafalan', 'h-');
  const TIU_GROUP = { Wajib: 'Angka wajib hafal', Rumus: 'Rumus penting', Strategi: 'Strategi TIU', Silogisme: 'Logika', Logika: 'Logika', Induktif: 'Logika', Analitis: 'Logika', Figural: 'Logika', Deret: 'Deret', Pecahan: 'Pecahan & persen', Hitung: 'Hitung kilat', Kuadrat: 'Hitung kilat', 'Pangkat 3': 'Hitung kilat', Cerita: 'Soal cerita' };
  Object.assign(ICON, { 'Angka wajib hafal': '📌', 'Rumus penting': '📐', 'Strategi TIU': '🧭', 'Pecahan & persen': '🍕', 'Hitung kilat': '🧮', 'Soal cerita': '🧾' });
  groupDecks(TIU.map(([c, f, b, x]) => [TIU_GROUP[c], f, b, x]), 'TIU rumus', 'r-');
  window.DECKS = decks;

  /* ---------- GAMBAR FIGURAL ---------- */
  function shape(kind, fill) {
    const f = fill === 'full' ? 'currentColor' : 'none';
    let el;
    if (kind === 'circle') el = `<circle cx="28" cy="28" r="18" fill="${f}" stroke="currentColor" stroke-width="3"/>`;
    else if (kind === 'square') el = `<rect x="11" y="11" width="34" height="34" fill="${f}" stroke="currentColor" stroke-width="3"/>`;
    else el = `<polygon points="28,8 48,46 8,46" fill="${f}" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`;
    const dot = fill === 'dot' ? `<circle cx="28" cy="${kind === 'triangle' ? 34 : 28}" r="4.5" fill="currentColor"/>` : '';
    return `<svg class="fig" viewBox="0 0 56 56" width="48" height="48" aria-hidden="true">${el}${dot}</svg>`;
  }
  function matrix(cells) {
    return '<div class="matrix">' + cells.map(c => `<div class="cell">${c ? shape(c[0], c[1]) : '<span class="qmark">?</span>'}</div>`).join('') + '</div>';
  }
  window.FIGS = {
    MATRIX1: matrix([['circle', 'empty'], ['square', 'dot'], ['triangle', 'full'], ['square', 'full'], ['triangle', 'empty'], ['circle', 'dot'], ['triangle', 'dot'], ['circle', 'full'], null]),
    SQ_EMPTY: shape('square', 'empty'), SQ_FULL: shape('square', 'full'), SQ_DOT: shape('square', 'dot'),
    TR_EMPTY: shape('triangle', 'empty'), CI_EMPTY: shape('circle', 'empty')
  };

  /* ---------- GENERATOR HITUNG KILAT ---------- */
  const FRACS = [[1, 8], [3, 8], [5, 8], [1, 6], [5, 6], [1, 4], [3, 4], [1, 5], [2, 5], [1, 20], [1, 25], [1, 40], [1, 16]];
  const fmt = n => n.toLocaleString('id-ID');
  const PCT = [['50', 1, 2, '÷ 2'], ['25', 1, 4, '÷ 4'], ['20', 1, 5, '÷ 5'], ['10', 1, 10, '÷ 10'], ['5', 1, 20, '÷ 20'],
    ['12,5', 1, 8, '÷ 8'], ['33⅓', 1, 3, '÷ 3'], ['16⅔', 1, 6, '÷ 6'], ['2,5', 1, 40, '÷ 40'], ['4', 1, 25, '÷ 25 (= ×4 ÷100)'],
    ['75', 3, 4, '÷ 4 lalu × 3'], ['40', 2, 5, '÷ 5 lalu × 2'], ['60', 3, 5, '÷ 5 lalu × 3'], ['37,5', 3, 8, '÷ 8 lalu × 3'], ['150', 3, 2, 'ditambah setengahnya']];
  const CONV = [['50%', 2], ['25%', 4], ['20%', 5], ['12,5%', 8], ['10%', 10], ['6,25%', 16], ['5%', 20], ['4%', 25], ['2,5%', 40],
    ['33⅓%', 3], ['16⅔%', 6], ['11,1%', 9], ['14,3%', 7], ['8⅓%', 12]];
  /* ---- estimasi: opsi pilihan ganda, cukup bulatkan ---- */
  const fmtE = v => (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toLocaleString('id-ID');
  const wig = (v, lo, hi) => v * (1 + (Math.random() < 0.5 ? -1 : 1) * (lo + Math.random() * (hi - lo)));
  const dec1 = v => Math.round(v * 10) / 10;
  const EST = [
    () => { const a = pick([20, 25, 40, 50, 100, 200, 250, 500]), b = pick([4, 8, 12, 20, 30, 40, 60, 80]);
      const x = dec1(wig(a, 0.005, 0.03)), y = dec1(wig(b, 0.005, 0.03));
      return { q: `${fmtE(x)} × ${fmtE(y)} ≈ …`, x: x * y, hint: `≈ ${a} × ${b} = ${fmtE(a * b)}` }; },
    () => { const [p, d] = pick([[25, 4], [50, 2], [20, 5], [10, 10], [75, 4], [12.5, 8]]), N = d * rand(3, 30) * 10;
      const pp = dec1(wig(p, 0.01, 0.03)), n = Math.round(wig(N, 0.003, 0.02));
      return { q: `${String(pp).replace('.', ',')}% dari ${fmtE(n)} ≈ …`, x: pp * n / 100, hint: `≈ ${String(p).replace('.', ',')}% dari ${fmtE(N)} = ${fmtE(p * N / 100)}` }; },
    () => { const d = pick([8, 12, 20, 25, 40, 50]), q = rand(12, 60);
      const num = Math.round(wig(q * d, 0.005, 0.025)), div = dec1(wig(d, 0.005, 0.03));
      return { q: `${fmtE(num)} ÷ ${fmtE(div)} ≈ …`, x: num / div, hint: `≈ ${fmtE(q * d)} ÷ ${d} = ${q}` }; },
    () => { const [k, f, den] = pick([[0.5, '½', 2], [0.25, '¼', 4], [1 / 3, '⅓', 3], [0.125, '⅛', 8], [0.2, '⅕', 5], [0.75, '¾', 4]]);
      const kk = Math.round(wig(k, 0.003, 0.012) * 1000) / 1000, n = Math.round(wig(den * rand(20, 300), 0.002, 0.01));
      return { q: `${String(kk).replace('.', ',')} × ${fmtE(n)} ≈ …`, x: kk * n, hint: `${String(kk).replace('.', ',')} ≈ ${f} → ${fmtE(n)} × ${f} ≈ ${fmtE(k * n)}` }; },
    () => { const r = [rand(1, 9) * 100, rand(1, 9) * 100, rand(1, 9) * 100], v = r.map(x => x + pick([-3, -2, -1, 1, 2, 3, 4])), sum = v.reduce((a, b) => a + b, 0);
      return { q: `${v.map(fmtE).join(' + ')} ≈ …`, x: sum, near: true, hint: `≈ ${r.map(fmtE).join(' + ')} = ${fmtE(r.reduce((a, b) => a + b, 0))}` }; },
    () => { const n = rand(6, 30), v = n * n + rand(1, Math.max(2, n - 2)) * (Math.random() < 0.5 ? -1 : 1);
      return { q: `√${fmtE(v)} ≈ …`, x: Math.sqrt(v), hint: `≈ √${n * n} = ${n}` }; }
  ];
  function estimasi() {
    const e = pick(EST)(), f = e.near ? [0.9, 0.85, 1.1, 1.15, 1.2] : [0.55, 0.72, 1.35, 1.6, 2.1];
    const fs = shuffleA(f).slice(0, 3);
    const raw = [e.x, ...fs.map(m => e.x * m)].sort((a, b) => a - b);
    return { q: e.q, opts: raw.map(fmtE), ans: raw.indexOf(e.x), a: fmtE(e.x), hint: e.hint };
  }
  function shuffleA(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  window.GEN = {
    estimasi: { grp: 'est', choice: true, label: '🎯 Estimasi', make: estimasi },
    persen: { grp: 'wajib', label: '% dari → bagi', make() { const [p, a, b, h] = pick(PCT), k = rand(3, 40) * pick([1, 1, 10]), n = b * k; return { q: `${p}% dari ${fmt(n)}`, a: a * k, hint: `${p}% = ${h} → ${fmt(a * k)}` }; } },
    konversi: { grp: 'wajib', label: '% = ÷ berapa?', make() { const [p, d] = pick(CONV); return { q: `${p} dari x = x ÷ …`, a: d, hint: `${p} = 1/${d}` }; } },
    pecahan: { grp: 'wajib', label: 'Pecahan → %', make() { const [a, b] = pick(FRACS); const v = Math.round(a / b * 10000) / 100; return { q: `${a}/${b} = …%`, a: v, tol: 0.06, hint: `${String(v).replace('.', ',')}%` }; } },
    tukar: { grp: 'wajib', label: 'Tukar %', make() { const a = pick([4, 8, 12, 16, 24, 28, 32, 36, 44, 48]), b = pick([25, 50]); return { q: `${a}% dari ${b}`, a: a * b / 100, hint: `= ${b}% dari ${a}` }; } },
    kuadrat: { grp: 'wajib', label: 'Kuadrat 11–25', make() { const n = rand(11, 25); return { q: `${n}²`, a: n * n, hint: `${n}² = ${n * n}` }; } },
    akar: { grp: 'wajib', label: '√ dan ∛', make() { if (Math.random() < 0.6) { const n = rand(11, 25); return { q: `√${n * n}`, a: n, hint: `${n}² = ${n * n}` }; } const n = rand(2, 10); return { q: `∛${n ** 3}`, a: n, hint: `${n}³ = ${n ** 3}` }; } },
    pangkat3: { grp: 'wajib', label: 'Pangkat 3 (2–10)', make() { const n = rand(2, 10); return { q: `${n}³`, a: n ** 3, hint: `${n}³ = ${n ** 3}` }; } },
    deret: { grp: 'lain', label: 'Deret', make() { return pick(SEQ)(); } },
  };
  window.GEN.campur = { grp: 'wajib', label: '🎲 Campur hafalan', make() { const k = Object.keys(window.GEN).filter(x => x !== 'campur' && window.GEN[x].grp === 'wajib'); return window.GEN[pick(k)].make(); } };

  const SEQ = [
    () => { const a = rand(2, 40), d = pick([-7, -5, -4, 3, 4, 5, 6, 7, 8, 9, 11, 12]); const s = [0, 1, 2, 3, 4].map(i => a + d * i); return { q: s.join(', ') + ', …', a: a + d * 5, hint: `selalu ${d > 0 ? '+' : ''}${d}` }; },
    () => { let v = rand(1, 15), d = rand(1, 5); const dd = rand(1, 3), s = [v]; for (let i = 0; i < 5; i++) { v += d; s.push(v); d += dd; } const a = s.pop(); return { q: s.join(', ') + ', …', a, hint: `selisih naik ${dd}` }; },
    () => { const a = rand(1, 5), r = pick([2, 3]); const s = [0, 1, 2, 3, 4].map(i => a * r ** i); return { q: s.join(', ') + ', …', a: a * r ** 5, hint: `× ${r}` }; },
    () => { const a = rand(1, 12), d1 = rand(2, 6), b = rand(10, 40), d2 = pick([-3, -2, 2, 3, 4]); const s = []; for (let i = 0; i < 4; i++) { s.push(a + d1 * i, b + d2 * i); } const x = s.pop(); return { q: s.join(', ') + ', …', a: x, hint: `lompat: genap ${d2 > 0 ? '+' : ''}${d2}` }; },
    () => { const s = [rand(1, 5), rand(2, 7)]; while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]); const a = s.pop(); return { q: s.join(', ') + ', …', a, hint: 'jumlah 2 suku sebelumnya' }; },
    () => { let v = rand(2, 9); const p = rand(2, 6), m = pick([2, 3]), s = [v]; for (let i = 0; i < 5; i++) { v = i % 2 === 0 ? v + p : v * m; s.push(v); } const a = s.pop(); return { q: s.join(', ') + ', …', a, hint: `+${p}, ×${m} bergantian` }; },
    () => { const st = rand(1, 6), c = pick([-1, 0, 1, 2]); const s = [0, 1, 2, 3, 4].map(i => (st + i) ** 2 + c); return { q: s.join(', ') + ', …', a: (st + 5) ** 2 + c, hint: `kuadrat${c ? (c > 0 ? ' + ' + c : ' − 1') : ''}` }; }
  ];
})();
