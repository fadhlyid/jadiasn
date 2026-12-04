/* Kilat SKD — aplikasi belajar gaya "jalur + kartu + game" */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LET = 'ABCDE';

  /* ================= STORAGE & STATE ================= */
  const P = 'ks_';
  const Store = {
    get(k, d) { try { const v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { /* penuh / mode privat */ } },
    dump() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(P)) o[k.slice(P.length)] = JSON.parse(localStorage.getItem(k)); } return o; },
    load(o) { Object.keys(o).forEach(k => this.set(k, o[k])); },
    wipe() { Object.keys(this.dump()).forEach(k => localStorage.removeItem(P + k)); }
  };
  const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
  const today = () => dayNum();

  function xpLog() { return Store.get('xp', {}); }
  function xpToday() { return xpLog()[today()] || 0; }
  function xpTotal() { return Object.values(xpLog()).reduce((a, b) => a + b, 0); }
  function goal() { return Store.get('goal', 30); }
  function streak() {
    const log = xpLog(); let d = today(); if (!log[d]) d--;
    let n = 0; while (log[d] > 0) { n++; d--; }
    if (n > Store.get('bestStreak', 0)) Store.set('bestStreak', n);
    return n;
  }
  function addXP(n) {
    const log = xpLog(), t = today(), before = log[t] || 0;
    log[t] = before + n; Store.set('xp', log);
    if (before < goal() && log[t] >= goal()) setTimeout(() => { toast('🎯 Target harian tercapai! Streak aman 🔥'); sfx('win'); }, 600);
    topbar();
  }

  /* ================= SUARA & GETAR ================= */
  let AC = null;
  function sfx(kind) {
    if (!Store.get('sound', true)) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      const seq = { ok: [[660, 0], [880, 0.09]], bad: [[220, 0], [170, 0.12]], tick: [[520, 0]], win: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]], flip: [[400, 0]] }[kind] || [];
      seq.forEach(([f, t]) => {
        const o = AC.createOscillator(), g = AC.createGain();
        o.type = kind === 'bad' ? 'square' : 'sine'; o.frequency.value = f;
        const s = AC.currentTime + t;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(kind === 'bad' ? 0.06 : 0.16, s + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.16);
        o.connect(g); g.connect(AC.destination); o.start(s); o.stop(s + 0.18);
      });
    } catch (e) { /* audio tidak tersedia */ }
    if (kind === 'bad' && navigator.vibrate) navigator.vibrate(60);
  }

  /* ================= UI DASAR ================= */
  const view = $('#view');
  let cleanups = [];
  const onCleanup = f => cleanups.push(f);
  function setKeys(fn) { document.addEventListener('keydown', fn); onCleanup(() => document.removeEventListener('keydown', fn)); }
  function every(ms, fn) { const t = setInterval(fn, ms); onCleanup(() => clearInterval(t)); return t; }
  function focusMode(on) { document.body.classList.toggle('focus', on); }
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function toast(msg) {
    const t = $('#toast'); t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2600);
  }
  const MASCOT = mood => `<svg class="mascot ${mood || ''}" viewBox="0 0 100 100" aria-hidden="true">
    <ellipse cx="50" cy="62" rx="38" ry="33" fill="#58cc02"/><ellipse cx="50" cy="70" rx="25" ry="18" fill="#89e219"/>
    <path d="M29 33 L31 19 Q50 12 69 19 L71 33 Q50 28 29 33Z" fill="#2b2b2b" stroke="#6b6b6b" stroke-width="1.5"/><path d="M31 22 Q50 16 69 22" stroke="#444" stroke-width="2" fill="none"/>
    ${mood === 'happy'
      ? '<path d="M30 54 q7 -9 14 0 M56 54 q7 -9 14 0" stroke="#1d3b00" stroke-width="4" fill="none" stroke-linecap="round"/>'
      : '<circle cx="37" cy="52" r="10" fill="#fff"/><circle cx="63" cy="52" r="10" fill="#fff"/><circle cx="39" cy="54" r="5" fill="#1d1d1d"/><circle cx="65" cy="54" r="5" fill="#1d1d1d"/>'}
    <path d="M42 68 q8 8 16 0" stroke="#1d3b00" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M84 30 l-9 14 h6 l-4 12 l11 -17 h-6 l4 -9z" fill="#ffc800" stroke="#e5a000" stroke-width="1"/></svg>`;
  const mascotRow = (html, mood) => `<div class="say">${MASCOT(mood)}<div class="bubble">${html}</div></div>`;

  function topbar() {
    const s = streak(), x = xpToday(), g = goal();
    $('#top').innerHTML = `
      <a href="#/profil" class="chip fire ${xpToday() ? 'on' : ''}" aria-label="Streak">🔥 ${s}</a>
      <a href="#/profil" class="goal" aria-label="Target harian"><span>⚡ ${x}/${g} XP</span><i style="width:${Math.min(100, x / g * 100)}%"></i></a>
      <a href="#/kartu" class="chip due" aria-label="Kartu jatuh tempo">🃏 ${dueCount()}</a>`;
  }
  function tabs(active) {
    $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === active));
    const n = dueCount(); const b = $('#tabs [data-tab=kartu] .badge');
    b.textContent = n > 99 ? '99+' : n; b.hidden = !n;
  }

  /* ================= KARTU (SRS) ================= */
  const IV = [0, 1, 3, 7, 16, 35];
  function allDecks() {
    const done = Store.get('lessons', {});
    const jur = LESSONS.filter(l => done[l.id]).map(l => ({ f: l.icon + ' ' + l.title, b: l.steps.find(s => s.t === 'tip').b, kind: 'jurus' }));
    return (jur.length ? [{ id: 'jurusku', group: 'Jurusku', icon: '🔑', name: 'Jurus yang sudah kamu pelajari', cards: jur }] : []).concat(DECKS);
  }
  const keyOf = (d, c) => d.id + '|' + c.f;
  function dueCount() {
    const srs = Store.get('srs', {}), t = today(); let n = 0;
    allDecks().forEach(d => d.cards.forEach(c => { const r = srs[keyOf(d, c)]; if (r && r.d <= t) n++; }));
    return n;
  }
  function deckStat(d) {
    const srs = Store.get('srs', {}), t = today(); let due = 0, mast = 0, seen = 0;
    d.cards.forEach(c => { const r = srs[keyOf(d, c)]; if (r) { seen++; if (r.d <= t) due++; if (r.b >= 3) mast++; } });
    return { due, mast, seen, total: d.cards.length };
  }
  function grade(k, g) {
    const srs = Store.get('srs', {}), r = srs[k] || { b: 0, d: 0 }, t = today();
    if (g === 0) { r.b = 0; r.d = t; } else if (g === 1) { r.d = t + 1; } else { r.b = Math.min(r.b + 1, 5); r.d = t + IV[r.b]; }
    srs[k] = r; Store.set('srs', srs);
  }
  function buildSession(id) {
    const decks = allDecks(), srs = Store.get('srs', {}), t = today();
    const src = id === 'harian' ? decks : decks.filter(d => d.id === id);
    const pool = src.flatMap(d => d.cards.map(c => ({ d, c, k: keyOf(d, c) })));
    const due = [], fresh = [];
    pool.forEach(x => { const r = srs[x.k]; if (!r) fresh.push(x); else if (r.d <= t) due.push(x); });
    let q = shuffle(due).slice(0, 20);
    if (q.length < 20) q = q.concat((id === 'harian' ? shuffle(fresh) : fresh).slice(0, Math.min(10, 20 - q.length)));
    if (!q.length && id !== 'harian') q = shuffle(pool).slice(0, 15);
    return shuffle(q);
  }

  /* ================= LAYAR: JALUR BELAJAR ================= */
  const SPEED = { kilat: '⚡ kilat', sedang: '🟡 sedang', lama: '🐢 tunda dulu', akhir: '🎲 putaran akhir' };
  function viewPath() {
    focusMode(false); tabs('belajar');
    const prog = Store.get('lessons', {});
    const next = LESSONS.find(l => !prog[l.id]);
    const due = dueCount();
    const OFF = [0, 52, 78, 52, 0, -52, -78, -52];
    let h = '';
    if (due) h += `<a class="banner-due" href="#/kartu/harian"><span>🃏</span><div><b>${due} kartu menunggu diulang</b><small>5 menit sekarang = hafal di hari H</small></div><i>›</i></a>`;
    UNITS.forEach(u => {
      const ls = LESSONS.filter(l => l.unit === u.id);
      const doneN = ls.filter(l => prog[l.id]).length;
      h += `<section class="unit c-${u.color}"><div class="ubanner"><div><b>${u.title}</b><span>${u.sub}</span></div><small>${doneN}/${ls.length}</small></div>${u.strat ? `<div class="ustrat">${u.strat}</div>` : ''}<div class="nodes">`;
      ls.forEach((l, i) => {
        const p = prog[l.id], isNext = next && next.id === l.id;
        const stars = p ? '★★★'.slice(0, p.s) + '☆☆☆'.slice(0, 3 - p.s) : '';
        h += `<div class="node-wrap" style="--x:${OFF[i % OFF.length]}px">
          ${isNext ? '<div class="start-tag">MULAI</div>' : ''}
          <a href="#/lesson/${l.id}" class="node ${p ? 'done' : ''} ${p && p.s === 3 ? 'gold' : ''} ${isNext ? 'next' : ''}" aria-label="${esc(l.title)}"><span>${l.icon}</span></a>
          <div class="node-label">${esc(l.title)}${l.speed ? `<span class="spd ${l.speed}">${SPEED[l.speed]}</span>` : ''}${stars ? `<em>${stars}</em>` : ''}</div></div>`;
      });
      h += '</div></section>';
    });
    h += `<div class="path-end">${MASCOT('happy')}<p>Semua jurus selesai? Ulangi node yang belum ★★★ dan rajin buka tab <b>Kartu</b>.</p></div>`;
    view.innerHTML = `<div class="path">${h}</div>`;
    const n = $('.node.next');
    if (n && Store.get('lessons', null)) n.scrollIntoView({ block: 'center' });
  }

  /* ================= LAYAR: PELAJARAN ================= */
  function viewLesson(id) {
    const L = LESSONS.find(l => l.id === id);
    if (!L) return go('#/');
    focusMode(true);
    const soal = L.soal;
    const S = { i: 0, mistakes: 0, marks: [], struck: new Set(), whys: {}, shown: false, t0: Date.now() };
    const words = soal ? [...soal.q.matchAll(/\S+/g)].map(m => ({ s: m.index, e: m.index + m[0].length })) : [];
    let st;
    view.innerHTML = `<div class="lesson">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar"><i></i></div><span class="l-icon">${L.icon}</span></div>
      <div class="l-body" id="lb"></div><div class="l-foot" id="lf"></div></div>`;
    $('.x', view).onclick = () => { if (S.i === 0 || confirm('Keluar dari pelajaran ini?')) go('#/'); };

    const step = () => L.steps[S.i];
    const isCustom = s => s.t === 'pick' && s.q;
    function textOf(o) { return o === 'q' ? soal.q : soal.opts[o]; }
    function resolve(list) {
      const cnt = {}, out = [];
      list.forEach(([o, txt, c]) => {
        const k = o + '|' + txt, nth = cnt[k] = (cnt[k] || 0) + 1, t = textOf(o);
        let pos = -1; for (let n = 0; n < nth; n++) { pos = t.indexOf(txt, pos + 1); if (pos < 0) break; }
        if (pos < 0) { console.warn('tanda tidak ketemu', L.id, txt); return; }
        out.push({ o, s: pos, e: pos + txt.length, c });
      });
      return out;
    }
    function rich(text, o, tap) {
      const ms = S.marks.filter(m => m.o === o);
      const ws = o === 'q' ? words : [...text.matchAll(/\S+/g)].map(m => ({ s: m.index, e: m.index + m[0].length }));
      const cuts = new Set([0, text.length]);
      ws.forEach(w => { cuts.add(w.s); cuts.add(w.e); });
      ms.forEach(m => { cuts.add(m.s); cuts.add(m.e); });
      const pts = [...cuts].sort((a, b) => a - b);
      const segs = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        let m = null; ms.forEach(x => { if (x.s <= a && x.e >= b) m = x; });
        const wi = tap ? ws.findIndex(w => w.s <= a && w.e >= b) : -1;
        const last = segs[segs.length - 1];
        // gabungkan potongan berurutan dengan tanda yang sama → satu stabilo utuh
        if (last && last.m === m && wi < 0 && last.wi < 0) last.t += text.slice(a, b);
        else segs.push({ t: text.slice(a, b), m, wi });
      }
      return segs.map(({ t, m, wi }) => {
        const cls = ((m ? 'mk mk-' + m.c + (m.fresh ? ' fresh' : '') : '') + (wi >= 0 ? ' tw' : '')).trim();
        return cls ? `<span class="${cls}"${wi >= 0 ? ` data-w="${wi}"` : ''}>${esc(t)}</span>` : esc(t);
      }).join('');
    }
    function optBody(o, i) { return soal.optsHtml ? FIGS[o] : rich(o, i, false); }

    function start() {
      const s = step();
      st = { done: false, wrong: 0, sel: null, checked: false, ok: false, note: '', targets: [], found: new Set(), bad: new Set() };
      if (soal && !(s.t === 'say' || s.t === 'tip' || (isCustom(s) && !s.withSoal))) S.shown = true;
      if (s.t === 'show') { resolve(s.marks).forEach(m => { m.fresh = true; S.marks.push(m); }); st.done = true; }
      if (s.t === 'tap') st.targets = resolve(s.targets.map(t => ['q', t, s.c || 'kw']));
      if (s.t === 'elim') st.bad = new Set(s.bad.filter(i => !S.struck.has(i)));
      if (s.t === 'say' || s.t === 'tip') st.done = true;
      paint();
      $('#lb').scrollTop = 0; window.scrollTo(0, 0);
    }

    function paint() {
      const s = step(), lb = $('#lb');
      $('.pbar i', view).style.width = (S.i / L.steps.length * 100) + '%';
      let h = '';
      if (s.t === 'tip') {
        h = `<div class="tipcard"><div class="tip-h">🔑 JURUS KILAT</div><div class="tip-b">${s.b}</div><div class="tip-f">Otomatis masuk dek kartu <b>Jurusku</b> setelah pelajaran selesai.</div></div>`;
      } else {
        let b = s.b || (isCustom(s) ? 'Pilih jawaban yang tepat.' : '');
        if (s.t === 'tap') b += `<div class="count">${st.found.size}/${st.targets.length} ditemukan</div>`;
        if (s.t === 'elim') b += `<div class="count">${s.bad.length - st.bad.size}/${s.bad.length} dicoret</div>`;
        if (st.note) b += `<div class="note">${st.note}</div>`;
        h = mascotRow(b);
        if (soal && S.shown && !(isCustom(s) && !s.withSoal)) h += soalHTML(s);
        if (isCustom(s)) h += `<div class="qcard"><div class="qq">${s.q}</div><div class="opts">${s.opts.map((o, i) => optBtn(i, o, st.sel === i, false)).join('')}</div></div>`;
      }
      lb.innerHTML = h;
      S.marks.forEach(m => { m.fresh = false; });

      // tombol bawah
      const f = $('#lf');
      if (st.checked) {
        f.innerHTML = `<div class="sheet ${st.ok ? 'ok' : 'bad'}"><div class="sh-h">${st.ok ? '✅ Mantap!' : '❌ Kurang tepat'}</div>
          ${st.ok ? '' : `<div class="sh-a">Jawaban: <b>${answerText(s)}</b></div>`}<div class="sh-b">${s.why || ''}</div>
          <button class="btn big ${st.ok ? 'green' : 'red'}" id="cta">LANJUT</button></div>`;
      } else {
        const label = s.t === 'pick' ? 'PERIKSA' : 'LANJUT';
        const dis = s.t === 'pick' ? st.sel === null : !st.done;
        const hint = (s.t === 'tap' || s.t === 'elim') && !st.done && st.wrong >= 2 ? '<button class="btn ghost" id="hint">💡 Tunjukkan</button>' : '';
        f.innerHTML = `<div class="foot-row">${hint}<button class="btn big green" id="cta" ${dis ? 'disabled' : ''}>${label}</button></div>`;
      }
      bind();
    }
    function answerText(s) {
      if (isCustom(s)) return esc(s.opts[s.ans]);
      return LET[s.ans] + (soal.optsHtml ? '' : '. ' + esc(soal.opts[s.ans]));
    }
    function optBtn(i, body, sel, struck, extra) {
      const s = step();
      let cls = 'opt';
      if (struck) cls += ' struck';
      if (sel) cls += ' sel';
      if (st.checked && s.t === 'pick') { if (i === s.ans) cls += ' right'; else if (sel) cls += ' wrong'; }
      return `<button class="${cls}" data-i="${i}"><span class="ol">${LET[i]}</span><span class="ot"><span class="otx">${body}</span>${extra || ''}</span></button>`;
    }
    function soalHTML(s) {
      const tap = s.t === 'tap';
      const live = s.t === 'elim' || (s.t === 'pick' && !isCustom(s));
      const reveal = st.checked && soal.scores && s.t === 'pick' && !isCustom(s);
      const fig = soal.qhtml ? FIGS[soal.qhtml] : '';
      return `<div class="soal ${tap ? 'tapping' : ''} ${live ? 'live' : ''} ${reveal ? 'scored' : ''}">
        <div class="qtext">${fig}${rich(soal.q, 'q', tap)}</div>
        <div class="opts ${soal.optsHtml ? 'figs' : ''}">${soal.opts.map((o, i) => {
          const extra = (S.struck.has(i) && S.whys[i] ? `<span class="why">✗ ${esc(S.whys[i])}</span>` : '') +
            (reveal ? `<b class="score s${soal.scores[i]}">${soal.scores[i]}</b>` : '');
          return optBtn(i, optBody(o, i), live && st.sel === i, S.struck.has(i), extra);
        }).join('')}</div></div>`;
    }
    function bind() {
      const s = step();
      $$('.soal [data-w]', view).forEach(el => el.onclick = () => onTap(+el.dataset.w));
      if (s.t === 'elim') $$('.soal .opt', view).forEach(el => el.onclick = () => onElim(+el.dataset.i));
      if (s.t === 'pick') $$((isCustom(s) ? '.qcard' : '.soal') + ' .opt', view).forEach(el => el.onclick = () => onSel(+el.dataset.i));
      $('#cta').onclick = onCta;
      const hb = $('#hint'); if (hb) hb.onclick = onHint;
    }
    function onTap(w) {
      if (st.done) return;
      const W = words[w];
      const ti = st.targets.findIndex((t, i) => !st.found.has(i) && t.s < W.e && t.e > W.s);
      if (ti >= 0) {
        st.found.add(ti); const m = Object.assign({}, st.targets[ti], { fresh: true }); S.marks.push(m);
        if (st.found.size === st.targets.length) { st.done = true; st.note = '✓ Semua ketemu!'; sfx('ok'); } else { st.note = ''; sfx('tick'); }
        paint();
      } else if (!st.targets.some((t, i) => st.found.has(i) && t.s < W.e && t.e > W.s)) {
        st.wrong++; st.note = 'Bukan itu — cari kata yang benar-benar inti.'; sfx('bad'); paint();
        $$(`[data-w="${w}"]`, view).forEach(el => el.classList.add('miss'));
      }
    }
    function onElim(i) {
      if (S.struck.has(i) || st.done) return;
      const s = step();
      if (st.bad.has(i)) {
        S.struck.add(i); S.whys[i] = (s.why && s.why[i]) || ''; st.bad.delete(i); st.note = '';
        if (!st.bad.size) { st.done = true; st.note = '✓ Bersih! Sisa opsi makin sedikit.'; sfx('ok'); } else sfx('tick');
        paint();
      } else {
        if (!st.wrong) S.mistakes++;
        st.wrong++; st.note = 'Opsi <b>' + LET[i] + '</b> masih kuat — jangan dicoret.'; sfx('bad'); paint();
        const el = $(`.soal .opt[data-i="${i}"]`, view); if (el) el.classList.add('shake');
      }
    }
    function onSel(i) {
      if (st.checked || S.struck.has(i) && !isCustom(step())) return;
      st.sel = i; sfx('tick'); paint();
    }
    function onHint() {
      const s = step();
      if (s.t === 'tap') st.targets.forEach((t, i) => { if (!st.found.has(i)) { st.found.add(i); S.marks.push(Object.assign({}, t, { fresh: true })); } });
      if (s.t === 'elim') st.bad.forEach(i => { S.struck.add(i); S.whys[i] = (s.why && s.why[i]) || ''; });
      st.bad.clear(); st.done = true; st.note = 'Perhatikan polanya, lalu lanjut.'; paint();
    }
    function onCta() {
      const s = step();
      if (s.t === 'pick' && !st.checked) {
        if (st.sel === null) return;
        st.checked = true; st.ok = st.sel === s.ans;
        if (!st.ok) S.mistakes++;
        sfx(st.ok ? 'ok' : 'bad'); paint(); return;
      }
      if (!st.done && !st.checked) return;
      S.i++;
      if (S.i >= L.steps.length) finish(); else start();
    }
    setKeys(e => {
      if (e.key === 'Enter') { const c = $('#cta'); if (c && !c.disabled) { e.preventDefault(); c.click(); } }
      const n = '12345'.indexOf(e.key);
      if (n >= 0) { const s = step(); if (s.t === 'pick') onSel(n); else if (s.t === 'elim') onElim(n); }
    });

    function finish() {
      const stars = S.mistakes === 0 ? 3 : S.mistakes <= 2 ? 2 : 1;
      const xp = 10 + (stars === 3 ? 5 : 0);
      const prog = Store.get('lessons', {}), first = !prog[L.id];
      prog[L.id] = { s: Math.max(prog[L.id] ? prog[L.id].s : 0, stars), n: (prog[L.id] ? prog[L.id].n : 0) + 1 };
      Store.set('lessons', prog);
      addXP(xp); sfx('win');
      const secs = Math.round((Date.now() - S.t0) / 1000);
      view.innerHTML = `<div class="finish">
        <div class="confetti">${'🎉✨⚡⭐🎊'.repeat(3).split('').map((c, i) => `<i style="--d:${i * 0.07}s;--x:${(i * 37) % 100}%">${c}</i>`).join('')}</div>
        ${MASCOT('happy')}
        <h1>${stars === 3 ? 'Sempurna!' : 'Jurus dikuasai!'}</h1>
        <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}" style="--d:${i * 0.15}s">★</span>`).join('')}</div>
        <div class="tiles">
          <div class="tile y"><small>XP</small><b>+${xp}</b></div>
          <div class="tile g"><small>SALAH</small><b>${S.mistakes}</b></div>
          <div class="tile b"><small>WAKTU</small><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</b></div>
        </div>
        ${first ? '<p class="muted">🔑 Jurus ini sudah masuk dek <b>Jurusku</b> di tab Kartu.</p>' : ''}
        <div class="finish-btns"><button class="btn big green" id="fNext">LANJUT</button><button class="btn ghost" id="fAgain">ULANGI</button></div></div>`;
      $('#fNext').onclick = () => go('#/');
      $('#fAgain').onclick = () => { cleanups.forEach(f => f()); cleanups = []; viewLesson(L.id); };
    }
    start();
  }

  /* ================= LAYAR: DEK KARTU ================= */
  function viewDecks() {
    focusMode(false); tabs('kartu');
    const decks = allDecks(), due = dueCount();
    const groups = [...new Set(decks.map(d => d.group))];
    let h = `<h2 class="h">Kartu Hafalan</h2>
      <a class="btn big green block" href="#/kartu/harian">${due ? `ULANGI ${due} KARTU HARI INI` : 'MULAI KARTU HARI INI'}</a>
      <p class="muted center small">Ketuk kartu untuk membalik → nilai dirimu jujur. Kartu yang lupa muncul lagi besok, yang hafal muncul makin jarang.</p>`;
    groups.forEach(g => {
      h += `<h3 class="gh">${esc(g)}</h3><div class="decks">`;
      decks.filter(d => d.group === g).forEach(d => {
        const s = deckStat(d);
        h += `<a class="deck" href="#/kartu/${d.id}"><span class="di">${d.icon}</span><div class="dm"><b>${esc(d.name)}</b>
          <small>${s.mast}/${s.total} hafal${s.due ? ` · <em>${s.due} jatuh tempo</em>` : ''}</small>
          <div class="mini"><i style="width:${s.mast / s.total * 100}%"></i><i class="seen" style="width:${(s.seen - s.mast) / s.total * 100}%"></i></div></div><span class="chev">›</span></a>`;
      });
      h += '</div>';
    });
    view.innerHTML = `<div class="page">${h}</div>`;
  }

  function viewReview(id) {
    const decks = allDecks();
    const deck = id === 'harian' ? { name: 'Kartu hari ini' } : decks.find(d => d.id === id);
    if (!deck) return go('#/kartu');
    focusMode(true);
    const q = buildSession(id);
    if (!q.length) {
      view.innerHTML = `<div class="finish">${MASCOT('happy')}<h1>Semua beres!</h1><p class="muted">Tidak ada kartu jatuh tempo. Coba buka dek tertentu atau main game di tab Main.</p><div class="finish-btns"><a class="btn big green" href="#/kartu">KEMBALI</a></div></div>`;
      return;
    }
    let i = 0, flipped = false, done = 0, ok = 0, mode = 'flip';
    const total = q.length;
    view.innerHTML = `<div class="review">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar"><i></i></div><span class="l-icon">${esc(String(total))}</span></div>
      <div class="r-body"><div class="fc" id="fc" tabindex="0"><div class="fc-in"><div class="fc-front"></div><div class="fc-back"></div></div></div></div>
      <div class="l-foot" id="rf"></div></div>`;
    $('.x', view).onclick = () => go('#/kartu');
    const PROMPT = { TKP: 'Opsi dengan kata ini dapat skor berapa?', 'TWK nilai': 'Opsi dengan kata ini dapat skor berapa?', Jurusku: 'Apa jurusnya?' };
    // kartu keyword: dua pilihan [kiri = buruk, kanan = baik], urutan sama dengan game
    const CHOICE = { TKP: ['❌ SKOR 1–2', '✅ SKOR 5'], 'TWK nilai': ['❌ SKOR 0', '✅ SKOR 5'] };
    const isChoice = it => !!CHOICE[it.d.group] && (it.c.kind === 'good' || it.c.kind === 'bad');
    function show() {
      const it = q[i]; flipped = false; mode = 'flip';
      $('.pbar i', view).style.width = (done / (done + q.length - i) * 100) + '%';
      $('.l-icon', view).textContent = (q.length - i);
      const fc = $('#fc'); fc.classList.remove('flip'); fc.className = 'fc ' + (it.c.kind || '') + (isChoice(it) ? ' choice' : '');
      const head = `<small>${it.d.icon} ${esc(it.d.name)}</small><div class="fc-t">${esc(it.c.f)}</div>`;
      if (isChoice(it)) {
        const [no, yes] = CHOICE[it.d.group];
        $('.fc-front', fc).innerHTML = head + `<div class="fc-p">${PROMPT[it.d.group]}</div>
          <div class="fc-choice"><button class="btn red" data-c="0">${no}</button><button class="btn green" data-c="1">${yes}</button></div>`;
        $$('.fc-choice [data-c]', fc).forEach(b => b.onclick = e => { e.stopPropagation(); choose(b.dataset.c === '1'); });
        $('#rf').innerHTML = `<div class="foot-row"><button class="btn ghost big" id="flip">Belum tahu — lihat jawaban</button></div>`;
        $('#flip').onclick = () => reveal(null);
      } else {
        $('.fc-front', fc).innerHTML = head + `${PROMPT[it.d.group] ? `<div class="fc-p">${PROMPT[it.d.group]}</div>` : ''}<span class="fc-hint">ketuk untuk membalik</span>`;
        $('#rf').innerHTML = `<div class="foot-row"><button class="btn big blue" id="flip">LIHAT JAWABAN</button></div>`;
        $('#flip').onclick = flip;
      }
      $('.fc-back', fc).innerHTML = `<small>${esc(it.c.f)}</small><div class="fc-a">${it.c.b}</div>`;
    }
    function choose(good) {
      if (flipped) return;
      reveal((q[i].c.kind === 'good') === good);
    }
    // right: true = tebakan benar, false = salah, null = belum tahu
    function reveal(right) {
      if (flipped) return; flipped = true;
      const it = q[i], back = $('.fc-back');
      const res = right === true ? '<div class="fc-res ok">✓ Benar!</div>' : right === false ? '<div class="fc-res no">✗ Kurang tepat</div>' : '<div class="fc-res">Jawabannya:</div>';
      back.insertAdjacentHTML('afterbegin', res);
      $('#fc').classList.add('flip');
      sfx(right === true ? 'ok' : right === false ? 'bad' : 'flip');
      if (right) {
        mode = 'right';
        $('#rf').innerHTML = `<div class="grade two"><button class="btn orange" data-g="1">Masih ragu<small>muncul besok</small></button><button class="btn green" data-g="2">Yakin hafal<small>muncul nanti</small></button></div>`;
        $$('#rf [data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
      } else {
        mode = 'wrong';
        $('#rf').innerHTML = `<div class="foot-row"><button class="btn big red" id="nx">LANJUT<small>kartu ini diulang lagi</small></button></div>`;
        $('#nx').onclick = () => rate(0, true);
      }
    }
    function flip() {
      if (flipped) return; flipped = true; sfx('flip'); mode = 'grade';
      $('#fc').classList.add('flip');
      $('#rf').innerHTML = `<div class="grade"><button class="btn red" data-g="0">Lupa<small>ulang lagi</small></button><button class="btn orange" data-g="1">Ragu<small>besok</small></button><button class="btn green" data-g="2">Hafal<small>nanti</small></button></div>`;
      $$('#rf [data-g]').forEach(b => b.onclick = () => rate(+b.dataset.g));
    }
    function rate(g, quiet) {
      const it = q[i]; grade(it.k, g); done++;
      if (g === 0) { if (!quiet) sfx('bad'); it.rep = (it.rep || 0) + 1; if (it.rep <= 2) q.splice(Math.min(i + 4, q.length), 0, it); }
      else { ok++; sfx(g === 2 ? 'ok' : 'tick'); }
      i++;
      if (i >= q.length) end(); else show();
    }
    function end() {
      const xp = Math.min(20, ok);
      if (xp) addXP(xp);
      sfx('win');
      view.innerHTML = `<div class="finish">${MASCOT('happy')}<h1>Sesi kartu selesai!</h1>
        <div class="tiles"><div class="tile y"><small>XP</small><b>+${xp}</b></div><div class="tile g"><small>KARTU</small><b>${total}</b></div><div class="tile b"><small>JATUH TEMPO</small><b>${dueCount()}</b></div></div>
        <p class="muted">Kartu “Lupa” akan muncul lagi hari ini, “Ragu” besok, “Hafal” makin jarang.</p>
        <div class="finish-btns"><a class="btn big green" href="#/kartu">LANJUT</a><button class="btn ghost" id="more">SESI LAGI</button></div></div>`;
      $('#more').onclick = () => { cleanups.forEach(f => f()); cleanups = []; viewReview(id); };
    }
    $('#fc').onclick = () => { if (!isChoice(q[i])) flip(); };
    setKeys(e => {
      const it = q[i]; if (!it) return;
      if (!flipped) {
        if (isChoice(it)) { if (e.key === 'ArrowLeft') choose(false); if (e.key === 'ArrowRight') choose(true); }
        else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); }
        return;
      }
      if (mode === 'grade' && '123'.includes(e.key)) rate(+e.key - 1);
      if (mode === 'right' && '23'.includes(e.key)) rate(+e.key - 1);
      if (mode === 'wrong' && e.key === 'Enter') { e.preventDefault(); rate(0, true); }
    });
    show();
  }

  /* ================= LAYAR: KAMUS ================= */
  let kamusTab = 'tkp';
  function viewKamus() {
    focusMode(false); tabs('kamus');
    view.innerHTML = `<div class="page"><h2 class="h">Kamus Keyword</h2>
      <div class="seg" id="kseg"><button data-k="tkp">TKP</button><button data-k="twk">TWK</button></div>
      <input class="search" id="ks" type="search" placeholder="Cari kata… (mis. menunggu, lapor)" autocomplete="off">
      <div class="legend" id="klegend"></div>
      <div id="klist"></div></div>`;
    function draw() {
      $$('#kseg button').forEach(b => b.classList.toggle('on', b.dataset.k === kamusTab));
      $('#klegend').innerHTML = kamusTab === 'tkp' ? '<span class="kchip good">skor 5</span><span class="kchip bad">skor 1–2 (hindari)</span>' : '<span class="kchip good">skor 5 (benar)</span><span class="kchip bad">skor 0 (jebakan)</span>';
      const term = $('#ks').value.trim().toLowerCase();
      const hit = w => !term || w.toLowerCase().includes(term);
      const rules = term ? '' : `<div class="kcard rules-card"><div class="kh"><span>⚖️</span><b>Aturan penentu — saat 2 opsi sama-sama baik</b></div>
        <ol class="rules">${DUEL_RULES[kamusTab].map(r => `<li><b>${r[0]}</b> — ${r[1]}</li>`).join('')}</ol>
        <a class="btn ${kamusTab === 'tkp' ? 'green' : 'red'} block" href="#/main/duel/${kamusTab}">LATIH DI DUEL OPSI</a></div>`;
      $('#klist').innerHTML = rules + KEYWORDS[kamusTab].map(a => {
        const g = a.good.filter(hit), b = a.bad.filter(hit);
        if (term && !g.length && !b.length) return '';
        return `<div class="kcard"><div class="kh"><span>${a.icon}</span><b>${esc(a.name)}</b></div><p class="kn">${esc(a.note)}</p>
          <div class="kcols"><div>${g.map(w => `<span class="kchip good">${esc(w)}</span>`).join('')}</div><div>${b.map(w => `<span class="kchip bad">${esc(w)}</span>`).join('')}</div></div></div>`;
      }).join('') || '<p class="muted center">Tidak ada yang cocok.</p>';
    }
    $$('#kseg button').forEach(b => b.onclick = () => { kamusTab = b.dataset.k; draw(); });
    $('#ks').oninput = draw;
    draw();
  }

  /* ================= LAYAR: GAME ================= */
  const KMODE = {
    tkp: { name: 'TKP · Skor 5 atau Skor 1–2?', short: 'TKP', yes: '✅ SKOR 5', no: '❌ SKOR 1–2', color: 'green', icon: '⚖️' },
    twk: { name: 'TWK · Skor 5 atau Skor 0?', short: 'TWK', yes: '✅ SKOR 5', no: '❌ SKOR 0', color: 'red', icon: '🛡️' },
    mix: { name: 'Campur TKP + TWK', short: 'Campur', yes: '✅ SKOR 5', no: '❌ SKOR RENDAH', color: 'purple', icon: '🎲' }
  };
  const kwKey = (s, w) => s + '|' + w;
  function rawanCount(mode) {
    const miss = Store.get('miss', {});
    return Object.keys(miss).filter(k => miss[k] > 0 && (mode === 'mix' || k.startsWith(mode + '|'))).length;
  }
  function viewGames() {
    focusMode(false); tabs('main');
    const b = Store.get('best', {});
    const hb = Object.keys(GEN).map(k => b['h_' + k] || 0);
    const card = m => `<a class="game c-${KMODE[m].color}" href="#/main/kata/${m}"><span class="gi">${KMODE[m].icon}</span><div><b>${KMODE[m].name}</b>
      <small>${m === 'tkp' ? `60 detik, keyword ${KEYWORDS.tkp.length} aspek TKP.` : m === 'twk' ? `60 detik, keyword ${KEYWORDS.twk.length} nilai TWK (integritas, nasionalisme, demokrasi, dll).` : 'Semua keyword diacak.'}${rawanCount(m) ? ` <b>${rawanCount(m)} kata rawan</b> akan muncul lebih sering.` : ''}</small>
      <em>Rekor: ${b['kata_' + m] || 0}</em></div></a>`;
    view.innerHTML = `<div class="page"><h2 class="h">Main Kilat</h2>
      <h3 class="gh">⭐ Simulasi seperti ujian (5 opsi)</h3>
      ${['tkp', 'twk'].map(m => `<a class="game simcard c-${m === 'tkp' ? 'green' : 'red'}" href="#/main/sim/${m}"><span class="gi">🎯</span><div><b>Simulasi 5 Opsi · ${m.toUpperCase()}</b>
        <small>${m === 'tkp' ? 'Skor 1–5 per opsi, seperti TKP asli.' : 'Satu jawaban benar, sisanya jebakan.'} Batas 15 detik per soal.</small>
        <em>${simBestText(m, 15) ? 'Rekor 15 dtk: ' + simBestText(m, 15) : SIMS[m].length + ' soal'}</em></div></a>`).join('')}
      <h3 class="gh">⚔️ Latih aturan penentu (2 opsi mirip)</h3>
      ${['tkp', 'twk'].map(m => `<a class="game duelcard c-${m === 'tkp' ? 'green' : 'red'}" href="#/main/duel/${m}"><span class="gi">⚔️</span><div><b>Duel Opsi · ${m.toUpperCase()}</b>
        <small>Dua opsi yang sama-sama terdengar baik — pilih yang skornya lebih tinggi sebelum waktu habis.${duelRawan(m) ? ` <b>${duelRawan(m)} duel rawan.</b>` : ''}</small>
        <em>${duelBestText(m, 5) ? 'Rekor 5 dtk: ' + duelBestText(m, 5) : DUELS.filter(d => d.s === m).length + ' duel'}</em></div></a>`).join('')}
      <h3 class="gh">Latih keyword</h3>${card('tkp')}${card('twk')}
      <h3 class="gh">Latih hitung</h3>
      <a class="game c-blue" href="#/main/hitung"><span class="gi">🧮</span><div><b>Hitung Kilat</b><small>× 11, kuadrat, persen, pecahan, deret — pakai keypad besar.</small><em>Rekor terbaik: ${Math.max(0, ...hb)}</em></div></a>
      <p class="muted center small">Main 2–3 ronde tiap hari. Targetnya refleks: lihat keyword → langsung tahu skornya.</p></div>`;
  }

  function countdown(el, then) {
    let n = 3; el.innerHTML = `<div class="cd">${n}</div>`;
    const t = setInterval(() => { n--; if (n <= 0) { clearInterval(t); then(); } else { el.innerHTML = `<div class="cd">${n}</div>`; sfx('tick'); } }, 600);
    onCleanup(() => clearInterval(t)); sfx('tick');
  }

  const kataAspek = { tkp: 'all', twk: 'all', mix: 'all' };
  function gameKata(mode) {
    mode = KMODE[mode] ? mode : 'mix';
    const M = KMODE[mode];
    focusMode(true);
    const sides = mode === 'mix' ? ['tkp', 'twk'] : [mode];
    const aspects = sides.flatMap(s => KEYWORDS[s].map(a => ({ s, a })));
    let q = [], i = 0, score = 0, combo = 0, right = 0, tries = 0, end = 0, running = false, base = [];
    const wrong = [];
    view.innerHTML = `<div class="game-play">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar time"><i></i></div><span class="l-icon" id="gs">0</span></div>
      <div class="g-body" id="gb"></div><div class="l-foot" id="gf"></div></div>`;
    $('.x', view).onclick = () => go('#/main');
    const gb = $('#gb');
    function buildPool() {
      const sel = kataAspek[mode];
      base = [];
      aspects.forEach(({ s, a }) => {
        if (sel !== 'all' && sel !== s + ':' + a.id) return;
        a.good.forEach(w => base.push({ w, g: true, a: a.name, note: a.note, s }));
        a.bad.forEach(w => base.push({ w, g: false, a: a.name, note: a.note, s }));
      });
    }
    function deal() {
      // kata yang sering salah dimasukkan beberapa kali → muncul lebih sering
      const miss = Store.get('miss', {});
      const deck = [];
      base.forEach(it => { const n = Math.min(3, miss[kwKey(it.s, it.w)] || 0); for (let k = 0; k <= n; k++) deck.push(it); });
      q = shuffle(deck);
      for (let k = 1; k < q.length; k++) if (q[k] === q[k - 1]) { const j = (k + 2) % q.length; [q[k], q[j]] = [q[j], q[k]]; }
      i = 0;
    }
    function setup() {
      buildPool();
      const sel = kataAspek[mode], rawan = rawanCount(mode);
      gb.innerHTML = mascotRow(`Keyword muncul → putuskan: <b>${M.yes.slice(2)}</b> atau <b>${M.no.slice(2)}</b>?${mode === 'twk' ? ' (TWK: hanya 1 jawaban benar = 5, sisanya 0.)' : ' (TKP: keyword buruk menjatuhkan opsi ke skor 1–2.)'} Benar beruntun = combo ×2, ×3…` +
          (rawan ? `<div class="note">🎯 ${rawan} kata yang pernah salah akan muncul lebih sering.</div>` : '')) +
        `<h3 class="gh">Fokus aspek</h3><div class="chips">
          <button class="chipbtn ${sel === 'all' ? 'on' : ''}" data-a="all">Semua<small>${mode === 'mix' ? 'TKP + TWK' : M.short}</small></button>
          ${aspects.map(({ s, a }) => `<button class="chipbtn ${sel === s + ':' + a.id ? 'on' : ''}" data-a="${s}:${a.id}">${a.icon} ${esc(a.name)}<small>${mode === 'mix' ? s.toUpperCase() : ''}</small></button>`).join('')}
        </div><p class="muted small center">Rekor hanya dicatat untuk mode “Semua”.</p>`;
      $$('.chipbtn', gb).forEach(b => b.onclick = () => { kataAspek[mode] = b.dataset.a; setup(); });
      $('#gf').innerHTML = `<div class="foot-row"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="go">MULAI 60 DETIK</button></div>`;
      $('#go').onclick = () => { $('#gf').innerHTML = ''; deal(); countdown(gb, begin); };
    }
    function begin() {
      running = true; end = Date.now() + 60000;
      $('#gf').innerHTML = `<div class="ab ${mode === 'mix' ? 'two' : ''}"><button class="btn big red" data-a="0">${M.no}</button><button class="btn big green" data-a="1">${M.yes}</button></div>`;
      $$('#gf [data-a]').forEach(b => b.onclick = () => answer(b.dataset.a === '1'));
      every(100, () => {
        if (!running) return;
        const left = Math.max(0, end - Date.now());
        $('.pbar i', view).style.width = (left / 600) + '%';
        if (!left && running) finish();
      });
      show();
    }
    function show(fb) {
      if (i >= q.length) deal();
      const it = q[i];
      gb.innerHTML = `<div class="kword k-${it.s}"><small>${it.s.toUpperCase()} · ${esc(it.a)}</small><div class="kw-t">${esc(it.w)}</div>${combo >= 3 ? `<div class="combo">🔥 Combo ×${1 + Math.floor(combo / 3)}</div>` : ''}</div><div class="kfb">${fb || ''}</div>`;
    }
    function answer(g) {
      if (!running) return;
      const it = q[i], miss = Store.get('miss', {}), k = kwKey(it.s, it.w);
      tries++; i++;
      if (it.g === g) {
        combo++; right++; score += 10 * (1 + Math.floor(combo / 3)); sfx('ok');
        if (miss[k]) { miss[k]--; if (!miss[k]) delete miss[k]; }
        show('<span class="okf">✓</span>');
      } else {
        combo = 0; sfx('bad'); wrong.push(it);
        miss[k] = Math.min(5, (miss[k] || 0) + 2);
        const lbl = it.g ? 'SKOR 5' : (it.s === 'tkp' ? 'SKOR 1–2 (hindari)' : 'SKOR 0 (jebakan)');
        show(`<span class="badf">Tadi ✗ “${esc(it.w)}” = ${lbl}</span><div class="hint0">💡 ${esc(it.note)}</div>`);
      }
      Store.set('miss', miss);
      $('#gs').textContent = score;
    }
    setKeys(e => { if (!running) return; if (e.key === 'ArrowLeft') answer(false); if (e.key === 'ArrowRight') answer(true); });
    function finish() {
      running = false;
      const full = kataAspek[mode] === 'all';
      const best = Store.get('best', {}), bk = 'kata_' + mode, rec = full && score > (best[bk] || 0);
      if (rec) { best[bk] = score; Store.set('best', best); }
      const xp = Math.min(15, Math.round(right / 3)); if (xp) addXP(xp);
      sfx('win');
      const uniq = [...new Map(wrong.map(w => [w.s + w.w, w])).values()];
      view.innerHTML = `<div class="finish">${MASCOT('happy')}<h1>${rec ? '🏆 Rekor baru!' : 'Waktu habis!'}</h1>
        <div class="tiles"><div class="tile y"><small>SKOR</small><b>${score}</b></div><div class="tile g"><small>BENAR</small><b>${right}/${tries}</b></div><div class="tile b"><small>XP</small><b>+${xp}</b></div></div>
        <p class="muted small">${M.short}${full ? '' : ' · latihan fokus'} · rekor: ${best[bk] || 0}</p>
        ${uniq.length ? `<div class="wrongs"><b>Perlu diingat (akan muncul lebih sering):</b>${uniq.map(w => `<span class="kchip ${w.g ? 'good' : 'bad'}">${esc(w.w)}</span>`).join('')}</div>` : '<p class="muted">Tanpa salah. Refleksmu sudah tajam!</p>'}
        <div class="finish-btns"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="again">MAIN LAGI</button><a class="btn ghost" href="#/main">SELESAI</a></div></div>`;
      $('#again').onclick = () => { cleanups.forEach(f => f()); cleanups = []; gameKata(mode); };
    }
    setup();
  }



  /* ================= SIMULASI 5 OPSI ================= */
  function simBestText(mode, lim) {
    const r = Store.get('best', {})['sim_' + mode + '_' + lim];
    return r ? `${r.p}/${r.max} poin · ${r.t.toFixed(1)} dtk` : '';
  }
  function gameSim(mode) {
    mode = mode === 'twk' ? 'twk' : 'tkp';
    focusMode(true);
    const ROUND = 10, MU = mode.toUpperCase(), pool = SIMS[mode];
    let q = [], i = 0, pts = 0, t0 = 0, state = 'idle', cur = null, lim = Store.get('simLimit', 15);
    const res = [];
    view.innerHTML = `<div class="game-play duel sim">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar time"><i></i></div><span class="l-icon" id="gs"></span></div>
      <div class="g-body" id="gb"></div><div class="l-foot" id="gf"></div></div>`;
    $('.x', view).onclick = () => go('#/main');
    const gb = $('#gb');
    function setup() {
      lim = Store.get('simLimit', 15);
      gb.innerHTML = mascotRow(`<b>Simulasi ${MU} · 5 opsi</b> seperti ujian asli. ${mode === 'tkp' ? 'Semua opsi punya skor <b>1–5</b>: kejar yang paling tinggi.' : 'Hanya <b>satu</b> jawaban benar (skor 5), sisanya 0.'}
          <div class="note">Cara cepat: baca kalimat terakhir (yang ditanya) → pindai <b>kata pertama</b> tiap opsi → coret yang ${mode === 'tkp' ? 'pasif/menolak/menunda' : 'ekstrem/apatis/melanggar hukum'} → pilih yang paling lengkap.</div>`) +
        `<h3 class="gh">Batas waktu per soal</h3><div class="chips">${[[20, 'Batas aman'], [15, 'Target cepat'], [10, 'Kilat']].map(([v, l]) =>
          `<button class="chipbtn ${lim === v ? 'on' : ''}" data-v="${v}">${v} detik<small>${l}</small><small class="rec">${simBestText(mode, v) ? '🏆 ' + simBestText(mode, v) : ''}</small></button>`).join('')}</div>
        <div class="card-note">⏱️ <b>Target cepat di ujian:</b> TWK <b>±20 dtk</b> · TKP <b>±20 dtk</b> · TIU <b>±60 dtk</b> per soal → semua terisi ±60 mnt, sisa ±40 mnt untuk cek ulang. <small>(Batas aman: 30 · 25 · 90 dtk.)</small><br>Soal di sini lebih pendek dari soal asli, jadi <b>15 dtk di sini ≈ 20 dtk di ujian</b>.</div>`;
      $$('.chipbtn', gb).forEach(b => b.onclick = () => { Store.set('simLimit', +b.dataset.v); setup(); });
      $('#gf').innerHTML = `<div class="foot-row"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="go">MULAI ${ROUND} SOAL</button></div>`;
      $('#go').onclick = () => { deal(); $('#gf').innerHTML = ''; countdown(gb, begin); };
    }
    function deal() {
      const miss = Store.get('smiss', {});
      q = shuffle(pool.map(d => ({ d, k: (miss[d.id] || 0) * 2 + Math.random() * 3 })).sort((a, b) => b.k - a.k).slice(0, ROUND).map(x => x.d));
      i = 0;
    }
    function begin() { every(50, tick); next(); }
    function next() {
      if (i >= q.length) return finish();
      const d = q[i];
      cur = { d, opts: shuffle(d.o.slice()) };
      $('#gs').textContent = `${i + 1}/${q.length}`;
      gb.innerHTML = `<div class="duel-ctx"><small>${aspekName(mode, d.a)}</small><div class="sim-q">${esc(d.q)}</div></div>
        <div class="duel-opts">${cur.opts.map((o, k) => `<button class="duel-opt" data-k="${k}"><span class="ol">${'ABCDE'[k]}</span><span class="dt">${esc(o.t)}</span></button>`).join('')}</div><div id="dfb"></div>`;
      $$('.duel-opt', gb).forEach(b => b.onclick = () => answer(+b.dataset.k));
      $('#gf').innerHTML = '';
      gb.scrollTop = 0; window.scrollTo(0, 0);
      t0 = Date.now(); state = 'play';
    }
    function tick() {
      if (state !== 'play') return;
      const el = (Date.now() - t0) / 1000;
      const bar = $('.pbar i', view); if (bar) bar.style.width = Math.max(0, 100 - el / lim * 100) + '%';
      if (el >= lim) answer(-1);
    }
    function answer(k) {
      if (state !== 'play') return;
      state = 'fb';
      const el = Math.min((Date.now() - t0) / 1000, lim), d = cur.d, v = k < 0 ? 0 : cur.opts[k].v;
      pts += v; res.push({ d, v, el, timeout: k < 0 });
      const miss = Store.get('smiss', {});
      if (v === 5) { if (miss[d.id]) { miss[d.id]--; if (!miss[d.id]) delete miss[d.id]; } }
      else miss[d.id] = Math.min(4, (miss[d.id] || 0) + (v >= 4 ? 1 : 2));
      Store.set('smiss', miss);
      $$('.duel-opt', gb).forEach((b, j) => {
        const o = cur.opts[j]; b.disabled = true;
        if (o.v === 5) b.classList.add('right'); else if (j === k) b.classList.add(mode === 'tkp' && o.v >= 3 ? 'meh' : 'wrong');
        if (mode === 'tkp') b.insertAdjacentHTML('beforeend', `<span class="sc s${o.v}">${o.v}</span>`);
      });
      const head = v === 5 ? (el <= lim / 2 ? '⚡ Skor 5, kilat!' : '✓ Skor 5') : k < 0 ? '⏰ Waktu habis · 0' : mode === 'tkp' ? `Skor ${v}` : '✗ Skor 0';
      $('#dfb').innerHTML = `<div class="duel-fb ${v === 5 ? 'ok' : v >= 3 && mode === 'tkp' ? 'meh' : 'bad'}"><div class="fb-h"><b>${head}</b><span>${el.toFixed(1)} dtk</span></div><div class="fb-y">🔑 ${esc(d.k)}</div></div>`;
      sfx(v === 5 ? 'ok' : 'bad');
      $('#gf').innerHTML = `<div class="foot-row"><button class="btn big ${v === 5 ? 'green' : v >= 3 && mode === 'tkp' ? 'orange' : 'red'}" id="nx">LANJUT</button></div>`;
      $('#nx').onclick = () => { i++; next(); };
      $('#dfb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    setKeys(e => {
      if (state === 'play') { const n = '12345'.indexOf(e.key) + 1 || 'abcde'.indexOf(e.key.toLowerCase()) + 1; if (n) answer(n - 1); }
      else if (state === 'fb' && e.key === 'Enter') { const n = $('#nx'); if (n) n.click(); }
    });
    function finish() {
      state = 'end';
      const n = res.length, max = n * 5, avg = res.reduce((a, r) => a + r.el, 0) / (n || 1);
      const five = res.filter(r => r.v === 5).length;
      const bk = 'sim_' + mode + '_' + lim, best = Store.get('best', {}), prev = best[bk];
      const rec = !prev || pts > prev.p || (pts === prev.p && avg < prev.t);
      if (rec) { best[bk] = { p: pts, max, t: avg }; Store.set('best', best); }
      const xp = Math.min(15, five + 2); addXP(xp);
      sfx('win');
      const miss = res.filter(r => r.v < 5);
      const pct = Math.round(pts / max * 100);
      view.innerHTML = `<div class="finish">${MASCOT(pct >= 80 ? 'happy' : 'calm')}<h1>${rec ? '🏆 Rekor baru!' : 'Simulasi selesai!'}</h1>
        <div class="tiles"><div class="tile g"><small>POIN</small><b>${pts}/${max}</b></div><div class="tile b"><small>RATA-RATA</small><b>${avg.toFixed(1)}s</b></div><div class="tile y"><small>SKOR 5</small><b>${five}/${n}</b></div></div>
        <p class="muted small">${MU} · batas ${lim} detik · ${pct}% · +${xp} XP${pct >= 85 && lim > 10 ? ' · Siap turun ke ' + (lim === 20 ? 15 : 10) + ' detik!' : ''}</p>
        ${mode === 'tkp' ? `<div class="card-note">📊 Setara ±${Math.round(pts / n * 45)} poin TKP dari 45 soal (passing grade TKP terakhir: 166).</div>` : `<div class="card-note">📊 Setara ±${Math.round(five / n * 30) * 5} poin TWK dari 30 soal (passing grade TWK terakhir: 65).</div>`}
        ${miss.length ? `<div class="wrongs list"><b>Yang belum skor 5:</b>${miss.map(r => `<div><small>${esc(r.d.q)}</small><br>✓ ${esc(r.d.o[0].t)}${mode === 'tkp' ? ` <small>· kamu dapat ${r.v}</small>` : ''}</div>`).join('')}</div>` : '<p class="muted">Sempurna! Coba batas waktu lebih ketat.</p>'}
        <div class="finish-btns"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="again">SIMULASI LAGI</button><a class="btn ghost" href="#/main">SELESAI</a></div></div>`;
      $('#again').onclick = () => { cleanups.forEach(f => f()); cleanups = []; gameSim(mode); };
    }
    setup();
  }

  /* ================= DUEL OPSI ================= */
  const aspekName = (s, id) => { const a = KEYWORDS[s].find(x => x.id === id); return a ? a.icon + ' ' + a.name : id; };
  // tebalkan kata pertama yang BERBEDA dari opsi lawan (di situlah penentunya)
  const verbBold = (o, other) => {
    const a = o.split(' '), b = other.split(' ');
    let k = 0; while (k < a.length - 1 && k < b.length && a[k].toLowerCase() === b[k].toLowerCase()) k++;
    return a.map((w, j) => j === k ? `<b>${esc(w)}</b>` : esc(w)).join(' ');
  };
  function duelBestText(mode, lim) {
    const r = Store.get('best', {})['duel_' + mode + '_' + lim];
    return r ? `${r.c}/${r.n} · ${r.t.toFixed(1)} dtk` : '';
  }
  function duelRawan(mode) {
    const m = Store.get('dmiss', {});
    return Object.keys(m).filter(k => m[k] > 0 && k.startsWith(mode + '-')).length;
  }
  function gameDuel(mode) {
    mode = mode === 'twk' ? 'twk' : 'tkp';
    focusMode(true);
    const R = DUEL_RULES[mode], ROUND = 15, MU = mode.toUpperCase();
    const pool = DUELS.filter(d => d.s === mode);
    let q = [], i = 0, right = 0, t0 = 0, state = 'idle', cur = null, lim = Store.get('duelLimit', 8), timer = null;
    const res = [];
    view.innerHTML = `<div class="game-play duel">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar time"><i></i></div><span class="l-icon" id="gs"></span></div>
      <div class="g-body" id="gb"></div><div class="l-foot" id="gf"></div></div>`;
    $('.x', view).onclick = () => go('#/main');
    const gb = $('#gb');
    function setup() {
      lim = Store.get('duelLimit', 8);
      const rw = duelRawan(mode);
      gb.innerHTML = mascotRow(`<b>Duel Opsi ${MU}</b>: dua opsi yang sama-sama terdengar baik. Pilih yang <b>skornya lebih tinggi</b> sebelum waktu habis.
          <div class="note">Cara ≤ 5 detik: baca situasi → bandingkan <b>kata pembeda</b> (yang ditebalkan) → pakai aturan penentu.</div>
          ${rw ? `<div class="note">🎯 ${rw} duel yang pernah salah akan muncul lagi.</div>` : ''}`) +
        `<h3 class="gh">Batas waktu per soal</h3><div class="chips">${[[8, 'Pemanasan'], [5, 'Target ujian'], [3, 'Level dewa']].map(([v, l]) =>
          `<button class="chipbtn ${lim === v ? 'on' : ''}" data-v="${v}">${v} detik<small>${l}</small><small class="rec">${duelBestText(mode, v) ? '🏆 ' + duelBestText(mode, v) : ''}</small></button>`).join('')}</div>
        <h3 class="gh">Aturan penentu ${MU}</h3><ol class="rules">${R.map(r => `<li><b>${r[0]}</b> — ${r[1]}</li>`).join('')}</ol>`;
      $$('.chipbtn', gb).forEach(b => b.onclick = () => { Store.set('duelLimit', +b.dataset.v); setup(); });
      $('#gf').innerHTML = `<div class="foot-row"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="go">MULAI ${ROUND} DUEL</button></div>`;
      $('#go').onclick = () => { deal(); $('#gf').innerHTML = ''; countdown(gb, begin); };
      $('#gs').textContent = '';
    }
    function deal() {
      const miss = Store.get('dmiss', {});
      // duel rawan diprioritaskan, sisanya acak
      const scored = pool.map(d => ({ d, k: (miss[d.id] || 0) * 2 + Math.random() * 3 }));
      q = scored.sort((a, b) => b.k - a.k).slice(0, ROUND).map(x => x.d);
      q = shuffle(q); i = 0;
    }
    function begin() {
      timer = every(50, tick);
      next();
    }
    function next() {
      if (i >= q.length) return finish();
      const d = q[i], flip = Math.random() < 0.5;
      cur = { d, opts: flip ? [d.l, d.w] : [d.w, d.l], ans: flip ? 1 : 0 };
      $('#gs').textContent = `${i + 1}/${q.length}`;
      gb.innerHTML = `<div class="duel-ctx"><small>${aspekName(mode, d.a)}</small><div>${esc(d.c)}</div><span class="duel-q">Mana yang skornya lebih tinggi?</span></div>
        <div class="duel-opts">${cur.opts.map((o, k) => `<button class="duel-opt" data-k="${k}"><span class="ol">${'AB'[k]}</span><span class="dt">${verbBold(o, cur.opts[1 - k])}</span></button>`).join('')}</div>
        <div id="dfb"></div>`;
      $$('.duel-opt', gb).forEach(b => b.onclick = () => answer(+b.dataset.k));
      $('#gf').innerHTML = '';
      t0 = Date.now(); state = 'play';
    }
    function tick() {
      if (state !== 'play') return;
      const el = (Date.now() - t0) / 1000;
      const bar = $('.pbar i', view); if (bar) bar.style.width = Math.max(0, 100 - el / lim * 100) + '%';
      if (el >= lim) answer(-1);
    }
    function answer(k) {
      if (state !== 'play') return;
      state = 'fb';
      const el = Math.min((Date.now() - t0) / 1000, lim), ok = k === cur.ans, d = cur.d;
      res.push({ d, ok, el, timeout: k < 0 });
      const miss = Store.get('dmiss', {});
      if (ok) { right++; if (miss[d.id]) { miss[d.id]--; if (!miss[d.id]) delete miss[d.id]; } }
      else miss[d.id] = Math.min(4, (miss[d.id] || 0) + 2);
      Store.set('dmiss', miss);
      $$('.duel-opt', gb).forEach((b, j) => { b.disabled = true; if (j === cur.ans) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); });
      const rule = R[d.r - 1];
      const head = ok ? (el <= 3 ? '⚡ Kilat!' : '✓ Benar') : (k < 0 ? '⏰ Waktu habis' : '✗ Kurang tepat');
      $('#dfb').innerHTML = `<div class="duel-fb ${ok ? 'ok' : 'bad'}"><div class="fb-h"><b>${head}</b><span>${el.toFixed(1)} dtk</span></div>
        <div class="rule-badge">Aturan #${d.r} · ${rule[0]}</div>${ok ? '' : `<div class="fb-y">${esc(d.y)}</div>`}</div>`;
      sfx(ok ? 'ok' : 'bad');
      if (ok) {
        const t = setTimeout(() => { i++; next(); }, 1100); onCleanup(() => clearTimeout(t));
      } else {
        $('#gf').innerHTML = `<div class="foot-row"><button class="btn big red" id="nx">LANJUT</button></div>`;
        $('#nx').onclick = () => { i++; next(); };
      }
    }
    setKeys(e => {
      if (state === 'play') { if (e.key === '1' || e.key === 'ArrowUp' || e.key === 'a') answer(0); if (e.key === '2' || e.key === 'ArrowDown' || e.key === 'b') answer(1); }
      else if (state === 'fb' && e.key === 'Enter') { const n = $('#nx'); if (n) n.click(); }
    });
    function finish() {
      state = 'end';
      const n = res.length, okT = res.filter(r => r.ok).map(r => r.el);
      const avg = res.reduce((a, r) => a + r.el, 0) / (n || 1);
      const fast = res.filter(r => r.ok && r.el <= 5).length;
      const bk = 'duel_' + mode + '_' + lim, best = Store.get('best', {}), prev = best[bk];
      const rec = !prev || right > prev.c || (right === prev.c && avg < prev.t);
      if (rec) { best[bk] = { c: right, n, t: avg }; Store.set('best', best); }
      const xp = Math.min(15, right); if (xp) addXP(xp);
      sfx('win');
      const wrong = res.filter(r => !r.ok);
      // aturan yang paling sering bikin salah
      const byRule = {}; wrong.forEach(r => { byRule[r.d.r] = (byRule[r.d.r] || 0) + 1; });
      const worst = Object.keys(byRule).sort((a, b) => byRule[b] - byRule[a])[0];
      view.innerHTML = `<div class="finish">${MASCOT('happy')}<h1>${rec ? '🏆 Rekor baru!' : 'Duel selesai!'}</h1>
        <div class="tiles"><div class="tile g"><small>BENAR</small><b>${right}/${n}</b></div><div class="tile b"><small>RATA-RATA</small><b>${avg.toFixed(1)}s</b></div><div class="tile y"><small>≤ 5 DTK</small><b>${fast}</b></div></div>
        <p class="muted small">${MU} · batas ${lim} detik · +${xp} XP${okT.length && avg <= 5 && right >= 13 && lim > 3 ? ' · Siap naik ke batas ' + (lim === 8 ? 5 : 3) + ' detik!' : ''}</p>
        ${worst ? `<div class="card-note">🔎 Paling sering salah di <b>aturan #${worst} · ${R[worst - 1][0]}</b> — ${R[worst - 1][1]}</div>` : ''}
        ${wrong.length ? `<div class="wrongs list"><b>Pembahasan yang salah:</b>${wrong.map(r => `<div><small>${esc(r.d.c)}</small><br>✓ ${esc(r.d.w)} <small>· #${r.d.r}</small></div>`).join('')}</div>` : '<p class="muted">Sempurna! Coba batas waktu lebih ketat.</p>'}
        <div class="finish-btns"><button class="btn big ${mode === 'twk' ? 'red' : 'green'}" id="again">DUEL LAGI</button><a class="btn ghost" href="#/main">SELESAI</a></div></div>`;
      $('#again').onclick = () => { cleanups.forEach(f => f()); cleanups = []; gameDuel(mode); };
    }
    setup();
  }

  let hitType = 'estimasi';
  function gameHitung() {
    focusMode(true);
    view.innerHTML = `<div class="game-play">
      <div class="l-top"><button class="icon-btn x" aria-label="Keluar">✕</button><div class="pbar time"><i></i></div><span class="l-icon" id="gs">0</span></div>
      <div class="g-body" id="gb"></div><div class="l-foot" id="gf"></div></div>`;
    $('.x', view).onclick = () => go('#/main');
    const gb = $('#gb'), best = Store.get('best', {});
    function setup() {
      const chip = k => `<button class="chipbtn ${k === hitType ? 'on' : ''}" data-k="${k}">${GEN[k].label}<small>${best['h_' + k] ? '🏆 ' + best['h_' + k] : ''}</small></button>`;
      const grp = g => Object.keys(GEN).filter(k => GEN[k].grp === g).map(chip).join('');
      gb.innerHTML = mascotRow('Di SKD kamu <b>tidak perlu</b> menghitung tuntas. <b>Bulatkan</b> ke angka cantik, hitung kasar, lalu pilih opsi terdekat. Contoh: 24,8% dari 1.603 ≈ 25% dari 1.600 = <b>1.600 ÷ 4</b> = 400.') +
        `<h3 class="gh">🎯 Paling penting</h3><div class="chips">${grp('est')}</div>
        <h3 class="gh">📌 Angka wajib hafal (bahan estimasi)</h3><div class="chips">${grp('wajib')}</div>
        <h3 class="gh">Lainnya</h3><div class="chips">${grp('lain')}</div>
        <p class="muted small">Rumus & tabel lengkapnya ada di tab Kartu → dek <b>Angka wajib hafal</b> dan <b>Rumus penting</b>.</p>`;
      $$('.chipbtn', gb).forEach(b => b.onclick = () => { hitType = b.dataset.k; setup(); });
      $('#gf').innerHTML = '<div class="foot-row"><button class="btn big blue" id="go">MULAI 60 DETIK</button></div>';
      $('#go').onclick = () => { $('#gf').innerHTML = ''; countdown(gb, begin); };
    }
    let cur, inp = '', score = 0, tries = 0, end = 0, running = false;
    const log = [];
    function begin() {
      running = true; end = Date.now() + 60000;
      if (GEN[hitType].choice) $('#gf').innerHTML = '';
      else $('#gf').innerHTML = `<div class="pad">${['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', ',', '0', 'LEWATI', 'OK'].map(k => `<button class="key ${k === 'OK' ? 'ok' : ''} ${k === 'LEWATI' ? 'skip' : ''} ${k === '0' ? 'zero' : ''}" data-k="${k}">${k}</button>`).join('')}</div>`;
      $$('#gf .key').forEach(b => b.onclick = () => press(b.dataset.k));
      every(100, () => {
        if (!running) return;
        const left = Math.max(0, end - Date.now());
        $('.pbar i', view).style.width = (left / 600) + '%';
        if (!left && running) finish();
      });
      next();
    }
    function next() { cur = GEN[hitType].make(); inp = ''; draw(''); }
    function draw(fb) {
      if (cur.opts) {
        gb.innerHTML = `<div class="hq"><div class="hq-q est">${esc(cur.q)}</div><div class="est-opts">${cur.opts.map((o, i) => `<button class="est-opt" data-i="${i}"><span class="ol">${'ABCD'[i]}</span>${esc(o)}</button>`).join('')}</div><div class="kfb">${fb}</div></div>`;
        $$('.est-opt', gb).forEach(b => b.onclick = () => choose(+b.dataset.i));
        return;
      }
      gb.innerHTML = `<div class="hq"><div class="hq-q">${esc(cur.q)}</div><div class="hq-a">${esc(inp) || '<span class="ph">?</span>'}</div><div class="kfb">${fb}</div></div>`;
    }
    function choose(i) {
      if (!running) return;
      tries++;
      if (i === cur.ans) { score++; sfx('ok'); $('#gs').textContent = score; next(); draw('<span class="okf">✓</span>'); return; }
      sfx('bad');
      log.push(`${esc(cur.q)} → <b>${esc(cur.a)}</b> <small>(${esc(cur.hint)})</small>`);
      const q0 = cur.q, a0 = cur.a, h0 = cur.hint; next();
      draw(`<span class="badf">✗ ${esc(q0.replace(' ≈ …', ''))} ≈ ${esc(a0)}</span><div class="hint0">💡 ${esc(h0)}</div>`);
    }
    const val = () => Number(inp.replace('−', '-').replace(',', '.'));
    const near = () => inp !== '' && inp !== '−' && Math.abs(val() - cur.a) <= (cur.tol || 1e-9);
    function press(k) {
      if (!running) return;
      if (k === '⌫') inp = inp.slice(0, -1);
      else if (k === '−') inp = inp.startsWith('−') ? inp.slice(1) : '−' + inp;
      else if (k === ',') { if (!inp.includes(',')) inp += ','; }
      else if (k === 'OK') return submit(false);
      else if (k === 'LEWATI') return submit(true);
      else if (inp.length < 9) inp += k;
      if (near()) { score++; tries++; sfx('ok'); $('#gs').textContent = score; next(); draw('<span class="okf">✓</span>'); return; }
      draw('');
    }
    function submit(skip) {
      if (!skip && inp === '') return;
      tries++; sfx('bad');
      const ans = String(cur.a).replace('.', ',');
      log.push(`${cur.q} = <b>${ans}</b> <small>(${esc(cur.hint || '')})</small>`);
      const q0 = cur.q, h0 = cur.hint; next();
      draw(`<span class="badf">✗ ${esc(q0)} = ${ans}</span>${h0 ? `<div class="hint0">💡 ${esc(h0)}</div>` : ''}`);
    }
    setKeys(e => {
      if (!running) return;
      if (cur && cur.opts) { const n = '1234'.indexOf(e.key) + 1 || 'abcd'.indexOf(e.key.toLowerCase()) + 1; if (n) choose(n - 1); return; }
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('⌫');
      else if (e.key === ',' || e.key === '.') press(',');
      else if (e.key === '-') press('−');
      else if (e.key === 'Enter') press('OK');
    });
    function finish() {
      running = false;
      const k = 'h_' + hitType, b = Store.get('best', {}), rec = score > (b[k] || 0);
      if (rec) { b[k] = score; Store.set('best', b); }
      const xp = Math.min(15, score); if (xp) addXP(xp);
      sfx('win');
      view.innerHTML = `<div class="finish">${MASCOT('happy')}<h1>${rec ? '🏆 Rekor baru!' : 'Waktu habis!'}</h1>
        <div class="tiles"><div class="tile y"><small>BENAR</small><b>${score}</b></div><div class="tile g"><small>AKURASI</small><b>${tries ? Math.round(score / tries * 100) : 0}%</b></div><div class="tile b"><small>XP</small><b>+${xp}</b></div></div>
        ${log.length ? `<div class="wrongs list"><b>Yang meleset + triknya:</b>${log.slice(-8).map(l => `<div>${l}</div>`).join('')}</div>` : ''}
        <div class="finish-btns"><button class="btn big blue" id="again">MAIN LAGI</button><a class="btn ghost" href="#/main">SELESAI</a></div></div>`;
      $('#again').onclick = () => { cleanups.forEach(f => f()); cleanups = []; gameHitung(); };
    }
    setup();
  }

  /* ================= LAYAR: PROFIL ================= */
  let installEvt = null;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
  function viewProfil() {
    focusMode(false); tabs('profil');
    const prog = Store.get('lessons', {}), srs = Store.get('srs', {});
    const mast = Object.values(srs).filter(r => r.b >= 3).length;
    const log = xpLog(), t = today();
    const days = [6, 5, 4, 3, 2, 1, 0].map(k => ({ d: t - k, v: log[t - k] || 0 }));
    const mx = Math.max(goal(), ...days.map(x => x.v));
    const DN = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const theme = Store.get('theme', 'auto');
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.navigator.standalone;
    view.innerHTML = `<div class="page">
      <div class="prof-h">${MASCOT('happy')}<div><h2>Pejuang SKD</h2><small>Target: lolos passing grade dengan skor setinggi mungkin</small></div></div>
      <div class="stats">
        <div class="stat"><span>🔥</span><b>${streak()}</b><small>Streak hari</small></div>
        <div class="stat"><span>🏆</span><b>${Store.get('bestStreak', 0)}</b><small>Streak terbaik</small></div>
        <div class="stat"><span>⚡</span><b>${xpTotal()}</b><small>Total XP</small></div>
        <div class="stat"><span>📘</span><b>${Object.keys(prog).length}/${LESSONS.length}</b><small>Jurus selesai</small></div>
        <div class="stat"><span>⭐</span><b>${Object.values(prog).filter(p => p.s === 3).length}</b><small>Jurus ★★★</small></div>
        <div class="stat"><span>🃏</span><b>${mast}</b><small>Kartu hafal</small></div>
      </div>
      <h3 class="gh">XP 7 hari terakhir</h3>
      <div class="bars">${days.map(x => `<div class="barcol"><div class="bar ${x.v >= goal() ? 'met' : ''}" style="height:${Math.max(4, x.v / mx * 100)}%"><span>${x.v || ''}</span></div><small>${DN[new Date(x.d * 86400000).getUTCDay()]}</small></div>`).join('')}<div class="goal-line" style="bottom:${goal() / mx * 100}%"></div></div>
      <h3 class="gh">Pengaturan</h3>
      <div class="set"><label>Target harian</label><div class="seg sm" id="sGoal">${[10, 20, 30, 50].map(v => `<button data-v="${v}" class="${goal() === v ? 'on' : ''}">${v}</button>`).join('')}</div></div>
      <div class="set"><label>Suara efek</label><div class="seg sm" id="sSound"><button data-v="1" class="${Store.get('sound', true) ? 'on' : ''}">Nyala</button><button data-v="0" class="${Store.get('sound', true) ? '' : 'on'}">Mati</button></div></div>
      <div class="set"><label>Tema</label><div class="seg sm" id="sTheme">${[['auto', 'Otomatis'], ['light', 'Terang'], ['dark', 'Gelap']].map(([v, l]) => `<button data-v="${v}" class="${theme === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <h3 class="gh">Pasang di HP</h3>
      <div class="card-note">${installEvt ? '<button class="btn big green block" id="inst">PASANG APLIKASI</button>' : ios
        ? 'iPhone: buka di <b>Safari</b> → tombol <b>Bagikan</b> → <b>Tambah ke Layar Utama</b>.'
        : 'Android (Chrome): menu <b>⋮</b> → <b>Instal aplikasi</b> / <b>Tambahkan ke layar utama</b>. Setelah terpasang, bisa dibuka tanpa internet.'}</div>
      <h3 class="gh">Data progres</h3>
      <p class="muted small">Progres tersimpan di HP ini. Ekspor untuk pindah ke perangkat lain.</p>
      <div class="row3"><button class="btn ghost" id="exp">Ekspor</button><label class="btn ghost">Impor<input type="file" id="imp" accept="application/json" hidden></label><button class="btn ghost danger" id="rst">Reset</button></div>
      <p class="muted small center foot-note">Kilat SKD · alat belajar pribadi, bukan produk resmi BKN atau bimbel mana pun.</p></div>`;
    $$('#sGoal button').forEach(b => b.onclick = () => { Store.set('goal', +b.dataset.v); topbar(); viewProfil(); });
    $$('#sSound button').forEach(b => b.onclick = () => { Store.set('sound', b.dataset.v === '1'); sfx('ok'); viewProfil(); });
    $$('#sTheme button').forEach(b => b.onclick = () => { Store.set('theme', b.dataset.v); applyTheme(); viewProfil(); });
    const ib = $('#inst'); if (ib) ib.onclick = async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; viewProfil(); };
    $('#exp').onclick = () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify(Store.dump())], { type: 'application/json' }));
      a.download = `kilat-skd-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    };
    $('#imp').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      f.text().then(t => { try { Store.load(JSON.parse(t)); toast('✓ Data berhasil diimpor'); applyTheme(); topbar(); viewProfil(); } catch (err) { toast('✗ File tidak valid'); } });
    };
    $('#rst').onclick = () => { if (confirm('Hapus SEMUA progres (XP, streak, kartu)?')) { Store.wipe(); topbar(); viewProfil(); } };
  }

  function applyTheme() {
    const t = Store.get('theme', 'auto');
    const dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const m = $('meta[name=theme-color]'); if (m) m.content = dark ? '#131f24' : '#ffffff';
  }

  /* ================= ROUTER ================= */
  const routes = [
    [/^#?\/?$/, viewPath], [/^#\/lesson\/([\w-]+)$/, viewLesson],
    [/^#\/kartu$/, viewDecks], [/^#\/kartu\/([\w-]+)$/, viewReview],
    [/^#\/main$/, viewGames], [/^#\/main\/kata(?:\/(tkp|twk|mix))?$/, gameKata], [/^#\/main\/hitung$/, gameHitung], [/^#\/main\/duel\/(tkp|twk)$/, gameDuel], [/^#\/main\/sim\/(tkp|twk)$/, gameSim],
    [/^#\/kamus$/, viewKamus], [/^#\/profil$/, viewProfil]
  ];
  function route() {
    cleanups.forEach(f => f()); cleanups = [];
    const h = location.hash || '#/';
    for (const [re, fn] of routes) { const m = h.match(re); if (m) { window.scrollTo(0, 0); fn(...m.slice(1)); topbar(); return; } }
    go('#/');
  }
  window.addEventListener('hashchange', route);
  if (window.matchMedia) matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  (function migrate() { const b = Store.get('best', {}); if (b.kata && !b.kata_mix) { b.kata_mix = b.kata; delete b.kata; Store.set('best', b); } })();
  applyTheme(); route();

  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
