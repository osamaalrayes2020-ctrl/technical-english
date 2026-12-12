/* Technical English — Osama Alrayyes. Vanilla JS, offline-first. */
(function (root) {
'use strict';
const $ = (s, e) => (e || document).querySelector(s);
const $$ = (s, e) => Array.from((e || document).querySelectorAll(s));
const h = (t, attrs, ...kids) => {
  const el = document.createElement(t);
  if (attrs) for (const k in attrs) {
    if (k === 'class') el.className = attrs[k];
    else if (k === 'html') el.innerHTML = attrs[k];
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), attrs[k]);
    else el.setAttribute(k, attrs[k]);
  }
  kids.flat().forEach(k => el.append(k && k.nodeType ? k : document.createTextNode(k == null ? '' : k)));
  return el;
};

/* ---------- storage ---------- */
const mem = {};
const store = {
  get(k, d) { try { const v = root.localStorage.getItem('te.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return mem[k] !== undefined ? mem[k] : d; } },
  set(k, v) { mem[k] = v; try { root.localStorage.setItem('te.' + k, JSON.stringify(v)); } catch (e) {} }
};

/* ---------- kill switch ---------- */
fetch('switch.json', { cache: 'no-store' }).then(r => r.json()).then(sw => {
  if (sw && sw.on === false) {
    document.body.classList.add('killed');
    $('#killed-msg').textContent = sw.message || '';
  }
}).catch(() => {});

/* ---------- narration: start inside the tap, including on Safari ---------- */
let cur = null;
const timeLabel = n => Number.isFinite(n) ? Math.floor(n / 60) + ':' + String(Math.floor(n % 60)).padStart(2, '0') : '0:00';
function player(url, words = []) {
  const status = h('span', { class: 'player-status', role: 'status' }, 'جاهز للاستماع');
  const times = h('span', { class: 'audio-times en', 'aria-hidden': 'true' }, '0:00');
  const seek = h('input', { class: 'seek', type: 'range', min: '0', max: '100', step: '.1', value: '0', 'aria-label': 'موضع التشغيل', disabled: '' });
  const speed = h('select', { class: 'speed', 'aria-label': 'سرعة الصوت' },
    [0.75, 1, 1.25, 1.5].map(n => h('option', { value: n }, n + '×')));
  speed.value = String(store.get('speed', 1));
  let ctl = null, aud = null, state = 'ready', marked = -1;
  const toggle = h('button', { class: 'audio-play', type: 'button', onclick: tap }, '▶ اسمع الشرح');
  const stopBtn = h('button', { class: 'audio-stop', type: 'button', disabled: '', onclick: () => ctl && ctl.stop() }, '■ أوقف وأعد للصفر');
  const set = (next, text, action) => {
    state = next;
    status.textContent = text;
    toggle.textContent = action;
    stopBtn.disabled = !['loading', 'playing', 'paused'].includes(next);
  };
  function clearMarks() {
    if (marked >= 0) words.forEach(w => w.classList.remove('now', 'done'));
    marked = -1;
  }
  function reflect() {
    if (!aud) return;
    const d = aud.duration;
    const known = Number.isFinite(d) && d > 0;
    seek.disabled = !known;
    seek.value = known ? 100 * aud.currentTime / d : 0;
    times.textContent = timeLabel(aud.currentTime) + (known ? ' / ' + timeLabel(d) : '');
    if (!words.length || !known || (aud.currentTime === 0 && aud.paused)) return;
    const i = Math.min(words.length - 1, Math.floor(aud.currentTime / d * words.length));
    if (marked === i) return;
    marked = i;
    words.forEach((w, k) => { w.classList.toggle('now', k === i); w.classList.toggle('done', k < i); });
  }
  function tap() {
    if (!url) return;
    if (ctl && (state === 'playing' || state === 'loading')) {
      aud.pause();
      set('paused', 'الصوت متوقّف مؤقتًا', '▶ كمّل');
      return;
    }
    if (!ctl) {
      if (cur) cur.stop();
      const media = h('audio', { preload: 'none', playsinline: '' });
      aud = media;
      box.append(media);
      media.src = url;
      const mine = { stop() {
        if (ctl !== mine) return;
        ctl = null;
        aud = null;
        if (cur === mine) cur = null;
        media.pause();
        media.removeAttribute('src');
        media.load();
        media.remove();
        clearMarks();
        seek.value = 0;
        seek.disabled = true;
        times.textContent = '0:00';
        set('ready', 'جاهز للاستماع', '▶ اسمع الشرح');
      } };
      ctl = cur = mine;
      const active = () => ctl === mine;
      const fail = () => {
        if (!active()) return;
        mine.stop();
        set('error', 'الصوت ما فتح. تأكّد من الاتصال وجرّب كمان مرة.', '↻ جرّب مرة ثانية');
      };
      media.addEventListener('playing', () => { if (active() && !media.paused) set('playing', 'الصوت شغّال', 'Ⅱ وقّف مؤقتًا'); });
      media.addEventListener('waiting', () => { if (active() && !media.paused) set('loading', 'جاري تحميل الصوت…', 'Ⅱ وقّف مؤقتًا'); });
      media.addEventListener('pause', () => { if (active() && !media.ended && media.paused) set('paused', 'الصوت متوقّف مؤقتًا', '▶ كمّل'); });
      media.addEventListener('ended', () => { if (active()) { clearMarks(); set('ended', 'خلص الشرح', '↻ اسمع من الأول'); } });
      media.addEventListener('error', fail);
      ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked'].forEach(e => media.addEventListener(e, () => { if (active()) reflect(); }));
    }
    if (aud.ended) aud.currentTime = 0;
    set('loading', 'جاري تحميل الصوت…', 'Ⅱ وقّف مؤقتًا');
    const media = aud, mine = ctl;
    media.playbackRate = Number(speed.value) || 1;
    // Do not await a download or another promise before play(); iOS needs this tap.
    media.play().catch(err => {
      if (ctl !== mine || err.name === 'AbortError') return;
      mine.stop();
      set('error', 'الصوت ما فتح. تأكّد من الاتصال وجرّب كمان مرة.', '↻ جرّب مرة ثانية');
    });
  }
  seek.addEventListener('input', () => { if (aud && Number.isFinite(aud.duration)) aud.currentTime = +seek.value * aud.duration / 100; });
  speed.addEventListener('change', () => {
    store.set('speed', Number(speed.value));
    if (aud) aud.playbackRate = Number(speed.value) || 1;
  });
  const box = h('div', { class: 'step-player' },
    h('div', { class: 'player-row' }, toggle, stopBtn, speed),
    h('div', { class: 'player-track' }, seek, times), status);
  if (!url) { toggle.disabled = true; status.textContent = 'هذا الجزء بدون تسجيل'; }
  return box;
}

/* ---------- word dictionary ---------- */
function dictFor(ch) {
  const d = {};
  (ch.terms || []).forEach(([en, ar, def]) => { d[en.toLowerCase()] = { en, ar, def }; });
  return d;
}
function lookup(dict, w) {
  const k = w.toLowerCase().replace(/[^a-z’'\- ]/g, '').trim();
  if (dict[k]) return dict[k];
  // plural / 3rd-person fallbacks: loads->load, stretches->stretch, forces->force
  const tries = [k.replace(/s$/, ''), k.replace(/es$/, ''), k.replace(/ies$/, 'y'), k.replace(/(s|es)$/, '') + 'e'];
  for (const t of tries) if (t && dict[t]) return dict[t];
  // word inside a multiword key: "stressed" -> "stress"
  for (const t of tries) if (t) for (const key in dict) if (key.split(' ').includes(t)) return dict[key];
  return null;
}
function showSheet(item, raw) {
  closeSheet();
  const ov = h('div', { class: 'overlay', onclick: closeSheet });
  const sh = h('div', { class: 'sheet' },
    h('button', { class: 'x', onclick: closeSheet }, '✕'),
    h('h4', { class: 'en' }, item ? item.en : raw),
    h('div', { class: 'm' }, item ? item.ar : 'غير مسجّلة بقاموس الفصل بعد'),
    item && item.def ? h('div', { class: 'd' }, item.def) : null);
  document.body.append(ov, sh);
}
function closeSheet() { $$('.sheet,.overlay').forEach(e => e.remove()); }

/* wrap paragraph text into tappable word spans, key terms highlighted */
function wordSpans(text, keys, dict) {
  const frag = document.createDocumentFragment();
  const spans = [];
  const norm = s => s.toLowerCase().replace(/[^a-z’'\- ]/g, '');
  const keySet = (keys || []).map(k => norm(k));
  const words = text.split(/(\s+)/);
  let i = 0;
  while (i < words.length) {
    if (/^\s+$/.test(words[i])) { frag.append(words[i]); i++; continue; }
    // try multiword key match (up to 4 words)
    let matched = null, take = 1;
    for (let len = Math.min(4, words.length - i); len >= 1; len--) {
      const phrase = words.slice(i, i + len).join(' ');
      if (keySet.includes(norm(phrase))) { matched = phrase; take = len; break; }
    }
    const txt = matched || words[i];
    const isKey = !!matched || keySet.includes(norm(words[i]));
    const sp = h('span', { class: 'w' + (isKey ? ' key' : ''), onclick: () => showSheet(lookup(dict, txt), txt) }, txt);
    frag.append(sp); spans.push(sp);
    i += take;
  }
  return { frag, spans };
}

/* ---------- SVG diagrams ---------- */
const DIAGRAMS = {
  vector() {
    return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="320" height="170" fill="#fffdf6" rx="10"/>
<text x="70" y="26" font-size="13" fill="#1c2340" font-family="Georgia" text-anchor="middle">Vector = magnitude + direction</text>
<line x1="70" y1="120" x2="70" y2="50" stroke="#c9a227" stroke-width="4" marker-end="url(#ah)" style="stroke-dasharray:80;stroke-dashoffset:80;animation:drawline 1.4s ease forwards"/>
<text x="86" y="85" font-size="12" fill="#6f6a5c" font-family="Georgia">load</text>
<text x="70" y="140" font-size="11" fill="#6f6a5c" text-anchor="middle">vertically downwards ↓</text>
<text x="230" y="26" font-size="13" fill="#1c2340" font-family="Georgia" text-anchor="middle">Scalar = magnitude only</text>
<text x="230" y="90" font-size="26" fill="#c9a227" font-family="Georgia" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">25 °C</text>
<text x="230" y="115" font-size="11" fill="#6f6a5c" text-anchor="middle">just a number</text>
<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#c9a227"/></marker></defs>
</svg>`;
  },
  cables() {
    return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="180" fill="#fffdf6" rx="10"/>
<text x="80" y="20" font-size="12" fill="#1c2340" text-anchor="middle" font-family="Georgia">thick cable · A = 100 mm²</text>
<rect x="74" y="30" width="12" height="90" rx="5" fill="#1c2340" style="transform-origin:80px 30px;animation:stretch 2.4s ease-in-out infinite"/>
<polygon points="60,124 100,124 92,150 68,150" fill="#b8933d"/>
<text x="80" y="166" font-size="11" fill="#1e7a4f" text-anchor="middle">stretches slightly ✓ 10 MPa</text>
<text x="240" y="20" font-size="12" fill="#1c2340" text-anchor="middle" font-family="Georgia">thin cable · A = 50 mm²</text>
<line x1="234" y1="30" x2="234" y2="86" stroke="#1c2340" stroke-width="5"/>
<line x1="246" y1="98" x2="246" y2="120" stroke="#1c2340" stroke-width="5"/>
<path d="M234 86 L240 92 L246 98" stroke="#b3261e" stroke-width="2.5" fill="none"/>
<polygon points="228,124 264,124 258,150 234,150" fill="#b8933d" style="animation:drop 1.2s ease infinite alternate"/>
<text x="240" y="166" font-size="11" fill="#b3261e" text-anchor="middle">breaks ✗ 20 MPa</text>
</svg>`;
  },
  curve() {
    return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="190" fill="#fffdf6" rx="10"/>
<line x1="40" y1="160" x2="300" y2="160" stroke="#1c2340" stroke-width="1.6"/>
<line x1="40" y1="160" x2="40" y2="15" stroke="#1c2340" stroke-width="1.6"/>
<text x="170" y="180" font-size="11" fill="#6f6a5c" text-anchor="middle" font-family="Georgia">strain →</text>
<text x="22" y="90" font-size="11" fill="#6f6a5c" text-anchor="middle" font-family="Georgia" transform="rotate(-90 22 90)">stress →</text>
<path d="M40 160 L180 62 Q 215 50 250 30" fill="none" stroke="#c9a227" stroke-width="3.5" style="stroke-dasharray:330;stroke-dashoffset:330;animation:drawline 2.6s ease forwards"/>
<line x1="180" y1="62" x2="180" y2="160" stroke="#b3261e" stroke-width="1.4" stroke-dasharray="4 4" style="opacity:0;animation:fadein .8s 1.8s forwards"/>
<text x="180" y="52" font-size="10.5" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein .8s 1.8s forwards">limit of proportionality</text>
<text x="100" y="120" font-size="10.5" fill="#1e7a4f" style="opacity:0;animation:fadein .8s 1s forwards">proportional ✓</text>
<text x="238" y="60" font-size="10.5" fill="#b3261e" style="opacity:0;animation:fadein .8s 2.2s forwards">disproportional</text>
</svg>`;
  },
  loadtypes() {
    const cell = (x, y, icon, en, ar) => `
<rect x="${x}" y="${y}" width="95" height="105" rx="10" fill="#faf5e8" stroke="#b8933d"/>
<text x="${x + 47}" y="${y + 16}" font-size="13" text-anchor="middle" fill="#1c2340" font-family="Georgia" font-weight="bold">${en}</text>
${icon}
<text x="${x + 47}" y="${y + 96}" font-size="11" text-anchor="middle" fill="#6f6a5c">${ar}</text>`;
    return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="240" fill="#fffdf6" rx="10"/>
${cell(8, 8, `<rect x="40" y="48" width="30" height="30" fill="#1c2340" style="opacity:0;animation:fadein .6s .1s forwards"/><line x1="55" y1="30" x2="55" y2="48" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>`, 'dead', 'ثابت: الوزن الذاتي')}
${cell(113, 8, `<circle cx="152" cy="46" r="7" fill="#1c2340" style="opacity:0;animation:fadein .6s .3s forwards"/><circle cx="168" cy="46" r="7" fill="#1c2340" style="opacity:0;animation:fadein .6s .45s forwards"/><rect x="146" y="54" width="28" height="24" rx="4" fill="#b8933d"/>`, 'live', 'بيتغيّر: ناس، أثاث')}
${cell(218, 8, `<rect x="250" y="50" width="30" height="8" fill="#b8933d"/><rect x="262" y="34" width="7" height="16" fill="#1c2340"/>`, 'static', 'ساكن: ما بتحرّك')}
${cell(8, 122, `<path d="M40 150 L66 150 L60 168 L46 168 Z" fill="#1c2340" style="animation:drop 1s ease infinite alternate"/><line x1="40" y1="176" x2="66" y2="176" stroke="#b8933d" stroke-width="3"/>`, 'dynamic', 'صدمة: impulse')}
${cell(113, 122, `<line x1="160" y1="134" x2="160" y2="168" stroke="#c9a227" stroke-width="3.5" marker-end="url(#ah2)"/><circle cx="160" cy="172" r="3.5" fill="#b3261e"/>`, 'point', 'مركّز على نقطة')}
${cell(218, 122, `<line x1="232" y1="146" x2="232" y2="166" stroke="#c9a227" stroke-width="2.4" marker-end="url(#ah2)"/><line x1="250" y1="146" x2="250" y2="166" stroke="#c9a227" stroke-width="2.4" marker-end="url(#ah2)"/><line x1="268" y1="146" x2="268" y2="166" stroke="#c9a227" stroke-width="2.4" marker-end="url(#ah2)"/><rect x="228" y="168" width="48" height="5" fill="#1c2340"/>`, 'UDL', 'موزّع بانتظام')}
<defs><marker id="ah2" markerWidth="7" markerHeight="7" refX="5" refY="2.5" orient="auto"><path d="M0,0 L5,2.5 L0,5 Z" fill="#c9a227"/></marker></defs>
</svg>`;
  },
  forces5() {
    const bar=(x,y,w2,h2)=>`<rect x="${x}" y="${y}" width="${w2}" height="${h2}" rx="4" fill="#b8933d"/>`;
    return `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="250" fill="#fffdf6" rx="10"/>
<text x="52" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">tension</text>
<line x1="20" y1="52" x2="6" y2="52" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/><line x1="84" y1="52" x2="98" y2="52" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
${bar(22,42,60,20)}
<text x="160" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">compression</text>
<line x1="118" y1="52" x2="132" y2="52" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)" transform="rotate(180 125 52)"/><line x1="202" y1="52" x2="188" y2="52" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)" transform="rotate(180 195 52)"/>
${bar(134,42,52,20)}
<text x="268" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">bending</text>
<path d="M232 40 Q268 78 304 40" fill="none" stroke="#b8933d" stroke-width="9" stroke-linecap="round"/>
<line x1="268" y1="22" x2="268" y2="38" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<text x="80" y="112" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">torsion / torque</text>
<rect x="40" y="126" width="80" height="18" rx="9" fill="#b8933d"/>
<path d="M46 126 A 12 12 0 0 1 58 122" fill="none" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<path d="M114 144 A 12 12 0 0 1 102 150" fill="none" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<text x="230" y="112" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">shear</text>
${bar(190,120,70,16)}${bar(200,140,70,16)}
<line x1="196" y1="112" x2="196" y2="122" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<line x1="276" y1="164" x2="276" y2="154" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<text x="160" y="196" font-size="11.5" fill="#6f6a5c" text-anchor="middle">stretch · squash · bend · twist · scissor</text>
<text x="160" y="216" font-size="11.5" fill="#6f6a5c" text-anchor="middle">شد · سحق · انحناء · لفّ · قص</text>
</svg>`;
  },
  beam() {
    return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="190" fill="#fffdf6" rx="10"/>
<path d="M30 70 Q160 130 290 70" fill="none" stroke="#b8933d" stroke-width="16" stroke-linecap="round" style="stroke-dasharray:300;stroke-dashoffset:300;animation:drawline 2s ease forwards"/>
<path d="M30 70 Q160 116 290 70" fill="none" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="5 4" style="opacity:0;animation:fadein 1s 1.4s forwards"/>
<text x="160" y="128" font-size="10.5" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s 1.4s forwards">neutral axis — free from stress</text>
<line x1="160" y1="16" x2="160" y2="40" stroke="#c9a227" stroke-width="3.5" marker-end="url(#ah2)"/>
<polygon points="26,86 44,86 35,100" fill="#1c2340"/><polygon points="276,86 294,86 285,100" fill="#1c2340"/>
<text x="160" y="60" font-size="10.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .8s forwards">compression ↑ · tension ↓</text>
<text x="160" y="176" font-size="11.5" fill="#6f6a5c" text-anchor="middle">simply supported beam — sagging</text>
</svg>`;
  },
  failures() {
    return `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="250" fill="#fffdf6" rx="10"/>
<text x="56" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">fracture</text>
<rect x="16" y="30" width="36" height="14" rx="3" fill="#b8933d"/><rect x="60" y="30" width="36" height="14" rx="3" fill="#b8933d" transform="rotate(8 60 30)"/>
<path d="M52 30 L58 38 L50 44" stroke="#b3261e" stroke-width="2" fill="none"/>
<text x="56" y="62" font-size="10" fill="#6f6a5c" text-anchor="middle">tension</text>
<text x="160" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">crush</text>
<rect x="132" y="38" width="56" height="8" rx="2" fill="#b8933d"/>
<line x1="160" y1="18" x2="160" y2="32" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<text x="160" y="62" font-size="10" fill="#6f6a5c" text-anchor="middle">thick + compression</text>
<text x="264" y="18" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">buckle</text>
<path d="M264 26 Q 280 44 264 56" fill="none" stroke="#b8933d" stroke-width="6" stroke-linecap="round"/>
<line x1="264" y1="12" x2="264" y2="24" stroke="#c9a227" stroke-width="3" marker-end="url(#ah2)"/>
<text x="264" y="70" font-size="10" fill="#6f6a5c" text-anchor="middle">slender + compression</text>
<text x="160" y="100" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">bending failure</text>
<path d="M70 118 Q160 152 250 118" fill="none" stroke="#b8933d" stroke-width="10" stroke-linecap="round"/>
<path d="M150 134 L160 142 L152 146" stroke="#b3261e" stroke-width="2" fill="none"/>
<text x="160" y="166" font-size="10" fill="#6f6a5c" text-anchor="middle">fracture على جهة الشد · crush على جهة الضغط</text>
<text x="160" y="196" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">shear / torsion</text>
<rect x="110" y="206" width="46" height="12" rx="3" fill="#b8933d"/><rect x="164" y="206" width="46" height="12" rx="3" fill="#b8933d"/>
<path d="M156 206 L164 212 L156 218" stroke="#b3261e" stroke-width="2" fill="none"/>
<text x="160" y="236" font-size="10" fill="#6f6a5c" text-anchor="middle">shear = قصّ مفاجئ · torsion = كسر أو قصّ</text>
</svg>`;
  },
  equilibrium() {
    return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="170" fill="#fffdf6" rx="10"/>
<rect x="120" y="62" width="80" height="34" rx="4" fill="#b8933d"/>
<line x1="160" y1="18" x2="160" y2="54" stroke="#b3261e" stroke-width="4" marker-end="url(#ah3)" style="stroke-dasharray:40;stroke-dashoffset:40;animation:drawline 1s ease forwards"/>
<text x="172" y="34" font-size="11" fill="#b3261e" font-family="Georgia">load</text>
<line x1="160" y1="142" x2="160" y2="104" stroke="#1e7a4f" stroke-width="4" marker-end="url(#ah3)" style="stroke-dasharray:40;stroke-dashoffset:40;animation:drawline 1s .5s ease forwards"/>
<text x="172" y="132" font-size="11" fill="#1e7a4f" font-family="Georgia">reaction</text>
<line x1="90" y1="100" x2="230" y2="100" stroke="#1c2340" stroke-width="2.5"/>
<text x="160" y="160" font-size="11.5" fill="#6f6a5c" text-anchor="middle">load = reaction → equilibrium → ما في حركة</text>
<defs><marker id="ah3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="currentColor"/></marker></defs>
</svg>`;
  },
  cog() {
    return `<svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="170" fill="#fffdf6" rx="10"/>
<rect x="30" y="46" width="80" height="80" rx="6" fill="#b8933d" opacity=".85"/>
<circle cx="70" cy="86" r="5" fill="#b3261e"/>
<text x="70" y="144" font-size="10.5" fill="#6f6a5c" text-anchor="middle">inside — داخل الجسم</text>
<circle cx="210" cy="86" r="40" fill="none" stroke="#b8933d" stroke-width="14" opacity=".85"/>
<circle cx="210" cy="86" r="5" fill="#b3261e"/>
<text x="210" y="144" font-size="10.5" fill="#6f6a5c" text-anchor="middle">outside — برّا الجسم (حلقة)</text>
<text x="160" y="22" font-size="12" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">centre of gravity</text>
</svg>`;
  },
  truss() {
    const tri=(x,y,s2,fill)=>`<polygon points="${x},${y} ${x+s2},${y} ${x+s2/2},${y-s2*0.87}" fill="none" stroke="#1c2340" stroke-width="4"/>`;
    return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="190" fill="#fffdf6" rx="10"/>
<g style="stroke-dasharray:400;stroke-dashoffset:400;animation:drawline 2s ease forwards">
<line x1="30" y1="150" x2="290" y2="150" stroke="#1c2340" stroke-width="4"/>
<line x1="30" y1="150" x2="95" y2="60" stroke="#b8933d" stroke-width="4"/>
<line x1="95" y1="60" x2="160" y2="150" stroke="#b8933d" stroke-width="4"/>
<line x1="160" y1="150" x2="225" y2="60" stroke="#b8933d" stroke-width="4"/>
<line x1="225" y1="60" x2="290" y2="150" stroke="#b8933d" stroke-width="4"/>
<line x1="95" y1="60" x2="225" y2="60" stroke="#b8933d" stroke-width="4"/>
</g>
<circle cx="30" cy="150" r="4.5" fill="#c9a227"/><circle cx="160" cy="150" r="4.5" fill="#c9a227"/><circle cx="290" cy="150" r="4.5" fill="#c9a227"/><circle cx="95" cy="60" r="4.5" fill="#c9a227"/><circle cx="225" cy="60" r="4.5" fill="#c9a227"/>
<text x="160" y="30" font-size="12" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">truss — مثلثات صلبة</text>
<text x="62" y="110" font-size="10" fill="#1e7a4f">tie (شد)</text>
<text x="222" y="110" font-size="10" fill="#b3261e">strut (ضغط)</text>
<text x="160" y="176" font-size="10.5" fill="#6f6a5c" text-anchor="middle">الدوائر الذهبية = pin joints · الوصلة الملحومة الثابتة = rigid joint</text>
</svg>`;
  },
  mixdesign() {
    return `<svg viewBox="0 0 320 185" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="185" fill="#fffdf6" rx="10"/>
<text x="160" y="22" font-size="12.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">1 : 2 : 4 mix</text>
<g style="opacity:0;animation:fadein 1s .2s forwards">
<rect x="40" y="40" width="40" height="60" fill="#8a8f98"/>
<rect x="80" y="40" width="80" height="60" fill="#d9c49a"/>
<rect x="160" y="40" width="160" height="60" fill="#b8933d"/>
</g>
<text x="60" y="74" font-size="10" fill="#fff" text-anchor="middle">cement 1</text>
<text x="120" y="74" font-size="10" fill="#1c2340" text-anchor="middle">sand 2</text>
<text x="240" y="74" font-size="10" fill="#fff" text-anchor="middle">gravel 4</text>
<text x="60" y="118" font-size="10" fill="#6f6a5c" text-anchor="middle">أسمنت</text>
<text x="120" y="118" font-size="10" fill="#6f6a5c" text-anchor="middle">رمل</text>
<text x="240" y="118" font-size="10" fill="#6f6a5c" text-anchor="middle">حصى</text>
<text x="160" y="146" font-size="11" fill="#b3261e" text-anchor="middle">water-cement ratio: أقل مي = مقاومة أعلى</text>
<text x="160" y="166" font-size="10.5" fill="#6f6a5c" text-anchor="middle">plasticizer = سيولة بدون مي زايدة · retarder = وقت أطول للصب</text>
</svg>`;
  },
  prestress() {
    return `<svg viewBox="0 0 320 185" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="185" fill="#fffdf6" rx="10"/>
<text x="160" y="20" font-size="12.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">prestressing</text>
<line x1="20" y1="52" x2="300" y2="52" stroke="#1c2340" stroke-width="3.5"/>
<line x1="20" y1="52" x2="4" y2="52" stroke="#c9a227" stroke-width="3.5" marker-end="url(#ah2)"/>
<line x1="300" y1="52" x2="316" y2="52" stroke="#c9a227" stroke-width="3.5" marker-end="url(#ah2)"/>
<text x="160" y="42" font-size="10" fill="#6f6a5c" text-anchor="middle">1. شد الحديد بالماكينة قبل الصب</text>
<rect x="60" y="80" width="200" height="34" rx="5" fill="#8a8f98" style="opacity:0;animation:fadein 1s .6s forwards"/>
<line x1="66" y1="97" x2="254" y2="97" stroke="#c9a227" stroke-width="3" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="160" y="130" font-size="10" fill="#6f6a5c" text-anchor="middle">2. صب الخرسانة حوالين الحديد المشدود</text>
<text x="160" y="152" font-size="10" fill="#1e7a4f" text-anchor="middle">3. بعد الشك: الحديد trapped in tension ← مقاومة انحناء أعلى</text>
<text x="160" y="172" font-size="10.5" fill="#6f6a5c" text-anchor="middle">in-situ = بالموقع · precast = بالمصنع</text>
</svg>`;
  },
  minerals() {
    return `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="180" fill="#fffdf6" rx="10"/>
<text x="160" y="20" font-size="12.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">rock → minerals</text>
<ellipse cx="160" cy="66" rx="70" ry="30" fill="#8a8f98"/>
<circle cx="130" cy="60" r="9" fill="#c9a227"/><circle cx="168" cy="74" r="7" fill="#b3261e"/><circle cx="190" cy="58" r="8" fill="#1e7a4f"/>
<text x="160" y="112" font-size="10.5" fill="#6f6a5c" text-anchor="middle">صخر = خليط معادن (+ مواد عضوية سابقة أحيانًا)</text>
<text x="70" y="140" font-size="10.5" fill="#1c2340" text-anchor="middle">iron ore ← فلز</text>
<text x="160" y="140" font-size="10.5" fill="#1c2340" text-anchor="middle">diamond ← كشط</text>
<text x="250" y="140" font-size="10.5" fill="#1c2340" text-anchor="middle">silica ← زجاج</text>
<text x="160" y="164" font-size="10" fill="#6f6a5c" text-anchor="middle">معادن نقية، غير عضوية، من باطن الأرض</text>
</svg>`;
  },
  glasstypes() {
    return `<svg viewBox="0 0 320 250" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="250" fill="#fffdf6" rx="10"/>
<text x="55" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">annealed</text>
<rect x="25" y="26" width="60" height="40" rx="3" fill="#bcd7e8" stroke="#1c2340"/>
<path d="M40 40 L55 52 M60 34 L48 58 M70 44 L58 60" stroke="#b3261e" stroke-width="1.6"/>
<text x="55" y="82" font-size="9.5" fill="#b3261e" text-anchor="middle">شظايا حادة خطيرة ✗</text>
<text x="160" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">toughened / tempered</text>
<rect x="130" y="26" width="60" height="40" rx="3" fill="#bcd7e8" stroke="#1c2340"/>
<circle cx="142" cy="36" r="1.8" fill="#1c2340"/><circle cx="156" cy="44" r="1.8" fill="#1c2340"/><circle cx="170" cy="36" r="1.8" fill="#1c2340"/><circle cx="146" cy="54" r="1.8" fill="#1c2340"/><circle cx="168" cy="56" r="1.8" fill="#1c2340"/><circle cx="180" cy="50" r="1.8" fill="#1c2340"/><circle cx="136" cy="48" r="1.8" fill="#1c2340"/>
<text x="160" y="82" font-size="9.5" fill="#1e7a4f" text-anchor="middle">يتهشّم لحبيبات آمنة ✓</text>
<text x="265" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">laminated</text>
<rect x="235" y="26" width="60" height="40" rx="3" fill="#bcd7e8" stroke="#1c2340"/>
<rect x="235" y="44" width="60" height="5" fill="#c9a227"/>
<path d="M248 34 L262 56 M278 32 L268 60" stroke="#b3261e" stroke-width="1.6"/>
<text x="265" y="82" font-size="9.5" fill="#1e7a4f" text-anchor="middle">القطع ملتصقة بالبوليمر ✓</text>
<text x="160" y="116" font-size="11" fill="#1c2340" text-anchor="middle">ليش laminated للسيارات؟</text>
<text x="160" y="136" font-size="10" fill="#6f6a5c" text-anchor="middle">toughened ما بيتحمّل الأجسام الصغيرة المتطايرة (حجارة)</text>
<text x="160" y="156" font-size="10" fill="#6f6a5c" text-anchor="middle">laminated: زجاج–بوليمر–زجاج، قوي + القطع ما بتطير</text>
<text x="160" y="190" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">float glass ← molten glass on molten tin</text>
<rect x="60" y="200" width="200" height="16" rx="3" fill="#8a8f98"/>
<rect x="60" y="196" width="200" height="7" rx="3" fill="#bcd7e8" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="160" y="232" font-size="9.5" fill="#6f6a5c" text-anchor="middle">الزجاج المنصهر يطفو على القصدير المنصهر = ألواح مسطحة</text>
</svg>`;
  },
  dims() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<g style="opacity:0;animation:fadein 1s .2s forwards">
<ellipse cx="160" cy="100" rx="88" ry="16" fill="#1c2340"/>
<path d="M120 96 L60 78 L64 90 L120 104 Z" fill="#1c2340"/>
<path d="M120 104 L60 122 L64 110 L120 96 Z" fill="#1c2340" transform="translate(0,0)"/>
<path d="M228 92 L252 76 L252 96 Z" fill="#1c2340"/>
<path d="M246 82 L254 66 L258 84 Z" fill="#1c2340"/>
<circle cx="76" cy="100" r="4" fill="#1c2340"/>
</g>
<line x1="64" y1="140" x2="252" y2="140" stroke="#c9a227" stroke-width="2" style="stroke-dasharray:200;stroke-dashoffset:200;animation:drawline 1.4s .4s ease forwards"/>
<line x1="64" y1="60" x2="64" y2="140" stroke="#c9a227" stroke-width="1.4" stroke-dasharray="4 3"/>
<line x1="252" y1="60" x2="252" y2="140" stroke="#c9a227" stroke-width="1.4" stroke-dasharray="4 3"/>
<text x="158" y="156" font-size="10" fill="#1c2340" text-anchor="middle">overall length (nose→tail)</text>
<line x1="60" y1="46" x2="262" y2="46" stroke="#b3261e" stroke-width="2" style="stroke-dasharray:210;stroke-dashoffset:210;animation:drawline 1.4s .8s ease forwards"/>
<text x="160" y="40" font-size="10" fill="#b3261e" text-anchor="middle">wingspan (wingtip→wingtip)</text>
<line x1="286" y1="60" x2="286" y2="118" stroke="#1e7a4f" stroke-width="2"/>
<text x="292" y="92" font-size="9" fill="#1e7a4f">height</text>
<text x="160" y="186" font-size="10" fill="#6f6a5c" text-anchor="middle">خطوط القياس = planes وهمية لامسة الأطراف (strike)</text>
<text x="160" y="202" font-size="9.5" fill="#6f6a5c" text-anchor="middle">fuselage width خارجي · cabin width داخلي = الخارجي − السماكات</text>
</svg>`;
  },
  levelplumb() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="20" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">level ✓</text>
<rect x="30" y="30" width="100" height="14" rx="3" fill="#b8933d"/>
<line x1="20" y1="52" x2="140" y2="52" stroke="#1c2340" stroke-width="1.6" stroke-dasharray="5 4"/>
<text x="80" y="68" font-size="9.5" fill="#6f6a5c" text-anchor="middle">أفقي + مستوٍ</text>
<text x="240" y="20" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">flat but inclined</text>
<rect x="186" y="34" width="100" height="14" rx="3" fill="#b8933d" transform="rotate(12 236 41)"/>
<line x1="180" y1="66" x2="300" y2="66" stroke="#1c2340" stroke-width="1.6" stroke-dasharray="5 4"/>
<text x="240" y="82" font-size="9.5" fill="#6f6a5c" text-anchor="middle">مستوٍ بس مائل — مش level</text>
<text x="80" y="112" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">plumb ✓</text>
<rect x="66" y="122" width="16" height="66" fill="#1c2340"/>
<line x1="98" y1="116" x2="98" y2="196" stroke="#c9a227" stroke-width="1.4" stroke-dasharray="4 3"/>
<circle cx="98" cy="192" r="5" fill="#c9a227"/>
<text x="80" y="204" font-size="9.5" fill="#6f6a5c" text-anchor="middle">عمودي تمامًا</text>
<text x="228" y="112" font-size="11" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">out of plumb ✗</text>
<rect x="214" y="122" width="16" height="66" fill="#1c2340" transform="rotate(7 222 155)"/>
<line x1="252" y1="116" x2="252" y2="196" stroke="#c9a227" stroke-width="1.4" stroke-dasharray="4 3"/>
<circle cx="252" cy="192" r="5" fill="#c9a227"/>
<text x="228" y="204" font-size="9.5" fill="#6f6a5c" text-anchor="middle">مائل عن خيط الشاقول</text>
</svg>`;
  },
  weldzone() {
    return `<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="190" fill="#fffdf6" rx="10"/>
<rect x="20" y="60" width="130" height="50" fill="#8a8f98"/>
<rect x="170" y="60" width="130" height="50" fill="#8a8f98"/>
<path d="M150 60 L170 60 L185 110 L135 110 Z" fill="#c9a227" style="opacity:0;animation:fadein 1s .3s forwards"/>
<ellipse cx="160" cy="62" rx="26" ry="8" fill="#e8dcc0" style="opacity:0;animation:fadein 1s .6s forwards"/>
<rect x="120" y="60" width="16" height="50" fill="#b3261e" opacity=".35"/>
<rect x="184" y="60" width="16" height="50" fill="#b3261e" opacity=".35"/>
<text x="160" y="92" font-size="9.5" fill="#1c2340" text-anchor="middle">weld / fusion zone</text>
<text x="160" y="136" font-size="10" fill="#b3261e" text-anchor="middle">الأحمر = HAZ (المنطقة المتأثرة بالحرارة)</text>
<text x="160" y="156" font-size="10" fill="#6f6a5c" text-anchor="middle">الذهبي = weld pool اتصلّبت · الانكماش = residual stress</text>
<text x="160" y="176" font-size="9.5" fill="#6f6a5c" text-anchor="middle">discontinuity = فجوات أو تشققات داخل الوصلة</text>
</svg>`;
  },
  boltparts() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<rect x="40" y="60" width="30" height="60" rx="4" fill="#8a8f98"/>
<text x="55" y="54" font-size="9" fill="#1c2340" text-anchor="middle">hex head</text>
<rect x="70" y="76" width="120" height="28" fill="#b9b3a6"/>
<path d="M75 76 l8 28 M90 76 l8 28 M105 76 l8 28 M120 76 l8 28 M135 76 l8 28 M150 76 l8 28 M165 76 l8 28" stroke="#1c2340" stroke-width="1.2"/>
<text x="130" y="70" font-size="9" fill="#1c2340" text-anchor="middle">threads (helical) على الـ shaft</text>
<rect x="190" y="70" width="26" height="40" rx="4" fill="#c9a227" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="203" y="132" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .4s forwards">nut</text>
<path d="M240 80 a22 22 0 1 1 -6 16" stroke="#1e7a4f" stroke-width="2" fill="none" marker-end="url(#parr2)"/>
<text x="246" y="66" font-size="9" fill="#1e7a4f">ربط = clockwise</text>
<text x="246" y="140" font-size="9" fill="#6f6a5c">فك = anticlockwise</text>
<circle cx="55" cy="160" r="12" fill="none" stroke="#1c2340" stroke-width="2"/>
<path d="M55 148 v24 M43 160 h24" stroke="#1c2340" stroke-width="0"/>
<path d="M49 154 h12 v12 h-12 Z" fill="none" stroke="#b3261e" stroke-width="1.6"/>
<text x="110" y="164" font-size="9" fill="#6f6a5c">socket head + Allen key (ثقب سداسي)</text>
<text x="160" y="192" font-size="9.5" fill="#1c2340" text-anchor="middle">nut على bolt · bolt بثقب ملولب (threaded hole)</text>
<defs><marker id="parr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1e7a4f"/></marker></defs>
</svg>`;
  },
  preload() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">torque → tension → preload</text>
<rect x="130" y="30" width="24" height="18" rx="3" fill="#8a8f98"/>
<rect x="139" y="48" width="6" height="80" fill="#b9b3a6"/>
<rect x="90" y="86" width="140" height="14" fill="#8a8f98" opacity=".8"/>
<rect x="90" y="104" width="140" height="14" fill="#8a8f98" opacity=".8"/>
<line x1="100" y1="82" x2="100" y2="70" stroke="#b3261e" stroke-width="2" style="opacity:0;animation:fadein 1s .3s forwards"/>
<line x1="220" y1="82" x2="220" y2="70" stroke="#b3261e" stroke-width="2" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="160" y="66" font-size="9" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">preload (كبس)</text>
<line x1="142" y1="50" x2="142" y2="126" stroke="#1e7a4f" stroke-width="1.6" stroke-dasharray="3 3"/>
<text x="160" y="140" font-size="9" fill="#1e7a4f" text-anchor="middle">tension بالجسم — البرغي بيتمطّ</text>
<text x="160" y="162" font-size="9.5" fill="#1c2340" text-anchor="middle">احتكاك يمنع sliding ← لا shear على البرغي</text>
<text x="160" y="182" font-size="9.5" fill="#6f6a5c" text-anchor="middle">torque wrench يضبط العزم: مشدود كفاية مش over-tightened</text>
<text x="160" y="200" font-size="9" fill="#6f6a5c" text-anchor="middle">HSFG: preload عالي = قبضة احتكاك</text>
</svg>`;
  },
  washers() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">flat washer</text>
<circle cx="80" cy="60" r="30" fill="#8a8f98"/>
<circle cx="80" cy="60" r="12" fill="#fffdf6"/>
<text x="80" y="108" font-size="9" fill="#6f6a5c" text-anchor="middle">قطر أكبر = spread the load</text>
<text x="240" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">spring washers</text>
<path d="M200 50 q20 -18 40 0 q20 18 40 0" stroke="#c9a227" stroke-width="3.4" fill="none"/>
<text x="240" y="36" font-size="8.5" fill="#6f6a5c" text-anchor="middle">helical</text>
<path d="M205 84 q17 -14 35 0 q18 14 35 0" stroke="#b8933d" stroke-width="3.4" fill="none" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="240" y="112" font-size="8.5" fill="#6f6a5c" text-anchor="middle">conical — absorb shocks</text>
<text x="160" y="144" font-size="9.5" fill="#1c2340" text-anchor="middle">الزنبركية بتنضغط وبتظل تدوس ← ما يفك مع الاهتزاز</text>
<text x="160" y="166" font-size="9" fill="#6f6a5c" text-anchor="middle">المسطحة بتوزّع الضغط عالسطح (distribute pressure)</text>
<text x="160" y="186" font-size="9" fill="#6f6a5c" text-anchor="middle">بتتحط بين رأس البرغي/الصامولة والقطعة</text>
</svg>`;
  },
  circleparts() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<circle cx="160" cy="105" r="72" fill="none" stroke="#1c2340" stroke-width="2.4"/>
<circle cx="160" cy="105" r="2.6" fill="#1c2340"/>
<line x1="88" y1="105" x2="232" y2="105" stroke="#b3261e" stroke-width="1.8"/>
<text x="160" y="98" font-size="9" fill="#b3261e" text-anchor="middle">diameter (عبر المركز)</text>
<line x1="160" y1="105" x2="216" y2="153" stroke="#1e7a4f" stroke-width="1.8"/>
<text x="204" y="128" font-size="9" fill="#1e7a4f">radius</text>
<path d="M88 105 A72 72 0 0 1 160 33" stroke="#c9a227" stroke-width="4" fill="none"/>
<text x="92" y="48" font-size="9" fill="#b8933d">arc (قوس منحني)</text>
<line x1="88" y1="105" x2="160" y2="33" stroke="#6f6a5c" stroke-width="1.8" stroke-dasharray="4 3"/>
<text x="96" y="76" font-size="9" fill="#6f6a5c">chord (وتر مستقيم)</text>
<circle cx="160" cy="105" r="80" fill="none" stroke="#8a8f98" stroke-width="1" stroke-dasharray="2 4"/>
<text x="160" y="196" font-size="9" fill="#6f6a5c" text-anchor="middle">circumference = محيط الدايرة</text>
</svg>`;
  },
  tyrearc() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="16" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">قبل: arc</text>
<circle cx="80" cy="92" r="52" fill="none" stroke="#1c2340" stroke-width="2.2"/>
<circle cx="80" cy="92" r="30" fill="none" stroke="#8a8f98" stroke-width="1.6"/>
<path d="M50 130 A52 52 0 0 0 110 130" stroke="#c9a227" stroke-width="4" fill="none"/>
<text x="80" y="152" font-size="8.5" fill="#b8933d" text-anchor="middle">قوس بين A وB</text>
<text x="80" y="168" font-size="8.5" fill="#6f6a5c" text-anchor="middle">الداخلية = الجنط</text>
<text x="240" y="16" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">بعد: chord</text>
<circle cx="240" cy="86" r="52" fill="none" stroke="#1c2340" stroke-width="2.2"/>
<circle cx="240" cy="86" r="30" fill="none" stroke="#8a8f98" stroke-width="1.6"/>
<rect x="180" y="136" width="120" height="8" fill="#8a8f98"/>
<line x1="210" y1="134" x2="270" y2="134" stroke="#b3261e" stroke-width="4"/>
<text x="240" y="128" font-size="8.5" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .4s forwards">مشوّه = خط مستقيم</text>
<text x="240" y="160" font-size="8.5" fill="#6f6a5c" text-anchor="middle">compressed on the road</text>
<text x="160" y="196" font-size="9.5" fill="#1c2340" text-anchor="middle">طول القوس ≠ طول الوتر ← التصميم يراعي الفرق</text>
</svg>`;
  },
  pipedim() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<circle cx="160" cy="105" r="70" fill="#8a8f98"/>
<circle cx="160" cy="105" r="50" fill="#fffdf6"/>
<line x1="90" y1="105" x2="230" y2="105" stroke="#b3261e" stroke-width="1.8" marker-start="url(#parr3)" marker-end="url(#parr3)"/>
<text x="160" y="96" font-size="9" fill="#b3261e" text-anchor="middle">OD (القطر الخارجي)</text>
<line x1="110" y1="105" x2="210" y2="105" stroke="#1e7a4f" stroke-width="1.8" marker-start="url(#parr4)" marker-end="url(#parr4)"/>
<text x="160" y="118" font-size="9" fill="#1e7a4f" text-anchor="middle">ID = bore (التجويف)</text>
<circle cx="160" cy="35" r="3.4" fill="#c9a227"/>
<text x="172" y="30" font-size="9" fill="#b8933d">crown: أعلى نقطة خارجية</text>
<circle cx="160" cy="155" r="3.4" fill="#1c2340" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="172" y="160" font-size="9" fill="#1c2340" style="opacity:0;animation:fadein 1s .4s forwards">invert: أدنى نقطة داخلية</text>
<text x="160" y="192" font-size="9" fill="#6f6a5c" text-anchor="middle">invert بلمس المي · crown مستحيل يلمسها</text>
<defs><marker id="parr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#b3261e"/></marker><marker id="parr4" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1e7a4f"/></marker></defs>
</svg>`;
  },
  drawscale() {
    return `<svg viewBox="0 0 320 218" role="img" aria-labelledby="scale-title" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="218" fill="#fffdf6" rx="10"/>
<text id="scale-title" x="160" y="19" font-size="13" fill="#183d33" text-anchor="middle" font-weight="bold">كيف بيغيّر المقياس طول الرسمة؟</text>
<text x="160" y="45" font-size="12" fill="#25342f" text-anchor="middle" direction="rtl">الطول الحقيقي: 100 ملم</text>
<rect x="40" y="53" width="240" height="12" rx="3" fill="#62736c"/>
<text x="160" y="87" font-size="12" fill="#803e37" text-anchor="middle" direction="rtl">الطول بالرسم: 10 ملم عند مقياس <tspan direction="ltr" unicode-bidi="embed">1:10</tspan></text>
<rect x="40" y="95" width="24" height="12" rx="3" fill="#ab4238"/>
<text x="160" y="129" font-size="12" fill="#184e3b" text-anchor="middle" direction="rtl">الطول بالرسم: 20 ملم عند مقياس <tspan direction="ltr" unicode-bidi="embed">1:5</tspan></text>
<rect x="40" y="137" width="48" height="12" rx="3" fill="#236049"/>
<text x="160" y="171" font-size="12" fill="#64441c" text-anchor="middle" direction="rtl">الطول بالرسم: 100 ملم عند مقياس <tspan direction="ltr" unicode-bidi="embed">1:1</tspan></text>
<rect x="40" y="179" width="240" height="12" rx="3" fill="#9c6c2b" style="opacity:0;animation:fadein .7s .2s forwards"/>
<text x="160" y="209" font-size="11" fill="#25342f" text-anchor="middle">كل الأعمدة بتُمثّل نفس الشي، بأحجام مختلفة.</text>
</svg>`;
  },
  viewtypes() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">plan من فوق</text>
<rect x="40" y="28" width="80" height="56" fill="#b9b3a6" stroke="#1c2340"/>
<line x1="40" y1="56" x2="120" y2="56" stroke="#1c2340" stroke-width="1"/>
<text x="240" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">elevation من الجنب</text>
<rect x="196" y="34" width="88" height="50" fill="#8a8f98" stroke="#1c2340"/>
<rect x="228" y="54" width="24" height="30" fill="#fffdf6" stroke="#1c2340"/>
<text x="80" y="112" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">section مقطع</text>
<rect x="40" y="122" width="80" height="52" fill="#b9b3a6" stroke="#1c2340"/>
<line x1="78" y1="122" x2="78" y2="174" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="5 3"/>
<rect x="86" y="138" width="26" height="20" fill="#c9a227" stroke="#1c2340"/>
<text x="80" y="190" font-size="8.5" fill="#6f6a5c" text-anchor="middle">قصّة بتكشف valve جوا</text>
<text x="240" y="112" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">exploded متفكك</text>
<rect x="206" y="122" width="26" height="52" fill="#8a8f98" stroke="#1c2340"/>
<rect x="240" y="130" width="14" height="36" fill="#c9a227" stroke="#1c2340" style="opacity:0;animation:fadein 1s .5s forwards"/>
<circle cx="268" cy="148" r="7" fill="#b3261e" style="opacity:0;animation:fadein 1s .8s forwards"/>
<line x1="232" y1="148" x2="262" y2="148" stroke="#6f6a5c" stroke-width="1" stroke-dasharray="3 3"/>
<text x="240" y="190" font-size="8.5" fill="#6f6a5c" text-anchor="middle">قطع متباعدة بترتيب التركيب</text>
</svg>`;
  },
  proj3d() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">oblique منحرف</text>
<rect x="46" y="62" width="62" height="62" fill="#b9b3a6" stroke="#1c2340"/>
<line x1="46" y1="62" x2="68" y2="40" stroke="#1c2340"/>
<line x1="108" y1="62" x2="130" y2="40" stroke="#1c2340"/>
<line x1="108" y1="124" x2="130" y2="102" stroke="#1c2340"/>
<rect x="68" y="40" width="62" height="62" fill="#8a8f98" stroke="#1c2340"/>
<text x="80" y="146" font-size="8.5" fill="#6f6a5c" text-anchor="middle">وجه قدام + خطوط 45°</text>
<text x="240" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">isometric متساوي القياس</text>
<path d="M240 40 L276 62 L276 124 L240 146 L204 124 L204 62 Z" fill="none" stroke="#1c2340"/>
<path d="M240 40 L240 82 L204 62" fill="#b9b3a6" stroke="#1c2340"/>
<path d="M240 82 L276 62 L240 40 Z" fill="#c9a227" stroke="#1c2340"/>
<path d="M240 82 L240 146 L204 124 L204 62 Z" fill="#8a8f98" stroke="#1c2340"/>
<path d="M240 82 L276 62 L276 124 L240 146 Z" fill="#b9b3a6" stroke="#1c2340"/>
<text x="240" y="164" font-size="8.5" fill="#6f6a5c" text-anchor="middle">زاوية قدام + خطوط 30°</text>
<text x="160" y="192" font-size="9.5" fill="#1c2340" text-anchor="middle">الاثنين 3D ← أوضح من واجهات ومقاطع 2D</text>
</svg>`;
  },
  polychain() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<text x="80" y="20" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">جزيء مي H2O</text>
<circle cx="80" cy="46" r="9" fill="#b3261e"/>
<circle cx="62" cy="62" r="5.4" fill="#8a8f98"/>
<circle cx="98" cy="62" r="5.4" fill="#8a8f98"/>
<text x="80" y="82" font-size="8.5" fill="#6f6a5c" text-anchor="middle">3 ذرات فقط</text>
<text x="225" y="20" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">polymer = سلاسل طويلة</text>
<path d="M150 55 q12 -14 24 0 q12 14 24 0 q12 -14 24 0 q12 14 24 0 q12 -14 24 0" stroke="#1e7a4f" stroke-width="2" fill="none"/>
<circle cx="150" cy="55" r="4.6" fill="#c9a227"/><circle cx="174" cy="55" r="4.6" fill="#c9a227"/><circle cx="198" cy="55" r="4.6" fill="#c9a227"/><circle cx="222" cy="55" r="4.6" fill="#c9a227"/><circle cx="246" cy="55" r="4.6" fill="#c9a227"/><circle cx="270" cy="55" r="4.6" fill="#c9a227" style="opacity:0;animation:fadein 1s .4s forwards"/><circle cx="294" cy="55" r="4.6" fill="#c9a227" style="opacity:0;animation:fadein 1s .7s forwards"/>
<text x="225" y="82" font-size="8.5" fill="#6f6a5c" text-anchor="middle">آلاف الذرات مترابطة</text>
<rect x="40" y="104" width="110" height="34" rx="6" fill="#b9b3a6" stroke="#1c2340"/>
<text x="95" y="119" font-size="9" fill="#1c2340" text-anchor="middle">natural طبيعي</text>
<text x="95" y="132" font-size="8.5" fill="#6f6a5c" text-anchor="middle">مطاط من latex الشجر</text>
<rect x="170" y="104" width="110" height="34" rx="6" fill="#c9a227" stroke="#1c2340" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="225" y="119" font-size="9" fill="#1c2340" text-anchor="middle">synthetic تركيبي</text>
<text x="225" y="132" font-size="8.5" fill="#6f6a5c" text-anchor="middle">= plastic (manmade)</text>
<text x="160" y="168" font-size="9.5" fill="#1c2340" text-anchor="middle">أغلب بوليمرات الصناعة تركيبية</text>
<text x="160" y="186" font-size="9" fill="#6f6a5c" text-anchor="middle">في مطاط طبيعي ومطاط تركيبي</text>
</svg>`;
  },
  thermosplit() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">thermoplastic</text>
<path d="M55 44 a34 34 0 1 1 -8 22" stroke="#1e7a4f" stroke-width="2.4" fill="none" marker-end="url(#parr5)"/>
<text x="80" y="50" font-size="8.5" fill="#1e7a4f" text-anchor="middle">melt</text>
<text x="80" y="63" font-size="8.5" fill="#1e7a4f" text-anchor="middle">mould</text>
<text x="80" y="76" font-size="8.5" fill="#1e7a4f" text-anchor="middle">set</text>
<text x="80" y="100" font-size="8.5" fill="#6f6a5c" text-anchor="middle">دورة تتكرر (numerous)</text>
<text x="80" y="122" font-size="8.5" fill="#1c2340" text-anchor="middle">ABS · polycarbonate · PVC</text>
<text x="240" y="18" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">thermoset</text>
<line x1="196" y1="44" x2="284" y2="44" stroke="#b3261e" stroke-width="2.4" marker-end="url(#parr6)"/>
<text x="240" y="38" font-size="8.5" fill="#b3261e" text-anchor="middle">cure (تفاعل كيميائي)</text>
<rect x="212" y="54" width="56" height="26" fill="#8a8f98" stroke="#1c2340"/>
<text x="240" y="71" font-size="8.5" fill="#fffdf6" text-anchor="middle">صلب نهائي</text>
<text x="240" y="100" font-size="8.5" fill="#6f6a5c" text-anchor="middle">لا إعادة تشكيل</text>
<text x="240" y="122" font-size="8.5" fill="#b3261e" text-anchor="middle">تسخين بعدها = burn</text>
<text x="160" y="152" font-size="9.5" fill="#1c2340" text-anchor="middle">epoxy = لاصق قوي · polyimides = عوازل كابلات مرنة</text>
<text x="160" y="172" font-size="9" fill="#6f6a5c" text-anchor="middle">engineering plastics: أقوى الـ thermoplastics</text>
<text x="160" y="190" font-size="9" fill="#6f6a5c" text-anchor="middle">elastomer: يتمدد لضعف طوله ويرجع</text>
<defs><marker id="parr5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1e7a4f"/></marker><marker id="parr6" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#b3261e"/></marker></defs>
</svg>`;
  },
  designflow() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">مراحل التصميم الأولية</text>
<rect x="20" y="34" width="62" height="30" rx="5" fill="#b9b3a6" stroke="#1c2340"/>
<text x="51" y="47" font-size="8" fill="#1c2340" text-anchor="middle">design brief</text>
<text x="51" y="58" font-size="7.5" fill="#6f6a5c" text-anchor="middle">المتطلبات</text>
<line x1="82" y1="49" x2="94" y2="49" stroke="#1c2340" stroke-width="1.4" marker-end="url(#parr7)"/>
<rect x="94" y="34" width="62" height="30" rx="5" fill="#c9a227" stroke="#1c2340" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="125" y="47" font-size="8" fill="#1c2340" text-anchor="middle">concept</text>
<text x="125" y="58" font-size="7.5" fill="#6f6a5c" text-anchor="middle">الفكرة</text>
<line x1="156" y1="49" x2="168" y2="49" stroke="#1c2340" stroke-width="1.4" marker-end="url(#parr7)"/>
<rect x="168" y="34" width="62" height="30" rx="5" fill="#8a8f98" stroke="#1c2340" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="199" y="47" font-size="8" fill="#1c2340" text-anchor="middle">sketches</text>
<text x="199" y="58" font-size="7.5" fill="#6f6a5c" text-anchor="middle">رسم إيد</text>
<line x1="230" y1="49" x2="242" y2="49" stroke="#1c2340" stroke-width="1.4" marker-end="url(#parr7)"/>
<rect x="242" y="34" width="62" height="30" rx="5" fill="#b9b3a6" stroke="#1c2340" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="273" y="44" font-size="7.4" fill="#1c2340" text-anchor="middle">preliminary</text>
<text x="273" y="54" font-size="7.4" fill="#1c2340" text-anchor="middle">drawings</text>
<text x="160" y="96" font-size="9" fill="#6f6a5c" text-anchor="middle">brief مفتوح ← concept جريء</text>
<text x="160" y="116" font-size="9" fill="#6f6a5c" text-anchor="middle">sketches: تقريبية مش بمقياس ← ما بتكفي للتقييم</text>
<text x="160" y="136" font-size="9" fill="#6f6a5c" text-anchor="middle">preliminary drawings: بمقياس بدها تطوير</text>
<text x="160" y="164" font-size="9.5" fill="#1c2340" text-anchor="middle">بعد الاعتماد: sign off ← working drawing</text>
<text x="160" y="184" font-size="9" fill="#6f6a5c" text-anchor="middle">الإنتاج بيشتغل على الـ working drawing</text>
<defs><marker id="parr7" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1c2340"/></marker></defs>
</svg>`;
  },
  revcycle() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">دورة المراجعة</text>
<rect x="24" y="34" width="76" height="26" rx="5" fill="#b9b3a6" stroke="#1c2340"/>
<text x="62" y="51" font-size="8.5" fill="#1c2340" text-anchor="middle">issue / circulate</text>
<line x1="100" y1="47" x2="116" y2="47" stroke="#1c2340" stroke-width="1.4" marker-end="url(#parr8)"/>
<rect x="118" y="34" width="70" height="26" rx="5" fill="#c9a227" stroke="#1c2340"/>
<text x="153" y="51" font-size="8.5" fill="#1c2340" text-anchor="middle">comment</text>
<line x1="188" y1="47" x2="204" y2="47" stroke="#1c2340" stroke-width="1.4" marker-end="url(#parr8)"/>
<rect x="206" y="34" width="90" height="26" rx="5" fill="#8a8f98" stroke="#1c2340"/>
<text x="251" y="51" font-size="8.5" fill="#1c2340" text-anchor="middle">revise / amend</text>
<rect x="60" y="84" width="84" height="30" rx="5" fill="#b9b3a6" stroke="#1c2340"/>
<text x="102" y="97" font-size="9" fill="#1c2340" text-anchor="middle">11 OA</text>
<text x="102" y="109" font-size="7.5" fill="#6f6a5c" text-anchor="middle">الأولى</text>
<line x1="144" y1="99" x2="162" y2="99" stroke="#b3261e" stroke-width="1.6" marker-end="url(#parr9)"/>
<rect x="164" y="84" width="84" height="30" rx="5" fill="#1e7a4f" stroke="#1c2340" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="206" y="97" font-size="9" fill="#fffdf6" text-anchor="middle">11 OB = current</text>
<text x="206" y="109" font-size="7.5" fill="#fffdf6" text-anchor="middle">+ notes عالرسمة</text>
<text x="160" y="136" font-size="8.5" fill="#b3261e" text-anchor="middle">A صارت superseded (ملغاة)</text>
<text x="160" y="158" font-size="9" fill="#1c2340" text-anchor="middle">approve ← sign off ← working drawing</text>
<text x="160" y="176" font-size="8.5" fill="#6f6a5c" text-anchor="middle">مشكلة بالفكرة؟ go back to the drawing board (redesign)</text>
<text x="160" y="194" font-size="8.5" fill="#6f6a5c" text-anchor="middle">تعديل متأخر؟ refine بس</text>
<defs><marker id="parr8" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1c2340"/></marker><marker id="parr9" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#b3261e"/></marker></defs>
</svg>`;
  },
  tolerancebar() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">shaft 88 ± 0.05 مم</text>
<line x1="30" y1="80" x2="290" y2="80" stroke="#1c2340" stroke-width="2"/>
<rect x="70" y="72" width="180" height="16" fill="#c9a227" opacity=".55"/>
<line x1="70" y1="64" x2="70" y2="96" stroke="#1c2340" stroke-width="1.6"/>
<line x1="250" y1="64" x2="250" y2="96" stroke="#1c2340" stroke-width="1.6"/>
<line x1="160" y1="68" x2="160" y2="92" stroke="#b3261e" stroke-width="2"/>
<text x="160" y="60" font-size="9" fill="#b3261e" text-anchor="middle">88.00 (المحدد)</text>
<text x="70" y="110" font-size="8.5" fill="#1c2340" text-anchor="middle">87.95</text>
<text x="250" y="110" font-size="8.5" fill="#1c2340" text-anchor="middle">88.05</text>
<text x="160" y="110" font-size="8.5" fill="#1e7a4f" text-anchor="middle">within tolerance (مسموح)</text>
<circle cx="44" cy="140" r="4" fill="#b3261e" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="56" y="144" font-size="8.5" fill="#b3261e">87.94 خارج التسامح</text>
<circle cx="196" cy="140" r="4" fill="#b3261e" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="208" y="144" font-size="8.5" fill="#b3261e">88.06 خارج التسامح</text>
<text x="160" y="168" font-size="9.5" fill="#1c2340" text-anchor="middle">tight ضيق (±0.01 مخرطة) · loose واسع (±10 خرسانة)</text>
<text x="160" y="188" font-size="9" fill="#6f6a5c" text-anchor="middle">التسامح = نطاق مقبول مش رقم واحد مقدس</text>
</svg>`;
  },
  fittypes() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="16" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">clearance fit</text>
<path d="M30 40 h100 v14 h-58 v60 h58 v14 h-100 Z" fill="#8a8f98"/>
<rect x="52" y="54" width="16" height="60" fill="#c9a227" stroke="#1c2340"/>
<line x1="68" y1="54" x2="72" y2="54" stroke="#1e7a4f" stroke-width="2"/>
<text x="80" y="48" font-size="8.5" fill="#1e7a4f">gap (تخلوص)</text>
<path d="M40 84 a30 30 0 1 1 8 18" stroke="#1e7a4f" stroke-width="1.8" fill="none" marker-end="url(#parr10)"/>
<text x="80" y="140" font-size="8.5" fill="#6f6a5c" text-anchor="middle">ينزلق ويدور بحرية (play)</text>
<text x="80" y="158" font-size="8.5" fill="#b3261e" text-anchor="middle">فجوة صغيرة كتير = bind</text>
<text x="240" y="16" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">interference fit</text>
<path d="M190 40 h100 v14 h-50 v60 h50 v14 h-100 Z" fill="#8a8f98"/>
<rect x="208" y="54" width="32" height="60" fill="#b3261e" stroke="#1c2340" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="240" y="48" font-size="8.5" fill="#b3261e">محكم — صفر حركة</text>
<text x="240" y="140" font-size="8.5" fill="#6f6a5c" text-anchor="middle">كبس بالقوة أو سخّن←برّد</text>
<text x="240" y="158" font-size="8.5" fill="#6f6a5c" text-anchor="middle">عجلة قطار عالمحور</text>
<text x="160" y="186" font-size="9.5" fill="#1c2340" text-anchor="middle">expand بالحرارة · contract بالتبريد</text>
<defs><marker id="parr10" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#1e7a4f"/></marker></defs>
</svg>`;
  },
  matclass() {
    return `<svg viewBox="0 0 320 230" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="230" fill="#fffdf6" rx="10"/>
<rect x="110" y="10" width="100" height="24" rx="6" fill="#1c2340"/>
<text x="160" y="26" font-size="9.5" fill="#fffdf6" text-anchor="middle">مواد هندسية</text>
<rect x="20" y="52" width="80" height="22" rx="6" fill="#c9a227"/>
<text x="60" y="67" font-size="9.5" fill="#1c2340" text-anchor="middle">metals معادن</text>
<rect x="220" y="52" width="80" height="22" rx="6" fill="#8a8f98"/>
<text x="260" y="67" font-size="9.5" fill="#1c2340" text-anchor="middle">non-metals</text>
<rect x="10" y="88" width="64" height="20" rx="6" fill="#b8933d" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="42" y="102" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">ferrous</text>
<rect x="82" y="88" width="72" height="20" rx="6" fill="#b8933d" opacity=".6" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="118" y="102" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .5s forwards">non-ferrous</text>
<text x="260" y="88" font-size="8.5" fill="#6f6a5c" text-anchor="middle">C · Si</text>
<text x="160" y="132" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">التركيب الكيميائي</text>
<rect x="12" y="142" width="92" height="46" rx="8" fill="#1e7a4f" opacity=".5"/>
<text x="58" y="160" font-size="9.5" fill="#1c2340" text-anchor="middle" font-weight="bold">elements</text>
<text x="58" y="176" font-size="8.5" fill="#1c2340" text-anchor="middle">نقية — Fe · C · Al</text>
<rect x="114" y="142" width="92" height="46" rx="8" fill="#b3261e" opacity=".45" style="opacity:0;animation:fadein 1s .7s forwards"/>
<text x="160" y="160" font-size="9.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .7s forwards">compounds</text>
<text x="160" y="176" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .7s forwards">متحدة كيميائيًا H2O</text>
<rect x="216" y="142" width="92" height="46" rx="8" fill="#c9a227" opacity=".7" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="262" y="160" font-size="9.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .9s forwards">mixtures</text>
<text x="262" y="176" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">مخلوطة — alloys</text>
<text x="160" y="212" font-size="9" fill="#6f6a5c" text-anchor="middle">steel = mixture (سبيكة Fe+C) مش عنصر مش مركّب</text>
</svg>`;
  },
  composite() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">composite = matrix + reinforcement</text>
<rect x="30" y="34" width="120" height="70" rx="6" fill="#d9c9a3" stroke="#8a6d3b" stroke-width="1.2"/>
<line x1="40" y1="48" x2="140" y2="52" stroke="#b3261e" stroke-width="2"/>
<line x1="42" y1="66" x2="138" y2="62" stroke="#b3261e" stroke-width="2"/>
<line x1="40" y1="84" x2="140" y2="88" stroke="#b3261e" stroke-width="2"/>
<text x="90" y="118" font-size="9" fill="#6f6a5c" text-anchor="middle">طين + قش (أقدم مركّب)</text>
<rect x="170" y="34" width="120" height="70" rx="6" fill="#8a8f98" opacity=".6" style="opacity:0;animation:fadein 1s .4s forwards"/>
<line x1="180" y1="50" x2="280" y2="50" stroke="#1c2340" stroke-width="3" style="opacity:0;animation:fadein 1s .4s forwards"/>
<line x1="180" y1="68" x2="280" y2="68" stroke="#1c2340" stroke-width="3" style="opacity:0;animation:fadein 1s .6s forwards"/>
<line x1="180" y1="86" x2="280" y2="86" stroke="#1c2340" stroke-width="3" style="opacity:0;animation:fadein 1s .8s forwards"/>
<text x="230" y="118" font-size="9" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s .8s forwards">خرسانة + حديد تسليح</text>
<text x="160" y="146" font-size="9.5" fill="#1c2340" text-anchor="middle">GRP = قالب بلاستيك + ألياف زجاج</text>
<text x="160" y="166" font-size="9.5" fill="#6f6a5c" text-anchor="middle">حديد وخرسانة: نفس معامل التمدد الحراري</text>
<text x="160" y="186" font-size="9.5" fill="#b3261e" text-anchor="middle">ألمنيوم؟ تمدد مختلف → disintegrate</text>
<text x="160" y="204" font-size="9" fill="#6f6a5c" text-anchor="middle">carbon-fiber: aerospace و Formula 1</text>
</svg>`;
  },
  briefcards() {
    return `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="220" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">design brief — عناصر موجز التصميم</text>
<rect x="16" y="26" width="90" height="56" rx="8" fill="#c9a227" opacity=".8"/>
<text x="61" y="46" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold">function</text>
<text x="61" y="62" font-size="8.5" fill="#1c2340" text-anchor="middle">شو بيعمل؟</text>
<text x="61" y="76" font-size="8" fill="#6f6a5c" text-anchor="middle">أهداف أداء</text>
<rect x="115" y="26" width="90" height="56" rx="8" fill="#8a8f98" opacity=".6" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="160" y="46" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .3s forwards">constraints</text>
<text x="160" y="62" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">قيود: حجم/وزن</text>
<text x="160" y="76" font-size="8" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">must not exceed</text>
<rect x="214" y="26" width="90" height="56" rx="8" fill="#b8933d" opacity=".8" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="259" y="46" font-size="9.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .6s forwards">comparative</text>
<text x="259" y="62" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">أحسن من السوق</text>
<text x="259" y="76" font-size="8" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">existing models</text>
<rect x="66" y="94" width="90" height="56" rx="8" fill="#1e7a4f" opacity=".55" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="111" y="114" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .9s forwards">features</text>
<text x="111" y="130" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">ميزات إلزامية</text>
<text x="111" y="144" font-size="8" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">قفل، شحن...</text>
<rect x="165" y="94" width="90" height="56" rx="8" fill="#b3261e" opacity=".55" style="opacity:0;animation:fadein 1s 1.2s forwards"/>
<text x="210" y="114" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s 1.2s forwards">budget</text>
<text x="210" y="130" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s 1.2s forwards">سقف التكلفة</text>
<text x="210" y="144" font-size="8" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s 1.2s forwards">cost-effective</text>
<text x="160" y="176" font-size="9.5" fill="#1c2340" text-anchor="middle">بيحرّره مهندس المشروع (drawn up)</text>
<text x="160" y="196" font-size="9" fill="#6f6a5c" text-anchor="middle">للمنتج المقترح (proposed) → design solution</text>
</svg>`;
  },
  safetyfactor() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">factor of safety</text>
