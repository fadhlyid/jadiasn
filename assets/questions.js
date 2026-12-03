/*
 * Bank soal latihan JadiASN.
 * Skema:
 *   { id, sub: 'twk'|'tiu'|'tkp', topic, q, opts: [5 opsi],
 *     ans: indeks jawaban benar (TWK/TIU),  scores: [skor 1–5 per opsi] (TKP),
 *     trik: penjelasan + trik cepat }
 * Tambah soal sendiri cukup dengan menambah objek baru (id harus unik).
 */
/* Helper gambar figural (SVG) untuk soal penalaran matriks */
window.FIG = (function () {
  function shape(kind, fill) {
    const f = fill === 'full' ? 'currentColor' : 'none';
    let el;
    if (kind === 'circle') el = `<circle cx="28" cy="28" r="18" fill="${f}" stroke="currentColor" stroke-width="3"/>`;
    else if (kind === 'square') el = `<rect x="11" y="11" width="34" height="34" fill="${f}" stroke="currentColor" stroke-width="3"/>`;
    else el = `<polygon points="28,8 48,46 8,46" fill="${f}" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`;
    const dot = fill === 'dot' ? `<circle cx="28" cy="${kind === 'triangle' ? 34 : 28}" r="4.5" fill="currentColor"/>` : '';
    return `<svg class="fig" viewBox="0 0 56 56" width="56" height="56" aria-hidden="true">${el}${dot}</svg>`;
  }
  function matrix(cells) {
    return '<div class="matrix">' + cells.map(c =>
      `<div class="cell">${c ? shape(c[0], c[1]) : '<span class="qmark">?</span>'}</div>`).join('') + '</div>';
  }
  function numMatrix(nums) {
    return '<div class="matrix num">' + nums.map(n =>
      `<div class="cell">${n === '?' ? '<span class="qmark">?</span>' : n}</div>`).join('') + '</div>';
  }
  return { shape, matrix, numMatrix };
})();

