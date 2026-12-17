// sync.js — tiny real-time store with two back ends:
//   • Firebase Realtime Database (anonymous auth) when config.js has a real apiKey
//   • DEMO mode: localStorage + BroadcastChannel, syncing tabs of one browser
// API: init() → uid · on(path, cb) → unsubscribe · get · set · update · remove · presence · now()
(function () {
  'use strict';
  const cfg = window.APP_CONFIG || {};
  const qs = new URLSearchParams(location.search);
  const hasFirebase = !!(cfg.firebase && cfg.firebase.apiKey && !/YOUR_/.test(cfg.firebase.apiKey));
  const Store = {
    mode: hasFirebase && qs.get('demo') !== '1' ? 'firebase' : 'demo',
    uid: null, offset: 0, connected: false, _connCbs: new Set(),
    onConnection(cb) { this._connCbs.add(cb); cb(this.connected); return () => this._connCbs.delete(cb); },
    _emitConn(v) { this.connected = v; this._connCbs.forEach(cb => cb(v)); },
    now() { return Date.now() + this.offset; }
  };

  const loadScript = src => new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = res;
    s.onerror = () => rej(new Error('Could not load ' + src)); document.head.appendChild(s);
  });

  // ───────────── Firebase ─────────────
  async function initFirebase() {
    const base = 'https://cdn.jsdelivr.net/npm/firebase@10.14.1/';
    await loadScript(base + 'firebase-app-compat.js');
    await loadScript(base + 'firebase-auth-compat.js');
    await loadScript(base + 'firebase-database-compat.js');
    firebase.initializeApp(cfg.firebase);
    const auth = firebase.auth();
    await auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL); // same uid after reload/sleep → no double votes
    const user = auth.currentUser || (await new Promise(r => { const u = auth.onAuthStateChanged(x => { u(); r(x); }); }));
    Store.uid = user ? user.uid : (await auth.signInAnonymously()).user.uid;
    const db = firebase.database();
    db.ref('.info/serverTimeOffset').on('value', s => { Store.offset = s.val() || 0; });
    db.ref('.info/connected').on('value', s => Store._emitConn(!!s.val()));
    Store.TS = firebase.database.ServerValue.TIMESTAMP;
    Store.on = (path, cb) => {
      const r = db.ref(path), h = s => cb(s.val());
      r.on('value', h, e => console.warn('read denied', path, e.message));
      return () => r.off('value', h);
    };
    Store.get = path => db.ref(path).get().then(s => s.val());
    Store.set = (path, v) => db.ref(path).set(v);
    Store.update = (path, v) => db.ref(path).update(v);
    Store.remove = path => db.ref(path).remove();
    Store.presence = path => {
      const r = db.ref(path);
      db.ref('.info/connected').on('value', s => {
        if (s.val()) r.onDisconnect().remove().then(() => r.set(firebase.database.ServerValue.TIMESTAMP));
      });
    };
  }

  // ───────────── Demo (single browser) ─────────────
  function initDemo() {
    const KEY = 'ecce4023-ch9-demo-db';
    let uid = sessionStorage.getItem('ecce-demo-uid');
    if (!uid) { uid = 'demo-' + Math.random().toString(36).slice(2, 10); sessionStorage.setItem('ecce-demo-uid', uid); }
    Store.uid = uid;
    Store.TS = { '.sv': 'timestamp' };
    const bc = 'BroadcastChannel' in window ? new BroadcastChannel('ecce4023-ch9-demo') : null;
    const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
    const keys = p => String(p).split('/').filter(Boolean);
    const clean = v => {
      if (v && typeof v === 'object') {
        if (v['.sv'] === 'timestamp') return Date.now();
        const o = {}; for (const k in v) { const c = clean(v[k]); if (c !== null && c !== undefined) o[k] = c; }
        return Object.keys(o).length ? o : null;
      }
      return v === undefined ? null : v;
    };
    const getAt = (o, p) => { for (const k of keys(p)) { if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; };
    const setAt = (root, p, v) => {
      const ks = keys(p); let o = root; const trail = [];
      for (let i = 0; i < ks.length - 1; i++) {
        if (typeof o[ks[i]] !== 'object' || o[ks[i]] === null) o[ks[i]] = {};
        trail.push([o, ks[i]]); o = o[ks[i]];
      }
      const last = ks[ks.length - 1];
      if (v === null) delete o[last]; else o[last] = v;
      for (let i = trail.length - 1; i >= 0; i--) { const [par, k] = trail[i]; if (par[k] && !Object.keys(par[k]).length) delete par[k]; }
    };
    let db = read();
    const listeners = new Set();
    const notify = () => listeners.forEach(l => {
      const v = getAt(db, l.path), j = JSON.stringify(v);
      if (j !== l.last) { l.last = j; l.cb(v === null ? null : JSON.parse(j)); }
    });
    const commit = mut => { db = read(); mut(db); localStorage.setItem(KEY, JSON.stringify(db)); if (bc) bc.postMessage('x'); notify(); return Promise.resolve(); };
    const refresh = () => { db = read(); notify(); };
    if (bc) bc.onmessage = refresh;
    window.addEventListener('storage', e => { if (e.key === KEY) refresh(); });
    Store.on = (path, cb) => {
      const l = { path, cb, last: undefined }; listeners.add(l);
      const v = getAt(db, path); l.last = JSON.stringify(v); setTimeout(() => cb(v), 0);
      return () => listeners.delete(l);
    };
    Store.get = path => Promise.resolve(getAt(read(), path));
    Store.set = (path, v) => commit(d => setAt(d, path, clean(v)));
    Store.update = (path, obj) => commit(d => { for (const k in obj) setAt(d, path + '/' + k, clean(obj[k])); });
    Store.remove = path => commit(d => setAt(d, path, null));
    Store.presence = path => {
      Store.set(path, Date.now());
      window.addEventListener('pagehide', () => { const d = read(); setAt(d, path, null); localStorage.setItem(KEY, JSON.stringify(d)); if (bc) bc.postMessage('x'); });
    };
    Store.resetDemo = () => { localStorage.removeItem(KEY); if (bc) bc.postMessage('x'); refresh(); };
    setTimeout(() => Store._emitConn(true), 0);
  }

  Store.init = async function () {
    if (Store.mode === 'firebase') {
      try { await initFirebase(); }
      catch (e) { console.error(e); alert('Could not reach the live-polling service (' + e.message + '). Running in demo mode on this device only.'); Store.mode = 'demo'; initDemo(); }
    } else initDemo();
    return Store.uid;
  };

  window.Store = Store;
})();
