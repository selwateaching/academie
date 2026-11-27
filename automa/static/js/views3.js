/* Pages : projets à remettre, grille de compétences, portfolio, offres. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;
  const V = A.views;
  const STATUS = { submitted: ["⏳ En attente de correction", "warn"], validated: ["✔ Validé", "ok"], revision: ["↩ À reprendre", "bad"] };
  const safeLink = u => /^https?:\/\//.test(u || "") ? esc(u) : "";

  /* ---------- espace projets ---------- */
  V.projects = async function (app, preset) {
    const [list, recipes] = await Promise.all([A.get("/api/projects"), A.get("/api/recipes")]);
    const titles = Object.fromEntries(recipes.map(r => [r.id, r.title]));
    const rubric = A.S.config.rubric;
    app.innerHTML = `<div class="wrap"><h1>📤 Espace projets</h1>
      <p class="lead muted">Remettez vos réalisations : un responsable les corrige, vous donne un retour, et les projets validés alimentent votre <a href="#/portfolio">portfolio</a>.</p>
      <div class="grid2"><div class="card"><h2>Remettre un projet</h2><form id="pf">
        <label>Projet<select name="mission" required><option value="">— choisir —</option><optgroup label="Projets professionnels">${recipes.map(r => `<option value="${r.id}" ${preset === r.id ? "selected" : ""}>${esc(r.title)}</option>`).join("")}</optgroup>
          <optgroup label="Autres"><option value="final" ${preset === "final" ? "selected" : ""}>🏁 Projet final d'évaluation</option><option value="libre" ${preset === "libre" ? "selected" : ""}>Projet libre (pour votre portfolio)</option></optgroup></select></label>
        <label>Titre<input name="title" required minlength="3" maxlength="120" placeholder="Ex. Archivage automatique des factures"></label>
        <label>Outil principal<select name="platform"><option value="make">Make</option><option value="n8n">n8n</option><option value="airtable">Airtable</option><option value="autre">Autre / mixte</option></select></label>
        <label>Description <small>(objectif, étapes, gestion des erreurs, résultat obtenu)</small><textarea name="description" rows="6" required minlength="40" maxlength="4000"></textarea></label>
        <label>Lien <small>(facultatif : vidéo d'écran, capture, blueprint ou export partagé)</small><input name="link" type="url" placeholder="https://…"></label>
        <div id="pe"></div><button class="btn accent">Remettre mon projet</button></form></div>
        <div class="card"><h2>🏁 Projet final : grille d'évaluation</h2><p class="tiny">Le projet final est noté par un responsable sur ces critères. Sa validation, avec toutes les attestations de parcours, débloque l'attestation « Expert·e en automatisation et IA ».</p>
        <ol class="rubric">${rubric.map(r => `<li>${esc(r)}</li>`).join("")}</ol></div></div>
      <h2>Mes remises</h2>${list.length ? list.map(p => { const st = STATUS[p.status]; return `<div class="card"><div class="lh"><strong>${esc(p.title)}</strong><span class="chip ${st[1]}">${st[0]}</span></div>
        <p class="tiny">${esc(titles[p.mission] || (p.mission === "final" ? "Projet final" : "Projet libre"))} · ${esc(p.platform)} · ${esc(p.date)}${p.score !== null ? ` · note ${p.score}/100` : ""}</p>
        <p>${esc(p.description)}</p>${safeLink(p.link) ? `<p><a href="${safeLink(p.link)}" target="_blank" rel="noopener noreferrer">🔗 Voir le livrable</a></p>` : ""}${p.feedback ? `<div class="fb note"><strong>Retour du correcteur :</strong> ${esc(p.feedback)}</div>` : ""}</div>`; }).join("") : `<p class="muted">Aucune remise pour l'instant.</p>`}</div>`;
    $("#pf").onsubmit = async e => {
      e.preventDefault();
      try { await A.post("/api/projects", Object.fromEntries(new FormData(e.target))); A.toast("Projet remis ✔ Un responsable va le corriger."); V.projects(app, ""); }
      catch (x) { $("#pe").innerHTML = `<div class="fb bad">${esc(x.message)}</div>`; }
    };
  };

  /* ---------- grille de compétences ---------- */
  V.skills = async function (app) {
    const r = await A.get("/api/skills");
    const done = r.skills.filter(s => s.level === "Acquis").length;
    app.innerHTML = `<div class="wrap"><h1>🎯 Grille de compétences</h1><p class="lead muted">Calculée automatiquement à partir de vos leçons lues et exercices réussis. « Acquis » à partir de 80 %.</p>
      <div class="card"><strong>${done}/${r.skills.length}</strong> compétences acquises ${A.pct(Math.round(done * 100 / r.skills.length), "Compétences acquises")}</div>
      <div class="skills">${r.skills.map(s => `<div class="card skill ${s.level === "Acquis" ? "ok" : s.level === "En cours" ? "mid" : ""}"><div class="lh"><strong>${esc(s.title)}</strong><span class="chip ${s.level === "Acquis" ? "ok" : s.level === "En cours" ? "warn" : ""}">${s.level}</span></div>
        <p class="tiny">${esc(s.desc)}</p>${A.pct(s.pct, s.title)}<p class="tiny">${s.pct} %</p></div>`).join("")}</div>
      <p class="tiny">Cette grille documente vos acquis dans le dispositif de formation. Elle ne constitue pas une certification professionnelle reconnue par l'État.</p></div>`;
  };

  /* ---------- portfolio ---------- */
  V.portfolio = async function (app) {
    const [r, recipes] = await Promise.all([A.get("/api/portfolio"), A.get("/api/recipes")]);
    const titles = Object.fromEntries(recipes.map(x => [x.id, x.title]));
    app.innerHTML = `<div class="wrap"><div class="lh"><h1>🗂️ Portfolio de ${esc(r.name)}</h1><a class="btn ghost small noprint" href="#/projets">+ Remettre un projet</a></div>
      <p class="muted">Projets validés par un correcteur.</p>
      ${r.projects.length ? `<div class="grid2">${r.projects.map(p => `<div class="card"><div class="lh"><strong>${esc(p.title)}</strong><span class="chip ok">${p.score !== null ? p.score + "/100" : "Validé"}</span></div>
        <p class="tiny">${esc(titles[p.mission] || (p.mission === "final" ? "Projet final" : "Projet libre"))} · ${esc(p.platform)} · ${esc(p.date)}</p><p>${esc(p.description)}</p>
        ${safeLink(p.link) ? `<p><a href="${safeLink(p.link)}" target="_blank" rel="noopener noreferrer">🔗 Voir le livrable</a></p>` : ""}${p.feedback ? `<p class="tiny">💬 ${esc(p.feedback)}</p>` : ""}</div>`).join("")}</div>
        <p class="center noprint"><button class="btn ghost" id="pp">🖨 Imprimer le portfolio</button></p>` : `<div class="card center"><h2>Aucun projet validé pour l'instant</h2><p>Réalisez un projet, remettez-le : une fois validé, il apparaîtra ici.</p><p><a class="btn" href="#/parcours/miss">Voir les projets</a></p></div>`}</div>`;
    const pp = $("#pp"); if (pp) pp.onclick = () => { try { window.print(); } catch (e) { /* ignore */ } };
  };

  /* ---------- offres ---------- */
  V.pricing = async function (app) {
    const cfg = A.S.config, u = A.S.user, planLabel = { free: "Découverte", make: "Make", n8n: "n8n avancé", expert: "Expert", pro: "Expert" };
    app.innerHTML = `<div class="wrap"><h1>Trois offres, un seul objectif : savoir construire des automatisations professionnelles</h1>
      <p class="lead muted">${cfg.paid ? "Le premier module de chaque parcours est gratuit." : "Sur cette plateforme, l'ensemble des contenus est actuellement ouvert."}</p>
      <div class="grid3">${cfg.offers.map((o, i) => `<div class="card plan ${o.id === "expert" ? "hl" : ""}"><span class="chip ${o.id === "expert" ? "alt" : ""}">Offre ${i + 1}</span><h3>${esc(o.title)}</h3><p class="muted">${esc(o.audience)}</p>
        <ul>${o.tracks.map(t => `<li>${esc(A.trackTitle(t))}</li>`).join("")}</ul><p class="tiny">≈ ${o.hours} h de cours (hors exercices, projets et travail personnel)</p>
        <p class="price">${o.price ? esc(o.price) : "Tarif sur demande"}</p>
        ${u && cfg.paid ? (u.plan === o.id || (o.id === "expert" && u.plan === "pro") ? `<p class="chip ok">✓ Votre offre</p>` : `<p><button class="btn ${o.id === "expert" ? "accent" : ""}" data-plan="${o.id}">Activer (démo)</button></p>`) : `<p><a class="btn ghost" href="#/contact">Nous contacter</a></p>`}</div>`).join("")}</div>
      ${u ? `<p class="tiny">Votre offre actuelle : ${esc(planLabel[u.plan] || u.plan)}.</p>` : ""}
      <div class="card"><h3>Équipe / entreprise</h3><p>Code d'organisation et places, tableau de bord du responsable, correction des projets, export CSV de la progression, marque blanche (nom, couleur, émetteur des attestations).</p><p><a class="btn ghost" href="#/contact">Parler de votre projet de formation</a></p></div>
      ${cfg.paid ? `<p class="tiny">Mode démonstration : « Activer » change l'offre sans paiement. Branchez un prestataire de paiement avant la mise en vente.</p>` : ""}</div>`;
    $$("[data-plan]").forEach(b => b.onclick = async () => { await A.post("/api/upgrade", { plan: b.dataset.plan }); await A.refreshMe(); A.S.user.plan = b.dataset.plan; A.toast("Offre activée ✔"); A.go("/parcours"); });
  };
})();
