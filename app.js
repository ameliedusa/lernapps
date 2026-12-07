/* Lernen – Lern-App für alle Module. Reines Vanilla JS, keine Abhängigkeiten außer KaTeX. */
'use strict';

/* ---------- Daten ---------- */
const MODULES = window.MODULES || [];
const MOD = Object.fromEntries(MODULES.map(m => [m.id, m]));
const DEFAULT_COLORS = ['#5ac8fa', '#bf5af2', '#ff9f0a'];

function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }

// normalisierte Karten / Fragen mit stabilen IDs
for (const m of MODULES) {
  m.chapters.forEach((c, ci) => {
    c.idx = ci;
    c.cards = (c.cards || []).map(([q, a]) => ({ q, a, id: hash(m.id + '|' + q), m: m.id, c: c.id }));
    c.quiz = (c.quiz || []).map(([q, o, a, e]) => ({ q, o, a, e, id: hash(m.id + '|quiz|' + q), m: m.id, c: c.id }));
    c.summary = c.summary || [];
  });
  m.allCards = m.chapters.flatMap(c => c.cards);
  m.allQuiz = m.chapters.flatMap(c => c.quiz);
}

/* ---------- Profile & Speicher (Leitner-System) ---------- */
const CFG = window.LERNEN_CONFIG || { users: [{ name: 'Amelie', color: '#ff375f' }, { name: 'Lara', color: '#0a84ff' }] };
const USERS = CFG.users;
const userInfo = n => USERS.find(u => u.name === n) || { name: n, color: '#8e8e93' };
const ls = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} }
};
let USER = USERS.some(u => u.name === ls.get('lernen.user')) ? ls.get('lernen.user') : null;
const keyFor = u => 'lernen.v1.' + u;
const INTERVALS = [0, 1, 2, 4, 8, 16, 32]; // Tage je Box
let S = emptyState();
function emptyState() { return { cards: {}, quiz: {}, days: {} }; }
function loadUser(u) {
  let st = null;
  try { st = JSON.parse(ls.get(keyFor(u))); } catch {}
  if (!st) { // Fortschritt aus der Zeit vor den Profilen übernehmen (einmalig)
    try { const old = JSON.parse(ls.get('lernen.v1')); if (old && old.cards) { st = old; ls.set(keyFor(u), JSON.stringify(old)); if (ls.get(keyFor(u))) localStorage.removeItem('lernen.v1'); } } catch {}
  }
  S = Object.assign(emptyState(), st || {});
}
if (USER) loadUser(USER);
function theme() { return ls.get('lernen.theme') || 'auto'; }
function save() { if (!USER) return; ls.set(keyFor(USER), JSON.stringify(S)); Sync.schedule(); }

