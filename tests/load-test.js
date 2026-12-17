// Load test: 60 concurrent student clients voting on all 7 polls and 3 numeric exercises.
//
//   node tests/load-test.js                 → in-process mock of the Realtime Database that applies the
//                                             same checks as database.rules.json (fast, no network)
//   node tests/load-test.js --firebase      → your real Firebase project (reads config.js); needs
//                                             `npm i firebase@10` and Anonymous sign-in enabled
//   options: --clients 60  --seed 7
//
// Each client: joins, votes, sometimes changes its vote, sometimes "reconnects" (same uid, resends),
// sometimes tries to vote after the poll closes (must be rejected). The test then checks that the
// tally equals each client's last accepted vote: no double counting, nothing lost.
'use strict';
const TALLY = require('../js/tally.js');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const CLIENTS = +opt('clients', 60), FIREBASE = args.includes('--firebase');
let seed = +opt('seed', 7); const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ───────── mock Realtime Database with the rules of database.rules.json ─────────
function mockBackend() {
  const db = {};
  const get = p => p.split('/').filter(Boolean).reduce((o, k) => (o == null ? null : o[k] ?? null), db);
  const put = (p, v) => { const ks = p.split('/').filter(Boolean); let o = db; ks.slice(0, -1).forEach(k => { o[k] = o[k] && typeof o[k] === 'object' ? o[k] : {}; o = o[k]; }); if (v == null) delete o[ks.at(-1)]; else o[ks.at(-1)] = v; };
  function allowed(uid, path, val) {          // mirrors database.rules.json
    let m;
    if ((m = path.match(/^priv\/(\w+)\/pinHash$/))) return get(path) == null && typeof val === 'string' && val.length === 64;
    if ((m = path.match(/^priv\/(\w+)\/owners\/([^/]+)$/))) return m[2] === uid && val === get(`priv/${m[1]}/pinHash`);
    if ((m = path.match(/^sessions\/(\w+)\/(meta|state)(\/.*)?$/))) return get(`priv/${m[1]}/owners/${uid}`) != null;
    if ((m = path.match(/^sessions\/(\w+)\/(joined|online)\/([^/]+)$/))) return m[3] === uid;
    if ((m = path.match(/^sessions\/(\w+)\/votes\/(\w+)$/))) return get(`priv/${m[1]}/owners/${uid}`) != null;
    if ((m = path.match(/^sessions\/(\w+)\/votes\/(\w+)\/(r\d+)\/([^/]+)(\/.*)?$/))) {
      const st = get(`sessions/${m[1]}/state/polls/${m[2]}`) || {};
      return m[4] === uid && st.status === 'open' && st.round === m[3];
    }
    return false;
  }
  let writes = 0, rejected = 0;
  return {
    stats: () => ({ writes, rejected }), read: get,
    client(uid) {
      return {
        uid,
        async set(path, val) { await sleep(rnd() * 25); writes++; if (!allowed(uid, path, val)) { rejected++; throw new Error('PERMISSION_DENIED'); } put(path, val); },
        async update(path, obj) { await sleep(rnd() * 25); writes++; for (const k in obj) if (!allowed(uid, path + '/' + k, obj[k])) { rejected++; throw new Error('PERMISSION_DENIED'); } for (const k in obj) put(path + '/' + k, obj[k]); },
        async get(path) { return get(path); }
      };
    }
  };
}

// ───────── real Firebase backend ─────────
async function firebaseBackend() {
  const fs = require('fs'), vm = require('vm');
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(__dirname + '/../config.js', 'utf8'), ctx);
  const cfg = ctx.window.APP_CONFIG.firebase;
  const { initializeApp } = require('firebase/app');
  const { getAuth, signInAnonymously } = require('firebase/auth');
  const { getDatabase, ref, set, update, get } = require('firebase/database');
  let n = 0;
  return {
    stats: () => ({}),
    async client() {
      const app = initializeApp(cfg, 'load-' + (n++)); const cred = await signInAnonymously(getAuth(app)); const db = getDatabase(app);
      return { uid: cred.user.uid, set: (p, v) => set(ref(db, p), v), update: (p, v) => update(ref(db, p), v), get: p => get(ref(db, p)).then(s => s.val()) };
    }
  };
}

const POLLS = [['q1', 'B'], ['q2', 'D'], ['q3', 'A'], ['q4', 'C'], ['q5', 'B'], ['q6', 'D'], ['q7', 'A']];
const NUMERIC = [['ex1', [{ id: 'a', answer: 0.4 }, { id: 'b', answer: 20 }, { id: 'c', answer: 1 }, { id: 'd', answer: 8 }]], ['ex2', [{ id: 'a', answer: 72 }]], ['ex3', [{ id: 'a', answer: 53.1 }, { id: 'b', answer: 1.5 }]]];

