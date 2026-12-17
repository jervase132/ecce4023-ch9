// tally.js — vote counting shared by the app and the load test (one vote per device per round)
(function (root) {
  'use strict';
  const T = {
    // roundVotes: { uid: { v: 'A'|'B'|'C'|'D', c?: 1..3 } }
    poll(roundVotes, correct) {
      const vals = Object.values(roundVotes || {}).filter(x => x && x.v != null);
      const counts = { A: 0, B: 0, C: 0, D: 0 }, conf = [0, 0, 0, 0];
      vals.forEach(x => { if (counts[x.v] != null) counts[x.v]++; if (x.c >= 1 && x.c <= 3) { conf[x.c]++; conf[0]++; } });
      const n = vals.length;
      return { n, counts, correct: counts[correct] || 0, conf, pct: k => (n ? Math.round(100 * counts[k] / n) : 0) };
    },
    // parts: [{ id, answer }]; roundVotes: { uid: { v: { partId: number } } }
    numeric(roundVotes, parts, tol) {
      const vals = Object.values(roundVotes || {}).filter(x => x && x.v != null);
      const out = {};
      parts.forEach(p => {
        const xs = vals.map(x => x.v && x.v[p.id]).filter(v => typeof v === 'number' && isFinite(v));
        out[p.id] = { xs, n: xs.length, ok: xs.filter(v => Math.abs(v - p.answer) <= tol * Math.abs(p.answer)).length };
      });
      return { n: vals.length, parts: out };
    }
  };
  root.TALLY = T;
  if (typeof module !== 'undefined') module.exports = T;
})(typeof window !== 'undefined' ? window : globalThis);