<rect x="40" y="120" width="120" height="24" fill="#8a8f98" opacity=".7"/>
<text x="100" y="112" font-size="9" fill="#1c2340" text-anchor="middle">worst-case load (أسوأ سيناريو)</text>
<rect x="40" y="60" width="180" height="24" fill="#c9a227" opacity=".85" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="130" y="52" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .4s forwards">× 1.5 = تصميم يتحمل +50%</text>
<line x1="160" y1="88" x2="160" y2="116" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="4 3"/>
<text x="166" y="104" font-size="9" fill="#b3261e">هامش الأمان</text>
<text x="160" y="164" font-size="9.5" fill="#1c2340" text-anchor="middle">determine → quantify (أرقام) → factor in → size</text>
<text x="160" y="184" font-size="9" fill="#6f6a5c" text-anchor="middle">overdesign مكلف · belt and braces = أمان مضاعف منطقي</text>
</svg>`;
  },
  nonferrous() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">معادن لاحديدية = بدون حديد</text>
<rect x="20" y="28" width="130" height="70" rx="8" fill="#c9a227" opacity=".75"/>
<text x="85" y="46" font-size="10.5" fill="#1c2340" text-anchor="middle" font-weight="bold">Aluminium (Al)</text>
<text x="85" y="62" font-size="9" fill="#1c2340" text-anchor="middle">duralumin: طائرات</text>
<text x="85" y="78" font-size="8.5" fill="#1c2340" text-anchor="middle">+4.4% Cu · +1.5% Mg</text>
<rect x="170" y="28" width="130" height="70" rx="8" fill="#b87333" opacity=".8" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="235" y="46" font-size="10.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .3s forwards">Copper (Cu)</text>
<text x="235" y="62" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">أسلاك · أنابيب (ductility)</text>
<text x="235" y="78" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">brass=Cu+Zn · bronze=Cu+Sn</text>
<rect x="20" y="112" width="130" height="60" rx="8" fill="#8a8f98" opacity=".6" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="85" y="130" font-size="10.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .6s forwards">Silver (Ag)</text>
<text x="85" y="146" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">أفضل موصل بالعالم</text>
<text x="85" y="162" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">وصلات إلكترونية</text>
<rect x="170" y="112" width="130" height="60" rx="8" fill="#b8933d" opacity=".8" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="235" y="130" font-size="10.5" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .9s forwards">Gold (Au)</text>
<text x="235" y="146" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">موصل ممتاز</text>
<text x="235" y="162" font-size="8.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">corrosion-resistant</text>
<text x="160" y="196" font-size="9.5" fill="#6f6a5c" text-anchor="middle">Al مع Ti = قوي وخفيف جدًا</text>
</svg>`;
  },
  electroplate() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">electroplating (تطلية كهربائية)</text>
