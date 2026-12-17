// experiments.js — 15 interactive experiments for Chapter 9 (canvas + sliders)
(function () {
  'use strict';
  const PH = window.PHYS, PI = Math.PI;
  const COL = { navy: '#12284a', navy2: '#1f3d68', gold: '#d9a21b', green: '#2e7d4f', red: '#b5462a', blue: '#4a78b0', grey: '#9aa3b2', light: '#e3e8ef', ink: '#1b2333' };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (v, d = 3) => { if (!isFinite(v)) return '—'; const a = Math.abs(v); if (a !== 0 && (a < 1e-3 || a >= 1e5)) return v.toExponential(d - 1).replace('e', '×10^'); return (+v.toPrecision(d)).toString(); };
  const si = (v, unit, d = 3) => {
    const a = Math.abs(v), P = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']];
    if (v === 0) return '0 ' + unit;
    for (const [m, p] of P) if (a >= m * 0.9995) return (+(v / m).toPrecision(d)) + ' ' + p + unit;
    return v.toExponential(2) + ' ' + unit;
  };
  function el(tag, attrs, ...kids) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) { const v = attrs[k]; if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v); }
    kids.flat().forEach(c => c != null && e.append(c)); return e;
  }

  // ───── framework ─────
  // spec: { controls: [...], init(state), step(state, dt), draw(g, W, H, state, time), readouts(state) → [[label, value, cls]], pointer(state, type, x, y, W, H) }
  function make(host, spec, opts) {
    const state = Object.assign({}, spec.defaults);
    const canvas = el('canvas', { role: 'img', 'aria-label': spec.aria || 'Interactive experiment' });
    const wrap = el('div', { class: 'canvas-wrap' }, canvas);
    const ctrls = el('div', { class: 'ctrls' });
    const root = el('div', { class: 'exp' }, wrap, ctrls);
    host.append(root);
    const g = canvas.getContext('2d');
    let W = 0, H = 0, raf = 0, last = performance.now(), time = 0, alive = true, visible = true;
    const outs = [];
    const ro = new ResizeObserver(() => { const r = canvas.getBoundingClientRect(); const dpr = Math.min(2, window.devicePixelRatio || 1); W = r.width; H = r.height; canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(canvas);
    const readBox = el('div', { class: 'readouts' });
    function buildControls() {
      ctrls.innerHTML = ''; outs.length = 0;
      (typeof spec.controls === 'function' ? spec.controls(state, opts) : spec.controls).forEach(c => {
        if (c.type === 'range') {
          const out = el('output');
          const inp = el('input', { type: 'range', min: c.min, max: c.max, step: c.step || 'any', value: c.toSlider ? c.toSlider(state[c.key]) : state[c.key], 'aria-label': c.label });
          const show = () => { out.textContent = c.fmt ? c.fmt(state[c.key]) : fmt(state[c.key]) + (c.unit ? ' ' + c.unit : ''); };
          inp.addEventListener('input', () => { const v = +inp.value; state[c.key] = c.fromSlider ? c.fromSlider(v) : v; show(); if (c.on) c.on(state); draw(); });
          show(); outs.push(() => { inp.value = c.toSlider ? c.toSlider(state[c.key]) : state[c.key]; show(); });
          ctrls.append(el('div', { class: 'ctrl' }, el('label', null, el('span', { html: c.label }), out), inp));
        } else if (c.type === 'seg') {
          const box = el('div', { class: 'seg', role: 'group', 'aria-label': c.label });
          const render = () => box.querySelectorAll('button').forEach(b => { const on = String(state[c.key]) === b.dataset.v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
          c.options.forEach(([v, lab]) => box.append(el('button', { type: 'button', 'data-v': String(v), html: lab, onclick: () => { state[c.key] = v; render(); if (c.on) c.on(state); draw(); } })));
          render(); outs.push(render);
          ctrls.append(el('div', { class: 'ctrl' }, el('label', null, el('span', { html: c.label })), box));
        } else if (c.type === 'button') {
          ctrls.append(el('button', { type: 'button', class: 'btn-reset', html: c.label, onclick: () => { c.on(state); outs.forEach(f => f()); draw(); } }));
        } else if (c.type === 'html') ctrls.append(el('div', { class: 'soft', html: c.html }));
      });
      ctrls.append(readBox, el('button', { type: 'button', class: 'btn-reset', text: '↺ Reset', onclick: () => { Object.assign(state, spec.defaults); if (spec.init) spec.init(state); buildControls(); draw(); } }));
    }
    if (spec.init) spec.init(state, opts);
    buildControls();
    function readouts() {
      if (!spec.readouts) return;
      readBox.innerHTML = '';
      spec.readouts(state).forEach(([k, v, cls]) => readBox.append(el('span', { class: 'k', html: k }), el('span', { class: 'v ' + (cls || ''), html: v })));
    }
    function draw() { if (W < 120 || H < 80) return; g.clearRect(0, 0, W, H); spec.draw(g, W, H, state, time); readouts(); }
    function loop(now) {
      if (!alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (visible && !document.hidden) { if (!reduce || spec.always) time += dt; if (spec.step) spec.step(state, reduce && !spec.always ? 0 : dt, time); draw(); }
      raf = requestAnimationFrame(loop);
    }
    if (spec.animate !== false) raf = requestAnimationFrame(loop); else setTimeout(draw, 0);
    if (spec.pointer) {
      const pos = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); spec.pointer(state, 'down', ...pos(e), W, H); draw(); });
      canvas.addEventListener('pointermove', e => { if (e.buttons) { spec.pointer(state, 'move', ...pos(e), W, H); draw(); } });
      canvas.addEventListener('pointerup', e => { spec.pointer(state, 'up', ...pos(e), W, H); draw(); });
    }
    return { destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); root.remove(); } };
  }

  // ───── drawing helpers ─────
  function arrow(g, x1, y1, x2, y2, color, w = 2.5, head = 9) {
    g.strokeStyle = g.fillStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    const a = Math.atan2(y2 - y1, x2 - x1); if (Math.hypot(x2 - x1, y2 - y1) < 2) return;
    g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - head * Math.cos(a - .4), y2 - head * Math.sin(a - .4)); g.lineTo(x2 - head * Math.cos(a + .4), y2 - head * Math.sin(a + .4)); g.closePath(); g.fill();
  }
  function text(g, s, x, y, o = {}) { g.fillStyle = o.color || COL.ink; g.font = `${o.bold ? '700 ' : ''}${o.size || 13}px Lato, system-ui, sans-serif`; g.textAlign = o.align || 'left'; g.textBaseline = o.base || 'alphabetic'; g.fillText(s, x, y); }
  // plot(g, box{x,y,w,h}, series[{f, color, width, dash}], {xmin,xmax,ymin,ymax,xlab,ylab,cursor,grid})
  function plot(g, b, series, o) {
    g.save(); g.strokeStyle = COL.light; g.lineWidth = 1; g.strokeRect(b.x, b.y, b.w, b.h);
    const X = x => b.x + (x - o.xmin) / (o.xmax - o.xmin) * b.w, Y = y => b.y + b.h - (y - o.ymin) / (o.ymax - o.ymin) * b.h;
    if (o.ymin < 0 && o.ymax > 0) { g.strokeStyle = COL.grey; g.beginPath(); g.moveTo(b.x, Y(0)); g.lineTo(b.x + b.w, Y(0)); g.stroke(); }
    g.beginPath(); g.rect(b.x, b.y, b.w, b.h); g.clip();
    series.forEach(s => {
      g.strokeStyle = s.color; g.lineWidth = s.width || 2; g.setLineDash(s.dash || []); g.beginPath();
      const n = Math.max(60, Math.round(b.w));
      for (let i = 0; i <= n; i++) { const x = o.xmin + (o.xmax - o.xmin) * i / n, y = s.f(x); const px = X(x), py = Y(Math.max(o.ymin - 1e9, Math.min(o.ymax + 1e9, y))); i ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.stroke(); g.setLineDash([]);
    });
    if (o.cursor != null) { g.strokeStyle = COL.gold; g.lineWidth = 2; g.beginPath(); g.moveTo(X(o.cursor), b.y); g.lineTo(X(o.cursor), b.y + b.h); g.stroke(); }
    g.restore();
    if (o.xlab) text(g, o.xlab, b.x + b.w, b.y + b.h + 14, { align: 'right', size: 11, color: '#5a6475' });
    if (o.ylab) text(g, o.ylab, b.x + 4, b.y + 13, { size: 11, color: '#5a6475' });
    if (o.legend) o.legend.forEach(([lab, c], i) => { g.fillStyle = c; g.fillRect(b.x + b.w - 150, b.y + 8 + i * 16, 14, 4); text(g, lab, b.x + b.w - 130, b.y + 13 + i * 16, { size: 11 }); });
    return { X, Y };
  }
  function magnet(g, x, y, w, h, flip) {
    g.fillStyle = flip ? COL.red : '#3f6fb0'; g.fillRect(x, y, w / 2, h); g.fillStyle = flip ? '#3f6fb0' : COL.red; g.fillRect(x + w / 2, y, w / 2, h);
    text(g, flip ? 'N' : 'S', x + w / 4, y + h / 2 + 5, { color: '#fff', bold: true, align: 'center', size: 15 });
    text(g, flip ? 'S' : 'N', x + 3 * w / 4, y + h / 2 + 5, { color: '#fff', bold: true, align: 'center', size: 15 });
  }
  function coil(g, cx, cy, n, w, h, color = '#b87333') {
    g.strokeStyle = color; g.lineWidth = 3;
    for (let i = 0; i < n; i++) { const x = cx - w / 2 + (i + .5) * w / n; g.beginPath(); g.ellipse(x, cy, 7, h / 2, 0, 0, 2 * PI); g.stroke(); }
  }
  function galvo(g, cx, cy, r, val) {
    g.fillStyle = '#fff'; g.strokeStyle = COL.navy; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, r, PI, 2 * PI); g.closePath(); g.fill(); g.stroke();
    for (let k = -4; k <= 4; k++) { const a = -PI / 2 + k * PI / 10; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * .82, cy + Math.sin(a) * r * .82); g.lineTo(cx + Math.cos(a) * r * .95, cy + Math.sin(a) * r * .95); g.stroke(); }
    const a = -PI / 2 + Math.max(-1, Math.min(1, val)) * PI * .4; arrow(g, cx, cy, cx + Math.cos(a) * r * .85, cy + Math.sin(a) * r * .85, COL.red, 3, 8);
    text(g, '0', cx, cy - r - 4, { align: 'center', size: 11 });
  }

  const E = {};

  // 1 ─ Faraday's experiment
  E.faraday = { mount: (host, o) => make(host, {
    always: true, aria: 'Bar magnet and coil with a galvanometer',
    defaults: { x: 0.15, auto: 'off', speed: 1, N: 50, v: 0, emf: 0, phase: 0, drag: false },
    controls: [
      { type: 'seg', key: 'auto', label: 'Motion', options: [['off', 'Drag it yourself'], ['in', 'Move in'], ['out', 'Move out'], ['osc', 'Back and forth']] },
      { type: 'range', key: 'speed', label: 'Speed', min: 0.2, max: 3, step: 0.1, fmt: v => v.toFixed(1) + '×' },
      { type: 'range', key: 'N', label: 'Turns N', min: 5, max: 200, step: 5, fmt: v => String(v) }],
    flux: x => 1 / Math.pow(1 + Math.pow((0.62 - x) / 0.12, 2), 1.5),
    step(s, dt) {
      const prev = s.x;
      if (s.auto === 'in') { s.x = Math.min(0.5, s.x + 0.25 * s.speed * dt); }
      else if (s.auto === 'out') { s.x = Math.max(0.02, s.x - 0.25 * s.speed * dt); }
      else if (s.auto === 'osc') { s.phase += dt * s.speed * 1.6; s.x = 0.26 + 0.22 * Math.sin(s.phase); }
      const f = E.faraday._f;
      const dPsi = dt > 0 ? (f(s.x) - f(s.xPrev ?? prev)) / dt : 0; s.xPrev = s.x;
      s.dpsi = (s.dpsi || 0) * 0.75 + dPsi * 0.25; s.emf = -s.N * s.dpsi * 1e-3;
    },
    pointer(s, t, x, y, W) { if (t === 'down' || t === 'move') { s.auto = 'off'; s.x = Math.max(0.02, Math.min(0.5, (x - 0.1 * W) / (0.8 * W) )); } },
    draw(g, W, H, s) {
      const xm = 0.1 * W + s.x * 0.8 * W, cy = H * 0.42, mw = Math.min(160, W * .22), mh = 44;
      // field lines from N pole (right end)
      g.strokeStyle = 'rgba(74,120,176,.35)'; g.lineWidth = 1.2;
      for (let k = -3; k <= 3; k++) { g.beginPath(); g.moveTo(xm + mw, cy + k * 5); g.bezierCurveTo(xm + mw + 80, cy + k * 26, xm + mw + 140, cy + k * 34, xm + mw + 220, cy + k * 30); g.stroke(); }
      magnet(g, xm, cy - mh / 2, mw, mh, false);
      const cx = 0.1 * W + 0.62 * 0.8 * W + mw * .5; coil(g, cx, cy, 9, Math.min(140, W * .18), 120);
      g.strokeStyle = COL.navy; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 60, cy + 60); g.lineTo(cx - 60, H * .86); g.lineTo(cx + 60, H * .86); g.lineTo(cx + 60, cy + 60); g.stroke();
      galvo(g, cx, H * .86, Math.min(70, H * .16), s.emf / 0.25);
      text(g, 'Drag the magnet ⟷', 14, 22, { size: 13, color: '#5a6475' });
    },
    readouts: s => [['Flux Ψ (relative)', fmt(E.faraday._f(s.x))], ['dΨ/dt (relative)', fmt(s.dpsi || 0, 2)], ['Needle', Math.abs(s.emf) < 0.003 ? 'zero' : (s.emf > 0 ? 'right' : 'left'), Math.abs(s.emf) < 0.003 ? '' : 'good']]
  }, o) };
  E.faraday._f = x => 1 / Math.pow(1 + Math.pow((0.62 - x) / 0.12, 2), 1.5);

  // 2 ─ Lenz's law
  E.lenz = { mount: (host, o) => make(host, {
    aria: 'Magnet approaching or leaving a loop, showing induced current direction',
    defaults: { d: 0.8, mode: 'approach', speed: 1 },
    controls: [
      { type: 'seg', key: 'mode', label: 'Magnet', options: [['approach', 'Approach'], ['hold', 'Hold still'], ['withdraw', 'Withdraw']] },
      { type: 'range', key: 'd', label: 'Distance to loop', min: 0.15, max: 1, step: 0.01, fmt: v => (v * 30).toFixed(0) + ' cm' },
      { type: 'range', key: 'speed', label: 'Speed', min: 0.2, max: 2, step: 0.1, fmt: v => v.toFixed(1) + '×' }],
    step(s, dt) { if (s.mode === 'approach') { s.d -= 0.15 * s.speed * dt; if (s.d < 0.15) s.d = 1; } else if (s.mode === 'withdraw') { s.d += 0.15 * s.speed * dt; if (s.d > 1) s.d = 0.15; } },
    draw(g, W, H, s) {
      const lx = W * 0.68, cy = H * 0.45, mw = Math.min(150, W * .2);
      const xm = lx - 40 - mw - s.d * (W * 0.45);
      const lines = Math.max(1, Math.min(9, Math.round(2.2 / (s.d + 0.12)) ));
      // field lines from the N pole spreading out
      for (let k = 0; k < 11; k++) {
        const off = (k - 5) * 9, spread = (k - 5) * 30, through = Math.abs(k - 5) < (lines + 1) / 2;
        g.strokeStyle = through ? 'rgba(74,120,176,.9)' : 'rgba(74,120,176,.25)'; g.lineWidth = through ? 1.8 : 1.2;
        g.beginPath(); g.moveTo(xm + mw, cy + off); g.quadraticCurveTo(xm + mw + 120, cy + off + spread * .4, lx + 80, cy + spread * (s.d + .3) * 1.2); g.stroke();
      }
      magnet(g, xm, cy - 22, mw, 44, false);
      // loop seen edge-on
      const dir = s.mode === 'approach' ? 1 : s.mode === 'withdraw' ? -1 : 0;
      g.strokeStyle = '#b87333'; g.lineWidth = 5; g.beginPath(); g.ellipse(lx, cy, 14, 90, 0, 0, 2 * PI); g.stroke();
      if (dir) {
        arrow(g, lx + 30, cy, lx + 30 - dir * 90, cy, COL.gold, 5, 14);
        text(g, 'induced B', lx + 30 - dir * 45, cy - 14, { align: 'center', color: COL.gold, bold: true, size: 12 });
        // current marks: dot (out) / cross (in) on the loop edges, consistent with induced B
        const top = dir > 0 ? '⊗' : '⊙', bot = dir > 0 ? '⊙' : '⊗';  // n × r with n = −x̂ (approach)
        text(g, top, lx, cy - 98, { align: 'center', size: 20, color: COL.red }); text(g, bot, lx, cy + 112, { align: 'center', size: 20, color: COL.red });
      }
      // view from the magnet
      const vx = W - 70, vy = 70, r = 42;
      g.strokeStyle = '#b87333'; g.lineWidth = 4; g.beginPath(); g.arc(vx, vy, r, 0, 2 * PI); g.stroke();
      text(g, 'seen from magnet', vx, vy + r + 18, { align: 'center', size: 11, color: '#5a6475' });
      if (dir) {
        const ccw = dir > 0; g.strokeStyle = COL.red; g.lineWidth = 3; g.beginPath(); g.arc(vx, vy, r - 12, ccw ? 0.3 : PI + 0.3, ccw ? 0.3 + 4.6 : PI + 4.9, ccw); g.stroke();
        text(g, ccw ? '⟲ CCW' : '⟳ CW', vx, vy + 5, { align: 'center', bold: true, color: COL.red, size: 13 });
      } else text(g, 'no current', vx, vy + 5, { align: 'center', size: 11 });
      text(g, `${lines} line${lines > 1 ? 's' : ''} thread the loop`, lx, H - 18, { align: 'center', size: 13, bold: true, color: COL.blue });
    },
    readouts: s => { const dir = s.mode === 'approach' ? 1 : s.mode === 'withdraw' ? -1 : 0; return [
      ['Flux Ψ through loop', dir > 0 ? 'increasing' : dir < 0 ? 'decreasing' : 'constant'],
      ['dΨ/dt', dir > 0 ? '> 0' : dir < 0 ? '< 0' : '0'],
      ['Induced current', dir > 0 ? 'CCW (from magnet)' : dir < 0 ? 'CW (from magnet)' : 'none', dir ? 'good' : ''],
      ['Induced B', dir > 0 ? 'towards magnet (repels)' : dir < 0 ? 'away from magnet (attracts)' : 'none']]; }
  }, o) };

  // 3 ─ Faraday calculator (after Q1)
  E.faradayCalc = { mount: (host, o) => make(host, {
    animate: false, aria: 'Plot of flux and induced emf versus time',
    defaults: { N: 100, t: 2, a: 1, b: -2 },
    controls: [
      { type: 'range', key: 'N', label: 'Turns N', min: 10, max: 500, step: 10, fmt: v => String(v) },
      { type: 'range', key: 't', label: 'Time t', min: 0, max: 3, step: 0.01, unit: 's', fmt: v => v.toFixed(2) + ' s' },
      { type: 'range', key: 'a', label: 'Ψ = <i>a</i>t³ + <i>b</i>t (mWb): <i>a</i>', min: -2, max: 2, step: 0.1, fmt: v => v.toFixed(1) },
      { type: 'range', key: 'b', label: '<i>b</i>', min: -5, max: 5, step: 0.1, fmt: v => v.toFixed(1) }],
    draw(g, W, H, s) {
      const pad = 44, h2 = (H - 3 * 28) / 2;
      const psi = t => PH.q1Psi(t, s.a, s.b) * 1e3, V = t => PH.q1Emf(s.N, t, s.a, s.b);
      const pm = Math.max(1, ...[0, 1, 2, 3].map(t => Math.abs(psi(t)))) * 1.1, vm = Math.max(0.2, ...[0, 1, 2, 3].map(t => Math.abs(V(t)))) * 1.1;
      plot(g, { x: pad, y: 20, w: W - pad - 14, h: h2 }, [{ f: psi, color: COL.blue }], { xmin: 0, xmax: 3, ymin: -pm, ymax: pm, ylab: 'Ψ (mWb)', cursor: s.t });
      plot(g, { x: pad, y: 48 + h2, w: W - pad - 14, h: h2 }, [{ f: V, color: COL.red }], { xmin: 0, xmax: 3, ymin: -vm, ymax: vm, ylab: 'V_emf (V)', xlab: 't (s)', cursor: s.t });
    },
    readouts: s => { const V = PH.q1Emf(s.N, s.t, s.a, s.b); return [['Ψ(t)', fmt(PH.q1Psi(s.t, s.a, s.b) * 1e3) + ' mWb'], ['dΨ/dt', fmt((3 * s.a * s.t ** 2 + s.b)) + ' mWb/s'], ['V = −N dΨ/dt', fmt(V) + ' V', 'good']]; }
  }, o) };

  // 4 ─ Sliding rod
  E.rod = { mount: (host, o) => make(host, {
    aria: 'Conducting rod sliding on rails in a magnetic field',
    defaults: { B: 0.4, l: 0.15, u: 5, R: 10, Bdir: 'in', x: 0.3 },
    controls: (s, opts) => [
      { type: 'range', key: 'B', label: 'B', min: 0.05, max: 1, step: 0.05, unit: 'T', fmt: v => v.toFixed(2) + ' T' },
      { type: 'range', key: 'l', label: 'Rod length ℓ', min: 0.05, max: 0.3, step: 0.01, fmt: v => (v * 100).toFixed(0) + ' cm' },
      { type: 'range', key: 'u', label: 'Speed u', min: 0, max: 20, step: 0.5, fmt: v => v.toFixed(1) + ' m/s' },
      { type: 'range', key: 'R', label: 'Resistance R', min: 1, max: 50, step: 1, fmt: v => v + ' Ω' },
      { type: 'seg', key: 'Bdir', label: 'B direction', options: [['in', '⊗ into page'], ['out', '⊙ out of page']] },
      ...(window.__app && window.__app.L.state && window.__app.L.state.polls && window.__app.L.state.polls.ex1 && window.__app.L.state.polls.ex1.status === 'revealed'
        ? [{ type: 'button', label: 'Load Exercise 1 values', on: s => Object.assign(s, { B: 0.5, l: 0.1, u: 8, R: 20, Bdir: 'out' }) }] : [])],
    step(s, dt) { s.x += s.u * dt * 0.04; if (s.x > 0.95) s.x = 0.3; },
    draw(g, W, H, s) {
      const r = PH.rod(s), top = H * .2, gap = 60 + s.l * 900, bot = Math.min(H * .85, top + gap), x0 = W * .1, x1 = W * .95, xr = x0 + (x1 - x0) * s.x;
      for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) text(g, s.Bdir === 'in' ? '⊗' : '⊙', x0 + 30 + i * (x1 - x0) / 9, top + 20 + j * (bot - top) / 5, { size: 16, color: 'rgba(74,120,176,.55)', align: 'center' });
      g.strokeStyle = COL.navy; g.lineWidth = 5; g.beginPath(); g.moveTo(x1, top); g.lineTo(x0, top); g.lineTo(x0, bot); g.lineTo(x1, bot); g.stroke();
      g.fillStyle = '#fff'; g.fillRect(x0 - 12, (top + bot) / 2 - 30, 24, 60); g.strokeStyle = COL.navy; g.lineWidth = 2; g.strokeRect(x0 - 12, (top + bot) / 2 - 30, 24, 60); text(g, 'R', x0 - 28, (top + bot) / 2 + 5, { bold: true });
      g.fillStyle = '#9ab3d6'; g.fillRect(xr - 8, top - 14, 16, bot - top + 28);
      // u × B direction: u = +x; B in (−z) → +y (up the page); out (+z) → −y
      const up = s.Bdir === 'in';
      if (s.u > 0) {
        arrow(g, xr + 16, (top + bot) / 2, xr + 16 + 20 + s.u * 4, (top + bot) / 2, COL.navy, 3); text(g, 'u', xr + 22 + s.u * 4, (top + bot) / 2 - 8, { bold: true });
        const ay = up ? -1 : 1; arrow(g, xr, (top + bot) / 2 - ay * 40, xr, (top + bot) / 2 + ay * 40, COL.red, 4); text(g, 'I', xr - 18, (top + bot) / 2, { bold: true, color: COL.red });
        const fl = Math.min(120, 10 + r.F * 3000); arrow(g, xr - 16, bot + 40, xr - 16 - fl, bot + 40, COL.gold, 4); text(g, 'F_m (brakes the rod)', xr - 16 - fl, bot + 60, { color: COL.gold, bold: true, size: 12 });
      }
      text(g, `u × B points ${up ? 'up' : 'down'} the rod`, x0, top - 24, { size: 12, color: '#5a6475' });
    },
    readouts: s => { const r = PH.rod(s), ok = Math.abs(r.Pmech - r.P) <= 1e-9 + 1e-9 * r.P; return [
      ['V<sub>emf</sub> = uBℓ', si(r.V, 'V')], ['I = V/R', si(r.I, 'A')], ['F<sub>m</sub> = IℓB', si(r.F, 'N')], ['P = I²R', si(r.P, 'W')], ['F·u', si(r.Pmech, 'W')], ['Energy balance', ok ? '✓ F·u = I²R' : '✗', ok ? 'good' : 'badv']]; }
  }, o) };

  // 5 ─ DC machine
  E.dcMachine = { mount: (host, o) => make(host, {
    aria: 'Rotating armature coil with commutator and output waveform',
    defaults: { rpm: 30, comm: 'on', th: 0, hist: [] },
    controls: [{ type: 'seg', key: 'comm', label: 'Commutator', options: [['on', 'ON (dc machine)'], ['off', 'OFF (slip rings, ac)']] },
      { type: 'range', key: 'rpm', label: 'Rotation (display)', min: 5, max: 90, step: 1, fmt: v => v + ' rpm' }],
    step(s, dt) { s.th = (s.th + dt * s.rpm / 60 * 2 * PI) % (2 * PI); s.hist.push(s.th); if (s.hist.length > 400) s.hist.shift(); },
    draw(g, W, H, s) {
      const cx = W * .25, cy = H * .45, R = Math.min(W * .18, H * .3);
      g.fillStyle = COL.red; g.fillRect(cx - R - 60, cy - 50, 40, 100); g.fillStyle = '#3f6fb0'; g.fillRect(cx + R + 20, cy - 50, 40, 100);
      text(g, 'N', cx - R - 40, cy + 6, { color: '#fff', bold: true, align: 'center', size: 18 }); text(g, 'S', cx + R + 40, cy + 6, { color: '#fff', bold: true, align: 'center', size: 18 });
      for (let k = -2; k <= 2; k++) arrow(g, cx - R - 18, cy + k * 18, cx + R + 18, cy + k * 18, 'rgba(74,120,176,.35)', 1.2, 6);
      const x = Math.cos(s.th) * R, y = Math.sin(s.th) * R * .35;
      g.strokeStyle = '#b87333'; g.lineWidth = 6; g.beginPath(); g.moveTo(cx - x, cy - 60 - y * 0); g.lineTo(cx - x, cy + 60); g.moveTo(cx + x, cy - 60); g.lineTo(cx + x, cy + 60); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.moveTo(cx - x, cy - 60); g.lineTo(cx + x, cy - 60); g.stroke();
      text(g, 'coil (edge view)', cx, cy + 90, { align: 'center', size: 12, color: '#5a6475' });
      const e = th => Math.sin(th), out = th => s.comm === 'on' ? Math.abs(Math.sin(th)) : Math.sin(th);
      plot(g, { x: W * .5, y: 24, w: W * .47, h: H * .38 }, [{ f: x => e(s.th - (1 - x) * 4 * PI), color: COL.grey, dash: [5, 4] }], { xmin: 0, xmax: 1, ymin: -1.2, ymax: 1.2, ylab: 'emf in the coil' });
      plot(g, { x: W * .5, y: H * .5, w: W * .47, h: H * .38 }, [{ f: x => out(s.th - (1 - x) * 4 * PI), color: COL.red }], { xmin: 0, xmax: 1, ymin: -1.2, ymax: 1.2, ylab: 'terminal voltage', xlab: 'time →' });
    },
    readouts: s => [['Coil emf', (Math.sin(s.th) >= 0 ? '+' : '−') + Math.abs(Math.sin(s.th)).toFixed(2) + ' V<sub>p</sub>'], ['Output', s.comm === 'on' ? 'pulsating dc (never negative)' : 'ac (reverses every half turn)', 'good']]
  }, o) };

  // 6 ─ Example 9.1: three ways
  E.threeWays = { mount: (host, o) => make(host, {
    aria: 'Induced voltage waveforms for Example 9.1 cases a, b and c',
    defaults: { mode: 'c', y: 0.3 },
    controls: [{ type: 'seg', key: 'mode', label: 'Case', options: [['a', '(a) bar fixed, B(t)'], ['b', '(b) bar moves, static B'], ['c', '(c) both']] },
      { type: 'range', key: 'y', label: 'Bar position y (case c)', min: 0, max: 1, step: 0.01, fmt: v => v.toFixed(2) + ' m' }],
    draw(g, W, H, s) {
      const X = PH.ex91, T = 2 * PI / X.w, t0 = s.y / 20;
      if (s.mode === 'a') plot(g, { x: 50, y: 20, w: W - 64, h: H - 60 }, [{ f: t => X.a(t * 1e-6), color: COL.red }], { xmin: 0, xmax: 2 * T * 1e6, ymin: -25, ymax: 25, ylab: 'V (V) = 19.2 sin 10⁶t', xlab: 't (µs)' });
      else if (s.mode === 'b') plot(g, { x: 50, y: 20, w: W - 64, h: H - 60 }, [{ f: () => X.b() * 1e3, color: COL.navy }], { xmin: 0, xmax: 2 * T * 1e6, ymin: -6, ymax: 6, ylab: 'V (mV) = −uBℓ = −4.8 mV', xlab: 't (µs)' });
      else {
        const amp = Math.max(1, 480 * Math.abs(Math.sin(s.y / 2))) * 1.15, h1 = (H - 90) * .62;
        plot(g, { x: 50, y: 20, w: W - 64, h: h1 }, [
          { f: t => X.cTrans(t0 + t * 1e-6, s.y), color: COL.blue, width: 3 },
          { f: t => X.cTrans(t0 + t * 1e-6, s.y) + X.cMot(t0 + t * 1e-6, s.y), color: COL.red, dash: [6, 4] }],
          { xmin: 0, xmax: 2 * T * 1e6, ymin: -amp, ymax: amp, ylab: 'V (V)', legend: [['transformer term', COL.blue], ['total', COL.red]] });
        plot(g, { x: 50, y: 50 + h1, w: W - 64, h: H - 90 - h1 }, [{ f: t => X.cMot(t0 + t * 1e-6, s.y) * 1e3, color: COL.gold }], { xmin: 0, xmax: 2 * T * 1e6, ymin: -6, ymax: 6, ylab: 'motional term (mV): own axis', xlab: 't − t₀ (µs)' });
      }
    },
    readouts: s => s.mode === 'a' ? [['Amplitude', '19.2 V'], ['Mechanism', 'transformer only']] : s.mode === 'b' ? [['V<sub>emf</sub>', '−4.8 mV'], ['Mechanism', 'motional only']]
      : [['Transformer amplitude', fmt(480 * Math.abs(Math.sin(s.y / 2))) + ' V'], ['Motional amplitude', '4.8 mV'], ['Simplified form', '+480 sin(10⁶t − y/2) sin(y/2) V', 'good']]
  }, o) };

  // 7 ─ Rotating loop (Example 9.2, Q2)
  E.rotLoop = { mount: (host, o) => make(host, {
    aria: 'Rectangular loop rotating in a magnetic field and its induced voltage',
    defaults: { tv: 'static', slow: 50, t: 0 },
    controls: [{ type: 'seg', key: 'tv', label: 'Magnetic field', options: [['static', 'B = 50 aₓ mWb/m² (static)'], ['tv', 'B = 50 sin ωt aₓ (time-varying)']] },
      { type: 'range', key: 'slow', label: 'Slow motion', min: 10, max: 200, step: 5, fmt: v => v + '× slower' }],
    step(s, dt) { s.t = (s.t + dt / s.slow) % 0.04; },
    draw(g, W, H, s) {
      const p = { timeVarying: s.tv === 'tv' }, w = 100 * PI, th = w * s.t;
      const cx = W * .22, cy = H * .5, R = Math.min(W * .16, H * .3);
      const Bv = s.tv === 'tv' ? Math.sin(th) : 1;
      for (let k = -3; k <= 3; k++) arrow(g, cx - R * 1.5, cy + k * 22, cx - R * 1.5 + Bv * R * 3, cy + k * 22, `rgba(74,120,176,${.25 + .45 * Math.abs(Bv)})`, 1.4, 7);
      const ex = Math.cos(th) * R * .9; // projection of loop width
      g.fillStyle = 'rgba(184,115,51,.15)'; g.strokeStyle = '#b87333'; g.lineWidth = 4; g.beginPath(); g.rect(cx - Math.abs(ex) / 2 - 2, cy - R * .7, Math.abs(ex) + 4, R * 1.4); g.fill(); g.stroke();
      text(g, 'loop (side view)', cx, cy + R + 16, { align: 'center', size: 12, color: '#5a6475' });
      const f = t => PH.rotLoop(p, t);
      const amp = 0.019 * 1.2e3;
      const b = { x: W * .45, y: 20, w: W * .52, h: H - 60 };
      plot(g, b, [{ f: t => f(t * 1e-3).V * 1e3, color: COL.red, width: 3 },
        ...(s.tv === 'tv' ? [{ f: t => f(t * 1e-3).trans * 1e3, color: COL.blue, dash: [5, 4] }, { f: t => f(t * 1e-3).mot * 1e3, color: COL.gold, dash: [2, 3] }] : [])],
        { xmin: 0, xmax: 40, ymin: -amp, ymax: amp, ylab: 'V_emf (mV)', xlab: 't (ms)', cursor: s.t * 1e3, legend: s.tv === 'tv' ? [['total', COL.red], ['transformer', COL.blue], ['motional', COL.gold]] : [['motional only', COL.red]] });
    },
    readouts: s => { const p = { timeVarying: s.tv === 'tv' }; const a = PH.rotLoop(p, 1e-3), b = PH.rotLoop(p, 3e-3), n = PH.rotLoop(p, s.t);
      return [['V<sub>emf</sub>(1 ms)', fmt(a.V * 1e3, 4) + ' mV', s.tv === 'static' ? 'good' : ''], ['i(3 ms)', fmt(b.i, 4) + ' A', s.tv === 'static' ? 'good' : ''], ['Now: transformer', fmt(n.trans * 1e3) + ' mV'], ['Now: motional', fmt(n.mot * 1e3) + ' mV']]; }
  }, o) };

  // 8 ─ Transformer
  E.transformer = { mount: (host, o) => make(host, {
    aria: 'Transformer with primary and secondary coils',
    defaults: { N1: 500, N2: 300, V1: 120, f: 60, A: 4 },
    controls: [
      { type: 'range', key: 'N1', label: 'Primary turns N₁', min: 50, max: 1000, step: 10, fmt: v => String(v) },
      { type: 'range', key: 'N2', label: 'Secondary turns N₂', min: 50, max: 1000, step: 10, fmt: v => String(v) },
      { type: 'range', key: 'V1', label: 'Primary voltage V₁', min: 10, max: 240, step: 5, fmt: v => v + ' V' },
      { type: 'range', key: 'f', label: 'Frequency', min: 10, max: 400, step: 5, fmt: v => v + ' Hz' },
      { type: 'range', key: 'A', label: 'Core area', min: 1, max: 20, step: 0.5, fmt: v => v + ' cm²' }],
    draw(g, W, H, s, time) {
      const cx = W * .3, cy = H * .5, w = Math.min(W * .4, 300), h = Math.min(H * .6, 260), t = 8 + s.A * 1.5;
      g.fillStyle = '#c9ced6'; g.fillRect(cx - w / 2, cy - h / 2, w, h); g.fillStyle = '#fbfcfe'; g.fillRect(cx - w / 2 + t, cy - h / 2 + t, w - 2 * t, h - 2 * t);
      const turns = (n, x) => { const k = Math.max(3, Math.round(n / 50)); g.strokeStyle = '#b87333'; g.lineWidth = 2.5; for (let i = 0; i < k; i++) { const y = cy - h / 2 + 20 + i * (h - 40) / k; g.beginPath(); g.ellipse(x, y, t / 2 + 8, 4, 0, 0, 2 * PI); g.stroke(); } };
      turns(s.N1, cx - w / 2 + t / 2); turns(s.N2, cx + w / 2 - t / 2);
      text(g, 'N₁ = ' + s.N1, cx - w / 2 - 6, cy + h / 2 + 22, { size: 13, bold: true }); text(g, 'N₂ = ' + s.N2, cx + w / 2 - 50, cy + h / 2 + 22, { size: 13, bold: true });
      const r = PH.transformer({ ...s, A: s.A * 1e-4 }), vm = 240 * Math.SQRT2 * 1.2;
      plot(g, { x: W * .58, y: 20, w: W * .4, h: H - 60 }, [{ f: x => s.V1 * Math.SQRT2 * Math.sin(2 * PI * x * 2), color: COL.navy, width: 2.5 }, { f: x => r.V2 * Math.SQRT2 * Math.sin(2 * PI * x * 2), color: COL.red, width: 2.5 }],
        { xmin: 0, xmax: 1, ymin: -vm, ymax: vm, ylab: 'v(t)', xlab: 'two cycles', legend: [['v₁', COL.navy], ['v₂', COL.red]] });
    },
    readouts: s => { const r = PH.transformer({ ...s, A: s.A * 1e-4 }); return [['V₂ = V₁ N₂/N₁', fmt(r.V2) + ' V', 'good'], ['V₂/V₁', fmt(r.ratio)], ['Peak core flux', si(r.phiPk, 'Wb')], ['Peak flux density', si(r.BPk, 'T')], ['Area or f in V₂?', 'No: they cancel']]; },
    animate: false
  }, o) };

  // 9 ─ Closed vs split coil
  E.splitCoil = { mount: (host, o) => make(host, {
    aria: 'Closed and split coils in a decreasing magnetic field',
    defaults: { gap: 'open', dBdt: 2, A: 50, R: 0.5 },
    controls: [{ type: 'seg', key: 'gap', label: 'Coil 2', options: [['open', 'Split (gap open)'], ['closed', 'Closed']] },
      { type: 'range', key: 'dBdt', label: 'Rate of decrease |dB/dt|', min: 0.1, max: 5, step: 0.1, fmt: v => v.toFixed(1) + ' T/s' },
      { type: 'range', key: 'A', label: 'Coil area', min: 10, max: 200, step: 5, fmt: v => v + ' cm²' },
      { type: 'range', key: 'R', label: 'Coil resistance', min: 0.1, max: 5, step: 0.1, fmt: v => v.toFixed(1) + ' Ω' }],
    draw(g, W, H, s, time) {
      for (let k = 0; k < 6; k++) arrow(g, 20, 40 + k * (H - 80) / 5, W - 20, 40 + k * (H - 80) / 5, 'rgba(74,120,176,.4)', 1.4, 8);
      const emf = s.dBdt * s.A * 1e-4, ring = (x, open, I) => {
        g.strokeStyle = COL.blue; g.lineWidth = 5; g.beginPath(); open ? g.ellipse(x, H / 2, 50, 110, 0, -PI / 2 + .25, 3 * PI / 2 - .25) : g.ellipse(x, H / 2, 50, 110, 0, 0, 2 * PI); g.stroke();
        if (open) { text(g, `${fmt(emf * 1e3)} mV`, x + 30, H / 2 - 120, { color: COL.red, bold: true, size: 13 }); text(g, '← gap', x + 18, H / 2 - 106, { size: 12, color: COL.red }); }
        if (I > 0) { const ph = (time * 2) % 1; for (let i = 0; i < 6; i++) { const a = 2 * PI * (i / 6 + ph * .1); g.fillStyle = COL.gold; g.beginPath(); g.arc(x + 50 * Math.cos(a), H / 2 + 110 * Math.sin(a), 5, 0, 2 * PI); g.fill(); } }
      };
      ring(W * .33, false, 1); ring(W * .66, s.gap === 'open', s.gap === 'open' ? 0 : 1);
      text(g, '1 · closed', W * .33, H - 14, { align: 'center', bold: true }); text(g, '2 · ' + (s.gap === 'open' ? 'split' : 'closed'), W * .66, H - 14, { align: 'center', bold: true });
      text(g, 'B decreasing', W - 24, 30, { align: 'right', size: 12, color: '#5a6475' });
    },
    readouts: s => { const emf = s.dBdt * s.A * 1e-4, I = emf / s.R, open = s.gap === 'open'; return [
      ['emf, coil 1', si(emf, 'V')], ['emf, coil 2', si(emf, 'V'), 'good'], ['Current 1 / 2', si(I, 'A') + ' / ' + (open ? '0' : si(I, 'A'))], ['Heating I²R 1 / 2', si(I * I * s.R, 'W') + ' / ' + (open ? '0' : si(I * I * s.R, 'W')), open ? 'badv' : '']]; }
  }, o) };

  // 10 ─ Displacement current in a capacitor
  E.capacitor = { mount: (host, o) => make(host, {
    aria: 'Parallel-plate capacitor with conduction and displacement currents',
    defaults: { S: 5, d: 3, er: 2, V0: 50, lw: 3, t: 0 },
    controls: [
      { type: 'range', key: 'S', label: 'Plate area S', min: 1, max: 50, step: 1, fmt: v => v + ' cm²' },
      { type: 'range', key: 'd', label: 'Separation d', min: 0.5, max: 10, step: 0.5, fmt: v => v + ' mm' },
      { type: 'range', key: 'er', label: 'Relative permittivity εᵣ', min: 1, max: 10, step: 0.5, fmt: v => String(v) },
      { type: 'range', key: 'V0', label: 'Amplitude V₀', min: 5, max: 100, step: 5, fmt: v => v + ' V' },
      { type: 'range', key: 'lw', label: 'Angular frequency ω', min: 1, max: 7, step: 0.1, fmt: v => '10^' + v.toFixed(1) + ' rad/s' },
      { type: 'html', html: 'ε₀ = 10⁻⁹/36π F/m, as on the slide.' }],
    step(s, dt) { s.t += dt; },
    draw(g, W, H, s) {
      const w = Math.pow(10, s.lw), r = PH.capacitor({ S: s.S * 1e-4, d: s.d * 1e-3, er: s.er, V0: s.V0, w }), ph = s.t * 2 * PI * 0.4;
      const v = Math.sin(ph), i = Math.cos(ph);
      const cx = W * .28, cy = H * .5, gap = 20 + s.d * 8, pw = 40 + Math.sqrt(s.S) * 18;
      g.fillStyle = COL.navy; g.fillRect(cx - gap / 2 - 8, cy - pw / 2, 8, pw); g.fillRect(cx + gap / 2, cy - pw / 2, 8, pw);
      g.strokeStyle = COL.navy; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - gap / 2 - 8, cy); g.lineTo(cx - gap / 2 - 120, cy); g.moveTo(cx + gap / 2 + 8, cy); g.lineTo(cx + gap / 2 + 120, cy); g.stroke();
      const n = 5; for (let k = 0; k < n; k++) { const y = cy - pw / 2 + (k + .5) * pw / n; if (Math.abs(v) > .05) arrow(g, v > 0 ? cx - gap / 2 + 2 : cx + gap / 2 - 2, y, v > 0 ? cx + gap / 2 - 2 : cx - gap / 2 + 2, y, `rgba(74,120,176,${Math.abs(v)})`, 1.5, 5); }
      const L = 30 + 40 * Math.abs(i);
      if (Math.abs(i) > .05) { const d = i > 0 ? 1 : -1; arrow(g, cx - gap / 2 - 100, cy - 16, cx - gap / 2 - 100 + d * L, cy - 16, COL.red, 3.5); arrow(g, cx + gap / 2 + 40, cy - 16, cx + gap / 2 + 40 + d * L, cy - 16, COL.red, 3.5);
        g.setLineDash([5, 4]); arrow(g, cx - d * 14, cy + pw / 2 + 22, cx + d * 14, cy + pw / 2 + 22, COL.gold, 3); g.setLineDash([]); }
      text(g, 'I_c (wire)', cx - gap / 2 - 110, cy - 30, { color: COL.red, bold: true, size: 12 }); text(g, 'I_d (between plates)', cx, cy + pw / 2 + 46, { color: COL.gold, bold: true, size: 12, align: 'center' });
      plot(g, { x: W * .55, y: 24, w: W * .42, h: H - 64 }, [{ f: x => Math.sin(2 * PI * x), color: COL.navy, width: 2.5 }, { f: x => Math.cos(2 * PI * x), color: COL.red, width: 2.5 }],
        { xmin: 0, xmax: 1.5, ymin: -1.3, ymax: 1.3, ylab: 'normalised', xlab: 'one and a half cycles', cursor: (ph / (2 * PI)) % 1.5, legend: [['v(t)', COL.navy], ['i_c = i_d (leads by 90°)', COL.red]] });
    },
    readouts: s => { const w = Math.pow(10, s.lw), r = PH.capacitor({ S: s.S * 1e-4, d: s.d * 1e-3, er: s.er, V0: s.V0, w }); return [['C = εS/d', si(r.C, 'F')], ['I<sub>d</sub> amplitude = CωV₀', si(r.Id, 'A'), 'good'], ['I<sub>c</sub> amplitude', si(r.Ic, 'A'), 'good'], ['J<sub>d</sub> amplitude', si(r.Jd, 'A/m²')]]; }
  }, o) };

  // 11 ─ σ/ωε versus frequency
  const MATS = { seawater: ['Seawater', 4, 81], copper: ['Copper', 5.8e7, 1], wetsoil: ['Wet soil', 1e-2, 10], drysoil: ['Dry soil', 1e-4, 3], water: ['Distilled water', 2e-4, 80], glass: ['Glass', 1e-12, 5] };
  const MCOL = { seawater: COL.blue, copper: '#b87333', wetsoil: '#6b8e23', drysoil: '#a08060', water: '#2aa3c6', glass: '#7a5cb0' };
  E.lossTangent = { mount: (host, o) => make(host, {
    animate: false, aria: 'Ratio of conduction to displacement current versus frequency',
    defaults: { mat: 'seawater', lf: 7 },
    controls: [{ type: 'seg', key: 'mat', label: 'Material', options: Object.entries(MATS).map(([k, v]) => [k, v[0]]) },
      { type: 'range', key: 'lf', label: 'Frequency', min: 0, max: 11, step: 0.05, fmt: v => si(Math.pow(10, v), 'Hz') },
      { type: 'html', html: 'Above the line: mainly a conductor. Below: mainly a dielectric.' }],
    draw(g, W, H, s) {
      const b = { x: 60, y: 20, w: W - 80, h: H - 60 }, ymin = -6, ymax = 20;
      const p = plot(g, b, Object.keys(MATS).map(k => ({ f: lf => Math.log10(PH.lossRatio(MATS[k][1], MATS[k][2], Math.pow(10, lf))), color: MCOL[k], width: k === s.mat ? 4 : 1.5, dash: k === s.mat ? [] : [4, 4] })),
        { xmin: 0, xmax: 11, ymin, ymax, ylab: 'log₁₀(σ/ωε)', xlab: 'log₁₀ f (Hz)', cursor: s.lf });
      g.strokeStyle = COL.ink; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(b.x, p.Y(0)); g.lineTo(b.x + b.w, p.Y(0)); g.stroke(); g.setLineDash([]);
      text(g, 'σ/ωε = 1', b.x + b.w - 4, p.Y(0) - 6, { align: 'right', size: 11 });
      if (s.mat === 'seawater') { const x = p.X(7), y = p.Y(Math.log10(88.77)); g.fillStyle = COL.red; g.beginPath(); g.arc(x, y, 6, 0, 2 * PI); g.fill(); text(g, 'Q4: 10 MHz → 88.8', x + 10, y - 8, { bold: true, color: COL.red, size: 12 }); }
      for (let k = 0; k <= 11; k += 1) text(g, String(k), p.X(k), b.y + b.h + 14, { align: 'center', size: 10, color: '#5a6475' });
      Object.keys(MATS).forEach((k, i) => { g.fillStyle = MCOL[k]; g.fillRect(b.x + 10, b.y + b.h - 16 - i * 15, 14, 4); text(g, MATS[k][0], b.x + 30, b.y + b.h - 11 - i * 15, { size: 11, bold: k === s.mat }); });
    },
    readouts: s => { const m = MATS[s.mat], f = Math.pow(10, s.lf), r = PH.lossRatio(m[1], m[2], f), fc = PH.crossover(m[1], m[2]); return [['σ, εᵣ', `${fmt(m[1])} S/m, ${m[2]}`], ['σ/ωε at ' + si(f, 'Hz'), fmt(r), r > 1 ? '' : 'good'], ['Behaves as', r > 10 ? 'conductor' : r < 0.1 ? 'dielectric' : 'in between'], ['Crossover frequency', si(fc, 'Hz')]]; }
  }, o) };

  // 12 ─ EM wave: remove a term
  E.emWave = { mount: (host, o) => make(host, {
    aria: 'Electromagnetic wave with E and H fields; toggles remove the displacement or Faraday term',
    defaults: { far: 'on', amp: 'on', k: 2, A: 1, front: 0, t: 0 },
    controls: [{ type: 'seg', key: 'far', label: 'Faraday: ∇×E = −∂B/∂t', options: [['on', 'keep −∂B/∂t'], ['off', 'remove it']] },
      { type: 'seg', key: 'amp', label: 'Ampère–Maxwell: ∇×H = J + ∂D/∂t', options: [['on', 'keep ∂D/∂t'], ['off', 'remove it']] },
      { type: 'range', key: 'k', label: 'Frequency (display)', min: 1, max: 4, step: 0.1, fmt: v => v.toFixed(1) + '×' }],
    step(s, dt) {
      s.t += dt; const both = s.far === 'on' && s.amp === 'on';
      if (both) { s.A = Math.min(1, s.A + dt * 0.8); s.front = Math.min(1.2, s.front + dt * 0.35); }
      else { s.A = Math.max(0, s.A - dt * 0.9); if (s.A === 0) s.front = 0; }
    },
    draw(g, W, H, s) {
      const ox = 60, oy = H * .5, len = W - 100, sk = 0.45;
      g.strokeStyle = COL.grey; g.lineWidth = 1; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + len, oy); g.stroke(); text(g, 'x (propagation)', ox + len, oy + 18, { align: 'right', size: 11 });
      const n = 160; const fieldE = [], fieldH = [];
      for (let i = 0; i <= n; i++) {
        const u = i / n, x = ox + u * len, env = u <= s.front ? s.A : 0;
        const val = env * Math.sin(2 * PI * (s.k * u * 2 - s.t * s.k * 0.6));
        fieldE.push([x, oy - val * H * .3]); fieldH.push([x - val * 60 * sk, oy + val * 60 * sk * .6]);
      }
      const drawF = (pts, c) => { g.strokeStyle = c; g.lineWidth = 2.5; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); for (let i = 0; i < pts.length; i += 8) { g.globalAlpha = .35; g.beginPath(); g.moveTo(ox + i / n * len, oy); g.lineTo(pts[i][0], pts[i][1]); g.stroke(); g.globalAlpha = 1; } };
      drawF(fieldH, COL.gold); drawF(fieldE, COL.blue);
      text(g, 'E', ox + 6, oy - H * .3, { bold: true, color: COL.blue, size: 16 }); text(g, 'H', ox - 30, oy + 40, { bold: true, color: COL.gold, size: 16 });
      g.fillStyle = COL.red; g.beginPath(); g.arc(ox, oy, 8, 0, 2 * PI); g.fill(); text(g, 'source', ox, oy + 26, { align: 'center', size: 11 });
      if (s.far !== 'on' || s.amp !== 'on') text(g, s.far !== 'on' ? 'Without −∂B/∂t, a changing H cannot regenerate E: the wave dies.' : 'Without ∂D/∂t, a changing E cannot regenerate H: the wave dies.', W / 2, 26, { align: 'center', bold: true, color: COL.red, size: 14 });
    },
    readouts: s => [['Wave', s.far === 'on' && s.amp === 'on' ? 'propagates' : 'cannot sustain itself', s.far === 'on' && s.amp === 'on' ? 'good' : 'badv'], ['E ⊥ H', 'yes, in phase'], ['Speed (free space)', 'c = 1/√(μ₀ε₀)']]
  }, o) };

  // 13 ─ Retarded potential
  E.retarded = { mount: (host, o) => make(host, {
    aria: 'Source pulse reaching an observer after a delay',
    defaults: { R: 6, er: 1, t: 0 },
    controls: [{ type: 'range', key: 'R', label: 'Distance R', min: 1, max: 12, step: 0.5, fmt: v => v + ' m' },
      { type: 'range', key: 'er', label: 'Medium εᵣ (μᵣ = 1)', min: 1, max: 81, step: 1, fmt: v => String(v) }],
    step(s, dt) { s.t = (s.t + dt) % 4; },
    draw(g, W, H, s) {
      const sx = 60, sy = H * .4, scale = (W - 140) / 12, ox = sx + s.R * scale, du = s.t * 3.2 / Math.sqrt(s.er);
      const pulse = s.t < 0.25 ? 1 : 0;
      g.strokeStyle = 'rgba(217,162,27,.8)'; g.lineWidth = 3; g.beginPath(); g.arc(sx, sy, Math.max(0, du * scale), -PI / 2.4, PI / 2.4); g.stroke();
      g.fillStyle = pulse ? COL.red : '#c9ced6'; g.beginPath(); g.arc(sx, sy, 14, 0, 2 * PI); g.fill(); text(g, 'source', sx, sy + 32, { align: 'center', size: 12 });
      const arrived = du >= s.R && du < s.R + 0.8;
      g.fillStyle = arrived ? COL.green : '#c9ced6'; g.beginPath(); g.arc(ox, sy, 14, 0, 2 * PI); g.fill(); text(g, 'observer', ox, sy + 32, { align: 'center', size: 12 });
      arrow(g, sx, sy + 56, ox, sy + 56, COL.grey, 1.5, 7); text(g, 'R = ' + s.R + ' m', (sx + ox) / 2, sy + 72, { align: 'center', size: 12 });
      const d = PH.retardDelay(s.R, s.er);
      const dns = d * 1e9, xmax = Math.max(60, 20 + dns * 1.25);
      plot(g, { x: 60, y: H * .68, w: W - 80, h: H * .26 }, [{ f: t => Math.exp(-((t - 10) ** 2) / 8), color: COL.red, width: 2.5 }, { f: t => Math.exp(-((t - 10 - dns) ** 2) / 8), color: COL.green, width: 2.5 }],
        { xmin: 0, xmax, ymin: -0.1, ymax: 1.2, ylab: 'source (red) · observer (green)', xlab: 't (ns)' });
    },
    readouts: s => [['u = 1/√(με)', si(3e8 / Math.sqrt(s.er), 'm/s')], ['Delay R/u', si(PH.retardDelay(s.R, s.er), 's'), 'good'], ['Retarded time', 't′ = t − R/u']]
  }, o) };

  // 14 ─ Rotating phasor
  E.phasor = { mount: (host, o) => make(host, {
    aria: 'Rotating phasor and its projection as a cosine',
    defaults: { A: 1, phi: 30, sp: 0.5, op: 0, t: 0 },
    controls: [{ type: 'range', key: 'A', label: 'Amplitude', min: 0.2, max: 1, step: 0.05, fmt: v => v.toFixed(2) },
      { type: 'range', key: 'phi', label: 'Phase φ', min: -180, max: 180, step: 5, fmt: v => v + '°' },
      { type: 'range', key: 'sp', label: 'ω (display)', min: 0.1, max: 1.5, step: 0.05, fmt: v => v.toFixed(2) + ' rev/s' },
      { type: 'button', label: '× jω (differentiate)', on: s => { s.op = Math.min(2, s.op + 1); } },
      { type: 'button', label: '÷ jω (integrate)', on: s => { s.op = Math.max(-2, s.op - 1); } }],
    step(s, dt) { s.t += dt; },
    draw(g, W, H, s) {
      const wv = 2 * PI * s.sp, ang = wv * s.t + s.phi * PI / 180, cx = W * .22, cy = H * .5, R = Math.min(W * .18, H * .38);
      g.strokeStyle = COL.light; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, R, 0, 2 * PI); g.stroke();
      g.beginPath(); g.moveTo(cx - R - 10, cy); g.lineTo(cx + R + 10, cy); g.moveTo(cx, cy - R - 10); g.lineTo(cx, cy + R + 10); g.stroke();
      text(g, 'Re', cx + R + 12, cy + 4, { size: 11 }); text(g, 'Im', cx + 4, cy - R - 12, { size: 11 });
      arrow(g, cx, cy, cx + R * s.A * Math.cos(ang), cy - R * s.A * Math.sin(ang), COL.blue, 3.5);
      const k = Math.pow(1.6, s.op), a2 = ang + s.op * PI / 2;
      if (s.op) arrow(g, cx, cy, cx + R * Math.min(1, s.A * k) * Math.cos(a2), cy - R * Math.min(1, s.A * k) * Math.sin(a2), COL.gold, 3.5);
      g.setLineDash([3, 3]); g.strokeStyle = COL.blue; g.beginPath(); g.moveTo(cx + R * s.A * Math.cos(ang), cy - R * s.A * Math.sin(ang)); g.lineTo(cx + R * s.A * Math.cos(ang), cy); g.stroke(); g.setLineDash([]);
      const b = { x: W * .46, y: 24, w: W * .51, h: H - 64 };
      plot(g, b, [{ f: x => s.A * Math.cos(wv * (s.t - x) + s.phi * PI / 180), color: COL.blue, width: 3 },
        ...(s.op ? [{ f: x => Math.min(1, s.A * k) * Math.cos(wv * (s.t - x) + s.phi * PI / 180 + s.op * PI / 2), color: COL.gold, width: 3 }] : [])],
        { xmin: 0, xmax: 2 / s.sp, ymin: -1.1, ymax: 1.1, ylab: 'Re{A e^{jωt}}', xlab: '← earlier time', legend: s.op ? [['A(t)', COL.blue], [s.op > 0 ? (s.op === 1 ? 'dA/dt' : 'd²A/dt²') : (s.op === -1 ? '∫A dt' : '∬A dt'), COL.gold]] : [['A(t)', COL.blue]] });
    },
    readouts: s => { const p = s.phi * PI / 180; return [['Phasor (polar)', `${s.A.toFixed(2)} ∠ ${s.phi}°`], ['Phasor (rect.)', `${(s.A * Math.cos(p)).toFixed(2)} ${Math.sin(p) < 0 ? '−' : '+'} j${Math.abs(s.A * Math.sin(p)).toFixed(2)}`], ['Operation', s.op === 0 ? 'none' : (s.op > 0 ? `(jω)^${s.op}: +${90 * s.op}°` : `(jω)^${s.op}: ${90 * s.op}°`), s.op ? 'good' : '']]; }
  }, o) };

  // 15 ─ Q7 conventions
  E.phasorConv = { mount: (host, o) => make(host, {
    aria: 'Same phasor under different conventions showing direction of travel',
    defaults: { rep: 'B', t: 0 },
    controls: [{ type: 'seg', key: 'rep', label: 'Representation of E for E<sub>s</sub> = 10e<sup>j4x</sup> a<sub>y</sub>', options: [['A', 'A · 10cos(ωt + j4x)'], ['B', 'B · Re(E<sub>s</sub>e<sup>jωt</sup>)'], ['C', 'C · Re(E<sub>s</sub>e<sup>−jωt</sup>)'], ['D', 'D · Im(E<sub>s</sub>e<sup>jωt</sup>)']] }],
    step(s, dt) { s.t += dt; },
    draw(g, W, H, s) {
      const b = { x: 50, y: 30, w: W - 70, h: H - 80 }, wt = s.t * 2;
      if (s.rep === 'A') { plot(g, b, [], { xmin: 0, xmax: 3, ymin: -12, ymax: 12, xlab: 'x (m)' }); text(g, 'j inside the cosine: not a real field. Nothing to plot.', W / 2, H / 2, { align: 'center', bold: true, color: COL.red, size: 16 }); return; }
      const f = { B: x => 10 * Math.cos(wt + 4 * x), C: x => 10 * Math.cos(wt - 4 * x), D: x => 10 * Math.sin(wt + 4 * x) }[s.rep];
      plot(g, b, [{ f, color: COL.blue, width: 3 }, { f: x => 10 * Math.cos(wt + 4 * x), color: 'rgba(46,125,79,.35)', dash: [5, 4] }], { xmin: 0, xmax: 3, ymin: -12, ymax: 12, ylab: 'E_y (V/m)', xlab: 'x (m)', legend: [['this representation', COL.blue], ['course convention (B)', 'rgba(46,125,79,.6)']] });
      const dir = s.rep === 'C' ? 1 : -1; arrow(g, W / 2 - dir * 60, H - 24, W / 2 + dir * 60, H - 24, COL.red, 4, 12);
      text(g, dir > 0 ? 'travels towards +x' : 'travels towards −x', W / 2, H - 34, { align: 'center', bold: true, color: COL.red, size: 13 });
    },
    readouts: s => ({ A: [['Real field?', 'No', 'badv'], ['Verdict', 'Not a representation (answer)']],
      B: [['E(x,t)', '10 cos(ωt + 4x) a<sub>y</sub>'], ['Travels', '−x direction'], ['Verdict', 'Our convention', 'good']],
      C: [['E(x,t)', '10 cos(ωt − 4x) a<sub>y</sub>'], ['Travels', '+x direction', 'badv'], ['Verdict', 'Mixed conventions: a different wave']],
      D: [['E(x,t)', '10 sin(ωt + 4x) a<sub>y</sub>'], ['Travels', '−x direction'], ['Verdict', 'Sine reference: same wave, 90° time shift']] })[s.rep]
  }, o) };

  window.EXPERIMENTS = E;
})();
