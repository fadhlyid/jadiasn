/* Simulasi 5 opsi seperti ujian asli.
   TKP: opsi ditulis urut skor 5,4,3,2,1 (diacak saat tampil).
   TWK: opsi pertama = jawaban benar (skor 5), sisanya skor 0. */
(function () {
  const TKP = [
    ['pelayanan', 'Anda bertugas di loket pelayanan KTP. Seorang lansia datang tanpa membawa fotokopi KK yang menjadi syarat, padahal rumahnya cukup jauh dari kantor. Sikap Anda…', [
      'Mengecek apakah data KK-nya bisa diverifikasi di sistem, lalu memproses sesuai ketentuan',
      'Menjelaskan syarat dengan ramah dan memberi daftar tertulis agar kunjungan berikutnya lancar',
      'Menyarankan beliau meminta keluarganya mengantarkan fotokopi KK hari ini juga',
      'Meminta beliau kembali lagi besok dengan membawa berkas yang lengkap agar proses berjalan sesuai prosedur',
      'Menolak karena syarat tidak lengkap'], 'Cari solusi di dalam aturan > menjelaskan > menyuruh kembali > menolak.'],
    ['pelayanan', 'Seorang warga marah-marah karena merasa dipingpong antarbagian saat mengurus izin. Anda bukan petugas bagian perizinan. Sikap Anda…', [
      'Mendengarkan keluhannya, lalu mengantarnya ke petugas perizinan',
      'Menenangkannya dan menunjukkan letak ruangan bagian perizinan dengan jelas beserta nama petugas yang bisa ditemui',
      'Menyarankannya menyampaikan keluhan lewat kotak pengaduan agar ditindaklanjuti oleh pimpinan kantor',
      'Memintanya bersabar karena prosedurnya memang demikian',
      'Mengatakan bahwa itu bukan urusan bagian Anda'], 'Bantu sampai warga benar-benar tertangani, walau bukan tugas pokok Anda.'],
    ['profesional', 'Rekan kerja meminta Anda mengisi daftar hadir atas namanya karena ia akan datang terlambat. Ia berjanji akan membalas kebaikan Anda. Sikap Anda…', [
      'Menolak dengan sopan dan menyarankannya memberi tahu atasan',
      'Menolak dengan sopan karena hal itu melanggar aturan disiplin pegawai',
      'Menolak tanpa memberi alasan apa pun',
      'Mengisikan kali ini saja dan memintanya tidak mengulangi lagi di kemudian hari',
      'Mengisikan karena kasihan dan ia sudah berjanji membalas'], 'Tolak pelanggaran + arahkan ke jalur yang benar. Menolak tanpa solusi skornya lebih rendah.'],
    ['kendali', 'Dalam rapat, usulan Anda dikritik keras oleh rekan di depan atasan dengan nada merendahkan. Sikap Anda…', [
      'Tetap tenang, menanggapi isi kritiknya, dan memperbaiki usulan bila kritik itu tepat',
      'Tetap tenang dan mencatat kritiknya untuk dibahas setelah rapat',
      'Diam saja agar suasana rapat tidak memanas',
      'Membalas dengan menunjukkan kelemahan usulan rekan tersebut agar atasan melihat kritiknya tidak berdasar',
      'Meninggalkan rapat karena merasa dipermalukan'], 'Kendali diri: tenang + fokus ke substansi. Membalas atau kabur = skor bawah.'],
    ['tim', 'Satu anggota tim Anda sering terlambat menyelesaikan bagiannya sehingga target tim terancam molor. Anda ketua timnya. Sikap Anda…', [
      'Berbicara empat mata untuk mencari penyebabnya, lalu menyusun pembagian tugas yang realistis bersamanya',
      'Meminta anggota lain membantu mengejar bagiannya',
      'Mengingatkannya di grup tim agar lebih disiplin',
      'Mengerjakan sendiri bagiannya agar target aman',
      'Langsung melaporkannya ke atasan agar diberi sanksi'], 'Ketua tim: cari akar masalah bersama orangnya. Ambil alih/lapor langsung = skor rendah.'],
    ['jejaring', 'Unit Anda membutuhkan data dari instansi lain, tetapi surat permintaan resmi sudah dua minggu belum dijawab. Sikap Anda…', [
      'Menghubungi kontak di instansi itu untuk menanyakan kendalanya sambil menindaklanjuti surat resmi',
      'Mengirim surat susulan sebagai pengingat dan menunggu balasan resmi dari instansi tersebut sesuai prosedur',
      'Melaporkan kepada atasan bahwa data belum diterima',
      'Menunggu sampai instansi tersebut membalas surat',
      'Memakai data perkiraan sendiri agar pekerjaan selesai tepat waktu tanpa bergantung pada instansi lain'], 'Jejaring: aktif menjalin komunikasi langsung + tetap lewat jalur resmi.'],
    ['tik', 'Kantor Anda mulai memakai aplikasi persuratan elektronik, tetapi Anda belum terbiasa menggunakannya. Sikap Anda…', [
      'Mempelajari panduannya, langsung mencoba, dan bertanya kepada admin bila ada kendala',
      'Mengikuti pelatihan yang dijadwalkan kantor',
      'Meminta rekan yang paham mengajari ketika sempat',
      'Tetap memakai surat kertas sampai benar-benar diwajibkan oleh pimpinan',
      'Meminta rekan mengerjakan bagian Anda di aplikasi itu'], 'TIK: belajar mandiri dan aktif > menunggu pelatihan > bergantung orang lain.'],
    ['tik', 'Anda menerima pesan berisi tautan dari nomor tak dikenal yang mengaku bagian TI kantor dan meminta kata sandi akun dinas Anda. Sikap Anda…', [
      'Tidak membuka tautannya, mengonfirmasi ke bagian TI lewat kontak resmi, dan melaporkan pesan itu',
      'Mengabaikan pesan dan tidak membuka tautannya',
      'Bertanya kepada rekan apakah mereka menerima pesan serupa sebelum memutuskan perlu membalas atau tidak',
      'Membuka tautannya untuk memeriksa apakah benar dari kantor',
      'Mengirimkan kata sandi'], 'Keamanan data: jangan klik + verifikasi lewat jalur resmi + laporkan.'],
    ['radikal', 'Seorang teman di grup alumni rutin membagikan ajakan yang menganggap Pancasila bertentangan dengan keyakinannya dan mengajak tidak mengikuti upacara. Sikap Anda…', [
      'Mengingatkan dengan santun bahwa Pancasila dasar bersama dan melaporkan konten itu lewat kanal pengaduan resmi',
      'Memberi penjelasan di grup tentang nilai-nilai Pancasila',
      'Meminta admin grup menegurnya',
      'Keluar dari grup agar tidak terpengaruh',
      'Membiarkannya karena itu hak pribadinya'], 'Anti-radikalisme: luruskan + laporkan. Keluar grup/membiarkan = skor bawah.'],
    ['sosbud', 'Anda ditempatkan di daerah yang adat dan bahasanya berbeda dengan daerah asal Anda. Sikap Anda…', [
      'Mempelajari bahasa dan adat setempat serta aktif dalam kegiatan masyarakat',
      'Menghormati adat setempat dan bertanya bila ada yang tidak dipahami',
      'Menyesuaikan diri seperlunya dalam urusan pekerjaan agar tetap profesional dan tidak mencampuri urusan warga',
      'Bergaul terutama dengan sesama perantau dari daerah asal yang sudah lebih dulu tinggal di sana',
      'Meminta pindah karena sulit beradaptasi'], 'Sosial budaya: aktif berbaur > sekadar menghormati > membatasi diri.'],
    ['profesional', 'Anda menemukan kesalahan input data pada laporan yang sudah Anda kirim ke atasan kemarin. Belum ada yang menyadarinya. Sikap Anda…', [
      'Segera memperbaiki, mengirim ulang, dan memberi tahu atasan letak kesalahannya',
      'Memperbaiki data dan mengirim ulang laporan yang sudah benar',
      'Mencatat kesalahan itu untuk diperbaiki pada laporan bulan depan agar tidak merepotkan atasan dengan revisi',
      'Menunggu sampai atasan menanyakannya',
      'Membiarkannya karena belum ada yang menyadari'], 'Tanggung jawab: perbaiki sekarang + terbuka kepada atasan.'],
    ['inovasi', 'Proses pengarsipan di unit Anda masih manual sehingga dokumen sering sulit dicari. Sikap Anda…', [
      'Menyusun usulan arsip digital sederhana, mengujinya, lalu mengajukannya kepada atasan',
      'Mengusulkan kepada atasan agar arsip didigitalkan',
      'Merapikan arsip milik Anda sendiri',
      'Mengikuti cara yang sudah berjalan karena sudah lama dipakai dan belum pernah ada masalah besar',
      'Mengeluhkan sistem arsip kepada rekan-rekan'], 'Inovasi: usulan konkret yang sudah dicoba > usulan umum > perbaikan pribadi.'],
    ['pelayanan', 'Menjelang jam tutup layanan, masih ada beberapa warga mengantre, sementara Anda punya janji pribadi setelah jam kerja. Sikap Anda…', [
      'Tetap melayani semua warga yang sudah mengantre, bila perlu meminta rekan membantu',
      'Tetap melayani warga yang sudah mengantre sampai selesai',
      'Melayani yang urusannya singkat, yang lain diminta datang besok pagi',
      'Meminta warga datang lagi besok karena jam layanan habis',
      'Menutup loket tepat waktu'], 'Kepentingan dinas di atas pribadi + kolaborasi agar tuntas.'],
    ['kendali', 'Anda dimutasi ke bagian yang beban kerjanya lebih berat tanpa penjelasan dari atasan. Sikap Anda…', [
      'Menerima dengan lapang dan segera mempelajari tugas-tugas barunya',
      'Menerima dan mempelajari tugas barunya secara bertahap',
      'Menerima, tetapi bekerja seadanya sampai terbiasa',
      'Meminta penjelasan alasan mutasi kepada atasan sebelum mau mulai bekerja di bagian baru',
      'Menolak mutasi karena merasa tidak adil'], 'Kendali diri: terima + langsung bergerak. Syarat/menolak = skor bawah.'],
    ['tim', 'Dua rekan dalam tim Anda berselisih soal pembagian tugas sehingga pekerjaan tim tersendat. Sikap Anda…', [
      'Mengajak keduanya duduk bersama untuk menyepakati pembagian tugas yang adil',
      'Berbicara dengan masing-masing untuk memahami keberatan mereka',
      'Melaporkan perselisihan itu kepada ketua tim',
      'Mengerjakan bagian yang tersendat agar pekerjaan tetap berjalan sesuai jadwal',
      'Tidak ikut campur karena bukan urusan Anda'], 'Kerja tim: pertemukan + sepakati bersama. Mengambil alih atau cuek = skor rendah.'],
    ['jejaring', 'Anda ditugaskan menyosialisasikan program ke desa-desa, tetapi anggaran transportasi terbatas. Sikap Anda…', [
      'Bekerja sama dengan perangkat desa dan tokoh masyarakat untuk menyebarkan informasi',
      'Mengumpulkan perwakilan beberapa desa di satu lokasi sosialisasi',
      'Menyelenggarakan sosialisasi hanya di desa yang paling dekat',
      'Mengajukan tambahan anggaran dan menunda kegiatan sampai disetujui',
      'Membatalkan sosialisasi karena anggaran tidak cukup untuk menjangkau semua desa yang menjadi sasaran'], 'Jejaring: manfaatkan mitra/tokoh lokal untuk menjangkau lebih luas.'],
    ['profesional', 'Seorang pengusaha yang mengurus izin memberi Anda bingkisan sebagai “tanda terima kasih” sebelum izinnya selesai. Sikap Anda…', [
      'Menolak dengan sopan, menjelaskan layanan tanpa imbalan, dan melaporkannya sesuai aturan gratifikasi',
      'Menolak dengan sopan dan menjelaskan bahwa layanan tidak dipungut imbalan',
      'Menolak bingkisan tanpa banyak penjelasan',
      'Menerima, tetapi tidak membuat izinnya diproses lebih cepat',
      'Menerima karena nilainya tidak seberapa'], 'Gratifikasi: tolak + jelaskan + laporkan. Menerima dalam bentuk apa pun = skor bawah.'],
    ['kendali', 'Rekan menuduh Anda menyebarkan gosip tentang dirinya, padahal Anda tidak melakukannya. Sikap Anda…', [
      'Mengajaknya bicara baik-baik secara pribadi dan menjelaskan bahwa Anda tidak melakukannya',
      'Tetap bersikap biasa sambil membuktikan lewat perilaku bahwa tuduhan itu keliru, tanpa perlu banyak menjelaskan',
      'Mendiamkannya sampai ia sadar sendiri',
      'Mengadukan tuduhan itu kepada atasan',
      'Balik menuduhnya di depan rekan-rekan lain'], 'Selesaikan langsung dan tenang dengan orangnya > diam > eskalasi > membalas.'],
    ['inovasi', 'Banyak warga mengeluhkan informasi syarat layanan yang membingungkan di papan pengumuman kantor. Sikap Anda…', [
      'Menyusun ulang syaratnya dengan bahasa sederhana dan alur bergambar, lalu mengusulkannya',
      'Mengusulkan kepada atasan agar papan pengumuman diperbarui',
      'Menjelaskan syarat secara lisan kepada setiap warga yang bertanya ke loket, satu per satu sampai mereka paham',
      'Meminta warga membaca papan pengumuman dengan lebih teliti',
      'Menganggap keluhan itu wajar karena aturannya memang rumit dan sudah ditetapkan dari pusat'], 'Inovasi pelayanan: buat solusinya, jangan hanya mengusulkan atau menjelaskan satu per satu.'],
    ['sosbud', 'Di lingkungan tempat tinggal Anda akan diadakan kerja bakti pada hari libur, padahal Anda berencana beristirahat. Sikap Anda…', [
      'Ikut kerja bakti dan mengajak tetangga lain berpartisipasi',
      'Ikut kerja bakti sampai selesai',
      'Ikut sebentar lalu pulang untuk beristirahat',
      'Menyumbang konsumsi sebagai pengganti kehadiran Anda di kerja bakti karena sudah lelah bekerja sepekan',
      'Tidak ikut karena hari libur adalah waktu pribadi'], 'Sosial: hadir + menggerakkan orang lain > hadir > setengah-setengah.'],
    ['tik', 'Data pribadi warga di komputer kantor bisa diakses siapa saja karena tidak dipasangi kata sandi. Sikap Anda…', [
      'Melaporkan celah itu ke bagian TI dan mengusulkan pengamanan akses untuk semua komputer',
      'Memberi kata sandi pada komputer yang Anda gunakan',
      'Mengingatkan rekan agar tidak membuka data warga sembarangan',
      'Membiarkannya karena selama ini aman-aman saja',
      'Menyalin data itu ke flashdisk pribadi sebagai cadangan'], 'Keamanan data: tutup celah secara sistem lewat jalur resmi. Menyalin ke perangkat pribadi = pelanggaran.'],
    ['radikal', 'Anda mendapati selebaran ajakan bergabung dengan kelompok yang ingin mengganti dasar negara di musala kantor. Sikap Anda…', [
      'Mengamankan selebaran sebagai bukti dan melaporkannya kepada atasan serta pihak berwenang',
      'Melaporkan temuan itu kepada atasan',
      'Membuang selebaran itu agar tidak dibaca orang lain',
      'Membicarakannya dengan rekan untuk mencari tahu siapa pelakunya',
      'Membiarkannya'], 'Radikalisme = pelanggaran serius → amankan bukti + lapor jalur resmi.'],
    ['tim', 'Anda sudah menyelesaikan pekerjaan lebih cepat dari jadwal, sementara rekan satu unit masih kewalahan. Sikap Anda…', [
      'Menawarkan bantuan kepada rekan setelah memastikan pekerjaan Anda sudah benar',
      'Menawarkan bantuan kepada rekan yang kewalahan',
      'Menunggu sampai rekan meminta bantuan',
      'Memakai sisa waktu untuk urusan pribadi selama jam kerja karena target Anda sendiri sudah tercapai',
      'Pulang lebih awal karena pekerjaan sudah selesai'], 'Tuntas dulu (dicek) + proaktif membantu.'],
    ['pelayanan', 'Seorang warga penyandang disabilitas kesulitan mengisi formulir di kantor yang belum memiliki layanan pendamping. Sikap Anda…', [
      'Membantu mengisi formulir sesuai keterangan warga, lalu mengusulkan layanan pendampingan',
      'Membantu warga tersebut mengisi formulir sampai selesai',
      'Meminta keluarga yang mengantar untuk membantu mengisi',
      'Memberi contoh formulir yang sudah diisi agar ia bisa mengikutinya sendiri',
      'Memintanya kembali dengan pendamping'], 'Pelayanan inklusif: bantu sekarang + perbaiki sistemnya.'],
    ['inovasi', 'Atasan meminta setiap pegawai mengusulkan satu perbaikan layanan, tetapi Anda belum punya ide. Sikap Anda…', [
      'Mengumpulkan masukan warga dan rekan, lalu menyusun usulan dari masalah yang paling sering muncul',
      'Mempelajari praktik baik di instansi lain lalu menyesuaikannya',
      'Mengusulkan perbaikan kecil yang mudah dilakukan',
      'Menyalin usulan tahun lalu dengan sedikit perubahan',
      'Tidak mengusulkan apa pun'], 'Inovasi berbasis masalah nyata > meniru praktik baik > usulan seadanya.'],
    ['jejaring', 'Anda baru dipindahkan ke kantor wilayah yang belum Anda kenal sama sekali. Sikap Anda…', [
      'Berkenalan dengan rekan dan mitra kerja, lalu aktif dalam kegiatan kantor',
      'Berkenalan dengan rekan satu bagian terlebih dahulu',
      'Menunggu rekan-rekan menyapa lebih dulu agar tidak dianggap sok akrab sebagai pegawai baru di kantor itu',
      'Fokus pada pekerjaan dan membatasi pergaulan agar tidak terlibat urusan orang lain',
      'Menghindari kegiatan bersama karena merasa canggung'], 'Jejaring: proaktif membangun relasi seluas mungkin.'],
    ['pelayanan', 'Sistem pendaftaran daring kantor Anda gangguan sehingga warga tidak bisa mendaftar, sementara bagian TI baru bisa memperbaikinya besok. Sikap Anda…', [
      'Menyiapkan pendaftaran manual sementara dan mengumumkan gangguan beserta solusinya',
      'Mengumumkan gangguan beserta perkiraan waktu sistem pulih',
      'Mencatat nama warga yang datang untuk dihubungi kemudian',
      'Meminta warga datang lagi besok',
      'Menutup layanan hari itu tanpa pengumuman apa pun kepada warga yang sudah datang dan menunggu'], 'Layanan tetap jalan dengan solusi sementara + informasi jelas.'],
    ['sosbud', 'Rekan kerja Anda yang berbeda agama sedang merayakan hari besar keagamaannya. Sikap Anda…', [
      'Menghormati perayaannya dan membantu menggantikan tugasnya agar ia bisa merayakan dengan tenang',
      'Menghormati perayaannya dan menjaga suasana kerja tetap kondusif',
      'Bersikap biasa saja seperti hari lainnya',
      'Menolak menggantikan tugasnya karena bukan kewajiban Anda',
      'Mengomentari perayaannya di grup kantor'], 'Toleransi aktif (membantu) > menghormati pasif > cuek > merendahkan.'],
    ['profesional', 'Anda melihat rekan memakai kendaraan dinas untuk keperluan pribadi di akhir pekan. Sikap Anda…', [
      'Mengingatkannya langsung, dan melaporkan kepada atasan bila ia mengulanginya',
      'Mengingatkannya secara pribadi bahwa itu melanggar aturan',
      'Menyindirnya di depan rekan lain',
      'Membiarkannya karena hanya sesekali dan tidak merugikan pekerjaan kantor secara langsung',
      'Ikut meminjam kendaraan dinas untuk keperluan pribadi'], 'Pelanggaran ringan: tegur dulu, lapor bila berulang.'],
    ['kendali', 'Karena antrean panjang, seorang warga membentak Anda di depan umum. Sikap Anda…', [
      'Tetap tenang, meminta maaf atas ketidaknyamanannya, lalu menjelaskan perkiraan waktu tunggu',
      'Tetap tenang dan menjelaskan bahwa antrean dilayani sesuai urutan',
      'Diam saja dan melanjutkan pekerjaan',
      'Memanggil petugas keamanan agar warga itu ditertibkan',
      'Membalas bentakannya'], 'Tenang + empati + informasi > diam > eskalasi > membalas.']
  ];

  const TWK = [
    ['integritas', 'Saat seleksi CPNS, seseorang menawarkan “jalur khusus” agar lolos dengan membayar sejumlah uang. Sikap yang mencerminkan integritas adalah…', [
      'Menolak tawaran itu dan melaporkannya ke panitia atau kanal pengaduan resmi',
      'Menolak tawaran itu lalu fokus belajar',
      'Menerima tawaran karena banyak peserta lain juga melakukannya',
      'Mempertimbangkan tawaran itu jika nilai tes ternyata tidak mencukupi passing grade',
      'Mengunggah tawaran itu di media sosial tanpa melapor ke panitia'], 'Integritas: tolak + laporkan lewat jalur resmi. Menolak saja belum lengkap.'],
    ['nasionalisme', 'Produk UMKM di daerah Anda kualitasnya setara dengan produk impor, tetapi kurang dikenal. Sikap nasionalis yang tepat adalah…', [
      'Membeli dan ikut mempromosikan produk lokal tersebut',
      'Membeli produk impor karena mereknya lebih terkenal',
      'Melarang keluarga membeli produk impor apa pun',
      'Membeli produk lokal hanya ketika sedang ada diskon besar dari penjualnya',
      'Menunggu pemerintah mewajibkan penggunaan produk lokal'], 'Cinta produk dalam negeri secara aktif, tanpa sikap ekstrem.'],
    ['bhinneka', 'Sekelompok warga menolak pendirian rumah ibadah agama lain yang izinnya sudah sah. Sikap yang sesuai semangat Bhinneka Tunggal Ika adalah…', [
      'Menghormati izin yang sah dan mengajak warga berdialog difasilitasi tokoh masyarakat',
      'Ikut menolak karena mayoritas warga tidak setuju',
      'Tidak ikut campur karena bukan urusan pribadi',
      'Mendukung pembangunan dengan mengerahkan massa tandingan',
      'Mengusulkan agar rumah ibadah itu dibangun di daerah lain yang penduduknya seagama'], 'Hormati hukum + dialog. Mayoritas tidak boleh menindas minoritas.'],
    ['demokrasi', 'Dalam musyawarah RT, usulan Anda kalah dalam pemungutan suara. Sikap yang demokratis adalah…', [
      'Menerima hasilnya dan ikut melaksanakan keputusan bersama',
      'Menerima hasilnya tetapi tidak ikut melaksanakan keputusan yang tidak Anda setujui',
      'Meminta pemungutan suara diulang sampai usulan Anda menang',
      'Mengajak warga lain memboikot keputusan tersebut',
      'Keluar dari kepengurusan RT sebagai protes'], 'Demokrasi: terima DAN laksanakan keputusan bersama.'],
    ['belanegara', 'Bentuk bela negara yang paling tepat bagi seorang ASN di masa damai adalah…', [
      'Bekerja profesional dan melayani masyarakat dengan sepenuh hati',
      'Mengikuti latihan militer secara rutin setiap akhir pekan',
      'Menghindari produk asing dalam segala bentuk',
      'Mengkritik setiap kebijakan pemerintah di media sosial',
      'Menunggu panggilan negara apabila terjadi perang'], 'Bela negara masa damai = berprestasi sesuai profesi.'],
    ['konsensus', 'Ada pihak yang mengusulkan agar dasar negara diganti dengan ideologi lain karena dianggap lebih sesuai. Sikap yang tepat sebagai warga negara adalah…', [
      'Menolak usulan itu karena Pancasila dasar negara yang final',
      'Mendukung usulan itu jika disetujui oleh mayoritas rakyat melalui pemungutan suara',
      'Bersikap netral karena setiap orang bebas berpendapat',
      'Menyerang pengusulnya secara fisik',
      'Membiarkannya karena tidak akan berpengaruh'], 'Pancasila final. Menolak dengan cara yang sah, bukan kekerasan.'],
    ['integritas', 'Anda menemukan dompet berisi uang dan kartu identitas di area parkir kantor. Sikap yang mencerminkan integritas adalah…', [
      'Menghubungi pemilik lewat kartu identitasnya atau menyerahkannya ke pos keamanan',
      'Mengambil uangnya dan membuang dompetnya',
      'Menyimpannya sampai ada yang datang mencari',
      'Mengambil sebagian uang sebagai imbalan karena sudah menemukan dan mengembalikan',
      'Membiarkannya di tempat semula'], 'Integritas: aktif mengembalikan kepada pemiliknya.'],
    ['nasionalisme', 'Seorang warganet asing menghina lagu kebangsaan Indonesia di media sosial. Sikap nasionalis yang tepat adalah…', [
      'Menanggapi dengan santun disertai fakta dan melaporkan konten itu ke platform',
      'Membalas dengan menghina negara asal warganet tersebut',
      'Mengajak warganet lain menyerang akunnya ramai-ramai',
      'Mengabaikannya karena hanya di dunia maya',
      'Meretas akun warganet itu'], 'Bela kehormatan bangsa dengan cara santun dan sah, bukan balas menghina.'],
    ['bhinneka', 'Di kelas, seorang siswa pendatang sering diejek karena logat bahasanya berbeda. Sebagai guru, sikap yang tepat adalah…', [
      'Menegur pelaku dan mengajak siswa saling mengenal keragaman budaya',
      'Meminta siswa pendatang segera mengubah logatnya agar sama dengan teman-temannya',
      'Membiarkannya karena itu hanya candaan anak-anak',
      'Memindahkan siswa pendatang ke kelas lain',
      'Menghukum seluruh kelas tanpa penjelasan'], 'Hentikan diskriminasi + tanamkan penghargaan pada keragaman.'],
    ['demokrasi', 'Pemerintah daerah mengeluarkan kebijakan yang menurut Anda merugikan warga. Cara menyampaikan pendapat yang sesuai nilai demokrasi Pancasila adalah…', [
      'Menyampaikan aspirasi melalui DPRD atau kanal pengaduan resmi disertai data',
      'Mengajak warga menutup jalan sampai kebijakan dicabut',
      'Menyebarkan tuduhan tanpa data di media sosial',
      'Diam saja karena kebijakan sudah ditetapkan',
      'Menolak membayar pajak daerah sebagai bentuk protes sampai kebijakan itu dibatalkan'], 'Aspirasi lewat jalur resmi + data. Anarkis atau apatis = salah.'],
    ['belanegara', 'Hoaks yang memecah belah antarsuku menyebar di grup percakapan keluarga. Wujud bela negara yang tepat adalah…', [
      'Meluruskan dengan informasi dari sumber resmi dan mengingatkan agar tidak ikut menyebarkan',
      'Keluar dari grup agar tidak terlibat',
      'Meneruskan pesan itu ke grup lain untuk dikonfirmasi',
      'Membalas dengan hoaks tandingan',
      'Mendiamkannya karena hanya grup keluarga'], 'Lawan hoaks: luruskan dengan sumber resmi + cegah penyebaran.'],
    ['konsensus', 'Makna NKRI sebagai bentuk negara yang final adalah…', [
      'Bentuk negara kesatuan tidak dapat diubah, sebagaimana Pasal 37 ayat (5) UUD 1945',
      'Bentuk negara dapat diubah jika disetujui MPR',
      'Setiap daerah boleh memilih bentuk pemerintahannya sendiri',
      'Bentuk negara bisa berubah menjadi federal melalui referendum',
      'Bentuk negara ditentukan ulang setiap pergantian presiden'], 'Pasal 37 ayat (5): bentuk NKRI tidak dapat dilakukan perubahan.'],
    ['integritas', 'Atasan meminta Anda menaikkan nilai biaya perjalanan dinas dalam laporan dengan alasan “semua unit juga begitu”. Sikap yang mencerminkan integritas adalah…', [
      'Menolak dengan sopan dan menyusun laporan sesuai pengeluaran sebenarnya',
      'Mengikuti perintah karena atasan yang bertanggung jawab',
      'Menaikkan sedikit saja agar tidak mencolok',
      'Meminta bagian dari selisih anggaran tersebut',
      'Mundur dari tugas itu tanpa memberi penjelasan apa pun kepada atasan maupun rekan'], 'Integritas: jujur sesuai fakta walau diperintah atasan.'],
    ['nasionalisme', 'Saat upacara Hari Kemerdekaan di kantor, beberapa rekan mengobrol di belakang barisan. Sikap yang tepat adalah…', [
      'Mengikuti upacara dengan khidmat dan mengingatkan rekan dengan sopan',
      'Ikut mengobrol karena upacara terlalu lama',
      'Memotret mereka lalu mengunggahnya ke media sosial',
      'Meninggalkan barisan karena merasa terganggu',
      'Mengikuti upacara dengan khidmat tanpa memedulikan apa pun yang terjadi di sekitar'], 'Khidmat sendiri + ajak orang lain (lengkap > sebagian).'],
    ['bhinneka', 'Tim kerja Anda terdiri dari pegawai berbagai suku dan agama. Sikap yang mencerminkan persatuan adalah…', [
      'Bekerja sama berdasarkan kemampuan tanpa membeda-bedakan latar belakang',
      'Membentuk kelompok kecil berdasarkan kesamaan suku',
      'Mengutamakan rekan seagama dalam pembagian tugas',
      'Menghindari membicarakan perbedaan apa pun agar tidak pernah muncul konflik dalam tim',
      'Menyamakan semua kebiasaan agar tidak ada perbedaan'], 'Persatuan = bekerja sama tanpa diskriminasi, bukan menyeragamkan.'],
    ['demokrasi', 'Menjelang pemilu, seorang calon menawarkan uang kepada warga agar memilihnya. Sikap yang tepat adalah…', [
      'Menolak uang itu dan melaporkannya kepada Bawaslu',
      'Menerima uangnya tetapi tetap memilih sesuai hati nurani',
      'Menerima uang dari semua calon agar adil',
      'Tidak datang ke TPS sebagai bentuk protes',
      'Menolak uangnya tanpa melakukan apa pun'], 'Politik uang: tolak + laporkan ke Bawaslu.'],
    ['belanegara', 'Wilayah Anda dilanda banjir dan banyak warga mengungsi. Wujud bela negara yang tepat dari seorang pemuda adalah…', [
      'Menjadi relawan evakuasi dan distribusi bantuan sesuai arahan petugas',
      'Mengunggah foto korban sebanyak-banyaknya ke media sosial',
      'Menunggu bantuan pemerintah datang',
      'Menyalahkan pemerintah daerah atas terjadinya banjir yang terus berulang setiap tahun',
      'Mengungsi ke luar kota sampai banjir surut'], 'Bela negara = aktif membantu sesama secara terkoordinasi.'],
    ['konsensus', 'Pancasila disebut sebagai ideologi terbuka. Artinya…', [
      'Nilai dasarnya tetap, tetapi penerapannya menyesuaikan perkembangan zaman',
      'Nilai dasarnya dapat diganti sesuai kebutuhan',
      'Pancasila dapat dipadukan dengan ideologi apa pun tanpa batas',
      'Setiap warga boleh menafsirkan Pancasila sebebas-bebasnya sesuai kepentingan masing-masing',
      'Pancasila hanya berlaku untuk urusan pemerintahan'], 'Ideologi terbuka: nilai dasar tetap, nilai instrumental/praksis berkembang.'],
    ['integritas', 'Anda tahu kunci jawaban ujian dinas bocor dan beredar di grup pegawai. Sikap yang mencerminkan integritas adalah…', [
      'Tidak menggunakan bocoran itu dan melaporkannya kepada panitia',
      'Menggunakannya karena peserta lain juga memakainya',
      'Tidak menggunakannya tetapi diam saja',
      'Membagikan bocoran itu agar semua peserta mendapat kesempatan yang sama',
      'Keluar dari grup'], 'Tidak memakai + melaporkan. Diam saja = belum lengkap.'],
    ['nasionalisme', 'Dalam rapat resmi instansi pemerintah, penggunaan bahasa yang tepat adalah…', [
      'Menggunakan bahasa Indonesia yang baik dan benar',
      'Mencampur bahasa Indonesia dan bahasa asing agar terdengar modern',
      'Menggunakan bahasa daerah mayoritas peserta rapat',
      'Menggunakan bahasa asing karena istilahnya lebih ringkas dan sudah umum dipakai di dunia kerja',
      'Menggunakan bahasa gaul agar suasana tidak kaku'], 'UU 24/2009: bahasa Indonesia wajib dalam komunikasi resmi lingkungan kerja pemerintah.']
  ];

  const S = { tkp: [], twk: [] };
  TKP.forEach(([a, q, o, k], i) => S.tkp.push({ id: 'st-' + i, s: 'tkp', a, q, k, o: o.map((t, j) => ({ t, v: 5 - j })) }));
  TWK.forEach(([a, q, o, k], i) => S.twk.push({ id: 'sw-' + i, s: 'twk', a, q, k, o: o.map((t, j) => ({ t, v: j ? 0 : 5 })) }));
  window.SIMS = S;
})();
