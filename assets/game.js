(() => {
  const $ = id => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k) } catch (e) { return null } },
    set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} }
  };
  const key = location.pathname.replace(/index\.html$/, '').split('/').filter(Boolean).pop() || 'game';
  const file = location.protocol === 'file:';
  const C = {};
  const readColors = () => {
    const s = getComputedStyle(document.documentElement);
    ['bg', 'fg', 'muted', 'line', 'card', 'tile', 'accent', 'o', 'y', 'g', 'b', 'v', 'p'].forEach(k => C[k] = s.getPropertyValue('--' + k).trim());
  };
  readColors();

  // ---- sound ----
  let ac = null, muted = store.get('ag-mute') === '1', overlays = 0, last = 0, record = false;
  const T = s => window.I18N ? I18N.T(s) : s, L = (en, tr) => window.I18N ? I18N.pick(en, tr) : en;
  const unlock = () => {
    try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume() } catch (e) {}
  };
  ['pointerdown', 'touchend', 'click', 'keydown'].forEach(t => addEventListener(t, unlock, true));
  function tone(f, d = .08, type = 'sine', vol = .1, slide = 0) {
    if (muted || !ac) return;
    try {
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
    } catch (e) {}
  }
  const SFX = {
    tap: () => tone(620, .05, 'triangle', .07),
    score: () => tone(880, .07, 'sine', .08, 1.4),
    pop: () => tone(500, .07, 'sine', .1, 2.2),
    hit: () => tone(180, .09, 'square', .04),
    bad: () => tone(160, .2, 'sawtooth', .05, .6),
    over: () => { tone(392, .14, 'triangle', .09, .7); setTimeout(() => tone(262, .26, 'triangle', .09, .6), 120) },
    win: () => { tone(523, .1, 'triangle', .09); setTimeout(() => tone(659, .1, 'triangle', .09), 90); setTimeout(() => tone(784, .2, 'triangle', .09), 180) }
  };

  const G = window.G = {
    $, key, c: C, redraw: null, store,
    sfx(n) { SFX[n] && SFX[n]() },
    tone,
    vibe(ms = 12) { if (muted || !navigator.vibrate || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return; try { navigator.vibrate(ms) } catch (e) {} },
    rnd: n => Math.random() * n | 0,
    pick: a => a[Math.random() * a.length | 0],
    shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]] } return a },
    sleep: ms => new Promise(r => setTimeout(r, ms)),
    set(id, v) { const e = $(id); if (!e) return; if (e.textContent != v) { e.textContent = v; e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump') } },
    score(n) { G.set('score', n); if (n > last) SFX.score(); last = n },
    best(n, lower) {
      const k = 'ag-best-' + key;
      let b = +store.get(k) || 0;
      if (n != null && n > 0 && (!b || (lower ? n < b : n > b))) { if (b) record = true; b = n; store.set(k, b) }
      const e = $('best'); if (e) e.textContent = b || (lower ? '—' : 0);
      return b;
    },
    canvas(id, W, H) {
      const c = $(id), r = Math.min(window.devicePixelRatio || 1, 2);
      c.width = W * r; c.height = H * r; c.style.aspectRatio = W + ' / ' + H;
      const x = c.getContext('2d'); x.scale(r, r); return x;
    },
    pos(e, el, W, H) {
      const r = el.getBoundingClientRect();
      return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
    },
    loop(fn) {
      let t0 = performance.now(), on = true;
      const f = t => { if (!on) return; const dt = Math.max(0, Math.min((t - t0) / 1000, 1 / 30)); t0 = t; fn(dt); if (on) requestAnimationFrame(f) };
      requestAnimationFrame(f);
      return () => { on = false };
    },
    rr(x, X, Y, w, h, r, col) { x.fillStyle = col; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill() },
    dot(x, X, Y, r, col) { if (!(r > 0)) return; x.fillStyle = col; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill() },
    text(x, t, X, Y, size, col, weight = 600, align = 'center') { x.fillStyle = col; x.font = `${weight} ${size}px Geist, Inter, system-ui, sans-serif`; x.textAlign = align; x.textBaseline = 'middle'; x.fillText(T(String(t)), X, Y) },
    // mini Argun for canvas games. o: {look: angle in rad, mood: 'mutlu'|'saskin', rot, sx, sy}
    av(x, X, Y, r, o = {}) {
      const dark = matchMedia('(prefers-color-scheme: dark)').matches, ink = '#121212', cream = '#FBEDE0', orange = '#FF4A1C';
      x.save(); x.translate(X, Y); if (o.rot) x.rotate(o.rot); if (o.sx || o.sy) x.scale(o.sx || 1, o.sy || 1);
      x.strokeStyle = ink; x.lineWidth = Math.max(1.6, r * .17); x.lineCap = 'round';
      x.beginPath(); x.moveTo(0, -r * .8); x.quadraticCurveTo(-r * .2, -r * 1.12, r * .06, -r * 1.28); x.stroke();
      x.fillStyle = ink; x.beginPath(); x.moveTo(-r, r * .5);
      x.bezierCurveTo(-r * 1.06, -r * .45, -r * .55, -r * .95, 0, -r * .95); x.bezierCurveTo(r * .55, -r * .95, r * 1.06, -r * .45, r, r * .5);
      x.quadraticCurveTo(r, r * .9, r * .62, r * .9); x.lineTo(-r * .62, r * .9); x.quadraticCurveTo(-r, r * .9, -r, r * .5); x.closePath(); x.fill();
      if (dark) { x.strokeStyle = 'rgba(251,237,224,.6)'; x.lineWidth = 1.2; x.stroke() }
      G.dot(x, r * .06, -r * 1.3, Math.max(1.8, r * .22), orange);
      const ey = -r * .2, er = r * .48; G.dot(x, 0, ey, er, cream);
      if (o.mood === 'mutlu') { x.strokeStyle = ink; x.lineWidth = Math.max(1.5, r * .14); x.beginPath(); x.arc(0, ey + er * .35, er * .55, Math.PI * 1.15, Math.PI * 1.85); x.stroke() }
      else { const L = o.look == null ? 0 : er * .32, px = Math.cos(o.look || 0) * L, py = Math.sin(o.look || 0) * L, pr = o.mood === 'saskin' ? er * .32 : er * .5; G.dot(x, px, ey + py, pr, ink); G.dot(x, px + pr * .4, ey + py - pr * .45, Math.max(.8, pr * .32), cream) }
      x.fillStyle = orange; [-1, 1].forEach(sd => { x.beginPath(); x.ellipse(sd * r * .64, r * .22, r * .16, r * .09, 0, 0, 7); x.fill() });
      x.restore();
    },
    overlay(title, sub = '', cb, label) {
      const o = $('overlay');
      const again = /again|retry|try/i.test(sub) || overlays > 0;
      sub = sub.replace(/\s*·\s*(tap|press)\b.*$/i, '').replace(/^(tap|press)( or press any key)? to [^.]*$/i, '');
      label = label || (again ? 'Play again' : 'Play');
      const good = /win|clear|solved|complete|connected|sorted|flooded|untangled|peaceful|tour|perfect|cracked|lights out|moved|escaped!|done|victory|found|record/i.test(title) && !/cpu wins/i.test(title);
      if (overlays++) { (good || record ? SFX.win : SFX.over)(); G.vibe(30); react(good, record) } else G.say && G.say(null, 'selam', 0);
      record = false;
      o.innerHTML = `<div class="ov"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg>${label}</span><small>or press any key</small></div>`;
      o.hidden = false;
      const go = e => {
        G.hush && G.hush();
        if (e.type === 'keydown' && (e.repeat || ['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape'].includes(e.key))) return;
        e.preventDefault(); e.stopPropagation();
        o.hidden = true;
        o.removeEventListener('pointerdown', go);
        removeEventListener('keydown', go, true);
        last = 0; cb && cb();
      };
      setTimeout(() => { o.addEventListener('pointerdown', go); addEventListener('keydown', go, true) }, 350);
    },
    swipe(el, cb, min = 24) {
      let sx, sy, on = false;
      el.addEventListener('touchstart', e => { const t = e.touches[0]; sx = t.clientX; sy = t.clientY; on = true }, { passive: true });
      el.addEventListener('touchmove', e => { if (on && el.dataset.noscroll !== undefined) e.preventDefault() }, { passive: false });
      el.addEventListener('touchend', e => {
        if (!on) return; on = false;
        const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < min) return;
        cb(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'));
      });
    },
    // arrows / WASD + swipe on element
    dir(el, cb) {
      const K = { arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right', w: 'up', s: 'down', a: 'left', d: 'right' };
      addEventListener('keydown', e => { const k = K[e.key.toLowerCase()]; if (k) { e.preventDefault(); cb(k, e) } });
      if (el) G.swipe(el, cb);
    },
    keys() {
      const k = {};
      addEventListener('keydown', e => { const n = e.key.toLowerCase(); k[n] = true; if (n.startsWith('arrow') || n === ' ') e.preventDefault() });
      addEventListener('keyup', e => k[e.key.toLowerCase()] = false);
      addEventListener('blur', () => Object.keys(k).forEach(n => k[n] = false));
      return k;
    }
  };

  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { readColors(); G.redraw && G.redraw() });

  // ---- shell upgrades ----
  const backIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
  const meta = (window.GAMES || []).find(g => g.k === key), tr = (window.GAMES_TR || {})[key] || [];
  const name = meta ? L(meta.n, tr[0]) : document.title.split(' · ')[0];
  if (meta && window.I18N && I18N.lang === 'tr') document.title = name + ' · Argun Games';
  const bar = document.querySelector('.bar');
  if (bar) {
    let a = bar.querySelector('.back');
    if (!a) { a = document.createElement('a'); a.className = 'back'; a.href = '../'; const br = bar.querySelector('.brand'); if (br) br.replaceWith(a); else bar.prepend(a) }
    a.innerHTML = backIcon; a.setAttribute('aria-label', L('All games', 'Tüm oyunlar'));
    let t = bar.querySelector('.ttl'); if (!t) { t = document.createElement('div'); t.className = 'ttl'; a.after(t) }
    t.dataset.notr = ''; t.innerHTML = `<b>${name}</b><small>Argun Games</small>`;
  }
  const stage = document.querySelector('.stage');
  if (stage) {
    const tools = document.createElement('div'); tools.className = 'tools';
    const m = document.createElement('button'); m.className = 'mute'; m.setAttribute('aria-label', L('Sound', 'Ses'));
    const paint = () => m.innerHTML = muted
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M22 9l-6 6M16 9l6 6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
    paint();
    m.onclick = () => { muted = !muted; store.set('ag-mute', muted ? '1' : '0'); paint(); if (!muted) { unlock(); SFX.tap() } };
    const hint = stage.querySelector('.hint');
    if (hint) { hint.replaceWith(tools); tools.append(hint, m) } else { stage.append(tools); tools.append(m) }
    if (window.I18N) tools.append(I18N.switcher());
  }

  // ---- Argun, peeking over the console ----
  const LINES = {
    tap: [['Tap me again and I do a little hop.', 'Bir daha dokun, minik bir zıplama yaparım.'], ["I'm rooting for you!", 'Senin için tezahürat yapıyorum!'], ['Psst… the sound button is down below.', 'Psst… ses düğmesi aşağıda.'], ['One more round? I am not tired at all.', 'Bir tur daha? Hiç yorulmadım.']],
    go: [["Let's go!", 'Hadi bakalım!'], ['Good luck!', 'Bol şans!'], ['You got this.', 'Sen yaparsın.']],
    good: [['Champion! 🏆', 'Şampiyon! 🏆'], ['Nailed it!', 'Harikasın!'], ['Look at you go!', 'Şuna bak sen!']],
    record: [['New record! I am framing this. 🖼️', 'Yeni rekor! Bunu çerçeveletiyorum. 🖼️'], ['Best one yet! 🎉', 'Şimdiye kadarki en iyisi! 🎉']],
    bad: [['So close! Again?', 'Az kaldı! Bir daha?'], ['Shake it off. One more!', 'Boş ver. Bir tane daha!'], ['I believe in you. Mostly.', 'Sana inanıyorum. Çoğunlukla.'], ['That was fun to watch.', 'İzlemesi keyifliydi.']]
  };
  const pickL = k => { const l = G.pick(LINES[k]); return L(l[0], l[1]) };
  const board = document.querySelector('.board');
  const intro = meta ? L(tr[2] || meta.d, tr[3] || tr[1]) : '';
  if (board && window.ARGUN && !board.classList.contains('ghost')) {
    const peek = document.createElement('div'); peek.className = 'peek'; peek.dataset.notr = ''; peek.setAttribute('role', 'button'); peek.setAttribute('aria-label', 'Argun');
    board.append(peek);
    let ht = 0, mood = '';
    const draw = md => { if (md !== mood) { mood = md; const b = peek.querySelector('.bubble'); peek.innerHTML = ARGUN(md, 66, { float: true }); if (b) peek.prepend(b) } };
    G.say = (text, md = 'selam', ms = 6500) => {
      draw(md); text = text || intro; if (!text) return;
      let b = peek.querySelector('.bubble'); if (!b) { b = document.createElement('div'); b.className = 'bubble'; peek.prepend(b) }
      b.hidden = false; b.textContent = text; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = '';
      clearTimeout(ht); if (ms) ht = setTimeout(() => { b.hidden = true; draw('sakin') }, ms);
    };
    G.hush = () => { G.say(pickL('go'), 'mutlu', 1400) };
    peek.addEventListener('pointerdown', e => {
      e.stopPropagation(); const svg = peek.querySelector('.argun'); svg.classList.remove('hop'); void svg.getBoundingClientRect(); svg.classList.add('hop');
      G.tone(700, .06, 'triangle', .06, 1.5);
      const b = peek.querySelector('.bubble'); G.say(b && !b.hidden ? pickL('tap') : intro, G.pick(['selam', 'mutlu', 'dusunuyor']), 5000);
    });
    draw('selam'); setTimeout(() => G.say(intro, 'selam', 8000), 450);
  }
  function react(good, rec) { if (!G.say) return; if (rec) G.say(pickL('record'), 'mutlu', 0); else if (good) G.say(pickL('good'), 'mutlu', 0); else G.say(pickL('bad'), G.pick(['saskin', 'dusunuyor']), 0) }

  // recently played
  try {
    const r = JSON.parse(store.get('ag-recent') || '[]').filter(x => x.k !== key);
    r.unshift({ k: key, t: Date.now() });
    store.set('ag-recent', JSON.stringify(r.slice(0, 12)));
  } catch (e) {}

  // more games
  if (window.GAMES) {
    const pool = G.shuffle(GAMES.filter(g => g.k !== key)).slice(0, 4), TRN = window.GAMES_TR || {};
    const sec = document.createElement('section'); sec.className = 'more'; sec.dataset.notr = '';
    sec.innerHTML = `<h4><span>${L('More games', 'Diğer oyunlar')}</span><a href="../${file ? 'index.html' : ''}">${L('All ' + GAMES.length + ' →', 'Tümü (' + GAMES.length + ') →')}</a></h4><div class="mini">` +
      pool.map(g => `<a href="../${g.k}/${file ? 'index.html' : ''}" style="--h:var(--${g.h})"><span class="thumb"><svg viewBox="0 0 48 48">${g.s}</svg></span>${L(g.n, (TRN[g.k] || [])[0])}</a>`).join('') + '</div>' +
      '<div class="ad" data-ad="game" hidden></div>' +
      `<footer class="gfoot"><span data-social></span><span>© 2026 argun.dev</span><span><a href="../legal/privacy/${file ? 'index.html' : ''}">${L('Privacy', 'Gizlilik')}</a> · <a href="../legal/terms/${file ? 'index.html' : ''}">${L('Terms', 'Koşullar')}</a> · <a href="../legal/imprint/${file ? 'index.html' : ''}">${L('Imprint', 'Künye')}</a> · <a href="mailto:hello@argun.dev">hello@argun.dev</a></span></footer>`;
    document.body.append(sec);
  }
  const ad = document.createElement('script'); ad.src = '../assets/ads.js?v=20261216d'; ad.onload = () => window.AG_ADS && AG_ADS.scan(); document.head.append(ad);

  if (file) document.querySelectorAll('a[href="../"]').forEach(a => a.href = '../index.html');
})();
