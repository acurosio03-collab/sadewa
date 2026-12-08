/* ============================================================
   SADEWA PRESENTS — A SPECIAL BIRTHDAY SURPRISE FOR KHEYLA
   Vanilla JS. Tanpa server, tanpa database. Cukup buka index.html.
   ============================================================ */

/* ---------- PENGATURAN (boleh diganti langsung di sini) ---------- */
const CONFIG = {
  pin: '13122026',

  // Hadiah terakhir terbuka: 13 Desember 2026, 00.00 WIB (UTC+7, Asia/Jakarta)
  unlockAt: '2026-12-13T00:00:00+07:00',
  timezone: 'Asia/Jakarta',

  // Foto galeri: ganti file di assets/photos/ atau ubah daftar ini.
  photos: [
    { src: 'assets/photos/foto-1.jpg', caption: 'Senyum yang bikin hari terasa ringan' },
    { src: 'assets/photos/foto-2.jpg', caption: 'Tetap jadi dirimu sendiri' },
    { src: 'assets/photos/foto-3.jpg', caption: 'Tenang dan hangat' },
    { src: 'assets/photos/foto-4.jpg', caption: 'Satu bingkai, banyak cerita' },
    { src: 'assets/photos/foto-5.jpg', caption: 'Kamu cukup, apa adanya' },
    { src: 'assets/photos/foto-6.jpg', caption: 'Selalu punya alasan untuk tersenyum' },
    { src: 'assets/photos/foto-7.jpg', caption: 'Pelan-pelan saja, kamu hebat' },
    { src: 'assets/photos/foto-8.jpg', caption: 'Semoga selalu bahagia' }
  ],

  // Isi hadiah terakhir (tampil hanya setelah 13 Desember 2026, 00.00 WIB).
  // Foto/video: taruh file di assets/final/ . Kosongkan ('') kalau tidak dipakai.
  finalGift: {
    photo: 'assets/final/hadiah.jpg',
    video: 'assets/final/hadiah.mp4',
    letterTitle: 'Surat Rahasia',
    letter:
      'Kalau kamu membaca ini, berarti hari spesialmu sudah tiba.\n\n' +
      'Terima kasih sudah membuka kejutan ini sampai akhir. ' +
      'Semoga harimu penuh senyum, dan semoga kamu selalu merasa cukup.\n\n' +
      'Selamat ulang tahun, Kheyla.\n\n' +
      'With love,\nSADEWA ❤️'
  }
};

const WISHES = [
  'Semoga selalu sehat dan bahagia.',
  'Semoga semua impianmu tercapai.',
  'Semoga selalu dikelilingi orang-orang tulus.',
  'Semoga segala kesulitan perlahan menemukan jalan keluarnya.',
  'Semoga kamu semakin percaya diri.',
  'Semoga masa depanmu dipenuhi banyak hal indah.',
  'Semoga kamu selalu merasa cukup dan dicintai.'
];

const LETTER_TEXT =
  'Happy birthday! Aku tahu perjalananmu nggak selalu mudah, tapi kamu selalu kuat. Semoga di usia baru ini kamu makin bahagia dan ngerasa cukup.\n\n' +
  'Aku harap kamu selalu punya alasan untuk tersenyum, bahkan di hari-hari yang terasa berat.\n\n' +
  'Terima kasih sudah bertahan sejauh ini. Jangan pernah merasa bahwa kamu harus menjadi sempurna untuk pantas mendapatkan kebahagiaan.\n\n' +
  'Pelan-pelan saja dalam menjalani semuanya. Semoga hal-hal baik selalu menemukan jalan menuju hidupmu.\n\n' +
  'Sekali lagi, selamat ulang tahun, Kheyla.\n\n' +
  'With love,\nSADEWA ❤️';

const CHAPTERS = [
  ['opening', 'Opening'], ['story', 'Cerita'], ['message', 'Pesan'], ['wishes', 'Harapan'],
  ['gallery', 'Galeri'], ['birthday', 'Ulang Tahun'], ['letter', 'Surat'], ['gift', 'Hadiah']
];

