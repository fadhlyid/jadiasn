/* JadiASN — kartu hafalan TWK (klik kartu untuk membalik) */
(function () {
  'use strict';
  const CARDS = [
    // Sejarah
    ['Sejarah', 'BPUPKI dilantik tanggal?', '28 Mei 1945 — ketua dr. K.R.T. Radjiman Wedyodiningrat'],
    ['Sejarah', 'Sidang I BPUPKI (membahas dasar negara)', '29 Mei – 1 Juni 1945'],
    ['Sejarah', 'Sidang II BPUPKI (membahas rancangan UUD)', '10 – 17 Juli 1945'],
    ['Sejarah', 'Urutan penyampai usulan dasar negara di Sidang I BPUPKI', 'Muh. Yamin (29 Mei) → Soepomo (31 Mei) → Soekarno (1 Juni)'],
    ['Sejarah', 'Usulan Soekarno 1 Juni bila diperas menjadi 3 dan 1 sila', 'Trisila: sosio-nasionalisme, sosio-demokrasi, ketuhanan · Ekasila: gotong royong'],
    ['Sejarah', 'Piagam Jakarta dirumuskan oleh … pada tanggal …', 'Panitia Sembilan (ketua Soekarno), 22 Juni 1945'],
    ['Sejarah', 'PPKI dibentuk tanggal? Ketua & wakil?', '7 Agustus 1945 — Ketua Soekarno, Wakil Moh. Hatta'],
    ['Sejarah', 'Hasil sidang PPKI 18 Agustus 1945', 'Mengesahkan UUD 1945, memilih Presiden & Wapres, Presiden dibantu komite nasional (KNIP) sementara'],
    ['Sejarah', 'Hasil sidang PPKI 19 Agustus 1945', 'Membentuk 8 provinsi dan 12 departemen (kementerian)'],
    ['Sejarah', 'Hasil sidang PPKI 22 Agustus 1945', 'Membentuk KNIP, PNI (sebagai partai pelopor), dan BKR'],
    ['Sejarah', 'Sila pertama Piagam Jakarta diubah menjadi "Ketuhanan Yang Maha Esa" — nilai yang ditunjukkan?', 'Mengutamakan persatuan & kesatuan bangsa di atas kepentingan golongan; toleransi'],
    ['Sejarah', 'Budi Utomo berdiri (Hari Kebangkitan Nasional)', '20 Mei 1908'],
    ['Sejarah', 'Sumpah Pemuda (Kongres Pemuda II)', '28 Oktober 1928'],
    ['Sejarah', 'Hari Bela Negara', '19 Desember (mengenang PDRI 1948)'],
    ['Sejarah', 'Hari Lahir Pancasila vs Hari Kesaktian Pancasila', '1 Juni vs 1 Oktober'],
    ['Sejarah', 'Hari Konstitusi', '18 Agustus'],
    ['Sejarah', 'Amandemen UUD 1945 dilakukan … kali, tahun …', '4 kali: 1999, 2000, 2001, 2002'],
    // Pasal
    ['Pasal', 'Pasal 1 ayat (1), (2), (3)', '(1) Negara kesatuan berbentuk republik · (2) Kedaulatan di tangan rakyat, dilaksanakan menurut UUD · (3) Negara hukum'],
    ['Pasal', 'Pasal 2 ayat (1): MPR terdiri atas…', 'Anggota DPR dan anggota DPD yang dipilih melalui pemilu'],
    ['Pasal', 'Pasal 3: wewenang MPR', 'Mengubah & menetapkan UUD, melantik Presiden/Wapres, memberhentikan Presiden/Wapres menurut UUD'],
    ['Pasal', 'Pasal 6A', 'Presiden & Wapres dipilih dalam satu pasangan secara langsung oleh rakyat'],
    ['Pasal', 'Pasal 7', 'Masa jabatan 5 tahun, dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan'],
    ['Pasal', 'Pasal 18', 'Pemerintahan daerah (provinsi, kabupaten, kota)'],
    ['Pasal', 'Pasal 20 ayat (1)', 'DPR memegang kekuasaan membentuk undang-undang'],
    ['Pasal', 'Pasal 22', 'Perppu: dalam hal ihwal kegentingan yang memaksa, Presiden berhak menetapkan Perppu'],
    ['Pasal', 'Pasal 22E', 'Pemilu luber jurdil setiap 5 tahun sekali'],
    ['Pasal', 'Pasal 25A', 'Wilayah NKRI: negara kepulauan berciri Nusantara'],
    ['Pasal', 'Pasal 27 ayat (1), (2), (3)', '(1) Sama di depan hukum & pemerintahan · (2) Pekerjaan & penghidupan layak · (3) Hak & wajib ikut upaya PEMBELAAN negara'],
    ['Pasal', 'Pasal 28A–28J', 'Hak Asasi Manusia · 28J ayat (2): pembatasan HAM ditetapkan dengan undang-undang'],
    ['Pasal', 'Pasal 28E', 'Kebebasan memeluk agama, berserikat, berkumpul, dan mengeluarkan pendapat'],
    ['Pasal', 'Pasal 29 ayat (2)', 'Negara menjamin kemerdekaan tiap penduduk memeluk agama & beribadat'],
    ['Pasal', 'Pasal 30 ayat (1)', 'Hak & wajib ikut serta dalam usaha PERTAHANAN DAN KEAMANAN negara'],
    ['Pasal', 'Pasal 31 ayat (4)', 'Anggaran pendidikan minimal 20% APBN & APBD'],
    ['Pasal', 'Pasal 33 ayat (1) dan (3)', '(1) Perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan · (3) Bumi, air, kekayaan alam dikuasai negara untuk kemakmuran rakyat'],
    ['Pasal', 'Pasal 34 ayat (1)', 'Fakir miskin dan anak terlantar dipelihara oleh negara'],
    ['Pasal', 'Pasal 35, 36, 36A, 36B', 'Bendera Sang Merah Putih · Bahasa Indonesia · Lambang Garuda Pancasila & semboyan Bhinneka Tunggal Ika · Lagu Indonesia Raya'],
    ['Pasal', 'Pasal 37 ayat (5)', 'Bentuk NKRI tidak dapat dilakukan perubahan'],
    // Lembaga
    ['Lembaga', 'Kewenangan Mahkamah Konstitusi (Pasal 24C)', 'Uji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, perselisihan hasil pemilu (+ wajib memutus pendapat DPR soal pelanggaran Presiden/Wapres)'],
    ['Lembaga', 'Jumlah & asal hakim konstitusi', '9 orang: 3 diajukan MA, 3 oleh DPR, 3 oleh Presiden'],
    ['Lembaga', 'Komisi Yudisial (Pasal 24B)', 'Mengusulkan pengangkatan hakim agung & menjaga kehormatan/perilaku hakim'],
    ['Lembaga', 'Badan Pemeriksa Keuangan (Pasal 23E)', 'Memeriksa pengelolaan & tanggung jawab keuangan negara — bebas dan mandiri'],
    ['Lembaga', 'Hierarki peraturan perundang-undangan (UU 12/2011)', 'UUD 1945 → Tap MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota'],
    // Simbol
    ['Simbol', 'Lambang sila 1–5 pada perisai Garuda', 'Bintang · Rantai · Pohon beringin · Kepala banteng · Padi & kapas'],
    ['Simbol', 'Jumlah bulu Garuda: sayap, ekor, pangkal ekor, leher', '17 · 8 · 19 · 45 (= 17-8-1945)'],
    ['Simbol', 'Asal semboyan Bhinneka Tunggal Ika', 'Kitab Sutasoma karya Mpu Tantular (era Majapahit)'],
    ['Simbol', 'Empat Konsensus Kebangsaan', 'Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika'],
    ['Simbol', 'UU tentang Bendera, Bahasa, Lambang Negara, Lagu Kebangsaan', 'UU No. 24 Tahun 2009'],
    // Bela negara & ASN
    ['ASN', '5 nilai dasar bela negara (UU 23/2019)', 'Cinta tanah air · Sadar berbangsa & bernegara · Setia pada Pancasila · Rela berkorban · Kemampuan awal bela negara'],
    ['ASN', 'Nilai dasar ASN "BerAKHLAK"', 'Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif'],
    ['ASN', 'UU ASN terbaru', 'UU No. 20 Tahun 2023 (menggantikan UU 5/2014)'],
    ['ASN', 'Contoh bela negara non-fisik bagi ASN', 'Bekerja jujur, disiplin, profesional, melayani masyarakat dengan baik, menolak korupsi'],
    // Bahasa
    ['Bahasa', 'Ejaan yang berlaku sekarang', 'EYD Edisi V (Ejaan Bahasa Indonesia yang Disempurnakan, 2022)'],
    ['Bahasa', 'Ciri paragraf induktif', 'Gagasan utama di akhir; sering diawali "jadi", "oleh karena itu", "dengan demikian"'],
    ['Bahasa', 'Pemborosan kata yang sering diuji', 'para hadirin, agar supaya, adalah merupakan, sejak dari, demi untuk, banyak + kata ulang'],
    ['Bahasa', 'Baku: apotek/apotik? analisis/analisa? aktivitas/aktifitas?', 'apotek · analisis · aktivitas'],
    ['Bahasa', 'Baku: nasihat/nasehat? risiko/resiko? praktik/praktek?', 'nasihat · risiko · praktik'],
    ['Bahasa', 'Baku: jadwal/jadual? izin/ijin? ijazah/ijasah?', 'jadwal · izin · ijazah'],
    ['Bahasa', 'Baku: kuitansi/kwitansi? sistem/sistim? kualitas/kwalitas?', 'kuitansi · sistem · kualitas'],
    ['Bahasa', 'Baku: hakikat/hakekat? silakan/silahkan? sekadar/sekedar?', 'hakikat · silakan · sekadar'],
    ['Bahasa', 'Baku: mengubah/merubah? telanjur/terlanjur? saksama/seksama?', 'mengubah · telanjur · saksama']
  ];

  let deck = [], idx = 0, flipped = false, cat = 'Semua', onlyUnknown = false;

  function known() { return new Set(Store.get('fcKnown', [])); }
  function key(c) { return c[0] + '|' + c[1]; }

  function build() {
    const k = known();
    deck = shuffle(CARDS.filter(c => (cat === 'Semua' || c[0] === cat) && (!onlyUnknown || !k.has(key(c)))));
    idx = 0; flipped = false;
    show();
  }

  function show() {
    const el = $('#fc');
    const k = known();
    const total = CARDS.filter(c => cat === 'Semua' || c[0] === cat).length;
    const kn = CARDS.filter(c => (cat === 'Semua' || c[0] === cat) && k.has(key(c))).length;
    $('#fcStat').textContent = `Hafal ${kn}/${total} kartu · ${deck.length ? `kartu ${idx + 1}/${deck.length}` : ''}`;
    if (!deck.length) { el.textContent = '🎉 Semua kartu di kategori ini sudah hafal!'; el.classList.remove('back'); return; }
    const c = deck[idx];
    el.innerHTML = flipped ? esc(c[2]) : `<span><span class="tag neutral">${esc(c[0])}</span><br>${esc(c[1])}<br><span class="small muted">(klik untuk lihat jawaban)</span></span>`;
    el.classList.toggle('back', flipped);
  }

  function mark(isKnown) {
    if (!deck.length) return;
    const k = known();
    const kk = key(deck[idx]);
    if (isKnown) k.add(kk); else k.delete(kk);
    Store.set('fcKnown', Array.from(k));
    flipped = false;
    if (onlyUnknown && isKnown) {
      deck.splice(idx, 1); // keluarkan kartu yang sudah hafal dari tumpukan
      if (idx >= deck.length) idx = 0;
    } else {
      idx = (idx + 1) % deck.length;
    }
    show();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (!$('#fc')) return;
    const cats = ['Semua', ...new Set(CARDS.map(c => c[0]))];
    const seg = $('#fcCats');
    cats.forEach(c => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = c;
      if (c === cat) b.classList.add('on');
      b.addEventListener('click', () => { $$('button', seg).forEach(x => x.classList.remove('on')); b.classList.add('on'); cat = c; build(); });
      seg.appendChild(b);
    });
    $('#fc').addEventListener('click', () => { flipped = !flipped; show(); });
    $('#fcYes').addEventListener('click', () => mark(true));
    $('#fcNo').addEventListener('click', () => mark(false));
    $('#fcOnly').addEventListener('change', e => { onlyUnknown = e.target.checked; build(); });
    $('#fcReset').addEventListener('click', () => { if (confirm('Reset status hafalan semua kartu?')) { Store.set('fcKnown', []); build(); } });
    build();
  });
})();
