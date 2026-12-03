/*
 * Pelajaran "jurus" — contoh soal + langkah cepat step by step.
 * Jenis langkah:
 *  say  : penjelasan (mascot)           { t:'say', b:html }
 *  show : tandai teks di kartu soal       { t:'show', b, marks:[[o,teks,kelas]], strike:[i], good:[i] }
 *  tap  : pengguna mengetuk kata kunci    { t:'tap', b, targets:[teks...], c:kelas }
 *  elim : pengguna mencoret opsi          { t:'elim', b, bad:[i], why:{i:alasan} }
 *  pick : pengguna memilih jawaban        { t:'pick', b, ans, why, q?, opts?, withSoal? }
 *  tip  : ringkasan jurus (masuk kartu)   { t:'tip', b }
 * Kelas tanda: kw (kata kunci soal, kuning), ask (yang ditanya, biru), fluff (abaikan),
 *              link (kata kunci jawaban, hijau), trap (jebakan, merah), ctx (konteks, ungu)
 * o = 'q' untuk teks soal, atau indeks opsi (0–4).
 */
window.UNITS = [
  { id: 'tkp', title: 'Unit 1 · TKP', sub: 'Skor 5 dalam 20 detik', color: 'green' },
  { id: 'twk', title: 'Unit 2 · TWK', sub: 'Kunci nilai & hafalan kilat', color: 'red' },
  { id: 'tiu', title: 'Unit 3 · TIU', sub: 'Logika & hitung tanpa coret-coret', color: 'blue' }
];