/* ---------- util ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => a + Math.random() * (b - a);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const UNLOCK_TS = Date.parse(CONFIG.unlockAt);
const isUnlocked = () => Date.now() >= UNLOCK_TS;

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ============================================================
   LATAR: hati, kilau, bintang melayang
   ============================================================ */
(function background() {
  const c = $('#bg'), x = c.getContext('2d');
  let W, H, dpr, items = [];
  function heartPath(s) {
    x.beginPath();
    x.moveTo(0, s * .3);
    x.bezierCurveTo(-s * .05, -s * .1, -s * .6, -s * .1, -s * .6, s * .25);
    x.bezierCurveTo(-s * .6, s * .6, -s * .1, s * .75, 0, s * .95);
    x.bezierCurveTo(s * .1, s * .75, s * .6, s * .6, s * .6, s * .25);
    x.bezierCurveTo(s * .6, -s * .1, s * .05, -s * .1, 0, s * .3);
    x.closePath();
  }
  function sparklePath(s) {
    x.beginPath();
    x.moveTo(0, -s);
    x.quadraticCurveTo(0, 0, s, 0);
    x.quadraticCurveTo(0, 0, 0, s);
    x.quadraticCurveTo(0, 0, -s, 0);
    x.quadraticCurveTo(0, 0, 0, -s);
    x.closePath();
  }
  function make(type) {
    const it = { type, x: rand(0, W), y: rand(0, H), ph: rand(0, 6.28) };
    if (type === 'heart') {
      it.s = rand(8, 22) * dpr; it.vy = -rand(.25, .75) * dpr; it.sw = rand(.4, 1.2);
      it.a = rand(.25, .6); it.c = ['255,159,200', '255,255,255', '196,171,255', '255,214,234'][Math.floor(rand(0, 4))];
    } else if (type === 'sparkle') {
      it.s = rand(4, 10) * dpr; it.vy = -rand(.05, .22) * dpr; it.sw = rand(.2, .6); it.sp = rand(.6, 1.6);
      it.c = ['255,255,255', '255,246,201', '255,214,234'][Math.floor(rand(0, 3))];
    } else {
      it.s = rand(.8, 2.2) * dpr; it.vy = 0; it.sw = 0; it.sp = rand(.4, 1.4); it.c = '255,255,255';
    }
    return it;
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.width = Math.round(innerWidth * dpr);
    H = c.height = Math.round(innerHeight * dpr);
    const k = (innerWidth < 600 ? .62 : 1) * (reduceMotion ? .5 : 1);
    items = [];
    for (let i = 0; i < Math.round(22 * k); i++) items.push(make('heart'));
    for (let i = 0; i < Math.round(30 * k); i++) items.push(make('sparkle'));
    for (let i = 0; i < Math.round(46 * k); i++) items.push(make('star'));
  }
  let t = 0;
  function frame() {
    t += .016;
    x.clearRect(0, 0, W, H);
    for (const it of items) {
      it.y += it.vy;
      it.x += Math.sin(t * it.sw + it.ph) * .35 * dpr;
      if (it.y < -40 * dpr) { it.y = H + 30 * dpr; it.x = rand(0, W); }
      x.save();
      x.translate(it.x, it.y);
      if (it.type === 'heart') {
        x.rotate(Math.sin(t * it.sw + it.ph) * .35);
        x.fillStyle = `rgba(${it.c},${it.a})`;
        x.shadowColor = `rgba(${it.c},.7)`; x.shadowBlur = 10 * dpr;
        heartPath(it.s); x.fill();
      } else {
        const tw = .35 + .65 * Math.abs(Math.sin(t * it.sp + it.ph));
        x.fillStyle = `rgba(${it.c},${tw})`;
        if (it.type === 'sparkle') {
          x.rotate(t * .3 + it.ph);
          x.shadowColor = 'rgba(255,255,255,.9)'; x.shadowBlur = 8 * dpr;
          sparklePath(it.s * (.6 + tw * .6)); x.fill();
        } else {
          x.beginPath(); x.arc(0, 0, it.s, 0, 6.283); x.fill();
        }
      }
      x.restore();
    }
    requestAnimationFrame(frame);
  }
  addEventListener('resize', resize);
  resize(); frame();
})();

