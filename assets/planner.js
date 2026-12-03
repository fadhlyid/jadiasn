/* JadiASN — rencana, kalkulator target, pelacak tryout, cadangan data */
(function () {
  'use strict';
  const DEFAULT_EXAM = '2027-02-02'; // awal rentang SKD CPNS 2026 (2–21 Feb 2027) — ganti sesuai jadwalmu

  // ---------- Hitung mundur ----------
  function initCountdown() {
    const inp = $('#examDate');
    inp.value = Store.get('examDate', DEFAULT_EXAM);
    inp.addEventListener('change', () => { Store.set('examDate', inp.value); renderCountdown(); renderPlan(); });
    renderCountdown();
  }
  function daysLeft() {
    const d = new Date(($('#examDate').value || DEFAULT_EXAM) + 'T07:00:00');
    return Math.ceil((d - new Date()) / 86400000);
  }
  function renderCountdown() {
    const n = daysLeft();
    const el = $('#countdown');
    if (n < 0) { el.innerHTML = 'Tanggal ujian sudah lewat — perbarui tanggalnya.'; return; }
    const w = Math.floor(n / 7);
    let phase;
    if (n <= 3) phase = 'Fase taper: istirahat, ulang hafalan ringan, siapkan dokumen.';
    else if (n <= 14) phase = 'Fase 3 — Simulasi &amp; puncak.';
    else if (n <= 35) phase = 'Fase 2 — Kecepatan &amp; pola.';
    else phase = 'Fase 1 — Fondasi.';
    el.innerHTML = `<div class="stat"><div class="v">${n}</div><div class="l">hari lagi (±${w} minggu)</div></div><p class="center small" style="margin:.4rem 0 0">Kamu sekarang di: <strong>${phase}</strong></p>`;
  }

  // ---------- Kalkulator target ----------
  function initCalc() {
    ['cTwk', 'cTiu', 'cTkp'].forEach(id => $('#' + id).addEventListener('input', renderCalc));
    renderCalc();
  }
  function clamp(v, lo, hi) { v = Number(v); return isNaN(v) ? lo : Math.min(hi, Math.max(lo, v)); }
  function renderCalc() {
    const twk = clamp($('#cTwk').value, 0, 30) * 5;
    const tiu = clamp($('#cTiu').value, 0, 35) * 5;
    const tkp = clamp($('#cTkp').value, 0, 225);
    const total = twk + tiu + tkp;
    const pass = twk >= SKD.twk.pg && tiu >= SKD.tiu.pg && tkp >= SKD.tkp.pg;
    let verdict;
    if (!pass) verdict = '<span style="color:var(--bad)">❌ Belum lolos passing grade</span> — semua subtes harus lolos masing-masing.';
    else if (total >= 470) verdict = '<span style="color:var(--ok)">✅ Zona kompetitif (≥ 470)</span>';
    else if (total >= 450) verdict = '<span style="color:var(--ok)">✅ Target minimal tercapai (≥ 450)</span>';
    else verdict = '<span style="color:var(--warn)">⚠️ Lolos PG, tapi rawan kalah peringkat</span>';
    $('#calcOut').innerHTML = `
      <div class="grid grid-4">
        <div class="stat"><div class="v" style="color:var(--twk)">${twk}</div><div class="l">TWK ${twk >= 65 ? '✅' : '❌'}</div></div>
        <div class="stat"><div class="v" style="color:var(--tiu)">${tiu}</div><div class="l">TIU ${tiu >= 80 ? '✅' : '❌'}</div></div>
        <div class="stat"><div class="v" style="color:var(--tkp)">${tkp}</div><div class="l">TKP ${tkp >= 166 ? '✅' : '❌'}</div></div>
        <div class="stat"><div class="v">${total}</div><div class="l">Total / 550</div></div>
      </div><p class="center">${verdict}</p>`;
  }

  // ---------- Rencana ----------
  const PLAN = [
    { phase: 'Fase 1 — Fondasi', weeks: 'Minggu 1–3', tasks: [
      'Kerjakan 1 tryout penuh (110 soal/100 menit) sebagai DIAGNOSIS awal — catat skor di tabel bawah',
      'Baca halaman Strategi Ujian sampai selesai',
      'TKP: pelajari rumus skor 5 & kata kunci 6 aspek; kerjakan ≥ 30 soal TKP/hari',
      'TWK: kuasai garis waktu BPUPKI–PPKI & pasal wajib hafal (kartu hafalan tiap hari)',
      'TWK: kuasai pola studi kasus 5 nilai + kata baku & kalimat efektif',
      'TIU: hafal tabel pecahan–persen, kuadrat 11–30, pangkat 3',
      'TIU: kuasai aturan silogisme, negasi, ekuivalensi',
      'TIU: pelajari penalaran induktif & penalaran matriks (materi BARU 2026)',
      'Drill hitung cepat 10 menit setiap hari (catat rekor)',
      'Mulai buku kesalahan: catat jenis kesalahan tiap latihan',
      'Pastikan pendaftaran SSCASN selesai sebelum 21 Desember 2026'
    ] },
    { phase: 'Fase 2 — Kecepatan & pola', weeks: 'Minggu 4–6', tasks: [
      'Tryout penuh 2× per minggu di jam yang sama dengan sesi ujianmu',
      'Uji 2 urutan pengerjaan (mis. TKP→TWK→TIU vs TKP→TIU→TWK), pilih & kunci yang terbaik',
      'Latihan dengan tempo ujian (±54 dtk/soal) — mode ujian, bukan mode belajar',
      'TIU: generator deret minimal 20 soal/hari sampai beruntun ≥ 10',
      'TIU: soal cerita — hafal rumus kilat, latih substitusi opsi',
      'TIU: analitis — latih teknik gambar kotak/tabel',
      'Ulangi soal yang salah (1, 3, 7 hari) sampai daftar kosong',
      'Evaluasi: subtes mana yang paling jauh dari target? Alokasikan 50% waktu belajar ke sana',
      'Pantau rasio pelamar formasi pilihanmu & cari data nilai tahun lalu'
    ] },
    { phase: 'Fase 3 — Simulasi & puncak', weeks: 'Minggu 7–8', tasks: [
      'Tryout penuh 3× per minggu, lalu bedah setiap kesalahan',
      'Simulasikan kondisi asli: tanpa HP, tanpa jeda, 100 menit penuh',
      'Target tryout ≥ 470 di 3 tryout terakhir',
      'Ulang kartu hafalan yang belum hafal setiap hari',
      'H-3: berhenti materi baru; ulang buku kesalahan & tabel hafalan',
      'H-2: simulasi terakhir, lalu istirahat',
      'Cek jadwal, lokasi, rute, dokumen sesuai kartu ujian',
      'H-1: tidur cukup — jangan begadang'
    ] }
  ];

  function renderPlan() {
    const done = new Set(Store.get('planDone', []));
    const root = $('#plan');
    root.innerHTML = '';
    let total = 0, got = 0;
    PLAN.forEach((ph, pi) => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `<span class="kicker">${ph.weeks}</span><h3 class="mt0">${ph.phase}</h3>`;
      ph.tasks.forEach((t, ti) => {
        const id = `${pi}-${ti}`;
        total++; if (done.has(id)) got++;
        const lab = document.createElement('label');
        lab.className = 'check' + (done.has(id) ? ' done' : '');
        lab.innerHTML = `<input type="checkbox" ${done.has(id) ? 'checked' : ''}><span>${esc(t)}</span>`;
        lab.querySelector('input').addEventListener('change', e => {
          const s = new Set(Store.get('planDone', []));
          if (e.target.checked) s.add(id); else s.delete(id);
          Store.set('planDone', Array.from(s));
          renderPlan();
        });
        card.appendChild(lab);
      });
      root.appendChild(card);
    });
    $('#planProg').innerHTML = `<div class="bar"><span style="width:${got / total * 100}%"></span></div><p class="small muted">${got}/${total} tugas selesai</p>`;
  }

  // ---------- Pelacak tryout ----------
  function initTryout() {
    $('#toDate').value = new Date().toISOString().slice(0, 10);
    $('#toForm').addEventListener('submit', e => {
      e.preventDefault();
      const r = {
        d: $('#toDate').value,
        twk: clamp($('#toTwk').value, 0, 150),
        tiu: clamp($('#toTiu').value, 0, 175),
        tkp: clamp($('#toTkp').value, 0, 225),
        note: $('#toNote').value.trim()
      };
      const list = Store.get('tryouts', []);
      list.push(r);
      list.sort((a, b) => a.d.localeCompare(b.d));
      Store.set('tryouts', list);
      $('#toTwk').value = $('#toTiu').value = $('#toTkp').value = $('#toNote').value = '';
      renderTryout();
    });
    document.addEventListener('themechange', renderTryout);
    renderTryout();
  }

  function renderTryout() {
    const list = Store.get('tryouts', []);
    const tb = $('#toTable');
    if (!list.length) {
      tb.innerHTML = '<p class="muted small">Belum ada data. Masukkan skor setiap kali selesai tryout (dari platform tryout mana pun).</p>';
      $('#toChart').innerHTML = ''; $('#toInsight').innerHTML = '';
      return;
    }
    let html = '<div class="table-wrap"><table><tr><th>Tanggal</th><th class="num">TWK</th><th class="num">TIU</th><th class="num">TKP</th><th class="num">Total</th><th>Catatan</th><th></th></tr>';
    list.forEach((r, i) => {
      const tot = r.twk + r.tiu + r.tkp;
      const c = (v, pg) => v >= pg ? '' : ' style="color:var(--bad);font-weight:700"';
      html += `<tr><td class="nowrap">${esc(r.d)}</td><td class="num"${c(r.twk, 65)}>${r.twk}</td><td class="num"${c(r.tiu, 80)}>${r.tiu}</td><td class="num"${c(r.tkp, 166)}>${r.tkp}</td><td class="num"><strong>${tot}</strong></td><td class="small">${esc(r.note || '')}</td><td><button class="btn ghost small" data-del="${i}" aria-label="Hapus">✕</button></td></tr>`;
    });
    html += '</table></div>';
    tb.innerHTML = html;
    $$('[data-del]', tb).forEach(b => b.addEventListener('click', () => {
      if (!confirm('Hapus baris ini?')) return;
      const l = Store.get('tryouts', []); l.splice(Number(b.dataset.del), 1); Store.set('tryouts', l); renderTryout();
    }));
    drawChart(list);

    // Insight dari 3 tryout terakhir
    const last = list.slice(-3);
    const avg = k => Math.round(last.reduce((a, r) => a + r[k], 0) / last.length);
    const a = { twk: avg('twk'), tiu: avg('tiu'), tkp: avg('tkp') };
    const target = { twk: 115, tiu: 135, tkp: 200 };
    const gaps = Object.keys(a).map(k => ({ k, gap: target[k] - a[k] })).sort((x, y) => y.gap - x.gap);
    const tot = a.twk + a.tiu + a.tkp;
    const trend = list.length >= 2 ? (list[list.length - 1].twk + list[list.length - 1].tiu + list[list.length - 1].tkp) - (list[0].twk + list[0].tiu + list[0].tkp) : 0;
    let ins = `<p>Rata-rata ${last.length} tryout terakhir: <strong>${tot}</strong> (TWK ${a.twk} · TIU ${a.tiu} · TKP ${a.tkp}).`;
    if (list.length >= 2) ins += ` Perubahan sejak tryout pertama: <strong>${trend >= 0 ? '+' : ''}${trend}</strong>.`;
    ins += '</p>';
    const fail = Object.keys(a).filter(k => a[k] < SKD[k].pg);
    if (fail.length) ins += `<p>🚨 <strong>Prioritas darurat:</strong> ${fail.map(k => SKD[k].name).join(', ')} masih di bawah passing grade. Tanpa ini, skor total tidak berarti.</p>`;
    if (gaps[0].gap > 0) ins += `<p>🎯 Selisih terbesar ke target 450 ada di <strong>${SKD[gaps[0].k].name}</strong> (kurang ${gaps[0].gap} poin). Alokasikan ±50% waktu belajar minggu ini ke sana — lihat halaman <a href="${gaps[0].k}.html">${SKD[gaps[0].k].name}</a>.</p>`;
    else ins += '<p>🏆 Semua subtes sudah di atas target 450. Naikkan target ke 470–480 dan jaga konsistensi.</p>';
    $('#toInsight').innerHTML = `<div class="callout">${ins}</div>`;
  }

  function drawChart(list) {
    const W = 640, H = 240, P = { l: 38, r: 12, t: 12, b: 28 };
    const css = getComputedStyle(document.documentElement);
    const col = v => css.getPropertyValue(v).trim();
    const totals = list.map(r => r.twk + r.tiu + r.tkp);
    const minY = Math.max(0, Math.min(300, ...totals) - 20), maxY = 550;
    const x = i => P.l + (list.length === 1 ? (W - P.l - P.r) / 2 : i * (W - P.l - P.r) / (list.length - 1));
    const y = v => P.t + (1 - (v - minY) / (maxY - minY)) * (H - P.t - P.b);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik skor total tryout">`;
    [minY, 400, 450, 500, 550].filter(v => v >= minY).forEach(v => {
      s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(v)}" y2="${y(v)}" stroke="${col('--border')}"/><text x="${P.l - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="${col('--muted')}">${Math.round(v)}</text>`;
    });
    if (311 >= minY) s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(311)}" y2="${y(311)}" stroke="${col('--bad')}" stroke-dasharray="4 4"/><text x="${W - P.r}" y="${y(311) - 4}" font-size="11" text-anchor="end" fill="${col('--bad')}">PG 311</text>`;
    s += `<line x1="${P.l}" x2="${W - P.r}" y1="${y(450)}" y2="${y(450)}" stroke="${col('--ok')}" stroke-dasharray="6 4"/><text x="${W - P.r}" y="${y(450) - 4}" font-size="11" text-anchor="end" fill="${col('--ok')}">Target 450</text>`;
    s += `<polyline fill="none" stroke="${col('--primary')}" stroke-width="2.5" points="${totals.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>`;
    totals.forEach((v, i) => {
      s += `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${col('--primary')}"><title>${list[i].d}: ${v}</title></circle>`;
    });
    s += `<text x="${P.l}" y="${H - 8}" font-size="11" fill="${col('--muted')}">${esc(list[0].d)}</text>`;
    if (list.length > 1) s += `<text x="${W - P.r}" y="${H - 8}" font-size="11" text-anchor="end" fill="${col('--muted')}">${esc(list[list.length - 1].d)}</text>`;
    s += '</svg>';
    $('#toChart').innerHTML = s;
  }

  // ---------- Statistik latihan ----------
  function renderStats() {
    const hist = Store.get('history', []);
    const ts = Store.get('topicStats', {});
    const wrong = Store.get('wrong', []);
    const drill = Store.get('drillLog', []);
    const fc = Store.get('fcKnown', []);
    const totalQ = hist.reduce((a, h) => a + h.n, 0);
    $('#stats').innerHTML = `
      <div class="grid grid-4">
        <div class="card stat"><div class="v">${hist.length}</div><div class="l">sesi latihan</div></div>
        <div class="card stat"><div class="v">${totalQ}</div><div class="l">soal dikerjakan</div></div>
        <div class="card stat"><div class="v">${wrong.length}</div><div class="l">soal perlu diulang</div></div>
        <div class="card stat"><div class="v">${drill.length}</div><div class="l">sesi drill hitung</div></div>
        <div class="card stat"><div class="v">${fc.length}</div><div class="l">kartu hafalan dikuasai</div></div>
      </div>`;
    const rows = Object.entries(ts).filter(([, v]) => v[1] >= 2).map(([k, v]) => ({ k, acc: v[0] / v[1], n: v[1] })).sort((a, b) => a.acc - b.acc).slice(0, 8);
    $('#weak').innerHTML = rows.length
      ? '<div class="table-wrap"><table><tr><th>Topik</th><th class="num">Akurasi</th><th class="num">Dicoba</th></tr>' +
        rows.map(r => `<tr><td>${esc(r.k)}</td><td class="num" style="color:var(--${r.acc < .6 ? 'bad' : r.acc < .8 ? 'warn' : 'ok'})">${Math.round(r.acc * 100)}%</td><td class="num">${r.n}</td></tr>`).join('') + '</table></div>'
      : '<p class="muted small">Kerjakan beberapa sesi di <a href="latihan.html">Latihan Soal</a> — topik terlemahmu akan muncul di sini.</p>';
  }

  // ---------- Cadangan ----------
  function initBackup() {
    $('#exportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(Store.exportAll(), null, 1)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `jadiasn-progres-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    $('#importFile').addEventListener('change', e => {
      const f = e.target.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try { Store.importAll(JSON.parse(rd.result)); alert('Data berhasil dipulihkan.'); location.reload(); }
        catch (err) { alert('File tidak valid.'); }
      };
      rd.readAsText(f);
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!confirm('Hapus SEMUA progres di perangkat ini? Ekspor dulu jika ingin menyimpan.')) return;
      Object.keys(Store.exportAll()).forEach(k => localStorage.removeItem(k));
      location.reload();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCountdown(); initCalc(); renderPlan(); initTryout(); renderStats(); initBackup();
  });
})();
