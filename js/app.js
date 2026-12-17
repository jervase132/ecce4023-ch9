// app.js — ECCE4023 Chapter 9 interactive presentation (presenter, console and student views)
(function () {
  'use strict';
  const DECK = window.DECK, SL = DECK.slides, CFG = window.APP_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const ROLE = qs.get('role') === 'presenter' ? 'presenter' : 'student';
  const VIEW = qs.get('view') || '';
  let CODE = (qs.get('session') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const TOL = CFG.numericTolerance || 0.02;
  const N = SL.length;
  const POLL_SLIDES = SL.filter(s => s.type === 'poll' || s.type === 'exercise');
  const ITEM = Object.fromEntries(POLL_SLIDES.map(s => [s.qid || s.id, s]));
  const LO_OF = { q1: ['LO 1'], q2: ['LO 2', 'LO 3'], q3: ['LO 1'], q4: ['LO 4'], q5: ['LO 5'], q6: ['LO 6'], q7: ['LO 6'], ex1: ['LO 3'], ex2: ['LO 2'], ex3: ['LO 5'] };

  // ───────── helpers ─────────
  const $ = (s, el = document) => el.querySelector(s);
  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'text') el.textContent = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'style') el.style.cssText = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  }
  const tex = (l, d = true) => { try { return katex.renderToString(l, { displayMode: d, throwOnError: false, output: 'htmlAndMathml', strict: false }); } catch (e) { return '<code>' + l + '</code>'; } };
  const eqEl = l => h('div', { class: 'eqblock', html: tex(l) });
  const stepCount = s => (s.steps || []).length;
  const fmtTime = ms => { const t = Math.max(0, Math.round(ms / 1000)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
  const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, '0')).join('');
  const newCode = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c = ''; const r = crypto.getRandomValues(new Uint32Array(5)); for (const x of r) c += a[x % a.length]; return c; };
  const studentUrl = () => { let base = CFG.publicUrl || (location.origin + location.pathname); return base + (base.includes('?') ? '&' : '?') + 'session=' + CODE; };
  function qrSvg(text) {
    if (!window.qrcode) return h('div', { text });
    const q = qrcode(0, 'M'); q.addData(text); q.make();
    return h('div', { class: 'qr', role: 'img', 'aria-label': 'QR code for ' + text, html: q.createSvgTag({ cellSize: 8, margin: 0, scalable: true }) });
  }
  const P = path => `sessions/${CODE}/${path}`;

  // ───────── live data ─────────
  const L = { state: null, votes: {}, joined: {}, online: {}, uid: null };
  const pollState = id => (L.state && L.state.polls && L.state.polls[id]) || { status: 'idle', round: 'r1', hist: false };
  const isRevealed = id => pollState(id).status === 'revealed';

  function results(id, round) {
    const item = ITEM[id]; const ps = pollState(id); round = round || ps.round || 'r1';
    const rv = ((L.votes[id] || {})[round]) || {};
    return item.type === 'poll' ? TALLY.poll(rv, item.correct) : TALLY.numeric(rv, item.numeric, TOL);
  }
  const roundsOf = id => Object.keys(L.votes[id] || {}).sort((a, b) => +a.slice(1) - +b.slice(1));
  function finalScore(id) {
    const rs = roundsOf(id); if (!rs.length) return null;
    const r = results(id, rs[rs.length - 1]); const item = ITEM[id];
    if (item.type === 'poll') return r.n ? { n: r.n, ok: r.correct } : null;
    let n = 0, ok = 0; Object.values(r.parts).forEach(p => { n += p.n; ok += p.ok; }); return n ? { n, ok } : null;
  }
  const myVote = id => { const ps = pollState(id); return (((L.votes[id] || {})[ps.round || 'r1']) || {})[L.uid] || null; };

  // ───────── slide builders ─────────
  function header(s) {
    const kids = [];
    if (s.kicker) kids.push(h('div', { class: 'kicker', html: s.kicker }));
    const row = h('div', { class: 'head-row' });
    if (s.badge) row.append(h('div', { class: 'badge', html: s.badge }));
    if (s.label) row.append(h('div', { class: 'qlabel', text: s.label }));
    if (s.problem && s.badge) row.append(h('div', { class: 'problem', html: s.problem }));
    else if (s.title) row.append(h('h1', { html: s.title + (s.part ? `<span class="part">(${s.part})</span>` : '') }));
    if (s.lo) row.append(h('div', { class: 'lo-tag', text: s.lo }));
    if (row.childNodes.length) kids.push(row);
    if (s.badge && s.part && !s.subtitle) kids.push(h('div', { class: 'subtitle', text: `(${s.part})` }));
    if (s.subtitle) kids.push(h('div', { class: 'subtitle', html: s.subtitle + (s.part ? ` (${s.part})` : '') }));
    if (s.problem && !s.badge) kids.push(h('div', { class: 'problem', html: s.problem }));
    return kids;
  }
  const figEl = (f, cls) => f ? h('figure', { class: cls || '' }, h('img', { src: f.src, alt: f.alt || f.caption || 'Figure', loading: 'lazy' }), f.caption ? h('figcaption', { html: f.caption }) : null) : null;
  const bullets = (items, head) => items && items.length ? [head ? h('div', { class: 'bul-head', html: head }) : null, h('ul', { class: 'bul' }, items.map(b => h('li', { html: b })))].filter(Boolean) : [];
  function cardsEl(cards) {
    return h('div', { class: 'cards' }, cards.map(c => h('div', { class: 'card' + (c.warn ? ' warn' : '') },
      c.img ? h('img', { src: c.img, alt: c.head || '' }) : null, c.head ? h('h3', { html: c.head }) : null,
      c.tag ? h('div', { class: 'tag', text: c.tag }) : null, c.eq ? eqEl(c.eq) : null, c.html ? h('p', { html: c.html }) : null)));
  }
  function stepsEl(s) {
    return h('div', { class: 'steps' }, s.steps.map((st, k) => h('div', { class: 'step', 'data-k': k },
      h('div', { class: 'num', text: String((s.stepStart || 0) + k + 1) }),
      h('div', null, st.text ? h('div', { class: 'txt', html: st.text }) : null, st.eqs.map(eqEl)))));
  }

  function buildContent(s, ctx) {
    const el = h('div', { class: 'slide' }, header(s));
    if (s.corrected && ROLE === 'presenter') el.append(h('div', { class: 'corrected', text: '✎ ' + s.corrected }));
    const main = h('div', { class: 'main' });
    if (s.wideFigure && s.figure) main.append(figEl(s.figure, 'wide-fig'));
    main.append(...bullets(s.bullets, s.bulletsHead));
    if (s.agenda) main.append(h('div', { class: 'agenda' }, s.agenda.map(([n, t]) => h('div', null, h('b', { text: n }), t))));
    if (s.chain) main.append(h('div', { class: 'chain' }, s.chain.map(([a, b]) => h('div', { class: 'lnk' }, h('b', { html: a }), h('span', { text: '⟶' }), h('span', { html: b })))));
    if (s.cols) main.append(h('div', { class: 'cols3' }, s.cols.map(([a, b]) => h('div', { class: 'card' }, h('h3', { text: a }), h('p', { text: b })))));
    if (s.eqs) s.eqs.forEach(e => main.append(eqEl(e)));
    if (s.eqNote) main.append(h('div', { class: 'eqnote', html: s.eqNote }));
    if (s.loop) main.append(h('div', { class: 'loop' }, h('div', { class: 'card', html: tex(s.loop.left) }), h('div', { class: 'arrows', html: s.loop.top + '<br>' + s.loop.bottom }), h('div', { class: 'card', html: tex(s.loop.right) })));
    if (s.cards) main.append(cardsEl(s.cards));
    if (s.steps) main.append(stepsEl(s));
    if (s.callout) main.append(h('div', { class: 'callout', html: s.callout }));
    const hasAside = s.figure && !s.wideFigure;
    const body = h('div', { class: 'body' + (hasAside ? ' with-fig' + ((s.steps && s.steps.length) ? ' fig-left' : '') : '') }, main);
    if (hasAside) body.append(h('div', { class: 'aside' }, figEl(s.figure)));
    el.append(body);
    return { el, update(d) {
      const vis = d.step;
      el.querySelectorAll('.step').forEach(x => { const k = +x.dataset.k; x.classList.toggle('pending', k >= vis); x.classList.toggle('current', ROLE === 'presenter' && k === vis - 1 && vis < stepCount(s) + 1 && ctx.mode !== 'mobile'); });
    } };
  }

  function buildTitle(s, ctx) {
    const el = h('div', { class: 'slide title-slide' },
      h('div', { class: 'logos' }, s.logos.map(src => h('img', { src, alt: 'Sultan Qaboos University' })), h('div', { class: 'vision', text: s.vision })),
      h('div', { class: 'dept', html: s.dept }), h('div', { class: 'course', text: s.course }), h('div', { class: 'name', text: s.name }),
      h('div', { class: 'chap', text: s.chapter }), h('div', { class: 'meta', text: s.term + ' · ' + s.author }),
      h('div', { class: 'values' }, s.values.map(v => h('div', { class: 'value' }, h('img', { src: v.icon, alt: '' }), h('div', null, h('b', { text: v.en }), h('span', { class: 'ar', text: v.ar }))))));
    return { el, update() {} };
  }

  function buildJoin(s, ctx) {
    const el = h('div', { class: 'slide' }, header(s));
    if (ROLE === 'student') { el.append(h('p', { text: 'You are connected. Keep this page open: it follows the lecture, and you will vote here.' })); return { el, update() {} }; }
    const count = h('div', { class: 'count' });
    el.append(h('div', { class: 'join-wrap' }, qrSvg(studentUrl()),
      h('div', { class: 'join-info' }, h('div', { class: 'kicker', text: 'Scan, or open' }), h('div', { class: 'url', text: studentUrl() }),
        h('div', { class: 'kicker', style: 'margin-top:1em', text: 'Session code' }), h('div', { class: 'code', text: CODE }), count,
        h('p', { class: 'soft', text: 'Responses are anonymous. No login, no names.' }))));
    return { el, update() { count.textContent = Object.keys(L.joined || {}).length + ' students joined'; } };
  }

  function buildOutcomes(s) {
    const el = h('div', { class: 'slide' }, header(s), h('table', { class: 'lo' }, h('tr', null, h('th', { text: 'Outcome' }), h('th', { text: '' }), h('th', { text: 'Bloom’s level' })),
      s.rows.map(r => h('tr', null, h('td', { class: 'lo-id', text: r.lo }), h('td', { html: r.text }), h('td', { class: 'bl', text: r.bloom })))));
    return { el, update() {} };
  }
  function buildGrid(s) {
    const el = h('div', { class: 'slide' }, header(s), h('div', { class: 'body' }, h('div', { class: 'main' }, cardsEl(s.cards), s.callout ? h('div', { class: 'callout', html: s.callout }) : null)));
    return { el, update() {} };
  }
  function buildMaxwell(s) {
    const t = h('table', { class: 'mx' }, h('tr', null, h('th', { text: '' }), h('th', { text: 'Differential (point) form' }), h('th', { text: 'Integral form' }), h('th', { text: 'Law' })),
      s.rows.map(r => h('tr', { class: r.hl ? 'hl' : '' }, h('td', null, h('img', { src: r.icon, alt: r.law })), h('td', { html: tex(r.point, false) }), h('td', { html: tex(r.integral, false) }), h('td', { class: 'law', text: r.law }))));
    const main = h('div', { class: 'main' }, h('div', { style: 'overflow-x:auto' }, t));
    if (s.side) main.append(h('div', { class: 'notice', html: s.side }));
    if (s.callout) main.append(h('div', { class: 'callout', html: s.callout }));
    return { el: h('div', { class: 'slide' }, header(s), h('div', { class: 'body' }, main)), update() {} };
  }
  function buildBC(s) {
    const el = h('div', { class: 'slide' }, header(s), h('div', { class: 'body' }, h('div', { class: 'main' }, h('div', { class: 'cards' },
      h('div', { class: 'card' }, h('h3', { text: 'General interface (9.31)' }), s.general.map(eqEl)),
      h('div', { class: 'card' }, h('h3', { text: 'Perfect conductor (σ → ∞)' }), s.conductor.map(eqEl)),
      h('div', { class: 'card' }, h('h3', { text: 'Perfect dielectric (σ = 0)' }), h('p', { html: s.dielectric }))))));
    return { el, update() {} };
  }
  function buildTakeaways(s) {
    const el = h('div', { class: 'slide' }, header(s), h('div', { class: 'body with-fig' },
      h('div', { class: 'main' }, ...bullets(s.bullets), h('div', { class: 'callout', html: s.callout })),
      h('div', { class: 'aside' }, h('div', { class: 'cards', style: 'grid-template-columns:1fr 1fr;width:100%' }, s.icons.map(([src, l]) => h('div', { class: 'card', style: 'align-items:center' }, h('img', { src, alt: l, style: 'max-height:110px' }), h('h3', { text: l })))))));
    return { el, update() {} };
  }

  // ───── polls ─────
  function buildPoll(s, ctx) {
    const el = h('div', { class: 'slide' }, header(s));
    const top = h('div', { class: 'poll-top' + (s.figure ? ' with-fig' : '') });
    const left = h('div', null, h('div', { class: 'prompt', html: s.prompt }), s.eq ? eqEl(s.eq) : null);
    top.append(left); if (s.figure) top.append(h('div', { class: 'aside' }, figEl(s.figure)));
    const opts = h('div', { class: 'options', role: 'group', 'aria-label': 'Answer options' });
    const btn = {};
    s.options.forEach(o => {
      const b = h('button', { class: 'opt', type: 'button', 'aria-label': 'Option ' + o.k,
        onclick: () => vote(s.qid, o.k) },
        h('div', { class: 'fill' }), h('span', { class: 'letter', text: o.k }), h('span', { class: 'otext', html: o.html }), h('span', { class: 'mark' }), h('span', { class: 'pct' }));
      btn[o.k] = b; opts.append(b);
    });
    const status = h('div', { class: 'status' });
    const conf = h('div', { class: 'conf hidden' }, h('span', { class: 'soft', text: 'How sure are you?' }),
      [1, 2, 3].map(c => h('button', { type: 'button', 'data-c': c, text: ['', '1 · Guessing', '2 · Fairly sure', '3 · Certain'][c], onclick: () => setConf(s.qid, c) })));
    const why = h('div', { class: 'why hidden' });
    const rounds = h('div', { class: 'rounds hidden' });
    left.append(opts, conf, status);
    el.append(top, why, rounds);
    return { el, update() {
      const ps = pollState(s.qid), r = results(s.qid), mine = myVote(s.qid);
      const revealed = ps.status === 'revealed', open = ps.status === 'open';
      const showBars = ROLE === 'presenter' ? (ps.hist || revealed) : revealed;
      s.options.forEach(o => {
        const b = btn[o.k];
        b.disabled = !(ROLE === 'student' && open);
        b.classList.toggle('correct', revealed && o.k === s.correct);
        b.classList.toggle('dim', revealed && o.k !== s.correct && !(mine && mine.v === o.k));
        b.classList.toggle('mine', ROLE === 'student' && !!mine && mine.v === o.k);
        b.classList.toggle('wrong', revealed && ROLE === 'student' && !!mine && mine.v === o.k && o.k !== s.correct);
        b.setAttribute('aria-pressed', ROLE === 'student' && mine && mine.v === o.k ? 'true' : 'false');
        $('.mark', b).textContent = revealed ? (o.k === s.correct ? '✓' : (mine && mine.v === o.k ? '✗' : '')) : '';
        $('.fill', b).style.width = showBars ? r.pct(o.k) + '%' : '0';
        $('.pct', b).textContent = showBars ? r.pct(o.k) + '%' : '';
      });
      const joined = Object.keys(L.joined || {}).length;
      status.className = 'status' + (open ? ' open' : '');
      status.innerHTML = '';
      const txt = ROLE === 'presenter'
        ? { idle: 'Poll closed · press O to open', open: `Voting open · ${r.n} / ${joined} responded`, closed: `Voting closed · ${r.n} responses · R to reveal`, revealed: `Answer revealed · ${r.n} responses` }[ps.status]
        : { idle: 'Waiting for the poll to open…', open: mine ? 'Vote recorded. You can change it until the poll closes.' : 'Voting is open: tap your answer.', closed: 'Poll closed. Waiting for the answer…', revealed: mine ? (mine.v === s.correct ? 'Correct!' : `You chose ${mine.v}. The answer is ${s.correct}.`) : `The answer is ${s.correct}.` }[ps.status];
      status.append(h('span', { class: 'dot' }), h('span', { text: txt + (ps.round && ps.round !== 'r1' ? ` · round ${ps.round.slice(1)}` : '') }));
      conf.classList.toggle('hidden', !(ROLE === 'student' && open && mine));
      conf.querySelectorAll('button').forEach(b => b.classList.toggle('on', !!mine && mine.c === +b.dataset.c));
      why.classList.toggle('hidden', !revealed);
      if (revealed) {
        let extra = '';
        if (r.conf[0]) extra = `<div class="soft" style="color:#c4cee0;margin-top:.4em;font-size:.85em">Class confidence: ${r.conf[1]} guessing · ${r.conf[2]} fairly sure · ${r.conf[3]} certain</div>`;
        why.innerHTML = `<b class="h">Why</b>${s.why}${extra}`;
      }
      const rs = roundsOf(s.qid);
      rounds.classList.toggle('hidden', !(revealed && rs.length > 1));
      if (revealed && rs.length > 1) {
        rounds.innerHTML = '';
        const t = h('table', null, h('tr', null, h('th', { text: '' }), s.options.map(o => h('th', { text: o.k })), h('th', { text: 'n' })));
        rs.forEach(rk => { const rr = results(s.qid, rk); t.append(h('tr', null, h('td', { text: 'Round ' + rk.slice(1) }), s.options.map(o => h('td', { text: rr.pct(o.k) + '%' })), h('td', { text: rr.n }))); });
        rounds.append(h('b', { text: 'Peer instruction: ' }), t);
      }
    } };
  }

  function dotPlot(p, part, revealed) {
    const W = 600, H = 60, lo = 0, hi = 2 * p.answer;
    const x = v => 20 + (W - 40) * Math.min(1, Math.max(0, (v - lo) / (hi - lo)));
    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Distribution of answers for ${p.label}">`;
    svg += `<line x1="20" y1="40" x2="${W - 20}" y2="40" stroke="#9aa3b2"/>`;
    if (revealed) svg += `<rect x="${x(p.answer * (1 - TOL))}" y="10" width="${Math.max(3, x(p.answer * (1 + TOL)) - x(p.answer * (1 - TOL)))}" height="36" fill="rgba(46,125,79,.22)"/><line x1="${x(p.answer)}" y1="6" x2="${x(p.answer)}" y2="48" stroke="#2e7d4f" stroke-width="3"/><text x="${x(p.answer)}" y="58" font-size="11" text-anchor="middle" fill="#2e7d4f">${p.answer} ${p.unit}</text>`;
    const bins = {};
    part.xs.forEach(v => { const k = Math.round(x(v) / 6); bins[k] = (bins[k] || 0) + 1; const yy = 36 - (bins[k] - 1) * 7; svg += `<circle cx="${k * 6}" cy="${Math.max(4, yy)}" r="3.4" fill="${Math.abs(v - p.answer) <= TOL * Math.abs(p.answer) && revealed ? '#2e7d4f' : '#4a78b0'}"/>`; });
    svg += `<text x="20" y="58" font-size="11" fill="#5a6475">0</text><text x="${W - 20}" y="58" font-size="11" text-anchor="end" fill="#5a6475">${hi > 10 ? Math.round(hi) : +hi.toPrecision(2)}+</text></svg>`;
    return svg;
  }

  function buildExercise(s, ctx) {
    const el = h('div', { class: 'slide' }, header(s));
    const main = h('div', { class: 'main' });
    const timer = h('div', { class: 'timer', 'data-timer': s.id, text: fmtTime(s.timer * 1000) });
    main.append(h('div', { style: 'display:flex;gap:14px;align-items:center' }, timer, h('span', { class: 'soft', style: 'font-size:.7em', html: s.callout || 'Work it in pairs, then enter your answers.' })));
    main.append(...bullets(s.bullets, s.bulletsHead));
    const grid = h('div', { class: 'numgrid' });
    const rows = {};
    s.numeric.forEach(p => {
      const row = h('div', { class: 'numrow' }, h('div', { class: 'lab', html: p.label }));
      if (ROLE === 'student') {
        const inp = h('input', { type: 'text', inputmode: 'decimal', 'aria-label': p.label + ' in ' + p.unit, placeholder: 'number' });
        const res = h('span');
        const send = () => { const v = parseFloat(inp.value.replace(',', '.').replace('−', '-')); if (isFinite(v)) submitNum(s.id, p.id, v); };
        inp.addEventListener('change', send); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { send(); inp.blur(); } });
        row.append(h('div', { class: 'numin' }, inp, h('span', { class: 'unit', html: p.unit }), h('button', { type: 'button', class: 'btn-reset', text: 'Submit', onclick: send }), res));
        rows[p.id] = { inp, res };
      } else {
        const plot = h('div'); const stat = h('div', { class: 'stat' }); row.append(plot, stat); rows[p.id] = { plot, stat };
      }
      grid.append(row);
    });
    const status = h('div', { class: 'status' });
    main.append(grid, status);
    const body = h('div', { class: 'body' + (s.figure ? ' with-fig' : '') }, main);
    if (s.figure) body.append(h('div', { class: 'aside' }, figEl(s.figure)));
    el.append(body);
    return { el, update() {
      const ps = pollState(s.id), r = results(s.id), revealed = ps.status === 'revealed', open = ps.status === 'open';
      const mine = myVote(s.id);
      s.numeric.forEach(p => {
        const R = rows[p.id];
        if (ROLE === 'student') {
          R.inp.disabled = !open;
          const mv = mine && mine.v && mine.v[p.id];
          if (typeof mv === 'number' && document.activeElement !== R.inp && R.inp.value === '') R.inp.value = mv;
          R.res.className = ''; R.res.textContent = '';
          if (revealed) { const ok = typeof mv === 'number' && Math.abs(mv - p.answer) <= TOL * Math.abs(p.answer); R.res.className = ok ? 'ok' : 'no'; R.res.textContent = (ok ? '✓ ' : '✗ ') + p.answer + ' ' + p.unit.replace(/<[^>]+>/g, ''); }
          else if (typeof mv === 'number') R.res.textContent = '✓ sent';
        } else {
          const part = r.parts[p.id];
          R.plot.innerHTML = (ps.hist || revealed) ? dotPlot(p, part, revealed) : '';
          R.stat.textContent = `${part.n} answers` + (revealed ? ` · ${part.ok} within ±${Math.round(TOL * 100)} % of ${p.answer} ${p.unit.replace(/<[^>]+>/g, '')}` : (ps.hist ? '' : ' · H to show the spread'));
        }
      });
      const joined = Object.keys(L.joined || {}).length;
      status.className = 'status' + (open ? ' open' : ''); status.innerHTML = '';
      const txt = ROLE === 'presenter'
        ? { idle: 'Answers closed · T starts the timer · O opens answers', open: `Answers open · ${r.n} / ${joined} submitted`, closed: `Answers closed · ${r.n} submitted · R to reveal`, revealed: 'Answers revealed · solution on the next slides' }[ps.status]
        : { idle: 'Work on paper first. Answer boxes open soon.', open: 'Enter each answer and press Submit. You can change them until closed.', closed: 'Answers closed. Waiting for the solution…', revealed: 'Compare with the solution on the next slides.' }[ps.status];
      status.append(h('span', { class: 'dot' }), h('span', { text: txt }));
    } };
  }

  // ───── experiments ─────
  function buildExperiment(s, ctx) {
    const el = h('div', { class: 'slide' }, header(s));
    const host = h('div', { class: 'exp-host', style: 'flex:1;display:flex;flex-direction:column;min-height:0' });
    el.append(host);
    let inst = null, lockedShown = null;
    const mount = () => {
      host.innerHTML = '';
      if (ctx.mode === 'thumb') { host.append(h('div', { class: 'lock', text: '▶ Interactive experiment' })); return; }
      const E = window.EXPERIMENTS && window.EXPERIMENTS[s.exp];
      if (!E) { host.append(h('div', { class: 'lock', text: 'Experiment not available' })); return; }
      inst = E.mount(host, { mobile: ctx.mode === 'mobile' });
      host.append(h('div', { class: 'notice', html: '<b>What to notice:</b> ' + s.notice }));
    };
    return { el, update() {
      const locked = s.lockUntil && !isRevealed(s.lockUntil);
      const show = locked && ROLE === 'student' ? 'lock' : 'exp';
      if (show !== lockedShown) {
        lockedShown = show; if (inst) { inst.destroy(); inst = null; }
        if (show === 'lock') { host.innerHTML = ''; host.append(h('div', { class: 'lock', text: `🔒 Unlocks after Q${s.lockUntil.slice(1)} is revealed.` })); }
        else { mount(); if (locked && ROLE === 'presenter') host.prepend(h('div', { class: 'lock-note', text: `Students see this only after Q${s.lockUntil.slice(1)} is revealed.` })); }
      }
    }, destroy() { if (inst) inst.destroy(); } };
  }

  // ───── summary ─────
  function buildSummary(s) {
    const el = h('div', { class: 'slide' }, header(s));
    const wrap = h('div', { class: 'sumgrid' }); el.append(wrap);
    return { el, update() {
      wrap.innerHTML = '';
      const t = h('table', { class: 'res' }, h('tr', null, ['Item', 'LO', 'Answer', ROLE === 'presenter' ? 'Class correct' : 'You'].map(x => h('th', { text: x }))));
      const lo = {}; Object.keys(s.los).forEach(k => lo[k] = { n: 0, ok: 0 });
      Object.keys(ITEM).forEach(id => {
        const it = ITEM[id], f = finalScore(id);
        (LO_OF[id] || []).forEach(k => { if (f) { lo[k].n += f.n; lo[k].ok += f.ok; } });
        let col;
        if (ROLE === 'presenter') col = f ? `${Math.round(100 * f.ok / f.n)} % (${f.n})` : '—';
        else {
          const rs = roundsOf(id), mv = rs.length ? (((L.votes[id] || {})[rs[rs.length - 1]]) || {})[L.uid] : null;
          if (it.type === 'poll') col = mv ? (mv.v === it.correct ? '✓' : '✗ ' + mv.v) : '—';
          else col = mv && mv.v ? it.numeric.filter(p => Math.abs((mv.v[p.id] ?? NaN) - p.answer) <= TOL * Math.abs(p.answer)).length + ' / ' + it.numeric.length : '—';
        }
        const ans = it.type === 'poll' ? it.correct : it.numeric.map(p => p.answer + ' ' + p.unit.replace(/<[^>]+>/g, '')).join('; ');
        t.append(h('tr', null, h('td', { text: it.type === 'poll' ? it.label.replace(' / 7', '') : it.badge.replace('EXERCISE', 'Ex') }), h('td', { text: (LO_OF[id] || []).join(', ').replace(/LO /g, '') }), h('td', { text: ans }), h('td', { text: col })));
      });
      wrap.append(h('div', null, t));
      const right = h('div');
      if (ROLE === 'presenter') {
        right.append(h('div', { class: 'bul-head', text: 'Class performance by learning outcome' }));
        const scored = Object.entries(lo).filter(([, v]) => v.n);
        const weakest = scored.length ? scored.reduce((a, b) => (a[1].ok / a[1].n <= b[1].ok / b[1].n ? a : b))[0] : null;
        Object.entries(s.los).forEach(([k, name]) => {
          const v = lo[k], p = v.n ? Math.round(100 * v.ok / v.n) : null;
          right.append(h('div', { class: 'lobar' + (k === weakest ? ' weak' : '') }, h('span', { text: k }), h('div', { class: 'track', title: name }, h('i', { style: `width:${p || 0}%` })), h('span', { text: p == null ? '—' : p + ' %' })));
        });
        if (weakest) right.append(h('p', { class: 'soft', style: 'font-size:.65em', text: `Weakest: ${weakest} (${s.los[weakest]}). Revisit before Chapter 10.` }));
        right.append(h('button', { class: 'btn-reset', type: 'button', text: '⬇ Export CSV (aggregate counts only)', onclick: exportCSV }));
      } else right.append(h('div', { class: 'callout', html: 'Revisit any item you missed and write down the principle that explains it. Keep one phasor convention throughout.' }));
      wrap.append(right);
    } };
  }

  function buildSlide(s, ctx) {
    const f = { title: buildTitle, join: buildJoin, outcomes: buildOutcomes, grid: buildGrid, maxwell: buildMaxwell, bc: buildBC, takeaways: buildTakeaways,
      poll: buildPoll, exercise: buildExercise, experiment: buildExperiment, summary: buildSummary }[s.type] || buildContent;
    const b = f(s, ctx);
    b.el.setAttribute('data-slide', s.id);
    if (ctx.mode !== 'mobile') b.el.append(h('div', { class: 'footer' }, h('span', { text: DECK.meta.footer }), h('span', { text: (SL.indexOf(s) + 1) + ' / ' + N })));
    return b;
  }

  // ───────── actions ─────────
  async function vote(qid, k) {
    if (ROLE !== 'student' || pollState(qid).status !== 'open') return;
    const ps = pollState(qid);
    try { await Store.set(P(`votes/${qid}/${ps.round || 'r1'}/${L.uid}`), { v: k, t: Store.TS }); } catch (e) { toast('Vote not accepted: the poll may have closed.'); }
  }
  function setConf(qid, c) { const ps = pollState(qid); Store.update(P(`votes/${qid}/${ps.round || 'r1'}/${L.uid}`), { c }).catch(() => {}); }
  function submitNum(id, part, v) {
    const ps = pollState(id); if (ps.status !== 'open') return;
    Store.update(P(`votes/${id}/${ps.round || 'r1'}/${L.uid}`), { ['v/' + part]: v, t: Store.TS }).catch(() => toast('Answer not accepted: answers may be closed.'));
  }
  const setPoll = (id, patch) => Store.update(P(`state/polls/${id}`), patch);
  const PA = {
    open(id) { const ps = pollState(id); setPoll(id, { status: 'open', round: ps.round || 'r1', hist: !!ps.hist }); },
    close(id) { setPoll(id, { status: 'closed' }); },
    hist(id) { setPoll(id, { hist: !pollState(id).hist }); },
    reveal(id) { setPoll(id, { status: 'revealed' }); },
    revote(id) { const n = Math.max(1, ...roundsOf(id).map(r => +r.slice(1)), +(pollState(id).round || 'r1').slice(1)) + 1; setPoll(id, { status: 'open', round: 'r' + n, hist: false }); },
    async reset(id) { if (!confirm('Clear all responses for this item?')) return; await Store.remove(P(`votes/${id}`)); await Store.set(P(`state/polls/${id}`), { status: 'idle', round: 'r1', hist: false }); },
    timer(s) {
      const t = L.state && L.state.timer;
      if (t && t.id === s.id && t.endsAt > Store.now()) Store.set(P('state/timer'), null);
      else Store.set(P('state/timer'), { id: s.id, endsAt: Store.now() + s.timer * 1000, dur: s.timer });
    }
  };
  function exportCSV() {
    const rows = [['session', 'item', 'part_or_option', 'round', 'count', 'responses', 'avg_confidence']];
    Object.keys(ITEM).forEach(id => {
      const it = ITEM[id];
      roundsOf(id).forEach(rk => {
        const r = results(id, rk);
        if (it.type === 'poll') {
          const avg = r.conf[0] ? ((r.conf[1] + 2 * r.conf[2] + 3 * r.conf[3]) / r.conf[0]).toFixed(2) : '';
          ['A', 'B', 'C', 'D'].forEach(k => rows.push([CODE, id, k + (k === it.correct ? ' (correct)' : ''), rk, r.counts[k], r.n, avg]));
        } else it.numeric.forEach(p => { const part = r.parts[p.id]; rows.push([CODE, id, p.id + ' within ±' + Math.round(TOL * 100) + '%', rk, part.ok, part.n, '']); });
      });
    });
    const csv = rows.map(r => r.map(x => /[",\n]/.test(String(x)) ? '"' + String(x).replace(/"/g, '""') + '"' : x).join(',')).join('\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: `ECCE4023_Ch9_${CODE}_${new Date().toISOString().slice(0, 10)}.csv` });
    document.body.append(a); a.click(); a.remove();
  }
  function toast(msg) { const t = h('div', { style: 'position:fixed;left:50%;top:70px;transform:translateX(-50%);background:#12284a;color:#fff;padding:10px 16px;border-radius:10px;z-index:99;font-size:15px', text: msg }); document.body.append(t); setTimeout(() => t.remove(), 3000); }

  // ───────── navigation (presenter) ─────────
  const cur = () => ({ idx: (L.state && L.state.slide) || 0, step: (L.state && L.state.step) || 0, max: (L.state && L.state.maxSlide) || 0 });
  function go(idx, step) {
    idx = Math.max(0, Math.min(N - 1, idx));
    const c = cur(); const max = Math.max(c.max, idx);
    const patch = { slide: idx, slideId: SL[idx].id, step, maxSlide: max };
    L.state = Object.assign({}, L.state, patch); renderAll();
    Store.update(P('state'), patch);
  }
  function next() { const c = cur(); if (c.step < stepCount(SL[c.idx])) go(c.idx, c.step + 1); else if (c.idx < N - 1) go(c.idx + 1, 0); }
  function prev() { const c = cur(); if (c.step > 0) go(c.idx, c.step - 1); else if (c.idx > 0) go(c.idx - 1, stepCount(SL[c.idx - 1])); }

  // ───────── presenter main view ─────────
  let stage, viewport, bar, curBuilt = null, curKey = null, overlay = null;
  function fit() {
    if (!stage) return;
    const W = viewport.clientWidth, H = viewport.clientHeight, sc = Math.min(W / 1600, H / 900);
    stage.style.transform = `translate(${(W - 1600 * sc) / 2}px, ${(H - 900 * sc) / 2}px) scale(${sc})`;
  }
  function setupPresenter() {
    document.body.className = 'presenter';
    const app = $('#app'); app.innerHTML = '';
    viewport = h('div', { class: 'viewport' }); stage = h('div', { class: 'stage' }); viewport.append(stage);
    bar = h('div', { class: 'bar-ctrl', role: 'toolbar', 'aria-label': 'Presenter controls' });
    app.append(viewport, bar);
    window.addEventListener('resize', fit); fit();
    let tx = null;
    viewport.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    viewport.addEventListener('touchend', e => { if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 60) (dx < 0 ? next : prev)(); tx = null; });
    document.addEventListener('mousemove', () => { bar.classList.add('show'); clearTimeout(bar._t); bar._t = setTimeout(() => bar.classList.remove('show'), 2500); });
  }
  function renderPresenter() {
    const c = cur(), s = SL[c.idx];
    if (curKey !== s.id) {
      if (curBuilt && curBuilt.destroy) curBuilt.destroy();
      stage.innerHTML = '';
      curBuilt = buildSlide(s, { mode: 'stage' }); curKey = s.id;
      stage.append(curBuilt.el, h('div', { class: 'progress', style: `width:${100 * (c.idx + 1) / N}%` }));
      if (overlay) stage.append(overlay);
    }
    curBuilt.update({ step: c.step });
    renderBar(s);
    updateTimers();
  }
  function renderBar(s) {
    if (!bar) return;
    const c = cur(), id = s.qid || (s.type === 'exercise' ? s.id : null), ps = id ? pollState(id) : null;
    const joined = Object.keys(L.joined || {}).length, online = Object.keys(L.online || {}).length;
    const B = (label, key, fn, cls) => h('button', { type: 'button', class: cls || '', onclick: fn, title: key ? 'Shortcut: ' + key : '' }, label, key ? h('kbd', { text: key }) : null);
    bar.innerHTML = '';
    bar.append(B('◀', '←', prev), h('span', { class: 'info', text: `${c.idx + 1} / ${N}` }), B('▶', '→', next), h('span', { class: 'sep' }));
    if (id) {
      if (s.type === 'exercise') bar.append(B('Timer', 'T', () => PA.timer(s)));
      bar.append(ps.status === 'open' ? B('Close', 'C', () => PA.close(id)) : B('Open', 'O', () => PA.open(id), ps.status === 'idle' ? 'primary' : ''));
      bar.append(B(ps.hist ? 'Hide results' : 'Show results', 'H', () => PA.hist(id)), B('Reveal', 'R', () => PA.reveal(id), ps.status === 'closed' ? 'primary' : ''));
      if (s.type === 'poll') bar.append(B('Re-vote', 'V', () => PA.revote(id)));
      bar.append(B('Reset', 'X', () => PA.reset(id)), h('span', { class: 'info', text: `${results(id).n} responses` }), h('span', { class: 'sep' }));
    }
    bar.append(h('span', { class: 'info', text: `${CODE} · ${joined} joined · ${online} online` + (Store.mode === 'demo' ? ' · DEMO' : '') }),
      B('QR', 'Q', toggleQR), B('Console', 'P', openConsole), B('Help', '?', toggleHelp), B('⛶', 'F', toggleFS));
  }
  function toggleQR() {
    if (overlay) { overlay.remove(); overlay = null; return; }
    overlay = h('div', { class: 'qr-overlay', onclick: toggleQR }, h('div', { class: 'box' }, qrSvg(studentUrl()),
      h('div', { class: 'join-info' }, h('div', { class: 'kicker', text: 'Join on your phone' }), h('div', { class: 'code', text: CODE }), h('div', { class: 'url', text: studentUrl() }))));
    (stage || document.body).append(overlay);
  }
  function toggleHelp() {
    const ex = $('.help'); if (ex) { ex.remove(); return; }
    const rows = [['→ / Space / PgDn', 'Next step or slide'], ['← / PgUp', 'Previous'], ['Home / End', 'First / last slide'], ['O · C', 'Open / close poll'], ['H', 'Show / hide live results'], ['R', 'Reveal answer'], ['V', 'Re-vote (peer instruction)'], ['X', 'Reset item'], ['T', 'Start / stop exercise timer'], ['Q', 'Show QR code'], ['P', 'Open presenter console (notes, next slide)'], ['F', 'Full screen'], ['?', 'This help']];
    document.body.append(h('div', { class: 'help', onclick: toggleHelp }, h('div', { class: 'box' }, h('h2', { text: 'Keyboard shortcuts' }), h('table', null, rows.map(([k, v]) => h('tr', null, h('td', null, h('b', { text: k })), h('td', { text: v })))))));
  }
  const toggleFS = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {});
  function openConsole() { window.open(location.pathname + `?role=presenter&session=${CODE}&view=console${Store.mode === 'demo' && qs.get('demo') ? '&demo=1' : ''}`, 'ecce-console', 'width=1400,height=850'); }

  function presenterKeys(e) {
    if (e.target.matches('input, textarea')) return;
    const s = SL[cur().idx], id = s.qid || (s.type === 'exercise' ? s.id : null);
    const k = e.key;
    if (['ArrowRight', ' ', 'PageDown', 'ArrowDown'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'ArrowUp'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0, 0); else if (k === 'End') go(N - 1, 0);
    else if (k === 'q' || k === 'Q') toggleQR(); else if (k === 'p' || k === 'P') openConsole();
    else if (k === '?') toggleHelp(); else if (k === 'f' || k === 'F') toggleFS();
    else if (k === 'Escape') { if (overlay) toggleQR(); const hp = $('.help'); if (hp) hp.remove(); }
    else if (id) {
      const m = { o: 'open', c: 'close', h: 'hist', r: 'reveal', x: 'reset' }[k.toLowerCase()];
      if (m) PA[m](id);
      else if (k.toLowerCase() === 'v' && s.type === 'poll') PA.revote(id);
      else if (k.toLowerCase() === 't' && s.type === 'exercise') PA.timer(s);
    }
  }

  // ───────── presenter console ─────────
  let con = null;
  function setupConsole() {
    document.body.className = 'presenter';
    const app = $('#app'); app.innerHTML = '';
    con = { cur: h('div', { class: 'cur' }), nxt: h('div', { class: 'nxt' }), notes: h('div', { class: 'notes' }), top: h('div', { class: 'topbar' }), t0: Date.now(), key: null };
    bar = h('div', { class: 'bar-ctrl show' });
    app.append(h('div', { class: 'console' }, con.top, con.cur, h('div', { class: 'nxt-wrap' }, h('div', { class: 'lbl', text: 'Next' }), con.nxt, h('div', { class: 'lbl', text: 'Speaker notes' }), con.notes), bar));
    document.addEventListener('keydown', presenterKeys);
    window.addEventListener('resize', () => { con.key = null; renderConsole(); });
    setInterval(() => { const el = $('.clock', con.top); if (el) el.textContent = fmtTime(Date.now() - con.t0); }, 1000);
  }
  function thumb(box, s, step) {
    box.innerHTML = '';
    if (!s) { box.append(h('div', { style: 'color:#9fb0cc;padding:20px', text: 'End of presentation' })); return; }
    const t = h('div', { class: 'thumb' }); const b = buildSlide(s, { mode: 'thumb' }); b.update({ step }); t.append(b.el); box.append(t);
    const sc = Math.min(box.clientWidth / 1600, box.clientHeight / 900);
    t.style.transform = `translate(${(box.clientWidth - 1600 * sc) / 2}px, ${(box.clientHeight - 900 * sc) / 2}px) scale(${sc})`;
  }
  function renderConsole() {
    const c = cur(), s = SL[c.idx];
    const key = c.idx + ':' + c.step + ':' + JSON.stringify(L.state && L.state.polls) + Object.keys(L.votes).length + JSON.stringify(L.votes).length;
    if (key !== con.key) {
      con.key = key;
      thumb(con.cur, s, c.step);
      const ns = c.step < stepCount(s) ? [s, c.step + 1] : [SL[c.idx + 1], 0];
      thumb(con.nxt, ns[0], ns[1]);
      const id = s.qid; con.notes.innerHTML = '';
      con.notes.append(h('div', { text: s.notes || '—' }));
      if (id && pollState(id).status === 'revealed' && s.notesReveal) con.notes.append(h('hr'), h('div', { class: 'lbl', text: 'After reveal' }), h('div', { text: s.notesReveal }));
    }
    con.top.innerHTML = '';
    con.top.append(h('span', { class: 'lbl', text: 'Elapsed' }), h('span', { class: 'clock', text: fmtTime(Date.now() - con.t0) }),
      h('span', { class: 'lbl', text: 'Slide' }), h('b', { text: `${c.idx + 1} / ${N}` }), h('span', { class: 'lbl', text: 'Session' }), h('b', { text: CODE }),
      h('span', { class: 'lbl', text: 'Joined' }), h('b', { text: Object.keys(L.joined || {}).length }),
      h('button', { type: 'button', text: '⟲ Restart clock', onclick: () => { con.t0 = Date.now(); } }));
    renderBar(s);
  }

  // ───────── student view ─────────
  let mob = null;
  function setupStudent() {
    document.body.className = 'student' + (localStorage.getItem('ecce-dark') === '1' || (localStorage.getItem('ecce-dark') == null && matchMedia('(prefers-color-scheme: dark)').matches) ? ' dark' : '');
    const app = $('#app'); app.innerHTML = '';
    mob = { follow: true, idx: 0, key: null, built: null, conn: h('span', { class: 'conn', title: 'Connection' }), main: h('main', { class: 'mob-main' }), pos: h('span', { class: 'pos' }) };
    mob.live = h('button', { type: 'button', class: 'on', text: 'Live', onclick: () => { mob.follow = true; renderStudent(); } });
    mob.prevB = h('button', { type: 'button', 'aria-label': 'Previous slide', text: '◀', onclick: () => browse(-1) });
    mob.nextB = h('button', { type: 'button', 'aria-label': 'Next slide', text: '▶', onclick: () => browse(1) });
    const dark = h('button', { type: 'button', text: '◐', 'aria-label': 'Toggle dark mode', onclick: () => { document.body.classList.toggle('dark'); localStorage.setItem('ecce-dark', document.body.classList.contains('dark') ? '1' : '0'); } });
    app.append(h('div', { class: 'mob' }, h('div', { class: 'mob-top' }, mob.conn, h('span', { class: 't', text: 'ECCE4023 · Ch 9 · ' + CODE }), dark), mob.main,
      h('nav', { class: 'mob-nav', 'aria-label': 'Slide navigation' }, mob.prevB, mob.pos, mob.nextB, mob.live)));
    Store.onConnection(v => mob.conn.classList.toggle('off', !v));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) renderStudent(); });
  }
  function browse(d) {
    const c = cur(); const base = mob.follow ? c.idx : mob.idx;
    const ni = Math.max(0, Math.min(c.max, base + d));
    mob.follow = ni === c.idx && d > 0 ? true : false; mob.idx = ni;
    if (ni === c.idx) mob.follow = true;
    renderStudent();
  }
  function renderStudent() {
    if (!mob) return;
    const c = cur(); const idx = mob.follow ? c.idx : Math.min(mob.idx, c.max); const s = SL[idx];
    const step = mob.follow || idx === c.idx ? (idx === c.idx ? c.step : stepCount(s)) : stepCount(s);
    if (mob.key !== s.id) {
      if (mob.built && mob.built.destroy) mob.built.destroy();
      mob.main.innerHTML = ''; mob.built = buildSlide(s, { mode: 'mobile' }); mob.key = s.id; mob.main.append(mob.built.el);
      window.scrollTo(0, 0);
    }
    mob.built.update({ step });
    mob.pos.textContent = `${idx + 1} / ${N}` + (mob.follow ? ' · live' : ' · browsing');
    mob.live.classList.toggle('on', mob.follow);
    mob.prevB.disabled = idx <= 0; mob.nextB.disabled = idx >= c.max;
    updateTimers();
  }

  // ───────── timers ─────────
  function updateTimers() {
    const t = L.state && L.state.timer;
    document.querySelectorAll('[data-timer]').forEach(el => {
      const s = SL.find(x => x.id === el.dataset.timer);
      if (t && t.id === el.dataset.timer) { const left = t.endsAt - Store.now(); el.textContent = fmtTime(left); el.classList.toggle('done', left <= 0); }
      else { el.textContent = fmtTime(s.timer * 1000); el.classList.remove('done'); }
    });
  }
  setInterval(updateTimers, 250);

  function renderAll() {
    if (VIEW === 'console' && con) renderConsole();
    else if (ROLE === 'presenter' && stage) renderPresenter();
    else if (mob) renderStudent();
  }

  // ───────── gates ─────────
  function gateBox(...kids) { const app = $('#app'); app.innerHTML = ''; document.body.className = ROLE === 'student' ? 'student' : ''; const box = h('div', { class: 'box' }, ...kids); app.append(h('div', { class: 'gate' }, box)); return box; }
  const modeTag = () => h('span', { class: 'mode', text: Store.mode === 'demo' ? 'Demo mode: this browser only' : 'Live mode' });

  async function presenterGate() {
    if (CODE) {
      const owner = await Store.get(`priv/${CODE}/owners/${L.uid}`).catch(() => null);
      if (owner) return true;
    }
    return new Promise(resolve => {
      const err = h('div', { class: 'err' });
      const pinNew = h('input', { type: 'password', autocomplete: 'new-password', placeholder: `Choose a presenter PIN (at least ${CFG.minPinLength || 6} characters)`, 'aria-label': 'New presenter PIN' });
      const codeIn = h('input', { type: 'text', placeholder: 'Session code', value: CODE, 'aria-label': 'Session code', style: 'text-transform:uppercase' });
      const pinOld = h('input', { type: 'password', autocomplete: 'current-password', placeholder: 'Presenter PIN', 'aria-label': 'Presenter PIN' });
      async function create() {
        const pin = pinNew.value; if (pin.length < (CFG.minPinLength || 6)) { err.textContent = `Use at least ${CFG.minPinLength || 6} characters.`; return; }
        let code; for (let i = 0; i < 6; i++) { code = newCode(); if (!(await Store.get(`sessions/${code}/meta`).catch(() => null))) break; }
        CODE = code; const hh = await sha256(code + ':' + pin);
        try {
          await Store.set(`priv/${code}/pinHash`, hh);
          await Store.set(`priv/${code}/owners/${L.uid}`, hh);
          await Store.set(P('meta'), { created: Store.TS, course: 'ECCE4023', chapter: 9 });
          await Store.set(P('state'), { slide: 0, slideId: SL[0].id, step: 0, maxSlide: 0, polls: {} });
        } catch (e) { err.textContent = 'Could not create the session: ' + e.message; return; }
        history.replaceState(null, '', `?role=presenter&session=${code}` + (qs.get('demo') ? '&demo=1' : ''));
        resolve(true);
      }
      async function resume() {
        const code = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!code) { err.textContent = 'Enter the session code.'; return; }
        const hh = await sha256(code + ':' + pinOld.value);
        try {
          if (Store.mode === 'demo' && (await Store.get(`priv/${code}/pinHash`)) !== hh) throw new Error('bad');
          await Store.set(`priv/${code}/owners/${L.uid}`, hh);
        } catch (e) { err.textContent = 'Session code or PIN not recognised.'; return; }
        CODE = code; history.replaceState(null, '', `?role=presenter&session=${code}` + (qs.get('demo') ? '&demo=1' : '')); resolve(true);
      }
      gateBox(h('div', { class: 'k', text: 'ECCE4023 · CHAPTER 9 · PRESENTER' }), h('h1', { text: 'Time-Varying Fields and Maxwell’s Equations' }), modeTag(),
        h('h2', { text: 'Start a new session' }), pinNew, h('button', { class: 'go', type: 'button', text: 'Start session', onclick: create }),
        h('h2', { text: 'Resume a session' }), codeIn, h('div', { style: 'height:8px' }), pinOld, h('button', { class: 'go', type: 'button', style: 'background:#1f3d68', text: 'Resume', onclick: resume }), err,
        Store.mode === 'demo' ? h('p', { class: 'note', html: 'No live-polling service is configured yet (see README). In demo mode, open the student view in <b>other tabs of this browser</b> to rehearse. <a href="#" id="resetDemo">Clear demo data</a>' }) : null);
      const rd = $('#resetDemo'); if (rd) rd.onclick = e => { e.preventDefault(); Store.resetDemo(); err.textContent = 'Demo data cleared.'; };
    });
  }

  async function studentGate() {
    return new Promise(resolve => {
      const err = h('div', { class: 'err' });
      const codeIn = h('input', { type: 'text', inputmode: 'text', autocapitalize: 'characters', placeholder: 'Session code', value: CODE, 'aria-label': 'Session code', style: 'text-transform:uppercase;letter-spacing:.1em' });
      async function join() {
        const code = codeIn.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (!code) { err.textContent = 'Enter the code shown on the screen.'; return; }
        const meta = await Store.get(`sessions/${code}/meta`).catch(() => null);
        if (!meta) { err.textContent = 'No lecture with that code is running.'; return; }
        CODE = code;
        try { await Store.set(P(`joined/${L.uid}`), Store.TS); } catch (e) { err.textContent = 'Could not join: ' + e.message; return; }
        localStorage.setItem('ecce-joined-' + code, '1');
        if (!qs.get('session')) history.replaceState(null, '', '?session=' + code + (qs.get('demo') ? '&demo=1' : ''));
        resolve(true);
      }
      if (CODE && localStorage.getItem('ecce-joined-' + CODE)) { join(); return; }
      gateBox(h('div', { class: 'k', text: 'ECCE4023 · ENGINEERING ELECTROMAGNETICS' }), h('h1', { text: 'Chapter 9 · Time-Varying Fields' }),
        h('p', { text: 'Join the live lecture to vote in polls and run the experiments on your phone.' }),
        CODE ? h('p', null, 'Session ', h('b', { text: CODE })) : codeIn,
        h('button', { class: 'go', type: 'button', text: 'Join', onclick: join }), err,
        h('p', { class: 'note', text: 'Responses are anonymous.' }), Store.mode === 'demo' ? modeTag() : null);
    });
  }

  // ───────── boot ─────────
  async function boot() {
    L.uid = await Store.init();
    if (ROLE === 'presenter') await presenterGate(); else await studentGate();
    if (ROLE === 'presenter' && VIEW === 'console') setupConsole(); else if (ROLE === 'presenter') setupPresenter(); else setupStudent();
    Store.on(P('state'), v => { L.state = v || { slide: 0, step: 0, maxSlide: 0, polls: {} }; renderAll(); });
    Store.on(P('votes'), v => { L.votes = v || {}; renderAll(); });
    if (ROLE === 'presenter') {
      Store.on(P('joined'), v => { L.joined = v || {}; renderAll(); });
      Store.on(P('online'), v => { L.online = v || {}; renderAll(); });
      if (VIEW !== 'console') document.addEventListener('keydown', presenterKeys);
    } else Store.presence(P(`online/${L.uid}`));
  }
  function start() { if (!window.katex || !window.Store || !window.DECK) return setTimeout(start, 30); boot().catch(e => { console.error(e); $('#app').innerHTML = '<div class="boot">Error: ' + e.message + '</div>'; }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  window.__app = { L, SL, results, cur, go };
})();