/* ============================================================
   CONFETTI
   ============================================================ */
const Confetti = (function () {
  const c = $('#confetti'), x = c.getContext('2d');
  let W, H, dpr = 1, parts = [], running = false;
  const colors = ['#ff9fc8', '#c4abff', '#ffffff', '#ffd9ea', '#a98aff', '#f2b84b', '#8fd3ff'];
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = c.width = Math.round(innerWidth * dpr);
    H = c.height = Math.round(innerHeight * dpr);
  }
  addEventListener('resize', resize); resize();
  function add(px, py, vx, vy) {
    parts.push({
      x: px * dpr, y: py * dpr, vx: vx * dpr, vy: vy * dpr, g: .22 * dpr,
      w: rand(6, 11) * dpr, h: rand(8, 15) * dpr, r: rand(0, 6.28), vr: rand(-.3, .3),
      c: colors[Math.floor(rand(0, colors.length))], shape: Math.random() < .2 ? 'heart' : Math.random() < .3 ? 'dot' : 'rect',
      life: 0, max: rand(140, 260)
    });
  }
  function burst(px, py, n = 120) {
    if (reduceMotion) n = Math.round(n / 3);
    for (let i = 0; i < n; i++) {
      const a = rand(0, 6.283), sp = rand(3, 13);
      add(px, py, Math.cos(a) * sp, Math.sin(a) * sp - 5);
    }
    start();
  }
  function rain(ms = 3000) {
    const end = performance.now() + ms;
    (function drop() {
      if (performance.now() > end) return;
      for (let i = 0; i < (reduceMotion ? 1 : 4); i++) add(rand(0, innerWidth), -20, rand(-1.5, 1.5), rand(2, 5));
      start();
      setTimeout(drop, 70);
    })();
  }
  function start() { if (!running) { running = true; requestAnimationFrame(loop); } }
  function drawHeart(s) {
    x.beginPath();
    x.moveTo(0, s * .3);
    x.bezierCurveTo(-s * .05, -s * .1, -s * .6, -s * .1, -s * .6, s * .25);
    x.bezierCurveTo(-s * .6, s * .6, -s * .1, s * .75, 0, s * .95);
    x.bezierCurveTo(s * .1, s * .75, s * .6, s * .6, s * .6, s * .25);
    x.bezierCurveTo(s * .6, -s * .1, s * .05, -s * .1, 0, s * .3);
    x.fill();
  }
  function loop() {
    x.clearRect(0, 0, W, H);
    parts = parts.filter(p => p.life < p.max && p.y < H + 40);
    for (const p of parts) {
      p.life++; p.vy += p.g; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      x.save();
      x.translate(p.x, p.y); x.rotate(p.r);
      x.globalAlpha = Math.min(1, (p.max - p.life) / 40);
      x.fillStyle = p.c;
      if (p.shape === 'heart') drawHeart(p.w * 1.1);
      else if (p.shape === 'dot') { x.beginPath(); x.arc(0, 0, p.w / 2, 0, 6.283); x.fill(); }
      else x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      x.restore();
    }
    if (parts.length) requestAnimationFrame(loop);
    else { running = false; x.clearRect(0, 0, W, H); }
  }
  return { burst, rain };
})();

/* ============================================================
   EFEK KETIK (dengan teks bayangan agar layout tidak bergeser)
   ============================================================ */
let typeToken = 0;      // naik setiap pindah scene -> membatalkan ketikan lama
let skipTyping = false; // ketuk layar = selesaikan langsung

