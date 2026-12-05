// OPERATION 30 – lagring, svarvalidering, billeder og konfiguration.
(function () {
  const TEST = (() => { try { return sessionStorage.getItem("op30.test") === "1"; } catch (e) { return false; } })();
  const NS = TEST ? "op30test" : "op30";

  // ---------- localStorage (med sikker fallback) ----------
  const mem = {};
  function lsGet(k, fallback) {
    try { const v = localStorage.getItem(k); return v == null ? fallback : JSON.parse(v); }
    catch (e) { return k in mem ? mem[k] : fallback; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); return true; }
    catch (e) { mem[k] = v; return false; }
  }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} delete mem[k]; }

  // ---------- Konfiguration ----------
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  // Nye felter (fx sangen) hentes fra standardindholdet, hvis en ældre konfiguration mangler dem.
  function withDefaults(cfg) {
    const d = window.DEFAULT_CONFIG;
    Object.keys(d).forEach(k => { if (!(k in cfg)) cfg[k] = clone(d[k]); });
    return cfg;
  }
  async function loadConfig() {
    return withDefaults(await loadRaw());
  }
  async function loadRaw() {
    if (TEST) {
      // Kun en rigtig kladde (med ændringer) bruges i test – ellers nyeste version.
      const draft = lsGet("op30.draft", null);
      if (draft && lsGet("op30.draftBase", null)) return draft;
    }
    try {
      const r = await fetch("config.json?t=" + Date.now(), { cache: "no-store" });
      if (r.ok) {
        const cfg = await r.json();
        if (cfg && Array.isArray(cfg.missions)) { lsSet("op30.cfgcache", cfg); return cfg; }
      }
    } catch (e) { /* offline eller ingen config.json */ }
    const cached = lsGet("op30.cfgcache", null);
    if (cached) return cached;
    return clone(window.DEFAULT_CONFIG);
  }

  // ---------- Progression ----------
  function emptyProgress() {
    return { started: false, dossierSeen: false, steps: {}, missions: {}, state: {}, finished: null };
  }
  function loadProgress() { return Object.assign(emptyProgress(), lsGet(NS + ".progress", {})); }
  function saveProgress(p) { return lsSet(NS + ".progress", p); }
  async function resetProgress() { lsDel(NS + ".progress"); await clearPhotos(NS + ":"); }

  // ---------- Svarvalidering ----------
  function forms(s) {
    const base = String(s || "").toLowerCase().normalize("NFC").trim();
    const a = base.replace(/æ/g, "ae").replace(/ø/g, "oe").replace(/å/g, "aa");
    const b = base.replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a");
    return [a, b].map(t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, ""));
  }
  function matches(input, answers) {
    const inp = forms(input);
    if (!inp[0]) return false;
    return (answers || []).some(ans => {
      const af = forms(ans);
      return af[0] && inp.some(x => af.includes(x));
    });
  }

  // ---------- Billeder (IndexedDB) ----------
  let dbp = null;
  function db() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error("IndexedDB findes ikke"));
      const req = indexedDB.open("op30", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("photos");
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error);
    });
    return dbp;
  }
  const memPhotos = new Map();
  // Tidsgrænse, så appen aldrig hænger, hvis browserens database ikke svarer (fx privat browsing).
  function timeout(p, ms) {
    return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("Lagring svarede ikke")), ms))]);
  }
  async function tx(mode, fn) {
    const d = await timeout(db(), 4000).catch(e => { dbp = null; throw e; });
    return timeout(new Promise((res, rej) => {
      const t = d.transaction("photos", mode);
      const st = t.objectStore("photos");
      const out = fn(st);
      t.oncomplete = () => res(out && "result" in out ? out.result : undefined);
      t.onerror = () => rej(t.error);
      t.onabort = () => rej(t.error || new Error("Lagring afbrudt"));
    }), 6000);
  }
  async function putPhoto(key, blob) {
    const k = NS + ":" + key;
    try { await tx("readwrite", st => st.put(blob, k)); return true; }
    catch (e) { memPhotos.set(k, blob); return false; }
  }
  async function getPhoto(key) {
    const k = NS + ":" + key;
    try { const v = await tx("readonly", st => st.get(k)); return v || memPhotos.get(k) || null; }
    catch (e) { return memPhotos.get(k) || null; }
  }
  async function allPhotos() {
    const out = [];
    try {
      const d = await timeout(db(), 4000);
      await timeout(new Promise((res, rej) => {
        const req = d.transaction("photos").objectStore("photos").openCursor();
        req.onsuccess = () => {
          const c = req.result;
          if (!c) return res();
          if (String(c.key).startsWith(NS + ":")) out.push({ key: String(c.key).slice(NS.length + 1), blob: c.value });
          c.continue();
        };
        req.onerror = () => rej(req.error);
      }), 6000);
    } catch (e) {}
    const have = new Set(out.map(p => p.key));
    memPhotos.forEach((blob, k) => {
      const key = k.slice(NS.length + 1);
      if (k.startsWith(NS + ":") && !have.has(key)) out.push({ key, blob });
    });
    return out;
  }
  async function clearPhotos(prefix) {
    for (const k of [...memPhotos.keys()]) if (k.startsWith(prefix)) memPhotos.delete(k);
    try {
      const d = await timeout(db(), 4000);
      await timeout(new Promise((res, rej) => {
        const t = d.transaction("photos", "readwrite");
        const req = t.objectStore("photos").openCursor();
        req.onsuccess = () => { const c = req.result; if (!c) return; if (String(c.key).startsWith(prefix)) c.delete(); c.continue(); };
        t.oncomplete = res; t.onerror = () => rej(t.error);
      }), 6000);
    } catch (e) {}
  }

  // ---------- Billedkomprimering ----------
  function loadImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => res({ img, url });
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("Billedet kunne ikke læses. Prøv et andet billede eller tag et nyt.")); };
      img.src = url;
    });
  }
  async function drawScaled(file, max) {
    const { img, url } = await loadImage(file);
    const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
    const c = document.createElement("canvas");
    c.width = w; c.height = h;
    c.getContext("2d").drawImage(img, 0, 0, w, h);
    URL.revokeObjectURL(url);
    return c;
  }
  async function compressToBlob(file, max = 1400, q = 0.8) {
    const c = await drawScaled(file, max);
    return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error("Billedet kunne ikke komprimeres.")), "image/jpeg", q));
  }
  async function compressToDataURL(file, max = 1000, q = 0.72) {
    const c = await drawScaled(file, max);
    return c.toDataURL("image/jpeg", q);
  }

  // ---------- Hjælpere ----------
  function isIOS() { return /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function mapsLinks(dest) {
    const q = encodeURIComponent([dest.name, dest.address].filter(Boolean).join(", "));
    return {
      custom: dest.url || "",
      apple: "https://maps.apple.com/?daddr=" + q + "&dirflg=w",
      google: "https://www.google.com/maps/dir/?api=1&destination=" + q + "&travelmode=walking"
    };
  }
  function enabledMissions(cfg) { return cfg.missions.filter(m => m.enabled !== false); }
  function enabledSteps(m) { return (m.steps || []).filter(s => s.enabled !== false); }

  window.OP30 = {
    TEST, NS, lsGet, lsSet, lsDel, clone,
    loadConfig, loadProgress, saveProgress, resetProgress, emptyProgress,
    forms, matches,
    putPhoto, getPhoto, allPhotos, clearPhotos,
    compressToBlob, compressToDataURL,
    isIOS, mapsLinks, enabledMissions, enabledSteps
  };
})();