<rect x="50" y="50" width="220" height="100" rx="8" fill="#cfe3f5" opacity=".55"/>
<text x="60" y="64" font-size="9" fill="#1c2340">electrolyte (حامض)</text>
<rect x="70" y="66" width="18" height="70" fill="#8a8f98"/>
<text x="79" y="148" font-size="9" fill="#1c2340" text-anchor="middle">قطعة حديد</text>
<rect x="230" y="66" width="18" height="70" fill="#c9a227"/>
<text x="239" y="148" font-size="9" fill="#1c2340" text-anchor="middle">زنك</text>
<line x1="79" y1="50" x2="79" y2="34" stroke="#1c2340" stroke-width="1.6"/>
<line x1="239" y1="50" x2="239" y2="34" stroke="#1c2340" stroke-width="1.6"/>
<line x1="79" y1="34" x2="150" y2="34" stroke="#1c2340" stroke-width="1.6"/>
<line x1="239" y1="34" x2="170" y2="34" stroke="#1c2340" stroke-width="1.6"/>
<rect x="150" y="26" width="20" height="16" rx="3" fill="#1c2340"/>
<text x="146" y="22" font-size="10" fill="#b3261e">−</text>
<text x="172" y="22" font-size="10" fill="#1e7a4f">+</text>
<path d="M100 100 q60 30 118 0" stroke="#b3261e" stroke-width="1.8" fill="none" stroke-dasharray="4 4" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="160" y="98" font-size="9" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">current → زنك يترسّب على الكاثود</text>
<text x="160" y="172" font-size="9.5" fill="#1c2340" text-anchor="middle">cathode (−) = القطعة · anode (+) = الزنك</text>
<text x="160" y="192" font-size="9.5" fill="#6f6a5c" text-anchor="middle">anodizing للألمنيوم: القطعة أنود ← أكسيد أصلب يحميها</text>
</svg>`;
  },
  steelgrades() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<text x="160" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">نسبة الكربون بالصلب الكربوني</text>
<line x1="30" y1="150" x2="300" y2="150" stroke="#1c2340" stroke-width="1.6"/>
<rect x="30" y="120" width="58" height="30" fill="#1e7a4f" opacity=".75"/>
<text x="59" y="112" font-size="9.5" fill="#1c2340" text-anchor="middle">mild ≤0.3%</text>
<rect x="88" y="104" width="58" height="46" fill="#b8933d" opacity=".85" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="117" y="96" font-size="9.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .4s forwards">medium 0.3-0.6%</text>
<rect x="146" y="84" width="100" height="66" fill="#b3261e" opacity=".8" style="opacity:0;animation:fadein 1s .8s forwards"/>
<text x="196" y="76" font-size="9.5" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .8s forwards">high 0.6-1.4%</text>
<text x="160" y="172" font-size="9.5" fill="#6f6a5c" text-anchor="middle">mild = الأكثر استخدامًا (تسليح/أبواب) · high = أدوات قص</text>
<text x="160" y="190" font-size="9.5" fill="#1c2340" text-anchor="middle">كل ما زاد الكربون (C) بالحديد (Fe) = أصلب وأقل لدونة</text>
</svg>`;
  },
  alloyfamily() {
    return `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="220" fill="#fffdf6" rx="10"/>
<text x="160" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">alloy steels = Fe + C + معادن سبائكية</text>
<rect x="20" y="34" width="130" height="70" rx="8" fill="#8a8f98" opacity=".55"/>
<text x="85" y="52" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold">low alloy</text>
<text x="85" y="68" font-size="9" fill="#1c2340" text-anchor="middle">≥90% Fe · لحد 10% إضافات</text>
<text x="85" y="84" font-size="8.5" fill="#1c2340" text-anchor="middle">Cr Ni Mn Mo V</text>
<rect x="170" y="34" width="130" height="70" rx="8" fill="#8a8f98" opacity=".55" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="235" y="52" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .3s forwards">HSLA</text>
<text x="235" y="68" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">قوة عالية · أقل من 2% إضافات</text>
<rect x="20" y="120" width="130" height="70" rx="8" fill="#c9a227" opacity=".7" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="85" y="138" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .6s forwards">stainless</text>
<text x="85" y="154" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">كروم (+نيكل)</text>
<text x="85" y="170" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">do not rust</text>
<rect x="170" y="120" width="130" height="70" rx="8" fill="#b3261e" opacity=".6" style="opacity:0;animation:fadein 1s .9s forwards"/>
<text x="235" y="138" font-size="10" fill="#1c2340" text-anchor="middle" font-weight="bold" style="opacity:0;animation:fadein 1s .9s forwards">tool / high-speed</text>
<text x="235" y="154" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">tungsten + cobalt</text>
<text x="235" y="170" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .9s forwards">ريش ثقب سخنة</text>
<text x="160" y="210" font-size="9" fill="#6f6a5c" text-anchor="middle">carbon steel كمان alloy تقنيًا — التسمية للشائع بس</text>
</svg>`;
  },
  rustlayers() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">aluminum (Al)</text>