async function typeInto(el, text, speed, token, hostClass) {
  const chars = Array.from(text);
  el.innerHTML = '<span class="t"></span><span class="g"></span>';
  const t = el.firstChild, g = el.lastChild;
  const host = hostClass ? el : null;
  el.classList.add('live');
  if (host) host.classList.add('live');
  for (let i = 0; i <= chars.length; i++) {
    if (token !== typeToken) return false;
    if (skipTyping) i = chars.length;
    t.textContent = chars.slice(0, i).join('');
    g.textContent = chars.slice(i).join('');
    if (i === chars.length) break;
    const ch = chars[i - 1];
    await sleep(skipTyping ? 0 : speed + (ch === '.' || ch === ',' ? speed * 6 : 0));
  }
  el.classList.remove('live');
  return true;
}

/* ============================================================
   SCENE MANAGER
   ============================================================ */
const hooks = {};
let currentId = 'pin';
let unlockedApp = false;

function go(id) {
  const next = $('#scene-' + id);
  if (!next) return;
  const prev = $('.scene.active');
  if (prev) prev.classList.remove('active');
  typeToken++; skipTyping = false;
  next.classList.add('active');
  next.scrollTop = 0;
  currentId = id;
  updateDots();
  if (hooks[id]) hooks[id](typeToken);
}

function updateDots() {
  const nav = $('#dots');
  nav.hidden = !unlockedApp || currentId === 'splash';
  const cur = currentId === 'final' ? 'gift' : currentId;
  $$('#dots button').forEach(b => b.classList.toggle('on', b.dataset.go === cur));
}

// tombol "Lanjut" generik
document.addEventListener('click', e => {
  const b = e.target.closest('[data-next]');
  if (b) go(b.dataset.next);
});
// ketuk layar = lewati animasi ketik
$('#app').addEventListener('pointerdown', () => { skipTyping = true; });

function buildDots() {
  const nav = $('#dots');
  CHAPTERS.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.go = id; b.title = label; b.setAttribute('aria-label', label);
    b.addEventListener('click', () => go(id));
    nav.appendChild(b);
  });
}

/* sequence reveal: munculkan <p> satu per satu */
async function revealSeq(container, token, gap = 1500) {
  const ps = $$('p', container);
  ps.forEach(p => p.classList.remove('in'));
  const btn = container.parentElement.querySelector('.btn.pop-hidden');
  if (btn) btn.classList.remove('show');
  for (const p of ps) {
    if (token !== typeToken) return;
    p.classList.add('in');
    await sleep(skipTyping ? 120 : gap);
  }
  if (token === typeToken && btn) btn.classList.add('show');
}

/* ============================================================
   1. PIN
   ============================================================ */
(function pinPage() {
  const len = CONFIG.pin.length;
  const dots = $('#pinDots'), msg = $('#pinMsg'), pad = $('#keypad'), lock = $('#lock');
  let val = '', busy = false;
  for (let i = 0; i < len; i++) dots.appendChild(document.createElement('i'));
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'];
  keys.forEach(k => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'key' + (k === 'del' || k === 'ok' ? ' fn' : '') + (k === 'ok' ? ' ok' : '');
    b.dataset.k = k;
    b.textContent = k === 'del' ? '⌫' : k === 'ok' ? '✓' : k;
    b.setAttribute('aria-label', k === 'del' ? 'Hapus' : k === 'ok' ? 'Konfirmasi' : 'Angka ' + k);
    pad.appendChild(b);
  });
  function render() { $$('i', dots).forEach((d, i) => d.classList.toggle('on', i < val.length)); }
  function press(k) {
    if (busy) return;
    msg.textContent = '';
    if (k === 'del') val = val.slice(0, -1);
    else if (k === 'ok') return submit();
    else if (val.length < len) val += k;
    render();
  }
  async function submit() {
    if (val === CONFIG.pin) {
      busy = true;
      lock.classList.add('open');
      const r = lock.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 90);
      startMusic();
      await sleep(1300);
      unlockedApp = true;
      $('#music').hidden = false;
      go('splash');
    } else {
      msg.textContent = 'Upss, PIN-nya belum tepat. Coba lagi ya!';
      dots.classList.remove('err'); void dots.offsetWidth; dots.classList.add('err');
      val = ''; render();
    }
  }
  pad.addEventListener('click', e => { const b = e.target.closest('.key'); if (b) press(b.dataset.k); });
  document.addEventListener('keydown', e => {
    if (currentId !== 'pin') return;
    if (/^\d$/.test(e.key)) press(e.key);
    else if (e.key === 'Backspace') press('del');
    else if (e.key === 'Enter') press('ok');
  });
})();

