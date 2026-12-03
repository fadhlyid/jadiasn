/* JadiASN — mesin latihan soal & simulasi */
(function () {
  'use strict';
  const BANK = window.BANK || [];
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const SEC_PER_Q = (100 * 60) / 110; // ≈ 54,5 detik/soal seperti ujian asli
  const TARGET_SEC = { twk: 40, tiu: 75, tkp: 30 };

  const cfg = { mode: 'campur', count: 20, feedback: 'langsung', timer: false, kilat: false };
  let S = null; // state kuis aktif
  let tick = null;

  // ---------- Setup ----------
  function initSetup() {
    const params = new URLSearchParams(location.search);
    if (params.get('mode')) cfg.mode = params.get('mode');

    $$('.seg[data-key]').forEach(seg => {
      const key = seg.dataset.key;
      $$('button', seg).forEach(b => {
        const val = b.dataset.val;
        const cur = String(cfg[key]);
        if (val === cur) b.classList.add('on');
        b.addEventListener('click', () => {
          $$('button', seg).forEach(x => x.classList.remove('on'));
          b.classList.add('on');
          cfg[key] = key === 'count' ? (val === 'all' ? 'all' : Number(val)) : (key === 'timer' || key === 'kilat') ? val === 'true' : val;
          syncSetup();
        });
      });
    });
    $('#startBtn').addEventListener('click', start);
    syncSetup();
  }

  function syncSetup() {
    const sim = cfg.mode === 'simulasi';
    $('#optsRow').classList.toggle('hidden', sim);
    const wrong = Store.get('wrong', []);
    $('#wrongCount').textContent = wrong.length;
    const pool = buildPool();
    $('#poolInfo').textContent = sim
      ? `Simulasi: ${pool.length} soal campuran (urutan TWK → TIU → TKP), waktu ${fmtTime(pool.length * SEC_PER_Q)} — tempo sama dengan ujian asli (±54 detik/soal). Pembahasan muncul di akhir.`
      : `Tersedia ${poolBase().length} soal untuk pilihan ini.`;
    $('#startBtn').disabled = pool.length === 0;
  }

  function poolBase() {
    if (cfg.mode === 'salah') {
      const wrong = new Set(Store.get('wrong', []));
      return BANK.filter(q => wrong.has(q.id));
    }
    if (cfg.mode === 'campur' || cfg.mode === 'simulasi') return BANK.slice();
    return BANK.filter(q => q.sub === cfg.mode);
  }

  function buildPool() {
    if (cfg.mode === 'simulasi') {
      // Proporsi 30 : 35 : 45 seperti SKD, diskalakan ke ±32 soal
      const take = { twk: 9, tiu: 10, tkp: 13 };
      return ['twk', 'tiu', 'tkp'].flatMap(s => shuffle(BANK.filter(q => q.sub === s)).slice(0, take[s]));
    }
    const base = shuffle(poolBase());
    return cfg.count === 'all' ? base : base.slice(0, cfg.count);
  }

  // ---------- Jalankan kuis ----------
  function start() {
    const list = buildPool();
    if (!list.length) return;
    const sim = cfg.mode === 'simulasi';
    S = {
      list,
      sim,
      feedback: sim ? 'akhir' : cfg.feedback,
      timed: sim || cfg.timer,
      kilat: cfg.kilat && !sim,
      answers: new Array(list.length).fill(null),
      // urutan opsi diacak untuk TKP agar tidak hafal posisi
      order: list.map(q => q.sub === 'tkp' ? shuffle([0, 1, 2, 3, 4]) : [0, 1, 2, 3, 4]),
      times: new Array(list.length).fill(0),
      cur: 0,
      started: Date.now(),
      lastSwitch: Date.now(),
      limit: Math.round(list.length * SEC_PER_Q)
    };
    $('#setup').classList.add('hidden');
    $('#result').classList.add('hidden');
    $('#quiz').classList.remove('hidden');
    clearInterval(tick);
    tick = setInterval(updateTimer, 500);
    updateTimer();
    render();
    window.scrollTo({ top: 0 });
  }

  function elapsed() { return (Date.now() - S.started) / 1000; }

  function updateTimer() {
    if (!S) return;
    const el = $('#timer');
    if (S.timed) {
      const left = S.limit - elapsed();
      el.textContent = '⏱ ' + fmtTime(left);
      el.classList.toggle('low', left < 60);
      if (left <= 0) finish();
    } else {
      el.textContent = '⏱ ' + fmtTime(elapsed());
    }
  }

  function recordTime() {
    const now = Date.now();
    S.times[S.cur] += (now - S.lastSwitch) / 1000;
    S.lastSwitch = now;
  }

  function goTo(i) {
    if (i < 0 || i >= S.list.length) return;
    recordTime();
    S.cur = i;
    render();
  }

  function choose(origIdx) {
    const locked = S.feedback === 'langsung' && S.answers[S.cur] !== null;
    if (locked) return;
    S.answers[S.cur] = origIdx;
    render();
  }

  function render() {
    const q = S.list[S.cur];
    const ans = S.answers[S.cur];
    const reveal = S.feedback === 'langsung' && ans !== null;
    const answered = S.answers.filter(a => a !== null).length;

    $('#progress').innerHTML =
      `<span class="tag ${q.sub}">${q.sub.toUpperCase()}</span> <strong>Soal ${S.cur + 1}/${S.list.length}</strong> ` +
      `<span class="muted small">· ${esc(q.topic)} · terjawab ${answered}</span>`;
    const hideStem = S.kilat && !q.qhtml && !reveal;
    if (hideStem) {
      $('#qtext').innerHTML = '<span class="muted">🙈 <strong>Mode Kilat:</strong> teks soal disembunyikan — pilih hanya berdasarkan opsi. Soal akan terlihat setelah kamu menjawab' +
        (S.feedback === 'langsung' ? '.' : ' (di pembahasan akhir).') + '</span>';
    } else {
      $('#qtext').textContent = q.q;
    }
    $('#qextra').innerHTML = q.qhtml || '';

    const optsEl = $('#opts');
    optsEl.innerHTML = '';
    S.order[S.cur].forEach((orig, pos) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt' + (q.optsHtml ? ' html' : '');
      const body = q.optsHtml ? q.opts[orig] : esc(q.opts[orig]);
      let scoreHtml = '';
      if (reveal) {
        b.disabled = true;
        if (q.sub === 'tkp') {
          const sc = q.scores[orig];
          scoreHtml = `<span class="score">skor ${sc}</span>`;
          if (sc === 5) b.classList.add('correct');
          else if (orig === ans) b.classList.add('wrong');
        } else {
          if (orig === q.ans) b.classList.add('correct');
          else if (orig === ans) b.classList.add('wrong');
        }
      }
      if (orig === ans) b.classList.add('picked');
      b.innerHTML = `<span class="letter">${LETTERS[pos]}</span><span>${body}</span>${scoreHtml}`;
      b.addEventListener('click', () => choose(orig));
      optsEl.appendChild(b);
    });

    const ex = $('#explain');
    if (reveal) {
      let head;
      if (q.sub === 'tkp') {
        const sc = q.scores[ans];
        head = `<strong>Skor kamu: ${sc}/5</strong>`;
      } else {
        head = ans === q.ans
          ? '<strong style="color:var(--ok)">✔ Benar (+5)</strong>'
          : `<strong style="color:var(--bad)">✘ Salah</strong> — jawaban: <strong>${LETTERS[S.order[S.cur].indexOf(q.ans)]}</strong>`;
      }
      ex.innerHTML = `<div class="callout ${q.sub === 'tkp' ? (q.scores[ans] >= 4 ? 'ok' : 'warn') : (ans === q.ans ? 'ok' : 'bad')}">${head}<p class="mt0" style="margin-top:.4rem">💡 ${esc(q.trik)}</p></div>`;
      ex.classList.remove('hidden');
    } else {
      ex.classList.add('hidden');
    }

    $('#prevBtn').disabled = S.cur === 0;
    const last = S.cur === S.list.length - 1;
    $('#nextBtn').textContent = last ? 'Selesai & lihat hasil' : 'Berikutnya →';

    // Panel nomor soal
    const nav = $('#qnav');
    nav.innerHTML = '';
    S.list.forEach((qq, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = i + 1;
      const a = S.answers[i];
      if (a !== null) {
        if (S.feedback === 'langsung') {
          const good = qq.sub === 'tkp' ? qq.scores[a] >= 4 : a === qq.ans;
          b.classList.add(good ? 'ok' : 'no');
        } else b.classList.add('done');
      }
      if (i === S.cur) b.classList.add('cur');
      b.addEventListener('click', () => goTo(i));
      nav.appendChild(b);
    });
  }

  function next() {
    if (S.cur === S.list.length - 1) {
      const blank = S.answers.filter(a => a === null).length;
      if (blank && !confirm(`Masih ada ${blank} soal kosong. Ingat: di SKD tidak ada pengurangan nilai — jangan pernah biarkan kosong! Tetap selesai?`)) return;
      finish();
    } else goTo(S.cur + 1);
  }

  // ---------- Hasil ----------
  function finish() {
    if (!S) return;
    recordTime();
    clearInterval(tick);
    const dur = Math.min(elapsed(), S.timed ? S.limit : Infinity);

    const per = { twk: { got: 0, max: 0, n: 0, t: 0 }, tiu: { got: 0, max: 0, n: 0, t: 0 }, tkp: { got: 0, max: 0, n: 0, t: 0 } };
    const wrong = new Set(Store.get('wrong', []));
    const topicStats = Store.get('topicStats', {});

    S.list.forEach((q, i) => {
      const a = S.answers[i];
      const p = per[q.sub];
      p.n++; p.max += 5; p.t += S.times[i];
      let pts, good;
      if (q.sub === 'tkp') { pts = a === null ? 0 : q.scores[a]; good = pts >= 5; }
      else { good = a === q.ans; pts = good ? 5 : 0; }
      p.got += pts;
      if (good) wrong.delete(q.id); else wrong.add(q.id);
      const ts = topicStats[q.topic] || [0, 0];
      ts[0] += q.sub === 'tkp' ? pts / 5 : (good ? 1 : 0);
      ts[1] += 1;
      topicStats[q.topic] = ts;
    });
    Store.set('wrong', Array.from(wrong));
    Store.set('topicStats', topicStats);

    // Bandingkan skor TKP mode kilat (tanpa baca soal) vs mode normal
    if (per.tkp.n) {
      const key = S.kilat ? 'tkpKilat' : 'tkpNormal';
      const acc = Store.get(key, [0, 0]);
      acc[0] += per.tkp.got; acc[1] += per.tkp.n;
      Store.set(key, acc);
    }

    // Proyeksi ke skala SKD penuh
    const proj = {};
    let projTotal = 0;
    ['twk', 'tiu', 'tkp'].forEach(s => {
      if (per[s].max) {
        proj[s] = Math.round((per[s].got / per[s].max) * SKD[s].max);
        projTotal += proj[s];
      }
    });
    const allThree = ['twk', 'tiu', 'tkp'].every(s => per[s].max);
    const gotAll = Object.values(per).reduce((a, p) => a + p.got, 0);
    const maxAll = Object.values(per).reduce((a, p) => a + p.max, 0);

    const hist = Store.get('history', []);
    hist.push({
      d: new Date().toISOString(), mode: cfg.mode, kilat: !!S.kilat, n: S.list.length,
      pct: Math.round(gotAll / maxAll * 100), dur: Math.round(dur),
      proj: allThree ? { ...proj, total: projTotal } : null
    });
    Store.set('history', hist.slice(-200));

    // Tampilan
    let html = `<h2 class="mt0">Hasil ${S.sim ? 'Simulasi Mini' : 'Latihan'}</h2>`;
    html += `<p>Durasi: <strong>${fmtTime(dur)}</strong> untuk ${S.list.length} soal (rata-rata ${Math.round(dur / S.list.length)} detik/soal; tempo ujian asli ±54 detik/soal).</p>`;
    html += '<div class="grid grid-3">';
    ['twk', 'tiu', 'tkp'].forEach(s => {
      const p = per[s];
      if (!p.n) return;
      const pct = p.got / p.max;
      const pgPct = SKD[s].pg / SKD[s].max;
      const avgT = Math.round(p.t / p.n);
      const lulus = proj[s] >= SKD[s].pg;
      html += `<div class="card"><span class="tag ${s}">${SKD[s].name}</span>
        <div class="stat"><div class="v">${p.got}<span class="muted small">/${p.max}</span></div>
        <div class="l">${s === 'tkp' ? 'total skor' : `${p.got / 5} dari ${p.n} benar`}</div></div>
        <div class="bar" title="Garis = passing grade"><span style="width:${pct * 100}%;background:var(--${s})"></span><i class="pg" style="left:${pgPct * 100}%"></i></div>
        <p class="small" style="margin:.6rem 0 0">Setara SKD penuh: <strong>${proj[s]}/${SKD[s].max}</strong> ${lulus ? '✅' : '⚠️'} (PG ${SKD[s].pg})<br>
        Waktu rata-rata: <strong>${avgT} dtk/soal</strong> ${avgT <= TARGET_SEC[s] ? '✅' : `⚠️ target ≤ ${TARGET_SEC[s]} dtk`}</p></div>`;
    });
    html += '</div>';
    if (allThree) {
      html += `<div class="callout ${projTotal >= 450 ? 'ok' : 'warn'}"><strong>Proyeksi skor SKD: ${projTotal}/550.</strong>
        ${projTotal >= 470 ? 'Zona aman untuk formasi kompetitif. Pertahankan & perbanyak simulasi penuh.' :
          projTotal >= 450 ? 'Sudah di target minimal 450. Dorong ke 470+ agar aman di formasi ramai.' :
          'Belum 450. Fokus ke subtes dengan bar terpendek & ulangi soal yang salah.'}
        <br><span class="small muted">Proyeksi dari sampel kecil — gunakan sebagai arah, bukan kepastian.</span></div>`;
    }

    if (S.kilat) {
      const k = Store.get('tkpKilat', [0, 0]), nrm = Store.get('tkpNormal', [0, 0]);
      const avgK = k[1] ? k[0] / k[1] : 0, avgN = nrm[1] ? nrm[0] / nrm[1] : 0;
      let msg = `<strong>Mode Kilat (tanpa baca soal):</strong> `;
      if (per.tkp.n) msg += `rata-rata TKP sesi ini ${(per.tkp.got / per.tkp.n).toFixed(2)}/5; kumulatif ${avgK.toFixed(2)}/5 dari ${k[1]} soal`;
      else msg += 'mode ini paling berguna untuk soal TKP.';
      if (nrm[1]) msg += ` — bandingkan dengan mode normal ${avgN.toFixed(2)}/5.`;
      if (k[1] >= 20) msg += avgK >= 4.3 ? ' ✅ Kamu andal membaca pola opsi — "scan opsi dulu" aman jadi jurus utama.' : avgK >= 4 ? ' ⚠️ Cukup baik, tapi tetap baca kalimat terakhir situasi.' : ' 🚨 Jangan andalkan menebak dari opsi; pakai hanya saat waktu darurat.';
      else if (per.tkp.n) msg += ' Kumpulkan ≥ 20 soal TKP di mode ini untuk penilaian yang bisa dipercaya.';
      html += `<div class="callout">${msg} <a href="jurus.html#tanpa-baca">Kenapa ini penting?</a></div>`;
    }

    html += '<div class="btn-row"><button class="btn" id="againBtn">Latihan lagi</button>' +
      `<button class="btn ghost" id="wrongBtn">Ulangi yang salah (${wrong.size})</button>` +
      '<a class="btn ghost" href="rencana.html">Lihat progres</a></div>';

    html += '<h3>Pembahasan</h3>';
    S.list.forEach((q, i) => {
      const a = S.answers[i];
      const ord = S.order[i];
      let status, cls;
      if (q.sub === 'tkp') {
        const sc = a === null ? 0 : q.scores[a];
        status = a === null ? 'Kosong (0)' : `Skor ${sc}/5`; cls = sc >= 5 ? 'ok' : sc >= 4 ? '' : 'warn';
      } else {
        status = a === null ? 'Kosong' : a === q.ans ? 'Benar' : 'Salah'; cls = a === q.ans ? 'ok' : 'bad';
      }
      const best = q.sub === 'tkp' ? q.scores.indexOf(5) : q.ans;
      const optText = idx => q.optsHtml ? `<span style="display:inline-block;vertical-align:middle">${q.opts[idx]}</span>` : esc(q.opts[idx]);
      html += `<details class="acc"><summary><span><span class="tag ${q.sub}">${q.sub.toUpperCase()}</span> ${i + 1}. ${esc(q.q.split('\n')[0].slice(0, 90))}${q.q.length > 90 ? '…' : ''}</span>
        <span class="nowrap small" style="color:var(--${cls === 'ok' ? 'ok' : cls === 'bad' ? 'bad' : cls === 'warn' ? 'warn' : 'muted'})">${status} · ${Math.round(S.times[i])}s</span></summary>
        <div class="acc-body"><p class="qtext">${esc(q.q)}</p>${q.qhtml || ''}
        <p>Jawabanmu: <strong>${a === null ? '—' : LETTERS[ord.indexOf(a)] + '. '}</strong>${a === null ? '' : optText(a)}<br>
        ${q.sub === 'tkp' ? 'Skor 5' : 'Kunci'}: <strong>${LETTERS[ord.indexOf(best)]}.</strong> ${optText(best)}</p>
        ${q.sub === 'tkp' ? '<p class="small muted">Skor tiap opsi: ' + ord.map((o, p) => `${LETTERS[p]}=${q.scores[o]}`).join(' · ') + '</p>' : ''}
        <div class="callout">💡 ${esc(q.trik)}</div></div></details>`;
    });

    const r = $('#result');
    r.innerHTML = html;
    r.classList.remove('hidden');
    $('#quiz').classList.add('hidden');
    $('#againBtn').addEventListener('click', () => { r.classList.add('hidden'); $('#setup').classList.remove('hidden'); syncSetup(); });
    $('#wrongBtn').addEventListener('click', () => {
      cfg.mode = 'salah';
      $$('.seg[data-key="mode"] button').forEach(b => b.classList.toggle('on', b.dataset.val === 'salah'));
      r.classList.add('hidden'); $('#setup').classList.remove('hidden'); syncSetup();
    });
    S = null;
    window.scrollTo({ top: 0 });
  }

  // ---------- Keyboard ----------
  document.addEventListener('keydown', e => {
    if (!S || e.target.matches('input, textarea, select')) return;
    const k = e.key.toLowerCase();
    const idx = 'abcde'.indexOf(k) >= 0 ? 'abcde'.indexOf(k) : '12345'.indexOf(k);
    if (idx >= 0 && k.length === 1) { choose(S.order[S.cur][idx]); e.preventDefault(); }
    else if (k === 'arrowright' || k === 'enter') { next(); e.preventDefault(); }
    else if (k === 'arrowleft') { goTo(S.cur - 1); e.preventDefault(); }
  });

  document.addEventListener('DOMContentLoaded', () => {
    initSetup();
    $('#prevBtn').addEventListener('click', () => goTo(S.cur - 1));
    $('#nextBtn').addEventListener('click', next);
    $('#quitBtn').addEventListener('click', () => {
      if (confirm('Akhiri sekarang dan lihat hasil?')) finish();
    });
  });
})();