window.LESSONS = [
  /* ============================ TKP ============================ */
  {
    id: 'tkp-tangga', unit: 'tkp', icon: '🪜', title: 'Tangga Skor',
    soal: {
      q: 'Anda baru dua bulan bekerja di bagian pelayanan. Suatu siang sistem antrean mati dan warga mulai menumpuk di ruang tunggu. Rekan senior Anda sedang istirahat makan siang, sedangkan atasan sedang rapat di lantai atas. Beberapa warga mulai mengeluh dengan suara keras. Sikap Anda…',
      opts: [
        'Menunggu rekan senior kembali karena ia lebih berpengalaman menangani gangguan sistem',
        'Mengatur antrean manual sementara, menenangkan warga, lalu melaporkan gangguan ke bagian TI',
        'Mengumumkan bahwa layanan dihentikan sampai sistem kembali normal',
        'Melaporkan gangguan kepada atasan yang sedang rapat dan menunggu arahannya',
        'Meminta maaf kepada warga atas gangguan dan meminta mereka bersabar'
      ],
      scores: [2, 5, 1, 3, 4]
    },
    steps: [
      { t: 'say', b: '<b>Jurus Tangga Skor.</b> Setiap opsi TKP punya anak tangga 1–5. Kamu tidak perlu “merasa” — cukup taruh tiap opsi di tangganya:<div class="ladder"><div><b class="l5">5</b>Proaktif + solusi + sesuai aturan + tuntas</div><div><b class="l4">4</b>Bertindak benar tapi belum tuntas</div><div><b class="l3">3</b>Prosedural tapi pasif / lapor hal kecil</div><div><b class="l2">2</b>Menunda, menunggu, menyerahkan</div><div><b class="l1">1</b>Menolak, emosional, egois, melanggar</div></div>' },
      { t: 'show', b: '<b>Langkah 1 — baca kalimat TERAKHIR dulu.</b> “Sikap Anda” = kamu harus memilih TINDAKANMU sendiri.', marks: [['q', 'Sikap Anda…', 'ask']] },
      { t: 'tap', b: '<b>Langkah 2 — skimming.</b> Ketuk kata-kata yang menunjukkan <b>MASALAH INTI</b>.', targets: ['sistem antrean mati', 'warga mulai menumpuk'] },
      { t: 'show', b: 'Sisanya hanya <b>latar</b>. Info “rekan istirahat” & “atasan rapat” cuma memberi tahu: <b>kamu sendirian, kamu yang harus bertindak.</b>', marks: [['q', 'Anda baru dua bulan bekerja di bagian pelayanan.', 'fluff'], ['q', 'sedang istirahat makan siang', 'ctx'], ['q', 'sedang rapat di lantai atas', 'ctx']] },
      { t: 'elim', b: '<b>Langkah 3 — coret anak tangga 1–2</b> (menolak, menunda, menunggu). Ketuk opsinya.', bad: [0, 2], why: { 0: '“Menunggu” = pasif → tangga 2', 2: 'Menghentikan layanan = menolak → tangga 1' } },
      { t: 'show', b: '<b>Langkah 4 — adu kata kerja</b> di opsi yang tersisa. Aktif & menyelesaikan masalah menang.', marks: [[1, 'Mengatur antrean manual', 'link'], [1, 'menenangkan warga', 'link'], [1, 'melaporkan gangguan ke bagian TI', 'link'], [3, 'menunggu arahannya', 'trap'], [4, 'meminta mereka bersabar', 'trap']] },
      { t: 'pick', b: 'Opsi mana yang skor 5?', ans: 1, why: 'Tiga tindakan aktif berurutan yang <b>menyelesaikan</b> masalah dan tetap sesuai prosedur (lapor ke TI). “Lapor atasan lalu menunggu” = tangga 3; “minta maaf & minta sabar” = tangga 4 (baik, tapi masalah belum diselesaikan).' },
      { t: 'tip', b: 'Kalimat terakhir → masalah inti → coret tangga 1–2 → adu kata kerja. Target ≤ 25 detik.' }
    ]
  },
  {
    id: 'tkp-tokoh', unit: 'tkp', icon: '🧑‍💼', title: 'Siapa Tokohnya?',
    soal: {
      q: 'Atasan Anda meminta Anda menyusun laporan kegiatan dengan menggunakan data peserta yang menurut Anda belum diverifikasi. Laporan tersebut harus dikirim ke kementerian besok pagi. Sikap Anda…',
      opts: [
        'Menyusun laporan sesuai permintaan karena itu merupakan perintah atasan',
        'Menolak menyusun laporan sampai data selesai diverifikasi oleh orang lain',
        'Menyampaikan kepada atasan bahwa data belum diverifikasi dan mengusulkan verifikasi cepat sebelum dikirim',
        'Menyusun laporan dan menambahkan catatan bahwa data belum diverifikasi',
        'Meminta rekan lain yang menyusun laporan tersebut'
      ],
      scores: [3, 1, 5, 4, 2]
    },
    steps: [
      { t: 'say', b: '<b>Tokoh menentukan arah jawaban:</b><br>👔 <b>Atasan</b> → patuh, TAPI beri masukan bila keliru<br>🤝 <b>Rekan</b> → bantu & ajak kolaborasi, bukan mengambil alih<br>🧓 <b>Warga</b> → layani + beri solusi<br>👪 <b>Keluarga/kenalan</b> → aturan tetap sama untuk semua' },
      { t: 'tap', b: 'Ketuk <b>SIAPA</b> tokohnya dan <b>APA</b> konfliknya.', targets: ['Atasan Anda', 'belum diverifikasi'] },
      { t: 'show', b: 'Kalimat “harus dikirim besok pagi” adalah <b>tekanan waktu</b> — pengalih supaya kamu mengorbankan akurasi. Jangan tergoda.', marks: [['q', 'harus dikirim ke kementerian besok pagi', 'trap'], ['q', 'Sikap Anda…', 'ask']] },
      { t: 'elim', b: 'Coret tangga 1–2: <b>menolak atasan</b> dan <b>melempar tugas</b>.', bad: [1, 4], why: { 1: 'Menolak perintah atasan = tangga 1', 4: 'Melempar tugas ke rekan = tangga 2' } },
      { t: 'show', b: 'Bandingkan sisa opsi dengan rumus tokoh <b>atasan: patuh + masukan + solusi</b>.', marks: [[2, 'Menyampaikan kepada atasan', 'link'], [2, 'mengusulkan verifikasi cepat', 'link'], [0, 'karena itu merupakan perintah atasan', 'trap'], [3, 'menambahkan catatan', 'ctx']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Tetap melayani atasan, jujur soal masalah, DAN membawa solusi. “Tambah catatan” (4) jujur tapi data salah tetap terkirim; “sesuai perintah” (3) patuh tanpa nalar.' },
      { t: 'tip', b: 'Atasan → patuh + beri masukan + bawa solusi. Rekan → bantu, bukan ambil alih. Warga → layani + solusi. Keluarga → aturan sama.' }
    ]
  },
  {
    id: 'tkp-lapor', unit: 'tkp', icon: '📣', title: 'Lapor atau Selesaikan?',
    soal: {
      q: 'Printer bersama di ruangan Anda sering macet sehingga beberapa rekan menunda pencetakan dokumen. Anda memahami cara memperbaikinya dan hal itu termasuk tugas Anda sebagai pengelola sarana kantor. Sikap Anda…',
      opts: [
        'Melaporkan kerusakan printer kepada atasan agar segera ditindaklanjuti',
        'Memperbaiki printer, lalu memberi tahu rekan bahwa printer sudah bisa dipakai',
        'Menyarankan rekan mencetak di ruangan lain untuk sementara waktu',
        'Membiarkan karena rekan-rekan masih bisa mencetak di tempat lain',
        'Memperbaiki printer nanti ketika pekerjaan Anda sedang tidak banyak'
      ],
      scores: [3, 5, 2, 1, 4]
    },
    steps: [
      { t: 'say', b: '<b>Jurus skala masalah:</b><br>🔧 Masalah <b>kecil</b> & dalam <b>wewenangmu</b> → selesaikan sendiri. “Lapor atasan” di sini cuma <b>tangga 3</b>.<br>🚨 Pelanggaran <b>serius</b> (pungli, korupsi, radikalisme, data bocor, kekerasan) → tegur + <b>lapor jalur resmi</b> = <b>skor 5</b>.' },
      { t: 'tap', b: 'Ketuk kata yang menunjukkan <b>skala masalah</b> dan <b>wewenangmu</b>.', targets: ['sering macet', 'termasuk tugas Anda'] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [2, 3], why: { 2: 'Mengalihkan masalah, bukan menyelesaikan → tangga 2', 3: 'Membiarkan → tangga 1' } },
      { t: 'show', b: 'Bandingkan kata kerja & waktunya.', marks: [[1, 'Memperbaiki printer', 'link'], [1, 'memberi tahu rekan', 'link'], [4, 'nanti ketika pekerjaan Anda sedang tidak banyak', 'trap'], [0, 'Melaporkan kerusakan printer kepada atasan', 'ctx']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 1, why: 'Tugasmu sendiri → selesaikan SEKARANG + komunikasikan. “Nanti” = menunda (4). “Lapor atasan” untuk tugas sendiri = pasif (3).' },
      {
        t: 'pick', q: 'Bagaimana kalau yang kamu temukan adalah <b>rekan yang memungut biaya tambahan dari warga</b> di luar ketentuan?',
        opts: ['Menegur rekan secara pribadi saja agar tidak mempermalukannya', 'Mengingatkan rekan dan melaporkannya melalui saluran pengaduan resmi', 'Mengembalikan uang warga dengan uang Anda sendiri', 'Membiarkan karena itu bukan urusan Anda'],
        ans: 1, why: 'Pungli = pelanggaran serius → <b>melapor jalur resmi justru skor 5</b>. Menegur saja tidak cukup.'
      },
      { t: 'tip', b: 'Kecil + wewenangmu → selesaikan sendiri (lapor = 3). Serius (pungli, korupsi, radikal, data bocor) → tegur + lapor resmi (5).' }
    ]
  },
  {
    id: 'tkp-baik', unit: 'tkp', icon: '🪤', title: 'Jebakan “Terlalu Baik”',
    soal: {
      q: 'Seorang ibu datang mengurus akta kelahiran anaknya. Ia sudah tiga kali bolak-balik dari desa yang jauh dan kali ini masih kurang satu dokumen, yaitu surat keterangan lahir. Ia memohon agar berkasnya diterima dulu karena ongkos perjalanannya mahal. Sikap Anda…',
      opts: [
        'Menerima berkasnya karena kasihan, dokumen yang kurang bisa menyusul kemudian',
        'Menolak dan memintanya kembali setelah semua dokumen lengkap',
        'Menjelaskan aturan dengan empati dan membantu mencarikan cara mengurus dokumennya dari desa',
        'Meminta atasan memberikan pengecualian khusus untuk ibu tersebut',
        'Memberikan daftar tertulis syarat yang kurang beserta tempat mengurusnya'
      ],
      scores: [1, 3, 5, 2, 4]
    },
    steps: [
      { t: 'say', b: '<b>Jebakan “terlalu baik”:</b> opsi yang paling terdengar menolong tapi <b>melanggar aturan</b>. Skor 5 selalu <b>menolong DI DALAM aturan</b>.' },
      { t: 'tap', b: 'Ketuk <b>fakta aturannya</b> dan <b>kata yang memancing rasa kasihan</b>.', targets: ['masih kurang satu dokumen', 'memohon'] },
      { t: 'show', b: 'Kalimat merah ini <b>pemancing emosi</b>. Akui, tapi jangan biarkan menentukan jawaban.', marks: [['q', 'sudah tiga kali bolak-balik dari desa yang jauh', 'trap'], ['q', 'ongkos perjalanannya mahal', 'trap']] },
      { t: 'elim', b: 'Coret opsi yang <b>membengkokkan aturan</b>.', bad: [0, 3], why: { 0: 'Melanggar SOP, semulia apa pun niatnya → rendah', 3: 'Meminta pengecualian = membengkokkan aturan' } },
      { t: 'show', b: 'Tiga sisa opsi sama-sama taat aturan. Pemenangnya: yang <b>paling aktif membantu</b>.', marks: [[2, 'dengan empati', 'link'], [2, 'membantu mencarikan cara', 'link'], [4, 'Memberikan daftar tertulis', 'ctx'], [1, 'Menolak dan memintanya kembali', 'trap']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Empati + tetap aturan + solusi aktif. Daftar tertulis (4) membantu tapi pasif; menolak tanpa solusi (3) benar aturan tapi dingin.' },
      { t: 'tip', b: 'Opsi paling “menolong” yang melanggar aturan = jebakan. Skor 5 = empati + aturan + solusi aktif.' }
    ]
  },
  {
    id: 'tkp-panjang', unit: 'tkp', icon: '📜', title: 'Soal Panjang: Skimming 3 Lapis',
    soal: {
      q: 'Kantor Anda sedang menjalankan program digitalisasi arsip yang ditargetkan selesai akhir tahun. Anda ditunjuk sebagai koordinator tim yang terdiri atas lima orang dari bagian berbeda. Dua anggota tim yang sudah senior terlihat enggan menggunakan aplikasi baru dan tetap mengerjakan arsip secara manual, sehingga progres tim tertinggal dari jadwal. Anggota lain mulai mengeluh karena merasa beban kerjanya lebih berat. Sebagai koordinator, sikap Anda…',
      opts: [
        'Melaporkan kedua anggota senior kepada atasan agar diberi teguran',
        'Mengerjakan sendiri bagian kedua anggota senior agar target tetap tercapai',
        'Memahami kendala keduanya, mendampingi mereka belajar aplikasi, dan menata ulang pembagian tugas',
        'Membiarkan mereka bekerja manual asalkan pekerjaannya selesai',
        'Mengadakan pelatihan aplikasi untuk seluruh anggota tim'
      ],
      scores: [3, 2, 5, 1, 4]
    },
    steps: [
      { t: 'say', b: '<b>Soal panjang ≠ soal sulit.</b> Pakai skimming 3 lapis:<br>1️⃣ Kalimat terakhir → <b>PERANMU</b><br>2️⃣ Cari kata sambung <b>“sehingga / karena / namun”</b> → <b>MASALAH INTI</b><br>3️⃣ Sisanya latar → lewati' },
      { t: 'show', b: '<b>Lapis 1:</b> peranmu <b>koordinator</b> → jawaban harus tindakan MEMIMPIN tim.', marks: [['q', 'Sebagai koordinator, sikap Anda…', 'ask']] },
      { t: 'tap', b: '<b>Lapis 2:</b> ketuk dua <b>MASALAH INTI</b> (lihat di sekitar kata “sehingga”).', targets: ['enggan menggunakan aplikasi baru', 'progres tim tertinggal'] },
      { t: 'show', b: '<b>Lapis 3:</b> sisanya latar. Dari ±70 kata, yang kamu butuhkan hanya ±12.', marks: [['q', 'Kantor Anda sedang menjalankan program digitalisasi arsip yang ditargetkan selesai akhir tahun.', 'fluff'], ['q', 'yang terdiri atas lima orang dari bagian berbeda', 'fluff'], ['q', 'Anggota lain mulai mengeluh karena merasa beban kerjanya lebih berat.', 'ctx']] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [1, 3], why: { 1: 'Mengambil alih = tidak memimpin & tidak menyelesaikan akar masalah → 2', 3: 'Membiarkan → 1' } },
      { t: 'show', b: '<b>Hubungkan</b> kata kunci soal (kuning) dengan kata kunci jawaban (hijau). Opsi mana yang menjawab <b>KEDUA</b> masalah?', marks: [[2, 'mendampingi mereka belajar aplikasi', 'link'], [2, 'menata ulang pembagian tugas', 'link'], [4, 'pelatihan aplikasi', 'link'], [0, 'agar diberi teguran', 'trap']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Hanya opsi ini yang menyentuh <b>dua</b> masalah inti (keengganan + beban tim) dan sesuai peran koordinator. Pelatihan semua anggota (4) baik tapi tidak menyentuh akar kendala dua orang itu.' },
      { t: 'tip', b: 'Soal panjang: kalimat terakhir (peran) → kata “sehingga/karena/namun” (masalah) → pilih opsi yang menjawab SEMUA masalah inti.' }
    ]
  },

  /* ============================ TWK ============================ */
  {
    id: 'twk-tipe', unit: 'twk', icon: '⚡', title: 'Hafalan atau Kasus? 3 Detik',
    steps: [
      { t: 'say', b: '<b>Detik pertama: tentukan TIPE soal.</b><br>📚 Ada tanggal / pasal / tokoh / lembaga → <b>HAFALAN</b>: tahu = klik, tidak tahu = eliminasi & tebak (≤ 20 detik).<br>🧩 Ada cerita / situasi → <b>KASUS</b>: cari nilai yang diuji, pilih opsi terkuat.' },
      { t: 'pick', q: '“Lembaga yang berwenang memutus perselisihan tentang hasil pemilihan umum adalah…”', opts: ['Hafalan', 'Kasus'], ans: 0, why: 'Kata “lembaga… berwenang” = hafalan. Jawabannya Mahkamah Konstitusi (Pasal 24C). Tahu → 5 detik selesai.' },
      { t: 'pick', q: '“Di kampung Anda, sekelompok pemuda melarang warga pendatang ikut kegiatan ronda. Sikap yang paling tepat…”', opts: ['Hafalan', 'Kasus'], ans: 1, why: 'Ada situasi → kasus. Nilai yang diuji: Bhinneka Tunggal Ika / persatuan → pilih opsi yang inklusif & lewat musyawarah.' },
      { t: 'pick', q: '“Rumusan dasar negara yang disampaikan Mr. Soepomo pada 31 Mei 1945 antara lain…”', opts: ['Hafalan', 'Kasus'], ans: 0, why: 'Tanggal + tokoh = hafalan. Jangan lebih dari 20 detik di soal ini.' },
      { t: 'tip', b: 'Tanggal/pasal/tokoh/lembaga = hafalan (≤ 20 dtk, tebak kalau tidak tahu). Cerita = kasus (cari nilai → opsi terkuat).' }
    ]
  },
  {
    id: 'twk-integritas', unit: 'twk', icon: '🛡️', title: 'Kasus: Nilai → Opsi Terkuat',
    soal: {
      q: 'Budi, pegawai bagian pengadaan, menerima bingkisan berisi telepon genggam dari rekanan yang sedang mengikuti lelang di kantornya. Pengirim menyebut bingkisan itu sekadar ucapan terima kasih atas kerja sama selama ini. Tindakan Budi yang paling mencerminkan integritas adalah…',
      opts: [
        'Menerima bingkisan karena diberikan sebagai ucapan terima kasih',
        'Mengembalikan bingkisan dan melaporkannya sesuai ketentuan gratifikasi',
        'Menerima lalu membagikannya kepada rekan-rekan satu bagian',
        'Menyimpan bingkisan sampai lelang selesai, lalu memutuskannya',
        'Menolak bingkisan secara diam-diam agar pengirim tidak tersinggung'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: 'TWK kasus hanya punya <b>1 jawaban benar</b>: opsi yang <b>paling KUAT</b> mencerminkan nilai, <b>tidak ekstrem</b>, dan <b>sesuai hukum</b>.' },
      { t: 'show', b: '<b>Langkah 1:</b> pertanyaannya sudah menyebut nilainya → <b>integritas</b>.', marks: [['q', 'paling mencerminkan integritas', 'ask']] },
      { t: 'tap', b: '<b>Langkah 2:</b> ketuk fakta yang membuat ini masalah integritas.', targets: ['bagian pengadaan', 'sedang mengikuti lelang'] },
      { t: 'show', b: 'Kalimat pembenaran = <b>jebakan</b>.', marks: [['q', 'sekadar ucapan terima kasih', 'trap']] },
      { t: 'elim', b: 'Coret semua opsi yang <b>menerima</b> atau <b>menunda keputusan</b>.', bad: [0, 2, 3], why: { 0: 'Termakan pembenaran', 2: 'Tetap menerima gratifikasi', 3: 'Menunda = tetap menyimpan barangnya' } },
      { t: 'show', b: 'Dua-duanya menolak. Mana yang <b>lebih kuat & sesuai hukum</b>?', marks: [[1, 'melaporkannya sesuai ketentuan gratifikasi', 'link'], [4, 'secara diam-diam', 'trap']] },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Menolak + jalur resmi > menolak diam-diam. Pola integritas: <b>tolak + lapor resmi</b> > tolak saja > diam > ikut.' },
      { t: 'tip', b: 'TWK kasus: nilai di pertanyaan → coret yang menerima/menunda/ekstrem → pilih yang paling kuat & lewat jalur resmi.' }
    ]
  },
  {
    id: 'twk-kecuali', unit: 'twk', icon: '🚫', title: 'Soal Negatif: KECUALI',
    soal: {
      q: 'Berikut ini merupakan wujud bela negara dalam kehidupan seorang pelajar, KECUALI…',
      opts: [
        'Belajar sungguh-sungguh untuk meraih prestasi',
        'Mengikuti upacara bendera dengan khidmat',
        'Menjaga kebersihan dan keamanan lingkungan sekolah',
        'Ikut tawuran untuk membela nama baik sekolah',
        'Menghargai teman yang berbeda suku dan agama'
      ],
      ans: 3
    },
    steps: [
      { t: 'say', b: 'Soal negatif adalah penyumbang salah terbanyak saat <b>lelah</b>. Jurusnya: <b>tandai kata negatif</b>, lalu ubah pertanyaannya menjadi “mana yang <b>beda sendiri</b>?”' },
      { t: 'tap', b: 'Ketuk kata negatifnya.', targets: ['KECUALI'], c: 'trap' },
      { t: 'show', b: 'Baca ulang opsi dengan pertanyaan baru: <b>“Mana yang BUKAN bela negara?”</b> Kata “membela” di opsi D adalah jebakan kata.', marks: [[3, 'Ikut tawuran', 'trap'], [3, 'membela nama baik', 'ctx']] },
      { t: 'pick', b: 'Jawabanmu?', ans: 3, why: '“Membela nama baik” terdengar patriotik, tapi caranya kekerasan → bukan bela negara.' },
      { t: 'tip', b: 'Lihat KECUALI/BUKAN/TIDAK → ubah jadi “mana yang beda sendiri?” Waspadai kata positif yang menempel pada tindakan salah.' }
    ]
  },
  {
    id: 'twk-paragraf', unit: 'twk', icon: '📰', title: 'Bacaan Panjang: Baca 2 Kalimat Saja',
    soal: {
      q: 'Indonesia memiliki lebih dari tujuh ratus bahasa daerah yang tersebar dari Sabang sampai Merauke. Keragaman ini merupakan kekayaan budaya yang tidak dimiliki banyak negara lain. Namun, sejumlah bahasa daerah terancam punah karena jumlah penuturnya terus berkurang. Generasi muda di perkotaan cenderung lebih sering menggunakan bahasa Indonesia atau bahasa asing dalam pergaulan sehari-hari. Sebagian orang tua juga tidak lagi mewariskan bahasa daerah kepada anak-anaknya. Oleh karena itu, upaya pelestarian bahasa daerah melalui keluarga, sekolah, dan media perlu segera diperkuat.\n\nGagasan utama paragraf tersebut adalah…',
      opts: [
        'Indonesia memiliki lebih dari tujuh ratus bahasa daerah',
        'Generasi muda lebih sering memakai bahasa asing',
        'Pelestarian bahasa daerah perlu segera diperkuat',
        'Orang tua tidak lagi mewariskan bahasa daerah',
        'Keragaman bahasa merupakan kekayaan budaya'
      ],
      ans: 2
    },
    steps: [
      { t: 'say', b: 'Paragraf 6 kalimat? Kamu cukup membaca <b>2</b>: kalimat <b>PERTAMA</b> dan <b>TERAKHIR</b>. Ada penanda <b>“Oleh karena itu / Jadi / Dengan demikian”</b> → gagasan utama ada di situ.' },
      { t: 'show', b: '<b>Langkah 1:</b> baca perintahnya dulu → yang dicari <b>gagasan utama</b>.', marks: [['q', 'Gagasan utama paragraf tersebut adalah…', 'ask']] },
      { t: 'tap', b: '<b>Langkah 2:</b> ketuk kata <b>penanda kesimpulan</b>.', targets: ['Oleh karena itu,'] },
      { t: 'show', b: '<b>Langkah 3:</b> kalimat tengah = data pendukung → lewati. Fokus ke kalimat setelah penanda.', marks: [['q', 'Keragaman ini merupakan kekayaan budaya yang tidak dimiliki banyak negara lain.', 'fluff'], ['q', 'Generasi muda di perkotaan cenderung lebih sering menggunakan bahasa Indonesia atau bahasa asing dalam pergaulan sehari-hari.', 'fluff'], ['q', 'Sebagian orang tua juga tidak lagi mewariskan bahasa daerah kepada anak-anaknya.', 'fluff'], ['q', 'upaya pelestarian bahasa daerah', 'kw'], ['q', 'perlu segera diperkuat', 'kw']] },
      { t: 'show', b: '<b>Langkah 4:</b> hubungkan kata kunci kalimat terakhir ke opsi.', marks: [[2, 'Pelestarian bahasa daerah', 'link'], [2, 'perlu segera diperkuat', 'link']] },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Opsi lain <b>benar faktanya tapi hanya detail</b> (A & E dari kalimat 1–2, B & D dari kalimat tengah). Jebakan klasik: fakta benar ≠ gagasan utama.' },
      { t: 'tip', b: 'Ide pokok: baca kalimat pertama & terakhir. Ada “oleh karena itu/jadi/dengan demikian” → itulah jawabannya. Opsi yang hanya detail = jebakan.' }
    ]
  },
  {
    id: 'twk-baku', unit: 'twk', icon: '🔤', title: 'Kata Baku: Cek Satu, Buang Dua',
    soal: {
      q: 'Penulisan kata baku yang tepat terdapat pada kelompok kata…',
      opts: ['praktek, resiko, nasehat', 'praktik, risiko, nasihat', 'praktik, resiko, nasihat', 'praktek, risiko, nasehat', 'praktik, risiko, nasehat'],
      ans: 1
    },
    steps: [
      { t: 'say', b: 'Jangan cek semua kata! Pilih <b>satu kata yang paling kamu yakini</b>, coret semua opsi yang salah di kata itu, lalu ulangi.' },
      { t: 'elim', b: '<b>“risiko”</b> itu baku (bukan resiko). Coret semua opsi yang memuat <b>resiko</b>.', bad: [0, 2], why: { 0: 'memuat “resiko”', 2: 'memuat “resiko”' } },
      { t: 'elim', b: '<b>“nasihat”</b> itu baku (bukan nasehat). Coret yang memuat <b>nasehat</b>.', bad: [3, 4], why: { 3: 'memuat “nasehat”', 4: 'memuat “nasehat”' } },
      { t: 'pick', b: 'Tinggal satu. Kamu bahkan tidak perlu mengecek “praktik”.', ans: 1, why: '2 kata dicek → 4 opsi tercoret → selesai ±10 detik.' },
      { t: 'tip', b: 'Kata baku: cek 1 kata paling yakin → coret → ulangi. Pola serapan: -tivity → -tivitas, -ysis → -isis, -ique → -ik.' }
    ]
  },
  {
    id: 'twk-nasional', unit: 'twk', icon: '🇮🇩', title: 'Nasionalisme Anti-Ekstrem',
    soal: {
      q: 'Seiring maraknya budaya populer dari luar negeri di kalangan remaja, sikap yang paling tepat sebagai wujud nasionalisme adalah…',
      opts: [
        'Melarang remaja menonton atau mendengarkan karya dari luar negeri',
        'Menyaring budaya asing yang positif sambil mengembangkan dan mempromosikan budaya lokal',
        'Menganggap budaya asing lebih maju sehingga perlu ditiru sepenuhnya',
        'Membiarkan saja karena selera remaja merupakan urusan pribadi',
        'Mengecam di media sosial setiap remaja yang menyukai budaya asing'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: 'Nasionalisme yang benar ada di <b>tengah</b>:<br>❌ menolak semua (chauvinis)<br>❌ menelan semua (xenosentris)<br>❌ cuek (apatis)<br>✅ <b>menyaring + bangga + aktif mengembangkan</b>' },
      { t: 'show', b: 'Nilai yang diuji tertulis di pertanyaan.', marks: [['q', 'wujud nasionalisme', 'ask'], ['q', 'budaya populer dari luar negeri', 'kw']] },
      { t: 'elim', b: 'Coret yang <b>ekstrem menolak</b>.', bad: [0, 4], why: { 0: 'Melarang total = chauvinis', 4: 'Mengecam/menyerang = ekstrem' } },
      { t: 'elim', b: 'Coret yang <b>menelan semua</b> atau <b>cuek</b>.', bad: [2, 3], why: { 2: 'Xenosentris', 3: 'Apatis' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Kata kunci jawaban: <b>menyaring</b> + <b>mengembangkan/mempromosikan budaya lokal</b>.' },
      { t: 'tip', b: 'Nasionalisme = tengah: saring yang positif + bangga + kembangkan budaya sendiri. Ekstrem kiri/kanan & cuek = salah.' }
    ]
  },

  /* ============================ TIU ============================ */
  {
    id: 'tiu-silogisme', unit: 'tiu', icon: '🔗', title: 'Silogisme: Coret Kata Kembar',
    soal: {
      q: 'Semua peserta pelatihan wajib membawa laptop.\nSebagian pegawai bagian keuangan adalah peserta pelatihan.\n\nKesimpulan yang tepat adalah…',
      opts: [
        'Semua pegawai bagian keuangan wajib membawa laptop',
        'Sebagian pegawai bagian keuangan wajib membawa laptop',
        'Semua yang membawa laptop adalah peserta pelatihan',
        'Sebagian peserta pelatihan bukan pegawai keuangan',
        'Tidak dapat ditarik kesimpulan'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: '<b>Jurus coret kembar:</b> kata yang muncul di <b>KEDUA premis</b> pasti hilang di kesimpulan. Sambungkan dua kata sisanya. Lalu cek kuantor: <b>“sebagian” menular</b>, <b>“tidak” menular</b>.' },
      { t: 'tap', b: 'Ketuk kata yang muncul di <b>kedua</b> premis (dua-duanya).', targets: ['peserta pelatihan', 'peserta pelatihan'] },
      { t: 'show', b: 'Coret kembarnya → sambung sisanya: <b>pegawai keuangan → wajib membawa laptop</b>.', marks: [['q', 'peserta pelatihan', 'fluff'], ['q', 'peserta pelatihan', 'fluff'], ['q', 'wajib membawa laptop', 'link'], ['q', 'pegawai bagian keuangan', 'link']] },
      { t: 'show', b: 'Ada kata <b>“Sebagian”</b> → kesimpulan ikut “sebagian”.', marks: [['q', 'Sebagian', 'kw']] },
      { t: 'elim', b: 'Coret semua opsi yang diawali <b>“Semua”</b>.', bad: [0, 2], why: { 0: 'Premis “sebagian” tidak bisa menghasilkan “semua”', 2: 'Dibalik + “semua” → salah' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Sebagian (kuantor) + pegawai keuangan → wajib membawa laptop. ±15 detik.' },
      { t: 'tip', b: 'Silogisme: coret kata kembar, sambung sisanya. “Sebagian” & “tidak” menular. Dua “sebagian” / dua negatif → tidak dapat disimpulkan.' }
    ]
  },
  {
    id: 'tiu-implikasi', unit: 'tiu', icon: '🔄', title: 'Kontraposisi & Negasi Kilat',
    soal: {
      q: 'Jika jalan tol diperlebar, maka kemacetan berkurang.\n\nPernyataan yang setara (ekuivalen) dengan pernyataan tersebut adalah…',
      opts: [
        'Jika kemacetan berkurang, maka jalan tol diperlebar',
        'Jika jalan tol tidak diperlebar, maka kemacetan tidak berkurang',
        'Jika kemacetan tidak berkurang, maka jalan tol tidak diperlebar',
        'Jalan tol diperlebar dan kemacetan tidak berkurang',
        'Jalan tol diperlebar atau kemacetan berkurang'
      ],
      ans: 2
    },
    steps: [
      { t: 'say', b: '<b>p → q</b> setara dengan <b>~q → ~p</b> (BALIK + TIDAK-kan) dan dengan <b>~p atau q</b>.<br>Jebakan #1: hanya dibalik (q → p).<br>Jebakan #2: hanya di-tidak-kan (~p → ~q).' },
      { t: 'tap', b: 'Ketuk <b>p</b> lalu <b>q</b>.', targets: ['jalan tol diperlebar', 'kemacetan berkurang'] },
      { t: 'elim', b: 'Coret dua jebakan klasik.', bad: [0, 1], why: { 0: 'Hanya dibalik (konvers)', 1: 'Hanya di-tidak-kan (invers)' } },
      { t: 'elim', b: 'Coret yang bukan bentuk setara.', bad: [3, 4], why: { 3: 'Ini NEGASI-nya (p dan ~q), bukan ekuivalen', 4: 'Yang setara “~p atau q”, bukan “p atau q”' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Dibalik + di-tidak-kan dua-duanya = kontraposisi = setara.' },
      { t: 'pick', q: 'Bonus: negasi dari “<b>Semua</b> pegawai hadir tepat waktu” adalah…', opts: ['Semua pegawai tidak hadir tepat waktu', 'Ada pegawai yang tidak hadir tepat waktu', 'Tidak ada pegawai yang hadir tepat waktu', 'Sebagian pegawai hadir tepat waktu'], ans: 1, why: 'Tukar kuantor (Semua → Ada) dan balik predikat (hadir → tidak hadir).' },
      { t: 'tip', b: 'p→q ≡ ~q→~p ≡ ~p∨q. Negasi p→q = p∧~q. Negasi “Semua” = “Ada… tidak”.' }
    ]
  },
  {
    id: 'tiu-cerita', unit: 'tiu', icon: '🧾', title: 'Soal Cerita: Tanya Dulu, Angka Kemudian',
    soal: {
      q: 'Pak Rahmat adalah pengelola koperasi pegawai di sebuah kantor dinas. Bulan lalu koperasi membeli 120 kotak teh dengan harga Rp15.000 per kotak untuk dijual kembali kepada anggota. Sebanyak 100 kotak terjual dengan harga Rp18.000 per kotak, sedangkan sisanya dijual dengan harga diskon Rp12.000 per kotak karena mendekati tanggal kedaluwarsa. Berapa persen keuntungan koperasi dari penjualan teh tersebut?',
      opts: ['10%', '12%', '13⅓%', '15%', '20%'],
      ans: 2
    },
    steps: [
      { t: 'say', b: 'Soal cerita: baca <b>PERTANYAAN</b> (kalimat terakhir) dulu, lalu <b>panen angkanya saja</b>. Ceritanya hanya bungkus.' },
      { t: 'show', b: '<b>Langkah 1:</b> yang ditanya % untung → rumusnya <b>untung ÷ MODAL</b>.', marks: [['q', 'Berapa persen keuntungan', 'ask']] },
      { t: 'tap', b: '<b>Langkah 2:</b> ketuk semua <b>angka yang dibutuhkan</b>.', targets: ['120 kotak', 'Rp15.000', '100 kotak', 'Rp18.000', 'Rp12.000'] },
      { t: 'show', b: 'Bagian lain = bungkus cerita.', marks: [['q', 'Pak Rahmat adalah pengelola koperasi pegawai di sebuah kantor dinas.', 'fluff'], ['q', 'untuk dijual kembali kepada anggota', 'fluff'], ['q', 'karena mendekati tanggal kedaluwarsa', 'fluff']] },
      { t: 'say', b: '<b>Langkah 3 — hitung per kotak (angka kecil):</b><br>100 kotak untung +3.000, 20 kotak rugi −3.000<br>→ bersih (100 − 20) × 3.000 = <b>240.000</b><br>Modal = 120 × 15.000 = <b>1.800.000</b><br>240.000 / 1.800.000 = 2/15 = <b>13⅓%</b>' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Jebakan: membagi dengan hasil penjualan (±11,8%). % untung/rugi <b>selalu dibagi MODAL</b>.' },
      { t: 'tip', b: 'Soal cerita: tanya dulu → panen angka → hitung per unit (angka kecil) → % untung selalu ÷ modal.' }
    ]
  },
  {
    id: 'tiu-satuan', unit: 'tiu', icon: '🎯', title: 'Angka Satuan & Estimasi',
    soal: { q: '487 × 36 = …', opts: ['17.534', '17.532', '17.538', '17.536', '17.539'], ans: 1 },
    steps: [
      { t: 'say', b: '<b>Lihat opsi SEBELUM menghitung.</b> Kalau opsinya hanya beda di angka terakhir, hitung angka satuannya saja.' },
      { t: 'show', b: 'Semua opsi diawali 17.53… → bedanya hanya di <b>angka satuan</b>.', marks: [[0, '4', 'kw'], [1, '2', 'kw'], [2, '8', 'kw'], [3, '6', 'kw'], [4, '9', 'kw']] },
      { t: 'elim', b: 'Satuan: 7 × 6 = 4<b>2</b> → coret yang tidak berakhiran 2.', bad: [0, 2, 3, 4], why: { 0: 'berakhiran 4', 2: 'berakhiran 8', 3: 'berakhiran 6', 4: 'berakhiran 9' } },
      { t: 'pick', b: 'Selesai dalam 5 detik.', ans: 1, why: 'Tidak perlu mengalikan 487 × 36 sama sekali.' },
      { t: 'pick', q: 'Opsi berjauhan? <b>Estimasi.</b> Nilai yang paling mendekati 49,8% dari 1.205 adalah…', opts: ['482', '528', '602', '698'], ans: 2, why: '49,8% ≈ ½ dan 1.205 ≈ 1.200 → ≈ 600 → pilih 602.' },
      { t: 'tip', b: 'Lihat opsi dulu: beda di satuan → hitung satuannya saja. Opsi berjauhan → estimasi. Opsi berdekatan → baru hitung serius.' }
    ]
  },
  {
    id: 'tiu-pecahan', unit: 'tiu', icon: '🍕', title: 'Pecahan Pivot & Tukar Persen',
    soal: { q: '37,5% dari 64 + 16% dari 25 = …', opts: ['26', '27', '28', '30', '32'], ans: 2 },
    steps: [
      { t: 'say', b: 'Hafal pecahan pivot: <b>12,5% = 1/8 · 37,5% = 3/8 · 62,5% = 5/8 · 16,67% = 1/6 · 33,3% = 1/3 · 20% = 1/5</b>.<br>Jurus tukar: <b>a% dari b = b% dari a</b>.' },
      { t: 'tap', b: 'Ketuk dua bagian yang bisa “disulap”.', targets: ['37,5% dari 64', '16% dari 25'] },
      { t: 'say', b: '37,5% = <b>3/8</b> → 3/8 × 64 = <b>24</b><br>16% dari 25 = 25% dari 16 = ¼ × 16 = <b>4</b><br>24 + 4 = <b>28</b>' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Tanpa perkalian desimal. ±10 detik.' },
      { t: 'tip', b: '37,5% = 3/8, 12,5% = 1/8, 16,67% = 1/6. a% dari b = b% dari a (16% dari 25 = 25% dari 16).' }
    ]
  },
  {
    id: 'tiu-induktif', unit: 'tiu', icon: '🔍', title: 'Penalaran Induktif: Filter Mutlak',
    soal: {
      q: 'Survei di 30 puskesmas menunjukkan bahwa puskesmas yang menerapkan pendaftaran daring memiliki rata-rata waktu tunggu pasien 25 menit lebih singkat. Puskesmas tersebut tersebar di wilayah perkotaan dan perdesaan. Di puskesmas yang belum menerapkannya, waktu tunggu tidak banyak berubah dalam dua tahun terakhir.\n\nSimpulan yang paling mungkin benar adalah…',
      opts: [
        'Pendaftaran daring pasti menghapus antrean di semua fasilitas kesehatan',
        'Pendaftaran daring cenderung mempersingkat waktu tunggu pasien di puskesmas',
        'Pasien perkotaan lebih menyukai pendaftaran daring daripada pasien perdesaan',
        'Puskesmas tanpa pendaftaran daring dikelola dengan buruk',
        'Waktu tunggu pasien tidak dipengaruhi sistem pendaftaran'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: '<b>Filter 3 lapis untuk penalaran induktif:</b><br>1️⃣ Coret kata <b>MUTLAK</b> (pasti, semua, selalu, hanya)<br>2️⃣ Coret yang <b>MELAMPAUI data</b><br>3️⃣ Coret yang <b>BERTENTANGAN</b> dengan data' },
      { t: 'show', b: 'Yang dicari: simpulan yang <b>paling mungkin</b> — bukan yang pasti.', marks: [['q', 'paling mungkin benar', 'ask'], ['q', 'waktu tunggu pasien 25 menit lebih singkat', 'kw']] },
      { t: 'elim', b: '<b>Filter 1:</b> coret yang mutlak.', bad: [0], why: { 0: '“pasti” + “semua” → data 30 puskesmas tidak bisa menjamin itu' } },
      { t: 'elim', b: '<b>Filter 2:</b> coret yang melampaui data.', bad: [2, 3], why: { 2: 'Tidak ada data soal preferensi pasien', 3: 'Tidak ada data soal kualitas pengelolaan' } },
      { t: 'elim', b: '<b>Filter 3:</b> coret yang bertentangan.', bad: [4], why: { 4: 'Data justru menunjukkan pengaruh' } },
      { t: 'pick', b: 'Tinggal satu — perhatikan kata “cenderung”.', ans: 1, why: 'Kata hati-hati (cenderung, pada umumnya, kemungkinan besar) adalah ciri jawaban induktif.' },
      { t: 'tip', b: 'Induktif: coret mutlak → coret lewat data → coret bertentangan → pilih yang “cenderung/pada umumnya”.' }
    ]
  },
  {
    id: 'tiu-analitis', unit: 'tiu', icon: '🗓️', title: 'Analitis: Kotak Pasti Dulu',
    soal: {
      q: 'Lima pegawai (P, Q, R, S, T) dijadwalkan piket Senin sampai Jumat, masing-masing satu hari.\n• R piket hari Rabu.\n• P piket sehari sebelum Q.\n• T tidak piket hari Senin maupun Jumat.\n• S piket setelah Q.\n\nSiapa yang piket hari Senin?',
      opts: ['P', 'Q', 'S', 'T', 'Tidak dapat ditentukan'],
      ans: 0
    },
    steps: [
      { t: 'say', b: '<b>Analitis:</b> gambar kotak → isi yang <b>PASTI</b> dulu → lalu yang <b>berpasangan</b> → terakhir <b>larangan</b>. Dan baca pertanyaannya dulu: sering kamu tidak perlu menyusun semuanya.' },
      { t: 'show', b: 'Yang ditanya hanya <b>SENIN</b>.', marks: [['q', 'Siapa yang piket hari Senin?', 'ask'], ['q', 'R piket hari Rabu.', 'kw']] },
      { t: 'say', b: 'Isi yang pasti:<div class="boxes"><span>Sen<br>?</span><span>Sel<br>?</span><span class="on">Rab<br>R</span><span>Kam<br>?</span><span>Jum<br>?</span></div>“P sehari sebelum Q” → pasangan berurutan tanpa Rabu: <b>(Sen, Sel)</b> atau <b>(Kam, Jum)</b>.' },
      { t: 'say', b: '“S setelah Q” → kalau Q = Jumat, S tidak punya tempat ✗.<br>Jadi <b>P = Senin, Q = Selasa</b>.<div class="boxes"><span class="on">Sen<br>P</span><span class="on">Sel<br>Q</span><span class="on">Rab<br>R</span><span>Kam<br>T</span><span>Jum<br>S</span></div>' },
      { t: 'pick', b: 'Jawabanmu?', ans: 0, why: 'Dua langkah logika, tanpa mencoba semua kemungkinan.' },
      { t: 'tip', b: 'Analitis: baca yang ditanya → kotak → isi yang pasti → pasangan → larangan. Lebih dari 2 menit → tebak, tandai, lanjut.' }
    ]
  },
  {
    id: 'tiu-deret', unit: 'tiu', icon: '📈', title: 'Deret: Arah → Selisih → Rasio → Lompat',
    soal: { q: '4, 9, 7, 12, 10, 15, 13, …', opts: ['16', '17', '18', '19', '20'], ans: 2 },
    steps: [
      { t: 'say', b: 'Algoritma deret 20 detik:<br>1️⃣ <b>ARAH</b>: naik pelan → tambah; meledak → kali/pangkat; naik-turun → lompat/bergantian<br>2️⃣ <b>SELISIH</b><br>3️⃣ <b>RASIO</b><br>4️⃣ <b>LOMPAT</b> (pisahkan posisi ganjil-genap)' },
      { t: 'pick', withSoal: true, q: 'Langkah 1 — lihat ARAH-nya: naik, turun, naik, turun… Artinya?', opts: ['Deret kali/pangkat', 'Deret lompat atau operasi bergantian', 'Deret aritmetika biasa'], ans: 1, why: 'Naik-turun hampir selalu deret lompat atau operasi bergantian.' },
      { t: 'say', b: 'Tulis selisihnya:<br>4 <b>+5</b> 9 <b>−2</b> 7 <b>+5</b> 12 <b>−2</b> 10 <b>+5</b> 15 <b>−2</b> 13 <b>+5</b> → <b>18</b>' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Cek silang dengan cara lompat: posisi ganjil 4, 7, 10, 13 (+3); posisi genap 9, 12, 15, <b>18</b> (+3). Cocok.' },
      { t: 'pick', q: 'Kilat: 2, 6, 12, 20, 30, …', opts: ['40', '42', '44', '48'], ans: 1, why: 'Selisih 4, 6, 8, 10 → berikutnya 12 → 42. (Atau n × (n+1): 1×2, 2×3, … 6×7.)' },
      { t: 'tip', b: 'Deret: arah → selisih → rasio → lompat. Selisih ganjil berurutan = kuadrat. Huruf: E5 J10 O15 T20 Y25.' }
    ]
  },
  {
    id: 'tiu-matriks', unit: 'tiu', icon: '🧩', title: 'Matriks Figural: Satu Atribut per Kali',
    soal: {
      q: 'Tentukan gambar yang tepat untuk mengisi tanda tanya.',
      qhtml: 'MATRIX1',
      optsHtml: true,
      opts: ['SQ_EMPTY', 'SQ_FULL', 'TR_EMPTY', 'CI_EMPTY', 'SQ_DOT'],
      ans: 0
    },
    steps: [
      { t: 'say', b: '<b>Jangan melihat semuanya sekaligus.</b> Cek <b>satu atribut per kali</b> (bentuk → isian → posisi → rotasi → jumlah), dan setiap kali satu atribut ketemu, langsung coret opsi.' },
      { t: 'pick', withSoal: true, q: 'Langkah 1 — cek BENTUK di baris 3. Bentuk apa yang belum ada?', opts: ['Lingkaran', 'Persegi', 'Segitiga'], ans: 1, why: 'Baris 3 sudah punya segitiga & lingkaran → yang hilang persegi.' },
      { t: 'elim', b: 'Coret opsi yang bukan persegi.', bad: [2, 3], why: { 2: 'segitiga', 3: 'lingkaran' } },
      { t: 'pick', withSoal: true, q: 'Langkah 2 — cek ISIAN di baris 3. Isian apa yang belum ada?', opts: ['Kosong', 'Titik', 'Penuh'], ans: 0, why: 'Baris 3 sudah punya titik & penuh → yang hilang kosong.' },
      { t: 'elim', b: 'Coret persegi yang isiannya salah.', bad: [1, 4], why: { 1: 'isian penuh', 4: 'isian titik' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 0, why: 'Pola “Sudoku”: tiap baris & kolom memuat tiap bentuk dan tiap isian tepat sekali.' },
      { t: 'tip', b: 'Figural/matriks: satu atribut per kali (bentuk → isian → posisi → rotasi → jumlah), coret setiap kali ketemu. Cek baris → kolom → diagonal.' }
    ]
  }
];
