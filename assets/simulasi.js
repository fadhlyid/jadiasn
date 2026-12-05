/* Simulasi 5 opsi seperti ujian asli.
   TKP: opsi ditulis urut skor 5,4,3,2,1 (diacak saat tampil).
   TWK & TIU: opsi pertama = jawaban benar (skor 5), sisanya skor 0. */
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

  /* ---------- tambahan bank soal ---------- */
  TKP.push(
    ['pelayanan', 'Seorang warga lansia kesulitan menggunakan mesin antrean digital di kantor Anda. Pengunjung di belakangnya mulai mengeluh. Sikap Anda…', [
      'Membantunya mengambil nomor antrean sambil menjelaskan caranya dengan sabar',
      'Mengambilkan nomor antrean untuknya',
      'Meminta petugas keamanan untuk membantunya',
      'Menyarankannya meminta bantuan pengunjung lain yang lebih paham teknologi agar antrean tetap lancar',
      'Membiarkannya karena itu bukan tugas Anda'], 'Bantu langsung + edukasi. Mengoper ke orang lain menurunkan skor.'],
    ['pelayanan', 'Seorang warga meminta berkasnya didahulukan karena ia mengaku kenal dekat dengan kepala kantor. Sikap Anda…', [
      'Menjelaskan dengan sopan bahwa semua berkas diproses sesuai urutan, lalu memprosesnya seperti biasa',
      'Memproses berkasnya sesuai urutan antrean',
      'Memintanya menunggu tanpa memberi penjelasan',
      'Menanyakan kepada kepala kantor apakah berkasnya perlu didahulukan dari berkas warga lain yang sudah mengantre',
      'Mendahulukan berkasnya agar tidak bermasalah dengan kepala kantor'], 'Pelayanan adil tanpa diskriminasi + dikomunikasikan dengan santun.'],
    ['profesional', 'Anda mendapat tugas di luar bidang keahlian Anda, sementara tenggatnya cukup dekat. Sikap Anda…', [
      'Menerima tugas, mempelajari hal yang diperlukan, dan berkonsultasi dengan rekan yang ahli',
      'Menerima tugas dan mengerjakannya sebaik mungkin',
      'Menerima tugas sambil meminta tambahan waktu kepada atasan agar hasilnya tidak terburu-buru',
      'Meminta atasan mencarikan orang lain yang lebih sesuai dengan bidangnya agar hasilnya maksimal',
      'Menolak karena bukan bidang Anda'], 'Terima + belajar + kolaborasi > sekadar menerima > menawar > menolak.'],
    ['profesional', 'Atasan Anda sedang cuti, lalu ada keputusan mendesak yang masih berada dalam kewenangan Anda. Sikap Anda…', [
      'Memutuskan sesuai kewenangan dan aturan, lalu melaporkannya kepada atasan',
      'Mengambil keputusan sesuai kewenangan Anda',
      'Menghubungi atasan dan menunggu jawabannya sebelum memutuskan apa pun',
      'Menyerahkan keputusan kepada rekan yang lebih senior',
      'Menunda keputusan sampai atasan kembali'], 'Aktif sekarang sesuai kewenangan + tetap melapor.'],
    ['kendali', 'Rekan kerja sering melimpahkan pekerjaannya kepada Anda dengan alasan sibuk, padahal pekerjaan Anda sendiri banyak. Sikap Anda…', [
      'Membicarakannya baik-baik dan menyepakati pembagian kerja yang jelas',
      'Menolak dengan sopan sambil menjelaskan beban kerja Anda yang juga sedang menumpuk',
      'Mengerjakannya setelah pekerjaan Anda sendiri selesai',
      'Mengeluhkan sikapnya kepada rekan-rekan lain di kantor',
      'Menerima semuanya walaupun pekerjaan Anda sendiri jadi terbengkalai dan terlambat'], 'Selesaikan lewat komunikasi langsung, bukan mengeluh atau mengorbankan tugas sendiri.'],
    ['kendali', 'Anda gagal mendapat promosi jabatan, sementara rekan yang lebih junior justru terpilih. Sikap Anda…', [
      'Menerima keputusan itu, mengevaluasi diri, dan terus meningkatkan kinerja',
      'Menerima keputusan itu dan tetap bekerja seperti biasa',
      'Menerima keputusan itu meskipun merasa kurang adil',
      'Mengurangi semangat kerja karena merasa usaha Anda tidak dihargai oleh atasan',
      'Menyebarkan dugaan bahwa promosi itu tidak objektif'], 'Kendali diri: terima + introspeksi + tetap berprestasi.'],
    ['tim', 'Tim Anda harus menyelesaikan laporan besar dalam waktu singkat, tetapi pembagian tugas belum jelas. Sikap Anda…', [
      'Mengusulkan pembagian tugas sesuai keahlian dan menyepakati jadwal bersama',
      'Langsung mengerjakan bagian yang paling Anda kuasai',
      'Menunggu ketua tim membagikan tugas kepada setiap anggota agar tidak terjadi tumpang tindih',
      'Mengerjakan seluruh laporan sendiri agar cepat selesai',
      'Mengerjakan bagian yang mudah saja dan menyerahkan sisanya kepada anggota lain'], 'Inisiatif mengatur kerja sama > bergerak sendiri > menunggu.'],
    ['tim', 'Ide yang Anda usulkan ditolak dalam rapat tim, dan tim memilih ide rekan lain. Sikap Anda…', [
      'Mendukung ide yang dipilih dan ikut melaksanakannya dengan sungguh-sungguh',
      'Menerima keputusan tim',
      'Menerima keputusan tim sambil tetap meyakini ide Anda lebih baik untuk dijalankan',
      'Melaksanakan bagian Anda seadanya karena ide Anda tidak dipakai',
      'Meminta keputusan ditinjau ulang sampai ide Anda dipilih'], 'Keputusan tim didukung penuh, bukan sekadar diterima.'],
    ['jejaring', 'Unit Anda akan mengadakan pameran layanan publik, tetapi belum ada pihak luar yang diajak bekerja sama. Sikap Anda…', [
      'Menghubungi instansi, komunitas, dan pelaku usaha setempat untuk berpartisipasi',
      'Mengajak unit lain di kantor Anda untuk ikut terlibat dalam kepanitiaan pameran',
      'Mengandalkan kontak yang sudah biasa bekerja sama dengan unit Anda selama beberapa tahun terakhir',
      'Menjalankan pameran hanya dengan sumber daya unit sendiri',
      'Mengusulkan agar pameran dibatalkan'], 'Jejaring: perluas kerja sama ke berbagai pihak.'],
    ['jejaring', 'Anda diminta mewakili kantor dalam rapat koordinasi lintas instansi, padahal belum mengenal pesertanya. Sikap Anda…', [
      'Mempelajari materi, berkenalan dengan peserta, dan aktif menyampaikan pandangan kantor',
      'Mempelajari materi rapat dan menyampaikan pandangan bila diminta',
      'Hadir dan mencatat hasil rapat untuk dilaporkan',
      'Hadir tetapi lebih banyak diam karena belum mengenal satu pun peserta yang hadir di ruang rapat',
      'Meminta rekan lain menggantikan Anda'], 'Proaktif membangun relasi + berkontribusi.'],
    ['tik', 'Instansi Anda meluncurkan layanan daring, tetapi banyak warga desa belum bisa menggunakannya. Sikap Anda…', [
      'Membuat panduan sederhana dan mendampingi warga mencoba layanan tersebut',
      'Menyediakan petugas khusus di kantor untuk membantu warga yang kesulitan mendaftar',
      'Tetap menyediakan layanan manual bagi warga yang tidak bisa menggunakan layanan daring',
      'Meminta warga belajar sendiri dari anggota keluarganya',
      'Mewajibkan semua warga memakai layanan daring'], 'Dorong pemanfaatan TIK sambil mendampingi pengguna.'],
    ['tik', 'Anda diminta menyimpan dokumen kerja di penyimpanan awan kantor, padahal lebih terbiasa menyimpannya di laptop pribadi. Sikap Anda…', [
      'Mempelajari caranya dan memindahkan dokumen sesuai aturan data kantor',
      'Mengunggah dokumen ke penyimpanan awan kantor sesuai perintah atasan',
      'Mengunggah sebagian dokumen yang dianggap penting saja',
      'Tetap menyimpan di laptop pribadi sambil sesekali mengunggah salinannya kalau ingat',
      'Tetap menyimpan dokumen di laptop pribadi karena lebih praktis'], 'Adaptif terhadap sistem baru + patuh tata kelola data.'],
    ['radikal', 'Seorang rekan kerja mulai sering menyampaikan pandangan bahwa kekerasan dibenarkan untuk mengubah sistem negara. Sikap Anda…', [
      'Mengingatkannya dengan bijak dan melaporkan hal itu kepada atasan atau pihak berwenang',
      'Mengajaknya berdiskusi untuk meluruskan pandangannya',
      'Menjaga jarak darinya agar tidak terpengaruh',
      'Membicarakan pandangannya dengan rekan-rekan lain agar mereka juga waspada terhadapnya',
      'Membiarkannya karena itu urusan pribadinya'], 'Paham kekerasan = serius → luruskan + laporkan.'],
    ['radikal', 'Video ajakan bergabung dengan kelompok yang menolak Pancasila beredar di media sosial dan banyak teman Anda membagikannya. Sikap Anda…', [
      'Melaporkan konten itu ke platform dan mengingatkan teman agar berhenti membagikannya',
      'Melaporkan konten itu ke platform',
      'Tidak ikut membagikan video tersebut',
      'Menonton sampai habis untuk mengetahui isi ajakannya lebih jauh',
      'Ikut membagikan agar orang lain bisa menilai sendiri isi video tersebut secara bijak dan kritis'], 'Hentikan penyebaran: laporkan + ajak orang lain berhenti.'],
    ['sosbud', 'Anda menyosialisasikan program kesehatan di desa yang masyarakatnya masih memegang kepercayaan tradisional tentang pengobatan. Sikap Anda…', [
      'Menggandeng tokoh adat dan menyampaikan program dengan cara yang menghargai budaya setempat',
      'Menjelaskan manfaat program dengan sabar dan bahasa sederhana',
      'Menyampaikan program sesuai materi yang sudah disiapkan',
      'Menyampaikan bahwa kepercayaan tradisional mereka keliru',
      'Membatalkan sosialisasi'], 'Sosial budaya: masuk lewat tokoh dan budaya lokal.'],
    ['sosbud', 'Tetangga baru Anda berasal dari suku berbeda dan belum banyak bergaul dengan warga sekitar. Sikap Anda…', [
      'Menyapanya, mengenalkannya kepada warga, dan mengajaknya ikut kegiatan lingkungan',
      'Menyapanya dan menawarkan bantuan bila ia membutuhkan sesuatu selama menyesuaikan diri',
      'Bersikap ramah ketika kebetulan bertemu',
      'Menunggu ia yang lebih dulu memperkenalkan diri kepada warga sekitar sebagai pendatang baru',
      'Menjaga jarak karena kebiasaannya berbeda'], 'Aktif merangkul > ramah pasif > menunggu > menjauh.'],
    ['inovasi', 'Laporan bulanan di unit Anda selalu disusun ulang dari nol sehingga memakan waktu berhari-hari. Sikap Anda…', [
      'Membuat templat laporan otomatis, mengujinya, lalu membagikannya kepada rekan',
      'Membuat templat laporan untuk dipakai sendiri',
      'Mengusulkan kepada atasan agar format laporan bulanan disederhanakan untuk semua unit',
      'Mengerjakan laporan lebih awal agar tidak terburu-buru menjelang tenggat setiap bulannya',
      'Tetap menyusun laporan seperti biasa'], 'Inovasi nyata yang diuji dan dibagikan.'],
    ['inovasi', 'Atasan menolak usulan perbaikan layanan yang Anda ajukan karena dianggap belum matang. Sikap Anda…', [
      'Meminta masukan atasan, memperbaiki usulan, lalu mengajukannya kembali',
      'Memperbaiki usulan berdasarkan alasan penolakan',
      'Menyimpan usulan itu untuk diajukan di lain waktu',
      'Berhenti mengajukan usulan karena merasa tidak dihargai',
      'Menjalankan usulan itu sendiri tanpa persetujuan atasan karena yakin hasilnya akan baik untuk warga'], 'Gigih memperbaiki lewat jalur yang benar, bukan menyerah atau jalan sendiri.'],
    ['profesional', 'Anda melihat petugas lain meminta “uang pelicin” kepada warga agar urusannya cepat selesai. Sikap Anda…', [
      'Mencegahnya, memastikan warga dilayani sesuai prosedur, dan melaporkannya kepada atasan',
      'Melaporkan kejadian itu kepada atasan',
      'Menegur petugas tersebut secara pribadi',
      'Pura-pura tidak melihat agar tidak terlibat masalah',
      'Ikut meminta imbalan karena sudah menjadi kebiasaan'], 'Pungli = pelanggaran serius → hentikan + lindungi warga + laporkan.'],
    ['kendali', 'Pekerjaan Anda menumpuk dan atasan menambah tugas baru dengan tenggat yang sama. Sikap Anda…', [
      'Menyusun prioritas dan mengomunikasikan jadwal yang realistis kepada atasan',
      'Lembur untuk menyelesaikan semua tugas',
      'Mengerjakan tugas baru lebih dulu karena berasal langsung dari atasan dan dianggap paling penting',
      'Mengerjakan semuanya seadanya agar cepat selesai',
      'Menolak tugas tambahan'], 'Kelola beban dengan prioritas + komunikasi.'],
    ['tim', 'Anggota tim baru masih kesulitan memahami pekerjaannya dan sering bertanya kepada Anda. Sikap Anda…', [
      'Membimbingnya dengan sabar dan memberinya catatan panduan kerja',
      'Menjawab setiap pertanyaannya dengan sabar',
      'Menyarankannya membaca SOP terlebih dahulu sebelum bertanya lagi kepada Anda atau rekan lain',
      'Meminta rekan lain yang membimbingnya',
      'Menjawab seperlunya agar pekerjaan Anda sendiri tidak terganggu dan tetap selesai tepat waktu'], 'Bimbing + bekali agar mandiri.'],
    ['pelayanan', 'Seorang warga menyampaikan keluhan di media sosial instansi dengan bahasa kasar. Anda pengelola akun tersebut. Sikap Anda…', [
      'Membalas dengan sopan, meminta detail masalahnya, dan memastikan keluhannya ditindaklanjuti',
      'Membalas dengan sopan dan mengarahkannya ke kanal pengaduan resmi',
      'Membalas dengan permintaan maaf singkat',
      'Mengabaikan unggahan tersebut',
      'Menghapus komentarnya dan memblokir akunnya'], 'Tanggapi santun dan tuntaskan masalahnya.'],
    ['profesional', 'Anda menyadari target kinerja tahunan unit Anda kemungkinan tidak tercapai. Sikap Anda…', [
      'Menganalisis penyebabnya, menyusun langkah percepatan, dan melaporkannya kepada atasan',
      'Bekerja lebih keras untuk mengejar target',
      'Melaporkan kepada atasan bahwa target kemungkinan tidak tercapai beserta alasan dan kendalanya',
      'Menunggu evaluasi akhir tahun',
      'Menyesuaikan data laporan agar target terlihat tercapai'], 'Cari akar masalah + aksi + transparan. Memanipulasi data = skor terendah.'],
    ['jejaring', 'Program yang Anda kelola butuh dukungan dinas lain yang selama ini jarang bekerja sama dengan unit Anda. Sikap Anda…', [
      'Mendatangi dinas tersebut, menjelaskan manfaat program bagi kedua pihak, dan mengajak bekerja sama',
      'Mengirim surat resmi permohonan kerja sama',
      'Meminta atasan yang menghubungi dinas tersebut',
      'Menjalankan program tanpa dukungan dinas tersebut',
      'Menunda program sampai dinas tersebut menawarkan bantuan'], 'Jejaring: datangi + tawarkan manfaat bersama.'],
    ['tik', 'Rekan Anda ingin meminjam akun aplikasi kepegawaian milik Anda untuk keperluan mendesak. Sikap Anda…', [
      'Menolak dengan sopan dan membantunya menghubungi admin agar mendapat akses sendiri',
      'Menolak dengan sopan karena akun bersifat pribadi',
      'Membantu mengerjakan keperluannya dengan akun Anda sambil Anda awasi agar datanya tetap aman',
      'Meminjamkan akun lalu segera mengganti kata sandinya',
      'Meminjamkan akun karena ia rekan dekat'], 'Akun pribadi tidak dipinjamkan + bantu lewat jalur resmi.'],
    ['radikal', 'Anda menjadi panitia kegiatan keagamaan di kantor. Salah satu penceramah yang diusulkan dikenal sering menyampaikan ujaran kebencian terhadap kelompok lain. Sikap Anda…', [
      'Mengusulkan penceramah lain yang menyejukkan dan menjelaskan alasannya kepada panitia',
      'Menyampaikan keberatan kepada ketua panitia',
      'Meminta penceramah itu menjaga isi ceramahnya',
      'Mengikuti keputusan panitia apa pun hasilnya',
      'Menyetujui karena penceramah itu populer'], 'Cegah ujaran kebencian sejak awal + tawarkan solusi.'],
    ['sosbud', 'Dalam rapat warga terjadi perbedaan pendapat tajam antara warga lama dan warga pendatang. Sikap Anda…', [
      'Menengahi dengan mengajak kedua pihak mencari titik temu',
      'Menyampaikan pendapat yang netral tanpa memihak salah satu kelompok warga',
      'Mendengarkan tanpa ikut berpendapat',
      'Mendukung kelompok yang jumlahnya lebih banyak agar rapat cepat mengambil keputusan',
      'Meninggalkan rapat agar tidak terlibat'], 'Jadi penengah yang mempersatukan.'],
    ['kendali', 'Anda merasa jenuh karena mengerjakan pekerjaan yang sama setiap hari. Sikap Anda…', [
      'Mencari cara kerja yang lebih efektif dan menetapkan target pribadi',
      'Tetap mengerjakan tugas sebaik mungkin',
      'Meminta atasan memberi variasi tugas',
      'Mengerjakan tugas sekadarnya',
      'Sering izin tidak masuk untuk menyegarkan pikiran dari rutinitas pekerjaan sehari-hari'], 'Ubah kejenuhan jadi perbaikan, bukan menurunkan kinerja.'],
    ['tim', 'Hasil kerja tim Anda mendapat penghargaan, tetapi pimpinan hanya menyebut nama Anda. Sikap Anda…', [
      'Menyampaikan kepada pimpinan bahwa itu hasil kerja tim dan menyebut kontribusi rekan',
      'Berterima kasih kepada tim atas kerja samanya',
      'Menerima penghargaan dan berbagi hadiahnya dengan tim',
      'Diam saja karena pimpinan yang menyebutkan',
      'Menerima penghargaan sebagai hasil kerja pribadi'], 'Akui kontribusi tim secara terbuka.'],
    ['inovasi', 'Banyak warga harus bolak-balik ke kantor karena tidak tahu status berkasnya. Sikap Anda…', [
      'Merancang layanan cek status berkas lewat pesan singkat dan mengusulkannya',
      'Memberi nomor kontak loket agar warga bisa menanyakan status berkasnya kapan saja',
      'Menempelkan daftar berkas yang sudah selesai di papan pengumuman',
      'Meminta warga datang seminggu sekali untuk mengecek apakah berkasnya sudah selesai diproses',
      'Membiarkannya karena prosedurnya memang begitu'], 'Inovasi yang memangkas kerepotan warga.']
  );

  TWK.push(
    ['integritas', 'Anda menemukan rekan memalsukan tanda tangan atasan pada dokumen pencairan dana. Sikap yang mencerminkan integritas adalah…', [
      'Mengingatkannya bahwa itu pelanggaran hukum dan melaporkannya kepada atasan',
      'Menegurnya secara pribadi lalu merahasiakannya agar nama baik kantor tetap terjaga',
      'Membiarkannya karena bukan tanggung jawab Anda',
      'Meminta bagian dari dana yang dicairkan',
      'Menyebarkan kejadian itu di grup kantor'], 'Pemalsuan = pelanggaran hukum → laporkan. Menegur lalu merahasiakan belum cukup.'],
    ['integritas', 'Saat ujian kenaikan pangkat, pengawas meninggalkan ruangan dan peserta lain mulai saling mencontek. Sikap yang tepat adalah…', [
      'Tetap mengerjakan sendiri dengan jujur dan melaporkan kejadian itu kepada pengawas',
      'Tetap mengerjakan sendiri dengan jujur tanpa memedulikan peserta lain di ruangan ujian',
      'Ikut mencontek karena semua orang melakukannya',
      'Memberi contekan kepada peserta yang meminta',
      'Membiarkan jawaban Anda dilihat peserta lain'], 'Jujur + melapor (lengkap) > jujur saja (sebagian).'],
    ['nasionalisme', 'Seorang pelajar Indonesia meraih medali emas olimpiade sains internasional. Sikap nasionalis yang tepat bagi pelajar lain adalah…', [
      'Termotivasi untuk berprestasi dan mengharumkan nama bangsa di bidangnya',
      'Merasa bangga tanpa perlu melakukan apa pun',
      'Menganggap prestasi itu hanya keberuntungan',
      'Menuntut pemerintah memberikan hadiah yang sama kepada semua pelajar yang ikut lomba',
      'Mengikuti olimpiade hanya demi hadiah dan uang pembinaan yang dijanjikan'], 'Nasionalisme = ikut berprestasi untuk bangsa.'],
    ['nasionalisme', 'Budaya asing semakin digemari remaja. Sikap nasionalisme yang tepat menghadapi hal itu adalah…', [
      'Menyaring budaya asing sesuai nilai bangsa dan tetap melestarikan budaya sendiri',
      'Menolak seluruh budaya asing yang masuk',
      'Menerima budaya asing apa adanya karena lebih modern dan sesuai perkembangan zaman',
      'Melarang remaja menonton tayangan dari luar negeri agar budaya lokal tetap terjaga',
      'Meninggalkan budaya daerah yang dianggap kuno'], 'Saring, bukan tolak total (ekstrem) atau terima mentah (apatis).'],
    ['belanegara', 'Bagi mahasiswa, wujud bela negara yang paling tepat adalah…', [
      'Belajar sungguh-sungguh dan mengembangkan ilmu untuk kemajuan bangsa',
      'Mengikuti demonstrasi setiap ada kebijakan baru',
      'Mengikuti pendidikan semimiliter di kampus sebagai syarat utama kelulusan',
      'Menghindari kegiatan organisasi agar fokus kuliah',
      'Menyebarkan kritik terhadap pemerintah di media sosial tanpa data pendukung yang jelas'], 'Bela negara masa damai = berprestasi sesuai peran.'],
    ['belanegara', 'Wujud bela negara di bidang ekonomi yang dapat dilakukan masyarakat adalah…', [
      'Membayar pajak tepat waktu dan mengutamakan produk dalam negeri',
      'Menyimpan seluruh tabungan dalam mata uang asing agar nilainya lebih aman',
      'Menghindari pajak selama masih bisa',
      'Membeli barang impor yang lebih murah',
      'Menimbun barang kebutuhan pokok saat harga naik'], 'Ekonomi: taat pajak + cinta produk dalam negeri.'],
    ['konsensus', 'Hubungan Pancasila dengan UUD NRI 1945 yang tepat adalah…', [
      'Pancasila tercantum dalam Pembukaan UUD NRI 1945 alinea keempat',
      'Pancasila tercantum dalam Pasal 1 UUD NRI 1945',
      'Pancasila merupakan bagian dari batang tubuh UUD NRI 1945',
      'Pancasila disahkan setelah amendemen UUD NRI 1945',
      'Pancasila berkedudukan di bawah UUD NRI 1945'], 'Rumusan Pancasila ada di Pembukaan alinea IV.'],
    ['bhinneka', 'Semboyan Bhinneka Tunggal Ika diambil dari…', [
      'Kitab Sutasoma karya Mpu Tantular',
      'Kitab Negarakertagama karya Mpu Prapanca',
      'Kitab Arjunawiwaha karya Mpu Kanwa',
      'Kitab Pararaton',
      'Sumpah Palapa Gajah Mada'], 'Sutasoma – Mpu Tantular (era Majapahit).'],
    ['konsensus', 'Lambang negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika diatur dalam UUD NRI 1945…', [
      'Pasal 36A',
      'Pasal 35',
      'Pasal 36',
      'Pasal 36B',
      'Pasal 36C'], 'Pasal 35 bendera · 36 bahasa · 36A lambang · 36B lagu kebangsaan.'],
    ['bhinneka', 'Rekan Anda yang beragama lain sedang menjalankan ibadah puasa. Sikap toleran yang tepat di kantor adalah…', [
      'Menghormatinya dengan tidak makan dan minum di dekatnya',
      'Mengajaknya makan siang bersama seperti biasa',
      'Ikut berpuasa agar terlihat kompak',
      'Bersikap biasa tanpa memedulikan ibadahnya karena itu urusan pribadi',
      'Menanyakan alasan ia berpuasa di depan rekan-rekan lain saat jam istirahat'], 'Toleransi: menghormati tanpa ikut-ikutan atau mengusik.'],
    ['bhinneka', 'Dalam pemilihan ketua organisasi kampus, beredar ajakan untuk tidak memilih calon yang berbeda suku. Sikap yang tepat adalah…', [
      'Memilih berdasarkan kemampuan calon dan mengingatkan bahwa ajakan itu memecah belah',
      'Mengikuti ajakan itu demi solidaritas kelompok',
      'Tidak ikut memilih agar netral',
      'Memilih calon yang sesuku agar aman',
      'Membalas dengan ajakan serupa untuk calon lain agar persaingan menjadi seimbang'], 'Pilih berdasarkan kemampuan + lawan politik identitas.'],
    ['demokrasi', 'Ciri demokrasi Pancasila yang membedakannya dari demokrasi liberal adalah…', [
      'Musyawarah untuk mufakat diutamakan, voting bila mufakat tidak tercapai',
      'Keputusan selalu diambil dengan suara terbanyak',
      'Kebebasan individu tanpa batas',
      'Kekuasaan berada di tangan satu partai',
      'Pemimpin dipilih oleh kelompok tertentu saja'], 'Demokrasi Pancasila: musyawarah mufakat dulu.'],
    ['demokrasi', 'Anda tidak setuju dengan hasil pemilihan kepala desa yang telah ditetapkan sah. Sikap yang tepat adalah…', [
      'Menerima hasilnya dan menempuh jalur hukum bila menemukan bukti kecurangan',
      'Mengerahkan massa untuk menolak hasil pemilihan',
      'Tidak mau mengikuti program kepala desa terpilih',
      'Menyebarkan tuduhan kecurangan di media sosial agar pemilihan diulang kembali',
      'Menerima hasil tetapi menghasut warga untuk tidak mendukung program kepala desa terpilih'], 'Terima hasil sah; sengketa lewat jalur hukum.'],
    ['integritas', 'Anda ditawari pekerjaan sampingan oleh rekanan proyek yang sedang Anda awasi. Sikap yang tepat adalah…', [
      'Menolak karena menimbulkan konflik kepentingan',
      'Menerima asalkan dikerjakan di luar jam kerja',
      'Menerima tetapi tidak memberi tahu atasan',
      'Menerima karena honornya sesuai',
      'Menerima asalkan tidak memengaruhi penilaian Anda terhadap pekerjaan rekanan tersebut'], 'Konflik kepentingan → tolak.'],
    ['nasionalisme', 'Bendera Merah Putih di halaman kantor Anda sudah kusam dan robek. Sikap yang tepat adalah…', [
      'Segera melaporkan agar bendera diganti dengan yang layak',
      'Membiarkannya sampai peringatan 17 Agustus',
      'Menurunkan bendera dan tidak menggantinya',
      'Memotret lalu mengunggahnya ke media sosial agar segera diperhatikan pimpinan',
      'Menjahit sendiri robekannya agar tetap bisa dikibarkan sampai akhir tahun'], 'UU 24/2009: dilarang mengibarkan bendera yang rusak, robek, luntur, atau kusam.'],
    ['belanegara', 'Daerah perbatasan sering kekurangan guru. Wujud bela negara yang tepat dari lulusan pendidikan keguruan adalah…', [
      'Bersedia mengabdi sebagai guru di daerah perbatasan',
      'Menunggu ditempatkan di kota besar',
      'Mengkritik pemerintah karena ketimpangan pendidikan',
      'Menyumbangkan buku tanpa mau mengajar di sana',
      'Bekerja di luar negeri agar penghasilan lebih besar'], 'Bela negara = mengabdi sesuai profesi di tempat yang membutuhkan.'],
    ['belanegara', 'Contoh ancaman nonmiliter terhadap negara adalah…', [
      'Penyebaran narkoba dan berita bohong yang memecah belah bangsa',
      'Agresi militer negara lain',
      'Pelanggaran wilayah udara oleh pesawat tempur asing',
      'Pemberontakan bersenjata',
      'Blokade laut oleh armada asing'], 'Nonmiliter: ideologi, ekonomi, sosial budaya, narkoba, hoaks, siber.'],
    ['konsensus', 'Pengamalan sila ketiga Pancasila dalam kehidupan sehari-hari ditunjukkan dengan…', [
      'Menempatkan persatuan dan kepentingan bangsa di atas kepentingan pribadi atau golongan',
      'Menghormati hak orang lain untuk beribadah',
      'Mengambil keputusan melalui musyawarah',
      'Bersikap adil terhadap sesama',
      'Memperlakukan manusia sesuai harkat dan martabatnya'], 'Sila 3 = persatuan. (1 ibadah · 2 martabat · 4 musyawarah · 5 adil)'],
    ['integritas', 'Anda tidak sengaja merusak fasilitas kantor saat bekerja dan tidak ada yang melihat. Sikap yang tepat adalah…', [
      'Melaporkan kerusakan itu kepada atasan dan bertanggung jawab',
      'Diam saja karena tidak ada yang tahu',
      'Memperbaikinya diam-diam dengan biaya sendiri tanpa melapor kepada siapa pun',
      'Menyalahkan petugas kebersihan',
      'Melaporkan kerusakan tanpa menyebut bahwa Anda penyebabnya kepada atasan'], 'Integritas: jujur mengakui + bertanggung jawab.'],
    ['demokrasi', 'Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat dijamin dalam UUD NRI 1945…', [
      'Pasal 28E ayat (3)',
      'Pasal 27 ayat (1)',
      'Pasal 29 ayat (2)',
      'Pasal 31 ayat (1)',
      'Pasal 30 ayat (1)'], '28E(3) berpendapat · 27(1) sama di depan hukum · 29(2) beragama · 30(1) bela negara · 31(1) pendidikan.'],
    ['bhinneka', 'Contoh sikap menghargai keragaman budaya di lingkungan sekolah adalah…', [
      'Mengadakan pentas seni yang menampilkan budaya berbagai daerah',
      'Mewajibkan semua siswa memakai bahasa daerah setempat',
      'Membentuk kelompok belajar berdasarkan asal daerah',
      'Melarang siswa menampilkan budaya daerahnya',
      'Hanya merayakan budaya daerah yang mayoritas'], 'Rayakan keragaman bersama, jangan diseragamkan atau dikotak-kotakkan.'],
    ['nasionalisme', 'Seorang atlet Indonesia ditawari pindah kewarganegaraan dengan bayaran besar. Sikap nasionalis yang tepat adalah…', [
      'Menolak dan tetap berprestasi membela Indonesia',
      'Menerima karena masa depan pribadi lebih penting',
      'Menerima asalkan tetap boleh pulang ke Indonesia',
      'Meminta bayaran yang sama kepada pemerintah sebagai syarat untuk tetap bertahan',
      'Menunda keputusan sampai ada tawaran lebih besar'], 'Kepentingan bangsa di atas kepentingan pribadi.'],
    ['konsensus', 'Kedudukan Pancasila sebagai sumber segala sumber hukum negara ditegaskan dalam…', [
      'UU Nomor 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan',
      'UU Nomor 24 Tahun 2009 tentang Bendera, Bahasa, Lambang Negara, dan Lagu Kebangsaan',
      'UU Nomor 20 Tahun 2023 tentang ASN',
      'Ketetapan MPR Nomor II/MPR/1978',
      'UU Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional'], 'UU 12/2011 Pasal 2: Pancasila sumber segala sumber hukum negara.'],
    ['integritas', 'Atasan meminta Anda mencatat kehadiran penuh untuk pegawai yang sebenarnya sering bolos. Sikap yang tepat adalah…', [
      'Menolak dengan sopan dan mencatat kehadiran sesuai kenyataan',
      'Mengikuti perintah karena atasan yang bertanggung jawab',
      'Mencatat kehadiran penuh tetapi tetap menyimpan catatan aslinya sebagai cadangan',
      'Meminta imbalan dari pegawai tersebut',
      'Mengundurkan diri dari tugas pencatatan kehadiran tanpa memberi penjelasan kepada atasan'], 'Jujur sesuai fakta walau diperintah atasan.'],
    ['demokrasi', 'Dalam rapat kantor, pegawai junior menyampaikan usulan yang berbeda dari pendapat mayoritas. Sikap demokratis yang tepat adalah…', [
      'Mendengarkan dan menimbang usulannya secara objektif sebelum memutuskan',
      'Menolak karena ia masih junior',
      'Langsung mengikuti pendapat mayoritas tanpa membahasnya agar rapat cepat selesai',
      'Menertawakan usulannya',
      'Memintanya menyampaikan usulan di luar rapat saja agar waktu rapat tidak habis'], 'Setiap pendapat dihargai dan ditimbang setara.']
  );

  /* TIU: opsi pertama = jawaban benar (skor 5), sisanya 0. Baris baru di soal pakai \n. */
  const PQ = ['P > Q', 'P < Q', 'P = Q', 'P = 2Q', 'Hubungan P dan Q tidak dapat ditentukan'];
  const pq = (benar) => [benar, ...PQ.filter(x => x !== benar)];
  const TIU = [
    // ---- silogisme ----
    ['silogisme', 'Semua pegawai negeri wajib mengikuti apel pagi.\nSebagian pegawai negeri bertugas di lapangan.\nSimpulan yang tepat adalah…', [
      'Sebagian yang bertugas di lapangan wajib mengikuti apel pagi',
      'Semua yang bertugas di lapangan wajib mengikuti apel pagi',
      'Sebagian pegawai negeri tidak wajib mengikuti apel pagi',
      'Semua yang wajib mengikuti apel pagi bertugas di lapangan',
      'Tidak dapat ditarik simpulan yang pasti'], 'Coret "pegawai negeri" (muncul 2×). Ada kata "sebagian" → simpulan ikut "sebagian".'],
    ['silogisme', 'Semua atlet rajin berlatih.\nSemua yang rajin berlatih memiliki stamina baik.\nSimpulan yang tepat adalah…', [
      'Semua atlet memiliki stamina baik',
      'Semua yang memiliki stamina baik adalah atlet',
      'Sebagian atlet tidak rajin berlatih',
      'Tidak ada atlet yang memiliki stamina baik',
      'Tidak dapat ditarik simpulan yang pasti'], 'Coret "rajin berlatih" → Semua atlet memiliki stamina baik. Jangan dibalik.'],
    ['silogisme', 'Tidak ada dokter yang ceroboh.\nSebagian perawat ceroboh.\nSimpulan yang tepat adalah…', [
      'Sebagian perawat bukan dokter',
      'Semua perawat bukan dokter',
      'Sebagian dokter adalah perawat',
      'Tidak ada perawat yang menjadi dokter',
      'Tidak dapat ditarik simpulan yang pasti'], 'Coret "ceroboh". "Tidak" dan "sebagian" sama-sama menular → Sebagian perawat bukan dokter.'],
    ['silogisme', 'Sebagian siswa suka matematika.\nSebagian siswa suka fisika.\nSimpulan yang tepat adalah…', [
      'Tidak dapat ditarik simpulan yang pasti',
      'Sebagian siswa suka matematika dan fisika',
      'Semua siswa suka matematika atau fisika',
      'Siswa yang suka matematika pasti suka fisika',
      'Tidak ada siswa yang suka keduanya'], 'Dua premis sama-sama "sebagian" → tidak dapat disimpulkan.'],
    ['silogisme', 'Semua mamalia bernapas dengan paru-paru.\nPaus adalah mamalia.\nSimpulan yang tepat adalah…', [
      'Paus bernapas dengan paru-paru',
      'Paus bernapas dengan insang',
      'Semua yang bernapas dengan paru-paru adalah paus',
      'Sebagian paus bernapas dengan insang',
      'Tidak dapat ditarik simpulan yang pasti'], 'Coret "mamalia" → Paus bernapas dengan paru-paru. Pakai logika soal, bukan pengetahuan umum.'],
    ['silogisme', 'Semua peserta yang lulus SKD mengikuti tes SKB.\nRina tidak mengikuti tes SKB.\nSimpulan yang tepat adalah…', [
      'Rina tidak lulus SKD',
      'Rina lulus SKD',
      'Rina belum mendaftar SKD',
      'Rina mungkin saja lulus SKD',
      'Tidak dapat ditarik simpulan yang pasti'], 'Lulus → ikut SKB. Tidak ikut SKB → pasti tidak lulus (balik + tidak-kan).'],
    ['silogisme', 'Semua buku di rak A berbahasa Inggris.\nSebagian buku berbahasa Inggris adalah kamus.\nSimpulan yang tepat adalah…', [
      'Tidak dapat ditarik simpulan yang pasti',
      'Sebagian buku di rak A adalah kamus',
      'Semua buku di rak A adalah kamus',
      'Semua kamus berada di rak A',
      'Tidak ada buku di rak A yang berupa kamus'], 'Jebakan: buku berbahasa Inggris yang berupa kamus belum tentu yang ada di rak A → tidak dapat disimpulkan.'],
    ['silogisme', 'Semua karyawan yang disiplin mendapat bonus.\nSebagian karyawan bagian keuangan disiplin.\nSimpulan yang tepat adalah…', [
      'Sebagian karyawan bagian keuangan mendapat bonus',
      'Semua karyawan bagian keuangan mendapat bonus',
      'Sebagian karyawan bagian keuangan tidak mendapat bonus',
      'Semua yang mendapat bonus adalah karyawan keuangan',
      'Tidak dapat ditarik simpulan yang pasti'], 'Coret "disiplin". Ada "sebagian" → Sebagian karyawan bagian keuangan mendapat bonus.'],
    // ---- logika ----
    ['logika', 'Jika hujan turun, maka jalanan licin.\nJalanan tidak licin.\nSimpulan yang tepat adalah…', [
      'Hujan tidak turun',
      'Hujan turun',
      'Jalanan sedang basah',
      'Hujan turun tetapi jalanan kering',
      'Tidak dapat ditarik simpulan yang pasti'], 'p → q, tidak q ⇒ tidak p (modus tollens).'],
    ['logika', 'Negasi dari "Semua peserta membawa kartu ujian" adalah…', [
      'Ada peserta yang tidak membawa kartu ujian',
      'Semua peserta tidak membawa kartu ujian',
      'Tidak ada peserta yang membawa kartu ujian',
      'Beberapa peserta membawa kartu ujian',
      'Ada peserta yang membawa kartu ujian'], 'Negasi "semua" → "ada/beberapa … yang tidak".'],
    ['logika', 'Pernyataan yang setara dengan "Jika Andi rajin belajar, maka ia lulus ujian" adalah…', [
      'Jika Andi tidak lulus ujian, maka ia tidak rajin belajar',
      'Jika Andi lulus ujian, maka ia rajin belajar',
      'Jika Andi tidak rajin belajar, maka ia tidak lulus ujian',
      'Andi rajin belajar dan ia tidak lulus ujian',
      'Andi rajin belajar atau ia lulus ujian'], 'Setara = kontraposisi: balik + tidak-kan keduanya.'],
    ['logika', 'Negasi dari "Jika harga naik, maka permintaan turun" adalah…', [
      'Harga naik dan permintaan tidak turun',
      'Jika harga tidak naik, maka permintaan tidak turun',
      'Harga tidak naik dan permintaan turun',
      'Jika permintaan turun, maka harga naik',
      'Harga tidak naik atau permintaan tidak turun'], 'Negasi "jika p maka q" = "p DAN tidak q".'],
    ['logika', 'Negasi dari "Budi membawa payung dan jas hujan" adalah…', [
      'Budi tidak membawa payung atau tidak membawa jas hujan',
      'Budi tidak membawa payung dan tidak membawa jas hujan',
      'Budi membawa payung atau membawa jas hujan',
      'Budi tidak membawa payung tetapi membawa jas hujan',
      'Jika Budi membawa payung, maka ia membawa jas hujan'], '"dan" berubah jadi "atau", lalu tiap bagian ditidakkan.'],
    ['logika', 'Jika saya lapar, maka saya makan.\nJika saya makan, maka saya mengantuk.\nSimpulan yang tepat adalah…', [
      'Jika saya lapar, maka saya mengantuk',
      'Jika saya mengantuk, maka saya lapar',
      'Jika saya tidak lapar, maka saya tidak mengantuk',
      'Saya lapar dan saya tidak mengantuk',
      'Jika saya makan, maka saya lapar'], 'p → q, q → r ⇒ p → r. Coret kata yang sama ("makan").'],
    ['logika', 'Ani pergi ke pasar atau ke perpustakaan.\nAni tidak pergi ke pasar.\nSimpulan yang tepat adalah…', [
      'Ani pergi ke perpustakaan',
      'Ani tidak pergi ke perpustakaan',
      'Ani pergi ke pasar dan perpustakaan',
      'Ani tinggal di rumah saja',
      'Tidak dapat ditarik simpulan yang pasti'], '"p atau q", bukan p ⇒ pasti q.'],
    ['logika', 'Negasi dari "Beberapa pegawai datang terlambat" adalah…', [
      'Semua pegawai tidak datang terlambat',
      'Beberapa pegawai tidak datang terlambat',
      'Semua pegawai datang terlambat',
      'Ada pegawai yang datang tepat waktu',
      'Tidak semua pegawai datang terlambat'], 'Negasi "beberapa" → "semua … tidak" (= tidak ada yang).'],
    // ---- analogi & kata ----
    ['analogi', 'DOKTER : STETOSKOP = … : …', [
      'Tukang kayu : gergaji',
      'Pasien : obat',
      'Guru : murid',
      'Rumah sakit : perawat',
      'Petani : sawah'], 'Kalimat penghubung: "dokter bekerja memakai stetoskop" → tukang kayu bekerja memakai gergaji.'],
    ['analogi', 'PANAS : DINGIN = TINGGI : …', [
      'Rendah', 'Panjang', 'Besar', 'Atas', 'Jauh'], 'Hubungan lawan kata (antonim).'],
    ['analogi', 'AIR : HAUS = MAKANAN : …', [
      'Lapar', 'Kenyang', 'Minum', 'Nasi', 'Dapur'], 'Air menghilangkan haus → makanan menghilangkan lapar.'],
    ['analogi', 'PENA : MENULIS = GUNTING : …', [
      'Memotong', 'Kertas', 'Tajam', 'Menjahit', 'Besi'], 'Alat : fungsinya.'],
    ['analogi', 'BENIH : POHON = … : …', [
      'Telur : ayam',
      'Daun : ranting',
      'Sapi : susu',
      'Kayu : meja',
      'Ikan : kolam'], 'Benih tumbuh menjadi pohon secara alami → telur menetas menjadi ayam. Kayu : meja itu dibuat manusia.'],
    ['analogi', 'MOBIL : BENSIN = MANUSIA : …', [
      'Makanan', 'Pakaian', 'Rumah', 'Kendaraan', 'Pekerjaan'], 'Sumber tenaga: mobil butuh bensin, manusia butuh makanan.'],
    ['analogi', 'Pasangan kata yang hubungannya sama dengan KAKI : SEPATU adalah…', [
      'Kepala : topi',
      'Tangan : jari',
      'Mata : melihat',
      'Baju : celana',
      'Kaki : berjalan'], 'Bagian tubuh : benda yang dipakai di bagian itu.'],
    ['analogi', 'Sinonim (persamaan kata) dari CERMAT adalah…', [
      'Teliti', 'Cepat', 'Cerdas', 'Cekatan', 'Cermin'], 'Cermat = teliti, hati-hati. Jebakan: kata yang bunyinya mirip (cermin, cerdas).'],
    ['analogi', 'Antonim (lawan kata) dari NISBI adalah…', [
      'Mutlak', 'Relatif', 'Nyata', 'Abadi', 'Sementara'], 'Nisbi = relatif → lawannya mutlak. "Relatif" itu sinonim, jebakan.'],
    // ---- deret ----
    ['deret', '3, 7, 11, 15, 19, …', ['23', '21', '22', '24', '25'], 'Selisih tetap +4 → 19 + 4 = 23.'],
    ['deret', '2, 6, 18, 54, …', ['162', '108', '148', '158', '216'], 'Selisih tidak tetap → cek rasio: × 3 → 54 × 3 = 162.'],
    ['deret', '1, 4, 9, 16, 25, …', ['36', '30', '32', '35', '49'], 'Bilangan kuadrat 1², 2², …, 5² → 6² = 36.'],
    ['deret', '5, 8, 7, 10, 9, 12, …', ['11', '10', '13', '14', '15'], 'Pola +3, −1 bergantian → 12 − 1 = 11.'],
    ['deret', '2, 3, 5, 8, 12, 17, …', ['23', '21', '22', '24', '25'], 'Selisih naik 1, 2, 3, 4, 5 → berikutnya +6 → 23.'],
    ['deret', '100, 95, 85, 70, 50, …', ['25', '20', '30', '35', '40'], 'Selisih −5, −10, −15, −20 → berikutnya −25 → 25.'],
    ['deret', '4, 10, 6, 12, 8, 14, …', ['10', '16', '12', '9', '18'], 'Lompat: suku ganjil 4, 6, 8 → berikutnya 10.'],
    ['deret', '3, 6, 12, 24, …, 96\nAngka yang hilang adalah…', ['48', '36', '42', '44', '72'], 'Rasio × 2 → 24 × 2 = 48 (cek: 48 × 2 = 96).'],
    ['deret', 'A, C, E, G, …', ['I', 'H', 'J', 'K', 'F'], 'Lompat 1 huruf (+2): G(7) + 2 = I(9).'],
    ['deret', 'B, E, H, K, …', ['N', 'M', 'O', 'L', 'P'], '+3: B2, E5, H8, K11 → 14 = N (patokan O = 15, mundur 1).'],
    ['deret', 'Z, X, V, T, …', ['R', 'S', 'Q', 'P', 'U'], 'Mundur 2: T(20) − 2 = 18 = R.'],
    // ---- hitung cepat ----
    ['hitung', '25% dari 480 adalah…', ['120', '96', '100', '140', '160'], '25% = ÷ 4 → 480 ÷ 4 = 120.'],
    ['hitung', '12,5% dari 640 adalah…', ['80', '64', '72', '96', '128'], '12,5% = ÷ 8 → 640 ÷ 8 = 80.'],
    ['hitung', '49,8 × 20,1 ≈ …', ['1.001', '601', '801', '1.201', '1.401'], 'Bulatkan: 50 × 20 = 1.000 → opsi terdekat 1.001.'],
    ['hitung', '75% dari 3/4 dari 160 adalah…', ['90', '80', '100', '110', '120'], '3/4 dari 160 = 120, lalu 75% (= 3/4) dari 120 = 90.'],
    ['hitung', '0,25 × 0,4 = …', ['0,1', '0,01', '1', '0,65', '0,025'], '0,25 = ¼ → ¼ × 0,4 = 0,1.'],
    ['hitung', '√784 = …', ['28', '24', '26', '32', '38'], 'Berakhiran 4 → akar berakhiran 2 atau 8. 784 > 625 (25²) → 28.'],
    ['hitung', '16% dari 25 + 25% dari 16 = …', ['8', '4', '6', '10', '16'], 'Tukar: 16% dari 25 = 25% dari 16 = 4 → 4 + 4 = 8.'],
    ['hitung', '1/8 + 0,375 + 50% = …', ['1', '0,875', '0,9', '1,125', '1,5'], '1/8 = 0,125 → 0,125 + 0,375 + 0,5 = 1.'],
    ['hitung', '37 × 43 = …', ['1.591', '1.592', '1.593', '1.594', '1.596'], 'Opsi beda di angka terakhir → 7 × 3 = 21 → berakhiran 1.'],
    ['hitung', '999 × 7 = …', ['6.993', '6.997', '6.983', '6.893', '7.003'], '× 999 = × 1.000 − 1 kali → 7.000 − 7 = 6.993.'],
    // ---- P vs Q ----
    ['pq', 'P = 25% dari 80\nQ = 80% dari 25\nHubungan P dan Q adalah…', pq('P = Q'), 'a% dari b = b% dari a → keduanya 20.'],
    ['pq', 'P = 5/7\nQ = 7/10\nHubungan P dan Q adalah…', pq('P > Q'), 'Kali silang: 5 × 10 = 50 vs 7 × 7 = 49 → P lebih besar.'],
    ['pq', 'x bilangan bulat dan x² = 16\nP = x\nQ = 4\nHubungan P dan Q adalah…', pq('Hubungan P dan Q tidak dapat ditentukan'), 'x bisa 4 atau −4 → tidak dapat ditentukan.'],
    ['pq', 'P = (0,5)²\nQ = √0,25\nHubungan P dan Q adalah…', pq('P < Q'), 'P = 0,25 dan Q = 0,5 → P < Q.'],
    ['pq', 'P = 1/3 dari 96\nQ = 30% dari 100\nHubungan P dan Q adalah…', pq('P > Q'), 'P = 96 ÷ 3 = 32, Q = 30 → P > Q.'],
    // ---- soal cerita ----
    ['cerita', 'Sebuah tas dibeli Rp80.000 dan dijual Rp100.000. Persentase keuntungannya adalah…', ['25%', '20%', '15%', '30%', '80%'], 'Untung dibagi MODAL: 20.000 ÷ 80.000 = 25% (jebakan 20%).'],
    ['cerita', 'Umur ayah 3 kali umur anaknya. Jumlah umur mereka 48 tahun. Umur anak sekarang adalah…', ['12 tahun', '10 tahun', '14 tahun', '16 tahun', '36 tahun'], 'Uji opsi tengah: 12 + 36 = 48 ✓.'],
    ['cerita', 'A dapat menyelesaikan pekerjaan dalam 6 hari, B dalam 3 hari. Jika bekerja bersama, pekerjaan selesai dalam…', ['2 hari', '1,5 hari', '3 hari', '4,5 hari', '9 hari'], 'a × b ÷ (a + b) = 18 ÷ 9 = 2. Pasti di antara 1,5 dan 3.'],
    ['cerita', 'Harga barang Rp200.000 mendapat diskon 20%, lalu diskon lagi 10%. Harga akhirnya adalah…', ['Rp144.000', 'Rp140.000', 'Rp150.000', 'Rp156.000', 'Rp160.000'], '200.000 × 0,8 = 160.000 → × 0,9 = 144.000 (bukan diskon 30%).'],
    ['cerita', 'Mobil berangkat pukul 07.30 dengan kecepatan 60 km/jam untuk menempuh 150 km. Mobil tiba pukul…', ['10.00', '09.00', '09.30', '10.30', '11.00'], 'Waktu = 150 ÷ 60 = 2,5 jam → 07.30 + 2.30 = 10.00.'],
    ['cerita', 'Perbandingan uang Ani dan Budi 3 : 5. Jumlah uang mereka Rp120.000. Uang Budi adalah…', ['Rp75.000', 'Rp45.000', 'Rp60.000', 'Rp72.000', 'Rp80.000'], '5 ÷ (3 + 5) × 120.000 = 75.000.'],
    ['cerita', 'Rata-rata nilai 9 siswa adalah 70. Setelah 1 siswa baru masuk, rata-ratanya menjadi 71. Nilai siswa baru adalah…', ['80', '71', '72', '75', '90'], '71 × 10 − 70 × 9 = 710 − 630 = 80.'],
    ['cerita', 'Sebuah mobil pergi dengan kecepatan 60 km/jam dan pulang 40 km/jam melalui jalan yang sama. Kecepatan rata-ratanya adalah…', ['48 km/jam', '45 km/jam', '50 km/jam', '52 km/jam', '100 km/jam'], '2 × 60 × 40 ÷ (60 + 40) = 48 (jebakan: 50).'],
    ['cerita', 'Sebuah kelas berisi 36 siswa. Perbandingan siswa laki-laki dan perempuan 4 : 5. Banyak siswa perempuan adalah…', ['20', '16', '18', '24', '27'], '5 ÷ 9 × 36 = 20.'],
    ['cerita', 'Harga 3 buku dan 2 pensil Rp21.000. Harga 1 buku dan 2 pensil Rp11.000. Harga 1 buku adalah…', ['Rp5.000', 'Rp3.000', 'Rp4.000', 'Rp6.000', 'Rp7.000'], 'Kurangkan: 2 buku = 10.000 → 1 buku = 5.000.'],
    // ---- simpulan bacaan ----
    ['induktif', 'Sebanyak 70% warga Desa X bekerja sebagai petani padi. Musim ini curah hujan di desa tersebut sangat rendah.\nSimpulan yang paling tepat adalah…', [
      'Hasil panen padi di Desa X kemungkinan menurun musim ini',
      'Semua warga Desa X akan jatuh miskin karena gagal panen',
      'Warga Desa X pasti beralih profesi dalam waktu dekat',
      'Harga beras di seluruh Indonesia pasti naik musim ini',
      'Curah hujan rendah tidak berpengaruh pada petani padi'], 'Coret kata mutlak (semua, pasti) dan yang melebihi data. Pilih yang hati-hati: "kemungkinan".'],
    ['induktif', 'Setiap kali karyawan dilatih teknologi baru, produktivitas Kantor A naik. Bulan ini Kantor A mengadakan pelatihan teknologi baru.\nSimpulan yang paling tepat adalah…', [
      'Produktivitas Kantor A kemungkinan besar naik bulan ini',
      'Produktivitas semua kantor pasti naik bulan ini',
      'Karyawan Kantor A tidak perlu dilatih lagi tahun depan',
      'Produktivitas Kantor A justru akan turun bulan ini',
      'Pelatihan teknologi baru tidak ada gunanya bagi kantor'], 'Ikuti pola data, jangan diperluas ke "semua kantor".'],
    ['induktif', 'Sebagian besar peserta yang lulus SKD tahun lalu rutin mengerjakan tryout. Dina rutin mengerjakan tryout.\nSimpulan yang paling tepat adalah…', [
      'Dina berpeluang besar lulus SKD',
      'Dina pasti lulus SKD tahun ini',
      'Dina tidak akan lulus SKD tahun ini',
      'Semua peserta yang lulus SKD rutin mengerjakan tryout',
      'Tryout tidak berpengaruh pada kelulusan SKD'], '"Sebagian besar" → simpulannya peluang, bukan kepastian.'],
    // ---- analitis ----
    ['analitis', 'Lima orang (A, B, C, D, E) duduk berjajar. A di ujung kiri. C tepat di tengah. B di sebelah kanan C. E tidak duduk di sebelah A.\nSiapa yang duduk di sebelah A?', ['D', 'B', 'C', 'E', 'Tidak dapat ditentukan'], 'Kotak 1–5: A1, C3, B4. Sisa kursi 2 dan 5. E tidak di sebelah A → E5, jadi D di kursi 2.'],
    ['analitis', 'Ani lebih tinggi dari Budi. Citra lebih pendek dari Budi. Dodi lebih tinggi dari Ani.\nSiapa yang paling pendek?', ['Citra', 'Budi', 'Ani', 'Dodi', 'Tidak dapat ditentukan'], 'Urutkan: Dodi > Ani > Budi > Citra.'],
    ['analitis', 'Rapat diadakan setiap 4 hari dan senam setiap 6 hari. Keduanya bersamaan pada hari Senin.\nKeduanya akan bersamaan lagi pada hari…', ['Sabtu', 'Jumat', 'Minggu', 'Senin', 'Kamis'], 'KPK 4 dan 6 = 12 hari. 12 = 7 + 5 → Senin + 5 hari = Sabtu.']
  ];

  const S = { tkp: [], twk: [], tiu: [] };
  TKP.forEach(([a, q, o, k], i) => S.tkp.push({ id: 'st-' + i, s: 'tkp', a, q, k, o: o.map((t, j) => ({ t, v: 5 - j })) }));
  TWK.forEach(([a, q, o, k], i) => S.twk.push({ id: 'sw-' + i, s: 'twk', a, q, k, o: o.map((t, j) => ({ t, v: j ? 0 : 5 })) }));
  TIU.forEach(([a, q, o, k], i) => S.tiu.push({ id: 'si-' + i, s: 'tiu', a, q, k, o: o.map((t, j) => ({ t, v: j ? 0 : 5 })) }));
  window.SIMS = S;
  window.SIM_TIU_ASPEK = { silogisme: '🔗 Silogisme', logika: '🔄 Logika', analogi: '🔤 Analogi & kata', deret: '📈 Deret', hitung: '🧮 Hitung cepat', pq: '⚖️ P vs Q', cerita: '🧾 Soal cerita', induktif: '🔍 Simpulan bacaan', analitis: '🗓️ Analitis' };
})();