window.BANK = [
  /* ======================= TWK ======================= */
  {
    id: 'twk01', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Sejarah Pancasila',
    q: 'Pidato Ir. Soekarno pada sidang BPUPKI tanggal 1 Juni 1945 yang memuat rumusan dasar negara kemudian diperingati sebagai…',
    opts: ['Hari Lahir Pancasila', 'Hari Kesaktian Pancasila', 'Hari Konstitusi', 'Hari Kebangkitan Nasional', 'Hari Sumpah Pemuda'],
    ans: 0,
    trik: 'Hafal pasangan tanggal: 1 Juni = Lahir Pancasila; 1 Oktober = Kesaktian Pancasila; 18 Agustus = Hari Konstitusi; 20 Mei = Kebangkitan Nasional; 28 Oktober = Sumpah Pemuda.'
  },
  {
    id: 'twk02', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Sejarah',
    q: 'Lembaga yang mengesahkan UUD 1945 pada tanggal 18 Agustus 1945 adalah…',
    opts: ['BPUPKI', 'PPKI', 'KNIP', 'Panitia Sembilan', 'MPRS'],
    ans: 1,
    trik: 'BPUPKI = merUmuskan (Usaha). PPKI = mengesahkan (Persiapan Kemerdekaan). Panitia Sembilan = Piagam Jakarta (22 Juni 1945). KNIP dibentuk SETELAH merdeka.'
  },
  {
    id: 'twk03', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: 'Ketentuan "Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara" terdapat dalam UUD 1945…',
    opts: ['Pasal 27 ayat (1)', 'Pasal 27 ayat (3)', 'Pasal 28A', 'Pasal 30 ayat (2)', 'Pasal 31 ayat (1)'],
    ans: 1,
    trik: 'Kata kunci "upaya PEMBELAAN negara" → 27(3). Jangan tertukar dengan 30(1): "usaha PERTAHANAN DAN KEAMANAN negara". 27(1) = sama di depan hukum, 27(2) = pekerjaan layak.'
  },
  {
    id: 'twk04', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Bhinneka Tunggal Ika',
    q: 'Semboyan Bhinneka Tunggal Ika diambil dari kitab…',
    opts: ['Negarakertagama karya Mpu Prapanca', 'Sutasoma karya Mpu Tantular', 'Arjunawiwaha karya Mpu Kanwa', 'Pararaton', 'Bharatayudha karya Mpu Sedah'],
    ans: 1,
    trik: 'Jembatan keledai: "BhinnekA TanTUlar" → Mpu Tantular, kitab Sutasoma, masa Majapahit. Negarakertagama (Prapanca) adalah jebakan paling sering.'
  },
  {
    id: 'twk05', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: 'Pasal UUD 1945 yang menyatakan bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan adalah…',
    opts: ['Pasal 1 ayat (1)', 'Pasal 3 ayat (1)', 'Pasal 37 ayat (1)', 'Pasal 37 ayat (5)', 'Pasal 18 ayat (1)'],
    ans: 3,
    trik: 'Pasal 37 = tata cara perubahan UUD. Ayat terakhirnya (5) = "pengunci" bentuk NKRI. Pasal 1(1) hanya menyebut bentuk negara kesatuan berbentuk republik.'
  },
  {
    id: 'twk06', sub: 'twk', topic: 'Bela Negara',
    q: 'Berikut ini yang BUKAN termasuk nilai dasar bela negara menurut UU No. 23 Tahun 2019 adalah…',
    opts: ['Cinta tanah air', 'Sadar berbangsa dan bernegara', 'Setia pada Pancasila sebagai ideologi negara', 'Rela berkorban untuk bangsa dan negara', 'Wajib mengikuti pendidikan militer'],
    ans: 4,
    trik: 'Soal negatif (BUKAN/KECUALI): cari opsi yang "beda sendiri". 5 nilai dasar: Cinta tanah air, Sadar berbangsa-bernegara, Setia Pancasila, Rela berkorban, Kemampuan awal bela negara. Bela negara ≠ harus militer.'
  },
  {
    id: 'twk07', sub: 'twk', topic: 'Integritas',
    q: 'Seorang pegawai mengetahui rekan satu timnya memanipulasi laporan perjalanan dinas untuk menambah uang harian. Sikap yang paling mencerminkan integritas adalah…',
    opts: ['Membiarkan karena bukan urusannya', 'Menegur secara pribadi dan, bila tetap dilakukan, melaporkannya melalui mekanisme pengaduan resmi', 'Ikut melakukan selama tidak ketahuan', 'Menyebarkannya di media sosial agar rekan tersebut jera', 'Meminta bagian agar tidak melaporkan'],
    ans: 1,
    trik: 'Pola jawaban integritas: TIDAK diam + TIDAK ikut + bertindak sesuai PROSEDUR RESMI. Menyebar di medsos = salah cara (bukan jalur resmi).'
  },
  {
    id: 'twk08', sub: 'twk', topic: 'Nasionalisme',
    q: 'Di tengah maraknya produk impor, sikap yang paling mencerminkan nasionalisme dalam kehidupan sehari-hari adalah…',
    opts: ['Menolak semua bentuk kerja sama ekonomi dengan negara lain', 'Mengutamakan penggunaan produk dalam negeri yang berkualitas dan ikut mempromosikannya', 'Membeli produk impor karena lebih bergengsi', 'Merusak toko yang menjual produk asing', 'Menganggap produk asing selalu lebih buruk'],
    ans: 1,
    trik: 'Nasionalisme yang benar = cinta tanah air TANPA chauvinisme. Opsi yang ekstrem (menolak semua, merusak, merendahkan bangsa lain) pasti salah.'
  },
  {
    id: 'twk09', sub: 'twk', topic: 'Bahasa Indonesia — Kata Baku',
    q: 'Kelompok kata berikut yang semuanya baku adalah…',
    opts: ['aktifitas, analisa, apotik', 'aktivitas, analisis, apotek', 'aktivitas, analisa, apotek', 'aktifitas, analisis, apotik', 'aktivitas, analisis, apotik'],
    ans: 1,
    trik: 'Cukup cek SATU kata yang paling kamu yakini, lalu eliminasi. Mis. "analisis" (baku) → buang opsi A & C. "apotek" (baku) → buang D & E. Selesai dalam 10 detik.'
  },
  {
    id: 'twk10', sub: 'twk', topic: 'Bahasa Indonesia — Kalimat Efektif',
    q: 'Kalimat berikut yang efektif adalah…',
    opts: ['Para hadirin dimohon untuk berdiri.', 'Dia berangkat pagi agar supaya tidak terlambat.', 'Banyak warga-warga yang hadir di balai desa.', 'Semua peserta wajib membawa kartu ujian.', 'Rapat itu adalah merupakan rapat terakhir tahun ini.'],
    ans: 3,
    trik: 'Cari PEMBOROSAN kata: para + hadirin (sudah jamak), agar supaya, banyak + kata ulang, adalah merupakan, sejak dari, demi untuk. Opsi tanpa pemborosan = jawaban.'
  },
  {
    id: 'twk11', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Lambang Negara',
    q: 'Lambang padi dan kapas pada perisai Garuda Pancasila melambangkan sila ke…',
    opts: ['Satu', 'Dua', 'Tiga', 'Empat', 'Lima'],
    ans: 4,
    trik: 'Urutan lambang sila 1–5: Bintang, Rantai, Beringin, Banteng, Padi-Kapas. Jembatan keledai: "BiRa-BeBa-PaKa".'
  },
  {
    id: 'twk12', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Lembaga Negara',
    q: 'Berikut ini merupakan kewenangan Mahkamah Konstitusi menurut Pasal 24C UUD 1945, KECUALI…',
    opts: ['Menguji undang-undang terhadap UUD', 'Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD', 'Memutus pembubaran partai politik', 'Memutus perselisihan tentang hasil pemilihan umum', 'Mengusulkan pengangkatan hakim agung'],
    ans: 4,
    trik: 'MK punya 4 kewenangan + 1 kewajiban (memutus pendapat DPR soal pelanggaran Presiden/Wapres). "Mengusulkan hakim agung" = Komisi Yudisial (Pasal 24B).'
  },
  {
    id: 'twk13', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: 'Menurut Pasal 7 UUD 1945, Presiden dan Wakil Presiden memegang jabatan selama…',
    opts: ['Empat tahun dan dapat dipilih kembali dua kali', 'Lima tahun dan dapat dipilih kembali tanpa batas', 'Lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan', 'Enam tahun untuk satu kali masa jabatan', 'Lima tahun dan dapat dipilih kembali untuk dua kali masa jabatan berikutnya'],
    ans: 2,
    trik: 'Total maksimal 2 periode = 1 periode + "hanya untuk SATU KALI masa jabatan". Opsi yang menyebut "dua kali berikutnya" = jebakan.'
  },
  {
    id: 'twk14', sub: 'twk', topic: 'Nasionalisme — Sejarah',
    q: 'Kongres Pemuda II yang menghasilkan Sumpah Pemuda diselenggarakan pada tahun…',
    opts: ['1908', '1928', '1945', '1922', '1912'],
    ans: 1,
    trik: '1908 Budi Utomo (Kebangkitan Nasional) → 1928 Sumpah Pemuda → 1945 Proklamasi. Selisih 20 tahun lalu 17 tahun.'
  },
  {
    id: 'twk15', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: '"Bumi dan air dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara dan dipergunakan untuk sebesar-besar kemakmuran rakyat." Bunyi tersebut terdapat dalam…',
    opts: ['Pasal 33 ayat (1)', 'Pasal 33 ayat (3)', 'Pasal 34 ayat (1)', 'Pasal 31 ayat (4)', 'Pasal 28H ayat (1)'],
    ans: 1,
    trik: 'Pasal 33 = ekonomi. Ayat (1) asas kekeluargaan, (2) cabang produksi penting dikuasai negara, (3) bumi-air-kekayaan alam. Pasal 34 = fakir miskin & jaminan sosial.'
  },
  {
    id: 'twk16', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: 'Pasal 31 ayat (4) UUD 1945 mengamanatkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya … dari APBN serta APBD.',
    opts: ['10%', '15%', '20%', '25%', '30%'],
    ans: 2,
    trik: 'Pendidikan = 20% → ingat "31(4) = 20". Pasal 31 seluruhnya tentang pendidikan.'
  },
  {
    id: 'twk17', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — Nilai Pancasila',
    q: 'Perubahan rumusan sila pertama dalam Piagam Jakarta menjadi "Ketuhanan Yang Maha Esa" pada 18 Agustus 1945 menunjukkan sikap para pendiri bangsa yang…',
    opts: ['Mengutamakan kepentingan golongan mayoritas', 'Mengutamakan persatuan dan kesatuan bangsa di atas kepentingan golongan', 'Menolak nilai-nilai agama dalam bernegara', 'Tunduk pada tekanan pemerintah pendudukan', 'Mengedepankan kemenangan politik kelompok tertentu'],
    ans: 1,
    trik: 'Soal "nilai/makna sejarah" hampir selalu jawabannya PERSATUAN, TOLERANSI, atau RELA BERKORBAN. Opsi bernada negatif langsung coret.'
  },
  {
    id: 'twk18', sub: 'twk', topic: 'Bela Negara',
    q: 'Contoh bela negara non-fisik yang paling tepat bagi seorang ASN adalah…',
    opts: ['Mengikuti latihan menembak di lapangan militer', 'Bekerja jujur, disiplin, dan memberikan pelayanan terbaik kepada masyarakat', 'Menghindari tugas yang tidak diawasi atasan', 'Mengikuti demonstrasi anarkis menolak kebijakan', 'Mendahulukan layanan untuk kerabat sendiri'],
    ans: 1,
    trik: 'Bela negara non-fisik = berprestasi & berkontribusi sesuai profesi. Untuk ASN → kerja jujur, disiplin, melayani.'
  },
  {
    id: 'twk19', sub: 'twk', topic: 'Integritas — Nilai ASN',
    q: 'Dalam akronim nilai dasar ASN "BerAKHLAK", huruf A kedua (setelah huruf L) merupakan singkatan dari…',
    opts: ['Akuntabel', 'Aspiratif', 'Adaptif', 'Amanah', 'Aktif'],
    ans: 2,
    trik: 'BerAKHLAK = Berorientasi pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. A pertama Akuntabel, A kedua Adaptif.'
  },
  {
    id: 'twk20', sub: 'twk', topic: 'Bahasa Indonesia — Ide Pokok',
    q: 'Sampah plastik membutuhkan waktu ratusan tahun untuk terurai. Selama proses itu, plastik pecah menjadi mikroplastik yang mencemari tanah dan air. Mikroplastik bahkan telah ditemukan di dalam tubuh ikan yang dikonsumsi manusia. Oleh karena itu, pengurangan penggunaan plastik sekali pakai menjadi hal yang mendesak.\n\nIde pokok paragraf tersebut adalah…',
    opts: ['Plastik terurai dalam ratusan tahun', 'Mikroplastik ditemukan dalam tubuh ikan', 'Pengurangan plastik sekali pakai mendesak dilakukan', 'Mikroplastik mencemari tanah dan air', 'Manusia mengonsumsi ikan yang tercemar'],
    ans: 2,
    trik: 'Jangan baca semua! Lihat kalimat pertama & terakhir. Ada "Oleh karena itu / Jadi / Dengan demikian" → paragraf induktif → ide pokok di kalimat TERAKHIR.'
  },
  {
    id: 'twk21', sub: 'twk', topic: 'Empat Konsensus Kebangsaan — UUD 1945',
    q: 'Ketentuan "Negara Indonesia adalah negara hukum" terdapat dalam UUD 1945…',
    opts: ['Pasal 1 ayat (1)', 'Pasal 1 ayat (2)', 'Pasal 1 ayat (3)', 'Pasal 27 ayat (1)', 'Pasal 28D ayat (1)'],
    ans: 2,
    trik: 'Pasal 1: (1) Negara kesatuan berbentuk republik, (2) Kedaulatan di tangan rakyat, (3) Negara hukum. Urutan: Bentuk → Kedaulatan → Hukum ("BeKaH").'
  },

  /* ======================= TIU ======================= */
  {
    id: 'tiu30', sub: 'tiu', topic: 'Verbal — Penalaran Induktif (BARU 2026)',
    q: 'Hasil pengamatan:\n• Di 12 kelurahan yang menerapkan antrean daring, rata-rata waktu tunggu warga turun 35–45%.\n• Kelurahan-kelurahan tersebut berbeda jumlah penduduk dan tingkat pendidikannya.\n• Di kelurahan yang belum menerapkan antrean daring, waktu tunggu relatif tidak berubah.\n\nSimpulan yang paling mungkin benar adalah…',
    opts: ['Antrean daring pasti menghapus antrean di semua instansi pemerintah', 'Antrean daring cenderung menurunkan waktu tunggu layanan di kelurahan', 'Warga berpendidikan tinggi lebih menyukai antrean daring', 'Kelurahan tanpa antrean daring memiliki pegawai yang malas', 'Waktu tunggu warga tidak dipengaruhi oleh sistem antrean'],
    ans: 1,
    trik: 'Induktif = dari banyak kasus → simpulan umum yang PALING MUNGKIN. Pilih yang sesuai data & berhati-hati ("cenderung", "kemungkinan besar"). Coret yang MUTLAK (pasti/semua/selalu), yang MELAMPAUI data, atau yang BERTENTANGAN dengan data.'
  },
  {
    id: 'tiu31', sub: 'tiu', topic: 'Verbal — Penalaran Induktif (BARU 2026)',
    q: 'Fakta:\n• Besi memuai ketika dipanaskan.\n• Tembaga memuai ketika dipanaskan.\n• Aluminium memuai ketika dipanaskan.\n• Besi, tembaga, dan aluminium adalah logam.\n\nGeneralisasi yang paling tepat adalah…',
    opts: ['Semua benda memuai jika dipanaskan', 'Logam pada umumnya memuai jika dipanaskan', 'Hanya logam yang memuai jika dipanaskan', 'Tembaga memuai lebih cepat daripada besi', 'Logam akan mencair jika dipanaskan'],
    ans: 1,
    trik: 'Generalisasi hanya boleh seluas KELOMPOK yang diamati (logam). Jebakan: diperluas ("semua benda"), dipersempit dengan "hanya", atau menambah info yang tidak ada di data (lebih cepat, mencair).'
  },
  {
    id: 'tiu32', sub: 'tiu', topic: 'Verbal — Penalaran Induktif (BARU 2026)',
    q: 'Seorang peneliti menyimpulkan: "Peserta yang belajar dengan aplikasi X memperoleh nilai SKD lebih tinggi, jadi aplikasi X meningkatkan nilai SKD."\n\nFakta mana yang paling MELEMAHKAN simpulan tersebut?',
    opts: ['Aplikasi X dapat diunduh secara gratis', 'Sebelum memakai aplikasi, pengguna aplikasi X rata-rata sudah belajar dua kali lebih lama daripada yang tidak memakainya', 'Aplikasi X memiliki ribuan soal latihan', 'Sebagian pengguna aplikasi X memberikan ulasan positif', 'Aplikasi X tersedia di ponsel dan komputer'],
    ans: 1,
    trik: 'Untuk MELEMAHKAN klaim sebab-akibat, cari FAKTOR LAIN yang bisa menjelaskan hasil yang sama (variabel pengganggu). Opsi netral/tidak relevan langsung coret. Untuk MENGUATKAN, cari fakta yang menutup penjelasan alternatif.'
  },
  {
    id: 'tiu33', sub: 'tiu', topic: 'Verbal — Penalaran Induktif (BARU 2026)',
    q: 'Survei di sebuah kantor: 80% pegawai yang mengikuti pelatihan digital menyelesaikan laporan lebih cepat, 20% sisanya tidak menunjukkan perubahan, dan tidak ada pegawai yang menjadi lebih lambat.\n\nPernyataan yang PALING TIDAK didukung data adalah…',
    opts: ['Pelatihan digital cenderung mempercepat penyelesaian laporan', 'Pelatihan digital tidak memperlambat kinerja pegawai', 'Sebagian peserta pelatihan tidak mengalami percepatan', 'Semua pegawai yang mengikuti pelatihan bekerja lebih cepat', 'Mayoritas peserta pelatihan menyelesaikan laporan lebih cepat'],
    ans: 3,
    trik: 'Soal "paling tidak didukung": cari kata MUTLAK ("semua") yang bertabrakan dengan PENGECUALIAN di data (20% tidak berubah). Ketemu dalam 15 detik tanpa membaca ulang.'
  },
  {
    id: 'tiu34', sub: 'tiu', topic: 'Figural — Penalaran Matriks (BARU 2026)',
    q: 'Tentukan gambar yang tepat untuk mengisi tanda tanya pada matriks berikut.',
    qhtml: window.FIG.matrix([['circle', 'empty'], ['square', 'dot'], ['triangle', 'full'], ['square', 'full'], ['triangle', 'empty'], ['circle', 'dot'], ['triangle', 'dot'], ['circle', 'full'], null]),
    optsHtml: true,
    opts: [window.FIG.shape('square', 'empty'), window.FIG.shape('square', 'full'), window.FIG.shape('triangle', 'empty'), window.FIG.shape('circle', 'empty'), window.FIG.shape('square', 'dot')],
    ans: 0,
    trik: 'Pola "Sudoku": setiap baris & kolom memuat tiap BENTUK (lingkaran/persegi/segitiga) dan tiap ISIAN (kosong/titik/penuh) tepat satu kali. Cek SATU atribut per kali: bentuk yang hilang di baris 3 = persegi; isian yang hilang = kosong → persegi kosong.'
  },
  {
    id: 'tiu35', sub: 'tiu', topic: 'Figural/Numerik — Penalaran Matriks (BARU 2026)',
    q: 'Tentukan bilangan yang tepat untuk mengisi tanda tanya pada matriks berikut.',
    qhtml: window.FIG.numMatrix([2, 5, 11, 3, 7, 15, 4, 9, '?']),
    opts: ['17', '18', '19', '20', '21'],
    ans: 2,
    trik: 'Urutan cek matriks: BARIS → KOLOM → DIAGONAL. Baris: tiap angka = sebelumnya × 2 + 1 (2→5→11, 3→7→15) → 4→9→19.'
  },
  {
    id: 'tiu36', sub: 'tiu', topic: 'Numerik — Perbandingan Kuantitatif 3 Data (BARU 2026)',
    q: 'P = 3/8\nQ = 0,4\nR = 35%\n\nHubungan yang benar adalah…',
    opts: ['P > Q > R', 'Q > P > R', 'Q > R > P', 'R > P > Q', 'P = Q > R'],
    ans: 1,
    trik: 'Samakan bentuk ke desimal pakai hafalan: 3/8 = 0,375; 35% = 0,35. Jadi 0,4 > 0,375 > 0,35 → Q > P > R. Hafal tabel pecahan-persen di halaman Hitung Cepat!'
  },
  {
    id: 'tiu08', sub: 'tiu', topic: 'Logika — Silogisme',
    q: 'Semua pegawai kantor X wajib mengikuti apel pagi.\nSebagian pegawai kantor X adalah lulusan teknik.\n\nKesimpulan yang tepat adalah…',
    opts: ['Semua lulusan teknik wajib mengikuti apel pagi', 'Sebagian lulusan teknik wajib mengikuti apel pagi', 'Semua yang mengikuti apel pagi adalah lulusan teknik', 'Sebagian pegawai kantor X tidak wajib apel pagi', 'Tidak dapat ditarik kesimpulan'],
    ans: 1,
    trik: 'Aturan: jika salah satu premis "SEBAGIAN", kesimpulan juga "sebagian". Jadi langsung buang opsi yang diawali "Semua".'
  },
  {
    id: 'tiu09', sub: 'tiu', topic: 'Logika — Modus Tollens',
    q: 'Jika hujan, maka jalan basah.\nJalan tidak basah.\n\nKesimpulannya…',
    opts: ['Hujan', 'Tidak hujan', 'Jalan basah', 'Mungkin hujan', 'Tidak dapat disimpulkan'],
    ans: 1,
    trik: 'p → q, ~q ∴ ~p (modus tollens). Hafal: "belakang dinegasi → depan dinegasi".'
  },
  {
    id: 'tiu10', sub: 'tiu', topic: 'Logika — Negasi',
    q: 'Negasi dari pernyataan "Semua peserta lulus ujian" adalah…',
    opts: ['Semua peserta tidak lulus ujian', 'Tidak ada peserta yang lulus ujian', 'Ada peserta yang tidak lulus ujian', 'Sebagian peserta lulus ujian', 'Semua peserta gagal'],
    ans: 2,
    trik: 'Negasi "Semua A adalah B" = "Ada/Beberapa A yang BUKAN B". Negasi "Ada A yang B" = "Semua A bukan B".'
  },
  {
    id: 'tiu11', sub: 'tiu', topic: 'Logika — Ekuivalensi',
    q: 'Pernyataan yang setara dengan "Jika Andi rajin, maka Andi lulus" adalah…',
    opts: ['Jika Andi lulus, maka Andi rajin', 'Jika Andi tidak rajin, maka Andi tidak lulus', 'Jika Andi tidak lulus, maka Andi tidak rajin', 'Andi rajin dan Andi tidak lulus', 'Andi rajin atau Andi lulus'],
    ans: 2,
    trik: 'p → q ≡ ~q → ~p (kontraposisi: dibalik + dinegasi) ≡ ~p ∨ q. Opsi A (konvers) & B (invers) = jebakan klasik. Opsi D = negasinya.'
  },
  {
    id: 'tiu12', sub: 'tiu', topic: 'Logika — Analitis (Posisi)',
    q: 'Lima orang (A, B, C, D, E) duduk berjajar dari kiri ke kanan. A duduk paling kiri. C duduk tepat di tengah. B duduk tepat di sebelah kanan C. D tidak duduk di samping A.\n\nSiapa yang duduk tepat di sebelah A?',
    opts: ['B', 'C', 'D', 'E', 'Tidak dapat ditentukan'],
    ans: 3,
    trik: 'Gambar 5 kotak: _ _ _ _ _. Isi yang PASTI dulu: A=1, C=3, B=4. Sisa kursi 2 & 5 untuk D/E. D tidak boleh di 2 → D=5, E=2.'
  },
  {
    id: 'tiu13', sub: 'tiu', topic: 'Logika — Analitis (Urutan)',
    q: 'Nilai Rina lebih tinggi dari Sari. Nilai Tono lebih rendah dari Sari tetapi lebih tinggi dari Udin. Nilai Vina lebih tinggi dari Rina.\n\nSiapa yang nilainya tertinggi kedua?',
    opts: ['Vina', 'Rina', 'Sari', 'Tono', 'Udin'],
    ans: 1,
    trik: 'Tulis dengan tanda >: R > S, S > T > U, V > R → V > R > S > T > U. Jangan dibayangkan, TULIS.'
  },
  {
    id: 'tiu14', sub: 'tiu', topic: 'Numerik — Deret',
    q: '2, 5, 10, 17, 26, …',
    opts: ['35', '36', '37', '38', '39'],
    ans: 2,
    trik: 'Selisih: 3, 5, 7, 9 → berikutnya 11 → 26 + 11 = 37. (Atau pola n² + 1: 1+1, 4+1, 9+1, … 36+1.)'
  },
  {
    id: 'tiu15', sub: 'tiu', topic: 'Numerik — Deret Lompat',
    q: '3, 10, 6, 15, 12, 20, 24, …',
    opts: ['25', '30', '48', '26', '28'],
    ans: 0,
    trik: 'Deret naik-turun = curigai DUA deret selang-seling. Posisi ganjil: 3, 6, 12, 24 (×2). Posisi genap: 10, 15, 20, … (+5) → 25.'
  },
  {
    id: 'tiu16', sub: 'tiu', topic: 'Numerik — Deret',
    q: '4, 7, 11, 18, 29, …',
    opts: ['40', '45', '47', '49', '51'],
    ans: 2,
    trik: 'Suku = jumlah dua suku sebelumnya (pola Fibonacci): 18 + 29 = 47. Tanda: selisihnya (3, 4, 7, 11) mengulang deretnya sendiri.'
  },
  {
    id: 'tiu17', sub: 'tiu', topic: 'Numerik — Hitung Cepat',
    q: '25% dari 48 + 48% dari 25 = …',
    opts: ['12', '18', '24', '36', '48'],
    ans: 2,
    trik: 'x% dari y = y% dari x. Jadi 48% dari 25 = 25% dari 48 = 12. Total 12 + 12 = 24 tanpa coretan.'
  },
  {
    id: 'tiu18', sub: 'tiu', topic: 'Numerik — Hitung Cepat',
    q: '0,125 × 64 + 0,25 × 32 = …',
    opts: ['12', '14', '16', '18', '24'],
    ans: 2,
    trik: 'Ubah desimal ke pecahan: 0,125 = 1/8 dan 0,25 = 1/4. Jadi 64/8 + 32/4 = 8 + 8 = 16.'
  },
  {
    id: 'tiu19', sub: 'tiu', topic: 'Numerik — Hitung Cepat',
    q: '47 × 43 = …',
    opts: ['2011', '2021', '2031', '2001', '1921'],
    ans: 1,
    trik: 'Puluhan sama (4) & satuan berjumlah 10 (7+3): depan = 4 × 5 = 20, belakang = 7 × 3 = 21 → 2021.'
  },
  {
    id: 'tiu20', sub: 'tiu', topic: 'Numerik — Hitung Cepat',
    q: '98 × 97 = …',
    opts: ['9406', '9506', '9516', '9606', '9496'],
    ans: 1,
    trik: 'Dekat 100: kurangnya 2 dan 3. Depan = 98 − 3 = 95, belakang = 2 × 3 = 06 → 9506. Cek kilat angka satuan: 8 × 7 = 56 → hasil harus berakhiran 6 (semua opsi berakhiran 6, jadi pakai trik dekat-100).'
  },
  {
    id: 'tiu21', sub: 'tiu', topic: 'Numerik — Soal Cerita (Kerja)',
    q: 'Sebuah pekerjaan dapat diselesaikan A dalam 6 hari dan oleh B dalam 12 hari. Jika dikerjakan bersama, pekerjaan selesai dalam … hari.',
    opts: ['3', '4', '5', '6', '9'],
    ans: 1,
    trik: 'Rumus kilat dua orang: (a × b) / (a + b) = 72 / 18 = 4. Logika eliminasi: hasil bersama pasti < waktu tercepat (6) → buang 6 & 9.'
  },
  {
    id: 'tiu22', sub: 'tiu', topic: 'Numerik — Soal Cerita (Kecepatan)',
    q: 'Budi pergi ke kota dengan kecepatan 60 km/jam dan pulang melalui jalan yang sama dengan kecepatan 40 km/jam. Kecepatan rata-rata perjalanan pergi-pulang adalah … km/jam.',
    opts: ['45', '48', '50', '52', '55'],
    ans: 1,
    trik: 'JEBAKAN: bukan 50! Rata-rata kecepatan jarak sama = 2·v1·v2/(v1+v2) = 4800/100 = 48.'
  },
  {
    id: 'tiu23', sub: 'tiu', topic: 'Numerik — Diskon',
    q: 'Harga sebuah baju Rp200.000 mendapat diskon 20% + 10%. Harga yang harus dibayar adalah…',
    opts: ['Rp140.000', 'Rp144.000', 'Rp150.000', 'Rp156.000', 'Rp160.000'],
    ans: 1,
    trik: 'Diskon bertingkat ≠ dijumlah. Total diskon = 20 + 10 − (20×10/100) = 28% → 200.000 × 0,72 = 144.000.'
  },
  {
    id: 'tiu24', sub: 'tiu', topic: 'Numerik — Perbandingan',
    q: 'Perbandingan uang A dan B adalah 3 : 5. Jika selisih uang mereka Rp40.000, jumlah uang mereka adalah…',
    opts: ['Rp100.000', 'Rp120.000', 'Rp160.000', 'Rp200.000', 'Rp240.000'],
    ans: 2,
    trik: 'Selisih = 5 − 3 = 2 bagian = 40.000 → 1 bagian = 20.000. Jumlah = 8 bagian = 160.000.'
  },
  {
    id: 'tiu25', sub: 'tiu', topic: 'Numerik — Rata-rata',
    q: 'Rata-rata nilai 9 siswa adalah 70. Setelah seorang siswa baru bergabung, rata-ratanya menjadi 72. Nilai siswa baru tersebut adalah…',
    opts: ['80', '85', '88', '90', '92'],
    ans: 3,
    trik: 'Siswa baru "menyumbang" kenaikan 2 poin ke 10 orang: nilai baru = rata-rata baru + (n lama × kenaikan) = 72 + 9 × 2 = 90.'
  },
  {
    id: 'tiu26', sub: 'tiu', topic: 'Numerik — Perbandingan Kuantitatif',
    q: 'x = 15% dari 80\ny = 80% dari 15\n\nHubungan x dan y yang benar adalah…',
    opts: ['x > y', 'x < y', 'x = y', '2x = y', 'Tidak dapat ditentukan'],
    ans: 2,
    trik: 'Tidak perlu menghitung: a% dari b SELALU sama dengan b% dari a → x = y.'
  },
  {
    id: 'tiu27', sub: 'tiu', topic: 'Numerik — Soal Cerita (Umur)',
    q: 'Umur ayah sekarang 3 kali umur anaknya. Sepuluh tahun lagi, umur ayah 2 kali umur anaknya. Umur anak sekarang adalah … tahun.',
    opts: ['8', '10', '12', '15', '20'],
    ans: 1,
    trik: 'Substitusi opsi (lebih cepat dari aljabar): coba 10 → ayah 30; 10 tahun lagi 20 & 40 → 40 = 2 × 20 ✔.'
  },
  {
    id: 'tiu28', sub: 'tiu', topic: 'Numerik — Untung Rugi',
    q: 'Seorang pedagang membeli barang seharga Rp80.000 dan menjualnya Rp100.000. Persentase keuntungannya adalah…',
    opts: ['20%', '22,5%', '25%', '30%', '80%'],
    ans: 2,
    trik: 'Persentase untung/rugi SELALU dibagi HARGA BELI: 20.000 / 80.000 = 1/4 = 25%. Opsi 20% = jebakan (dibagi harga jual).'
  },

  /* ======================= TKP ======================= */
  {
    id: 'tkp01', sub: 'tkp', topic: 'Pelayanan Publik',
    q: 'Anda bertugas di loket pelayanan. Menjelang jam tutup, seorang warga lansia datang dengan berkas yang belum lengkap dan tampak kebingungan. Sikap Anda…',
    opts: ['Menolak melayani karena jam pelayanan hampir berakhir dan berkasnya belum memenuhi persyaratan', 'Meminta rekan lain yang melayaninya karena Anda sudah lelah', 'Memintanya kembali besok pagi dengan membawa seluruh berkas yang sudah dilengkapi sesuai daftar persyaratan', 'Menjelaskan kekurangan berkas dan memintanya melengkapi', 'Menjelaskan kekurangannya dengan sabar dan memproses bagian yang sudah bisa diproses'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Skor 5 = melayani + memberi SOLUSI KONKRET + tetap sesuai aturan. Menolak/melempar ke orang lain = skor rendah.'
  },
  {
    id: 'tkp02', sub: 'tkp', topic: 'Jejaring Kerja',
    q: 'Anda pegawai baru dan ditugaskan dalam proyek lintas unit. Anda belum mengenal anggota tim dari unit lain. Sikap Anda…',
    opts: ['Mengerjakan bagian sendiri karena pembagian tugas sudah jelas sehingga tidak perlu banyak berkoordinasi', 'Menunggu anggota tim lain menghubungi Anda', 'Berkomunikasi dengan anggota tim lain hanya ketika ada kebutuhan pekerjaan yang mendesak', 'Memperkenalkan diri kepada seluruh anggota tim saat rapat pertama nanti diselenggarakan', 'Proaktif berkenalan dan mengajak koordinasi awal pembagian tugas'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Jejaring kerja: skor 5 = PROAKTIF membangun relasi + mengarah ke KOLABORASI kerja. "Menunggu" = pasif = skor rendah.'
  },
  {
    id: 'tkp03', sub: 'tkp', topic: 'Sosial Budaya',
    q: 'Anda ditempatkan di daerah dengan budaya yang sangat berbeda dari daerah asal Anda. Sikap Anda…',
    opts: ['Mengajukan mutasi kembali ke daerah asal', 'Bergaul dengan sesama pendatang agar tetap nyaman', 'Menghormati budaya setempat namun tetap menjaga jarak', 'Berusaha beradaptasi perlahan seiring waktu', 'Mempelajari adat setempat, menghormati kebiasaan warga, dan aktif berbaur dalam kegiatan masyarakat'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Sosial budaya: skor 5 = ADAPTIF + MENGHARGAI + AKTIF BERBAUR. Menghindar / eksklusif = skor rendah.'
  },
  {
    id: 'tkp04', sub: 'tkp', topic: 'Adaptasi terhadap Perkembangan TIK',
    q: 'Kantor Anda menerapkan aplikasi persuratan elektronik baru, padahal Anda sudah terbiasa dengan sistem manual. Sikap Anda…',
    opts: ['Tetap memakai cara manual karena lebih praktis', 'Meminta rekan yang sudah paham untuk mengerjakan bagian persuratan elektronik Anda sementara Anda mengerjakan tugas lain', 'Mempelajarinya apabila sudah ada instruksi resmi dari atasan untuk menggunakan aplikasi tersebut', 'Mempelajarinya sesuai kebutuhan pekerjaan', 'Antusias mempelajarinya dan membantu rekan yang kesulitan'],
    scores: [1, 2, 3, 4, 5],
    trik: 'TIK: skor 5 = ANTUSIAS belajar + memanfaatkan untuk kerja + BERBAGI ke rekan. Menolak teknologi = skor 1.'
  },
  {
    id: 'tkp05', sub: 'tkp', topic: 'Profesionalisme',
    q: 'Atasan memberi tugas mendesak dengan tenggat besok, padahal Anda sedang menyelesaikan pekerjaan lain yang juga penting. Sikap Anda…',
    opts: ['Menolak tugas baru karena pekerjaan yang ada saat ini juga penting dan belum selesai dikerjakan', 'Meminta tugas itu dialihkan ke rekan lain', 'Mengerjakan tugas baru dan menunda pekerjaan lama', 'Lembur sendirian sampai larut malam agar kedua tugas selesai tanpa perlu merepotkan siapa pun', 'Menyusun prioritas, berkomunikasi dengan atasan, lalu menuntaskan keduanya'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Profesionalisme: skor 5 = menerima tanggung jawab + MANAJEMEN PRIORITAS + KOMUNIKASI. Menolak/melempar = rendah.'
  },
  {
    id: 'tkp06', sub: 'tkp', topic: 'Anti Radikalisme',
    q: 'Di grup percakapan kantor, seorang rekan membagikan konten yang mengajak membenci kelompok agama tertentu dan menolak Pancasila. Sikap Anda…',
    opts: ['Membiarkan saja karena itu bukan urusan Anda', 'Tidak menanggapi dan keluar dari grup percakapan tersebut agar tidak ikut terseret dalam masalah yang mungkin timbul', 'Melaporkannya ke admin grup tanpa mengonfirmasi', 'Menegur rekan tersebut secara pribadi', 'Meluruskan bahwa konten itu bertentangan dengan Pancasila dan melaporkannya bila berlanjut'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Anti radikalisme: skor 5 = TEGAS menolak + MELURUSKAN + JALUR RESMI. Diam/membiarkan = skor 1.'
  },
  {
    id: 'tkp07', sub: 'tkp', topic: 'Pelayanan Publik',
    q: 'Seorang warga marah-marah di kantor karena layanannya lambat, padahal keterlambatan disebabkan gangguan sistem. Sikap Anda…',
    opts: ['Menegaskan bahwa keterlambatan itu bukan kesalahan Anda', 'Meminta petugas keamanan menenangkan warga tersebut supaya antrean lain tidak terganggu dan suasana kantor kembali kondusif', 'Menjelaskan bahwa keterlambatan terjadi karena gangguan sistem', 'Meminta maaf dan meminta warga menunggu', 'Mendengarkan dengan tenang, meminta maaf, dan memberi alternatif penyelesaian'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Pola komplain: DENGAR → MAAF → JELASKAN → SOLUSI. Opsi yang memuat keempatnya = skor 5. Defensif = skor 1.'
  },
  {
    id: 'tkp08', sub: 'tkp', topic: 'Profesionalisme — Konflik Kepentingan',
    q: 'Anda menjadi panitia seleksi penyedia barang. Salah satu peserta adalah perusahaan milik saudara Anda. Sikap Anda…',
    opts: ['Membantu saudara agar lolos karena kualitasnya memang bagus', 'Menilai perusahaan saudara dengan lebih ketat', 'Tetap menilai secara objektif tanpa memberi tahu siapa pun', 'Menghindari komunikasi dengan saudara selama seleksi', 'Menyampaikan adanya konflik kepentingan kepada atasan dan tidak ikut menilai peserta tersebut'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Konflik kepentingan → skor 5 selalu: TERBUKA/LAPOR + MUNDUR dari penilaian. "Objektif tapi diam-diam" tetap bukan yang terbaik.'
  },
  {
    id: 'tkp09', sub: 'tkp', topic: 'Jejaring Kerja',
    q: 'Unit lain meminta data dari unit Anda untuk kegiatan bersama, sementara atasan Anda sedang dinas luar. Data tersebut bukan data rahasia. Sikap Anda…',
    opts: ['Menolak karena bukan wewenang Anda', 'Meminta unit tersebut menunggu sampai atasan kembali dari dinas luar agar keputusan diambil langsung oleh atasan', 'Memberikan data tanpa pencatatan', 'Menghubungi atasan untuk meminta izin terlebih dahulu sebelum memberikan data yang diminta', 'Memberikan data sesuai prosedur, mencatat, dan melaporkannya'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Kata kunci skor 5: "SESUAI PROSEDUR" + tindakan tuntas + akuntabel (dicatat & dilaporkan). Menunda kolaborasi = skor rendah.'
  },
  {
    id: 'tkp10', sub: 'tkp', topic: 'Sosial Budaya',
    q: 'Rekan kerja Anda yang berbeda agama sedang menjalankan ibadah puasa ketika tim mengadakan makan siang bersama. Sikap Anda…',
    opts: ['Tetap mengajaknya ikut makan siang karena kebersamaan tim sangat penting untuk menjaga keakraban', 'Makan siang seperti biasa tanpa memedulikannya', 'Bertanya apakah ia keberatan jika Anda makan di dekatnya', 'Makan di tempat terpisah agar tidak mengganggunya', 'Mengusulkan kegiatan tim disesuaikan agar ia tetap bisa ikut'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Toleransi skor 5 = menghormati + INKLUSIF (tetap melibatkan). Memaksa = skor 1.'
  },
  {
    id: 'tkp11', sub: 'tkp', topic: 'Adaptasi terhadap Perkembangan TIK',
    q: 'Anda menerima email yang mengatasnamakan bagian TI dan meminta kata sandi akun kantor Anda segera. Sikap Anda…',
    opts: ['Memberikan kata sandi karena berasal dari bagian TI', 'Membalas email untuk menanyakan identitas pengirim dan alasan permintaan kata sandi sebelum memberikannya', 'Mengabaikan dan menghapus email tersebut', 'Tidak membalas dan menanyakannya ke bagian TI', 'Tidak memberikannya, memverifikasi ke bagian TI, dan melaporkannya sebagai phishing'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Keamanan data: skor 5 = TIDAK memberi + VERIFIKASI kanal resmi + LAPOR (melindungi orang lain juga).'
  },
  {
    id: 'tkp12', sub: 'tkp', topic: 'Profesionalisme',
    q: 'Anda menyadari ada kesalahan data dalam laporan yang sudah Anda serahkan kepada atasan. Sikap Anda…',
    opts: ['Membiarkan karena kesalahannya kecil', 'Menunggu sampai atasan menyadarinya', 'Memperbaiki laporan dan menyerahkannya ulang', 'Memberi tahu atasan dan menunggu instruksinya', 'Segera memberi tahu atasan, mengakui kesalahan, dan menyerahkan laporan yang sudah diperbaiki'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Skor 5 = JUJUR mengakui + SEGERA + sudah membawa PERBAIKAN. "Menunggu instruksi" kalah dari langsung membawa solusi.'
  },
  {
    id: 'tkp13', sub: 'tkp', topic: 'Anti Radikalisme — Hoaks',
    q: 'Anda menerima pesan berantai berisi informasi provokatif tentang kebijakan pemerintah yang belum jelas sumbernya. Sikap Anda…',
    opts: ['Langsung meneruskannya karena informasinya penting', 'Meneruskannya ke grup lain dengan catatan bahwa informasi tersebut belum tentu benar agar orang lain tetap waspada', 'Tidak menyebarkannya', 'Memeriksa kebenarannya sebelum memutuskan untuk membagikan', 'Mengecek sumber resmi, tidak menyebarkan, dan mengingatkan pengirim'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Hoaks: skor 5 = CEK sumber resmi + STOP penyebaran + EDUKASI pengirim. Meneruskan (dengan catatan apa pun) tetap menyebarkan.'
  },
  {
    id: 'tkp14', sub: 'tkp', topic: 'Pelayanan Publik — Integritas',
    q: 'Seorang kerabat meminta didahulukan dalam antrean layanan di kantor Anda. Sikap Anda…',
    opts: ['Mendahulukannya secara diam-diam', 'Mendahulukannya hanya jika antrean sedang sepi sehingga warga lain tidak merasa dirugikan oleh tindakan tersebut', 'Meminta rekan lain yang melayani kerabat Anda agar tidak timbul kesan bahwa Anda berpihak', 'Menolak dan memintanya mengantre', 'Menolak dengan sopan dan membantu menjelaskan persyaratannya'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Non-diskriminatif: skor 5 = menolak dengan SOPAN + tetap MEMBANTU sesuai aturan. Menolak tanpa solusi = 4.'
  },
  {
    id: 'tkp15', sub: 'tkp', topic: 'Jejaring Kerja — Konflik Tim',
    q: 'Dua rekan dalam tim Anda berselisih sehingga pekerjaan tim terhambat. Sikap Anda…',
    opts: ['Memihak rekan yang lebih dekat dengan Anda', 'Tidak ikut campur karena perselisihan itu urusan pribadi mereka berdua yang sebaiknya diselesaikan sendiri', 'Melaporkannya kepada atasan agar perselisihan tersebut segera diselesaikan secara resmi', 'Menasihati masing-masing secara terpisah', 'Mengajak keduanya berdiskusi mencari solusi demi kelancaran kerja'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Skor 5 = MENJEMBATANI + fokus pada SOLUSI & TUJUAN TIM. Langsung lapor atasan untuk masalah yang bisa diselesaikan sendiri = skor menengah.'
  },
  {
    id: 'tkp16', sub: 'tkp', topic: 'Adaptasi terhadap Perkembangan TIK',
    q: 'Kantor Anda mendorong pemanfaatan aplikasi kecerdasan buatan (AI) untuk membantu menyusun draf laporan. Sikap Anda…',
    opts: ['Menolak memakainya karena khawatir pekerjaan manusia tergantikan', 'Memakainya untuk membuat seluruh laporan agar cepat selesai tanpa perlu memeriksa ulang hasil yang dibuat aplikasi', 'Menggunakannya hanya jika diminta atasan', 'Mempelajari dan memakainya untuk menyusun draf', 'Memakainya secara bijak dengan memeriksa akurasi dan menjaga kerahasiaan data'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Adaptasi TIK 2026: skor 5 = MAU belajar teknologi baru + memakai dengan BIJAK (cek akurasi, lindungi data) + BERBAGI. Menolak total = 1, memakai tanpa kontrol = 2.'
  },
  {
    id: 'tkp17', sub: 'tkp', topic: 'Pelayanan Publik',
    q: 'Seorang warga lansia kesulitan menggunakan layanan pendaftaran daring yang kini diwajibkan di kantor Anda. Sikap Anda…',
    opts: ['Menyarankannya memakai jasa perantara di luar kantor', 'Memintanya datang lagi bersama anggota keluarga yang lebih paham teknologi agar proses pendaftaran berjalan lebih cepat', 'Memberikan brosur panduan pendaftaran daring agar ia bisa mempelajarinya sendiri di rumah', 'Menjelaskan langkah pendaftarannya secara lisan', 'Mendampingi langsung pendaftarannya sambil menjelaskan langkahnya'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Pelayanan + TIK: skor 5 = turun tangan LANGSUNG + memberdayakan (warga jadi bisa sendiri). Menyuruh pulang/ke pihak luar = rendah.'
  },
  {
    id: 'tkp18', sub: 'tkp', topic: 'Profesionalisme',
    q: 'Atasan mengkritik hasil kerja Anda di depan rekan-rekan saat rapat. Sikap Anda…',
    opts: ['Membalas dengan menunjukkan kesalahan atasan', 'Menceritakan ketidakpuasan kepada rekan', 'Menerima kritik tersebut dengan diam', 'Menerima kritik dan memperbaiki hasil kerja', 'Menerima kritik dengan terbuka, meminta masukan yang lebih rinci, lalu memperbaiki hasil kerja'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Kritik: skor 5 = TERBUKA + aktif minta masukan + PERBAIKI + LAPORKAN. "Diam menerima" = pasif (3).'
  },
  {
    id: 'tkp19', sub: 'tkp', topic: 'Jejaring Kerja',
    q: 'Anda baru mengikuti pelatihan yang sangat bermanfaat, sementara rekan-rekan di unit Anda tidak ikut. Sikap Anda…',
    opts: ['Menyimpan materinya sebagai keunggulan pribadi', 'Membagikan materi pelatihan hanya kepada rekan yang secara khusus bertanya dan meminta materi tersebut kepada Anda', 'Mengirimkan file materi ke grup unit', 'Menjelaskan materi kepada rekan yang membutuhkan', 'Mengadakan sesi berbagi dan mengusulkan penerapannya di unit'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Berbagi pengetahuan: skor 5 = PROAKTIF berbagi ke semua + diarahkan ke MANFAAT ORGANISASI. "Jika ditanya" = pasif.'
  },
  {
    id: 'tkp20', sub: 'tkp', topic: 'Sosial Budaya',
    q: 'Dalam rapat lintas daerah, beberapa rekan sering bercakap dengan bahasa daerah yang tidak dipahami peserta lain. Sikap Anda…',
    opts: ['Ikut menggunakan bahasa daerah tersebut agar lebih akrab dengan rekan-rekan yang berasal dari daerah yang sama', 'Membiarkannya karena sudah menjadi kebiasaan', 'Mengeluhkan hal itu kepada atasan', 'Meminta mereka menggunakan bahasa Indonesia', 'Mengusulkan dengan santun agar rapat memakai bahasa Indonesia'],
    scores: [1, 2, 3, 4, 5],
    trik: 'Inklusif: skor 5 = SANTUN + alasan demi KEBERSAMAAN semua peserta. Mengeluh ke atasan untuk hal kecil = 3.'
  }
];