<rect x="30" y="60" width="100" height="60" fill="#8a8f98"/>
<rect x="30" y="56" width="100" height="6" fill="#1e7a4f"/>
<text x="80" y="48" font-size="9" fill="#1e7a4f" text-anchor="middle">طبقة أكسيد صلبة = درع</text>
<text x="80" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">بيوقّف الأكسدة — ما بيتعمّق</text>
<text x="240" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">mild steel (Fe+C)</text>
<rect x="190" y="60" width="100" height="60" fill="#8a8f98"/>
<path d="M190 60 h100 v8 q-25 -6 -50 0 q-25 6 -50 0 Z" fill="#b3261e" opacity=".75"/>
<path d="M200 50 l8 8 M240 46 l-6 10 M270 50 l-10 8" stroke="#b3261e" stroke-width="1.6" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="240" y="44" font-size="9" fill="#b3261e" text-anchor="middle">صدأ بيتقشّر (comes off)</text>
<text x="240" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">طبقة جديدة بتتكوّن وتاكل لجوا</text>
<text x="160" y="172" font-size="9.5" fill="#1c2340" text-anchor="middle">corrosion: Fe + O2 → iron oxide (rust)</text>
<text x="160" y="192" font-size="9" fill="#6f6a5c" text-anchor="middle">eating into = التآكل بيتعمّق بالمعدن تدريجيًا</text>
</svg>`;
  },
  demandcurve() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">الطلب على الكهربا خلال اليوم</text>
<line x1="40" y1="170" x2="40" y2="30" stroke="#1c2340" stroke-width="1.4"/>
<line x1="40" y1="170" x2="300" y2="170" stroke="#1c2340" stroke-width="1.4"/>
<line x1="40" y1="52" x2="300" y2="52" stroke="#b3261e" stroke-width="1.4" stroke-dasharray="6 4"/>
<text x="64" y="48" font-size="9" fill="#b3261e">capacity</text>
<path d="M40 130 L90 118 L130 96 L170 70 L210 58 L250 84 L300 140" stroke="#1e7a4f" stroke-width="2.4" fill="none" style="stroke-dasharray:400;stroke-dashoffset:400;animation:dash 2s .3s forwards"/>
<circle cx="210" cy="58" r="4" fill="#c9a227" style="opacity:0;animation:fadein 1s 1.6s forwards"/>
<text x="212" y="44" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s 1.6s forwards">peak (مسا)</text>
<rect x="40" y="52" width="260" height="88" fill="#c9a227" opacity=".12" style="opacity:0;animation:fadein 1s 2s forwards"/>
<text x="160" y="152" font-size="9" fill="#6f6a5c" text-anchor="middle" style="opacity:0;animation:fadein 1s 2s forwards">spare capacity — أغلب اليوم سعة فاضية</text>
<text x="60" y="186" font-size="9" fill="#6f6a5c">ليل (off-peak)</text>
<text x="240" y="186" font-size="9" fill="#6f6a5c">ضهر</text>
<text x="160" y="202" font-size="9.5" fill="#1c2340" text-anchor="middle">fluctuates: الطلب بيتقلب · peak = ضعف off-peak</text>
<defs><style>@keyframes dash{to{stroke-dashoffset:0}}</style></defs>
</svg>`;
  },
  effloss() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<rect x="20" y="40" width="70" height="36" rx="6" fill="#8a8f98"/>