/* ---------- musik ---------- */
const bgm = $('#bgm');
let musicOn = true;
function startMusic() {
  bgm.volume = .7;
  const p = bgm.play();
  if (p && p.catch) p.catch(() => { musicOn = false; syncMusicBtn(); });
  syncMusicBtn();
}
function syncMusicBtn() {
  const b = $('#music');
  const playing = musicOn && !bgm.paused;
  b.classList.toggle('playing', playing);
  b.classList.toggle('muted', !playing);
}
$('#music').addEventListener('click', () => {
  if (bgm.paused) { musicOn = true; bgm.play().catch(() => {}); } else { musicOn = false; bgm.pause(); }
  setTimeout(syncMusicBtn, 50);
});
bgm.addEventListener('play', syncMusicBtn);
bgm.addEventListener('pause', syncMusicBtn);

/* ============================================================
   SPLASH -> OPENING
   ============================================================ */
hooks.splash = async token => {
  await sleep(3200);
  if (token === typeToken) go('opening');
};
$('#scene-splash').addEventListener('click', () => { if (currentId === 'splash') go('opening'); });

hooks.opening = async token => {
  const btn = $('#btnStart');
  btn.classList.remove('show');
  $('#opTitle').textContent = ''; $('#opSub').textContent = ''; $('#opPara').textContent = '';
  Confetti.burst(innerWidth / 2, innerHeight * .3, 40);
  if (!await typeInto($('#opTitle'), 'HEY, KHEYLA! ❤️', 70, token)) return;
  await sleep(250);
  if (!await typeInto($('#opSub'), 'Welcome to your little special place.', 42, token)) return;
  await sleep(300);
  if (!await typeInto($('#opPara'), 'Aku sengaja membuat sesuatu yang spesial untuk kamu. Mungkin sederhana, tapi aku berharap kamu bisa menikmati setiap bagian yang sudah aku siapkan.', 26, token)) return;
  btn.classList.add('show');
};
// jaring pengaman: tombol tampil walau animasi terputus
$('#btnStart').addEventListener('click', () => go('story'));

/* ============================================================
   CERITA & PESAN
   ============================================================ */
hooks.story = token => revealSeq($('#storyCard'), token, 1700);
hooks.message = token => revealSeq($('#messageCard'), token, 1900);

/* ============================================================
   HARAPAN
   ============================================================ */
(function wishes() {
  const grid = $('#wishGrid'), count = $('#wishCount');
  let opened = 0;
  WISHES.forEach((w, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'wish';
    b.setAttribute('aria-label', 'Buka harapan ' + (i + 1));
    b.innerHTML =
      '<div class="in"><div class="f"><span class="n">' + (i + 1) + '</span><span class="h">💌</span><span class="t">buka</span></div>' +
      '<div class="b"><small>HARAPAN ' + (i + 1) + '</small>' + w + '</div></div>';
    b.addEventListener('click', () => {
      if (b.classList.contains('open')) return;
      b.classList.add('open');
      opened++;
      count.textContent = opened + ' / ' + WISHES.length + ' terbuka';
      const r = b.getBoundingClientRect();
      Confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 28);
      markNext();
      if (opened === WISHES.length) toast('Semua harapan sudah terbuka ✨');
    });
    grid.appendChild(b);
  });
  function markNext() {
    $$('.wish', grid).forEach(x => x.classList.remove('next'));
    const n = $('.wish:not(.open)', grid);
    if (n) n.classList.add('next');
  }
  markNext();
})();

