# JadiASN — Strategi Lolos SKD CPNS 2026

Situs belajar mandiri untuk meraih skor SKD CPNS tinggi (target 450+). Situs ini statis (HTML/CSS/JS murni), tanpa proses build, dan langsung jalan di GitHub Pages. Tampilannya ramah HP, punya mode gelap, dan bisa dibuka offline.

Materi mengikuti kisi-kisi **KepmenPANRB No. 674 Tahun 2026** sebagaimana diberitakan media. Contohnya: penalaran induktif menggantikan analogi kata, penalaran matriks menggantikan ketidaksamaan gambar, serta nama materi baru "Empat Konsensus Kebangsaan" dan "Adaptasi terhadap Perkembangan TIK". Passing grade tetap 65 / 80 / 166.

## Isi

| Halaman | Isi |
|---|---|
| `index.html` | Beranda, ringkasan perubahan 2026, 10 aturan emas, ringkasan progres |
| `strategi.html` | Format & jadwal, target nilai, urutan pengerjaan & anggaran waktu, teknik "baca dari belakang", sistem 2 putaran, eliminasi, cara belajar berbasis riset, strategi memilih formasi, protokol hari-H |
| `jurus.html` | 27 "jurus dewa" gabungan trik komunitas + analisis (tangga skor TKP, silogisme coret-kembar, dll.), uji trik "tanpa baca soal", rekomendasi sumber, contekan belajar 1 halaman siap cetak |
| `twk.html` | Kisi-kisi, pola studi kasus, hafalan prioritas, kata baku, kartu hafalan interaktif |
| `tiu.html` | Prioritas pengerjaan, silogisme/negasi/ekuivalensi, penalaran induktif, analitis, figural & matriks |
| `tkp.html` | Pola jawaban skor 5, kata kunci 6 aspek, red flag, teknik ranking 25 detik, jebakan klasik |
| `latihan.html` | Bank soal (69) dengan trik cepat per soal: mode belajar/ujian, timer, simulasi mini, "ulangi yang salah", Mode Kilat (sembunyikan soal) |
| `hitung.html` | Drill hitung cepat berwaktu (11 jenis), generator deret tak terbatas, tabel hafalan, rumus kilat |
| `rencana.html` | Hitung mundur, kalkulator target, rutinitas harian, rencana 8 minggu, pelacak tryout + grafik, topik terlemah, ekspor/impor progres |

## Mengaktifkan GitHub Pages

1. Buka **Settings → Pages** di repositori.
2. Di **Source**, pilih **Deploy from a branch**.
3. Pilih branch yang berisi file ini (mis. `main` setelah di-merge) dan folder **/ (root)**, lalu **Save**.
4. Tunggu 1–2 menit. Situs akan tersedia di `https://<username>.github.io/jadiasn/`.

## Menambah soal sendiri

Tambahkan objek baru di `assets/questions.js`, dengan `id` yang unik:

```js
{ id: 'twk99', sub: 'twk', topic: 'Integritas', q: 'Pertanyaan…',
  opts: ['A', 'B', 'C', 'D', 'E'], ans: 2, trik: 'Trik cepat…' }
// Untuk TKP, ganti `ans` dengan `scores: [1, 2, 3, 4, 5]` (skor tiap opsi).
```

## Catatan

- Progres tersimpan di `localStorage` browser masing-masing perangkat. Gunakan fitur ekspor/impor di halaman Rencana untuk memindahkan progres.
- Info jadwal dan aturan berasal dari pemberitaan per Desember 2026. Selalu cek dokumen resmi KepmenPANRB dan [SSCASN BKN](https://sscasn.bkn.go.id).
- Semua soal latihan ditulis orisinal untuk mengasah pola dan trik, bukan soal resmi BKN.