<text x="55" y="56" font-size="9.5" fill="#fff" text-anchor="middle">محطة</text>
<text x="55" y="68" font-size="9.5" fill="#fff" text-anchor="middle">input 100</text>
<line x1="90" y1="58" x2="220" y2="58" stroke="#1c2340" stroke-width="2.4"/>
<path d="M120 50 l14 8 -14 8 M160 50 l14 8 -14 8" stroke="#b3261e" stroke-width="1.6" fill="none" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="155" y="44" font-size="9" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .5s forwards">loss 7% (حرارة)</text>
<rect x="220" y="40" width="70" height="36" rx="6" fill="#c9a227"/>
<text x="255" y="56" font-size="9.5" fill="#1c2340" text-anchor="middle">بيتك</text>
<text x="255" y="68" font-size="9.5" fill="#1c2340" text-anchor="middle">output 93</text>
<text x="160" y="100" font-size="9.5" fill="#1c2340" text-anchor="middle">input − output = loss ≈ 7% بالخطوط والمحولات</text>
<text x="160" y="124" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">ألواح شمسية (PV) على السطح</text>
<rect x="60" y="136" width="90" height="24" rx="4" fill="#1e7a4f" opacity=".7"/>
<text x="105" y="151" font-size="9.5" fill="#fff" text-anchor="middle">توليد محلي</text>
<line x1="150" y1="148" x2="230" y2="148" stroke="#1e7a4f" stroke-width="2" style="opacity:0;animation:fadein 1s .7s forwards"/>
<text x="190" y="142" font-size="9" fill="#1e7a4f" text-anchor="middle" style="opacity:0;animation:fadein 1s .7s forwards">gain 7%</text>
<text x="160" y="182" font-size="9.5" fill="#6f6a5c" text-anchor="middle">surplus → fed into الشبكة · عجز → taken from الشبكة</text>
<text x="160" y="200" font-size="9" fill="#6f6a5c" text-anchor="middle">استهلاك واطي = net producer</text>
</svg>`;
  },
  chainrun() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="16" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">running dimensions (من مرجع واحد)</text>
<line x1="40" y1="50" x2="300" y2="50" stroke="#1c2340" stroke-width="2"/>
<circle cx="70" cy="50" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<circle cx="150" cy="50" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<circle cx="230" cy="50" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<line x1="70" y1="26" x2="70" y2="40" stroke="#b3261e" stroke-width="1.4"/>
<line x1="150" y1="26" x2="150" y2="40" stroke="#b3261e" stroke-width="1.4"/>
<line x1="230" y1="26" x2="230" y2="40" stroke="#b3261e" stroke-width="1.4"/>
<line x1="70" y1="30" x2="150" y2="30" stroke="#b3261e" stroke-width="1"/>
<line x1="70" y1="24" x2="230" y2="24" stroke="#b3261e" stroke-width="1" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="110" y="22" font-size="8.5" fill="#b3261e">100</text>
<text x="150" y="14" font-size="8.5" fill="#b3261e">200</text>
<text x="160" y="70" font-size="9" fill="#6f6a5c" text-anchor="middle">c/c = 100 mm centers · الخطأ ما بيتجمّع</text>
<text x="160" y="96" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">chain dimensions (سلسلة)</text>
<line x1="40" y1="130" x2="300" y2="130" stroke="#1c2340" stroke-width="2"/>
<circle cx="70" cy="130" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<circle cx="150" cy="130" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<circle cx="230" cy="130" r="6" fill="#fffdf6" stroke="#1c2340" stroke-width="1.6"/>
<line x1="70" y1="108" x2="70" y2="122" stroke="#1e7a4f" stroke-width="1.4"/>
<line x1="150" y1="108" x2="150" y2="122" stroke="#1e7a4f" stroke-width="1.4"/>
<line x1="230" y1="108" x2="230" y2="122" stroke="#1e7a4f" stroke-width="1.4"/>
<line x1="70" y1="112" x2="150" y2="112" stroke="#1e7a4f" stroke-width="1"/>
<line x1="150" y1="116" x2="230" y2="116" stroke="#1e7a4f" stroke-width="1" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="110" y="106" font-size="8.5" fill="#1e7a4f">100</text>
<text x="190" y="110" font-size="8.5" fill="#1e7a4f">100</text>
<text x="160" y="152" font-size="9" fill="#b3261e" text-anchor="middle">كل قياس من اللي قبله — الأخطاء بتتجمّع!</text>
<text x="160" y="178" font-size="9.5" fill="#1c2340" text-anchor="middle">offset: مسافة عمودية (90°) عن الـ centerline</text>
<text x="160" y="196" font-size="9" fill="#6f6a5c" text-anchor="middle">centerline = نقطة مرجع (reference point)</text>
</svg>`;
  },
  gridplan() {
    return `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="220" fill="#fffdf6" rx="10"/>
<line x1="50" y1="30" x2="50" y2="170" stroke="#1c2340" stroke-width="1.2"/>
<line x1="110" y1="30" x2="110" y2="170" stroke="#1c2340" stroke-width="1.2"/>
<line x1="170" y1="30" x2="170" y2="170" stroke="#1c2340" stroke-width="1.2"/>
<line x1="230" y1="30" x2="230" y2="170" stroke="#1c2340" stroke-width="1.2"/>
<line x1="290" y1="30" x2="290" y2="170" stroke="#1c2340" stroke-width="1.2"/>
<line x1="30" y1="50" x2="300" y2="50" stroke="#b8933d" stroke-width="1.2"/>
<line x1="30" y1="110" x2="300" y2="110" stroke="#b8933d" stroke-width="1.2"/>
<line x1="30" y1="150" x2="300" y2="150" stroke="#b8933d" stroke-width="1.2"/>
<text x="50" y="24" font-size="10" fill="#1c2340" text-anchor="middle">1</text>
<text x="110" y="24" font-size="10" fill="#1c2340" text-anchor="middle">2</text>
<text x="170" y="24" font-size="10" fill="#1c2340" text-anchor="middle">3</text>
<text x="230" y="24" font-size="10" fill="#1c2340" text-anchor="middle">4</text>
<text x="290" y="24" font-size="10" fill="#1c2340" text-anchor="middle">5</text>
<text x="22" y="54" font-size="10" fill="#b8933d" text-anchor="middle">A</text>
<text x="22" y="114" font-size="10" fill="#b8933d" text-anchor="middle">B</text>
<text x="22" y="154" font-size="10" fill="#b8933d" text-anchor="middle">C</text>
<circle cx="110" cy="110" r="7" fill="#c9a227" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="110" y="96" font-size="9" fill="#1c2340" text-anchor="middle" style="opacity:0;animation:fadein 1s .3s forwards">عمود B/2</text>
<rect x="170" y="50" width="60" height="60" fill="none" stroke="#b3261e" stroke-width="1.6" stroke-dasharray="5 4" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="200" y="44" font-size="9" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .6s forwards">opening (فتحة)</text>
<line x1="170" y1="50" x2="230" y2="110" stroke="#1e7a4f" stroke-width="1.4" style="opacity:0;animation:fadein 1s .9s forwards"/>
<line x1="230" y1="50" x2="170" y2="110" stroke="#1e7a4f" stroke-width="1.4" style="opacity:0;animation:fadein 1s 1.1s forwards"/>
<text x="160" y="192" font-size="9.5" fill="#1c2340" text-anchor="middle">الأخضر: فحص الأقطار (diagonal check) — فيثاغورس</text>
<text x="160" y="210" font-size="9" fill="#6f6a5c" text-anchor="middle">set out بالمتر الشريط · التعامد الدقيق بـ theodolite</text>
</svg>`;
  },
  screwtypes() {
    return `<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="220" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">slot head</text>
<rect x="62" y="26" width="36" height="12" rx="5" fill="#8a8f98"/>
<line x1="66" y1="32" x2="94" y2="32" stroke="#1c2340" stroke-width="2.5"/>
<path d="M74 38 h12 l-2 60 h-8 Z" fill="#8a8f98"/>
<text x="80" y="118" font-size="9" fill="#6f6a5c" text-anchor="middle">شق مستقيم</text>
<text x="240" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">crosshead</text>
<rect x="222" y="26" width="36" height="12" rx="5" fill="#8a8f98"/>
<line x1="226" y1="32" x2="254" y2="32" stroke="#1c2340" stroke-width="2.5"/>
<line x1="240" y1="27.5" x2="240" y2="36.5" stroke="#1c2340" stroke-width="2.5"/>
<path d="M234 38 h12 l-2 60 h-8 Z" fill="#8a8f98"/>
<text x="240" y="118" font-size="9" fill="#6f6a5c" text-anchor="middle">شق X — ثبات أعلى</text>
<text x="80" y="146" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">self-tapping</text>
<path d="M74 152 h12 l-2 40 -4 12 -4 -12 Z" fill="#b8933d" style="opacity:0;animation:fadein 1s .3s forwards"/>
<text x="80" y="214" font-size="8.5" fill="#6f6a5c" text-anchor="middle">بيقص ثقبه بنفسه</text>
<text x="240" y="146" font-size="10" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">set / grub screw</text>
<rect x="222" y="152" width="36" height="14" fill="#8a8f98"/>
<circle cx="240" cy="186" r="12" fill="#d9c9a3" stroke="#1c2340" stroke-width="1"/>
<line x1="240" y1="166" x2="240" y2="176" stroke="#b3261e" stroke-width="2" style="opacity:0;animation:fadein 1s .6s forwards"/>
<text x="240" y="214" font-size="8.5" fill="#6f6a5c" text-anchor="middle">يكبس بطرفه = friction</text>
<text x="160" y="136" font-size="9.5" fill="#6f6a5c" text-anchor="middle">screw بمفك بدون صامولة · bolt مع nut</text>
</svg>`;
  },
  wallplug() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<rect x="0" y="30" width="130" height="140" fill="#b9b3a6"/>