/* ============================================================
   GALERI
   ============================================================ */
(function gallery() {
  const photos = CONFIG.photos;
  const imgs = [$('#mainPolaroid .a'), $('#mainPolaroid .b')];
  const cap = $('#galCap'), thumbs = $('#thumbs'), main = $('#mainPolaroid');
  const placeholder = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#ebe0ff"/>' +
    '<path d="M200 300c-50-35-56-66-46-82 10-15 34-15 46 4 12-19 36-19 46-4 10 16 4 47-46 82z" fill="#c4abff"/>' +
    '<text x="200" y="360" font-family="sans-serif" font-size="18" fill="#7b5ad8" text-anchor="middle">Ganti foto di</text>' +
    '<text x="200" y="386" font-family="sans-serif" font-size="18" fill="#7b5ad8" text-anchor="middle">assets/photos/</text></svg>');
  let idx = 0, front = 0, timer = null, started = false;

  imgs.forEach(im => im.addEventListener('error', () => { if (im.src !== placeholder) im.src = placeholder; }));

  photos.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'thumb'; b.style.setProperty('--r', (i % 2 ? 3 : -3) + 'deg');
    b.setAttribute('aria-label', 'Foto ' + (i + 1));
    const im = document.createElement('img');
    im.src = p.src; im.alt = ''; im.draggable = false;
    im.addEventListener('error', () => { im.src = placeholder; });
    b.appendChild(im);
    b.addEventListener('click', () => { show(i); restart(); });
    thumbs.appendChild(b);
    new Image().src = p.src; // preload
  });

  function show(i, first) {
    idx = (i + photos.length) % photos.length;
    const p = photos[idx];
    if (!first) front = 1 - front;
    const inn = imgs[front], out = imgs[1 - front];
    inn.src = p.src; inn.alt = p.caption || '';
    inn.classList.remove('show'); void inn.offsetWidth; inn.classList.add('show');
    if (!first) out.classList.remove('show');
    cap.textContent = p.caption || '';
    $$('.thumb', thumbs).forEach((t, k) => t.classList.toggle('on', k === idx));
    const on = $('.thumb.on', thumbs);
    if (on && on.scrollIntoView) { try { thumbs.scrollTo({ left: on.offsetLeft - thumbs.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' }); } catch (e) {} }
  }
  function restart() { clearInterval(timer); timer = setInterval(() => show(idx + 1), 4800); }
  function stop() { clearInterval(timer); timer = null; }

  $('#galPrev').addEventListener('click', () => { show(idx - 1); restart(); });
  $('#galNext').addEventListener('click', () => { show(idx + 1); restart(); });

  // zoom / lightbox
  const lb = $('#lightbox'), lbImg = $('img', lb), lbCap = $('#lbCap');
  function openLb() {
    lbImg.src = imgs[front].src; lbCap.textContent = photos[idx].caption || '';
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); stop();
  }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); if (currentId === 'gallery') restart(); }
  main.addEventListener('click', openLb);
  main.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });
  lb.addEventListener('click', closeLb);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  // geser (swipe)
  let sx = null;
  main.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  main.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 40) { show(idx + (dx < 0 ? 1 : -1)); restart(); }
  });

  hooks.gallery = () => { if (!started) { show(0, true); started = true; } restart(); };
  // hentikan slideshow saat keluar dari galeri
  const mo = new MutationObserver(() => { if (!$('#scene-gallery').classList.contains('active')) stop(); });
  mo.observe($('#scene-gallery'), { attributes: true, attributeFilter: ['class'] });
})();

