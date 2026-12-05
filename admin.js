// OPERATION 30 – kontrolrum (administratorpanel).
// OBS: Statisk side – adgangskoden er kun en lås mod uheld, ikke sikker autentificering.
(function () {
  const O = window.OP30, root = document.getElementById("admin");
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const uid = () => "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  let published = null, draft = null, sel = 0, notice = "", noticeOk = true;
  let gh = O.lsGet("op30.gh", { owner: "", repo: "", branch: "main", token: "" });

  const TYPES = { riddle: "Gåde", info: "Information/knap", photos: "Fotoopgaver", quiz: "Quiz", letters: "Breve", reveal: "Afsløring (kort/illustration)" };
  const LBL = {
    agentName: "Agentens navn", date: "Dato", city: "By", adminPin: "Admin-kode (kun lås mod uheld)", title: "Titel",
    intro: "Missionsbrief (vises øverst)", heading: "Overskrift (valgfri)", text: "Tekst", placeholder: "Tekst i tomt svarfelt",
    answers: "Accepterede svar – ét pr. linje", hints: "Hints – ét pr. linje (maks. 3)", successText: "Tekst ved korrekt svar",
    destination: "Destination", name: "Navn", address: "Adresse", url: "Eget navigationslink (valgfrit, ellers bygges det automatisk)",
    button: "Knaptekst", tasks: "Fotoopgaver", questions: "Spørgsmål", question: "Spørgsmål", image: "Billede",
    message: "Personlig besked ved korrekt svar", letter: "Kodebogstav", showLetters: "Vis kodebogstaver (rejsequiz)",
    doneText: "Tekst når alle spørgsmål er besvaret", letters: "Breve", from: "Afsender", finalText: "Afslutningstekst",
    status: "Statusstempel", card: "Korttype", lines: "Linjer på kortet – én pr. linje", animation: "Animation", enabled: "Aktiv",
    wrongMessages: "Beskeder ved forkert svar – én pr. linje", schedule: "Tidsplan (vejledende)", practical: "Praktisk information (valgfri)", countdown: "Nedtælling til middag", label: "Tekst i nedtællingen", time: "Klokkeslæt (tt:mm)", start: "Dagens start (tt:mm)", until: "Mission-id for middagen (fx m07)", from: "Fra (tt:mm)", to: "Til (tt:mm)", note: "Note om tid og transport", parentCodes: "Forældrekoder (springer fotoopgaver over) – én pr. linje", song: "Fødselsdagssang", audio: "Lydfil (valgfri, fx sang.mp3 – afspilles direkte i appen)", lyrics: "Sangtekst (valgfri)", welcome: "Velkomstskærm", finale: "Afslutningsskærm", dossier: "Agentdossier"
  };
  const LONG = new Set(["text", "intro", "successText", "doneText", "finalText", "question", "message", "lyrics", "practical"]);
  const LISTS = new Set(["answers", "hints", "lines", "wrongMessages", "parentCodes"]);
  const SKIP = new Set(["id", "type", "version", "steps"]);
  const ITEM = {
    tasks: () => ({ title: "", text: "" }),
    questions: () => ({ image: "", question: "", answers: [], hints: [], message: "", letter: "" }),
    letters: () => ({ from: "", text: "" })
  };
  const STEP = {
    riddle: () => ({ type: "riddle", heading: "", text: "", code: "", placeholder: "Indtast svar", answers: [], hints: [], successText: "", destination: { name: "", address: "", url: "" }, button: "FORTSÆT" }),
    info: () => ({ type: "info", heading: "", text: "", button: "FORTSÆT" }),
    photos: () => ({ type: "photos", heading: "", tasks: [ITEM.tasks()], button: "TRANSMITTÉR" }),
    quiz: () => ({ type: "quiz", heading: "", text: "", showLetters: false, questions: [ITEM.questions()], doneText: "", button: "FORTSÆT" }),
    letters: () => ({ type: "letters", heading: "", letters: [ITEM.letters()], finalText: "", status: "", button: "FORTSÆT" }),
    reveal: () => ({ type: "reveal", card: "ticket", animation: "", heading: "", text: "", lines: [], destination: null, button: "FORTSÆT" })
  };
  const newStep = t => Object.assign({ id: uid(), enabled: true }, STEP[t]());

  // ---------- Data ----------
  async function fetchPublished() {
    try {
      const r = await fetch("config.json?t=" + Date.now(), { cache: "no-store" });
      if (r.ok) { const j = await r.json(); if (j && Array.isArray(j.missions)) return { cfg: j, src: "config.json" }; }
    } catch (e) {}
    return { cfg: O.clone(window.DEFAULT_CONFIG), src: "config.js" };
  }
  const getP = p => p.split(".").reduce((o, k) => o == null ? o : o[k], draft);
  function setP(p, v) { const ks = p.split("."), last = ks.pop(); ks.reduce((o, k) => o[k], draft)[last] = v; }
  let saveT;
  function saveDraft(now) {
    clearTimeout(saveT);
    const go = () => {
      // Kun en kladde, hvis der faktisk er ændringer – ellers bruges altid nyeste publicerede version.
      if (!dirty()) { O.lsDel("op30.draft"); O.lsDel("op30.draftBase"); updateBadge(); return; }
      if (!O.lsGet("op30.draftBase", null)) O.lsSet("op30.draftBase", published.cfg);
      if (!O.lsSet("op30.draft", draft)) say("Kladden kunne ikke gemmes på enheden (for stor eller lagring blokeret). Publicér eller eksportér nu.", false);
      updateBadge();
    };
    now ? go() : (saveT = setTimeout(go, 300));
  }
  const dirty = () => JSON.stringify(draft) !== JSON.stringify(published.cfg);
  function updateBadge() {
    const b = document.getElementById("badge");
    if (b) b.outerHTML = badge();
  }
  const badge = () => dirty()
    ? `<span id="badge" class="badge" style="color:#e0a85a">KLADDE – IKKE PUBLICERET</span>`
    : `<span id="badge" class="badge" style="color:var(--ok)">SAMME SOM PUBLICERET</span>`;
  function say(t, ok = true) { notice = t; noticeOk = ok; const n = document.getElementById("notice"); if (n) n.innerHTML = noticeHtml(); }
  const noticeHtml = () => notice ? `<div class="${noticeOk ? "okbox" : "warnbox"}" role="status">${esc(notice)}</div>` : "";

  // ---------- Kontrol af pladsholdere ----------
  function pretty(path) {
    const ks = path.split("."), out = [];
    for (let i = 0; i < ks.length; i++) {
      const k = ks[i], n = ks[i + 1];
      if (k === "missions") { out.push(draft.missions[n].code || "Mission " + (+n + 1)); i++; }
      else if (k === "steps") { out.push("Trin " + (+n + 1)); i++; }
      else if (/^\d+$/.test(n || "") && ITEM[k]) { out.push((LBL[k] || k) + " " + (+n + 1)); i++; }
      else if (!/^\d+$/.test(k)) out.push(LBL[k] || k);
    }
    return out.join(" › ");
  }
  function placeholders() {
    const found = [];
    (function walk(o, p) {
      if (typeof o === "string") { if (/\[[^\]]+\]/.test(o)) found.push(pretty(p)); return; }
      if (o && typeof o === "object") Object.keys(o).forEach(k => walk(o[k], p ? p + "." + k : k));
    })(draft, "");
    draft.missions.forEach((m, mi) => (m.steps || []).forEach((s, si) => {
      if (s.type === "quiz" && s.showLetters) s.questions.forEach((q, qi) => { if (!q.image) found.push(pretty(`missions.${mi}.steps.${si}.questions.${qi}.image`) + " (mangler)"); });
    }));
    return [...new Set(found)];
  }

  // ---------- Formularfelter ----------
  function label(k, p) {
    if (k === "code") return /steps/.test(p) ? "Kodeblok (monospace, valgfri)" : "Missionsnummer";
    return LBL[k] || k;
  }
  function field(k, v, p) {
    if (SKIP.has(k)) return "";
    const L = label(k, p), id = "f-" + p.replace(/\./g, "-");
    if (typeof v === "boolean") return `<label class="chk"><input type="checkbox" data-p="${p}" ${v ? "checked" : ""}> ${esc(L)}</label>`;
    if (k === "image") return `<label class="l">${esc(L)}</label>${v ? `<img class="imgprev" src="${esc(v)}" alt="">` : `<div class="imgph">PLADSHOLDER – intet billede endnu</div>`}
      <div class="tools"><label class="mini filelabel" style="display:inline-flex;align-items:center">${v ? "Udskift billede" : "Upload billede"}<input type="file" accept="image/*" data-img="${p}"></label>
      ${v ? `<button class="mini warn" data-act="imgdel" data-p="${p}">Fjern</button>` : ""}</div>`;
    if (k === "card" || k === "animation") {
      const opts = k === "card" ? [["ticket", "Billet/kort"], ["bottle", "Flaske"], ["gin", "Gin & tonic"]] : [["", "Ingen"], ["candles", "Levende lys"]];
      return `<label class="l" for="${id}">${esc(L)}</label><select class="field" id="${id}" data-p="${p}">${opts.map(o => `<option value="${o[0]}" ${o[0] === (v || "") ? "selected" : ""}>${o[1]}</option>`).join("")}</select>`;
    }
    if (LISTS.has(k)) return `<label class="l" for="${id}">${esc(L)}</label><textarea class="field" id="${id}" data-p="${p}" data-list="1">${esc((v || []).join("\n"))}</textarea>`;
    if (k === "destination") {
      if (!v) return `<div class="tools"><button class="mini" data-act="adddest" data-p="${p}">+ Tilføj destination med navigation</button></div>`;
      return `<fieldset><legend>DESTINATION</legend>${obj(v, p)}<div class="tools"><button class="mini warn" data-act="deldest" data-p="${p}">Fjern destination</button></div></fieldset>`;
    }
    if (k === "dossier") {
      return `<fieldset><legend>AGENTDOSSIER</legend><p class="help">{agentName} erstattes af agentens navn.</p>${v.map((r, i) => `<div class="row" style="margin-top:6px">
        <input class="field" data-p="${p}.${i}.0" value="${esc(r[0])}" aria-label="Felt"><input class="field" data-p="${p}.${i}.1" value="${esc(r[1])}" aria-label="Værdi"></div>
        <div class="tools"><button class="mini warn" data-act="del" data-p="${p}" data-i="${i}">Fjern linje</button></div>`).join("")}
        <div class="tools"><button class="mini" data-act="addrow" data-p="${p}">+ Tilføj linje</button></div></fieldset>`;
    }
    if (Array.isArray(v)) {
      const items = v.map((it, i) => `<fieldset><legend>${esc((LBL[k] || k).toUpperCase())} ${i + 1}</legend>${obj(it, p + "." + i)}
        <div class="tools"><button class="mini" data-act="up" data-p="${p}" data-i="${i}">↑ Op</button><button class="mini" data-act="down" data-p="${p}" data-i="${i}">↓ Ned</button>
        <button class="mini warn" data-act="del" data-p="${p}" data-i="${i}">Slet</button></div></fieldset>`).join("");
      return `<label class="l">${esc(L)}</label>${items}<div class="tools"><button class="mini" data-act="add" data-p="${p}" data-k="${k}">+ Tilføj</button></div>`;
    }
    if (v && typeof v === "object") return `<fieldset><legend>${esc(L.toUpperCase())}</legend>${obj(v, p)}</fieldset>`;
    if (LONG.has(k)) return `<label class="l" for="${id}">${esc(L)}</label><textarea class="field" id="${id}" data-p="${p}" rows="${Math.min(12, 3 + String(v).split("\n").length)}">${esc(v)}</textarea>`;
    return `<label class="l" for="${id}">${esc(L)}</label><input class="field" id="${id}" data-p="${p}" value="${esc(v)}" ${k === "adminPin" ? 'inputmode="numeric"' : ""}>`;
  }
  const obj = (o, p) => Object.keys(o).map(k => field(k, o[k], p ? p + "." + k : k)).join("");

  // ---------- Sektioner ----------
  function summary(s) {
    const d = s.destination && s.destination.name ? " → " + s.destination.name : "";
    if (s.type === "riddle") return "Svar: " + ((s.answers || [])[0] || "–") + d;
    if (s.type === "quiz") return s.questions.length + " spørgsmål" + (s.showLetters ? " · kodeord " + s.questions.map(q => q.letter).join("") : "");
    if (s.type === "photos") return s.tasks.length + " fotoopgave(r)";
    if (s.type === "letters") return s.letters.length + " breve";
    if (s.type === "reveal") return ((s.lines || [])[0] || s.card) + d;
    return "Knap: " + s.button;
  }
  function overview() {
    const ph = placeholders();
    return `<section class="card" id="ov"><h2>Overblik over dagen</h2>
      ${ph.length ? `<div class="warnbox"><strong>Pladsholdere, der mangler indhold (${ph.length}):</strong><ul>${ph.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>` : `<div class="okbox">Ingen pladsholdere tilbage.</div>`}
      ${draft.missions.map((m, i) => `<div class="ov ${m.enabled === false ? "off" : ""}"><span class="n">${i + 1}</span><div>
        <strong>${esc(m.code)} – ${esc(m.title)}</strong>${m.schedule && m.schedule.from ? ` <span class="mono" style="color:var(--gold)">${esc(m.schedule.from)}–${esc(m.schedule.to)}</span>` : ""}${m.enabled === false ? ` <span class="badge" style="color:#e08b78">DEAKTIVERET</span>` : ""}
        ${(m.steps || []).map((s, j) => `<small>${s.enabled === false ? "⤼ SPRINGES OVER · " : ""}${j + 1}. ${TYPES[s.type]}: ${esc(summary(s))}</small>`).join("")}
        <div class="tools"><button class="mini" data-act="mup" data-i="${i}">↑</button><button class="mini" data-act="mdown" data-i="${i}">↓</button>
        <button class="mini" data-act="mtoggle" data-i="${i}">${m.enabled === false ? "Aktivér" : "Deaktivér"}</button><button class="mini" data-act="medit" data-i="${i}">Redigér</button></div></div></div>`).join("")}
      <div class="tools"><button class="mini" data-act="madd">+ Tilføj ekstra mission</button></div>
      <p class="help">Rækkefølgen her er rækkefølgen i appen. Deaktiverede missioner og trin springes over automatisk, når ændringen er publiceret.</p></section>`;
  }
  function general() {
    const keys = ["agentName", "date", "city", "adminPin", "parentCodes", "countdown", "song", "welcome", "dossier", "wrongMessages", "finale"];
    return `<section class="card" id="gen"><h2>Generelt</h2>${keys.map(k => field(k, draft[k], k)).join("")}</section>`;
  }
  function missionEditor() {
    sel = Math.min(sel, draft.missions.length - 1);
    const m = draft.missions[sel], p = "missions." + sel;
    const chips = draft.missions.map((x, i) => `<button class="mini" style="${i === sel ? "border-color:var(--gold);color:var(--gold)" : ""}" data-act="medit" data-i="${i}">${esc(x.code || i + 1)}</button>`).join("");
    const steps = (m.steps || []).map((s, i) => `<fieldset><legend>TRIN ${i + 1} · ${esc(TYPES[s.type].toUpperCase())}</legend>${obj(s, p + ".steps." + i)}
      <div class="tools"><button class="mini" data-act="up" data-p="${p}.steps" data-i="${i}">↑ Op</button><button class="mini" data-act="down" data-p="${p}.steps" data-i="${i}">↓ Ned</button>
      <button class="mini warn" data-act="del" data-p="${p}.steps" data-i="${i}">Slet trin</button></div></fieldset>`).join("");
    return `<section class="card" id="mis"><h2>Missioner</h2><div class="tools">${chips}</div>
      ${field("code", m.code, p + ".code")}${field("title", m.title, p + ".title")}${field("enabled", m.enabled !== false, p + ".enabled")}${field("schedule", m.schedule || (m.schedule = { from: "", to: "", note: "" }), p + ".schedule")}${field("intro", m.intro || "", p + ".intro")}
      ${steps}<div class="row" style="align-items:end;margin-top:10px"><div><label class="l" for="newstep">Nyt trin</label>
      <select class="field" id="newstep">${Object.keys(TYPES).map(t => `<option value="${t}">${TYPES[t]}</option>`).join("")}</select></div>
      <button class="mini" data-act="addstep" style="flex:none">+ Tilføj trin</button></div>
      <div class="tools" style="margin-top:16px"><button class="mini warn" data-act="mdel">Slet hele missionen</button></div></section>`;
  }
  function testing() {
    const t = (() => { try { return sessionStorage.getItem("op30.test") === "1"; } catch (e) { return false; } })();
    return `<section class="card" id="test"><h2>Test</h2>
      <p class="help">Testkørsel bruger præcis samme indhold som det rigtige spil, men en separat lagerplads. Den rigtige gennemførelse påvirkes ikke. Upublicerede ændringer fra kladden ses først i testen, når de er publiceret.</p>
      <button class="btn" data-act="tstart">Start testkørsel fra begyndelsen</button>
      <label class="l" for="tjump">Hop direkte til mission</label><select class="field" id="tjump">${draft.missions.map((m, i) => `<option value="${i}">${esc(m.code)} – ${esc(m.title)}</option>`).join("")}</select>
      <button class="btn ghost small" data-act="tjump">Test fra valgt mission</button>
      ${t ? `<button class="btn ghost small" data-act="tstop">Afslut testtilstand i denne fane</button>` : ""}
      <hr class="rule"><h3>DENNE ENHED (RIGTIG MISSION)</h3>
      <p class="help">Bruges på hans telefon i en nødsituation. Ændringer, der skal gælde overalt, laves ved at deaktivere trin og publicere.</p>
      <button class="btn ghost small" data-act="lskip">Spring aktuel opgave over på denne enhed</button>
      <button class="btn ghost small" data-act="lreset" style="color:#e08b78;border-color:var(--red)">Nulstil skattejagten på denne enhed</button></section>`;
  }
  function publishing() {
    return `<section class="card" id="pub"><h2>Publicér</h2><p>${badge()}</p>
      <p class="help">${published.src === "config.json" ? "Appen bruger den publicerede config.json." : "Der er endnu ingen config.json – appen bruger standardindholdet fra config.js."}</p>
      <p class="help">Dine ændringer gemmes kun som kladde på denne enhed, indtil du publicerer. Publicering skriver config.json til dit GitHub-repository; GitHub Pages opdaterer typisk efter 1–2 minutter.</p>
      <label class="l" for="gh-owner">GitHub-brugernavn</label><input class="field" id="gh-owner" data-gh="owner" value="${esc(gh.owner)}" autocapitalize="off">
      <label class="l" for="gh-repo">Repository</label><input class="field" id="gh-repo" data-gh="repo" value="${esc(gh.repo)}" autocapitalize="off">
      <label class="l" for="gh-branch">Branch</label><input class="field" id="gh-branch" data-gh="branch" value="${esc(gh.branch)}" autocapitalize="off">
      <label class="l" for="gh-token">Fine-grained token (Contents: Read and write)</label><input class="field" id="gh-token" data-gh="token" type="password" value="${esc(gh.token)}" autocomplete="off">
      <p class="help">Token gemmes kun i denne browser og sendes kun til api.github.com.</p>
      <button class="btn" data-act="publish">Publicér ændringer</button>
      <button class="btn ghost small" data-act="dlconfig">Download config.json (til manuel upload)</button>
      <button class="btn ghost small" data-act="revert">Kassér kladde og hent publiceret version</button></section>`;
  }
  function dataSection() {
    return `<section class="card" id="data"><h2>Eksport og import</h2>
      <button class="btn ghost small" data-act="export">Eksportér samlet konfiguration</button>
      <label class="btn ghost small filelabel">Importér konfiguration<input type="file" accept="application/json,.json" data-import="1"></label>
      <p class="help">Import erstatter kladden. Husk derefter at publicere.</p></section>`;
  }

  function render() {
    const y = window.scrollY;
    root.innerHTML = `<header class="topbar"><div class="topbar-in"><span class="brand">KONTROLRUM</span><span style="flex:1"></span><a class="iconbtn" href="index.html" style="text-decoration:none">ÅBN APP</a></div></header>
      <main class="wrap"><nav><a href="#ov">Overblik</a><a href="#gen">Generelt</a><a href="#mis">Missioner</a><a href="#test">Test</a><a href="#pub">Publicér</a><a href="#data">Data</a></nav>
      <div id="notice">${noticeHtml()}</div><p>${badge()}</p>
      ${overview()}${general()}${missionEditor()}${testing()}${publishing()}${dataSection()}</main>`;
    window.scrollTo(0, y);
  }

  // ---------- Handlinger ----------
  function armed(b) {
    if (b.dataset.armed) return true;
    b.dataset.armed = "1"; const t = b.textContent; b.textContent = "Tryk igen for at bekræfte";
    setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = t; } }, 4000);
    return false;
  }
  function download(text, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  function b64(str) {
    const bytes = new TextEncoder().encode(str); let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(bin);
  }
  async function publish() {
    const { owner, repo, branch, token } = gh;
    if (!owner || !repo || !token) return say("Udfyld GitHub-brugernavn, repository og token først.", false);
    const api = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/config.json`;
    const headers = { Authorization: "Bearer " + token, Accept: "application/vnd.github+json" };
    const why = r => r.status === 401 ? "Token blev afvist." : r.status === 404 ? "Repository ikke fundet, eller token har ikke adgang." : r.status === 409 || r.status === 422 ? "Konflikt – prøv igen om lidt." : "GitHub svarede " + r.status + ".";
    say("Publicerer…");
    try {
      let sha;
      const g = await fetch(api + "?ref=" + encodeURIComponent(branch || "main"), { headers, cache: "no-store" });
      if (g.ok) sha = (await g.json()).sha; else if (g.status !== 404) throw new Error(why(g));
      const body = { message: "Opdatér Operation 30-konfiguration", content: b64(JSON.stringify(draft, null, 2)), branch: branch || "main" };
      if (sha) body.sha = sha;
      const r = await fetch(api, { method: "PUT", headers, body: JSON.stringify(body) });
      if (!r.ok) throw new Error(why(r));
      published = { cfg: O.clone(draft), src: "config.json" };
      O.lsDel("op30.draft"); O.lsDel("op30.draftBase");
      say("Publiceret. Ændringerne er synlige i appen om ca. 1–2 minutter (genindlæs siden).");
      render();
    } catch (e) { say("Publicering mislykkedes: " + (e.message || "netværksfejl") + " Alternativ: download config.json og upload den manuelt på GitHub.", false); }
  }
  function currentLive(cfg, P) {
    for (const m of O.enabledMissions(cfg)) {
      if (P.missions[m.id]) continue;
      const steps = O.enabledSteps(m), s = steps.find(x => !P.steps[m.id + ":" + x.id]);
      if (s) return { m, s, last: steps.indexOf(s) === steps.length - 1 };
    }
    return null;
  }
  function testProgress(upTo) {
    const P = O.emptyProgress();
    if (upTo === 0) return P; // fra begyndelsen: velkomstskærm og sang
    P.started = true; P.dossierSeen = true;
    draft.missions.slice(0, upTo).forEach(m => P.missions[m.id] = Date.now());
    return P;
  }
  function goTest(P) {
    saveDraft(true);
    O.lsSet("op30test.progress", P);
    try { sessionStorage.setItem("op30.test", "1"); } catch (e) {}
    location.href = "index.html";
  }

  root.addEventListener("input", e => {
    const el = e.target;
    if (el.dataset.gh) { gh[el.dataset.gh] = el.value.trim(); O.lsSet("op30.gh", gh); return; }
    if (!el.dataset.p || el.type === "checkbox" || el.type === "file") return;
    setP(el.dataset.p, el.dataset.list ? el.value.split("\n").map(x => x.trim()).filter(Boolean) : el.value);
    saveDraft();
  });
  root.addEventListener("change", async e => {
    const el = e.target;
    if (el.type === "checkbox" && el.dataset.p) { setP(el.dataset.p, el.checked); saveDraft(true); render(); }
    else if (el.tagName === "SELECT" && el.dataset.p) { setP(el.dataset.p, el.value); saveDraft(true); }
    else if (el.dataset.img) {
      const f = el.files && el.files[0]; if (!f) return;
      try { setP(el.dataset.img, await O.compressToDataURL(f)); saveDraft(true); render(); say("Billedet er tilføjet til kladden. Husk at publicere."); }
      catch (err) { say(err.message || "Billedet kunne ikke indlæses.", false); }
    }
    else if (el.dataset.import) {
      const f = el.files && el.files[0]; if (!f) return;
      try {
        const j = JSON.parse(await f.text());
        if (!j || !Array.isArray(j.missions)) throw new Error();
        draft = j; saveDraft(true); render(); say("Konfigurationen er importeret som kladde. Husk at publicere.");
      } catch (err) { say("Filen er ikke en gyldig Operation 30-konfiguration.", false); }
    }
  });
  root.addEventListener("click", async e => {
    const b = e.target.closest("[data-act]"); if (!b) return;
    e.preventDefault();
    const a = b.dataset.act, p = b.dataset.p, i = +b.dataset.i;
    const arr = p ? getP(p) : null;
    const swap = (list, x, y) => { if (y < 0 || y >= list.length) return; [list[x], list[y]] = [list[y], list[x]]; };
    if (a === "up") swap(arr, i, i - 1);
    else if (a === "down") swap(arr, i, i + 1);
    else if (a === "del") { if (!armed(b)) return; arr.splice(i, 1); }
    else if (a === "add") arr.push(ITEM[b.dataset.k] ? ITEM[b.dataset.k]() : "");
    else if (a === "addrow") arr.push(["", ""]);
    else if (a === "adddest") setP(p, { name: "", address: "", url: "" });
    else if (a === "deldest") setP(p, null);
    else if (a === "imgdel") setP(p, "");
    else if (a === "addstep") (draft.missions[sel].steps = draft.missions[sel].steps || []).push(newStep(document.getElementById("newstep").value));
    else if (a === "mup") swap(draft.missions, i, i - 1);
    else if (a === "mdown") swap(draft.missions, i, i + 1);
    else if (a === "mtoggle") draft.missions[i].enabled = draft.missions[i].enabled === false;
    else if (a === "medit") { sel = i; saveDraft(true); render(); document.getElementById("mis").scrollIntoView(); return; }
    else if (a === "madd") { draft.missions.push({ id: uid(), code: "EKSTRA MISSION", title: "NY MISSION", enabled: true, schedule: { from: "", to: "", note: "" }, intro: "", steps: [newStep("riddle")] }); sel = draft.missions.length - 1; }
    else if (a === "mdel") { if (!armed(b)) return; draft.missions.splice(sel, 1); sel = 0; }
    else if (a === "tstart") { O.lsDel("op30test.progress"); await O.clearPhotos("op30test:"); return goTest(testProgress(0)) || undefined; }
    else if (a === "tjump") { return goTest(testProgress(+document.getElementById("tjump").value)); }
    else if (a === "tstop") { try { sessionStorage.removeItem("op30.test"); } catch (err) {} say("Testtilstand afsluttet i denne fane."); render(); return; }
    else if (a === "lskip") {
      if (!armed(b)) return;
      const P = Object.assign(O.emptyProgress(), O.lsGet("op30.progress", {})), c = currentLive(published.cfg, P);
      if (!P.started) return say("Skattejagten er ikke startet på denne enhed.", false);
      if (!c) return say("Der er ingen aktiv opgave at springe over.", false);
      P.steps[c.m.id + ":" + c.s.id] = Date.now(); if (c.last) P.missions[c.m.id] = Date.now();
      O.lsSet("op30.progress", P); return say(`Sprang over: ${c.m.code}, ${TYPES[c.s.type]}.`);
    }
    else if (a === "lreset") { if (!armed(b)) return; O.lsDel("op30.progress"); await O.clearPhotos("op30:"); return say("Skattejagten er nulstillet på denne enhed, inkl. billeder."); }
    else if (a === "publish") return publish();
    else if (a === "dlconfig") return download(JSON.stringify(draft, null, 2), "config.json");
    else if (a === "export") return download(JSON.stringify(draft, null, 2), "operation30-konfiguration.json");
    else if (a === "revert") { if (!armed(b)) return; published = await fetchPublished(); draft = O.clone(published.cfg); O.lsDel("op30.draft"); O.lsDel("op30.draftBase"); render(); return say("Kladden er kasseret."); }
    else return;
    saveDraft(true); render();
  });

  // ---------- Adgang ----------
  function unlocked() { try { return sessionStorage.getItem("op30.admin") === "1"; } catch (e) { return false; } }
  function gate() {
    root.innerHTML = `<main class="wrap"><div class="card brass" style="margin-top:40px"><div class="eyebrow">Kontrolrum</div><h2>Adgangskode</h2>
      <p class="help">Bemærk: dette er en lås mod uheld, ikke sikker adgangskontrol. Standardkoden er 0612.</p>
      <form id="pinf"><input class="field" id="pinv" type="password" inputmode="numeric" autocomplete="off" aria-label="Adgangskode">
      <button class="btn" type="submit">Åbn kontrolrum</button><div id="pinfb" aria-live="polite"></div></form>
      <a class="btn ghost small" href="index.html">Tilbage til appen</a></div></main>`;
    document.getElementById("pinf").addEventListener("submit", ev => {
      ev.preventDefault();
      if (document.getElementById("pinv").value === String(draft.adminPin || "0612")) {
        try { sessionStorage.setItem("op30.admin", "1"); } catch (e) {}
        render();
      } else document.getElementById("pinfb").innerHTML = `<div class="feedback err"><b>ACCESS DENIED</b>Forkert kode.</div>`;
    });
  }

  (async function start() {
    published = await fetchPublished();
    const stored = O.lsGet("op30.draft", null), base = O.lsGet("op30.draftBase", null);
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    if (stored && base && !same(stored, base) && same(base, published.cfg)) {
      // Upublicerede ændringer lavet oven på den nuværende app: behold dem.
      draft = stored;
    } else {
      // Admin viser altid den rigtige app. En kladde fra en ældre version gemmes kun som backup.
      if (stored && !same(stored, published.cfg)) {
        O.lsSet("op30.draftBackup", stored);
        if (base && !same(stored, base)) { notice = "Appen er blevet opdateret, så din gamle kladde er lagt til side. Admin viser nu den rigtige app."; noticeOk = true; }
      }
      O.lsDel("op30.draft"); O.lsDel("op30.draftBase");
      draft = O.clone(published.cfg);
    }
    unlocked() ? render() : gate();
  })();
})();