<text x="60" y="24" font-size="9.5" fill="#6f6a5c" text-anchor="middle">حيط</text>
<rect x="130" y="80" width="60" height="30" rx="6" fill="#1e7a4f" opacity=".55"/>
<text x="196" y="98" font-size="9" fill="#1c2340">wall plug</text>
<line x1="250" y1="95" x2="196" y2="95" stroke="#8a8f98" stroke-width="7" style="opacity:0;animation:fadein 1s .3s forwards"/>
<path d="M130 78 l8 -6 M130 112 l8 6" stroke="#b3261e" stroke-width="2" fill="none" style="opacity:0;animation:fadein 1s .8s forwards"/>
<text x="160" y="136" font-size="9.5" fill="#b3261e" text-anchor="middle" style="opacity:0;animation:fadein 1s .8s forwards">expand → friction → يقاوم pullout</text>
<text x="160" y="160" font-size="9.5" fill="#1c2340" text-anchor="middle">expansion anchor: جلبة معدنية تتمدد مع الشد</text>
<text x="160" y="180" font-size="9.5" fill="#6f6a5c" text-anchor="middle">chemical anchor: قضيب (stud) مثبت بـ epoxy resin للأحمال العالية</text>
</svg>`;
  },
  rivet() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<rect x="40" y="80" width="100" height="12" fill="#8a8f98"/>
<rect x="40" y="104" width="100" height="12" fill="#8a8f98"/>
<ellipse cx="90" cy="76" rx="14" ry="7" fill="#c9a227"/>
<rect x="85" y="76" width="10" height="44" fill="#c9a227"/>
<text x="90" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">factory head + ساق بثقب</text>
<rect x="200" y="80" width="100" height="12" fill="#8a8f98"/>
<rect x="200" y="104" width="100" height="12" fill="#8a8f98"/>
<ellipse cx="250" cy="76" rx="14" ry="7" fill="#c9a227"/>
<rect x="245" y="76" width="10" height="40" fill="#c9a227"/>
<ellipse cx="250" cy="118" rx="13" ry="6" fill="#c9a227" style="opacity:0;animation:fadein 1s .5s forwards"/>
<text x="250" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">deform → shop head (دائم)</text>
<text x="160" y="168" font-size="9.5" fill="#1c2340" text-anchor="middle">solid rivet: الطائرات · blind/pop rivet: مسدس، مش للقوة العالية</text>
<text x="160" y="188" font-size="9.5" fill="#6f6a5c" text-anchor="middle">permanent fastener — ما بينفك بالفك</text>
</svg>`;
  },
  woodcats() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">deciduous → hardwood</text>
<rect x="74" y="70" width="10" height="50" fill="#8a6d3b"/>
<circle cx="79" cy="52" r="30" fill="#1e7a4f" opacity=".85"/>
<path d="M60 90 q6 10 2 16 M96 88 q-4 10 0 16 M79 92 q2 12 -3 18" stroke="#c9a227" stroke-width="2" fill="none" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="80" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">بتسقط أوراقها بالخريف</text>
<text x="240" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">coniferous → softwood</text>
<rect x="234" y="78" width="10" height="42" fill="#8a6d3b"/>
<path d="M239 30 L214 78 L264 78 Z" fill="#1e7a4f" opacity=".9"/>
<path d="M239 44 L208 92 L270 92 Z" fill="#1e7a4f" opacity=".7" style="opacity:0;animation:fadein 1s .4s forwards"/>
<text x="240" y="140" font-size="9" fill="#6f6a5c" text-anchor="middle">خضرا طول السنة · تنمو بسرعة</text>
<text x="160" y="168" font-size="10" fill="#1c2340" text-anchor="middle">solid wood = قطعة منشرة (grain + knots سليمة)</text>
<text x="160" y="188" font-size="10" fill="#6f6a5c" text-anchor="middle">engineered wood = طبقات أو جزيئات ملزوقة براتنج</text>
</svg>`;
  },
  woodmill() {
    return `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="200" fill="#fffdf6" rx="10"/>
