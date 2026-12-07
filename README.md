# Kilat SKD ⚡

Aplikasi belajar SKD CPNS bergaya game (ala aplikasi belajar bahasa): **jurus jawab super cepat**, bukan bank soal.

## Isi
- **Belajar** — 38 jurus dalam 3 unit (TKP → TWK → TIU; unit TIU dibuka dengan peta kerja 2 putaran dan materinya diurutkan ⚡ kilat → 🟡 sedang → 🐢 tunda → 🎲 tebak cerdas). Tiap jurus membedah 1 contoh soal step by step:
  kamu sendiri yang **mengetuk kata kunci**, **mencoret opsi jebakan**, lalu memilih jawaban. Teks soal ditandai warna:
  kuning = kata kunci soal, biru = yang ditanya, hijau = kata kunci jawaban, merah = jebakan, ungu = konteks, coret = abaikan.
- **Kartu** — kartu hafalan dengan pengulangan berjarak (Lupa/Ragu/Hafal): keyword skor 5 vs hindari per aspek TKP,
  nilai TWK, hafalan TWK (sejarah, pasal, lembaga, simbol, bahasa), rumus & aturan TIU, plus dek *Jurusku* dari pelajaran yang selesai.
- **Main** — 🎯 **Simulasi 5 Opsi** TKP (skor 1–5) & TWK (skor 5/0) batas 30 detik per soal, TIU (logika, deret, analogi, hitung, P vs Q, soal cerita, analitis) batas 60 detik per soal dan perkiraan poin. ⚔️ **Duel Opsi** TKP/TWK: dua opsi yang sama-sama terdengar baik, pilih yang skornya lebih tinggi dalam 30 detik, lalu lihat aturan penentu yang memutuskan (duel yang salah muncul lagi). Lalu game keyword 60 detik per mode: TKP (skor 5 vs 1–2), TWK (skor 5 vs 0); bisa fokus per aspek, kata yang sering salah muncul lebih sering dan **Hitung Kilat** (utama: 🎯 estimasi pilihan ganda — bulatkan lalu pilih opsi terdekat; plus hafalan angka kunci: % = ÷ berapa, pecahan, kuadrat, √/∛, pangkat 3).
- **Kamus** — daftar keyword skor 5 & yang harus dihindari untuk TKP dan TWK, bisa dicari.
- **Profil** — streak, XP, target harian, tema gelap, ekspor/impor progres.

Progres tersimpan di perangkat (localStorage). Bisa dipasang ke layar utama HP dan dibuka offline (PWA).

## Menjalankan
Situs statis tanpa build. Aktifkan GitHub Pages: **Settings → Pages → Deploy from a branch** → pilih branch & folder `/ (root)`.
Lokal: `python3 -m http.server` lalu buka `http://localhost:8000`.

## Struktur
- `index.html` — kerangka aplikasi
- `assets/lessons.js` — isi pelajaran (langkah: say, show, tap, elim, pick, tip)
- `assets/data.js` — kamus keyword, dek kartu, gambar figural, generator hitung
- `assets/simulasi.js` — bank soal simulasi 5 opsi TKP/TWK
- `assets/duel.js` — aturan penentu TKP/TWK, bank duel opsi, dan dek kartu aturan
- `assets/app.js` — router, pemutar pelajaran, kartu, game, profil
- `assets/app.css` — tampilan
- `sw.js`, `manifest.webmanifest` — dukungan offline & instal

Bukan produk resmi BKN atau bimbel mana pun.
