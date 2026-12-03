/* JadiASN — drill hitung cepat & generator deret */
(function () {
  'use strict';

  // ---------- Generator soal hitung ----------
  const FRACS = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [1, 6], [5, 6], [1, 7], [1, 8], [3, 8], [5, 8], [7, 8], [1, 9], [1, 11], [1, 12], [1, 16], [1, 20], [1, 25], [1, 40]];

  const GEN = {
    kali11: {
      label: '× 11',
      make() { const n = rand(12, 99); return { q: `${n} × 11`, a: n * 11, hint: `ab × 11 → a | a+b | b (simpan 1 jika a+b ≥ 10). ${n}: ${Math.floor(n / 10)} | ${Math.floor(n / 10) + n % 10} | ${n % 10}` }; }
    },
    kuadrat5: {
      label: 'Kuadrat …5',
      make() { const d = rand(1, 9), n = d * 10 + 5; return { q: `${n}²`, a: n * n, hint: `n5² → n × (n+1) lalu tempel 25: ${d} × ${d + 1} = ${d * (d + 1)} → ${d * (d + 1)}25` }; }
    },
    dekat100: {
      label: 'Dekat 100',
      make() { const a = rand(1, 12), b = rand(1, 12), x = 100 - a, y = 100 - b; return { q: `${x} × ${y}`, a: x * y, hint: `Kurangnya ${a} & ${b}: depan ${x} − ${b} = ${x - b}, belakang ${a} × ${b} = ${String(a * b).padStart(2, '0')}` }; }
    },
    satuan10: {
      label: 'Satuan jumlah 10',
      make() { const t = rand(1, 9), u = rand(1, 9), x = 10 * t + u, y = 10 * t + 10 - u; return { q: `${x} × ${y}`, a: x * y, hint: `Puluhan sama (${t}), satuan ${u}+${10 - u}=10: depan ${t}×${t + 1}=${t * (t + 1)}, belakang ${u}×${10 - u}=${String(u * (10 - u)).padStart(2, '0')}` }; }
    },
    persen: {
      label: 'Persen',
      make() {
        const p = pick([5, 10, 12.5, 15, 20, 25, 30, 40, 60, 75]), n = 40 * rand(1, 25);
        return { q: `${String(p).replace('.', ',')}% dari ${n}`, a: p * n / 100, hint: p === 12.5 ? '12,5% = 1/8 → bagi 8' : p === 25 ? '25% = 1/4 → bagi 4' : p === 75 ? '75% = 3/4' : p === 5 ? '5% = 10% dibagi 2' : p === 15 ? '15% = 10% + setengahnya' : `${p}% = ${p / 10} × 10%` };
      }
    },
    pecahan: {
      label: 'Pecahan → %',
      make() { const [a, b] = pick(FRACS); const v = Math.round(a / b * 10000) / 100; return { q: `${a}/${b} = …%`, a: v, tol: 0.06, hint: `${a}/${b} = ${String(v).replace('.', ',')}% (hafalkan tabelnya di bawah)` }; }
    },
    kali1: {
      label: '2 digit × 1 digit',
      make() { const x = rand(13, 99), y = rand(3, 9); return { q: `${x} × ${y}`, a: x * y, hint: `Pecah: ${Math.floor(x / 10) * 10}×${y} + ${x % 10}×${y} = ${Math.floor(x / 10) * 10 * y} + ${(x % 10) * y}` }; }
    },
    bagi: {
      label: 'Pembagian',
      make() { const b = rand(3, 12), c = rand(11, 99); return { q: `${b * c} ÷ ${b}`, a: c, hint: `Cek dari opsi: ${c} × ${b} = ${b * c}` }; }
    },
    kuadrat: {
      label: 'Kuadrat 11–30',
      make() { const n = rand(11, 30); return { q: `${n}²`, a: n * n, hint: `(a+b)² = a² + 2ab + b² → ${n}² = ${Math.floor(n / 10) * 10}² + 2·${Math.floor(n / 10) * 10}·${n % 10} + ${n % 10}²` }; }
    },
    akar: {
      label: 'Akar kuadrat',
      make() { const n = rand(11, 30); return { q: `√${n * n}`, a: n, hint: `Angka satuan ${n * n % 10} → akar berakhiran ${[[0], [1, 9], [], [], [2, 8], [5], [4, 6], [], [], [3, 7]][n * n % 10].join(' atau ')}; tebak puluhan dari besarnya.` }; }
    },
    pangkat3: {
      label: 'Pangkat 3',
      make() { const n = rand(2, 12); return { q: `${n}³`, a: n * n * n, hint: `Hafalkan: 2³=8, 3³=27, 4³=64, 5³=125, 6³=216, 7³=343, 8³=512, 9³=729, 10³=1000, 11³=1331, 12³=1728` }; }
    }
  };
  GEN.campur = { label: '🎲 Campur semua', make() { const keys = Object.keys(GEN).filter(k => k !== 'campur'); return GEN[pick(keys)].make(); } };

  // ---------- Drill hitung ----------
  const D = { type: 'campur', dur: 60, running: false, cur: null, score: 0, tries: 0, end: 0, timer: null };

  function parseNum(s) { return Number(String(s).trim().replace(/\./g, '').replace(',', '.')); }

  function initDrill() {
    const typeSeg = $('#drillType');
    Object.keys(GEN).forEach(k => {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.val = k; b.textContent = GEN[k].label;
      if (k === D.type) b.classList.add('on');
      b.addEventListener('click', () => { $$('button', typeSeg).forEach(x => x.classList.remove('on')); b.classList.add('on'); D.type = k; showBest(); });
      typeSeg.appendChild(b);
    });
    $$('#drillDur button').forEach(b => {
      if (Number(b.dataset.val) === D.dur) b.classList.add('on');
      b.addEventListener('click', () => { $$('#drillDur button').forEach(x => x.classList.remove('on')); b.classList.add('on'); D.dur = Number(b.dataset.val); showBest(); });
    });
    $('#drillStart').addEventListener('click', startDrill);
    $('#drillInput').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submitDrill(); } });
    $('#drillOk').addEventListener('click', submitDrill);
    $('#drillStop').addEventListener('click', () => { if (D.running) stopDrill(); });
    $('#drillSkip').addEventListener('click', () => { if (D.running) { flash(`Lewati — jawaban ${fmtAns(D.cur.a)}. ${D.cur.hint}`, 'no'); D.tries++; nextDrill(); } });
    showBest();
  }

  function bestKey() { return `${D.type}_${D.dur}`; }
  function showBest() {
    const best = Store.get('drillBest', {})[bestKey()];
    $('#drillBest').textContent = D.dur ? (best ? `Rekor kamu (${GEN[D.type].label}, ${D.dur} dtk): ${best} benar` : 'Belum ada rekor untuk kombinasi ini.') : 'Mode bebas: tanpa batas waktu, cocok untuk memahami trik.';
  }
  function fmtAns(a) { return String(a).replace('.', ','); }

  function startDrill() {
    D.running = true; D.score = 0; D.tries = 0;
    D.end = Date.now() + D.dur * 1000;
    $('#drillArea').classList.remove('hidden');
    $('#drillSetup').classList.add('hidden');
    $('#drillResult').classList.add('hidden');
    flash('', '');
    nextDrill();
    clearInterval(D.timer);
    D.timer = setInterval(() => {
      if (!D.dur) { $('#drillTime').textContent = `✔ ${D.score}/${D.tries}`; return; }
      const left = (D.end - Date.now()) / 1000;
      $('#drillTime').textContent = `⏱ ${fmtTime(left)} · ✔ ${D.score}`;
      if (left <= 0) stopDrill();
    }, 200);
  }

  function nextDrill() {
    D.cur = GEN[D.type].make();
    $('#drillQ').textContent = D.cur.q;
    const inp = $('#drillInput');
    inp.value = ''; inp.focus();
  }

  function submitDrill() {
    if (!D.running) return;
    const v = parseNum($('#drillInput').value);
    if ($('#drillInput').value.trim() === '' || isNaN(v)) return;
    D.tries++;
    const ok = Math.abs(v - D.cur.a) <= (D.cur.tol || 0.0001);
    if (ok) { D.score++; flash('✔ Benar', 'ok'); }
    else flash(`✘ ${D.cur.q} = ${fmtAns(D.cur.a)} — ${D.cur.hint}`, 'no');
    nextDrill();
  }

  function stopDrill() {
    D.running = false;
    clearInterval(D.timer);
    const bests = Store.get('drillBest', {});
    const prev = bests[bestKey()] || 0;
    const rec = D.dur > 0 && D.score > prev;
    if (rec) { bests[bestKey()] = D.score; Store.set('drillBest', bests); }
    const log = Store.get('drillLog', []);
    log.push({ d: new Date().toISOString(), type: D.type, dur: D.dur, score: D.score, tries: D.tries });
    Store.set('drillLog', log.slice(-300));
    $('#drillArea').classList.add('hidden');
    $('#drillSetup').classList.remove('hidden');
    const acc = D.tries ? Math.round(D.score / D.tries * 100) : 0;
    const r = $('#drillResult');
    r.innerHTML = `<div class="callout ${rec ? 'ok' : ''}"><strong>${D.score} benar</strong> dari ${D.tries} percobaan (akurasi ${acc}%). ${rec ? '🏆 Rekor baru!' : D.dur ? `Rekor: ${prev}.` : ''}
      <br><span class="small">Target latihan: akurasi ≥ 90% dulu, baru kejar kecepatan. Ulangi tiap hari 5–10 menit.</span></div>`;
    r.classList.remove('hidden');
    showBest();
  }

  function flash(msg, cls) { const f = $('#drillFlash'); f.textContent = msg; f.className = 'flash ' + cls; }

  // ---------- Generator deret ----------
  const SEQ = [
    function aritmetika() {
      const a = rand(2, 40), d = pick([-7, -6, -5, -4, -3, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13]);
      const s = Array.from({ length: 6 }, (_, i) => a + d * i);
      return { s, next: a + d * 6, why: `Aritmetika: selalu ${d > 0 ? '+' : ''}${d}.` };
    },
    function bertingkat() {
      let v = rand(1, 20), d = rand(1, 6); const dd = rand(1, 4); const s = [v];
      for (let i = 0; i < 6; i++) { v += d; s.push(v); d += dd; }
      const next = s.pop();
      return { s, next, why: `Selisih bertingkat: selisihnya naik ${dd} tiap langkah (selisih: ${s.slice(1).map((x, i) => x - s[i]).join(', ')}, …).` };
    },
    function geometri() {
      const a = rand(1, 6), r = pick([2, 2, 3]); const s = Array.from({ length: 6 }, (_, i) => a * Math.pow(r, i));
      return { s: s.slice(0, 5), next: s[5], why: `Geometri: selalu × ${r}. Ciri: angka "meledak" cepat.` };
    },
    function lompat() {
      const a = rand(1, 15), d1 = rand(2, 6), b = rand(10, 40), d2 = pick([-3, -2, 2, 3, 4, 5]);
      const s = []; for (let i = 0; i < 4; i++) { s.push(a + d1 * i); s.push(b + d2 * i); }
      const next = s.pop();
      return { s, next, why: `Deret lompat (dua deret selang-seling): posisi ganjil +${d1}, posisi genap ${d2 > 0 ? '+' : ''}${d2}.` };
    },
    function fibo() {
      const s = [rand(1, 6), rand(2, 8)]; while (s.length < 7) s.push(s[s.length - 1] + s[s.length - 2]);
      const next = s.pop();
      return { s, next, why: 'Pola Fibonacci: tiap suku = jumlah dua suku sebelumnya.' };
    },
    function kaliTambah() {
      let v = rand(1, 5); const m = pick([2, 3]), c = pick([-1, 1, 2, 3]); const s = [v];
      for (let i = 0; i < 5; i++) { v = v * m + c; s.push(v); }
      const next = s.pop();
      return { s, next, why: `Pola × ${m} lalu ${c > 0 ? '+' : '−'} ${Math.abs(c)}.` };
    },
    function selangOps() {
      let v = rand(2, 10); const a = rand(2, 6), m = pick([2, 3]); const s = [v];
      for (let i = 0; i < 6; i++) { v = i % 2 === 0 ? v + a : v * m; s.push(v); }
      const next = s.pop();
      return { s, next, why: `Operasi bergantian: + ${a}, × ${m}, + ${a}, × ${m}, …` };
    },
    function kuadrat() {
      const st = rand(1, 6), c = pick([-2, -1, 0, 1, 2, 3]); const s = Array.from({ length: 6 }, (_, i) => (st + i) * (st + i) + c);
      return { s: s.slice(0, 5), next: s[5], why: `Bilangan kuadrat ${c === 0 ? '' : (c > 0 ? '+ ' + c : '− ' + Math.abs(c))}: ${st}², ${st + 1}², ${st + 2}², … Ciri: selisihnya bilangan ganjil berurutan.` };
    },
    function huruf() {
      const a = rand(1, 6), d = rand(2, 4); const s = Array.from({ length: 6 }, (_, i) => a + d * i).filter(x => x <= 26);
      if (s.length < 6) return SEQ[0]();
      const L = n => String.fromCharCode(64 + n);
      return { s: s.slice(0, 5).map(L), next: L(s[5]), letter: true, why: `Deret huruf = deret angka: ${s.slice(0, 5).join(', ')} (+${d}) → ${s[5]} = ${L(s[5])}. Hafal patokan E=5, J=10, O=15, T=20, Y=25 ("EJOTY").` };
    }
  ];

  let curSeq = null, seqStreak = 0;
  function newSeq() {
    curSeq = pick(SEQ)();
    $('#seqQ').textContent = curSeq.s.join(', ') + ', …';
    $('#seqInput').value = '';
    $('#seqInput').setAttribute('inputmode', curSeq.letter ? 'text' : 'numeric');
    $('#seqFlash').textContent = ''; $('#seqFlash').className = 'flash';
    $('#seqWhy').classList.add('hidden');
  }
  function checkSeq() {
    const raw = $('#seqInput').value.trim();
    if (!raw) return;
    const ok = curSeq.letter ? raw.toUpperCase() === curSeq.next : parseNum(raw) === curSeq.next;
    seqStreak = ok ? seqStreak + 1 : 0;
    const f = $('#seqFlash');
    f.textContent = ok ? `✔ Benar! Beruntun: ${seqStreak}` : `✘ Jawaban: ${curSeq.next}`;
    f.className = 'flash ' + (ok ? 'ok' : 'no');
    const w = $('#seqWhy'); w.textContent = '💡 ' + curSeq.why; w.classList.remove('hidden');
  }
  function initSeq() {
    $('#seqNew').addEventListener('click', newSeq);
    $('#seqCheck').addEventListener('click', checkSeq);
    $('#seqInput').addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); if ($('#seqWhy').classList.contains('hidden')) checkSeq(); else newSeq(); }
    });
    newSeq();
  }

  document.addEventListener('DOMContentLoaded', () => { initDrill(); initSeq(); });
})();