<ellipse cx="46" cy="52" rx="26" ry="20" fill="#8a6d3b"/>
<ellipse cx="46" cy="52" rx="18" ry="13" fill="#d9c9a3"/>
<ellipse cx="46" cy="52" rx="9" ry="6" fill="#b8933d"/>
<text x="46" y="92" font-size="9" fill="#6f6a5c" text-anchor="middle">جذع</text>
<circle cx="120" cy="52" r="22" fill="#8a8f98" stroke="#1c2340" stroke-width="1.5"/>
<circle cx="120" cy="52" r="4" fill="#1c2340"/>
<path d="M120 30 L124 46 L138 36 L128 50 L142 52 L128 54 L138 68 L124 58 L120 74 L116 58 L102 68 L112 54 L98 52 L112 50 L102 36 L116 46 Z" fill="#fffdf6" opacity=".55"/>
<text x="120" y="92" font-size="9" fill="#6f6a5c" text-anchor="middle">circular saw بالمنشرة</text>
<rect x="180" y="34" width="120" height="16" fill="#c9a227" opacity=".8"/>
<path d="M180 50 h120" stroke="#1c2340" stroke-width="1" stroke-dasharray="2 3"/>
<text x="240" y="66" font-size="9" fill="#6f6a5c" text-anchor="middle">rough-sawn · خشن</text>
<rect x="180" y="80" width="120" height="16" fill="#c9a227"/>
<line x1="180" y1="96" x2="300" y2="96" stroke="#1c2340" stroke-width="1.5"/>
<text x="240" y="110" font-size="9" fill="#6f6a5c" text-anchor="middle">planed · ناعم للظاهر</text>
<text x="160" y="140" font-size="10" fill="#1c2340" text-anchor="middle">stress-graded: ماكينة (mechanically) أو مفتّش (visually)</text>
<text x="160" y="160" font-size="10" fill="#6f6a5c" text-anchor="middle">المفتّش بيبص على مواقع العقد (knots) — نقاط الضعف</text>
<text x="160" y="182" font-size="9.5" fill="#6f6a5c" text-anchor="middle">stress grade = قيمة قوة معيارية لحسابات التصميم</text>
</svg>`;
  },
  plywood() {
    return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="210" fill="#fffdf6" rx="10"/>
<text x="160" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">plywood: عروق كل طبقة 90° عن جارتها</text>
<rect x="60" y="30" width="200" height="14" fill="#c9a227"/>
<line x1="80" y1="37" x2="240" y2="37" stroke="#1c2340" stroke-width="1.5" marker-end="url(#parr)"/>
<rect x="60" y="46" width="200" height="14" fill="#b8933d"/>
<line x1="150" y1="50" x2="170" y2="56" stroke="#1c2340" stroke-width="1.5"/>
<line x1="170" y1="50" x2="150" y2="56" stroke="#1c2340" stroke-width="1.5"/>
<rect x="60" y="62" width="200" height="14" fill="#c9a227" style="opacity:0;animation:fadein 1s .4s forwards"/>
<line x1="80" y1="69" x2="240" y2="69" stroke="#1c2340" stroke-width="1.5"/>
<rect x="60" y="78" width="200" height="14" fill="#b8933d" style="opacity:0;animation:fadein 1s .7s forwards"/>
<line x1="150" y1="82" x2="170" y2="88" stroke="#1c2340" stroke-width="1.5"/>
<line x1="170" y1="82" x2="150" y2="88" stroke="#1c2340" stroke-width="1.5"/>
<text x="270" y="60" font-size="9" fill="#6f6a5c">plies</text>
<text x="160" y="114" font-size="9.5" fill="#6f6a5c" text-anchor="middle">أي شرخ ببلّش باتجاه، الطبقة اللي تحته بتوقّفه</text>
<text x="160" y="140" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">glulam: طبقات ملزوقة = جسر كبير</text>
<rect x="50" y="150" width="220" height="8" fill="#c9a227"/>
<rect x="50" y="160" width="220" height="8" fill="#b8933d"/>
<rect x="50" y="170" width="220" height="8" fill="#c9a227" style="opacity:0;animation:fadein 1s .5s forwards"/>
<path d="M60 196 q100 -14 200 0" stroke="#6f6a5c" stroke-width="1.4" fill="none" marker-end="url(#parr)"/>
<text x="160" y="208" font-size="9" fill="#6f6a5c" text-anchor="middle">بيحمل أحمال المباني الكبيرة (beams)</text>
<defs><marker id="parr" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill="#6f6a5c"/></marker></defs>
</svg>`;
  },
  weldtypes() {
    return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
<rect width="320" height="240" fill="#fffdf6" rx="10"/>
<text x="80" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">SMAW (stick)</text>
<line x1="52" y1="30" x2="76" y2="56" stroke="#1c2340" stroke-width="4"/>
<circle cx="76" cy="58" r="4" fill="#c9a227"/>
<rect x="30" y="64" width="100" height="10" fill="#8a8f98"/>
<text x="80" y="92" font-size="9" fill="#6f6a5c" text-anchor="middle">إلكترود مستهلَك + flux</text>
<text x="240" y="18" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">Gas (oxyacetylene)</text>
<line x1="212" y1="28" x2="236" y2="52" stroke="#1c2340" stroke-width="4"/>
<path d="M236 52 L244 62 L232 60 Z" fill="#c9a227"/>
<rect x="190" y="64" width="100" height="10" fill="#8a8f98"/>
<text x="240" y="92" font-size="9" fill="#6f6a5c" text-anchor="middle">شعلة أوكسي-أسيتيلين · CO2 يحمي</text>
<text x="80" y="128" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">MIG (GMAW)</text>
<line x1="52" y1="140" x2="76" y2="166" stroke="#1c2340" stroke-width="4"/>
<line x1="76" y1="166" x2="76" y2="172" stroke="#b3261e" stroke-width="2.4"/>
<rect x="30" y="174" width="100" height="10" fill="#8a8f98"/>
<text x="80" y="202" font-size="9" fill="#6f6a5c" text-anchor="middle">سلك مستمر مستهلَك + أرغون</text>
<text x="240" y="128" font-size="10.5" fill="#1c2340" text-anchor="middle" font-family="Georgia" font-weight="bold">TIG (GTAW)</text>
<line x1="212" y1="138" x2="236" y2="162" stroke="#1c2340" stroke-width="4"/>
<line x1="236" y1="162" x2="236" y2="168" stroke="#1e7a4f" stroke-width="2.4"/>
<line x1="258" y1="150" x2="246" y2="166" stroke="#b8933d" stroke-width="2.4"/>
<rect x="190" y="174" width="100" height="10" fill="#8a8f98"/>
<text x="240" y="202" font-size="9" fill="#6f6a5c" text-anchor="middle">تنغستن غير مستهلَك + قضيب منفصل</text>
<text x="160" y="228" font-size="10" fill="#6f6a5c" text-anchor="middle">كلها: غاز حماية يمنع الأكسجين يضعّف اللحام</text>
</svg>`;
  }
};
const SECTION_DIAGRAM = { load: ['vector'], stress: ['cables', 'curve'], types: ['loadtypes'], forces: ['forces5', 'beam'], failure: ['failures'], equilibrium: ['equilibrium'], resultant: ['cog'], truss: ['truss'], mix: ['mixdesign'], rc: ['prestress'], minerals: ['minerals'], glass: ['glasstypes'], dims: ['dims'], levelplumb: ['levelplumb'], welding: ['weldzone'], techniques: ['weldtypes'], categories: ['woodcats'], solid: ['woodmill'], engineered: ['plywood'], screws: ['screwtypes'], anchors: ['wallplug'], rivets: ['rivet'], dimensions: ['chainrun'], grids: ['gridplan'], supply: ['demandcurve'], efficiency: ['effloss'], carbons: ['steelgrades'], alloys: ['alloyfamily'], corrosion: ['rustlayers'], nonferrous: ['nonferrous'], plating: ['electroplate'], brief: ['briefcards'], calculations: ['safetyfactor'], metalsnon: ['matclass'], ecm: ['matclass'], composites: ['composite'], bolts: ['boltparts'], preload: ['preload'], washers: ['washers'], circdim: ['circleparts', 'tyrearc'], pipe: ['pipedim'], scales: ['drawscale'], views: ['viewtypes', 'proj3d'], natsynth: ['polychain'], thermo: ['thermosplit'], initial: ['designflow'], collab: ['revcycle'], tolerance: ['tolerancebar'], fit: ['fittypes'] };
function diagramBox(key, cap) {
  const d = h('div', { class: 'diagram' });
  d.innerHTML = DIAGRAMS[key]();
  d.append(h('div', { class: 'cap' }, cap));
  const re = h('button', { class: 'pbtn small', onclick: () => { d.innerHTML = DIAGRAMS[key](); d.append(h('div', { class: 'cap' }, cap), re); } }, '↺ أعد الرسم');
  d.append(re);
  return d;
}

/* ---------- views ---------- */
const app = $('#app');
const unitNumber = c => Number((c.unit.match(/\d+/) || [999])[0]);
const courses = Object.values(root.CHAPTERS || {}).sort((a, b) => unitNumber(a) - unitNumber(b));
const groups = [
  ['من الرسم إلى القياس', 'الوحدات 1 إلى 10', c => unitNumber(c) <= 10],
  ['المواد الهندسية', 'الوحدات 11 إلى 17', c => unitNumber(c) >= 11 && unitNumber(c) <= 17],
  ['التثبيت واللحام', 'الوحدات 26 إلى 28', c => unitNumber(c) >= 26 && unitNumber(c) <= 28],
  ['القوى والمنشآت', 'الوحدات 30 إلى 32', c => unitNumber(c) >= 30]
];
const takeaway = {
  u1draw: 'ابدأ بسؤالين: هل الرسم مبيّن الحجم الحقيقي؟ ومن أي جهة عم نشوفه؟ المقياس بجاوب عن الحجم، والمنظور بجاوب عن جهة النظر.',
  u2design: 'المشروع ببلّش بفكرة تقريبية. الفريق بيراجعها ويعدّلها، وبعدها بتصير رسومات أوضح يقدر الناس يشتغلوا منها.',
  u3: 'قبل ما تختار الحل، اعرف شو المطلوب وشو القيود. بعدين استخدم الحسابات لتتأكد إنّ الحل بيشتغل وبيظل آمن.',
  u4: 'القياس مش رقم بس. لازم تعرف من وين بلّشت تقيس وبأي اتجاه. الرف بدك إياه أفقي، والعمود بدك إياه رأسي.',
  u5loc: 'بدك تنقل مكان نقطة من المخطط للأرض؟ ثبّت نقطة مرجعية أول، وبعدين استخدم المسافات أو خطوط الشبكة.',
  u6circ: 'نص القطر من المركز للحافة، والقطر من حافة لحافة مرورًا بالمركز. بالماسورة اسأل كمان: القطر من جوّا ولا من برّا؟',
  u7acc: 'مش كل فرق صغير عيب. إذا القياس داخل حدود التسامح فهو مقبول. وإذا قطعتين بدهم يركبوا مع بعض، حدّد لو المطلوب فراغ أو تركيب مشدود.',
  u10: 'السعة: قديش النظام بيقدر يوصل. الطلب: قديش الناس بحاجة. الكفاءة: قديش من الشي اللي دخل طلع بشكل مفيد.',
  u5mat: 'اختيار المادة بيعتمد على شغلها. ميّز بين المعدن وغير المعدن، وبين مادة واحدة ومواد مجمّعة عشان تعطينا خواص مختلفة.',
  u12: 'الصلب أساسه حديد. تغيير الكربون أو إضافة عناصر ثانية بغيّر خواصه، والصدأ واحد من أسباب تدهوره.',
  u13: 'الألمنيوم والنحاس أمثلة على معادن لا حديدية. أحيانًا ما بنحتاج نصنع القطعة منها كلها؛ طبقة طلاء بتعطي السطح الخاصية المطلوبة.',
  u14poly: 'البوليمر زي سلسلة طويلة من وحدات صغيرة. بعض اللدائن بتلين لما نسخّنها من جديد، وبعضها بعد التصلّب ما بيرجع ينصهر بنفس الطريقة.',
  u15: 'السيراميك والزجاج ممكن يكونوا قاسيين، ومع هيك ينكسروا فجأة. قارن بين خواص المادة قبل ما تختار وين تستخدمها.',
  u16: 'الخرسانة قوية بالضغط وأضعف بالشد. عشان هيك بنضيف فولاذ التسليح بالمناطق اللي ممكن تتعرّض للشد.',
  u17: 'الخشب ممكن نستخدمه قطع مصمتة، أو نصنّع ألواح من طبقات أو أجزاء. اتجاه الألياف وطريقة التصنيع بيفرقوا باستعماله.',
  u26: 'البرغي والصامولة بمسكوا القطع مع بعض. الشدّ المسبق بيكبسهم على بعض، والرنقة ممكن توزّع الضغط تحت الرأس أو الصامولة.',
  u27: 'البرغي ممكن تمسكه بسنّه مباشرة، أو تحتاج وتد حسب سطح التثبيت. البرشام غالبًا بيعمل وصلة دائمة.',
  u28: 'اللحام بيوصل قطع من دون براغي. الطريقة اللي بتختارها بتأثّر على مصدر الحرارة وحماية منطقة اللحام.',
  u30: 'الحِمل هو القوة اللي بتأثّر على القطعة. الإجهاد هو القوة على مساحة، والانفعال هو التغيّر بالطول مقارنة بالطول الأصلي.',
  u31: 'القوة ممكن تشدّ أو تضغط أو تحني القطعة. بعض التشوّه بيروح لما نشيل القوة، وبعضه بضلّ أو بينتهي بفشل القطعة.',
  u32: 'عشان المنشأ يكون متّزن، لازم القوى وعزومها تتوازن. المحصّلة بتجمع أثر القوى، والجمالون بيوزّعها بين قضبانه.'
};
const termFix = {
  dimensions: 'تحديد المواقع بالأبعاد',
  metalsnon: 'المعادن والمواد غير المعدنية'
};
const sectionTitle = sec => termFix[sec.id] || sec.arTitle || sec.title;
let view = { name: 'home' };
function go(v, focus = false) {
  if (cur) cur.stop();
  closeSheet();
  view = v;
  render();
  root.scrollTo(0, 0);
  if (focus) $('.step-title', app)?.focus({ preventScroll: true });
}
function header() {
  return h('header', { class: 'top' }, h('div', { class: 'owner en' }, 'Osama Alrayyes'),
    h('h1', { class: 'en' }, 'Technical English'),
    h('div', { class: 'sub' }, 'مراجعة الإنجليزي التقني'));
}
function stepsFor(ch) {
  const rows = [{ kind: 'intro', title: 'فكرة الوحدة' }];
  ch.sections.forEach(sec => sec.paras.forEach((p, pi) => {
    const keys = SECTION_DIAGRAM[sec.id] || [];
    const diagrams = [...(pi === 0 ? keys.slice(0, 1) : []), ...(pi === sec.paras.length - 1 ? keys.slice(1) : [])];
    rows.push({ kind: 'para', title: sectionTitle(sec), sec, p, pi, diagrams });
  }));
  (ch.examples || []).forEach((ex, ei) => rows.push({ kind: 'example', title: ex.title, ex, ei }));
  return rows;
}
function currentStep(ch, step) {
  const n = Number(step ?? store.get('step.' + ch.id, 0));
  return Number.isInteger(n) ? Math.max(0, Math.min(stepsFor(ch).length - 1, n)) : 0;
}
function openStep(ch, step, focus = false) {
  const ix = currentStep(ch, step);
  store.set('last', ch.id);
  store.set('step.' + ch.id, ix);
  go({ name: 'ch', id: ch.id, step: ix, session: true }, focus);
}
function home() {
  const w = h('main', { class: 'wrap home-wrap' });
  const ch = root.CHAPTERS[store.get('last', '')];
  const hero = h('div', { class: 'home-intro' },
    h('div', { class: 'eyebrow' }, courses.length + ' وحدة للدراسة'),
    h('h2', null, 'افهمها صفحة صفحة'),
    h('p', null, 'ابدأ بالفكرة بالعربي، اقرأ النص الإنجليزي، واسمع الشرح على سرعتك. بعدها تدرّب وافهم سبب كل إجابة.'));
  if (ch) hero.append(h('button', { class: 'btn primary resume', onclick: () => openStep(ch) }, 'كمّل من مكانك: ' + ch.arTitle));
  w.append(hero, h('p', { class: 'sequence-note' }, 'ترقيم الوحدات مش متسلسل؛ استخدم رقم الوحدة اللي بتدور عليها.'));
  groups.forEach(([title, range, filter]) => {
    const group = h('section', { class: 'unit-group' }, h('div', { class: 'group-head' }, h('h2', null, title), h('span', null, range)));
    courses.filter(filter).forEach(c => {
      const answered = Object.values(store.get('q.' + c.id, {}) || {}).filter(x => x === 1).length;
      const position = currentStep(c);
      group.append(h('button', { class: 'unit-card', 'data-unit': c.id, onclick: () => openStep(c) },
        h('span', { class: 'unit-num' }, h('span', null, 'وحدة'), h('b', { class: 'en' }, unitNumber(c))),
        h('span', { class: 'unit-label' }, h('strong', null, c.arTitle), h('span', { class: 'en' }, c.title),
          h('small', null, (position ? 'صفحة ' + (position + 1) + ' · ' : '') + (answered ? answered + ' إجابة صحيحة بالتدريب' : stepsFor(c).length + ' صفحات قصيرة'))),
        h('span', { class: 'unit-arrow', 'aria-hidden': 'true' }, '‹')));
    });
    w.append(group);
  });
  return w;
}
function chapterActions(ch) {
  const options = [ ['practice', 'تدريب'], ['exam', 'امتحان'], ['terms', 'مصطلحات'], ['cards', 'بطاقات'], ['weak', 'نقاط ضعفي'], ['summary', 'ملخّص سريع'] ];
  const controls = h('div', { class: 'chapter-tools' }, options.map(([name, title]) =>
    h('button', { class: 'btn ghost', onclick: () => go({ name, id: ch.id }) }, title)));
  const download = h('button', { class: 'btn ghost offline-btn', onclick: ev => downloadChapter(ev.target, ch) }, 'تنزيل صوت الوحدة بدون إنترنت');
  return h('details', { class: 'toolbox' }, h('summary', null, 'التدريب والامتحان وأدوات الوحدة'), controls, download);
}
const courseClarifications = {
  'u10:0': 'تصحيح مصطلحات: قدرة الشبكة القصوى تُقاس مثلًا بالكيلوواط. الطاقة خلال فترة تُقاس مثلًا بالكيلوواط ساعة. مجموع الطاقة ÷ الوقت بيعطي متوسط القدرة، لكنه ما بكفي لمعرفة قدرة الذروة المطلوبة.',
  'u27:0': 'تصحيح مصطلح: البرغي ذاتي التسنين بيكوّن السِنّ في المادة، لكنه قد يحتاج ثقبًا أوليًا. ذاتي الحفر هو اللي بيحفر الفتحة بنفسه كمان.',
  'u32:1': 'تصحيح علمي: الاتزان يعني محصلة القوى ومجموع العزوم صفر. التعيين الاستاتيكي يعني إن معادلات الاتزان وحدها تكفي لحساب ردود الأفعال المجهولة. مش كل منشأ متزن معيّن استاتيكيًا.'
};
function chapterView(ch) {
  const steps = stepsFor(ch), ix = currentStep(ch, view.step), row = steps[ix], last = ix === steps.length - 1;
  const w = h('main', { class: 'wrap lesson-wrap' });
  w.append(h('div', { class: 'lesson-top' },
    h('button', { class: 'back', onclick: () => go({ name: 'home' }) }, '‹ كل الوحدات'),
    h('span', { class: 'badge' }, 'وحدة ' + unitNumber(ch))),
    h('h1', { class: 'lesson-title' }, ch.arTitle),
    h('div', { class: 'lesson-en en', lang: 'en' }, ch.title),
    chapterActions(ch));
  const index = h('details', { class: 'step-index' }, h('summary', null, 'فهرس الصفحات'));
  index.append(h('ol', null, ...steps.map((s, k) => h('li', null,
    h('button', Object.assign({ type: 'button', onclick: () => openStep(ch, k, true) }, k === ix ? { 'aria-current': 'step' } : {}),
      h('span', null, k + 1), s.kind === 'para' ? s.title + ' · فقرة ' + (s.pi + 1) : s.kind === 'example' ? 'مثال: ' + s.title : s.title)))));
  w.append(h('div', { class: 'lesson-progress' },
    h('div', { class: 'progress-caption' }, 'صفحة ' + (ix + 1) + ' من ' + steps.length),
    h('progress', { value: ix + 1, max: steps.length, 'aria-label': 'مكانك في الوحدة' })), index);
  const kind = row.kind === 'intro' ? 'ابدأ هون' : row.kind === 'para' ? 'فقرة ' + (row.pi + 1) + ' من ' + row.sec.paras.length : 'مثال ' + (row.ei + 1) + ' من الحياة';
  const card = h('article', { class: 'study-card ' + row.kind }, h('div', { class: 'eyebrow' }, kind),
    h('h2', { class: 'step-title', tabindex: '-1' }, row.title));
  if (row.kind === 'intro') {
    const overview = h('details', { class: 'study-fold' }, h('summary', null, 'التفاصيل والمصطلحات المهمة'), h('p', { class: 'arp' }, ch.intro.ar));
    card.append(h('p', { class: 'quick-idea' }, takeaway[ch.id]), player(ch.intro.audio), overview);
  } else if (row.kind === 'para') {
    const p = row.p, { frag, spans } = wordSpans(p.en, p.keys || [], dictFor(ch));
    card.append(h('p', { class: 'quick-idea' }, p.simple));
    const correction = row.sec === ch.sections[0] && courseClarifications[ch.id + ':' + row.pi];
    if (correction) card.append(h('aside', { class: 'course-clarification' }, correction, h('small', null, 'النص والتسجيل تحته من الشرح الأصلي. اعتمد التصحيح أعلاه.')));
    card.append(player(p.audio, spans),
      h('div', { class: 'bilingual' }, h('h3', null, 'النص الإنجليزي'), h('p', { class: 'enp en', lang: 'en' }, frag),
        h('h3', null, 'الترجمة بالعربي'), h('p', { class: 'arp' }, p.ar)));
    row.diagrams.forEach(key => card.append(diagramBox(key, '')));
  } else {
    const ex = row.ex;
    card.append(player(ex.audio), h('p', { class: 'arp example-text' }, ex.ar),
      h('details', { class: 'study-fold solution' }, h('summary', null, 'شوف الحل'), h('p', null, ex.sol)));
  }
  const nav = h('nav', { class: 'step-nav', 'aria-label': 'التنقّل بين صفحات الوحدة' },
    h('div', { class: 'step-nav-inner' },
      h('button', Object.assign({ class: 'btn ghost', onclick: () => openStep(ch, ix - 1, true) }, ix === 0 ? { disabled: '' } : {}), 'السابق'),
      h('span', { class: 'page-count en' }, (ix + 1) + ' / ' + steps.length),
      h('button', { class: 'btn primary', onclick: () => last ? go({ name: 'practice', id: ch.id }) : openStep(ch, ix + 1, true) }, last ? 'ابدأ التدريب' : 'التالي')));
  w.append(card, nav);
  return w;
}
function summaryView(ch) {
  const w = h('main', { class: 'wrap' }, h('button', { class: 'back', onclick: () => openStep(ch) }, '‹ رجوع للشرح'),
    h('h1', { class: 'lesson-title' }, 'ملخّص: ' + ch.arTitle), h('p', { class: 'quick-idea' }, takeaway[ch.id]));
  ch.sections.forEach(sec => w.append(h('section', { class: 'study-card compact' }, h('h2', null, sectionTitle(sec)),
    h('ul', { class: 'summary-list' }, sec.paras.map(p => h('li', null, p.simple))))));
  return w;
}
async function downloadChapter(btn, ch) {
  if (!root.caches) { btn.textContent = 'التنزيل غير متاح بهالمتصفّح'; return; }
  const urls = [ch.intro?.audio, ...ch.sections.flatMap(s => s.paras.map(p => p.audio)), ...(ch.examples || []).map(e => e.audio)].filter(Boolean);
  btn.disabled = true;
  btn.textContent = 'جاري التنزيل…';
  let ok = 0;
  try {
    const cache = await root.caches.open('te-audio');
    for (const url of urls) {
      try {
        if (!(await cache.match(url))) {
          const response = await fetch(url);
          if (response.status !== 200) continue;
          if (!(await cache.match(url))) await cache.put(url, response);
        }
        btn.textContent = 'تم تنزيل ' + (++ok) + ' من ' + urls.length;
      } catch (_) { /* A failed clip does not block the rest. */ }
    }
  } catch (_) {}
  btn.textContent = ok === urls.length ? '✓ جاهز بدون إنترنت (' + ok + ')' : 'تم تنزيل ' + ok + ' من ' + urls.length + ' · جرّب مرة ثانية';
  btn.disabled = false;
}

/* ---------- practice / exam / weak ---------- */
function answerGuide(ch, bank, idx, q, selected) {
  const reason = root.QUESTION_GUIDE?.[ch.id]?.[bank]?.[idx] || q.why;
  const right = selected === q.a;
  const out = h('div', { class: 'why', role: 'status' },
    h('strong', null, 'الإجابة الصحيحة: '), h('bdi', { lang: 'en' }, q.opts[q.a]),
    h('div', { class: 'result-label' }, selected === undefined ? 'بدون إجابة' : right ? 'إجابتك صحيحة' : 'اختيارك: ',
      selected !== undefined && !right ? h('bdi', { lang: 'en' }, q.opts[selected]) : ''),
    h('p', null, h('strong', null, 'كيف نعرف؟ '), inlineEnglish(reason || '')));
  return out;
}
function inlineEnglish(text) {
  return text.split(/\{([^{}]+)\}/).map((v, i) => i % 2 ? h('bdi', { dir: 'ltr', lang: 'en' }, v) : v);
}
function questionShell(q, idx, click, shuffle = false) {
  const order = q.opts.map((_, i) => i);
  if (shuffle) for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const card = h('section', { class: 'q', id: 'question-' + (idx + 1), tabindex: '-1' },
    h('div', { class: 'qt en', lang: 'en' }, h('span', { class: 'qno' }, (idx + 1) + '.'), q.q));
  order.forEach((i, pos) => card.append(h('button', { class: 'opt en', type: 'button', lang: 'en',
    'data-option': i, 'aria-pressed': 'false', onclick: e => click(i, e.currentTarget, card) },
    h('span', { class: 'letter', 'aria-hidden': 'true' }, 'ABCD'[pos] || String(pos + 1)), h('span', { class: 'option-text' }, q.opts[i]))));
  return card;
}
function reveal(card, q, selected) {
  const os = $$('.opt', card);
  os.forEach(o => {
    const i = +o.dataset.option;
    o.disabled = true; o.classList.remove('sel'); o.setAttribute('aria-pressed', String(selected === i));
    o.classList.toggle('ok', i === q.a);
    o.classList.toggle('bad', i === selected && selected !== q.a);
  });
}
function qCard(ch, q, idx, onResult) {
  return questionShell(q, idx, (i, b, card) => {
    const good = i === q.a;
    reveal(card, q, i);
    const key = 'q.' + ch.id, st = store.get(key, {});
    st[idx] = good ? 1 : 0;
    store.set(key, st);
    const wk = store.get('weak.' + ch.id, {});
    if (good) { if (wk['p' + idx]) { wk['p' + idx]--; if (wk['p' + idx] <= 0) delete wk['p' + idx]; } }
    else wk['p' + idx] = 2;
    store.set('weak.' + ch.id, wk);
    card.append(answerGuide(ch, 'practice', idx, q, i));
    if (onResult) onResult(good);
  });
}
function questionIndex(cards, caption = 'انتقل إلى سؤال') {
  return h('details', { class: 'q-index' }, h('summary', null, caption),
    h('nav', { 'aria-label': caption }, cards.map((card, i) => h('button', { type: 'button',
      'aria-label': 'السؤال ' + (i + 1), onclick: () => { card.scrollIntoView({block:'start'}); card.focus({preventScroll:true}); } }, i + 1))));
}
function questionPage(ch, title, note) {
  const w = h('main', { class: 'wrap q-wrap' },
    h('button', { class: 'back', onclick: () => go({ name: 'ch', id: ch.id }) }, '‹ رجوع للوحدة'),
    h('h1', { class: 'q-page-title' }, title + ': ' + ch.arTitle), h('p', { class: 'q-headnote' }, note));
  return w;
}
function appliedPractice(ch) {
  const rows = root.QUESTION_GUIDE?.[ch.id]?.apply || [];
  if (!rows.length) return null;
  return h('section', { class: 'q-extra' }, h('h3', null, 'تطبيق بدون اختيارات'),
    h('p', { class: 'q-headnote' }, 'جاوب بكلمتين أو بجملة، أو احسب على ورقة. بعدها افتح الحل وقارن طريقتك.'),
    rows.map(([topic, en, ar, solution]) => h('article', { class: 'q' },
      h('p', { class: 'q-transfer-title' }, topic), h('p', { class: 'q-transfer-en en', lang: 'en' }, en), h('p', { class: 'q-headnote' }, ar),
      h('details', { class: 'transfer' }, h('summary', null, 'اعرض الحل وطريقته'),
        h('div', { class: 'transfer-answer' }, inlineEnglish(solution))))));
}
function practiceView(ch) {
  const w = questionPage(ch, 'تدريب', 'جرّب أولًا. بعد كل إجابة بتشوف ليش هي الصح. وفي آخر الصفحة تطبيق من دون خيارات.');
  const score = h('div', { class: 'scorebar', role: 'status' }, 'الصحيح بهالمحاولة: ', h('bdi', { dir: 'ltr' }, h('b', null, '0'), ' / ' + ch.questions.length));
  let n = 0;
  const cards = ch.questions.map((q, i) => qCard(ch, q, i, good => { if (good) $('b', score).textContent = ++n; }));
  w.append(score, questionIndex(cards), ...cards);
  const apply = appliedPractice(ch);
  if (apply) w.append(apply);
  return w;
}
function examView(ch) {
  const w = questionPage(ch, 'اختبار تجريبي', 'اختَر وعدّل إجاباتك براحتك. الحلول وشرحها بتظهر بعد التسليم. ترتيب الخيارات بيتغيّر مع كل محاولة.');
  const answers = {};
  const cards = ch.exam.map((q, i) => questionShell(q, i, (j, b, card) => {
    answers[i] = j;
    $$('.opt', card).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  }, true));
  const res = h('div', { class: 'q-summary', tabindex: '-1', role: 'status' });
  const prior = store.get('exam.' + ch.id, 0);
  if (prior) w.append(h('p', { class: 'hint' }, 'أفضل نتيجة سابقة بهالاختبار: ', h('bdi', { dir: 'ltr' }, prior + '%')));
  const submit = h('button', { class: 'btn primary wide test-submit', type: 'button', onclick: () => {
    const blank = ch.exam.length - Object.keys(answers).length;
    if (blank && !confirm('في ' + blank + ' سؤال بدون جواب. بدك تسلّم؟')) return;
    submit.disabled = true;
    let ok = 0;
    cards.forEach((card, i) => {
      const q = ch.exam[i];
      reveal(card, q, answers[i]);
      card.append(answerGuide(ch, 'exam', i, q, answers[i]));
      if (answers[i] === q.a) ok++;
    });
    const pct = Math.round(100 * ok / ch.exam.length);
    store.set('exam.' + ch.id, Math.max(pct, prior));
    res.append(h('div', { class: 'scorebar' }, 'نتيجة الاختبار التجريبي: ', h('b', { dir: 'ltr', class: 'en' }, ok + ' / ' + ch.exam.length + ' (' + pct + '%)')),
      h('p', { class: 'q-headnote' }, 'راجع شرح كل سؤال، حتى لو جاوبت صح.'),
      h('button', { class: 'btn ghost', type: 'button', onclick: () => go({name:'exam', id:ch.id}) }, 'ابدأ محاولة جديدة'));
    res.scrollIntoView({block:'start'}); res.focus({preventScroll:true});
  } }, 'سلّم وشوف الشرح');
  w.append(res, questionIndex(cards), ...cards, h('div', { class: 'exam-actions' }, submit));
  return w;
}

function weakView(ch) {
  const w = h('div', { class: 'wrap' });
  w.append(h('button', { class: 'back', onclick: () => go({ name: 'ch', id: ch.id }) }, '→ رجوع للفصل'));
  w.append(h('h2', { class: 'sec' }, '❌ نقاط ضعفي'));
  const wk = store.get('weak.' + ch.id, {});
  const idxs = Object.keys(wk).map(k => +k.slice(1)).filter(i => ch.questions[i]);
  if (!idxs.length) { w.append(h('p', { class: 'hint' }, 'ما في نقاط ضعف مسجّلة. أي سؤال تغلط فيه بالتدريب بيرجع يظهر هون — وبختفي لما تجاوبه صح مرتين.')); return w; }
  w.append(h('p', { class: 'hint' }, 'جاوب صح مرتين عشان يختفي السؤال من هون.'));
  idxs.forEach(i => w.append(qCard(ch, ch.questions[i], i)));
  return w;
}

/* ---------- terms ---------- */
function termsView(ch) {
  const w = h('div', { class: 'wrap' });
  w.append(h('button', { class: 'back', onclick: () => go({ name: 'ch', id: ch.id }) }, '→ رجوع للفصل'));
  w.append(h('h2', { class: 'sec' }, '📖 مصطلحات الفصل (' + ch.terms.length + ')'));
  const inp = h('input', { type: 'search', placeholder: 'ابحث...', style: 'width:100%;padding:9px;border-radius:9px;border:1.5px solid var(--gold-soft);margin:4px 0 10px;font-size:14px' });
  const list = h('div', null);
  const draw = f => {
    list.innerHTML = '';
    ch.terms.filter(([en, ar, def]) => !f || en.toLowerCase().includes(f) || ar.includes(f)).forEach(([en, ar, def]) => {
      list.append(h('div', { class: 'term', onclick: () => showSheet({ en, ar, def }, en) },
        h('span', { class: 'e' }, en), h('span', { class: 'a' }, ar), h('span', { class: 'dd' }, def)));
    });
  };
  inp.addEventListener('input', () => draw(inp.value.trim().toLowerCase()));
  draw('');
  w.append(inp, list);
  return w;
}

/* ---------- flashcards (Leitner SRS) ---------- */
function cardsView(ch) {
  const w = h('div', { class: 'wrap' });
  w.append(h('button', { class: 'back', onclick: () => go({ name: 'ch', id: ch.id }) }, '→ رجوع للفصل'));
  w.append(h('h2', { class: 'sec' }, '🃏 بطاقات المصطلحات'));
  const now = Date.now();
  const srs = store.get('srs.' + ch.id, {});
  const due = ch.terms.filter(([en]) => !srs[en] || (srs[en].due || 0) <= now);
  const doneN = ch.terms.length - due.length;
  if (!due.length) {
    w.append(h('div', { class: 'scorebar' }, 'خلّصت كل البطاقات لليوم 🎉'));
    w.append(h('p', { class: 'hint' }, 'رجّع بكرة — البطاقات بترجع حسب نظام التكرار المتباعد.'));
    return w;
  }
  w.append(h('p', { class: 'hint' }, 'مستحق الآن: ' + due.length + ' · متقن: ' + doneN + '/' + ch.terms.length));
  let i = 0, flipped = false;
  const box = h('div', null);
  const show = () => {
    const [en, ar, def] = due[i];
    box.innerHTML = '';
    const fc = h('div', { class: 'fc', onclick: () => { flipped = !flipped; show(); } },
      flipped ? [h('div', { class: 'ar' }, ar), h('div', { class: 'd' }, def), h('div', { class: 'flip en' }, en)]
              : [h('div', { class: 'en' }, en), h('div', { class: 'flip' }, 'اضغط لتشوف المعنى')]);
    box.append(fc, h('div', { class: 'hint', style: 'text-align:center' }, (i + 1) + ' / ' + due.length));
    if (flipped) {
      const grade = (label, box2) => () => {
        const cur2 = srs[en] || { box: 0 };
        cur2.box = box2 === 0 ? 0 : Math.min(4, cur2.box + 1);
        const mins = box2 === 0 ? 10 : [1440, 2880, 5760, 10080][Math.min(3, cur2.box - 1)];
        cur2.due = Date.now() + mins * 60000;
        srs[en] = cur2; store.set('srs.' + ch.id, srs);
        i++; flipped = false;
        if (i >= due.length) { go({ name: 'cards', id: ch.id }); return; }
        show();
      };
      box.append(h('div', { class: 'srs-row' },
        h('button', { class: 'btn ghost', onclick: grade('صعب', 0) }, 'صعب ↺'),
        h('button', { class: 'btn', onclick: grade('وسط', 1) }, 'وسط'),
        h('button', { class: 'btn gold', onclick: grade('سهل', 2) }, 'سهل ✓')));
    }
  };
  show();
  w.append(box);
  return w;
}

/* ---------- render ---------- */
function render() {
  app.innerHTML = '';
  const ch = view.id ? root.CHAPTERS[view.id] : null;
  if (view.name === 'home') app.append(header());
  if (view.name === 'home') app.append(home());
  else if (view.name === 'ch') app.append(chapterView(ch));
  else if (view.name === 'practice') app.append(practiceView(ch));
  else if (view.name === 'exam') app.append(examView(ch));
  else if (view.name === 'weak') app.append(weakView(ch));
  else if (view.name === 'terms') app.append(termsView(ch));
  else if (view.name === 'cards') app.append(cardsView(ch));
  else if (view.name === 'summary') app.append(summaryView(ch));
}
render();

/* ---------- sw ---------- */
if ('serviceWorker' in navigator) root.addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {}));
})(typeof window !== 'undefined' ? window : globalThis);