/* ---------- Abgleich mit Supabase ---------- */
const Sync = {
  on: !!(CFG.supabaseUrl && CFG.supabaseKey),
  timer: null, last: null, error: null,
  headers(extra) { // neue Schlüssel (sb_publishable_…) nur als apikey, alte JWT-Schlüssel zusätzlich als Bearer
    const h = { apikey: CFG.supabaseKey, 'Content-Type': 'application/json' };
    if (CFG.supabaseKey.startsWith('eyJ')) h.Authorization = 'Bearer ' + CFG.supabaseKey;
    return Object.assign(h, extra || {});
  },
  url(q) { return CFG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/lernstand' + q; },
  schedule() { if (!this.on) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), 1500); },
  async push() {
    if (!this.on || !USER) return;
    try {
      const r = await fetch(this.url(''), { method: 'POST', headers: this.headers({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
        body: JSON.stringify([{ name: USER, state: S, summary: summary(), updated_at: new Date().toISOString() }]) });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      this.last = Date.now(); this.error = null;
    } catch (e) { this.error = String(e.message || e); }
  },
  async pull() { // eigenen Stand vom Server holen und mit dem lokalen zusammenführen
    if (!this.on || !USER) return false;
    try {
      const r = await fetch(this.url('?select=state&name=eq.' + encodeURIComponent(USER)), { headers: this.headers() });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rows = await r.json();
      if (rows[0] && rows[0].state) { S = mergeState(S, rows[0].state); ls.set(keyFor(USER), JSON.stringify(S)); }
      this.last = Date.now(); this.error = null;
      return true;
    } catch (e) { this.error = String(e.message || e); return false; }
  },
  async all() { // Zusammenfassungen aller Profile fürs Ranking
    if (!this.on) return null;
    try {
      const r = await fetch(this.url('?select=name,summary,updated_at'), { headers: this.headers() });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      this.error = null; return await r.json();
    } catch (e) { this.error = String(e.message || e); return null; }
  }
};
function mergeState(a, b) {
  const out = emptyState();
  for (const src of [a, b]) for (const [id, st] of Object.entries(src.cards || {})) {
    const cur = out.cards[id];
    if (!cur || (st.t || 0) > (cur.t || 0) || ((st.t || 0) === (cur.t || 0) && (st.n || 0) > (cur.n || 0))) out.cards[id] = st;
  }
  for (const src of [a, b]) for (const [d, n] of Object.entries(src.days || {})) out.days[d] = Math.max(out.days[d] || 0, n);
  for (const src of [a, b]) for (const [m, q] of Object.entries(src.quiz || {})) {
    const cur = out.quiz[m] || { a: 0, c: 0 };
    out.quiz[m] = (q.a || 0) >= cur.a ? { a: q.a || 0, c: q.c || 0 } : cur;
  }
  return out;
}
const DAY = 864e5;
const today = () => new Date().toISOString().slice(0, 10);

function cardState(id) { return S.cards[id]; }
function isDue(card) { const st = S.cards[card.id]; return st && st.d <= Date.now(); }
function isNew(card) { return !S.cards[card.id]; }
// Bewertung: 0 = Nochmal, 1 = Schwer, 2 = Gut, 3 = Einfach
const GRADES = [
  { key: 'again', label: 'Nochmal', cls: 'bad' },
  { key: 'hard', label: 'Schwer', cls: 'hard' },
  { key: 'good', label: 'Gut', cls: 'good' },
  { key: 'easy', label: 'Einfach', cls: 'easy' }
];
const MAXBOX = INTERVALS.length - 1;
function schedule(card, level) {
  const b = S.cards[card.id]?.b || 0;
  if (level === 0) return { b: 0, days: 0 };                                   // in 5 Minuten wieder
  if (level === 1) return { b, days: b === 0 ? 1 / 24 : Math.max(1, Math.round(INTERVALS[b] / 2)) }; // kein Aufstieg
  const nb = Math.min(b + (level === 3 ? 2 : 1), MAXBOX);
  return { b: nb, days: INTERVALS[nb] * (level === 3 && nb === MAXBOX ? 1.5 : 1) };
}
function intervalLabel(card, level) {
  const { days } = schedule(card, level);
  if (!days) return '5 Min';
  if (days < 1) return Math.round(days * 24) + ' Std';
  if (days < 7) return days + ' T';
  if (days < 30) return Math.round(days / 7) + ' Wo';
  return Math.round(days / 30) + ' Mon';
}
function grade(card, level) {
  const st = S.cards[card.id] || { b: 0, d: 0, n: 0 };
  const { b, days } = schedule(card, level);
  st.n++; st.b = b; st.g = level; st.t = Date.now();
  st.d = days ? Date.now() + days * DAY - 3600e3 : Date.now() + 60e3 * 5;
  S.cards[card.id] = st;
  logActivity();
  save();
}
function logActivity() { const t = today(); S.days[t] = (S.days[t] || 0) + 1; }
function streak() {
  let n = 0; const d = new Date();
  if (!S.days[today()]) d.setDate(d.getDate() - 1);
  while (S.days[d.toISOString().slice(0, 10)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function mastery(cards) {
  if (!cards.length) return 0;
  return cards.reduce((s, c) => s + Math.min((S.cards[c.id]?.b || 0), 4) / 4, 0) / cards.length;
}
function dueCount(cards) { return cards.filter(isDue).length; }

/* ---------- Helfer ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; }

// Mini-Markdown: ```code```, `code`, **fett**, Listen mit "- ", Zeilenumbrüche. Mathe via KaTeX ($…$, $$…$$).
function md(src) {
  if (src == null) return '';
  const blocks = [];
  let s = String(src).replace(/```(\w*)\n?([\s\S]*?)```/g, (_, l, code) => { blocks.push('<pre><code>' + esc(code.replace(/\n$/, '')) + '</code></pre>'); return '\u0000' + (blocks.length - 1) + '\u0000'; });
  s = esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const lines = s.split('\n'); let out = '', inList = false;
  for (const ln of lines) {
    const m = ln.match(/^\s*[-•]\s+(.*)/);
    if (m) { if (!inList) { out += '<ul>'; inList = true; } out += '<li>' + m[1] + '</li>'; }
    else { if (inList) { out += '</ul>'; inList = false; } out += ln + '<br>'; }
  }
  if (inList) out += '</ul>';
  out = out.replace(/(<br>)+$/, '').replace(/<br>(<ul>|<\u0000)/g, '$1');
  return out.replace(/\u0000(\d+)\u0000(<br>)?/g, (_, i) => blocks[+i]);
}
function renderMath(el) {
  if (window.renderMathInElement) {
    try {
      renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false });
    } catch {}
  }
}
const chev = '<svg class="chev" viewBox="0 0 9 15"><path d="M1.5 1.5 7.5 7.5 1.5 13.5"/></svg>';
function setTheme(m) {
  const [c1, c2, c3] = m ? m.colors : DEFAULT_COLORS;
  const r = document.documentElement.style;
  r.setProperty('--c1', c1); r.setProperty('--c2', c2); r.setProperty('--c3', c3 || c1);
  r.setProperty('--mc', m ? c2 : '#0a84ff');
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast glass strong'; t.textContent = msg; document.body.append(t); setTimeout(() => t.remove(), 1800); }

/* ---------- Router ---------- */
const routes = [];
function route(re, fn) { routes.push([re, fn]); }
let cleanup = null;
function navigate() {
  const h = location.hash.replace(/^#/, '') || '/';
  if (!USER && h !== '/wer') { location.replace('#/wer'); return; }
  if (cleanup) { cleanup(); cleanup = null; }
  for (const [re, fn] of routes) {
    const m = h.match(re);
    if (m) { const v = fn(...m.slice(1).map(x => x == null ? x : decodeURIComponent(x))); if (v) show(v); return; }
  }
  location.hash = '#/';
}
function show(v) {
  setTheme(v.module || null);
  document.body.classList.toggle('immersive', !!v.immersive);
  const nav = $('#nav');
  nav.className = 'nav';
  nav.innerHTML = v.back != null
    ? `<a class="circle-btn glass press" href="#${v.back}" aria-label="Zurück"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><div class="navtitle">${esc(v.navTitle || v.title || '')}</div>${v.navRight || '<span class="spacer"></span>'}`
    : '';
  const view = $('#view');
  view.innerHTML = v.html;
  view.firstElementChild?.classList.add('enter');
  document.querySelectorAll('#tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === v.tab));
  window.scrollTo(0, 0);
  renderMath(view);
  if (v.mount) cleanup = v.mount(view) || null;
}
window.addEventListener('scroll', () => { $('#nav').classList.toggle('scrolled', window.scrollY > 40); }, { passive: true });

/* ---------- Views ---------- */
function moduleCard(m) {
  const due = dueCount(m.allCards), pct = Math.round(mastery(m.allCards) * 100);
  return `<a class="mcard glass press" href="#/m/${m.id}" style="--c1:${m.colors[0]};--c2:${m.colors[1]}">
    ${due ? `<span class="due-pill">${due}</span>` : ''}
    <div class="ic">${m.icon}</div>
    <div class="t">${esc(m.title)}</div>
    <div class="s">${m.allCards.length} Karten · ${pct}%</div>
    <div class="bar"><i style="width:${pct}%"></i></div></a>`;
}

route(/^\/$/, () => {
  const all = MODULES.flatMap(m => m.allCards);
  const due = dueCount(all), st = streak();
  const greet = (h => h < 11 ? 'Guten Morgen' : h < 18 ? 'Hallo' : 'Guten Abend')(new Date().getHours());
  return {
    tab: 'home',
    html: `<div>
      <div class="title-row"><h1 class="large-title" style="margin-top:6px">Lernen</h1><a class="user-chip glass press" href="#/wer" aria-label="Profil wechseln">${avatar(USER, 34)}<span>${esc(USER)}</span></a></div>
      <p class="subtitle">${greet}, ${esc(USER)}! ${st ? `🔥 ${st} ${st === 1 ? 'Tag' : 'Tage'} in Folge` : 'Starte heute deine Lernserie.'}</p>
      <div class="hero glass">
        <div class="grow"><div class="big">${due}</div><div class="lbl">Karten heute fällig · ${all.length} insgesamt</div></div>
        <a class="btn primary press" href="#/heute">${due ? 'Wiederholen' : 'Lernen'}</a>
      </div>
      <h2 class="section-h">Module</h2>
      <div class="grid">${MODULES.map(moduleCard).join('')}</div>
    </div>`
  };
});

route(/^\/m\/([^/]+)$/, id => {
  const m = MOD[id]; if (!m) return null;
  const due = dueCount(m.allCards), nw = m.allCards.filter(isNew).length;
  const terms = termCards(m.allCards).length;
  return {
    module: m, back: '/', title: m.title, tab: 'home',
    html: `<div>
      <h1 class="large-title">${esc(m.title)}</h1>
      <p class="subtitle">${esc(m.sub || '')}</p>
      <div class="hero glass">
        <div class="grow"><div class="big">${Math.round(mastery(m.allCards) * 100)}%</div><div class="lbl">beherrscht · ${due} fällig · ${nw} neu</div></div>
        <a class="btn primary press" href="#/lernen/${m.id}">Lernen</a>
      </div>
      <div class="actions">
        <a class="tile glass press" href="#/lernen/${m.id}"><span class="ti">🗂️</span>Karteikarten<small>${m.allCards.length}</small></a>
        <a class="tile glass press" href="#/quiz/${m.id}"><span class="ti">✅</span>Quiz<small>${m.allQuiz.length} Fragen</small></a>
        <a class="tile glass press" href="#/begriffe/${m.id}"><span class="ti">🔤</span>Begriffe<small>${terms} Defs</small></a>
      </div>
      <a class="row glass press" style="border-radius:18px;margin-top:10px" href="#/durch/${m.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]}">🔁</span><span class="rt"><b>Alle Karten durchgehen</b><small>${m.allCards.length} Karten gemischt, egal ob fällig</small></span>${chev}</a>
      <a class="row glass press" style="border-radius:18px;margin-top:10px" href="#/glossar/${m.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]}">Aa</span><span class="rt"><b>Glossar & Nachschlagen</b><small>Alle Definitionen durchsuchen</small></span>${chev}</a>
      <div class="caption">Kapitel</div>
      <div class="list glass">${m.chapters.map((c, i) => {
        const p = Math.round(mastery(c.cards) * 100);
        return `<a class="row" href="#/m/${m.id}/c/${c.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]}">${i + 1}</span><span class="rt"><b>${esc(c.title)}</b><small>${c.cards.length} Karten · ${c.quiz.length} Fragen · ${p}%</small></span>${chev}</a>`;
      }).join('')}</div>
      ${m.sources ? `<p class="small-note">Grundlage: ${esc(m.sources)}</p>` : ''}
    </div>`
  };
});

route(/^\/m\/([^/]+)\/c\/([^/]+)$/, (id, cid) => {
  const m = MOD[id]; const c = m?.chapters.find(x => x.id === cid); if (!c) return null;
  const next = m.chapters[c.idx + 1];
  return {
    module: m, back: '/m/' + id, title: c.title, tab: 'home',
    html: `<div>
      <p class="subtitle" style="margin:4px 4px 0">Kapitel ${c.idx + 1}</p>
      <h1 class="large-title" style="font-size:30px;margin-bottom:14px">${esc(c.title)}</h1>
      <div class="grade" style="margin:0 0 14px">
        <a class="btn primary press" href="#/lernen/${id}/${cid}">🗂️ Karten (${c.cards.length})</a>
        <a class="btn press glass" href="#/quiz/${id}/${cid}" ${c.quiz.length ? '' : 'disabled'}>✅ Quiz (${c.quiz.length})</a>
      </div>
      <a class="row glass press" style="border-radius:18px;margin:0 0 14px" href="#/durch/${id}/${cid}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]}">🔁</span><span class="rt"><b>Alle Karten durchgehen</b><small>Alle ${c.cards.length} Karten dieses Kapitels</small></span>${chev}</a>
      <div class="caption" style="margin-top:8px">Zusammenfassung</div>
      <div class="prose glass">${md(c.summary.map(s => '- ' + s).join('\n'))}</div>
      <div class="caption">Definitionen & Fakten</div>
      <div class="list glass noicon">${c.cards.map(k => `<div class="gl-item"><div class="gq">${md(k.q)}</div><div class="ga">${md(k.a)}</div></div>`).join('')}</div>
      ${next ? `<a class="row glass press" style="border-radius:18px;margin-top:18px" href="#/m/${id}/c/${next.id}"><span class="rt"><small>Nächstes Kapitel</small><b>${esc(next.title)}</b></span>${chev}</a>` : ''}
    </div>`
  };
});

/* ---- Karteikarten-Session ---- */
function buildDeck(cards, max = 20) {
  const due = shuffle(cards.filter(isDue)).sort((a, b) => S.cards[a.id].b - S.cards[b.id].b);
  const fresh = cards.filter(isNew); // Reihenfolge des Stoffs beibehalten
  let deck = due.slice(0, max);
  if (deck.length < max) deck = deck.concat(fresh.slice(0, max - deck.length));
  return deck;
}
function scopeOf(id, cid) {
  if (id === 'alle') return { cards: MODULES.flatMap(m => m.allCards), quiz: MODULES.flatMap(m => m.allQuiz), back: '/heute', label: 'Alle Module', module: null };
  const m = MOD[id]; if (!m) return null;
  if (cid) { const c = m.chapters.find(x => x.id === cid); if (!c) return null; return { cards: c.cards, quiz: c.quiz, back: `/m/${id}/c/${cid}`, label: c.title, module: m }; }
  return { cards: m.allCards, quiz: m.allQuiz, back: '/m/' + id, label: m.title, module: m };
}
function chapterLabel(card) { const m = MOD[card.m]; const c = m.chapters.find(x => x.id === card.c); return (MODULES.length && card ? m.short + ' · ' : '') + c.title; }

route(/^\/lernen\/([^/]+)(?:\/([^/]+))?$/, (id, cid) => session(id, cid, false));
route(/^\/durch\/([^/]+)(?:\/([^/]+))?$/, (id, cid) => session(id, cid, true));
function session(id, cid, all) {
  const sc = scopeOf(id, cid); if (!sc) return null;
  let deck = all ? shuffle(sc.cards.slice()) : buildDeck(sc.cards);
  let extra = false;
  if (!deck.length) { deck = shuffle(sc.cards).slice(0, 20); extra = true; }
  let total = deck.length, i = 0, tally = [0, 0, 0, 0], again = [];
  const v = { module: sc.module, back: sc.back, navTitle: all ? 'Alle Karten · ' + sc.label : sc.label, immersive: true, html: '<div id="fcwrap"></div>' };
  v.mount = root => {
    const wrap = $('#fcwrap', root);
    function render() {
      if (i >= deck.length) return finish();
      const k = deck[i];
      const st = S.cards[k.id];
      const tag = isNew(k) ? 'Neu' : 'Box ' + st.b;
      wrap.innerHTML = `
        <div class="session-top"><div class="bar"><i style="width:${(i / deck.length) * 100}%"></i></div><span class="cnt">${i + 1} / ${deck.length}</span></div>
        ${extra && i === 0 ? '<p class="small-note" style="margin-top:0">Nichts fällig – freie Wiederholung.</p>' : ''}
        <div class="stage"><div class="fc" id="fc">
          <span class="swipe-lbl l">NOCHMAL</span><span class="swipe-lbl r">GUT</span>
          <div class="face front glass strong"><div class="tag">${esc(chapterLabel(k))} · ${tag}</div><div class="qtext">${md(k.q)}</div><div class="hint">Tippen zum Umdrehen</div></div>
          <div class="face back glass strong"><div class="tag">${md(k.q)}</div><div class="atext">${md(k.a)}</div><div class="hint">Wischen: ← nochmal · gut →</div></div>
        </div></div>
        <div class="grade4">${GRADES.map((g, l) => `<button class="btn ${g.cls} press" data-l="${l}" id="g${l}">${g.label}<small>${intervalLabel(k, l)}</small></button>`).join('')}</div>`;
      renderMath(wrap);
      const fc = $('#fc', wrap);
      let flipped = false, sx = 0, dx = 0, drag = false, moved = false;
      fc.addEventListener('click', () => { if (moved) return; flipped = !flipped; fc.classList.toggle('flip', flipped); });
      fc.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; drag = true; moved = false; });
      fc.addEventListener('pointermove', e => {
        if (!drag) return; dx = e.clientX - sx; if (Math.abs(dx) > 8) { moved = true; fc.classList.add('dragging'); }
        if (!moved) return;
        fc.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg) ${flipped ? 'rotateY(180deg)' : ''}`;
        $('.swipe-lbl.r', fc).style.opacity = Math.max(0, dx / 110); $('.swipe-lbl.l', fc).style.opacity = Math.max(0, -dx / 110);
      });
      const end = () => {
        if (!drag) return; drag = false; fc.classList.remove('dragging');
        if (Math.abs(dx) > 110) { answer(dx > 0 ? 2 : 0); }
        else { fc.style.transform = ''; fc.querySelectorAll('.swipe-lbl').forEach(x => x.style.opacity = 0); }
        setTimeout(() => moved = false, 30);
      };
      fc.addEventListener('pointerup', end); fc.addEventListener('pointercancel', end); fc.addEventListener('pointerleave', end);
      wrap.querySelectorAll('.grade4 .btn').forEach(b => b.onclick = () => answer(+b.dataset.l));
      function answer(level) {
        const dir = level === 0 ? -1 : 1;
        grade(k, level); tally[level]++; if (level === 0) again.push(k);
        fc.style.transition = 'transform .35s ease, opacity .35s';
        fc.style.transform = `translateX(${dir * 120}%) rotate(${dir * 12}deg) ${flipped ? 'rotateY(180deg)' : ''}`; fc.style.opacity = 0;
        setTimeout(() => { i++; render(); }, 260);
      }
    }
    function finish() {
      const pct = Math.round((tally[1] * 0.5 + tally[2] + tally[3]) / total * 100);
      wrap.innerHTML = resultHTML(pct, 'Runde geschafft!', `${total - tally[0]} von ${total} gewusst.${tally[0] ? ' Die Nochmal-Karten kommen in 5 Minuten wieder.' : ''}`) +
        `<div class="tally">${GRADES.map((g, l) => `<span class="chip">${g.label}: ${tally[l]}</span>`).join('')}</div>` +
        `<div class="stack">${again.length ? `<button class="btn primary block press" id="again">Nochmal-Karten jetzt wiederholen (${again.length})</button>` : ''}
         <a class="btn tinted block press glass" href="#${location.hash.slice(1)}" id="more">${all ? 'Alle nochmal durchgehen' : 'Nächste Runde'}</a>
         ${all ? '' : `<a class="btn block press glass" href="#${location.hash.slice(1).replace('/lernen/', '/durch/')}">Alle ${sc.cards.length} Karten durchgehen</a>`}
         <a class="btn block press glass" href="#${sc.back}">Fertig</a></div>`;
      $('#more', wrap).onclick = e => { e.preventDefault(); navigate(); };
      animateRing(wrap);
      const ag = $('#again', wrap); if (ag) ag.onclick = () => { deck = shuffle(again); again = []; i = 0; total = deck.length; tally = [0, 0, 0, 0]; render(); };
    }
    const onKey = e => { if (e.key === ' ') { $('#fc')?.click(); e.preventDefault(); } if (e.key === 'ArrowRight') $('#g2')?.click(); if (e.key === 'ArrowLeft') $('#g0')?.click(); if ('1234'.includes(e.key) && e.key.length === 1) $('#g' + (e.key - 1))?.click(); };
    document.addEventListener('keydown', onKey);
    render();
    return () => document.removeEventListener('keydown', onKey);
  };
  return v;
}

function animateRing(root) { requestAnimationFrame(() => setTimeout(() => { const r = $('#ringc', root); if (r) { r.style.transition = 'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)'; r.style.strokeDashoffset = r.dataset.to; } }, 50)); }
function resultHTML(pct, title, text) {
  const c = 2 * Math.PI * 64, col = pct >= 80 ? 'var(--green)' : pct >= 50 ? 'var(--orange)' : 'var(--red)';
  return `<div class="result glass" style="margin-bottom:14px"><div class="ring"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="64" fill="none" stroke="rgba(120,120,128,.2)" stroke-width="13"/><circle cx="75" cy="75" r="64" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-to="${c * (1 - pct / 100)}" id="ringc"/></svg><div class="pct">${pct}%</div></div><h2>${title}</h2><p>${text}</p></div>
`;
}

/* ---- Quiz ---- */
function runQuiz(v, questions, backTo, title) {
  v.mount = root => {
    const wrap = $('#qz', root);
    let qs = questions, i = 0, score = 0, wrong = [];
    function render() {
      if (i >= qs.length) return finish();
      const q = qs[i];
      const order = shuffle(q.o.map((t, j) => j));
      wrap.innerHTML = `<div class="session-top"><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><span class="cnt">${i + 1} / ${qs.length}</span></div>
        <div class="qcard glass strong"><div class="face" style="position:static;padding:0"><div class="tag">${esc(q.label || '')}</div></div><div class="qtext">${md(q.q)}</div></div>
        <div class="opts">${order.map((j, n) => `<button class="opt glass press" data-j="${j}"><span class="k">${'ABCDEF'[n]}</span><span>${md(q.o[j])}</span></button>`).join('')}</div>
        <div id="ex"></div>`;
      renderMath(wrap);
      wrap.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        if (wrap.dataset.done === '1') return; wrap.dataset.done = '1';
        const j = +b.dataset.j, right = j === q.a;
        if (right) score++; else wrong.push(q);
        if (q.m) { const qs = (S.quiz[q.m] ||= { a: 0, c: 0 }); qs.a++; if (right) qs.c++; }
        logActivity(); save();
        wrap.querySelectorAll('.opt').forEach(x => { const xj = +x.dataset.j; if (xj === q.a) x.classList.add('correct'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
        $('#ex', wrap).innerHTML = `<div class="explain glass"><b class="${right ? 'ok' : 'no'}">${right ? 'Richtig!' : 'Leider falsch.'}</b> ${md(q.e || '')}</div>
          <div class="sticky-next"><button class="btn primary block press" id="nx">${i + 1 < qs.length ? 'Weiter' : 'Auswerten'}</button></div>`;
        renderMath($('#ex', wrap));
        $('#nx', wrap).onclick = () => { i++; wrap.dataset.done = '0'; render(); };
        $('#nx', wrap).scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
    function finish() {
      const pct = Math.round(score / qs.length * 100);
      const msg = pct === 100 ? 'Perfekt! 🎉' : pct >= 80 ? 'Sehr gut!' : pct >= 50 ? 'Gut dabei!' : 'Weiter üben!';
      wrap.innerHTML = resultHTML(pct, msg, `${score} von ${qs.length} richtig.`) +
        `<div class="stack">${wrong.length ? `<button class="btn primary block press" id="rw">Falsche wiederholen (${wrong.length})</button>` : ''}
        <button class="btn tinted block press glass" id="nq">Neues Quiz</button>
        <a class="btn block press glass" href="#${backTo}">Fertig</a></div>`;
      animateRing(wrap);
      const rw = $('#rw', wrap); if (rw) rw.onclick = () => { qs = shuffle(wrong); wrong = []; i = 0; score = 0; render(); };
      $('#nq', wrap).onclick = () => navigate();
    }
    render();
  };
  return v;
}
route(/^\/quiz\/([^/]+)(?:\/([^/]+))?$/, (id, cid) => {
  const sc = scopeOf(id, cid); if (!sc || !sc.quiz.length) return null;
  const n = cid ? Math.min(sc.quiz.length, 15) : 10;
  const qs = shuffle(sc.quiz).slice(0, n).map(q => ({ ...q, label: chapterLabel(q) }));
  return runQuiz({ module: sc.module, back: sc.back, navTitle: 'Quiz · ' + sc.label, immersive: true, html: '<div id="qz"></div>' }, qs, sc.back);
});

// Begriffe-Quiz: Definition gegeben → richtigen Begriff wählen (automatisch aus den Karten)
function termCards(cards) { return cards.filter(k => k.q.length <= 48 && !/[?$`]/.test(k.q) && k.a.length >= 25); }
route(/^\/begriffe\/([^/]+)$/, id => {
  const m = MOD[id]; if (!m) return null;
  const pool = termCards(m.allCards); if (pool.length < 4) return null;
  const qs = shuffle(pool).slice(0, 10).map(k => {
    const others = shuffle(pool.filter(x => x !== k && x.q !== k.q)).slice(0, 3);
    const opts = [k, ...others];
    const def = k.a.replace(new RegExp(k.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), '▢▢▢');
    return { q: def, o: opts.map(x => '**' + x.q + '**'), a: 0, e: `**${k.q}** – ${chapterLabel(k)}`, label: 'Welcher Begriff passt?', m: k.m };
  });
  return runQuiz({ module: m, back: '/m/' + id, navTitle: 'Begriffe · ' + m.title, immersive: true, html: '<div id="qz"></div>' }, qs, '/m/' + id);
});

/* ---- Glossar & Suche ---- */
function hl(html, q) {
  if (!q) return html;
  const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi');
  return html.replace(/(<[^>]+>)|([^<]+)/g, (all, tag, txt) => tag || txt.replace(re, '<mark>$1</mark>'));
}
function searchView({ cards, back, title, module, tab, placeholder, withModule }) {
  return {
    module, back, title, tab,
    html: `<div>
      <h1 class="large-title">${esc(title)}</h1>
      <div class="searchbox glass"><svg viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 0 1 6 12l4.3 4.3-1.5 1.5-4.3-4.3A7.5 7.5 0 1 1 10.5 3zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11z"/></svg><input id="q" type="search" placeholder="${placeholder}" autocomplete="off"></div>
      <div id="res"></div></div>`,
    mount(root) {
      const inp = $('#q', root), res = $('#res', root);
      const norm = s => s.toLowerCase();
      function run() {
        const q = inp.value.trim();
        let list = q ? cards.filter(k => norm(k.q + ' ' + k.a).includes(norm(q))) : cards;
        if (q) list = list.sort((a, b) => (norm(b.q).includes(norm(q)) ? 1 : 0) - (norm(a.q).includes(norm(q)) ? 1 : 0));
        const shown = list.slice(0, 150);
        res.innerHTML = shown.length
          ? `<p class="caption" style="margin-top:0">${list.length} Einträge</p><div class="list glass noicon">${shown.map(k => `<div class="gl-item" style="--mc:${MOD[k.m].colors[1]}">${withModule ? `<div class="gm">${esc(chapterLabel(k))}</div>` : ''}<div class="gq">${hl(md(k.q), q)}</div><div class="ga">${hl(md(k.a), q)}</div></div>`).join('')}</div>`
          : `<div class="empty">Keine Treffer für „${esc(q)}“</div>`;
        renderMath(res);
      }
      let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 120); });
      run();
    }
  };
}
route(/^\/glossar\/([^/]+)$/, id => {
  const m = MOD[id]; if (!m) return null;
  const cards = m.allCards.slice().sort((a, b) => a.q.localeCompare(b.q, 'de'));
  return searchView({ cards, back: '/m/' + id, title: 'Glossar', module: m, tab: 'home', placeholder: 'Begriff suchen …' });
});
route(/^\/suche$/, () => searchView({ cards: MODULES.flatMap(m => m.allCards), title: 'Suche', tab: 'suche', placeholder: 'In allen Modulen suchen', withModule: true }));

/* ---- Heute ---- */
route(/^\/heute$/, () => {
  const all = MODULES.flatMap(m => m.allCards);
  const due = dueCount(all);
  return {
    tab: 'heute',
    html: `<div>
      <h1 class="large-title">Heute</h1>
      <p class="subtitle">${new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      <div class="hero glass"><div class="grow"><div class="big">${due}</div><div class="lbl">fällige Wiederholungen</div></div>
        <a class="btn primary press" href="#/lernen/alle">${due ? 'Alle wiederholen' : 'Gemischt lernen'}</a></div>
      <a class="row glass press" style="border-radius:18px;margin-top:10px" href="#/durch/alle"><span class="ri">🔁</span><span class="rt"><b>Alle Karten durchgehen</b><small>${all.length} Karten aus allen Modulen</small></span>${chev}</a>
      <div class="caption">Pro Modul</div>
      <div class="list glass">${MODULES.map(m => {
        const d = dueCount(m.allCards), n = m.allCards.filter(isNew).length;
        return `<a class="row" href="#/lernen/${m.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]};font-size:17px">${m.icon}</span><span class="rt"><b>${esc(m.title)}</b><small>${d} fällig · ${n} neu</small></span>${chev}</a>`;
      }).join('')}</div>
      <div class="caption">Schnelles Quiz</div>
      <div class="list glass">${MODULES.map(m => `<a class="row" href="#/quiz/${m.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]};font-size:17px">✓</span><span class="rt"><b>${esc(m.title)}</b><small>10 zufällige Fragen</small></span>${chev}</a>`).join('')}</div>
    </div>`
  };
});

/* ---- Fortschritt ---- */
route(/^\/statistik$/, () => {
  const all = MODULES.flatMap(m => m.allCards);
  const seen = all.filter(k => S.cards[k.id]).length;
  const days = []; for (let k = 13; k >= 0; k--) { const d = new Date(Date.now() - k * DAY).toISOString().slice(0, 10); days.push(S.days[d] || 0); }
  const mx = Math.max(10, ...days);
  return {
    tab: 'statistik',
    html: `<div>
      <h1 class="large-title">Mehr</h1>
      <p class="subtitle">🔥 ${streak()} ${streak() === 1 ? 'Tag' : 'Tage'} Serie · ${seen} von ${all.length} Karten gesehen</p>
      <div class="glass" style="padding:18px 16px 12px">
        <div style="font-weight:600;margin-bottom:10px">Letzte 14 Tage</div>
        <div style="display:flex;align-items:flex-end;gap:5px;height:110px">${days.map((n, k) => `<div title="${n}" style="flex:1;height:${Math.max(4, n / mx * 100)}%;border-radius:6px;background:${n ? 'linear-gradient(180deg,var(--c2),var(--c1))' : 'rgba(120,120,128,.2)'}"></div>`).join('')}</div>
      </div>
      <div class="caption">Beherrschung je Modul</div>
      <div class="list glass">${MODULES.map(m => { const p = Math.round(mastery(m.allCards) * 100); return `<a class="row" href="#/m/${m.id}"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]};font-size:17px">${m.icon}</span><span class="rt"><b>${esc(m.title)}</b><div class="bar" style="margin-top:6px;--c1:${m.colors[0]};--c2:${m.colors[1]}"><i style="width:${p}%"></i></div></span><span class="val">${p}%</span></a>`; }).join('')}</div>
      <div class="caption">Profil</div>
      <div class="list glass">
        <a class="row" href="#/wer">${avatar(USER, 32)}<span class="rt"><b>${esc(USER)}</b><small>Profil wechseln</small></span>${chev}</a>
        <div class="row"><span class="ri" style="--c1:#64d2ff;--c2:#0a84ff">⇅</span><span class="rt"><b>Abgleich</b><small>${!Sync.on ? 'Noch nicht eingerichtet – nur auf diesem Gerät' : Sync.error ? 'Fehler: ' + esc(Sync.error) : Sync.last ? 'Zuletzt ' + new Date(Sync.last).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' }) : 'Verbunden'}</small></span></div>
      </div>
      <div class="caption">Darstellung</div>
      <div class="seg glass" id="theme" style="margin:0">${[['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([v, l]) => `<button data-v="${v}" class="${theme() === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <p class="small-note" style="margin:8px 0 0;text-align:left;padding-left:6px">„Automatisch“ folgt der Einstellung deines iPhones.</p>
      <div class="caption">Daten</div>
      <div class="list glass noicon">
        <button class="row" id="exp" style="width:100%;text-align:left"><span class="rt"><b>Fortschritt exportieren</b><small>Als Datei sichern</small></span></button>
        <label class="row" style="cursor:pointer"><span class="rt"><b>Fortschritt importieren</b><small>Gesicherte Datei laden</small></span><input type="file" id="imp" accept=".json" hidden></label>
        <button class="row" id="rst" style="width:100%;text-align:left;color:var(--red)"><span class="rt"><b>Fortschritt zurücksetzen</b></span></button>
      </div>
      <p class="small-note">${Sync.on ? 'Dein Fortschritt wird pro Profil online gespeichert und zwischen Geräten abgeglichen.' : 'Dein Fortschritt wird nur auf diesem Gerät gespeichert.'}</p>
    </div>`,
    mount(root) {
      root.querySelectorAll('#theme button').forEach(b => b.onclick = () => {
        try { localStorage.setItem('lernen.theme', b.dataset.v); } catch {}
        window.applyTheme && applyTheme(b.dataset.v);
        root.querySelectorAll('#theme button').forEach(x => x.classList.toggle('on', x === b));
      });
      $('#exp', root).onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'lernen-fortschritt.json'; a.click(); };
      $('#imp', root).onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (d.cards) { S = d; save(); toast('Importiert'); navigate(); } } catch { toast('Datei ungültig'); } }); };
      $('#rst', root).onclick = () => { if (confirm(`Gesamten Lernfortschritt von ${USER} löschen?`)) { S = emptyState(); save(); navigate(); } };
    }
  };
});

/* ---- Profile, Zusammenfassung & Ranking ---- */
function cardPoints(cards) { return cards.reduce((p, c) => p + Math.min(S.cards[c.id]?.b || 0, 4), 0); }
function summary() {
  const mods = {}; let points = 0;
  for (const m of MODULES) {
    const q = S.quiz[m.id] || { a: 0, c: 0 };
    const p = cardPoints(m.allCards) + q.c;
    mods[m.id] = { m: Math.round(mastery(m.allCards) * 1000) / 10, q: q.c, qa: q.a, p, seen: m.allCards.filter(k => S.cards[k.id]).length };
    points += p;
  }
  return { points, streak: streak(), seen: Object.keys(S.cards).length, mods, today: S.days[today()] || 0 };
}
function avatar(name, size = 44) {
  const u = userInfo(name);
  return `<span class="avatar" style="--uc:${u.color};width:${size}px;height:${size}px;font-size:${size * 0.42}px">${esc(name[0])}</span>`;
}
async function login(name) {
  if (USER && USER !== name) save();
  USER = name; ls.set('lernen.user', name); loadUser(name);
  location.hash = '#/';
  if (Sync.on) { await Sync.pull(); Sync.push(); navigate(); }
}

route(/^\/wer$/, () => ({
  back: USER ? '/' : null, title: 'Wer lernt?', immersive: !USER,
  html: `<div style="padding-top:8vh">
    <h1 class="large-title" style="text-align:center">Wer lernt?</h1>
    <p class="subtitle" style="text-align:center">Wähle dein Profil. Dein Fortschritt ${Sync.on ? 'wird auf allen Geräten abgeglichen' : 'wird auf diesem Gerät gespeichert'}.</p>
    <div class="who">${USERS.map(u => `<button class="who-card glass press" data-u="${esc(u.name)}">${avatar(u.name, 84)}<b>${esc(u.name)}</b>${u.name === USER ? '<small>aktiv</small>' : ''}</button>`).join('')}</div>
  </div>`,
  mount(root) { root.querySelectorAll('.who-card').forEach(b => b.onclick = () => login(b.dataset.u)); }
}));

route(/^\/ranking$/, () => {
  const v = {
    tab: 'ranking',
    html: `<div><h1 class="large-title">Ranking</h1><p class="subtitle" id="rk-sub">${USERS.map(u => esc(u.name)).join(' vs. ')}</p><div id="rk"><div class="empty">Lade …</div></div></div>`
  };
  v.mount = root => {
    const box = $('#rk', root);
    async function load() {
      let rows;
      if (Sync.on) { await Sync.push(); rows = await Sync.all(); }
      if (!rows) {
        box.innerHTML = `<div class="glass prose">${Sync.on ? `<b>Keine Verbindung.</b> ${esc(Sync.error || '')}<br>Das Ranking braucht Internet.` : '<b>Gemeinsamer Speicher noch nicht eingerichtet.</b><br>Sobald er verbunden ist, siehst du hier, wer in welchem Modul vorne liegt.'}</div>`;
        return;
      }
      const by = Object.fromEntries(rows.map(r => [r.name, r]));
      const people = USERS.map(u => ({ u, s: by[u.name]?.summary || null, at: by[u.name]?.updated_at }));
      const tot = people.map(p => p.s?.points || 0);
      const lead = tot[0] === tot[1] ? -1 : tot[0] > tot[1] ? 0 : 1;
      const wins = [0, 0];
      const modRows = MODULES.map(m => {
        const vals = people.map(p => p.s?.mods?.[m.id] || { m: 0, q: 0, p: 0 });
        const w = vals[0].p === vals[1].p ? -1 : vals[0].p > vals[1].p ? 0 : 1;
        if (w >= 0) wins[w]++;
        return `<div class="rk-mod glass">
          <div class="rk-head"><span class="ri" style="--c1:${m.colors[0]};--c2:${m.colors[1]};font-size:17px">${m.icon}</span><b>${esc(m.title)}</b>${w >= 0 ? `<span class="crown" style="--uc:${people[w].u.color}">👑 ${esc(people[w].u.name)}</span>` : '<span class="crown tie">Gleichstand</span>'}</div>
          ${people.map((p, i) => `<div class="rk-row"><span class="rk-name">${esc(p.u.name)}</span><div class="bar rk-bar"><i style="width:${vals[i].m}%;background:${p.u.color}"></i></div><span class="rk-val">${Math.round(vals[i].m)}%<small>${vals[i].p} P</small></span></div>`).join('')}
        </div>`;
      }).join('');
      box.innerHTML = `
        <div class="duel glass">
          ${people.map((p, i) => `<div class="duel-p ${lead === i ? 'lead' : ''}">${lead === i ? '<span class="duel-crown">👑</span>' : ''}${avatar(p.u.name, 64)}<b>${esc(p.u.name)}</b><span class="duel-pts">${tot[i]}</span><small>Punkte · 🔥 ${p.s?.streak || 0}</small><small>${wins[i]} ${wins[i] === 1 ? 'Modul' : 'Module'} vorne</small></div>`).join('<div class="duel-vs">vs</div>')}
        </div>
        <p class="small-note" style="margin:10px 0 0">${lead < 0 ? 'Gleichstand!' : `${esc(people[lead].u.name)} führt mit ${Math.abs(tot[0] - tot[1])} Punkten.`} Punkte = Lernstufe je Karte (max. 4) + richtige Quizantworten.</p>
        <div class="caption">Module</div>
        <div class="stack">${modRows}</div>
        <p class="small-note">${people.map(p => `${esc(p.u.name)}: ${p.at ? 'zuletzt ' + new Date(p.at).toLocaleString('de-DE', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'noch nicht gelernt'}`).join(' · ')}</p>
        <button class="btn block press glass" id="rk-reload">Aktualisieren</button>`;
      $('#rk-reload', box).onclick = () => { box.innerHTML = '<div class="empty">Lade …</div>'; load(); };
    }
    load();
  };
  return v;
});

window.addEventListener('hashchange', navigate);
navigate();

document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible' && Sync.on && USER) { if (await Sync.pull()) { const h = location.hash; if (!/lernen|durch|quiz|begriffe/.test(h)) navigate(); } }
  if (document.visibilityState === 'hidden' && Sync.on) Sync.push();
});
if (Sync.on && USER) Sync.pull().then(ok => { if (ok && !/lernen|durch|quiz|begriffe/.test(location.hash)) navigate(); Sync.push(); });

if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');