/* ============================================================
   ULANG TAHUN
   ============================================================ */
(function birthday() {
  const bal = $('#balloons');
  const cols = ['#ff9fc8', '#c4abff', '#ffffff', '#a98aff', '#ffd9ea', '#e9a8ff'];
  for (let i = 0; i < 9; i++) {
    const b = document.createElement('i');
    b.className = 'balloon';
    b.style.cssText = '--c:' + cols[i % cols.length] + ';left:' + (4 + i * 11) + '%;--d:' + rand(9, 15).toFixed(1) + 's;--dl:' + (-rand(0, 12)).toFixed(1) + 's;';
    bal.appendChild(b);
  }
  const cake = $('#cake'), line = $('#wishLine'), blow = $('#btnBlow');
  hooks.birthday = () => {
    cake.classList.remove('out'); line.classList.remove('show');
    blow.textContent = 'Tiup Lilin 🕯️';
    setTimeout(() => { Confetti.burst(innerWidth * .25, innerHeight * .4, 70); Confetti.burst(innerWidth * .75, innerHeight * .4, 70); Confetti.rain(3500); }, 350);
  };
  blow.addEventListener('click', () => {
    if (cake.classList.contains('out')) { hooks.birthday(); return; }
    cake.classList.add('out');
    line.classList.add('show');
    blow.textContent = 'Nyalakan Lagi ✨';
    const r = cake.getBoundingClientRect();
    Confetti.burst(r.left + r.width / 2, r.top, 140);
    Confetti.rain(2500);
  });
})();

/* ============================================================
   SURAT
   ============================================================ */
hooks.letter = () => {
  const env = $('#envelope'), paper = $('#paper'), btn = $('#btnLetterNext'), txt = $('#letterText');
  env.classList.remove('open', 'gone'); env.hidden = false;
  paper.hidden = true; txt.textContent = ''; btn.classList.remove('show');
};
(function letter() {
  const env = $('#envelope'), paper = $('#paper'), btn = $('#btnLetterNext'), txt = $('#letterText');
  env.addEventListener('click', async () => {
    if (env.classList.contains('open')) return;
    const token = typeToken;
    env.classList.add('open');
    await sleep(1000);
    if (token !== typeToken) return;
    env.classList.add('gone');
    await sleep(500);
    if (token !== typeToken) return;
    paper.hidden = false;
    skipTyping = false;
    await sleep(700);
    if (await typeInto(txt, LETTER_TEXT, 34, token, true)) btn.classList.add('show');
  });
})();

/* ============================================================
   HADIAH TERKUNCI / TERBUKA
   ============================================================ */
const giftEls = {
  box: $('#giftbox'), rays: $('#rays'), flash: $('#flash'), btn: $('#btnGift'),
  d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS')
};
let giftRunning = false;
const pad2 = n => String(n).padStart(2, '0');

function jakartaNow() {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      timeZone: CONFIG.timezone, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    }).format(new Date()).replace(/\./g, ':');
  } catch (e) { return ''; }
}

function renderCountdown() {
  const diff = Math.max(0, UNLOCK_TS - Date.now());
  const s = Math.floor(diff / 1000);
  giftEls.d.textContent = pad2(Math.floor(s / 86400));
  giftEls.h.textContent = pad2(Math.floor(s % 86400 / 3600));
  giftEls.m.textContent = pad2(Math.floor(s % 3600 / 60));
  giftEls.s.textContent = pad2(s % 60);
  const now = jakartaNow();
  $('#jktNow').textContent = now ? 'Waktu Jakarta sekarang: ' + now + ' WIB' : '';
}

function resetGiftScene() {
  giftEls.box.classList.remove('open');
  giftEls.rays.classList.remove('on');
  giftEls.btn.classList.add('locked');
  giftEls.btn.setAttribute('aria-disabled', 'true');
  giftEls.btn.textContent = '🔒 Buka Hadiah';
  $('#countdown').hidden = false; $('#comeBack').hidden = false; $('#giftWhen').hidden = false; $('#jktNow').hidden = false;
  $('#giftLead').textContent = 'Your final surprise is waiting...';
}

