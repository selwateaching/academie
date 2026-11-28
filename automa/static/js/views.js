/* Pages : en-tête, accueil, connexion, tableau de bord, parcours, leçons. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;
  const V = A.views;

  /* ---------- en-tête et pied de page ---------- */
  A.chrome = function (path) {
    path = path || A.currentPath();
    const u = A.S.user, cfg = A.S.config, me = A.S.me;
    const nav = [["/", "Accueil", u ? "/" : "/"], ["/parcours", "Parcours", "/parcours"], ["/modeles", "Modèles", "/modele"], ["/glossaire", "Glossaire", "/glossaire"]];
    if (u) { nav.push(["/projets", "Projets", "/projets"], ["/competences", "Compétences", "/competences"], ["/revision", "Révision", "/revision"], ["/classement", "Classement", "/classement"]); }
    if (u && ["admin", "manager"].includes(u.role)) nav.push(["/admin", u.role === "admin" ? "Administration" : "Mon équipe", "/admin"]);
    const active = p => p === "/" ? path === "/" : path.startsWith(p);
    $("#top").innerHTML = `<div class="wrap top-in">
      <a class="brand" href="#/"><span class="logo" aria-hidden="true">⚡</span><span>${esc(cfg.brand.name)}</span></a>
      <button class="menu-btn" aria-label="Menu" aria-expanded="false" aria-controls="nav">☰</button>
      <nav id="nav" class="nav" aria-label="Navigation principale">${nav.map(n => `<a href="#${n[0]}" class="${active(n[2]) ? "act" : ""}">${n[1]}</a>`).join("")}</nav>
      <div class="right">
        <button class="ic theme" aria-label="Changer de thème" title="Thème clair/sombre">◐</button>
        ${u ? `${me ? `<span class="xpchip" title="${esc(me.xp.title)}">Niv. ${me.xp.level} · ${me.xp.xp} XP</span>${me.streak ? `<span class="streak" title="Jours consécutifs">🔥 ${me.streak}</span>` : ""}` : ""}
          <a class="acct" href="#/profil">${esc(u.name.split(" ")[0])}</a>` : `<a class="btn ghost small" href="#/connexion">Connexion</a><a class="btn small" href="#/inscription">Créer un compte</a>`}
      </div></div>`;
    $(".menu-btn", $("#top")).onclick = e => { const n = $("#nav"); const o = n.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); };
    $$("#nav a").forEach(a => a.addEventListener("click", () => $("#nav").classList.remove("open")));
    $(".theme", $("#top")).onclick = () => { const cur = document.documentElement.dataset.theme || "dark"; const nx = cur === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = nx; try { localStorage.setItem("theme", nx); } catch (e) { /* ignore */ } };
    $("#foot").innerHTML = `<div class="wrap foot-in"><span>© ${new Date().getFullYear()} ${esc(cfg.brand.name)} · Formation n8n &amp; Make</span>
      <span class="warn-foot">Les attestations sont des attestations internes, non des certifications reconnues par l'État.</span><span><a href="#/tarifs">Offres</a> · <a href="#/verifier">Vérifier une attestation</a> · <a href="#/confidentialite">Confidentialité</a> · <a href="#/contact">Contact</a></span></div>`;
  };

  const counts = () => {
    const t = A.S.catalog.tracks;
    return { modules: t.reduce((a, x) => a + x.modules.length, 0), lessons: t.reduce((a, x) => a + x.modules.reduce((b, m) => b + m.lessons.length, 0), 0), ex: t.reduce((a, x) => a + x.exercise_count, 0) };
  };

  /* ---------- accueil (visiteur) ---------- */
  V.landing = async function (app, force) {
    if (A.S.user && !force) return V.dashboard(app);
    const c = counts(), cfg = A.S.config;
    app.innerHTML = `
    <section class="hero"><div class="wrap hero-in">
      <div><span class="chip alt">Formation pratique · n8n + Make</span>
        <h1>${esc(cfg.brand.tagline)}</h1>
        <p class="lead">Des cours courts, des quiz, un <strong>simulateur de scénarios</strong> où l'on pose les briques pour de vrai, ${A.S.config.missions.total} projets professionnels (facturation, CRM, rendez-vous, assistant IA, stock, agence, garage…) à réussir sur Make ET n8n, avec Airtable comme base de données. Terminez par un examen et une <strong>attestation vérifiable</strong>.</p>
        <p class="cta"><a class="btn big" href="#/inscription">Commencer gratuitement</a><a class="btn big ghost" href="#/parcours">Voir le programme</a></p>
        <ul class="stats"><li><strong>${c.modules}</strong> modules</li><li><strong>${c.lessons}</strong> leçons</li><li><strong>${c.ex}</strong> exercices</li><li><strong>${A.S.catalog.tracks.length}</strong> parcours</li><li><strong>${A.S.config.missions.total}</strong> projets réels</li></ul></div>
      <div class="hero-art" aria-hidden="true">${heroArt()}</div></div></section>

    <section class="wrap sect"><h2>Apprendre en faisant, pas en regardant</h2><div class="grid3">
      ${feat("🧩", "Simulateur de scénarios", "Posez les nœuds (n8n) ou modules (Make) dans le bon ordre, réglez-les, puis lancez une exécution simulée pas à pas.")}
      ${feat("🎯", A.S.config.missions.total + " projets professionnels", "Facturation, CRM, rendez-vous, assistant IA, stock, agence immobilière, garage, organisme de formation, système complet… chaque cas se construit sur n8n ET sur Make.")}
      ${feat("✍️", "Expressions et formules", "Écrivez de vraies expressions {{ $json.champ }} et {{1.champ}} : la correction accepte les variantes d'écriture.")}
      ${feat("🐞", "Trouver le bug", "Doublons, route de secours oubliée, erreur 429 : diagnostiquez des scénarios cassés, comme au travail.")}
      ${feat("📊", "ROI et modèles prêts à l'emploi", "Calculez le gain mensuel de chaque automatisation, téléchargez un squelette de workflow n8n à importer.")}
      ${feat("🎓", "Examens et attestations", "Examen chronométré par parcours, attestation avec code de vérification public, diplôme final.")}
    </div></section>

    <section class="wrap sect"><h2>Cinq parcours complémentaires</h2><div class="grid2">${A.S.catalog.tracks.map(t => `
      <a class="card track-card" href="#/parcours/${t.id}" style="--tc:${t.color}"><span class="ti">${t.icon}</span><div><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p>
      <p class="tiny">${t.modules.length} modules · ${t.exercise_count} exercices · ${esc(t.audience)}</p></div></a>`).join("")}</div></section>

    <section class="wrap sect"><h2>n8n ou Make ? Vous apprenez les deux</h2>
      <div class="card"><p>Même logique, vocabulaire différent : <strong>nœud / module</strong>, <strong>item / bundle</strong>, <strong>Switch / Router</strong>, <strong>Split Out / Iterator</strong>. Le simulateur adapte les noms, les briques disponibles et les pièges de chaque outil (par exemple l'Iterator de Make, inutile sur n8n).</p>
      <p><a class="btn ghost" href="#/glossaire">Voir le comparatif détaillé</a></p></div></section>

    <section class="wrap sect"><h2>Questions fréquentes</h2><div class="faq">
      ${faq("Faut-il savoir programmer ?", "Non. Les modules n8n abordent les expressions JavaScript simples pas à pas, et Make se pilote surtout à la souris. Le nœud Code n'est présenté qu'en dernier recours.")}
      ${faq("Y a-t-il de vraies connexions à Gmail ou Sheets ?", "Non : le simulateur est un environnement d'entraînement sans risque. Les modèles téléchargeables vous servent ensuite à passer à vos vrais outils.")}
      ${faq("Combien de temps faut-il ?", "Environ 8 à 10 heures de lecture et de pratique pour un parcours d'outil, plus une heure par mission.")}
      ${faq("Les attestations sont-elles vérifiables ?", "Oui : chaque certificat porte un code que n'importe qui peut contrôler sur la page « Vérifier une attestation ».")}
    </div></section>
    <section class="wrap sect"><div class="card cta-card"><h2>Prêt·e à automatiser votre premier process ?</h2><p><a class="btn big" href="#/inscription">Créer mon compte</a></p></div></section>`;
  };
  const feat = (i, t, d) => `<div class="card feat"><div class="fi">${i}</div><h3>${t}</h3><p>${d}</p></div>`;
  const faq = (q, a) => `<details class="card"><summary>${q}</summary><p>${a}</p></details>`;
  function heroArt() {
    const n = (x, y, ic, c) => `<g transform="translate(${x} ${y})"><rect width="64" height="64" rx="16" fill="${c}"/><text x="32" y="43" text-anchor="middle" font-size="30">${ic}</text></g>`;
    return `<svg viewBox="0 0 420 300" role="img" aria-label="Schéma d'un scénario : e-mail, extraction, tableau, notification"><defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
      <g stroke="currentColor" stroke-width="3" fill="none" marker-end="url(#ar)" opacity=".55"><path d="M84 62H138"/><path d="M202 62H228Q250 62 250 90V122"/><path d="M250 186V212Q250 240 278 240H312"/><path d="M170 94V150Q170 182 138 182H112"/></g>
      ${n(20, 30, "📧", "#0e8f9c")}${n(142, 30, "🧾", "#14b8a6")}${n(218, 122, "📊", "#1e4fa3")}${n(316, 208, "💬", "#ff9f43")}${n(48, 150, "🔀", "#0f2a5c")}
      <text x="210" y="285" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">Un scénario = un déclencheur + des actions</text></svg>`;
  }

  /* ---------- connexion / inscription ---------- */
  V.auth = async function (app, mode) {
    if (A.S.user) return A.go("/");
    const reg = mode === "register";
    app.innerHTML = `<div class="wrap narrow"><div class="card auth">
      <h1>${reg ? "Créer mon compte" : "Connexion"}</h1>
      <form id="f" novalidate>
        ${reg ? `<label>Prénom et nom <small>(affichés sur votre attestation)</small><input name="name" autocomplete="name" required maxlength="60"></label>` : ""}
        <label>Adresse e-mail<input name="email" type="email" autocomplete="email" required></label>
        <label>Mot de passe${reg ? " <small>(8 caractères minimum)</small>" : ""}<input name="password" type="password" autocomplete="${reg ? "new-password" : "current-password"}" required minlength="8"></label>
        ${reg ? `<label>Code d'organisation <small>${A.S.config.open_registration ? "(facultatif — donné par votre responsable de formation)" : "(obligatoire)"}</small><input name="org_code" autocomplete="off" maxlength="24"></label>` : ""}
        <div class="fb bad" id="err" hidden></div>
        <button class="btn big" type="submit">${reg ? "Créer mon compte" : "Se connecter"}</button>
      </form>
      <p class="tiny center">${reg ? `Déjà inscrit·e ? <a href="#/connexion">Connexion</a>` : `Pas encore de compte ? <a href="#/inscription">Inscription</a> · <a href="#" id="forgot">Mot de passe oublié</a>`}</p></div></div>`;
    $("#f").onsubmit = async e => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(e.target)); const err = $("#err");
      err.hidden = true;
      try {
        const r = await A.post(reg ? "/api/register" : "/api/login", d);
        A.S.user = r.user; await A.refreshMe(); A.chrome();
        const after = sessionStorage.getItem("after"); sessionStorage.removeItem("after");
        A.go(after && after !== "/connexion" ? after : "/");
      } catch (x) { err.textContent = x.message; err.hidden = false; }
    };
    const f = $("#forgot");
    if (f) f.onclick = ev => {
      ev.preventDefault();
      const m = A.modal(`<h2>Mot de passe oublié</h2><p class="tiny">Votre responsable de formation recevra la demande et vous communiquera un mot de passe temporaire.</p><label>Votre e-mail<input id="fe" type="email"></label><p><button class="btn" id="fg">Envoyer la demande</button></p><div id="fo"></div>`);
      $("#fg", m.el).onclick = async () => { const r = await A.post("/api/forgot", { email: $("#fe", m.el).value }); $("#fo", m.el).innerHTML = `<div class="fb good">${esc(r.message)}</div>`; };
    };
  };

  /* ---------- tableau de bord ---------- */
  V.dashboard = async function (app) {
    const p = await A.get("/api/progress");
    A.S.progress = p; await A.refreshMe(); A.chrome("/");
    const u = A.S.user, cat = A.S.catalog;
    const maxXp = Math.max(30, ...p.activity.map(a => a.xp));
    const earned = new Set(p.badges);
    app.innerHTML = `<div class="wrap">
      <div class="dash-top"><div><h1>Bonjour ${esc(u.name.split(" ")[0])} 👋</h1><p class="muted">${p.streak ? `🔥 ${A.plural(p.streak, "jour", "jours")} d'affilée` : "Une leçon aujourd'hui lance votre série !"}</p></div>
        <div class="card lvlcard">${A.levelBar(p.xp)}</div></div>
      <div class="grid2 dash-row">
        <div class="card next">${p.next ? `<span class="chip">Reprendre</span><h2>${esc(p.next.title)}</h2><p class="muted">${esc(p.next.module)}</p><p><a class="btn" href="#/lecon/${p.next.lesson}">Continuer →</a></p>` : `<h2>🎉 Tout est lu !</h2><p>Passez les examens et les missions pour décrocher vos certificats.</p>`}</div>
        <div class="card"><h3>Activité (14 jours)</h3><div class="spark" role="img" aria-label="XP gagnés par jour">${p.activity.map(a => `<div class="sp" title="${a.day} : ${a.xp} XP"><i style="height:${Math.max(4, Math.round(a.xp * 100 / maxXp))}%" class="${a.xp ? "on" : ""}"></i></div>`).join("")}</div>
          ${p.review_count ? `<p><a class="btn ghost small" href="#/revision">🔁 ${A.plural(p.review_count, "question à réviser", "questions à réviser")}</a></p>` : `<p class="tiny">Aucune question à réviser : bravo.</p>`}</div></div>
      <h2>Mes parcours</h2><div class="grid2">${cat.tracks.map(t => { const tp = p.tracks[t.id]; const cert = p.certificates.find(c => c.track === t.id); return `
        <a class="card track-card" href="#/parcours/${t.id}" style="--tc:${t.color}"><span class="ti">${t.icon}</span><div style="flex:1"><h3>${esc(t.title)} ${cert ? `<span class="chip ok">🎓 attestation obtenue</span>` : ""}</h3>
        ${A.pct(tp.pct, t.title)}<p class="tiny">${tp.lessons_done}/${tp.lessons} leçons · ${tp.solved}/${tp.exercises} exercices${t.id === "miss" ? ` · missions ${tp.missions_solved}/${tp.missions_total}` : ""}</p></div></a>`; }).join("")}</div>
      ${p.certificates.length ? `<h2>Mes attestations</h2><div class="grid3">${p.certificates.map(c => `<a class="card cert-mini" href="#/certificat/${c.code}"><span>🎓</span><strong>${esc(A.trackTitle(c.track))}</strong><span class="tiny">${A.fmtDate(c.issued_at)} · ${c.score} %</span></a>`).join("")}</div>` : ""}
      <h2>Badges</h2><div class="badges">${Object.entries(A.S.config.badges).map(([k, b]) => `<div class="badge ${earned.has(k) ? "on" : ""}" title="${esc(b.desc)}"><span>${b.icon}</span><strong>${esc(b.title)}</strong><small>${esc(b.desc)}</small></div>`).join("")}</div></div>`;
  };

  /* ---------- catalogue ---------- */
  V.catalog = async function (app) {
    const cat = A.S.catalog; const p = A.S.user ? await A.get("/api/progress") : null;
    app.innerHTML = `<div class="wrap"><h1>Parcours de formation</h1><p class="lead muted">Commencez par les fondamentaux, choisissez n8n et/ou Make, puis passez aux missions et à l'IA.</p>
      <div class="grid2">${cat.tracks.map(t => { const tp = p && p.tracks[t.id]; return `<a class="card track-card" href="#/parcours/${t.id}" style="--tc:${t.color}"><span class="ti">${t.icon}</span><div style="flex:1"><h3>${esc(t.title)}</h3><p>${esc(t.summary)}</p>
        ${tp ? A.pct(tp.pct, t.title) : ""}<p class="tiny">${t.modules.length} modules · ${t.exercise_count} exercices${t.exam_questions ? ` · examen de ${t.exam_questions} questions` : ""}</p></div></a>`; }).join("")}</div></div>`;
  };

  V.track = async function (app, id) {
    const t = A.S.catalog.tracks.find(x => x.id === id); if (!t) throw new Error("Parcours introuvable.");
    const p = A.S.user ? await A.get("/api/progress") : null; const tp = p && p.tracks[id];
    const done = new Set(p ? p.done_lessons : []); const solved = new Set(p ? p.solved : []);
    const free = A.S.catalog.free_modules; const locked = m => free && A.S.user && A.S.user.plan !== "pro" && !A.S.user.org_id && !["admin", "manager"].includes(A.S.user.role) && !free.includes(m.id);
    app.innerHTML = `<div class="wrap" style="--tc:${t.color}"><p class="crumb"><a href="#/parcours">Parcours</a> › ${esc(t.title)}</p>
      <div class="track-head"><span class="ti big">${t.icon}</span><div><h1>${esc(t.title)}</h1><p class="lead muted">${esc(t.summary)}</p>${tp ? `${A.pct(tp.pct, t.title)}<p class="tiny">${tp.pct} % · ${tp.lessons_done}/${tp.lessons} leçons · ${tp.solved}/${tp.exercises} exercices</p>` : `<p><a class="btn" href="#/inscription">Créer un compte pour suivre ma progression</a></p>`}</div></div>
      ${t.modules.map((m, mi) => { const mp = tp && tp.modules[m.id]; const lk = locked(m); return `<div class="card module ${lk ? "locked" : ""}"><div class="mod-h"><span class="mi">${m.icon}</span><div style="flex:1"><h2>${mi + 1}. ${esc(m.title)} ${lk ? `<span class="chip">🔒 offre complète</span>` : ""}</h2><p class="muted">${esc(m.summary)}</p>
        <p class="tiny"><span class="chip">${esc(m.level)}</span> ${m.minutes} min · ${m.lessons.length} leçons · ${m.lessons.reduce((a, l) => a + l.exercises.length, 0)} exercices</p></div>${mp ? `<div class="mpct">${mp.pct}%</div>` : ""}</div>
        ${mp ? A.pct(mp.pct, m.title) : ""}
        <ul class="lessons">${m.lessons.map(l => { const ok = done.has(l.id); const ex = l.exercises.filter(e => solved.has(e)).length; return `<li><a href="#/lecon/${l.id}"><span class="ck ${ok ? "on" : ""}">${ok ? "✓" : ""}</span><span class="lt">${esc(l.title)}</span><span class="tiny">${l.minutes} min${l.exercises.length ? ` · ${ex}/${l.exercises.length} ex.` : ""}</span></a></li>`; }).join("")}</ul></div>`; }).join("")}
      ${t.exam ? `<div class="card exam-card"><h2>🎓 Examen et attestation</h2><p>${t.exam_questions} questions tirées au hasard · ${A.S.config.exam.minutes} minutes · réussite à ${A.S.config.exam.pass} %. L'attestation est délivrée après réussite de l'examen <strong>et</strong> lecture d'au moins 80 % des leçons du parcours.</p>
        <p>${A.S.user ? `<a class="btn" href="#/examen/${t.id}">Passer l'examen</a>` : `<a class="btn" href="#/inscription">Créer un compte</a>`}</p></div>` :
        `<div class="card exam-card"><h2>🎓 Attestation « Praticien·ne »</h2><p>Réussissez <strong>${A.S.config.missions.required} projets sur ${A.S.config.missions.total}</strong> (sur n8n ou Make, peu importe) : l'attestation est délivrée automatiquement. ${tp ? `Vous en êtes à <strong>${tp.missions_solved}/${tp.missions_total}</strong>.` : ""}</p></div>`}</div>`;
  };

  /* ---------- leçon ---------- */
  V.lesson = async function (app, id) {
    const L = await A.get(`/api/lessons/${id}`);
    const cat = A.S.catalog; const track = cat.tracks.find(t => t.id === L.module.track);
    const solvedHere = new Set(L.exercises.filter(e => e.state.solved).map(e => e.id));
    app.innerHTML = `<div class="wrap lesson" style="--tc:${track.color}"><p class="crumb"><a href="#/parcours">Parcours</a> › <a href="#/parcours/${track.id}">${esc(track.title)}</a> › ${esc(L.module.title)}</p>
      <article class="card prose"><div class="lh"><h1>${esc(L.title)}</h1><span class="chip">⏱ ${L.minutes} min</span></div>
        ${L.objectives && L.objectives.length ? `<aside class="obj"><strong>🎯 À la fin de cette leçon, vous saurez :</strong><ul>${L.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul><p class="tiny">Prérequis : ${esc(L.prereq)}</p></aside>` : ""}
        ${(L.videos || []).map(v => `<figure class="vid"><video controls preload="metadata" playsinline src="${esc(v.src)}" aria-label="${esc(v.title)}">${v.captions ? `<track kind="subtitles" srclang="fr" label="Français" src="${esc(v.captions)}" default>` : ""}</video><figcaption class="tiny">🎬 ${esc(v.title)} — ${v.kind === "explainer" ? "vidéo d'explication avec voix et sous-titres" : "démonstration dans le simulateur AutomaLab, sous-titrée, sans voix"} · <a href="${esc(v.transcript)}" target="_blank" rel="noopener">texte de la vidéo</a></figcaption></figure>`).join("")}
        ${A.md(L.body)}</article>
      ${L.exercises.length ? `<section><h2>À vous de jouer <span class="tiny" id="exc">(${solvedHere.size}/${L.exercises.length})</span></h2><div id="exs"></div></section>` : ""}
      <div class="card notes"><label for="note"><strong>📝 Mes notes</strong> <small>(enregistrées automatiquement)</small></label><textarea id="note" rows="3" maxlength="4000" placeholder="Ce que je veux retenir…">${esc(L.note)}</textarea></div>
      <div class="lesson-nav"><div>${L.prev ? `<a class="btn ghost" href="#/lecon/${L.prev}">← Précédente</a>` : ""}</div>
        <div class="mid"><button class="btn ${L.done ? "ghost" : ""}" id="done">${L.done ? "✓ Leçon lue" : "Marquer comme lue (+5 XP)"}</button>${A.S.config.coach ? ` <button class="btn ghost" id="coach">🤖 Coach</button>` : ""} <button class="btn ghost" id="prt">🖨 Fiche à imprimer</button>${id.startsWith("x-") ? ` <a class="btn accent" href="#/projets/${id.slice(2)}">📤 Remettre ce projet</a>` : ""}</div>
        <div>${L.next ? `<a class="btn ghost" href="#/lecon/${L.next}">Suivante →</a>` : ""}</div></div></div>`;
    const box = $("#exs");
    if (box) L.exercises.forEach(ex => box.appendChild(A.ex.mount(ex, { lessonId: id, onSolved: eid => { solvedHere.add(eid); $("#exc").textContent = `(${solvedHere.size}/${L.exercises.length})`; } })));
    $("#done").onclick = async e => {
      const r = await A.post(`/api/lessons/${id}/done`); A.celebrate(r);
      e.target.textContent = "✓ Leçon lue"; e.target.classList.add("ghost"); await A.refreshMe(); A.chrome();
    };
    $("#prt").onclick = () => { try { window.print(); } catch (e) { A.toast("Impression indisponible ici.", "warn"); } };
    const coach = $("#coach"); if (coach) coach.onclick = () => A.coachDialog({ lesson_id: id });
    let t; $("#note").oninput = e => { clearTimeout(t); t = setTimeout(() => A.put(`/api/lessons/${id}/note`, { text: e.target.value }).catch(() => { }), 700); };
  };
})();
