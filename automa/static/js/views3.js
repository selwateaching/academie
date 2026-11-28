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

  /* ---------- offres et paiement ---------- */
  V.pricing = async function (app) {
    await A.refreshMe();
    const cfg = A.S.config, u = A.S.user, owned = new Set((u ? u.plan : "").split(",").filter(Boolean));
    const hasAll = owned.has("expert") || owned.has("pro");
    const anyProvider = cfg.offers.some(o => o.providers.length);
    app.innerHTML = `<div class="wrap"><h1>Trois offres, un seul objectif : savoir construire des automatisations professionnelles</h1>
      <p class="lead muted">${cfg.paid ? "Le premier module de chaque parcours est gratuit. Paiement unique, accès sans limite de durée." : "Sur cette plateforme, l'ensemble des contenus est actuellement ouvert."}</p>
      ${cfg.paid && anyProvider && cfg.payment_test ? `<div class="fb note"><strong>Mode test :</strong> aucun vrai paiement n'est débité. Carte de test Stripe : <code>4242 4242 4242 4242</code>, date de fin dans le futur, code de sécurité au choix. Pour Chargily, utilisez les moyens de paiement de test fournis par Chargily.</div>` : ""}
      <div class="grid3">${cfg.offers.map((o, i) => { const mine = hasAll || owned.has(o.id); return `<div class="card plan ${o.id === "expert" ? "hl" : ""}"><span class="chip ${o.id === "expert" ? "alt" : ""}">Offre ${i + 1}</span><h3>${esc(o.title)}</h3><p class="muted">${esc(o.audience)}</p>
        <ul>${o.tracks.map(t => `<li>${esc(A.trackTitle(t))}</li>`).join("")}</ul><p class="tiny">≈ ${o.hours} h de cours (hors exercices, projets et travail personnel)</p>
        <p class="price">${o.price ? esc(o.price) : "Tarif sur demande"}</p>
        ${!cfg.paid ? "" : !u ? `<p><a class="btn" href="#/inscription">Créer un compte pour acheter</a></p>` : mine ? `<p class="chip ok">✓ Vous y avez accès</p>` : `<div class="buy">
          ${o.providers.includes("stripe") ? `<button class="btn ${o.id === "expert" ? "accent" : ""}" data-plan="${o.id}" data-prov="stripe">💳 Payer par carte</button>` : ""}
          ${o.providers.includes("chargily") ? `<button class="btn ghost" data-plan="${o.id}" data-prov="chargily" data-method="edahabia">Edahabia</button><button class="btn ghost" data-plan="${o.id}" data-prov="chargily" data-method="cib">CIB</button>` : ""}
          ${!o.providers.length && cfg.demo_upgrade ? `<button class="btn" data-plan="${o.id}" data-prov="demo">Activer (démo)</button>` : ""}
          ${!o.providers.length && !cfg.demo_upgrade ? `<a class="btn ghost" href="#/contact">Nous contacter</a>` : ""}</div>`}</div>`; }).join("")}</div>
      ${u ? `<p class="tiny">Votre offre actuelle : ${esc(A.planLabel(u.plan))}.</p>` : ""}
      <div class="card"><h3>Équipe / entreprise</h3><p>Code d'organisation et places, tableau de bord du responsable, correction des projets, export CSV de la progression, marque blanche (nom, couleur, émetteur des attestations).</p><p><a class="btn ghost" href="#/contact">Parler de votre projet de formation</a></p></div>
      ${cfg.paid && cfg.demo_upgrade ? `<p class="tiny">Mode démonstration : « Activer » change l'offre sans paiement. Configurez Stripe ou Chargily pour vendre.</p>` : ""}</div>`;
    $$("[data-prov]").forEach(b => b.onclick = async () => {
      b.disabled = true;
      try {
        if (b.dataset.prov === "demo") { await A.post("/api/upgrade", { plan: b.dataset.plan }); await A.refreshMe(); A.toast("Offre activée ✔"); return A.go("/parcours"); }
        const r = await A.post("/api/checkout", { plan: b.dataset.plan, provider: b.dataset.prov, method: b.dataset.method });
        window.location.href = r.url;
      } catch (e) { A.toast(esc(e.message), "warn"); b.disabled = false; }
    });
  };

  V.payResult = async function (app, id) {
    app.innerHTML = `<div class="wrap narrow"><div class="card center"><h1>⏳ Vérification de votre paiement…</h1><p class="muted">Nous interrogeons le service de paiement. Ne fermez pas cette page.</p></div></div>`;
    let r = { status: "pending" };
    for (let k = 0; k < 10; k++) {
      r = await A.get(`/api/payments/${id}/confirm`);
      if (r.status !== "pending") break;
      await new Promise(res => setTimeout(res, 2000));
    }
    await A.refreshMe(); A.chrome("/tarifs");
    app.innerHTML = r.status === "paid"
      ? `<div class="wrap narrow"><div class="card center result pass"><h1>🎉 Paiement confirmé</h1><p>Votre offre est activée : <strong>${esc(A.planLabel(r.plan))}</strong>.</p><p><a class="btn big" href="#/parcours">Commencer la formation</a></p></div></div>`
      : r.status === "failed"
        ? `<div class="wrap narrow"><div class="card center"><h1>Paiement non abouti</h1><p>Aucun montant n'a été validé. Vous pouvez réessayer.</p><p><a class="btn" href="#/tarifs">Retour aux offres</a></p></div></div>`
        : `<div class="wrap narrow"><div class="card center"><h1>Paiement en cours de confirmation</h1><p>Le service de paiement n'a pas encore confirmé. Votre accès s'ouvrira automatiquement dès que ce sera fait ; rechargez cette page dans quelques minutes. En cas de doute, <a href="#/contact">contactez-nous</a> en indiquant le numéro ${esc(id)}.</p></div></div>`;
  };
})();
