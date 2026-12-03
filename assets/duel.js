/* Kilat SKD — Duel Opsi: dua opsi yang sama-sama terdengar baik, pilih yang skornya lebih tinggi.
 * Format: [aspek, situasi, opsi MENANG, opsi KALAH, nomor aturan, alasan]
 */
(function () {
  'use strict';
  window.DUEL_RULES = {
    tkp: [
      ['Aturan & etika dulu', 'Opsi yang melanggar SOP/etika — walau niatnya baik — kalah.'],
      ['Selesaikan masalah inti', 'Menyelesaikan akar masalah > meredam gejala (minta maaf, minta sabar, menghindar).'],
      ['Aktif sekarang', 'Bertindak sendiri sekarang > lapor lalu menunggu, “nanti”, atau diam.'],
      ['Ukur skala pelanggaran', 'Serius (pungli, korupsi, radikal, data bocor) → lapor jalur resmi. Ringan → tegur dulu.'],
      ['Tuntas & dipastikan', 'Ada tindak lanjut/pengecekan > berhenti setengah jalan.'],
      ['Kolaborasi', 'Bantu & libatkan > ambil alih, lempar tugas, atau kerja sendiri.'],
      ['Kepentingan dinas di atas pribadi', 'Tujuan organisasi/umum > pengakuan, kenyamanan, atau urusan pribadi.']
    ],
    twk: [
      ['Coret ekstrem & melanggar hukum', 'Kekerasan, melarang total, memaksakan, main hakim sendiri.'],
      ['Coret apatis', 'Diam, cuek, golput, menarik diri.'],
      ['Jalur resmi', 'Lapor/gugat/aspirasi lewat lembaga resmi > viral, diam-diam, jalur sendiri.'],
      ['Untuk semua pihak', 'Kepentingan umum & inklusif > golongan, suku, atau diri sendiri.'],
      ['Paling kuat & lengkap', 'Dua-duanya benar? Pilih yang paling utuh: tolak + lapor > tolak saja.']
    ]
  };

  const TKP = [
    ['pelayanan', 'Warga marah karena antrean sangat lama.', 'Meminta maaf lalu membuka loket tambahan bersama rekan', 'Meminta maaf dan meminta warga bersabar menunggu giliran', 2, 'Maaf + sabar hanya meredam gejala; loket tambahan menyelesaikan antreannya.'],
    ['pelayanan', 'Kerabat Anda minta didahulukan di loket.', 'Menyapa ramah dan memintanya mengambil nomor antrean', 'Mendahulukannya karena urusannya hanya tanda tangan sebentar', 1, 'Mendahulukan kerabat melanggar keadilan layanan, sesingkat apa pun.'],
    ['pelayanan', 'Warga lansia kesulitan mengisi formulir daring.', 'Mendampingi langsung sampai formulirnya terkirim', 'Memberikan panduan tertulis langkah-langkah mengisi formulir', 5, 'Mendampingi sampai terkirim = tuntas; panduan masih membiarkan ia kesulitan.'],
    ['pelayanan', 'Berkas warga kurang satu dokumen, ia datang dari jauh.', 'Menjelaskan dengan empati dan membantu cara mengurus dokumennya', 'Menerima berkas dulu, dokumen yang kurang boleh menyusul', 1, 'Menerima berkas tidak lengkap melanggar SOP — jebakan “terlalu baik”.'],
    ['pelayanan', 'Warga bertanya urusan di luar bidang Anda.', 'Mengantarnya ke petugas yang tepat dan memastikan ia dilayani', 'Menjelaskan bahwa itu bukan bidang Anda dan menunjukkan meja lain', 5, 'Mengantar + memastikan = tuntas; sekadar menunjuk = melempar.'],
    ['pelayanan', 'Keluhan tentang layanan unit Anda viral di media sosial.', 'Menghubungi warga, mencari penyebab, lalu memperbaiki prosedur', 'Membuat klarifikasi di media sosial bahwa unit sudah sesuai SOP', 2, 'Memperbaiki akar masalah > membela diri di media sosial.'],
    ['pelayanan', 'Jam layanan hampir habis, masih ada tiga warga antre.', 'Tetap melayani ketiganya sampai selesai', 'Meminta mereka datang lagi besok dengan nomor prioritas', 5, 'Tuntas hari ini > menunda, walau diberi prioritas.'],
    ['pelayanan', 'Warga memberi amplop sebagai tanda terima kasih.', 'Menolak dengan sopan dan menjelaskan layanan ini tanpa biaya', 'Menerima lalu menyerahkannya ke kas kantor', 1, 'Menerima imbalan dalam bentuk apa pun melanggar aturan layanan.'],
    ['pelayanan', 'Sistem antrean daring error, warga bingung.', 'Mengatur antrean manual sementara dan melapor ke tim TI', 'Melapor ke tim TI dan meminta warga menunggu perbaikan', 2, 'Warga tetap terlayani selama perbaikan; menunggu = masalah warga belum selesai.'],
    ['jejaring', 'Rekan unit lain meminta data yang Anda kelola untuk tugasnya.', 'Membagikan data sesuai prosedur dan menanyakan kebutuhannya', 'Memintanya mengajukan surat resmi ke atasan terlebih dahulu', 6, 'Kolaborasi sesuai prosedur > memperpanjang birokrasi.'],
    ['jejaring', 'Rekan kewalahan menjelang tenggat tugasnya.', 'Menawarkan bantuan setelah tugas utama Anda aman', 'Mengambil alih tugasnya agar cepat selesai', 6, 'Bantu tanpa mengambil alih; tugas sendiri tetap prioritas.'],
    ['jejaring', 'Dalam rapat lintas unit, usulan Anda tidak dipakai.', 'Menerima keputusan dan mendukung pelaksanaannya', 'Menerima keputusan tetapi mencatat keberatan untuk diangkat lagi', 6, 'Mendukung keputusan bersama > menyimpan keberatan.'],
    ['jejaring', 'Anda diajak bergabung forum pegawai lintas instansi.', 'Bergabung dan aktif berbagi praktik baik', 'Bergabung tetapi hanya menyimak agar tidak salah bicara', 3, 'Aktif berkontribusi > hadir pasif.'],
    ['jejaring', 'Rekan senior menyimpan informasi penting untuk dirinya.', 'Mengajaknya berdiskusi tentang pentingnya berbagi informasi tim', 'Mencari informasi itu sendiri dari sumber lain', 2, 'Menyelesaikan akar (budaya tidak berbagi) > mengakali sendiri.'],
    ['sosbud', 'Rekan baru dari daerah lain sering menyendiri.', 'Mengajaknya makan siang dan mengenalkannya ke rekan lain', 'Memberinya waktu beradaptasi sendiri terlebih dahulu', 3, 'Proaktif merangkul > menunggu.'],
    ['sosbud', 'Ada candaan bernada SARA di grup kantor.', 'Mengingatkan dengan santun bahwa candaan itu bisa menyinggung', 'Tidak ikut menanggapi dan keluar dari grup', 2, 'Mengingatkan menyelesaikan masalah; keluar grup = menghindar.'],
    ['sosbud', 'Warga sekitar kantor mengadakan kerja bakti hari Minggu.', 'Ikut serta bersama rekan kantor', 'Menyumbang konsumsi karena Minggu adalah waktu keluarga', 3, 'Hadir dan berbaur > menyumbang dari jauh.'],
    ['tik', 'Kantor menerapkan aplikasi persuratan baru.', 'Mempelajarinya lebih dulu dan membantu rekan yang kesulitan', 'Mempelajarinya sesuai jadwal pelatihan resmi', 3, 'Proaktif + menularkan > menunggu jadwal.'],
    ['tik', 'Anda menerima tautan mencurigakan mengatasnamakan BKN.', 'Tidak membuka, melapor ke tim TI, dan memperingatkan rekan', 'Menghapus pesan itu tanpa membukanya', 4, 'Ancaman keamanan data → lapor & cegah korban lain.'],
    ['tik', 'Draf surat dari aplikasi AI terlihat sudah rapi.', 'Memeriksa ulang isi dan datanya sebelum dikirim', 'Langsung mengirim karena hasil AI biasanya sudah akurat', 5, 'Hasil AI wajib dicek ulang.'],
    ['tik', 'Rekan ingin meminjam akun aplikasi kepegawaian Anda.', 'Menolak dan membantunya mengurus akun sendiri', 'Meminjamkan sebentar dengan Anda ikut mengawasi', 1, 'Berbagi akun melanggar keamanan data.'],
    ['tik', 'Atasan meminta laporan dibuat manual, padahal ada aplikasi lebih cepat.', 'Mengerjakan sesuai arahan lalu mengusulkan pemakaian aplikasi', 'Langsung memakai aplikasi karena hasilnya sama saja', 1, 'Patuh arahan + beri masukan > jalan sendiri.'],
    ['profesional', 'Anda menemukan kesalahan di laporan yang sudah terkirim.', 'Segera mengirim ralat dan memberi tahu atasan', 'Memperbaikinya di laporan berikutnya agar tidak terulang', 3, 'Sekarang > nanti; akui dan perbaiki segera.'],
    ['profesional', 'Dua atasan memberi tugas dengan tenggat yang sama.', 'Menyampaikan kondisi ke keduanya dan menyepakati prioritas', 'Mendahulukan tugas dari atasan yang jabatannya lebih tinggi', 2, 'Menyelesaikan konflik prioritas > memilih sepihak.'],
    ['profesional', 'Anda diberi tugas yang belum pernah dikerjakan.', 'Menerima dan mempelajarinya, bertanya bila belum jelas', 'Meminta tugas itu diberikan kepada rekan yang lebih berpengalaman', 6, 'Melempar tugas kalah dari menerima + belajar.'],
    ['profesional', 'Atasan mengkritik hasil kerja Anda di depan rekan.', 'Menerima kritik dan memperbaiki hasil kerja', 'Menerima kritik lalu menjelaskan alasan Anda di depan rekan', 2, 'Fokus perbaikan > membela diri.'],
    ['profesional', 'Grup kantor ramai membahas dukungan ke salah satu calon kepala daerah.', 'Tidak ikut berkomentar dan mengingatkan soal netralitas ASN', 'Tidak ikut berkomentar dan membiarkan diskusi berjalan', 3, 'Mengingatkan (aktif) > diam.'],
    ['profesional', 'Pekerjaan Anda selesai lebih cepat dari jadwal.', 'Memeriksa ulang hasilnya lalu menawarkan bantuan ke tim', 'Menyerahkan hasil dan menunggu tugas berikutnya', 3, 'Inisiatif > menunggu.'],
    ['profesional', 'Anda akan terlambat datang karena macet.', 'Mengabari atasan lebih awal dan mengganti waktu kerja yang hilang', 'Meminta maaf kepada atasan setibanya di kantor', 3, 'Proaktif sebelum terlambat > minta maaf setelahnya.'],
    ['profesional', 'Atasan memberi target yang menurut Anda terlalu berat.', 'Menerima, menyusun strategi, dan melaporkan kendala sejak awal', 'Menyampaikan keberatan dan meminta target diturunkan', 3, 'Berusaha dulu + transparan > menawar.'],
    ['profesional', 'Atasan memberi perintah lisan yang bertentangan dengan SOP.', 'Menyampaikan dengan sopan bahwa perintah itu bertentangan dengan SOP', 'Menjalankan perintah karena atasan yang bertanggung jawab', 1, 'SOP dulu; patuh atasan bukan alasan melanggar.'],
    ['profesional', 'Anda dimutasi ke unit yang tidak sesuai minat.', 'Menerima dan mempelajari tugas baru dengan serius', 'Menerima sambil mengajukan permohonan pindah kembali', 7, 'Kebutuhan organisasi > minat pribadi.'],
    ['profesional', 'Teman kuliah minta dibantu lolos seleksi di instansi Anda.', 'Menolak dan memberinya informasi persyaratan resmi', 'Menolak dan tidak menanggapi pesannya lagi', 2, 'Tetap beri solusi dalam aturan > menolak dingin.'],
    ['radikal', 'Tetangga mulai menolak hormat bendera dan menjauhi warga.', 'Mengajaknya berdialog dan melapor ke RT/aparat bila menguat', 'Menjaga jarak agar keluarga tidak ikut terpengaruh', 4, 'Gejala radikal → dialog + jalur resmi, bukan menghindar.'],
    ['radikal', 'Anda menerima video ajakan melawan pemerintah dengan kekerasan.', 'Tidak menyebarkan dan melapor ke kanal aduan konten resmi', 'Membalas pengirim dengan dalil yang membantah isinya', 4, 'Konten radikal → lapor resmi; berdebat bisa memperkeruh.'],
    ['radikal', 'Rekan menyebut kelompok agama lain sesat di ruang kerja.', 'Menegur dengan santun dan mengajaknya bersikap moderat', 'Mengalihkan pembicaraan agar suasana tidak memanas', 2, 'Meluruskan > mengalihkan.'],
    ['kendali', 'Rekan menyebarkan gosip tentang Anda.', 'Mengajaknya bicara empat mata dengan tenang', 'Membiarkan karena gosip akan hilang sendiri', 3, 'Tenang tapi tetap aktif menyelesaikan.'],
    ['kendali', 'Usulan Anda dipakai atasan tanpa menyebut nama Anda.', 'Ikhlas karena yang penting tujuan unit tercapai', 'Menyampaikan ke atasan bahwa itu usulan Anda', 7, 'Tujuan organisasi > pengakuan pribadi.'],
    ['kendali', 'Warga membentak karena aturan baru yang bukan buatan Anda.', 'Tetap tenang, menjelaskan aturannya, dan menunjukkan jalan keluarnya', 'Tetap tenang dan menyarankannya protes ke pembuat aturan', 2, 'Beri solusi > mengalihkan ke pihak lain.'],
    ['tim', 'Anggota tim Anda sering tidak menyelesaikan bagiannya.', 'Mengajaknya bicara untuk mencari penyebab dan solusinya', 'Membagi ulang tugasnya ke anggota lain', 2, 'Cari akar masalah > memindahkan beban.'],
    ['tim', 'Sebagai ketua, keputusan tim Anda ternyata keliru.', 'Mengakuinya di depan tim dan memimpin perbaikan', 'Memperbaikinya diam-diam agar tim tetap percaya', 1, 'Jujur & bertanggung jawab > menutupi.'],
    ['tim', 'Ada anggota baru yang belum paham tugasnya.', 'Membimbingnya langsung di minggu pertama', 'Memberinya dokumen SOP untuk dipelajari sendiri', 3, 'Membimbing aktif > melepas sendiri.'],
    ['tim', 'Rekan tidak hadir, pekerjaannya dibutuhkan warga hari ini.', 'Mengerjakan bagian yang Anda mampu dan mengabari rekan', 'Meminta warga kembali saat rekan sudah masuk', 3, 'Back-up tim sekarang > menunda layanan.'],
    ['inovasi', 'Cara kerja lama di unit Anda lambat.', 'Mengusulkan cara baru disertai uji coba kecil', 'Langsung menerapkan cara baru agar unit lebih cepat', 1, 'Inovasi tetap lewat persetujuan.'],
    ['inovasi', 'Ide Anda gagal saat diuji coba.', 'Mengevaluasi penyebabnya lalu mencoba perbaikan', 'Kembali ke cara lama yang sudah terbukti', 2, 'Belajar dari kegagalan > menyerah.'],
    ['inovasi', 'Ada pelatihan daring di luar jam kerja.', 'Mengikutinya dan menerapkan hasilnya dalam pekerjaan', 'Mengikutinya untuk menambah sertifikat kompetensi', 7, 'Tujuannya kinerja organisasi, bukan sertifikat pribadi.'],
    ['inovasi', 'Masyarakat mengirim usulan perbaikan lewat kotak saran.', 'Mencatat, membahas di rapat unit, lalu memberi tanggapan', 'Mencatat usulan sebagai bahan evaluasi tahunan', 5, 'Ada tindak lanjut + tanggapan > disimpan.'],
    ['universal', 'Rekan memungut biaya tambahan dari warga.', 'Mengingatkan rekan dan melapor lewat saluran pengaduan resmi', 'Mengingatkan rekan secara pribadi agar tidak mengulanginya', 4, 'Pungli = serius → wajib lapor resmi.'],
    ['universal', 'Lampu ruang layanan mati dan Anda bisa menggantinya.', 'Menggantinya sendiri lalu mencatatnya untuk bagian umum', 'Melapor ke bagian umum agar segera diganti', 3, 'Masalah kecil dalam kemampuanmu → selesaikan sendiri.'],
    ['universal', 'Rekan memakai mobil dinas untuk urusan keluarga.', 'Mengingatkannya bahwa fasilitas dinas bukan untuk pribadi', 'Melaporkannya langsung ke atasan tanpa bicara dengannya', 4, 'Pelanggaran ringan → tegur dulu.']
  ];

  const TWK = [
    ['integritas', 'Pejabat menerima parsel mewah dari rekanan.', 'Menolak dan melaporkannya ke KPK atau unit gratifikasi', 'Menolak dan mengembalikan parsel itu ke pengirim', 5, 'Tolak + lapor > tolak saja.'],
    ['integritas', 'Atasan meminta Anda menaikkan harga di laporan pengadaan.', 'Menolak dan melapor melalui whistleblowing system', 'Menolak dan meminta dipindah ke bagian lain', 3, 'Jalur resmi menghentikan pelanggarannya; pindah hanya menghindar.'],
    ['integritas', 'Panitia seleksi menerima titipan nama dari pejabat.', 'Menilai sesuai ketentuan dan melaporkan titipan itu', 'Menilai sesuai ketentuan tanpa menanggapi titipan', 5, 'Tetap jujur + lapor > jujur sendiri.'],
    ['integritas', 'Saat ujian, teman menawarkan bocoran soal.', 'Menolak dan melaporkannya kepada panitia', 'Menolak dan fokus pada persiapan sendiri', 5, 'Melapor mencegah kecurangan meluas.'],
    ['nasionalisme', 'Produk lokal kalah populer dari produk impor.', 'Membeli produk lokal dan ikut mempromosikannya', 'Mendesak larangan penjualan produk impor di lingkungan', 1, 'Melarang total = ekstrem.'],
    ['nasionalisme', 'Tarian daerah diklaim negara lain.', 'Mendaftarkan dan mendokumentasikan tarian itu secara resmi', 'Ramai-ramai mengecam negara itu di media sosial', 3, 'Jalur resmi > kecaman di media sosial.'],
    ['nasionalisme', 'Remaja lebih suka lagu luar negeri.', 'Mengenalkan lagu daerah dalam kemasan modern', 'Membatasi pemutaran lagu asing di sekolah', 1, 'Membatasi = cenderung chauvinis; mengembangkan budaya sendiri lebih tepat.'],
    ['nasionalisme', 'Mahasiswa berprestasi ditawari bekerja di luar negeri.', 'Menimba pengalaman lalu berkontribusi bagi Indonesia', 'Menolak tawaran karena wajib mengabdi di dalam negeri', 1, '“Wajib menolak” = sikap ekstrem; kontribusi bisa dari mana saja.'],
    ['belanegara', 'Pelajar ingin membela negara di masa damai.', 'Belajar sungguh-sungguh dan berprestasi', 'Mengikuti latihan bela diri ala militer', 5, 'Bela negara non-fisik sesuai peran paling tepat.'],
    ['belanegara', 'Hoaks tentang bencana menyebar di grup keluarga.', 'Memberi klarifikasi dari sumber resmi di grup itu', 'Tidak ikut meneruskan pesan hoaks tersebut', 2, 'Tidak meneruskan saja masih pasif.'],
    ['belanegara', 'Lingkungan Anda rawan pencurian.', 'Ikut ronda bergiliran bersama warga', 'Memasang kamera pengawas di rumah sendiri', 4, 'Menjaga bersama > melindungi diri sendiri.'],
    ['belanegara', 'Anda tahu celah untuk mengurangi pajak secara tidak sah.', 'Membayar pajak sesuai ketentuan', 'Membayar pajak sesuai ketentuan jika diperiksa petugas', 1, 'Taat hukum tanpa syarat.'],
    ['konsensus', 'Rapat RT buntu soal besaran iuran keamanan.', 'Melanjutkan musyawarah untuk mencari titik temu', 'Langsung voting agar rapat cepat selesai', 5, 'Musyawarah mufakat dulu; voting jalan terakhir.'],
    ['konsensus', 'Hasil musyawarah tidak sesuai keinginan Anda.', 'Melaksanakannya dengan ikhlas dan tanggung jawab', 'Melaksanakannya sambil menyiapkan usulan perubahan', 5, 'Menerima hasil musyawarah sepenuhnya.'],
    ['konsensus', 'Jalan desa akan dibangun melewati tanah warga.', 'Musyawarah ganti rugi yang adil dengan pemilik tanah', 'Langsung membangun karena demi kepentingan umum', 1, 'Kepentingan umum tidak boleh memaksakan kehendak.'],
    ['konsensus', 'Dana desa terbatas, usulan warga banyak.', 'Menentukan prioritas melalui musyawarah desa', 'Membagi rata ke semua dusun agar adil', 5, 'Adil ≠ sama rata; prioritas lewat musyawarah.'],
    ['bhinneka', 'Warga pendatang ingin ikut kegiatan adat kampung.', 'Mengajaknya ikut dan mengenalkan maknanya', 'Mempersilakannya menonton karena adat milik warga asli', 4, 'Inklusif > membatasi berdasarkan asal.'],
    ['bhinneka', 'Calon ketua RT diusulkan dari suku mayoritas.', 'Memilih berdasarkan kemampuan dan rekam jejak', 'Memilih calon dari suku sendiri agar mudah berkomunikasi', 4, 'Pilih karena kemampuan, bukan suku.'],
    ['bhinneka', 'Rumah ibadah agama lain dibangun di dekat rumah Anda dengan izin resmi.', 'Menghormati pembangunannya dan menjaga kerukunan', 'Meminta lokasinya dipindah agar tidak menimbulkan gesekan', 1, 'Izin sah → menolak = melanggar hak beribadah.'],
    ['bhinneka', 'Teman beda agama mengundang Anda ke acara keluarganya.', 'Hadir dengan menghormati tata cara keluarganya', 'Tidak hadir tetapi mengirim ucapan selamat', 5, 'Hadir + menghormati paling kuat mewujudkan toleransi.'],
    ['demokrasi', 'Calon kepala desa membagikan uang menjelang pemilihan.', 'Menolak dan melaporkannya ke pengawas pemilihan', 'Menerima uangnya tetapi tetap memilih sesuai hati nurani', 1, 'Menerima politik uang tetap melanggar.'],
    ['demokrasi', 'Anda tidak puas dengan hasil pemilu.', 'Menerima hasil yang sah atau menggugat lewat MK', 'Menyuarakan penolakan lewat media sosial', 3, 'Sengketa hasil → jalur MK.'],
    ['demokrasi', 'Anda kecewa dengan semua calon pemimpin.', 'Tetap menggunakan hak pilih secara bijak', 'Tidak memilih sebagai bentuk protes', 2, 'Golput = apatis.'],
    ['demokrasi', 'Mahasiswa ingin menolak sebuah RUU.', 'Menyampaikan kajian ke DPR dan aksi damai berizin', 'Melakukan aksi mogok makan di depan gedung DPR', 1, 'Mogok makan = ekstrem; aspirasi lewat kajian & aksi damai.']
  ];

  window.DUELS = [];
  [['tkp', TKP], ['twk', TWK]].forEach(([s, rows]) => rows.forEach((r, i) => {
    window.DUELS.push({ id: s + '-' + i, s, a: r[0], c: r[1], w: r[2], l: r[3], r: r[4], y: r[5] });
  }));

  // aturan penentu juga masuk kartu hafalan
  if (window.DECKS) {
    ['twk', 'tkp'].forEach(s => window.DECKS.unshift({
      id: 'aturan-' + s, group: 'Aturan penentu', icon: '⚖️', name: 'Aturan penentu ' + s.toUpperCase(),
      cards: window.DUEL_RULES[s].map((r, i) => ({ f: `${s.toUpperCase()} — aturan #${i + 1}?`, b: `<b>${r[0]}</b><br><small>${r[1]}</small>` }))
    }));
  }
})();
