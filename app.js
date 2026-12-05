// OPERATION 30 – agentterminalen (brugerfladen for fødselaren).
(function () {
  const O = window.OP30;
  const app = document.getElementById("app");
  let cfg = null, P = null, view = "main", busy = false, reviewIdx = null;
  const urls = [];

  // ---------- Hjælpere ----------
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const paras = s => s ? esc(s).split(/\n\s*\n/).map(p => `<p class="pre">${p}</p>`).join("") : "";
  const k = (m, s) => m.id + ":" + s.id;
  const st = key => P.state[key] || (P.state[key] = {});
  const fill = s => String(s || "").replace(/\{agentName\}/g, cfg.agentName || "");
  const time = t => t ? new Date(t).toLocaleTimeString("da-DK", { hour: "2-digit", minute: "2-digit" }) : "";
  let warned = false;
  function save() {
    if (!O.saveProgress(P) && !warned) { warned = true; toast("Din browser tillader ikke lagring. Fremskridt gemmes kun, så længe siden er åben."); }
  }
  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), 4200);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function overlay(small, big) {
    const o = document.createElement("div");
    o.className = "overlay";
    o.innerHTML = `<div><svg class="lock" viewBox="0 0 84 84" aria-hidden="true">
      <path class="shackle" d="M26 38V26a16 16 0 0 1 32 0v12" fill="none" stroke="#e2c17a" stroke-width="6"/>
      <rect x="16" y="38" width="52" height="38" rx="6" fill="#c9a45c"/><circle cx="42" cy="55" r="5" fill="#07110d"/><rect x="40" y="57" width="4" height="10" fill="#07110d"/></svg>
      <div class="msg">${esc(small)}</div><div class="big">${esc(big || "")}</div></div>`;
    document.body.appendChild(o);
    await wait(1700);
    o.remove();
  }

  // ---------- Hvor er vi? ----------
  function current() {
    const ms = O.enabledMissions(cfg);
    for (let i = 0; i < ms.length; i++) {
      const m = ms[i];
      if (P.missions[m.id]) continue;
      const steps = O.enabledSteps(m);
      const s = steps.find(x => !P.steps[k(m, x)]);
      if (!s) { P.missions[m.id] = Date.now(); save(); continue; }
      return { ms, mi: i, m, s, steps, si: steps.indexOf(s) };
    }
    return { ms, done: true };
  }

  // ---------- Fælles dele ----------
  const compass = `<svg viewBox="0 0 100 100" width="64" height="64" aria-hidden="true" data-act="secret" style="cursor:default">
    <circle cx="50" cy="50" r="46" fill="none" stroke="#c9a45c" stroke-width="1.5"/><circle cx="50" cy="50" r="38" fill="none" stroke="#c9a45c" stroke-width=".6" stroke-dasharray="2 4"/>
    <path d="M50 8 L56 50 L50 92 L44 50Z" fill="#c9a45c"/><path d="M8 50 L50 44 L92 50 L50 56Z" fill="#c9a45c" opacity=".55"/>
    <path d="M50 8 L56 50 L44 50Z" fill="#efe6d0"/><circle cx="50" cy="50" r="3" fill="#07110d"/></svg>`;

  function topbar(c) {
    let dots = "";
    if (P.started && c.ms) dots = c.ms.map((m, i) => `<i class="${P.missions[m.id] ? "done" : (!c.done && i === c.mi ? "current" : "")}"></i>`).join("");
    const label = c.done ? "Alle missioner gennemført" : `Mission ${c.mi + 1} af ${c.ms.length}`;
    const test = O.TEST ? `<div class="testbanner">TESTTILSTAND · påvirker ikke den rigtige mission · <a href="admin.html" style="color:inherit">admin</a></div>` : "";
    const btn = P.started && P.dossierSeen ? `<button class="iconbtn" data-act="${view === "log" ? "main" : "log"}">${view === "log" ? "MISSION" : "PAS"}</button>` : "";
    const cd = P.started && P.dossierSeen && view === "main" && reviewIdx == null ? cdHtml(c) : "";
    return `${test}<header class="topbar"><div class="topbar-in"><span class="brand">OPERATION 30</span>
      <div class="progress" role="img" aria-label="${P.started ? label : ""}">${dots}</div>${btn}</div>${cd}</header>`;
  }

  // ---------- Nedtælling til middag ----------
  const atToday = hm => { const x = String(hm || "").split(/[:.]/), d = new Date(); d.setHours(+x[0] || 0, +x[1] || 0, 0, 0); return d; };
  function cdInfo(c) {
    const cd = cfg.countdown;
    if (!cd || cd.enabled === false || !cd.time || c.done) return null;
    const ui = c.ms.findIndex(m => m.id === cd.until);
    if (ui < 0 || c.mi > ui || (c.mi === ui && c.si > 0)) return null;
    let total = 0, done = 0;
    c.ms.slice(0, ui + 1).forEach((m, i) => {
      let steps = O.enabledSteps(m);
      if (i === ui) steps = steps.slice(0, 1);
      steps.forEach(s => { total++; if (P.steps[k(m, s)]) done++; });
    });
    return { cd, total, done };
  }
  function cdHtml(c) {
    const info = cdInfo(c);
    if (!info) return "";
    const now = new Date(), end = atToday(info.cd.time);
    let start = atToday(info.cd.start || "10:00");
    // Starter han før dagens start, måles tiden fra aktiveringen (samme dag).
    if (P.startedAt && new Date(P.startedAt).toDateString() === now.toDateString() && P.startedAt < start) start = new Date(P.startedAt);
    const left = Math.ceil((end - now) / 60000);
    const tf = Math.min(1, Math.max(0, (now - start) / (end - start || 1)));
    const pf = info.total ? info.done / info.total : 0;
    let leftTxt, status, cls = "";
    if (left <= 0) { leftTxt = "NU"; status = ""; cls = "late"; }
    else {
      leftTxt = left >= 60 ? `${Math.floor(left / 60)} t ${left % 60} min` : `${left} min`;
      if (pf >= tf - 0.08) status = "I er godt med. Tag den med ro.";
      else if (pf >= tf - 0.2) { status = "Lidt efter planen. Sæt gerne tempoet lidt op."; cls = "warn"; }
      else { status = "Efter planen. Overvej at gå hurtigere videre fra næste opgave."; cls = "late"; }
    }
    return `<div class="cd" id="cd" role="timer" aria-label="${esc(info.cd.label || "Næste mission")} kl. ${esc(info.cd.time)}, om ${leftTxt}">
      <div class="cd-top"><span class="eyebrow">${esc(info.cd.label || "Næste mission")} kl. ${esc(info.cd.time)}</span><span class="cd-left">${left > 0 ? "om " : ""}${leftTxt}</span></div>
      <div class="cd-bars"><span>TID</span><div class="cd-track"><i style="width:${(tf * 100).toFixed(1)}%"></i></div><span class="cd-num"></span>
      <span>OPGAVER</span><div class="cd-track t"><i style="width:${(pf * 100).toFixed(1)}%"></i></div><span class="cd-num">${info.done}/${info.total}</span></div>
      ${status ? `<div class="cd-status ${cls}">${status}</div>` : ""}</div>`;
  }
  setInterval(() => {
    const el = document.getElementById("cd");
    if (el && P && cfg) el.outerHTML = cdHtml(current()) || "<span hidden></span>";
  }, 20000);

  function dest(d) {
    if (!d || !d.name) return "";
    const l = O.mapsLinks(d), ios = O.isIOS();
    const primary = l.custom || (ios ? l.apple : l.google);
    const alt = ios ? ["Google Maps", l.google] : ["Apple Kort", l.apple];
    return `<div class="dest"><div class="eyebrow">Næste destination</div>
      <div class="name">${esc(d.name)}</div><div class="addr">${esc(d.address)}</div>
      <a class="btn" href="${esc(primary)}" target="_blank" rel="noopener">Navigér hertil</a>
      <a class="btn ghost small" href="${esc(alt[1])}" target="_blank" rel="noopener">Åbn i ${alt[0]}</a></div>`;
  }

  function hints(list, used) {
    list = (list || []).filter(Boolean).slice(0, 3);
    const shown = list.slice(0, used).map((h, i) => `<div class="hint"><span>HINT ${i + 1}</span>${esc(h)}</div>`).join("");
    const more = used < list.length ? `<button class="btn ghost small" type="button" data-act="hint">Anmod om hint (${used + 1}/${list.length})</button>` : "";
    return `<div class="hints">${shown}${more}</div>`;
  }

  function answerForm(ph, answers, err) {
    const test = O.TEST ? `<p class="mono muted" style="font-size:13px;margin-top:8px">TEST · svar: ${esc((answers || [])[0])}</p>` : "";
    return `<form data-form="answer" autocomplete="off" novalidate>
      <label class="eyebrow" for="ans">Terminal</label>
      <input class="field" id="ans" name="ans" type="text" placeholder="${esc(ph || "Indtast svar")}" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="send">
      <button class="btn" type="submit">Transmittér svar</button>
      <div id="fb" aria-live="polite">${err ? `<div class="feedback err"><b>ACCESS DENIED</b>${esc(err)}</div>` : ""}</div>${test}</form>`;
  }

  // ---------- Skærme ----------
  function welcome() {
    return `<section class="center fade" style="padding-top:28px">${compass}
      <div class="coords" style="margin-top:12px">55.6761° N · 12.5683° E</div>
      <h1 class="title">OPERATION 30</h1><div class="subtitle">THE NEXT CHAPTER</div></section>
      <div class="card pass brass fade">
        <div class="row" style="align-items:center"><div><div class="eyebrow">Dato</div><div class="mono">${esc(cfg.date)}</div></div>
        <div><div class="eyebrow">Operationsområde</div><div class="mono">${esc(cfg.city)}</div></div></div>
        <hr class="rule"><div style="display:flex;justify-content:space-between;align-items:center"><span class="eyebrow">Status</span><span class="stamp">CLASSIFIED</span></div>
      </div>
      <div class="card fade">${paras(cfg.welcome.text)}</div>
      ${songCard()}
      <button class="btn" data-act="activate">${esc(cfg.welcome.button)}</button>`;
  }

  function songCard() {
    const s = cfg.song;
    if (!s || (!s.url && !s.audio)) return "";
    const player = s.audio
      ? `<audio controls preload="none" src="${esc(s.audio)}" style="width:100%;margin-top:12px"></audio>`
      : `<a class="btn" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.button || "Spil sangen")}</a>
         <p class="muted" style="font-size:15px;margin:10px 0 0">Sangen åbner i Suno, hvor du også kan læse teksten. Vend tilbage hertil bagefter. Missionen venter.</p>`;
    const lyrics = s.lyrics ? `<details style="margin-top:12px"><summary class="eyebrow" style="cursor:pointer">Læs teksten</summary><div style="margin-top:10px">${paras(s.lyrics)}</div></details>` : "";
    return `<div class="card brass fade"><div class="eyebrow">Inden missionen begynder</div>
      <h2 class="mtitle" style="margin-bottom:4px">${esc(s.title || "Fødselsdagssang")}</h2>${player}${lyrics}</div>`;
  }

  function dossier() {
    const rows = (cfg.dossier || []).map(r => `<dt>${esc(r[0])}</dt><dd>${esc(fill(r[1]))}</dd>`).join("");
    return `<div class="card brass fade" style="margin-top:22px"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
      <div><div class="eyebrow">Fortroligt</div><h2 class="mtitle">Agentdossier</h2></div><span class="stamp">TOP SECRET</span></div>
      <dl class="dossier">${rows}</dl></div>
      <button class="btn" data-act="${P.dossierSeen ? "main" : "dossier-done"}">${P.dossierSeen ? "Tilbage" : "Åbn første mission"}</button>`;
  }

  function missionHead(c, stamp) {
    const intro = c.m.intro ? (c.si === 0 ? paras(c.m.intro) : `<details><summary class="eyebrow" style="cursor:pointer">Missionsbrief</summary><div style="margin-top:10px">${paras(c.m.intro)}</div></details>`) : "";
    return `<div class="card pass brass fade"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
      <span class="eyebrow">${esc(c.m.code)}</span><span class="stamp gold">${stamp || "ACTIVE"}</span></div>
      <h2 class="mtitle">${esc(c.m.title)}</h2>${schedule(c.m)}${intro}</div>`;
  }

  // Vejledende tidsplan (ingen nedtælling)
  function schedule(m) {
    const t = m.schedule;
    if (!t) return "";
    if (!t.from || !t.to) return t.note ? `<div class="sched"><div class="muted" style="font-size:15px">${esc(t.note)}</div></div>` : "";
    const mins = s => { const x = String(s).split(/[:.]/); return (+x[0]) * 60 + (+x[1] || 0); };
    const d = mins(t.to) - mins(t.from);
    const dur = d > 0 ? ` · ca. ${d >= 60 && d % 60 === 0 ? d / 60 + " t" : d > 60 ? Math.floor(d / 60) + " t " + (d % 60) + " min" : d + " min"}` : "";
    return `<div class="sched"><span class="eyebrow">Tidsplan</span> <span class="mono">${esc(t.from)}–${esc(t.to)}${dur}</span>
      ${t.note ? `<div class="muted" style="font-size:15px;margin-top:4px">${esc(t.note)}</div>` : ""}</div>`;
  }

  // ---------- Gå tilbage (kun visning – ændrer ikke progressionen) ----------
  function history() {
    const h = [];
    O.enabledMissions(cfg).forEach(m => {
      const steps = O.enabledSteps(m);
      steps.forEach((s, si) => { if (P.steps[k(m, s)]) h.push({ m, s, si, steps }); });
    });
    return h;
  }
  const backBtn = () => history().length ? `<button class="btn ghost small" data-act="back" style="margin-top:16px">← Forrige trin</button>` : "";
  function reviewView() {
    const h = history();
    reviewIdx = Math.max(0, Math.min(reviewIdx, h.length - 1));
    const c = h[reviewIdx];
    return `<div class="row" style="margin-top:16px"><button class="btn ghost small" data-act="back" ${reviewIdx === 0 ? "disabled" : ""}>← Forrige</button>
      <button class="btn ghost small" data-act="fwd" ${reviewIdx >= h.length - 1 ? "disabled" : ""}>Næste →</button></div>
      <p class="coords center" style="margin:8px 0 0">ARKIV · TRIN ${reviewIdx + 1} AF ${h.length}</p>
      ${missionHead(c, "ARKIV")}<div id="review">${renderers[c.s.type](c)}</div>
      <button class="btn ghost" data-act="reopen">Gå tilbage til dette trin</button>
      <button class="btn" data-act="resume">Tilbage til aktiv mission</button>`;
  }
  // Gør dette trin og alt efter det aktivt igen. Svar, billeder og åbnede breve bevares.
  function reopen(idx) {
    const h = history(), t = h[idx];
    if (!t) return;
    h.slice(idx).forEach(x => delete P.steps[k(x.m, x.s)]);
    const ms = O.enabledMissions(cfg);
    ms.slice(ms.indexOf(t.m)).forEach(m => delete P.missions[m.id]);
    P.finished = null;
    save();
  }

  function riddle(c) {
    const s = c.s, S = st(k(c.m, s));
    const head = s.heading ? `<h3>${esc(s.heading)}</h3>` : "";
    if (S.solved) return `<div class="card fade"><div class="granted-head">ACCESS GRANTED</div>${paras(s.successText)}${dest(s.destination)}
      <button class="btn" data-act="next">${esc(s.button || "Fortsæt")}</button></div>`;
    return `<div class="card fade">${head}${paras(s.text)}${s.code ? `<div class="codeblock">${esc(s.code)}</div>` : ""}
      ${answerForm(s.placeholder, s.answers, S.err)}${hints(s.hints, S.hints || 0)}</div>`;
  }

  function info(c) {
    const s = c.s;
    return `<div class="card fade">${s.heading ? `<h3>${esc(s.heading)}</h3>` : ""}${paras(s.text)}
      <button class="btn" data-act="next">${esc(s.button || "Fortsæt")}</button></div>`;
  }

  function photos(c) {
    const s = c.s, S = st(k(c.m, s)), has = S.has || {};
    const n = s.tasks.length, got = s.tasks.filter((t, i) => has[i]).length;
    const tasks = s.tasks.map((t, i) => `<div class="ptask ${has[i] ? "done" : ""}">
      <div class="ptask-head"><strong>${esc(t.title)}</strong><span class="check" aria-label="${has[i] ? "Billede tilføjet" : "Mangler billede"}">✓</span></div>
      ${paras(t.text)}${has[i] ? `<img class="thumb" id="th-${i}" alt="${esc(t.title)}">` : ""}
      <label class="btn ${has[i] ? "ghost small" : ""} filelabel">${has[i] ? "Tag billedet om" : "Tag eller vælg billede"}
        <input type="file" accept="image/*" data-photo="${i}"></label>
      <div class="pmsg" id="pm-${i}" aria-live="polite"></div></div>`).join("");
    return `<div class="card fade">${s.heading ? `<h3>${esc(s.heading)}</h3>` : ""}${tasks}
      <div class="pstatus">${got}/${n} ${n === 1 ? "efterretning" : "efterretninger"} indsamlet</div>
      <button class="btn" data-act="next" ${got < n ? "disabled" : ""}>${esc(s.button || "Transmittér")}</button>
      <p class="muted center" style="font-size:14px;margin-top:10px">Ved at transmittere bekræfter du, at ${n === 1 ? "opgaven er" : "opgaverne er"} gennemført.</p>
      ${(cfg.parentCodes || []).length ? `<details style="margin-top:14px"><summary class="eyebrow" style="cursor:pointer">Teamets kode</summary>
        <form data-form="skip" autocomplete="off" novalidate><label class="muted" for="skip" style="font-size:15px;display:block;margin-top:8px">Følger I med uden at tage billeder? Indtast jeres kode for at gå videre.</label>
        <input class="field" id="skip" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Kode">
        <button class="btn ghost small" type="submit">Gå videre uden billeder</button><div id="skipfb" aria-live="polite"></div></form></details>` : ""}</div>`;
  }

  function letterRow(s, S) {
    if (!s.showLetters) return "";
    const L = S.letters || [];
    return `<div class="letters" aria-label="Kodebogstaver">${s.questions.map((q, i) => L[i] ? `<span class="${S.newLetter === i ? "new" : ""}">${esc(L[i])}</span>` : `<span class="empty">·</span>`).join("")}</div>`;
  }

  function quiz(c) {
    const s = c.s, S = st(k(c.m, s)), qi = S.qi || 0, q = s.questions[qi];
    const head = s.heading ? `<h3>${esc(s.heading)}</h3>` : "";
    if (S.finished) return `<div class="card fade">${head}${letterRow(s, S)}${paras(s.doneText)}
      <button class="btn" data-act="next">${esc(s.button || "Fortsæt")}</button></div>`;
    const count = `<div class="qcount">SPØRGSMÅL ${qi + 1}/${s.questions.length}</div>`;
    if (S.await) return `<div class="card fade">${head}${count}<div class="granted-head" style="margin-top:10px">ACCESS GRANTED</div>
      ${paras(q.message)}${q.letter && s.showLetters ? `<p class="mono" style="color:var(--gold)">Kodebogstav modtaget: ${esc(q.letter)}</p>` : ""}${letterRow(s, S)}
      <button class="btn" data-act="quiz-next">${qi + 1 < s.questions.length ? "Næste spørgsmål" : "Fortsæt"}</button></div>`;
    const img = q.image ? `<img class="qimg" src="${esc(q.image)}" alt="Rejsebillede">` : (s.showLetters ? `<div class="qph">Rejsebillede mangler<br>(tilføjes i administratorpanelet)</div>` : "");
    return `<div class="card fade">${head}${qi === 0 && s.text ? paras(s.text) : ""}${letterRow(s, S)}${count}
      <div style="margin-top:10px">${img}${paras(q.question)}</div>
      ${answerForm("Indtast svar", q.answers, S.err)}${hints(q.hints, (S.hints || {})[qi] || 0)}</div>`;
  }

  function letters(c) {
    const s = c.s, S = st(k(c.m, s)), open = S.open || {};
    const all = s.letters.every((l, i) => open[i]);
    const env = s.letters.map((l, i) => `<button class="envelope ${open[i] ? "open" : ""}" data-act="letter" data-i="${i}" aria-expanded="${!!open[i]}">
      <div class="from">${esc(l.from)}</div>${open[i] ? `<div class="body">${esc(l.text)}</div>` : `<div class="tap">TRYK FOR AT ÅBNE</div><span class="seal">30</span>`}</button>`).join("");
    const end = all ? `<hr class="rule"><div class="fade">${paras(s.finalText)}<p class="center"><span class="stamp gold">${esc(s.status)}</span></p>
      <button class="btn" data-act="next">${esc(s.button || "Fortsæt")}</button></div>` : "";
    return `<div class="card fade">${s.heading ? `<h3>${esc(s.heading)}</h3>` : ""}${env}${end}</div>`;
  }

  const bottle = lines => `<svg class="illus" viewBox="0 0 140 280" role="img" aria-label="Flaske pebersnaps">
    <rect x="58" y="6" width="24" height="18" rx="3" fill="#8a2c22"/><path d="M60 24h20v40c0 10 30 20 30 50v140a14 14 0 0 1-14 14H44a14 14 0 0 1-14-14V114c0-30 30-40 30-50z" fill="#1d3a2c" stroke="#c9a45c" stroke-width="2"/>
    <path d="M40 120v120" stroke="#efe6d0" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>
    <rect x="38" y="140" width="64" height="86" rx="4" fill="#efe6d0" stroke="#c9a45c" stroke-width="2"/>
    <text x="70" y="168" text-anchor="middle" font-family="Georgia,serif" font-size="13" font-weight="700" fill="#1c1a14">${esc(lines[0] || "")}</text>
    <line x1="48" x2="92" y1="178" y2="178" stroke="#8a2c22"/>
    <text x="70" y="194" text-anchor="middle" font-family="monospace" font-size="6.5" fill="#1c1a14">${esc(lines[1] || "")}</text>
    <text x="70" y="208" text-anchor="middle" font-family="monospace" font-size="6.5" fill="#8a2c22">${esc(lines[2] || "")}</text></svg>`;

  const gin = `<svg class="illus" viewBox="0 0 160 220" role="img" aria-label="Gin og tonic">
    <path d="M30 30h100l-10 170a12 12 0 0 1-12 11H52a12 12 0 0 1-12-11z" fill="#cfe7dc" fill-opacity=".18" stroke="#efe6d0" stroke-width="2"/>
    <path d="M36 70h88l-7 128a8 8 0 0 1-8 7H51a8 8 0 0 1-8-7z" fill="#d9efe6" fill-opacity=".35"/>
    <rect x="50" y="80" width="28" height="26" rx="4" fill="#fff" fill-opacity=".45" transform="rotate(-10 64 93)"/><rect x="82" y="96" width="26" height="24" rx="4" fill="#fff" fill-opacity=".4" transform="rotate(12 95 108)"/>
    <circle cx="70" cy="150" r="3" fill="#fff" fill-opacity=".7"/><circle cx="92" cy="170" r="2.5" fill="#fff" fill-opacity=".7"/><circle cx="80" cy="185" r="2" fill="#fff" fill-opacity=".7"/>
    <path d="M100 46a30 30 0 0 1 40 30" fill="#9cc65a" stroke="#4d7a28" stroke-width="3"/><line x1="58" y1="10" x2="76" y2="160" stroke="#c9a45c" stroke-width="3"/></svg>`;

  function reveal(c) {
    const s = c.s, L = s.lines || [];
    let pic = "";
    if (s.card === "bottle") pic = bottle(L);
    else if (s.card === "gin") pic = gin;
    else pic = `${s.animation === "candles" ? `<div class="candles" aria-hidden="true">${[50, 80, 64, 96, 58, 74, 46].map((h, i) => `<div class="candle" style="height:${h}px;animation-delay:${i * .12}s"></div>`).join("")}</div>` : ""}
      <div class="ticket"><div class="t1">${esc(L[0] || "")}</div><div class="t2">${esc(L[1] || "")}</div><div class="perf"></div>
      ${L.slice(2).map(x => `<div class="meta">${esc(x)}</div>`).join("")}<div class="perf"></div><div class="barcode"></div></div>`;
    const practical = s.practical ? `<div class="practical"><div class="eyebrow">Praktisk information</div>${paras(s.practical)}</div>` : "";
    return `<div class="card fade">${s.heading ? `<h3>${esc(s.heading)}</h3>` : ""}${pic}${paras(s.text)}${dest(s.destination)}${practical}
      <button class="btn" data-act="next">${esc(s.button || "Fortsæt")}</button></div>`;
  }

  const renderers = { riddle, info, photos, quiz, letters, reveal };

  function passView(c) {
    const done = c.ms.filter(m => P.missions[m.id]);
    const stamps = done.map(m => `<div class="pstamp"><div><b>${esc(m.code)}</b>${esc(m.title)}<br>${time(P.missions[m.id])}</div></div>`).join("");
    const dests = [];
    c.ms.forEach(m => O.enabledSteps(m).forEach(s => { if (s.destination && s.destination.name && P.steps[k(m, s)]) dests.push(s.destination); }));
    if (!c.done && c.s.destination && st(k(c.m, c.s)).solved) dests.push(c.s.destination);
    return `<div class="card brass fade" style="margin-top:22px"><div class="eyebrow">Missionspas</div><h2 class="mtitle">Gennemførte missioner</h2>
      ${stamps ? `<div class="stamps">${stamps}</div>` : `<p class="muted">Ingen stempler endnu.</p>`}</div>
      ${dests.length ? `<div class="card"><h3>AFSLØREDE DESTINATIONER</h3>${dests.map(dest).join("")}</div>` : ""}
      <button class="btn ghost" data-act="dossier">Se agentdossier</button>
      <button class="btn" data-act="main">Tilbage til missionen</button>`;
  }

  function finale(c) {
    const stamps = c.ms.filter(m => P.missions[m.id]).map(m => `<div class="pstamp"><div><b>${esc(m.code)}</b>${esc(m.title)}<br>${time(P.missions[m.id])}</div></div>`).join("");
    return `<section class="center fade" style="padding:30px 0 8px">${compass}<h1 class="title">OPERATION 30</h1>
      <div class="subtitle">MISSION ACCOMPLISHED</div><div class="coords" style="margin-top:8px">${esc(cfg.date)}</div></section>
      <div class="card brass fade" style="font-family:var(--serif);font-size:21px;line-height:1.5">${paras(cfg.finale.text)}</div>
      <div class="card pass"><div class="eyebrow">Missionspas</div><h2 class="mtitle">${esc(fill(cfg.agentName))}</h2><div class="stamps">${stamps}</div></div>
      <div class="card"><h3>DAGENS EFTERRETNINGER</h3><div class="gallery" id="gallery"><p class="muted">Henter billeder…</p></div>
      <button class="btn" data-act="save-photos">Gem billederne</button><button class="btn ghost" data-act="report">Gem missionsrapport</button></div>`;
  }

  // ---------- Render ----------
  function render(scroll) {
    urls.splice(0).forEach(u => URL.revokeObjectURL(u));
    const c = current();
    let body;
    if (!P.started) body = welcome();
    else if (!P.dossierSeen || view === "dossier") body = dossier();
    else if (view === "log") body = passView(c);
    else if (reviewIdx != null && history().length) body = reviewView();
    else if (c.done) body = backBtn() + finale(c);
    else body = backBtn() + missionHead(c) + renderers[c.s.type](c);
    app.innerHTML = topbar(c) + `<main class="wrap">${body}</main>`;
    if (scroll) window.scrollTo(0, 0);
    if (reviewIdx != null && view === "main") {
      // Arkivvisning: fjern alt, der kan ændre noget
      const r = document.getElementById("review");
      if (r) {
        r.querySelectorAll('[data-act="next"],[data-act="hint"],[data-act="quiz-next"],form,label.filelabel,details,.pmsg').forEach(el => el.remove());
        r.querySelectorAll(".envelope").forEach(el => el.removeAttribute("data-act"));
        const h = history()[reviewIdx];
        if (h && h.s.type === "photos") loadThumbs(h);
      }
      return;
    }
    if (!c.done && c.s.type === "photos" && view === "main") loadThumbs(c);
    if (c.done && P.started && P.dossierSeen && view === "main") loadGallery(c);
  }

  async function loadThumbs(c) {
    const has = st(k(c.m, c.s)).has || {};
    for (const i of Object.keys(has)) {
      const blob = await O.getPhoto(k(c.m, c.s) + ":" + i);
      const el = document.getElementById("th-" + i);
      if (blob && el) { const u = URL.createObjectURL(blob); urls.push(u); el.src = u; }
    }
  }

  let galleryItems = [];
  async function loadGallery() {
    const g = document.getElementById("gallery");
    const list = await O.allPhotos();
    galleryItems = list.map(p => ({ name: "operation30-" + p.key.replace(/[^a-z0-9]+/gi, "-") + ".jpg", blob: p.blob, title: (P.photoTitles || {})[p.key] || "" }));
    if (!g) return;
    if (!galleryItems.length) { g.innerHTML = `<p class="muted">Ingen billeder gemt på denne enhed.</p>`; return; }
    g.innerHTML = galleryItems.map((p, i) => { const u = URL.createObjectURL(p.blob); urls.push(u); return `<a href="${u}" download="${esc(p.name)}" target="_blank"><img src="${u}" alt="${esc(p.title || "Billede " + (i + 1))}"></a>`; }).join("");
  }

  function download(blob, name) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  async function shareOrDownload(files) {
    try {
      if (navigator.canShare && navigator.canShare({ files })) { await navigator.share({ files, title: "Operation 30" }); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    files.forEach((f, i) => setTimeout(() => download(f, f.name), i * 400));
    toast("Hvis intet bliver gemt: tryk længe på et billede og vælg ‘Gem billede’.");
  }
  function report() {
    const c = current(), lines = ["OPERATION 30 – MISSIONSRAPPORT", cfg.date + " · " + cfg.city, "Agent: " + fill(cfg.agentName), ""];
    c.ms.forEach(m => {
      if (!P.missions[m.id]) return;
      lines.push(`${m.code} – ${m.title}  (gennemført ${time(P.missions[m.id])})`);
      O.enabledSteps(m).forEach(s => {
        const S = P.state[k(m, s)] || {};
        if (S.answer) lines.push("  Svar: " + S.answer);
        if (s.destination && s.destination.name) lines.push("  Destination: " + s.destination.name + ", " + s.destination.address);
      });
      lines.push("");
    });
    lines.push("MISSION ACCOMPLISHED");
    return new File([lines.join("\n")], "operation30-missionsrapport.txt", { type: "text/plain" });
  }

  // ---------- Handlinger ----------
  async function completeStep() {
    if (busy) return; busy = true;
    const c = current();
    P.steps[k(c.m, c.s)] = Date.now();
    const last = c.si === c.steps.length - 1;
    if (last) P.missions[c.m.id] = Date.now();
    const n = current();
    if (n.done && !P.finished) P.finished = Date.now();
    save();
    if (last) await overlay(n.done ? "OPERATION 30" : "MISSION UNLOCKED", n.done ? "Mission accomplished" : n.m.code);
    busy = false;
    render(true);
  }

  function wrongMsg(S) {
    const list = cfg.wrongMessages && cfg.wrongMessages.length ? cfg.wrongMessages : ["Efterretningerne stemmer ikke helt overens. Undersøg materialet igen, agent."];
    S.wrong = (S.wrong || 0) + 1;
    return list[(S.wrong - 1) % list.length];
  }

  async function onAnswer(form) {
    if (busy) return;
    const c = current(), S = st(k(c.m, c.s)), input = form.querySelector("#ans"), val = input.value;
    if (!val.trim()) { input.focus(); return; }
    let ok, answers;
    if (c.s.type === "quiz") { answers = c.s.questions[S.qi || 0].answers; } else answers = c.s.answers;
    ok = O.matches(val, answers);
    if (!ok) {
      S.err = wrongMsg(S); save();
      form.querySelector("#fb").innerHTML = `<div class="feedback err"><b>ACCESS DENIED</b>${esc(S.err)}</div>`;
      input.classList.remove("shake"); void input.offsetWidth; input.classList.add("shake");
      input.select();
      return;
    }
    S.err = ""; input.blur();
    if (c.s.type === "quiz") {
      const qi = S.qi || 0, q = c.s.questions[qi];
      S.letters = S.letters || []; if (q.letter) S.letters[qi] = q.letter;
      S.newLetter = qi; S.await = true;
      (S.answers = S.answers || [])[qi] = val;
      save(); render(true); return;
    }
    S.solved = true; S.answer = val; save();
    busy = true; await overlay("ACCESS GRANTED", c.s.destination && c.s.destination.name ? "Destination identificeret" : ""); busy = false;
    render(true);
  }

  async function onPhoto(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const c = current(), key = k(c.m, c.s), i = input.dataset.photo, msg = document.getElementById("pm-" + i);
    if (msg) msg.innerHTML = `<p class="mono muted" style="margin-top:8px">Behandler billede…</p>`;
    try {
      const blob = await O.compressToBlob(file);
      const stored = await O.putPhoto(key + ":" + i, blob);
      const S = st(key); (S.has = S.has || {})[i] = true;
      (P.photoTitles = P.photoTitles || {})[key + ":" + i] = c.s.tasks[i].title;
      save(); render();
      if (!stored) toast("Billedet er tilføjet, men kunne ikke gemmes permanent på enheden. Gem det også i din fotoapp.");
    } catch (e) {
      if (msg) msg.innerHTML = `<div class="feedback err"><b>FEJL</b>${esc(e.message || "Billedet kunne ikke tilføjes.")} Du kan også vælge et billede fra dit fotobibliotek.</div>`;
    }
    input.value = "";
  }

  let taps = 0, tapTimer;
  app.addEventListener("click", async e => {
    const b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    const act = b.dataset.act, c = current();
    if (act === "secret") { taps++; clearTimeout(tapTimer); tapTimer = setTimeout(() => taps = 0, 2500); if (taps >= 7) location.href = "admin.html"; return; }
    if (act === "activate") { P.started = true; P.startedAt = Date.now(); save(); render(true); }
    else if (act === "dossier-done") { P.dossierSeen = true; save(); busy = true; await overlay("MISSION UNLOCKED", c.m ? c.m.code : ""); busy = false; render(true); }
    else if (act === "main" || act === "log" || act === "dossier") { view = act; reviewIdx = null; render(true); }
    else if (act === "back") { reviewIdx = reviewIdx == null ? history().length - 1 : reviewIdx - 1; render(true); }
    else if (act === "fwd") { reviewIdx++; render(true); }
    else if (act === "resume") { reviewIdx = null; render(true); }
    else if (act === "reopen") {
      if (!b.dataset.armed) {
        b.dataset.armed = "1"; b.textContent = "Tryk igen for at bekræfte";
        setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = "Gå tilbage til dette trin"; } }, 4000);
        return;
      }
      reopen(reviewIdx); reviewIdx = null; render(true); toast("Du er tilbage ved dette trin. Dine svar og billeder er bevaret.");
    }
    else if (act === "next") completeStep();
    else if (act === "hint") {
      const S = st(k(c.m, c.s));
      if (c.s.type === "quiz") { S.hints = S.hints || {}; S.hints[S.qi || 0] = (S.hints[S.qi || 0] || 0) + 1; }
      else S.hints = (S.hints || 0) + 1;
      save(); render();
    }
    else if (act === "quiz-next") {
      const S = st(k(c.m, c.s));
      S.await = false; S.newLetter = null; S.qi = (S.qi || 0) + 1;
      if (S.qi >= c.s.questions.length) {
        S.qi = c.s.questions.length - 1;
        if (c.s.showLetters || c.s.doneText) { S.finished = true; save(); render(true); }
        else { save(); completeStep(); }
      } else { save(); render(true); }
    }
    else if (act === "letter") { const S = st(k(c.m, c.s)); (S.open = S.open || {})[b.dataset.i] = true; save(); render(); }
    else if (act === "save-photos") { if (galleryItems.length) shareOrDownload(galleryItems.map(p => new File([p.blob], p.name, { type: "image/jpeg" }))); else toast("Der er ingen billeder at gemme."); }
    else if (act === "report") shareOrDownload([report()]);
  });
  async function onSkip(form) {
    if (busy) return;
    const input = form.querySelector("#skip");
    if (!O.matches(input.value, cfg.parentCodes)) {
      form.querySelector("#skipfb").innerHTML = `<div class="feedback err"><b>ACCESS DENIED</b>Koden blev ikke genkendt.</div>`;
      input.select(); return;
    }
    const c = current(); st(k(c.m, c.s)).skipped = true; save();
    input.blur(); busy = true; await overlay("TEAM GODKENDT", "Fotoopgaven er sprunget over"); busy = false;
    completeStep();
  }
  app.addEventListener("submit", e => { e.preventDefault(); e.target.dataset.form === "skip" ? onSkip(e.target) : onAnswer(e.target); });
  app.addEventListener("change", e => { if (e.target.matches("input[type=file][data-photo]")) onPhoto(e.target); });

  // Hent ny konfiguration, når appen åbnes igen (fx efter administrator har publiceret ændringer)
  document.addEventListener("visibilitychange", async () => {
    if (document.visibilityState !== "visible" || busy) return;
    const n = await O.loadConfig();
    if (JSON.stringify(n) !== JSON.stringify(cfg) && !document.activeElement.matches("input")) { cfg = n; render(); }
  });

  (async function start() {
    cfg = await O.loadConfig();
    P = O.loadProgress();
    render();
  })();
})();