(async () => {
  const be = FIREBASE ? await firebaseBackend() : mockBackend();
  const mk = async uid => (FIREBASE ? be.client() : be.client(uid));
  const crypto = require('crypto');
  const code = 'LT' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const pres = await mk('presenter');
  const hash = crypto.createHash('sha256').update(code + ':loadtest-pin').digest('hex');
  await pres.set(`priv/${code}/pinHash`, hash); await pres.set(`priv/${code}/owners/${pres.uid}`, hash);
  await pres.set(`sessions/${code}/meta`, { created: Date.now() }); await pres.set(`sessions/${code}/state`, { slide: 0, step: 0, maxSlide: 0, polls: {} });
  const studs = []; for (let i = 0; i < CLIENTS; i++) studs.push(await mk('student-' + i));
  await Promise.all(studs.map(s => s.set(`sessions/${code}/joined/${s.uid}`, Date.now())));
  let failures = 0;
  const check = (name, ok, detail) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`); if (!ok) failures++; };

  // a student may not control the lecture
  let denied = false; try { await studs[0].set(`sessions/${code}/state/slide`, 5); } catch (e) { denied = true; }
  check('student cannot change the slide', denied);
  denied = false; try { await studs[0].set(`priv/${code}/owners/${studs[0].uid}`, 'x'.repeat(64)); } catch (e) { denied = true; }
  check('wrong PIN hash cannot claim the presenter role', denied);

  const t0 = Date.now();
  for (const [qid, correct] of POLLS) {
    await pres.update(`sessions/${code}/state/polls/${qid}`, { status: 'open', round: 'r1', hist: false });
    const expected = {}; let lateTries = 0, lateRejected = 0;
    await Promise.all(studs.map(async s => {
      const path = `sessions/${code}/votes/${qid}/r1/${s.uid}`;
      if (rnd() < 0.08) return;                                  // abstains
      let v = 'ABCD'[Math.floor(rnd() * 4)];
      await sleep(rnd() * 400); await s.set(path, { v, t: Date.now() }); expected[s.uid] = v;
      if (rnd() < 0.3) { v = 'ABCD'[Math.floor(rnd() * 4)]; await s.set(path, { v, t: Date.now() }); expected[s.uid] = v; }      // changes mind
      if (rnd() < 0.2) { await s.set(path, { v, t: Date.now() }); await s.set(path, { v, t: Date.now() }); }                    // reconnect resend
      if (rnd() < 0.4) await s.update(path, { c: 1 + Math.floor(rnd() * 3) });                                                   // confidence
    }));
    await pres.update(`sessions/${code}/state/polls/${qid}`, { status: 'closed' });
    await Promise.all(studs.slice(0, 10).map(async s => { lateTries++; try { await s.set(`sessions/${code}/votes/${qid}/r1/${s.uid}`, { v: 'A' }); } catch (e) { lateRejected++; } }));
    const stored = await pres.get(`sessions/${code}/votes/${qid}/r1`);
    const tally = TALLY.poll(stored, correct);
    const want = { A: 0, B: 0, C: 0, D: 0 }; Object.values(expected).forEach(v => want[v]++);
    check(`${qid}: ${tally.n} votes from ${Object.keys(expected).length} voters, counts match`, tally.n === Object.keys(expected).length && JSON.stringify(tally.counts) === JSON.stringify(want), JSON.stringify(tally.counts));
    check(`${qid}: votes after close rejected`, lateRejected === lateTries, `${lateRejected}/${lateTries}`);
  }
  // peer-instruction round 2 keeps round 1
  await pres.update(`sessions/${code}/state/polls/q1`, { status: 'open', round: 'r2' });
  await Promise.all(studs.map(s => s.set(`sessions/${code}/votes/q1/r2/${s.uid}`, { v: 'B' })));
  await pres.update(`sessions/${code}/state/polls/q1`, { status: 'closed' });
  const r1 = TALLY.poll(await pres.get(`sessions/${code}/votes/q1/r1`), 'B'), r2 = TALLY.poll(await pres.get(`sessions/${code}/votes/q1/r2`), 'B');
  check('re-vote: round 2 counted separately, round 1 kept', r2.n === CLIENTS && r2.correct === CLIENTS && r1.n > 0, `r1 n=${r1.n}, r2 n=${r2.n}`);
  // numeric exercises
  for (const [id, parts] of NUMERIC) {
    await pres.update(`sessions/${code}/state/polls/${id}`, { status: 'open', round: 'r1' });
    let wantOk = {}; parts.forEach(p => wantOk[p.id] = 0);
    await Promise.all(studs.map(async s => {
      for (const p of parts) {
        const right = rnd() < 0.6, val = right ? p.answer * (1 + (rnd() - 0.5) * 0.02) : p.answer * (rnd() < 0.5 ? 10 : 0.5);
        await sleep(rnd() * 100); await s.update(`sessions/${code}/votes/${id}/r1/${s.uid}`, { ['v/' + p.id]: val, t: Date.now() });
        if (right) wantOk[p.id]++;
      }
    }));
    await pres.update(`sessions/${code}/state/polls/${id}`, { status: 'closed' });
    const t = TALLY.numeric(await pres.get(`sessions/${code}/votes/${id}/r1`), parts, 0.02);
    check(`${id}: ${t.n} submissions, ±2 % counts match`, t.n === CLIENTS && parts.every(p => t.parts[p.id].ok === wantOk[p.id] && t.parts[p.id].n === CLIENTS), parts.map(p => `${p.id}:${t.parts[p.id].ok}`).join(' '));
  }
  console.log(`\n${CLIENTS} clients, ${((Date.now() - t0) / 1000).toFixed(1)} s, backend: ${FIREBASE ? 'Firebase' : 'mock (rules emulated)'} ${JSON.stringify(be.stats())}`);
  console.log(failures ? `${failures} check(s) FAILED` : 'All checks passed');
  process.exit(failures ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
