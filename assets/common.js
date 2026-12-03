/* JadiASN — utilitas bersama: header, tema, penyimpanan lokal */
(function () {
  'use strict';

  // ---------- Penyimpanan (localStorage) ----------
  const PREFIX = 'ja_';
  const Store = {
    get(key, def) {
      try {
        const v = localStorage.getItem(PREFIX + key);
        return v === null ? def : JSON.parse(v);
      } catch (e) { return def; }
    },
    set(key, val) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(val)); } catch (e) { /* penuh / mode privat */ }
    },
    remove(key) { try { localStorage.removeItem(PREFIX + key); } catch (e) {} },
    exportAll() {
      const out = {};
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(PREFIX)) out[k] = localStorage.getItem(k);
      }
      return out;
    },
    importAll(obj) {
      Object.keys(obj).forEach(k => {
        if (k.startsWith(PREFIX) && typeof obj[k] === 'string') localStorage.setItem(k, obj[k]);
      });
    }
  };
  window.Store = Store;

  // ---------- Konstanta SKD ----------
  window.SKD = {
    twk: { name: 'TWK', full: 'Tes Wawasan Kebangsaan', n: 30, max: 150, pg: 65 },
    tiu: { name: 'TIU', full: 'Tes Intelegensia Umum', n: 35, max: 175, pg: 80 },
    tkp: { name: 'TKP', full: 'Tes Karakteristik Pribadi', n: 45, max: 225, pg: 166 },
    totalSoal: 110, menit: 100, maxTotal: 550
  };

  // ---------- Tema ----------
  const savedTheme = Store.get('theme', null);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  // ---------- Header & footer ----------
  const PAGES = [
    ['index.html', 'Beranda'],
    ['strategi.html', 'Strategi Ujian'],
    ['jurus.html', '⚡ Jurus Dewa'],
    ['twk.html', 'TWK'],
    ['tiu.html', 'TIU'],
    ['tkp.html', 'TKP'],
    ['latihan.html', 'Latihan Soal'],
    ['hitung.html', 'Hitung Cepat'],
    ['rencana.html', 'Rencana & Progres']
  ];

  function currentPage() {
    const p = location.pathname.split('/').pop();
    return p === '' ? 'index.html' : p;
  }

  function buildHeader() {
    const cur = currentPage();
    const header = document.createElement('header');
    header.className = 'site-header';
    header.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="index.html">Jadi<span>ASN</span></a>' +
      '<nav class="nav" aria-label="Navigasi utama">' +
      PAGES.map(([href, label]) =>
        `<a href="${href}"${href === cur ? ' class="active" aria-current="page"' : ''}>${label}</a>`
      ).join('') +
      '</nav>' +
      '<button class="icon-btn" id="themeBtn" type="button" aria-label="Ganti tema terang/gelap" title="Ganti tema">◐</button>' +
      '</div>';
    document.body.prepend(header);

    const active = header.querySelector('.nav a.active');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest', inline: 'center' });

    header.querySelector('#themeBtn').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      Store.set('theme', next);
      document.dispatchEvent(new CustomEvent('themechange'));
    });
  }

  function buildFooter() {
    const f = document.createElement('footer');
    f.innerHTML =
      'JadiASN — alat belajar mandiri SKD CPNS. Format ujian mengacu pada ketentuan SKD CPNS terakhir; ' +
      'selalu cek pengumuman resmi di <a href="https://sscasn.bkn.go.id" target="_blank" rel="noopener">SSCASN BKN</a>.<br>' +
      'Progres tersimpan di perangkat ini saja (localStorage). Cadangkan lewat halaman <a href="rencana.html#cadangan">Rencana &amp; Progres</a>.';
    document.body.appendChild(f);
  }

  // ---------- Helper ----------
  window.$ = (sel, root) => (root || document).querySelector(sel);
  window.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  window.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  window.rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  window.pick = arr => arr[Math.floor(Math.random() * arr.length)];
  window.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.fmtTime = function (sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };
  window.fmtNum = n => Number(n).toLocaleString('id-ID');

  document.addEventListener('DOMContentLoaded', () => {
    buildHeader();
    buildFooter();
  });

  // ---------- Offline (service worker) ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();