hooks.gift = async token => {
  giftRunning = false;
  resetGiftScene();
  renderCountdown();
  if (isUnlocked()) openSequence(token);
};

giftEls.btn.addEventListener('click', () => {
  if (isUnlocked()) { openSequence(typeToken); return; }
  giftEls.btn.classList.remove('shake'); void giftEls.btn.offsetWidth; giftEls.btn.classList.add('shake');
  giftEls.box.classList.remove('locked-pulse'); void giftEls.box.offsetWidth; giftEls.box.classList.add('locked-pulse');
  toast('Belum waktunya… come back on December 13th 💜');
});

async function openSequence(token) {
  if (giftRunning) return;
  giftRunning = true;
  $('#giftLead').textContent = 'Waktunya tiba… ✨';
  giftEls.btn.classList.remove('locked');
  giftEls.btn.setAttribute('aria-disabled', 'false');
  giftEls.btn.textContent = '🎁 Terbuka!';
  await sleep(900);
  if (token !== typeToken) return giftRunning = false;
  giftEls.rays.classList.add('on');
  giftEls.box.classList.add('open');
  giftEls.flash.classList.remove('go'); void giftEls.flash.offsetWidth; giftEls.flash.classList.add('go');
  const r = giftEls.box.getBoundingClientRect();
  Confetti.burst(r.left + r.width / 2, r.top + 30, 200);
  await sleep(700);
  Confetti.burst(innerWidth * .2, innerHeight * .5, 90);
  Confetti.burst(innerWidth * .8, innerHeight * .5, 90);
  Confetti.rain(3500);
  await sleep(2600);
  if (token !== typeToken) return giftRunning = false;
  giftRunning = false;
  go('final');
}

/* tiap detik: update hitung mundur; buka otomatis kalau sedang di halaman hadiah */
setInterval(() => {
  if (currentId === 'gift') {
    renderCountdown();
    if (isUnlocked() && !giftRunning) openSequence(typeToken);
  }
}, 1000);

/* ---------- halaman hadiah terakhir ---------- */
hooks.final = async token => {
  const box = $('#finalSlots');
  box.innerHTML = '';
  const g = CONFIG.finalGift;
  setTimeout(() => { Confetti.rain(4000); Confetti.burst(innerWidth / 2, innerHeight * .3, 120); }, 300);

  if (g.photo) {
    const fig = document.createElement('figure');
    fig.className = 'polaroid'; fig.hidden = true;
    const im = document.createElement('img');
    im.alt = 'Foto hadiah'; im.onload = () => { fig.hidden = false; }; im.onerror = () => fig.remove();
    im.src = g.photo;
    fig.appendChild(im); box.appendChild(fig);
  }
  if (g.video) {
    const v = document.createElement('video');
    v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.hidden = true;
    v.addEventListener('loadedmetadata', () => { v.hidden = false; });
    v.addEventListener('error', () => v.remove());
    v.src = g.video;
    box.appendChild(v);
  }
  if (g.letter) {
    const card = document.createElement('div');
    card.className = 'glass card secret';
    card.innerHTML = '<h3></h3><p class="hand"></p>';
    $('h3', card).textContent = g.letterTitle || 'Surat Rahasia';
    box.appendChild(card);
    const target = $('.hand', card);
    await sleep(900);
    await typeInto(target, g.letter, 30, token, true);
  }
};
$('#btnReplay').addEventListener('click', () => {
  $$('video', $('#finalSlots')).forEach(v => v.pause());
  go('opening');
});

/* ============================================================
   INIT
   ============================================================ */
buildDots();
document.addEventListener('visibilitychange', () => { if (document.hidden) bgm.pause(); else if (unlockedApp && musicOn) bgm.play().catch(() => {}); });
