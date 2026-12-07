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
  { id: 'tkp', title: 'Unit 1 · TKP', sub: 'Skor 5 dalam 30 detik', color: 'green' },
  { id: 'twk', title: 'Unit 2 · TWK', sub: 'Kunci nilai & hafalan kilat', color: 'red' },
  { id: 'tiu', title: 'Unit 3 · TIU', sub: 'Logika & hitung tanpa coret-coret', color: 'blue',
    strat: '<b>🧭 Urutan kerja TIU saat ujian</b>' +
      '<div><span class="spd kilat">⚡ KILAT ≤30 dtk</span> silogisme · logika · analogi · deret · figural · hitung opsi rapat → <b>kerjakan langsung</b></div>' +
      '<div><span class="spd sedang">🟡 SEDANG ≤60 dtk</span> P vs Q · soal cerita · induktif → <b>kerjakan pakai jurus</b></div>' +
      '<div><span class="spd lama">🐢 LAMA 2–3 mnt</span> analitis banyak syarat · cerita berlapis → <b>isi tebakan, tandai ragu, putaran 2</b></div>' +
      '<div><span class="spd akhir">🎲 AKHIR</span> sisa waktu tipis → <b>tebak cerdas</b>, jangan ada yang kosong</div>' +
      '<small>Target waktu: TIU rata-rata ±60 dtk/soal (soal macet maksimal 90 dtk). Benar 5, salah 0, kosong 0 → tidak ada minus. Materi di bawah sudah diurutkan dari yang paling cepat.</small>' }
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
        'Melaporkan gangguan kepada atasan yang sedang rapat di lantai atas, lalu menunggu arahannya sebelum bertindak',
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
        'Memperbaiki printer nanti ketika pekerjaan Anda sedang tidak banyak, sambil meminta rekan mencetak di ruangan lain dulu'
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
        'Mengadakan pelatihan aplikasi untuk seluruh anggota tim agar kemampuan semua anggota merata dan progres kembali sesuai jadwal'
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

  {
    id: 'tkp-jejaring', unit: 'tkp', icon: '🤝', title: 'Jejaring: Back-up Tim',
    soal: {
      q: 'Anda bertugas di bagian perencanaan. Bagian keuangan meminta data anggaran dari unit Anda untuk laporan triwulan, tetapi data itu baru setengah jadi karena rekan yang menyusunnya sedang cuti sakit selama seminggu. Batas pengiriman laporan tinggal tiga hari lagi. Sikap Anda…',
      opts: [
        'Membiarkan karena penyusunan data itu bukan tanggung jawab Anda',
        'Meminta bagian keuangan menunda laporan sampai rekan Anda kembali',
        'Melanjutkan penyusunan data dari catatan rekan dan mengonfirmasi bagian yang belum jelas kepadanya',
        'Melaporkan kepada atasan bahwa data belum siap dan menunggu keputusan beliau tentang langkah berikutnya',
        'Mengirim data yang sudah ada tepat waktu sambil memberi tahu bagian keuangan bagian mana saja yang belum lengkap'
      ],
      scores: [1, 2, 5, 3, 4]
    },
    steps: [
      { t: 'say', b: '<b>Jejaring kerja = tujuan bersama harus tercapai.</b> Kalau rekan berhalangan, kamu jadi <b>back-up</b> — tapi tetap <b>libatkan pemilik tugas</b>, jangan ambil alih diam-diam.' },
      { t: 'show', b: 'Peranmu: anggota unit yang dimintai data.', marks: [['q', 'Sikap Anda…', 'ask'], ['q', 'Anda bertugas di bagian perencanaan.', 'fluff']] },
      { t: 'tap', b: 'Ketuk <b>masalah</b> dan <b>tekanan waktunya</b>.', targets: ['baru setengah jadi', 'tinggal tiga hari lagi'] },
      { t: 'show', b: 'Ini alasan, bukan izin untuk diam. Rekan sakit = kamu yang melanjutkan.', marks: [['q', 'sedang cuti sakit selama seminggu', 'ctx']] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [0, 1], why: { 0: '“Bukan tanggung jawab saya” → 1', 1: 'Menunda tujuan bersama → 2' } },
      { t: 'show', b: 'Bandingkan kata kerjanya. Mana yang <b>menyelesaikan</b> data DAN <b>melibatkan</b> rekan?', marks: [[2, 'Melanjutkan penyusunan data', 'link'], [2, 'mengonfirmasi bagian yang belum jelas', 'link'], [3, 'menunggu keputusan beliau', 'trap'], [4, 'Mengirim data yang sudah ada', 'ctx']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Tugas tim tetap jalan, kualitas terjaga, pemilik tugas tetap dilibatkan. Kirim setengah jadi (4) jujur tapi belum tuntas; lapor lalu menunggu (3) pasif. Perhatikan: opsi terpanjang (E) bukan skor 5 — jangan memilih karena panjang.' },
      { t: 'tip', b: 'Rekan berhalangan → back-up tugasnya + konfirmasi ke dia. Jangan menunda tujuan tim, jangan ambil alih diam-diam.' }
    ]
  },
  {
    id: 'tkp-tik', unit: 'tkp', icon: '🤖', title: 'TIK & AI: Pakai, Tapi Aman',
    soal: {
      q: 'Kantor Anda mulai mengizinkan penggunaan aplikasi kecerdasan buatan (AI) untuk membantu menyusun draf surat dan ringkasan rapat. Seorang rekan menyalin data pribadi pemohon, termasuk NIK dan alamat, ke aplikasi AI gratis agar ringkasannya lebih cepat jadi. Sikap Anda…',
      opts: [
        'Ikut memakai cara itu karena terbukti mempercepat pekerjaan',
        'Mengingatkan rekan agar tidak memasukkan data pribadi dan menyamarkan datanya',
        'Melaporkan rekan kepada atasan agar diberi sanksi tegas karena telah melanggar ketentuan perlindungan data pribadi',
        'Membiarkan karena penggunaan AI sudah diizinkan oleh kantor',
        'Mengusulkan kepada atasan aturan tertulis tentang jenis data yang boleh dimasukkan ke aplikasi AI'
      ],
      scores: [1, 5, 3, 2, 4]
    },
    steps: [
      { t: 'say', b: '<b>TKP versi terbaru menguji adaptasi TIK.</b> Polanya: teknologi & AI <b>dipakai</b> (jangan ditolak), tapi <b>data tetap aman</b> dan <b>hasil dicek ulang</b>.' },
      { t: 'tap', b: 'Ketuk <b>apa yang bocor</b> dan <b>ke mana</b>.', targets: ['data pribadi pemohon', 'aplikasi AI gratis'] },
      { t: 'show', b: 'Alasan “biar cepat” = jebakan. Izin memakai AI ≠ izin membocorkan data.', marks: [['q', 'agar ringkasannya lebih cepat jadi', 'trap'], ['q', 'mulai mengizinkan penggunaan aplikasi kecerdasan buatan (AI)', 'ctx'], ['q', 'Sikap Anda…', 'ask']] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [0, 3], why: { 0: 'Ikut membocorkan data → 1', 3: 'Membiarkan kebocoran → 2' } },
      { t: 'show', b: 'Tiga sisa opsi sama-sama peduli. Mana yang <b>menghentikan kebocoran sekarang</b>?', marks: [[1, 'Mengingatkan rekan', 'link'], [1, 'menyamarkan datanya', 'link'], [2, 'agar diberi sanksi', 'trap'], [4, 'Mengusulkan kepada atasan aturan tertulis', 'ctx']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 1, why: 'Langsung menghentikan kebocoran + tetap memakai AI dengan aman. Usulan aturan (4) bagus untuk jangka panjang, tapi kebocoran hari ini belum berhenti. Langsung minta sanksi (3) melompati teguran.' },
      { t: 'tip', b: 'TIK/AI: pakai teknologinya, lindungi datanya, cek hasilnya. Solusi yang menghentikan masalah SEKARANG > usulan jangka panjang.' }
    ]
  },
  {
    id: 'tkp-radikal', unit: 'tkp', icon: '🕊️', title: 'Radikalisme: Dialog + Lapor',
    soal: {
      q: 'Dalam grup percakapan alumni, seorang teman lama rutin membagikan tulisan yang menyebut Pancasila bertentangan dengan agama dan mengajak anggota grup tidak mengikuti upacara bendera. Beberapa anggota mulai ikut menyetujui. Sikap Anda…',
      opts: [
        'Keluar dari grup agar tidak ikut terpengaruh',
        'Membalas dengan tulisan yang menyerang teman tersebut di grup',
        'Mengajak teman berdialog secara pribadi dan melaporkan konten itu melalui kanal aduan resmi',
        'Mengingatkan anggota grup dengan santun bahwa Pancasila tidak bertentangan dengan nilai agama',
        'Menyimpan tangkapan layar seluruh percakapan di grup sebagai bukti jika suatu saat diperlukan oleh pihak berwajib'
      ],
      scores: [2, 1, 5, 4, 3]
    },
    steps: [
      { t: 'say', b: '<b>Rumus anti radikalisme:</b> moderat + dialog + <b>lapor jalur resmi</b>.<br>❌ Menyerang balik, main hakim sendiri, kabur/diam.' },
      { t: 'tap', b: 'Ketuk dua <b>ciri paham radikal</b> di soal.', targets: ['Pancasila bertentangan dengan agama', 'tidak mengikuti upacara bendera'] },
      { t: 'show', b: 'Ini penanda <b>dampak menyebar</b> — artinya diam saja tidak cukup.', marks: [['q', 'Beberapa anggota mulai ikut menyetujui.', 'ctx'], ['q', 'Sikap Anda…', 'ask']] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [0, 1], why: { 0: 'Kabur dari masalah → 2', 1: 'Menyerang = ikut memperkeruh → 1' } },
      { t: 'show', b: 'Bandingkan: siapa yang <b>menyentuh sumbernya</b> dan <b>memakai jalur resmi</b>?', marks: [[2, 'berdialog secara pribadi', 'link'], [2, 'kanal aduan resmi', 'link'], [3, 'Mengingatkan anggota grup', 'ctx'], [4, 'jika suatu saat diperlukan', 'trap']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Dialog ke sumbernya + lapor resmi = dua kata kunci skor 5 sekaligus. Mengingatkan grup (4) baik tapi sumbernya tetap menyebar; simpan bukti “suatu saat” (3) pasif.' },
      { t: 'tip', b: 'Radikalisme: dialog dengan santun + lapor ke kanal resmi. Kabur, diam, atau menyerang balik = skor rendah.' }
    ]
  },
  {
    id: 'tkp-emosi', unit: 'tkp', icon: '🧘', title: 'Dimaki & Direkam Warga',
    soal: {
      q: 'Seorang warga yang kesal karena berkasnya ditolak memaki Anda di depan antrean sambil merekam kejadian itu dengan ponselnya. Penolakan berkas sudah sesuai aturan karena ada dokumen yang tidak sah. Sikap Anda…',
      opts: [
        'Balik merekam warga itu sebagai bukti bahwa ia yang memulai keributan',
        'Meminta satpam membawa warga itu keluar ruangan',
        'Tetap tenang, menjelaskan alasan penolakan dengan sopan, dan menunjukkan cara melengkapi dokumen',
        'Menegur warga dengan suara keras agar ia berhenti memaki',
        'Meminta maaf atas ketidaknyamanan yang dirasakan, lalu mengantarnya ke ruang pengaduan untuk menyampaikan keberatan'
      ],
      scores: [2, 3, 5, 1, 4]
    },
    steps: [
      { t: 'say', b: '<b>Pengendalian diri:</b> semakin kasar warganya, semakin <b>tenang</b> jawabanmu. Skor 5 = tenang + tetap aturan + <b>solusi</b>.' },
      { t: 'tap', b: 'Ketuk <b>apa yang terjadi padamu</b> dan <b>fakta aturannya</b>.', targets: ['memaki Anda', 'sudah sesuai aturan'] },
      { t: 'show', b: 'Kamera adalah <b>pengalih</b>. Jawaban terbaik tetap sama, ada kamera atau tidak.', marks: [['q', 'merekam kejadian itu dengan ponselnya', 'trap'], ['q', 'Sikap Anda…', 'ask']] },
      { t: 'elim', b: 'Coret yang <b>membalas</b>.', bad: [3, 0], why: { 3: 'Membalas dengan emosi → 1', 0: 'Membalas dengan cara lain → 2' } },
      { t: 'show', b: 'Sisa tiga opsi tidak emosional. Mana yang <b>menyelesaikan masalah berkasnya</b>?', marks: [[2, 'Tetap tenang', 'link'], [2, 'menunjukkan cara melengkapi dokumen', 'link'], [4, 'mengantarnya ke ruang pengaduan', 'ctx'], [1, 'membawa warga itu keluar', 'trap']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Masalah warga sebenarnya: dokumennya. Hanya opsi C yang memberi jalan keluar. Ruang pengaduan (4) sopan tapi melempar; satpam (3) meredam tanpa solusi.' },
      { t: 'tip', b: 'Dimaki/dihina: tenang → jelaskan sopan → beri solusi. Kamera, suara keras, ancaman viral = pengalih.' }
    ]
  },
  {
    id: 'tkp-tim', unit: 'tkp', icon: '👥', title: 'Ketua Tim: Hidupkan Semua',
    soal: {
      q: 'Anda ditunjuk sebagai ketua panitia kegiatan sosialisasi. Dalam rapat, dua anggota berdebat keras soal lokasi acara: satu ingin di aula kantor agar hemat, satu lagi ingin di balai desa agar dekat dengan warga. Rapat menjadi tegang dan anggota lain memilih diam. Sebagai ketua, sikap Anda…',
      opts: [
        'Memutuskan sendiri lokasi yang menurut Anda paling tepat setelah mendengar keduanya agar rapat cepat selesai dan tidak berlarut',
        'Menunda keputusan sampai kedua anggota itu tidak lagi berselisih',
        'Meminta setiap anggota menyampaikan pendapat, lalu menimbang biaya dan jangkauan warga bersama',
        'Langsung melakukan pemungutan suara agar adil',
        'Menengahi kedua anggota dan meminta mereka menyusun perbandingan biaya serta manfaat tiap lokasi'
      ],
      scores: [2, 1, 5, 3, 4]
    },
    steps: [
      { t: 'say', b: '<b>Peran ketua:</b> libatkan semua → putuskan berdasarkan data → tanggung jawab. Ketua yang otoriter atau menghindar = skor rendah.' },
      { t: 'show', b: 'Kalimat terakhir menyebut peranmu.', marks: [['q', 'Sebagai ketua, sikap Anda…', 'ask']] },
      { t: 'tap', b: 'Ketuk <b>dua masalah</b> di rapat.', targets: ['berdebat keras', 'anggota lain memilih diam'] },
      { t: 'show', b: 'Alasan kedua pihak sama-sama masuk akal — jangan pilih salah satu kubu.', marks: [['q', 'agar hemat', 'ctx'], ['q', 'agar dekat dengan warga', 'ctx']] },
      { t: 'elim', b: 'Coret tangga 1–2.', bad: [0, 1], why: { 0: 'Keputusan sepihak (otoriter) → 2', 1: 'Menunda tanpa arah → 1' } },
      { t: 'show', b: 'Masalah kedua: <b>anggota lain diam</b>. Opsi mana yang menghidupkan mereka?', marks: [[2, 'setiap anggota menyampaikan pendapat', 'link'], [2, 'bersama', 'link'], [4, 'Menengahi kedua anggota', 'ctx'], [3, 'Langsung melakukan pemungutan suara', 'trap']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Hanya opsi C yang menjawab dua masalah: debat & anggota yang diam. Menengahi dua orang (4) melupakan anggota lain; voting langsung (3) melewati musyawarah.' },
      { t: 'tip', b: 'Ketua tim: semua anggota bicara → timbang data bersama → putuskan. Voting sebelum musyawarah dan keputusan sepihak = jebakan.' }
    ]
  },
  {
    id: 'tkp-sosbud', unit: 'tkp', icon: '🌏', title: 'Penempatan di Daerah Baru',
    soal: {
      q: 'Anda baru ditempatkan di daerah yang adat dan bahasanya berbeda dengan daerah asal Anda. Warga setempat sering mengundang pegawai baru ke acara adat, sementara beberapa rekan sekantor menyarankan Anda tidak perlu datang karena acaranya lama dan memakai bahasa daerah. Sikap Anda…',
      opts: [
        'Tidak datang karena Anda belum memahami bahasa yang digunakan',
        'Datang sesekali saja jika kebetulan tidak ada pekerjaan',
        'Menghadiri undangan sambil belajar bahasa dan adat setempat dari warga',
        'Mengikuti saran rekan sekantor karena mereka lebih lama tinggal dan lebih mengenal daerah itu',
        'Datang dan meminta rekan yang paham untuk menerjemahkan'
      ],
      scores: [2, 3, 5, 1, 4]
    },
    steps: [
      { t: 'say', b: '<b>Sosial budaya:</b> adaptif, inklusif, mau belajar. Lingkungan baru = kesempatan membaur, bukan alasan menjauh.' },
      { t: 'tap', b: 'Ketuk <b>kondisi barunya</b> dan <b>kesempatan</b> yang datang.', targets: ['adat dan bahasanya berbeda', 'mengundang pegawai baru'] },
      { t: 'show', b: 'Saran rekan = <b>pengaruh negatif</b>. Soal TKP sering menguji: ikut arus atau tidak?', marks: [['q', 'menyarankan Anda tidak perlu datang', 'trap'], ['q', 'Sikap Anda…', 'ask']] },
      { t: 'elim', b: 'Coret tangga 1–2 (dua-duanya tidak datang).', bad: [3, 0], why: { 3: 'Ikut arus → 1', 0: 'Menjauh karena beda bahasa → 2' } },
      { t: 'show', b: 'Ketiganya datang. Bedanya: siapa yang <b>berusaha membaur sendiri</b>?', marks: [[2, 'Menghadiri undangan', 'link'], [2, 'belajar bahasa dan adat setempat', 'link'], [1, 'jika kebetulan tidak ada pekerjaan', 'trap'], [4, 'meminta rekan yang paham untuk menerjemahkan', 'ctx']] },
      { t: 'pick', b: 'Mana skor 5?', ans: 2, why: 'Hadir + belajar = adaptasi aktif. Minta diterjemahkan (4) baik tapi bergantung pada orang lain; sesekali saja (3) setengah hati. Perhatikan: opsi D yang paling panjang justru skor 1.' },
      { t: 'tip', b: 'Daerah/kantor baru: hadir + belajar adat & bahasa. Ikut arus rekan yang negatif = skor terendah.' }
    ]
  },

  /* ============================ TWK ============================ */
  {
    id: 'twk-tipe', unit: 'twk', icon: '⚡', title: 'Hafalan atau Kasus? 3 Detik',
    steps: [
      { t: 'say', b: '<b>Detik pertama: tentukan TIPE soal.</b><br>📚 Ada tanggal / pasal / tokoh / lembaga → <b>HAFALAN</b>: tahu = klik, tidak tahu = eliminasi & tebak (≤ 20 detik).<br>🧩 Ada cerita / situasi → <b>KASUS</b>: cari nilai yang diuji, pilih opsi terkuat (±30–40 detik).' },
      { t: 'pick', q: '“Lembaga yang berwenang memutus perselisihan tentang hasil pemilihan umum adalah…”', opts: ['Hafalan', 'Kasus'], ans: 0, why: 'Kata “lembaga… berwenang” = hafalan. Jawabannya Mahkamah Konstitusi (Pasal 24C). Tahu → 5 detik selesai.' },
      { t: 'pick', q: '“Di kampung Anda, sekelompok pemuda melarang warga pendatang ikut kegiatan ronda. Sikap yang paling tepat…”', opts: ['Hafalan', 'Kasus'], ans: 1, why: 'Ada situasi → kasus. Nilai yang diuji: Bhinneka Tunggal Ika / persatuan → pilih opsi yang inklusif & lewat musyawarah.' },
      { t: 'pick', q: '“Rumusan dasar negara yang disampaikan Mr. Soepomo pada 31 Mei 1945 antara lain…”', opts: ['Hafalan', 'Kasus'], ans: 0, why: 'Tanggal + tokoh = hafalan. Jangan lebih dari 20 detik di soal ini.' },
      { t: 'tip', b: 'Tanggal/pasal/tokoh/lembaga = hafalan (≤ 20 dtk, tebak kalau tidak tahu). Cerita = kasus (±30–40 dtk: cari nilai → opsi terkuat).' }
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

  {
    id: 'twk-sejarah', unit: 'twk', icon: '📜', title: 'Lupa Tanggal? Pakai Urutan Logis',
    soal: {
      q: 'Peristiwa berikut yang terjadi paling awal adalah…',
      opts: ['Sidang pertama PPKI', 'Perumusan Piagam Jakarta', 'Sidang pertama BPUPKI', 'Pembentukan PPKI', 'Proklamasi kemerdekaan'],
      ans: 2
    },
    steps: [
      { t: 'say', b: 'Tidak hafal tanggalnya? Pakai <b>urutan logis</b>:<br>BPUPKI <b>menyelidiki</b> → Panitia Sembilan merumuskan <b>Piagam Jakarta</b> → PPKI <b>dibentuk</b> → <b>Proklamasi</b> → PPKI <b>bersidang</b> (18 Agustus).<div class="boxes"><span class="on">29 Mei<br>BPUPKI</span><span>22 Jun<br>Piagam</span><span>7 Agt<br>PPKI</span><span>17 Agt<br>Prokl.</span><span>18 Agt<br>Sidang</span></div>' },
      { t: 'show', b: 'Kata kunci pertanyaan: <b>paling awal</b>.', marks: [['q', 'paling awal', 'ask']] },
      { t: 'elim', b: 'Coret yang pasti <b>di ujung</b> urutan.', bad: [0, 4], why: { 0: 'Sidang PPKI 18 Agustus — sehari setelah proklamasi', 4: 'Proklamasi 17 Agustus' } },
      { t: 'elim', b: 'Coret yang lahir <b>setelah BPUPKI bekerja</b>.', bad: [1, 3], why: { 1: 'Piagam Jakarta 22 Juni, hasil kerja masa reses BPUPKI', 3: 'PPKI dibentuk 7 Agustus, setelah BPUPKI dibubarkan' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Sidang I BPUPKI: 29 Mei – 1 Juni 1945. Logika “menyelidiki dulu, baru mempersiapkan” sudah cukup.' },
      { t: 'tip', b: 'Urutan 1945: BPUPKI (29 Mei) → Piagam Jakarta (22 Jun) → PPKI dibentuk (7 Agt) → Proklamasi → Sidang PPKI (18 Agt).' }
    ]
  },
  {
    id: 'twk-pasal', unit: 'twk', icon: '📖', title: 'Pasal Kembar: 27(3) vs 30(1)',
    soal: {
      q: 'Ketentuan bahwa setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara diatur dalam UUD NRI 1945 Pasal…',
      opts: ['27 ayat (3)', '28E ayat (3)', '30 ayat (1)', '31 ayat (1)', '33 ayat (3)'],
      ans: 2
    },
    steps: [
      { t: 'say', b: 'Pasal yang <b>mirip bunyinya</b> paling sering dijadikan jebakan:<br>🛡️ <b>27 (3)</b> → upaya <b>PEMBELAAN</b> negara<br>🪖 <b>30 (1)</b> → usaha <b>PERTAHANAN DAN KEAMANAN</b> negara' },
      { t: 'tap', b: 'Ketuk <b>kata pembeda</b> di soal.', targets: ['pertahanan dan keamanan'] },
      { t: 'show', b: 'Opsi A adalah pasal “kembaran” — jebakan utama.', marks: [[0, '27 ayat (3)', 'trap']] },
      { t: 'elim', b: 'Coret pasal yang topiknya jauh.', bad: [1, 3, 4], why: { 1: '28E (3): kebebasan berserikat, berkumpul, berpendapat', 3: '31 (1): hak mendapat pendidikan', 4: '33 (3): kekayaan alam dikuasai negara' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: '“Pertahanan dan keamanan” = Pasal 30 ayat (1).' },
      { t: 'pick', q: 'Kalau soalnya berbunyi “berhak dan wajib ikut serta dalam upaya <b>PEMBELAAN</b> negara”?', opts: ['Pasal 27 ayat (3)', 'Pasal 30 ayat (1)'], ans: 0, why: 'Pembelaan → 27 (3). Hafalkan sebagai pasangan.' },
      { t: 'tip', b: 'Pembelaan negara = 27 (3). Pertahanan & keamanan = 30 (1). Pendidikan = 31. Ekonomi & SDA = 33. Agama = 29.' }
    ]
  },
  {
    id: 'twk-bhinneka', unit: 'twk', icon: '🌈', title: 'Kasus Bhinneka: Inklusif',
    soal: {
      q: 'Di sebuah perumahan, panitia peringatan hari kemerdekaan hanya melibatkan warga dari satu suku karena dianggap lebih mudah diatur. Warga lain merasa tersisih dan mulai enggan mengikuti kegiatan lingkungan. Sikap yang paling mencerminkan semangat Bhinneka Tunggal Ika adalah…',
      opts: [
        'Membentuk panitia tandingan dari warga yang tersisih',
        'Mengusulkan agar kepanitiaan dibuka untuk semua warga melalui musyawarah lingkungan',
        'Membiarkan karena yang penting acara tetap berjalan',
        'Melaporkan panitia ke polisi atas tindakan diskriminasi',
        'Tidak ikut kegiatan apa pun sebagai bentuk protes'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: '<b>Bhinneka Tunggal Ika:</b> berbeda tapi satu. Jawaban benar <b>menyatukan</b> lewat <b>musyawarah</b> — bukan membalas, bukan memecah, bukan cuek.' },
      { t: 'show', b: 'Nilai yang diuji tertulis jelas.', marks: [['q', 'semangat Bhinneka Tunggal Ika', 'ask']] },
      { t: 'tap', b: 'Ketuk <b>sumber masalah</b> dan <b>dampaknya</b>.', targets: ['hanya melibatkan warga dari satu suku', 'merasa tersisih'] },
      { t: 'elim', b: 'Coret yang <b>memecah</b> atau <b>membalas</b>.', bad: [0, 4], why: { 0: 'Panitia tandingan = memecah warga', 4: 'Protes dengan menarik diri = makin terpecah' } },
      { t: 'elim', b: 'Coret yang <b>cuek</b> atau <b>berlebihan</b>.', bad: [2, 3], why: { 2: 'Apatis', 3: 'Langsung ke polisi melewati musyawarah' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Kata kunci jawaban: <b>semua warga</b> + <b>musyawarah</b>.' },
      { t: 'tip', b: 'Bhinneka: inklusif + musyawarah. Tandingan, boikot, cuek, atau langsung lapor polisi = salah.' }
    ]
  },
  {
    id: 'twk-demokrasi', unit: 'twk', icon: '🗳️', title: 'Menolak Kebijakan dengan Benar',
    soal: {
      q: 'Sebuah kebijakan pemerintah daerah tentang penataan pasar ditolak oleh sebagian pedagang. Mereka berencana menutup jalan utama kota sebagai bentuk protes. Sebagai warga negara yang baik, cara menyampaikan penolakan yang paling tepat adalah…',
      opts: [
        'Menutup jalan utama agar suara pedagang lebih didengar',
        'Menyampaikan aspirasi melalui DPRD atau unjuk rasa damai sesuai aturan',
        'Menyebarkan tuduhan di media sosial bahwa kepala daerah korupsi',
        'Menerima saja kebijakan itu tanpa menyampaikan pendapat',
        'Mogok berjualan selamanya sampai kebijakan dicabut'
      ],
      ans: 1
    },
    steps: [
      { t: 'say', b: '<b>Demokrasi Pancasila:</b> boleh menolak — dijamin Pasal 28E (3) — asal lewat <b>jalur resmi</b> dan <b>damai</b>.' },
      { t: 'tap', b: 'Ketuk <b>sikap pedagang</b> dan <b>rencana caranya</b>.', targets: ['ditolak oleh sebagian pedagang', 'menutup jalan utama kota'] },
      { t: 'show', b: 'Yang ditanya <b>CARA</b>, bukan boleh/tidaknya menolak.', marks: [['q', 'cara menyampaikan penolakan yang paling tepat', 'ask']] },
      { t: 'elim', b: 'Coret cara yang <b>merugikan umum</b> atau <b>melanggar hukum</b>.', bad: [0, 2, 4], why: { 0: 'Mengganggu ketertiban umum', 2: 'Fitnah tanpa bukti', 4: 'Ekstrem & merugikan diri sendiri' } },
      { t: 'elim', b: 'Coret yang <b>apatis</b>.', bad: [3], why: { 3: 'Hak berpendapat dijamin — diam bukan sikap terbaik' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Kata kunci: <b>DPRD</b>, <b>aspirasi</b>, <b>damai</b>, <b>sesuai aturan</b>.' },
      { t: 'tip', b: 'Menolak kebijakan: lewat DPRD/dengar pendapat/unjuk rasa damai berizin/gugatan hukum. Blokir jalan, fitnah, mogok ekstrem, atau diam = salah.' }
    ]
  },
  {
    id: 'twk-bela', unit: 'twk', icon: '🪖', title: 'Bela Negara ASN: Ancaman Non-Militer',
    soal: {
      q: 'Seorang ASN di bagian perizinan mendapat tawaran imbalan besar dari pihak asing untuk menyerahkan data tata ruang wilayah perbatasan yang bersifat rahasia. Wujud bela negara yang paling tepat dilakukan ASN tersebut adalah…',
      opts: [
        'Menolak tawaran dan melaporkannya kepada pimpinan serta aparat berwenang',
        'Menerima tawaran asalkan data yang diberikan bukan bagian yang paling penting',
        'Menolak tawaran secara halus agar hubungan baik tetap terjaga',
        'Mengunggah kronologi tawaran itu di media sosial sebagai peringatan',
        'Mengabaikan tawaran karena urusan keamanan bukan wewenangnya'
      ],
      ans: 0
    },
    steps: [
      { t: 'say', b: 'Bela negara bukan cuma angkat senjata. Bagi ASN: <b>menjaga rahasia negara</b>, menolak suap, dan <b>melapor ke jalur resmi</b> adalah bela negara.' },
      { t: 'tap', b: 'Ketuk <b>siapa</b> penawarnya dan <b>sifat datanya</b>.', targets: ['pihak asing', 'bersifat rahasia'] },
      { t: 'show', b: 'Umpan untuk menggoyahkan — abaikan.', marks: [['q', 'imbalan besar', 'trap'], ['q', 'Wujud bela negara yang paling tepat', 'ask']] },
      { t: 'elim', b: 'Coret yang <b>menerima</b> atau <b>cuek</b>.', bad: [1, 4], why: { 1: 'Tetap membocorkan rahasia negara', 4: 'Ancaman negara urusan semua warga' } },
      { t: 'elim', b: 'Coret yang <b>tidak lewat jalur resmi</b>.', bad: [3], why: { 3: 'Memviralkan bisa mengganggu penyelidikan' } },
      { t: 'show', b: 'Dua-duanya menolak. Pola integritas: <b>tolak + lapor resmi</b> > tolak saja.', marks: [[0, 'melaporkannya kepada pimpinan serta aparat berwenang', 'link'], [2, 'secara halus agar hubungan baik tetap terjaga', 'trap']] },
      { t: 'pick', b: 'Jawabanmu?', ans: 0, why: 'Menolak + melapor = mencegah tawaran yang sama ke pegawai lain. Menolak halus membiarkan ancamannya tetap ada.' },
      { t: 'tip', b: 'Bela negara ASN: jaga rahasia negara, tolak + lapor resmi. Spionase, suap, dan hoaks = ancaman non-militer.' }
    ]
  },
  {
    id: 'twk-efektif', unit: 'twk', icon: '✍️', title: 'Kalimat Efektif: Buru Kata Kembar',
    soal: {
      q: 'Kalimat berikut yang efektif adalah…',
      opts: [
        'Para hadirin dimohon untuk berdiri.',
        'Agar supaya lulus, ia belajar setiap hari.',
        'Banyak pegawai-pegawai yang hadir tepat waktu.',
        'Hadirin dimohon berdiri.',
        'Ia adalah merupakan pegawai teladan.'
      ],
      ans: 3
    },
    steps: [
      { t: 'say', b: 'Kalimat tidak efektif biasanya punya <b>dua kata yang maknanya sama</b>. Hafalkan pasangan favorit soal:<br><b>para hadirin · agar supaya · banyak + kata ulang · adalah merupakan · sejak dari · demi untuk</b>' },
      { t: 'show', b: 'Cari pasangan kembarnya di tiap opsi.', marks: [[0, 'Para hadirin', 'trap'], [1, 'Agar supaya', 'trap'], [2, 'Banyak pegawai-pegawai', 'trap'], [4, 'adalah merupakan', 'trap']] },
      { t: 'elim', b: 'Coret semua yang punya kata kembar.', bad: [0, 1, 2, 4], why: { 0: '“para” + “hadirin” sudah jamak', 1: '“agar” = “supaya”', 2: '“banyak” + kata ulang = dobel jamak', 4: '“adalah” = “merupakan”' } },
      { t: 'pick', b: 'Tinggal satu.', ans: 3, why: 'Opsi yang paling ringkas tanpa kehilangan makna biasanya yang efektif.' },
      { t: 'tip', b: 'Kalimat efektif: buru kata kembar (para hadirin, agar supaya, banyak + ulang, adalah merupakan, sejak dari, demi untuk). Yang ringkas biasanya benar.' }
    ]
  },

  /* ============================ TIU ============================ */
  {
    id: 'tiu-strategi', unit: 'tiu', icon: '🧭', title: 'Peta Kerja TIU: 2 Putaran',
    soal: {
      q: 'Kamu sedang di soal TIU nomor 43: enam orang duduk melingkar dengan enam syarat posisi. Sudah 40 detik membaca, belum ketemu titik awalnya. Masih ada 22 soal TIU lain yang belum disentuh. Langkah terbaikmu…',
      opts: [
        'Terus kerjakan sampai ketemu, sayang kalau sudah dibaca',
        'Kosongkan dulu, lanjut ke soal berikutnya',
        'Isi satu jawaban tebakan, tandai ragu-ragu, lanjut ke soal berikutnya',
        'Baca ulang soal dari awal pelan-pelan sampai paham',
        'Pilih “tidak dapat ditentukan” karena soalnya rumit'
      ],
      ans: 2
    },
    steps: [
      { t: 'say', b: '<b>Fakta kunci TIU:</b> 35 soal · benar = 5 · salah = 0 · kosong = 0.<br>→ <b>Tidak ada minus</b>, dan <b>semua soal nilainya sama</b>: deret 15 detik = analitis 3 menit.<br>Jadi strateginya: <b>ambil dulu semua poin yang murah</b>, soal mahal belakangan.' },
      { t: 'say', b: '<b>3 kelompok kecepatan:</b><br>⚡ <b>KILAT ≤ 30 dtk</b> — silogisme, kontraposisi/negasi, analogi kata, deret, figural, hitung yang opsinya berdekatan (cek satuan/sisa 9)<br>🟡 <b>SEDANG ≤ 60 dtk</b> — perbandingan P vs Q, soal cerita, penalaran induktif<br>🐢 <b>LAMA 2–3 mnt</b> — analitis posisi/jadwal dengan banyak syarat, soal cerita berlapis, figural rumit<br><small>Label ini ada di setiap materi TIU di peta belajar.</small>' },
      { t: 'pick', q: 'Soal: “2, 3, 5, 8, 12, 17, …”. Masuk kelompok mana?', opts: ['⚡ Kilat — kerjakan sekarang', '🟡 Sedang', '🐢 Lama — tunda'], ans: 0, why: 'Deret: selisih 1, 2, 3, 4, 5 → berikutnya +6 = 23. Belasan detik.' },
      { t: 'pick', q: 'Soal: “Tujuh kotak A–G disusun bertingkat dengan lima syarat… <b>Jika</b> C di atas E, manakah yang pasti benar?”', opts: ['⚡ Kilat — kerjakan sekarang', '🟡 Sedang', '🐢 Lama — tunda'], ans: 2, why: 'Analitis banyak syarat + syarat tambahan “jika…” = paling makan waktu. Isi tebakan, tandai, putaran 2.' },
      { t: 'pick', q: 'Soal: “P = 3/7, Q = 4/9. Hubungan P dan Q…”', opts: ['⚡ Kilat — kerjakan sekarang', '🟡 Sedang', '🐢 Lama — tunda'], ans: 0, why: 'Satu kali kali-silang (27 vs 28) → selesai. Perbandingan P vs Q bisa kilat kalau pakai jurus, bisa lama kalau dihitung tuntas.' },
      { t: 'say', b: '<b>Alur 2 putaran</b> — kerjakan <b>berurutan</b> dari nomor pertama TIU, jangan lompat-lompat mencari soal (mencari juga makan waktu):<br>1️⃣ Buka soal → <b>3 detik kenali tipenya</b>.<br>2️⃣ ⚡/🟡 → kerjakan pakai jurus.<br>3️⃣ 🐢, atau sudah <b>60 detik tanpa arah</b> → <b>isi tebakan terbaik</b>, tandai <b>ragu-ragu</b>, lanjut.<br>4️⃣ Sampai nomor TIU terakhir → <b>putaran 2</b>: buka yang ditandai, mulai dari yang paling menjanjikan.' },
      { t: 'elim', b: 'Kembali ke soal nomor 43. Coret dua jebakan “sayang waktu”.', bad: [0, 3], why: { 0: 'Jebakan “sudah terlanjur”: 3 menit di 1 soal = kehilangan 4–6 soal kilat', 3: 'Baca ulang tanpa titik awal = waktu habis di satu soal' } },
      { t: 'elim', b: 'Coret yang membuang poin.', bad: [1, 4], why: { 1: 'Kosong = pasti 0. Kalau waktu habis sebelum kembali, peluang poinnya hilang', 4: '“Tidak dapat ditentukan” harus dibuktikan, bukan tebakan otomatis' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Tebakan terisi = tetap punya peluang poin. Ditandai = gampang dicari di putaran 2.' },
      { t: 'say', b: '<b>Target waktu yang wajar</b> (SKD 100 menit, 110 soal):<br>TWK 30 soal × ±30 dtk = <b>±15 mnt</b><br>TKP 45 soal × ±30 dtk = <b>±22 mnt</b><br>TIU 35 soal × ±60 dtk = <b>±35 mnt</b> (putaran 1)<br>→ semua terisi dalam <b>±72 menit</b>, sisa <b>±28 menit</b> untuk soal yang ditandai & cek ulang.<br><small>Satu soal macet? TWK/TKP maksimal 60 dtk, TIU 90 dtk → isi tebakan, tandai, lanjut.</small><br>2 menit terakhir masih ada yang belum yakin? Pakai jurus <b>Tebak Cerdas</b> — pastikan semua terisi.' },
      { t: 'tip', b: 'TIU: semua soal nilainya sama → ambil yang murah dulu. Kenali tipe 3 detik → ⚡/🟡 kerjakan, 🐢 atau 60 detik buntu → isi tebakan + tandai → putaran 2. Jangan pernah ada yang kosong.' }
    ]
  },
  {
    id: 'tiu-silogisme', unit: 'tiu', speed: 'kilat', icon: '🔗', title: 'Silogisme: Coret Kata Kembar',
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
    id: 'tiu-implikasi', unit: 'tiu', speed: 'kilat', icon: '🔄', title: 'Kontraposisi & Negasi Kilat',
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
    id: 'tiu-analogi', unit: 'tiu', speed: 'kilat', icon: '🔁', title: 'Analogi: Kalimat Penghubung',
    soal: { q: 'PETANI : CANGKUL = … : …', opts: ['Nelayan : Laut', 'Penulis : Pena', 'Dokter : Pasien', 'Guru : Sekolah', 'Pelukis : Lukisan'], ans: 1 },
    steps: [
      { t: 'say', b: '<b>Jurus kalimat penghubung:</b> buat satu kalimat pendek yang menghubungkan pasangan di soal, lalu uji <b>kalimat yang sama</b> ke tiap opsi. Biasanya hanya satu yang lolos.' },
      { t: 'tap', b: 'Ketuk dua kata di soal.', targets: ['PETANI', 'CANGKUL'] },
      { t: 'say', b: 'Kalimatnya: <b>“PETANI bekerja memakai CANGKUL”</b> (orang → alat kerjanya).<br>Kalimat yang spesifik = penyaring yang tajam.' },
      { t: 'elim', b: 'Uji kalimat yang sama. Coret yang tidak lolos.', bad: [0, 2, 3, 4], why: { 0: 'Nelayan memakai laut? ✗ — laut itu tempat kerja', 2: 'Dokter memakai pasien? ✗ — pasien yang dilayani', 3: 'Guru memakai sekolah? ✗ — sekolah itu tempat kerja', 4: 'Pelukis memakai lukisan? ✗ — lukisan itu hasil kerja' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Penulis bekerja memakai pena. ±10 detik.' },
      { t: 'pick', q: 'Kilat: <b>AIR : HAUS = MAKANAN : …</b>', opts: ['Kenyang', 'Lapar', 'Nasi', 'Piring'], ans: 1, why: 'Kalimat: “AIR menghilangkan HAUS” → makanan menghilangkan LAPAR. Jebakan: “kenyang” (hasilnya, bukan yang dihilangkan).' },
      { t: 'tip', b: 'Analogi: kalimat penghubung yang spesifik (alat, tempat, hasil, bagian, lawan, sebab-akibat) → uji ke tiap opsi. Lolos lebih dari satu? Pertajam kalimatnya.' }
    ]
  },
  {
    id: 'tiu-deret', unit: 'tiu', speed: 'kilat', icon: '📈', title: 'Deret: Arah → Selisih → Rasio → Lompat',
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
    id: 'tiu-matriks', unit: 'tiu', speed: 'kilat', icon: '🧩', title: 'Matriks Figural: Satu Atribut per Kali',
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
  },
  {
    id: 'tiu-satuan', unit: 'tiu', speed: 'kilat', icon: '🎯', title: 'Angka Satuan & Estimasi',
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
    id: 'tiu-sembilan', unit: 'tiu', speed: 'kilat', icon: '9️⃣', title: 'Cek Sisa 9: Jawaban Ketahuan Tanpa Hitung',
    soal: { q: '386 × 47 = …', opts: ['18.132', '18.142', '18.152', '18.242', '18.042'], ans: 1 },
    steps: [
      { t: 'say', b: 'Semua opsi berakhiran <b>2</b> → jurus angka satuan mentok. Opsinya juga berdekatan → estimasi mentok.<br>Pakai <b>sisa 9</b>: jumlahkan digit sampai tinggal 1 angka (9 dianggap 0).<br>Sifat ajaibnya: <b>sisa(a × b) = sisa(a) × sisa(b)</b>. Berlaku juga untuk + dan −.' },
      { t: 'say', b: '386 → 3+8+6 = 17 → 1+7 = <b>8</b><br>47 → 4+7 = 11 → 1+1 = <b>2</b><br>8 × 2 = 16 → 1+6 = <b>7</b><br>→ Jawaban yang benar <b>harus bersisa 7</b>.' },
      { t: 'elim', b: 'Jumlahkan digit tiap opsi, coret yang bukan 7.', bad: [0, 2, 3, 4], why: { 0: '1+8+1+3+2 = 15 → 6', 2: '1+8+1+5+2 = 17 → 8', 3: '1+8+2+4+2 = 17 → 8', 4: '1+8+0+4+2 = 15 → 6' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Tanpa mengalikan 386 × 47 sama sekali. Menjumlahkan digit jauh lebih cepat daripada perkalian bersusun.' },
      { t: 'pick', q: 'Kilat: 2.345 + 1.278 + 3.416 = …', opts: ['7.029', '7.039', '7.049', '7.139'], ans: 1, why: 'Satuan sama semua (9). Sisa 9: 5 + 0 + 5 = 10 → 1. Hanya 7.039 (7+0+3+9 = 19 → 1).' },
      { t: 'tip', b: 'Opsi beda di satuan → cek satuan. Satuan sama & opsi rapat → cek sisa 9 (jumlah digit). Opsi berjauhan → estimasi.' }
    ]
  },
  {
    id: 'tiu-pecahan', unit: 'tiu', speed: 'kilat', icon: '🍕', title: 'Pecahan Pivot & Tukar Persen',
    soal: { q: '37,5% dari 64 + 16% dari 25 = …', opts: ['26', '27', '28', '30', '32'], ans: 2 },
    steps: [
      { t: 'say', b: 'Hafal pecahan pivot: <b>12,5% = 1/8, 37,5% = 3/8, 62,5% = 5/8, 16,67% = 1/6, 33,3% = 1/3, 20% = 1/5</b>.<br>Jurus tukar: <b>a% dari b = b% dari a</b>.' },
      { t: 'tap', b: 'Ketuk dua bagian yang bisa “disulap”.', targets: ['37,5% dari 64', '16% dari 25'] },
      { t: 'say', b: '37,5% = <b>3/8</b> → 3/8 × 64 = <b>24</b><br>16% dari 25 = 25% dari 16 = ¼ × 16 = <b>4</b><br>24 + 4 = <b>28</b>' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Tanpa perkalian desimal. ±10 detik.' },
      { t: 'tip', b: '37,5% = 3/8, 12,5% = 1/8, 16,67% = 1/6. a% dari b = b% dari a (16% dari 25 = 25% dari 16).' }
    ]
  },
  {
    id: 'tiu-kuantitatif', unit: 'tiu', speed: 'sedang', icon: '⚖️', title: 'P vs Q: Banding, Jangan Hitung',
    soal: { q: 'P = 49% dari 82\nQ = 82% dari 49\n\nHubungan P dan Q yang tepat adalah…', opts: ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'], ans: 2 },
    steps: [
      { t: 'say', b: '<b>Perbandingan kuantitatif tidak meminta nilai</b> — hanya mana yang lebih besar. Jadi jangan hitung tuntas: <b>coret bagian yang sama</b>, sederhanakan, atau bandingkan per bagian.' },
      { t: 'show', b: 'Isinya sama-sama <b>49 dan 82</b>, hanya posisinya ditukar.', marks: [['q', '49% dari 82', 'kw'], ['q', '82% dari 49', 'kw']] },
      { t: 'say', b: 'Jurus tukar: <b>a% dari b = b% dari a</b>.<br>Jadi P dan Q <b>pasti sama</b> — tanpa menghitung 40,18.' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: '49% × 82 = 49 × 82 ÷ 100 = 82% × 49. ±5 detik.' },
      { t: 'pick', q: 'Kilat: P = 3/7, Q = 4/9. Mana yang benar?', opts: ['P > Q', 'P < Q', 'P = Q', 'Tidak dapat ditentukan'], ans: 1, why: 'Kali silang: 3 × 9 = 27 vs 4 × 7 = 28 → 27 < 28 → P < Q.' },
      { t: 'pick', q: 'Jebakan: x² = 16. P = x, Q = 3. Hubungan P dan Q?', opts: ['P > Q', 'P < Q', 'P = Q', 'Tidak dapat ditentukan'], ans: 3, why: 'x bisa 4 atau −4 → bisa lebih besar, bisa lebih kecil → tidak dapat ditentukan.' },
      { t: 'tip', b: 'P vs Q: jangan hitung tuntas. Coret yang sama, kali silang pecahan, tukar persen. Ada x² atau variabel tanpa batas → curigai “tidak dapat ditentukan”.' }
    ]
  },
  {
    id: 'tiu-opsi', unit: 'tiu', speed: 'sedang', icon: '🔌', title: 'Masukkan Opsi: Tanpa Bikin Persamaan',
    soal: { q: 'Umur ayah sekarang 4 kali umur anaknya. Lima tahun lagi, umur ayah 3 kali umur anaknya. Berapa umur anak sekarang?', opts: ['5 tahun', '8 tahun', '10 tahun', '12 tahun', '15 tahun'], ans: 2 },
    steps: [
      { t: 'say', b: 'Jawabannya <b>satu angka</b> dan opsinya angka bulat? Jangan susun persamaan.<br><b>Masukkan opsi ke soal</b>, mulai dari opsi <b>tengah</b>: kebesaran → coba yang lebih kecil, kekecilan → yang lebih besar. Paling banyak 2–3 kali coba.' },
      { t: 'show', b: 'Yang ditanya umur anak <b>sekarang</b>; syaratnya dua.', marks: [['q', 'Berapa umur anak sekarang?', 'ask'], ['q', '4 kali', 'kw'], ['q', 'Lima tahun lagi', 'kw'], ['q', '3 kali', 'kw']] },
      { t: 'say', b: '<b>Coba opsi tengah: anak 10</b> → ayah 4 × 10 = 40.<br>Lima tahun lagi: ayah 45, anak 15 → 45 = 3 × 15 ✓' },
      { t: 'pick', b: 'Jawabanmu?', ans: 2, why: 'Satu kali coba langsung kena. Kalau tidak cocok, arah selisihnya menunjukkan opsi mana berikutnya.' },
      { t: 'pick', q: 'Kilat: dua bilangan berjumlah 40 dan selisihnya 8. Bilangan yang lebih besar adalah…', opts: ['20', '22', '24', '26', '28'], ans: 2, why: 'Coba opsi tengah 24 → pasangannya 16 → selisih 8 ✓.' },
      { t: 'tip', b: 'Jawaban berupa 1 angka & opsinya bulat → masukkan opsi, mulai dari tengah. Lebih cepat dan anti salah aljabar.' }
    ]
  },
  {
    id: 'tiu-cerita', unit: 'tiu', speed: 'sedang', icon: '🧾', title: 'Soal Cerita: Tanya Dulu, Angka Kemudian',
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
    id: 'tiu-induktif', unit: 'tiu', speed: 'sedang', icon: '🔍', title: 'Penalaran Induktif: Filter Mutlak',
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
    id: 'tiu-analitis', unit: 'tiu', speed: 'lama', icon: '🗓️', title: 'Analitis: Kotak Pasti Dulu',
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
    id: 'tiu-tebak', unit: 'tiu', speed: 'akhir', icon: '🎲', title: 'Tebak Cerdas: Persempit Sebelum Waktu Habis',
    soal: { q: 'Sebuah pekerjaan dapat diselesaikan A dalam 6 hari dan B dalam 12 hari. Jika dikerjakan bersama, pekerjaan itu selesai dalam…', opts: ['3 hari', '4 hari', '6 hari', '8 hari', '9 hari'], ans: 1 },
    steps: [
      { t: 'say', b: 'Waktu mepet? Jangan tebak buta. <b>Coret yang tidak masuk akal</b> dulu — sering tinggal 1–2 opsi tanpa menghitung.<br>Cek berurutan: <b>batas logis</b> (pasti lebih besar/kecil dari apa?) → <b>harus bulat</b> (orang, barang) → <b>kelipatan</b> (perbandingan) → <b>besaran</b> (estimasi).' },
      { t: 'show', b: 'Datanya cuma dua angka. Yang ditanya: kerja <b>bersama</b>.', marks: [['q', 'dikerjakan bersama', 'ask'], ['q', 'A dalam 6 hari', 'kw'], ['q', 'B dalam 12 hari', 'kw']] },
      { t: 'elim', b: '<b>Batas atas:</b> dibantu B, pasti <b>lebih cepat</b> dari A sendirian (6 hari).', bad: [2, 3, 4], why: { 2: 'Sama dengan A sendirian — bantuan B sia-sia?', 3: 'Lebih lama dari A sendirian', 4: 'Lebih lama dari A sendirian' } },
      { t: 'elim', b: '<b>Batas bawah:</b> kalau B secepat A, bersama = 6 ÷ 2 = 3 hari. B lebih lambat → hasilnya <b>pasti lebih dari 3</b>.', bad: [0], why: { 0: 'Hanya mungkin kalau B secepat A' } },
      { t: 'pick', b: 'Jawabanmu?', ans: 1, why: 'Ketemu tanpa menghitung pecahan. (Cek: 1/6 + 1/12 = 3/12 = 1/4 → 4 hari.)' },
      { t: 'pick', q: 'Kilat kelipatan: siswa laki-laki : perempuan = 3 : 5. Jumlah siswa yang <b>mungkin</b> adalah…', opts: ['30', '36', '40', '42'], ans: 2, why: 'Total harus kelipatan 3 + 5 = 8 → hanya 40.' },
      { t: 'say', b: '<b>Masih tersisa 2–3 opsi dan waktu habis?</b> Pilih salah satu tanpa ragu — peluangmu sudah naik dari 1/5 ke 1/3 atau 1/2.<br>Benar-benar buta (belum sempat dibaca)? Isi <b>satu huruf yang sama</b> untuk semuanya supaya tidak buang detik memilih.' },
      { t: 'tip', b: 'Tebak cerdas: batas logis → harus bulat → kelipatan perbandingan → estimasi besaran. Sisa 2 opsi = peluang 50%. Jangan pernah ada soal kosong.' }
    ]
  }
];
