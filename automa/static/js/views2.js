/* Pages : modèles, glossaire, révision, examen, attestations, classement, profil, offres, contact. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;
  const V = A.views;
  const money = n => new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);

  /* ---------- modèles / missions ---------- */
  V.recipes = async function (app) {
    const rec = await A.get("/api/recipes");
    const depts = [...new Set(rec.map(r => r.dept))];
    app.innerHTML = `<div class="wrap"><h1>Modèles d'automatisation administrative</h1><p class="lead muted">${A.S.config.missions.total} cas réels, avec le scénario cible sur n8n et sur Make, le gain estimé et les pièges à éviter.</p>
      <div class="filters" role="group" aria-label="Filtrer par service"><button class="btn small" data-d="">Tous</button>${depts.map(d => `<button class="btn small ghost" data-d="${esc(d)}">${esc(d)}</button>`).join("")}</div>
      <div class="grid3" id="rg"></div></div>`;
    const paint = d => {
      $$(".filters button").forEach(b => b.classList.toggle("ghost", b.dataset.d !== d));
      $("#rg").innerHTML = rec.filter(r => !d || r.dept === d).map(r => `<a class="card recipe" href="#/modele/${r.id}"><div class="ri">${r.icon}</div><span class="chip">${esc(r.dept)}</span><h3>${esc(r.title)}</h3>
        <p class="tiny">${esc(r.volume)} · ≈ <strong>${money(r.roi_month)}</strong>/mois</p><p class="tiny">${r.apps.map(esc).join(" · ")}</p><span class="chip ${r.level === "Avancé" ? "warn" : ""}">${esc(r.level)}</span></a>`).join("");
    };
    $$(".filters button").forEach(b => b.onclick = () => paint(b.dataset.d));
    paint("");
  };

  V.recipe = async function (app, id) {
    const rec = (await A.get("/api/recipes")).find(r => r.id === id); if (!rec) throw new Error("Modèle introuvable.");
    app.innerHTML = `<div class="wrap"><p class="crumb"><a href="#/modeles">Modèles</a> › ${esc(rec.title)}</p>
      <div class="card"><div class="lh"><h1>${rec.icon} ${esc(rec.title)}</h1><span class="chip">${esc(rec.dept)}</span></div><h3>Le problème</h3><p>${esc(rec.problem)}</p></div>
      <div class="grid2"><div class="card"><h3>📈 Calculateur de gain</h3>
        <div class="roi"><label>Occurrences par mois<input type="number" id="vol" min="0" value="${parseInt(rec.volume) || 0}"></label><label>Minutes économisées<input type="number" id="min" min="0" value="${rec.minutes_saved}"></label><label>Coût horaire chargé (€)<input type="number" id="hr" min="0" value="${rec.hourly}"></label></div>
        <p class="roi-out">Gain mensuel : <strong id="gain"></strong> · annuel : <strong id="gainy"></strong></p><p class="tiny">Estimation indicative à adapter à votre contexte.</p></div>
        <div class="card"><h3>⚠️ Pièges à anticiper</h3><ul>${rec.pitfalls.map(p => `<li>${esc(p)}</li>`).join("")}</ul><p class="tiny">Outils : ${rec.apps.map(esc).join(", ")}</p></div></div>
      <div class="card"><div class="tabs" role="tablist"><button class="btn small" data-p="n8n" role="tab">🟠 n8n</button><button class="btn small ghost" data-p="make" role="tab">🟣 Make</button></div><div id="steps"></div>
        <p class="actions"><a class="btn" id="build" href="#">🧩 Construire dans le simulateur</a><a class="btn ghost" href="/api/recipes/${rec.id}/n8n.json" download>⬇ Squelette n8n (.json)</a></p>
        <p class="tiny">Le fichier .json est un <strong>squelette</strong> à importer dans n8n (« Import from file ») : les briques sont posées dans l'ordre, il reste à brancher vos credentials, feuilles et dossiers. Pour Make, reproduisez la liste ci-dessus module par module (ou construisez-la d'abord ici).</p></div></div>`;
    const calc = () => { const g = (+$("#vol").value || 0) * (+$("#min").value || 0) * (+$("#hr").value || 0) / 60; $("#gain").textContent = money(Math.round(g)); $("#gainy").textContent = money(Math.round(g * 12)); };
    $$(".roi input").forEach(i => i.oninput = calc); calc();
    const showSteps = p => {
      $$(".tabs button").forEach(b => b.classList.toggle("ghost", b.dataset.p !== p));
      $("#steps").innerHTML = `<ol class="rsteps">${rec.steps[p].map(s => `<li><span class="ri2">${s.icon}</span><div><strong>${esc(s.name)}</strong><br>${esc(s.label)}${Object.keys(s.config).length ? `<br><span class="tiny">${Object.entries(s.config).map(([k, v]) => `${esc(k)} : <em>${esc(v)}</em>`).join(" · ")}</span>` : ""}</div></li>`).join("")}</ol>`;
      $("#build").onclick = e => { e.preventDefault(); A.go(`/lecon/${rec.mission[p]}`); };
    };
    $$(".tabs button").forEach(b => b.onclick = () => showSteps(b.dataset.p)); showSteps("n8n");
  };

  /* ---------- glossaire + comparatif ---------- */
  V.glossary = async function (app) {
    const g = await A.get("/api/glossary");
    app.innerHTML = `<div class="wrap"><h1>Glossaire et comparatif</h1>
      <h2>n8n ou Make ?</h2><div class="card tbl"><table><thead><tr>${g.compare.headers.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${g.compare.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>
      <h2>Glossaire <span class="tiny">(${g.terms.length} termes)</span></h2><input type="search" id="gq" class="gq" placeholder="Rechercher un terme…" aria-label="Rechercher un terme"><dl class="gl" id="gl"></dl></div>`;
    const paint = q => { $("#gl").innerHTML = g.terms.filter(t => !q || (t.term + t.def).toLowerCase().includes(q)).map(t => `<div class="card"><dt>${esc(t.term)}</dt><dd>${esc(t.def)}</dd></div>`).join("") || `<p class="muted">Aucun résultat.</p>`; };
    $("#gq").oninput = e => paint(e.target.value.trim().toLowerCase()); paint("");
  };

  /* ---------- révision ---------- */
  V.review = async function (app) {
    const r = await A.get("/api/review");
    app.innerHTML = `<div class="wrap narrow"><h1>🔁 Révision</h1>${r.exercises.length ? `<p class="lead muted">Les exercices ratés la dernière fois. Chaque réussite les retire de la liste.</p><div id="rv"></div>` : `<div class="card center"><h2>Rien à réviser 🎉</h2><p>Vous n'avez aucune question en échec. Continuez le parcours !</p><p><a class="btn" href="#/">Tableau de bord</a></p></div>`}</div>`;
    const box = $("#rv"); if (box) r.exercises.forEach(ex => box.appendChild(A.ex.mount(ex, { onSolved: () => A.refreshMe().then(() => A.chrome()) })));
  };

  /* ---------- examen ---------- */
  V.exam = async function (app, track) {
    const t = A.S.catalog.tracks.find(x => x.id === track); if (!t || !t.exam) throw new Error("Examen introuvable.");
    const cfg = A.S.config.exam;
    app.innerHTML = `<div class="wrap narrow"><div class="card"><h1>🎓 Examen — ${esc(t.title)}</h1>
      <ul><li><strong>${t.exam_questions}</strong> questions tirées au hasard</li><li><strong>${cfg.minutes} minutes</strong> (le chronomètre démarre au clic)</li><li>Réussite à <strong>${cfg.pass} %</strong></li><li>Pas de correction pendant l'épreuve, détail complet à la fin</li><li>Certificat si vous avez lu au moins 80 % des leçons du parcours</li></ul>
      <p><button class="btn big" id="go">Commencer l'examen</button> <a class="btn ghost" href="#/parcours/${track}">Retour au parcours</a></p></div></div>`;
    $("#go").onclick = async () => {
      let ex; try { ex = await A.post(`/api/exams/${track}/start`); } catch (e) { return A.toast(esc(e.message), "warn"); }
      const end = Date.now() + ex.minutes * 60000; let timer;
      app.innerHTML = `<div class="wrap narrow"><div class="exam-bar"><strong>${esc(t.title)}</strong><span id="clock" class="clock" role="timer">--:--</span></div><div id="qs"></div>
        <p class="center"><button class="btn big" id="sub">Remettre ma copie</button></p></div>`;
      const cards = ex.exercises.map((q, i) => { const c = A.ex.mount(q, { exam: true }); const hd = $(".ex-h", c); hd.insertAdjacentHTML("afterbegin", `<span class="qn">Question ${i + 1}/${ex.exercises.length}</span>`); $("#qs").appendChild(c); return { q, c }; });
      const submit = async auto => {
        clearInterval(timer);
        const answers = {}; cards.forEach(({ q, c }) => answers[q.id] = c.api.get());
        $("#sub").disabled = true;
        try { const res = await A.post(`/api/exams/${ex.attempt}/submit`, { answers }); A.celebrate({ new_badges: res.new_badges, certificate: res.certificate ? { code: res.certificate } : null }); await A.refreshMe(); A.chrome(); examResult(app, t, res, auto); }
        catch (e) { app.innerHTML = `<div class="wrap narrow"><div class="card center"><h2>${esc(e.message)}</h2><p><a class="btn" href="#/parcours/${track}">Retour</a></p></div></div>`; }
      };
      $("#sub").onclick = () => { const unanswered = cards.filter(({ c, q }) => { const v = c.api.get(); return v === null || (Array.isArray(v) && !v.length) || v === "" || (v && v.step === null); }).length; if (!unanswered || confirm(`${unanswered} question(s) sans réponse. Remettre quand même ?`)) submit(false); };
      const tick = () => { const left = Math.max(0, end - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); const ck = $("#clock"); if (!ck) return clearInterval(timer); ck.textContent = `${m}:${String(s).padStart(2, "0")}`; ck.classList.toggle("low", left < 120000); if (left <= 0) submit(true); };
      timer = setInterval(tick, 500); tick();
    };
  };
  function examResult(app, t, res, auto) {
    app.innerHTML = `<div class="wrap narrow"><div class="card center result ${res.passed ? "pass" : "fail"}"><div class="big-score">${res.score} %</div><h1>${res.passed ? "Examen réussi 🎉" : "Pas encore…"}</h1>
      ${auto ? `<p class="tiny">Temps écoulé : la copie a été remise automatiquement.</p>` : ""}<p>Seuil de réussite : ${res.pass} %.</p>
      ${res.certificate ? `<p><a class="btn big" href="#/certificat/${res.certificate}">🎓 Voir mon attestation</a></p>` : ""}${res.reason ? `<div class="fb note">${esc(res.reason)}</div>` : ""}
      <p><a class="btn ghost" href="#/examen/${t.id}">Repasser l'examen</a> <a class="btn ghost" href="#/parcours/${t.id}">Retour au parcours</a></p></div>
      <h2>Détail</h2>${res.detail.map((d, i) => `<div class="card ${d.correct ? "dok" : "dko"}"><strong>${d.correct ? "✔" : "✘"} Question ${i + 1}</strong><div class="prompt">${A.md(d.prompt || "(scénario)")}</div>${d.correct ? "" : `<p><strong>Bonne réponse :</strong> ${esc(d.solution)}</p>`}<p class="tiny">📘 ${esc(d.explain)}</p></div>`).join("")}</div>`;
    window.scrollTo(0, 0);
  }

  /* ---------- certificats ---------- */
  V.certificate = async function (app, code) {
    const c = await A.get(`/api/verify/${encodeURIComponent(code)}`);
    if (!c.valid) { app.innerHTML = `<div class="wrap narrow"><div class="card center"><h1>❌ Attestation introuvable</h1><p>Aucune attestation ne correspond au code <code>${esc(code)}</code>.</p><p><a class="btn" href="#/verifier">Réessayer</a></p></div></div>`; return; }
    const url = location.origin + "/#/certificat/" + c.code;
    app.innerHTML = `<div class="wrap"><div class="cert" id="cert"><div class="cert-in"><div class="cert-brand">⚡ ${esc(A.S.config.brand.name)}</div><p class="cert-k">ATTESTATION DE RÉUSSITE</p><p>Décerné à</p><h1 class="cert-name">${esc(c.holder)}</h1>
      <p>pour avoir validé le parcours</p><h2 class="cert-title">${esc(c.title)}</h2><p>avec un résultat de <strong>${c.score} %</strong></p>
      <div class="cert-foot"><span>Délivré le ${esc(c.issued_at)}<br>par ${esc(c.issuer)}</span><span>Code de vérification<br><strong class="mono">${esc(c.code)}</strong></span></div><p class="tiny cert-kind">${esc(c.kind)}</p><p class="tiny cert-url">Vérifier : ${esc(url)}</p></div></div>
      <p class="center noprint"><span class="chip ok">✔ Attestation authentique</span> <button class="btn" id="pr">🖨 Imprimer / enregistrer en PDF</button> <button class="btn ghost" id="cp">Copier le lien de vérification</button></p></div>`;
    $("#pr").onclick = () => window.print();
    $("#cp").onclick = () => navigator.clipboard.writeText(url).then(() => A.toast("Lien copié ✔", "info"), () => A.toast(esc(url), "info", 9000));
  };
  V.verify = async function (app) {
    app.innerHTML = `<div class="wrap narrow"><div class="card"><h1>Vérifier une attestation</h1><form id="vf"><label>Code de l'attestation<input name="c" placeholder="AL-XXXXXXXXXX" required maxlength="20" autocomplete="off"></label><button class="btn">Vérifier</button></form></div></div>`;
    $("#vf").onsubmit = e => { e.preventDefault(); A.go(`/certificat/${encodeURIComponent(new FormData(e.target).get("c").trim())}`); };
  };

  /* ---------- classement ---------- */
  V.leaderboard = async function (app) {
    const r = await A.get("/api/leaderboard");
    app.innerHTML = `<div class="wrap narrow"><h1>🏆 Classement</h1><p class="muted">${r.scope === "organisation" ? "Votre organisation" : "Tous les apprenants"} · par points d'expérience</p>
      <div class="card"><ol class="lb">${r.rows.map((x, i) => `<li class="${x.me ? "me" : ""}"><span class="rk">${i + 1}</span><span class="nm">${esc(x.name)} ${x.me ? "<small>(vous)</small>" : ""}</span><span class="tiny">${esc(x.level)}</span><strong>${x.xp} XP</strong></li>`).join("") || "<li>Personne pour l'instant — soyez le premier !</li>"}</ol></div></div>`;
  };

  /* ---------- profil ---------- */
  V.profile = async function (app) {
    await A.refreshMe(); const me = A.S.me; const u = A.S.user;
    const certs = await A.get("/api/certificates");
    app.innerHTML = `<div class="wrap narrow"><h1>Mon profil</h1>
      <div class="card"><p><strong>${esc(u.name)}</strong> · ${esc(u.email)}</p><p class="tiny">Rôle : ${u.role === "admin" ? "administrateur" : u.role === "manager" ? "responsable d'équipe" : "apprenant"} · Offre : ${({ free: "gratuite", make: "Make", n8n: "n8n avancé", expert: "Expert", pro: "Expert" })[u.plan] || u.plan}${me.org ? ` · Organisation : ${esc(me.org)}` : ""}</p>${A.levelBar(me.xp)}</div>
      <div class="card"><p class="actions"><a class="btn ghost small" href="#/portfolio">🗂️ Mon portfolio</a><a class="btn ghost small" href="#/competences">🎯 Mes compétences</a><a class="btn ghost small" href="#/projets">📤 Mes projets</a></p></div>
      <div class="card"><h2>Attestations</h2>${certs.length ? `<ul>${certs.map(c => `<li><a href="#/certificat/${c.code}">${esc(A.trackTitle(c.track))}</a> — ${A.fmtDate(c.issued_at)} (${c.score} %)</li>`).join("")}</ul>` : `<p class="muted">Aucun pour l'instant.</p>`}</div>
      <div class="card"><h2>Nom affiché</h2><form id="nf" class="inline"><input name="name" value="${esc(u.name)}" maxlength="60" required aria-label="Nom"><button class="btn">Enregistrer</button></form><p class="tiny">Ce nom apparaît sur vos certificats et dans le classement.</p></div>
      <div class="card"><h2>Mot de passe</h2><form id="pf"><label>Actuel<input type="password" name="current" autocomplete="current-password" required></label><label>Nouveau (8 caractères minimum)<input type="password" name="new" autocomplete="new-password" minlength="8" required></label><button class="btn">Changer</button></form></div>
      <div class="card"><h2>Mes données (RGPD)</h2><p><a class="btn ghost" href="/api/me/export" download>⬇ Télécharger mes données</a></p><p><button class="btn danger" id="del">Supprimer mon compte</button></p><p class="tiny">La suppression efface définitivement votre progression, vos notes et vos certificats.</p></div>
      <p><button class="btn ghost" id="out">Se déconnecter</button></p></div>`;
    $("#nf").onsubmit = async e => { e.preventDefault(); try { await A.put("/api/me", { name: new FormData(e.target).get("name") }); await A.refreshMe(); A.chrome(); A.toast("Nom mis à jour ✔"); } catch (x) { A.toast(esc(x.message), "warn"); } };
    $("#pf").onsubmit = async e => { e.preventDefault(); try { await A.post("/api/me/password", Object.fromEntries(new FormData(e.target))); e.target.reset(); A.toast("Mot de passe changé ✔"); } catch (x) { A.toast(esc(x.message), "warn"); } };
    $("#out").onclick = async () => { await A.post("/api/logout"); A.S.user = null; A.S.me = null; A.chrome(); A.go("/"); };
    $("#del").onclick = () => {
      const m = A.modal(`<h2>Supprimer mon compte ?</h2><p>Cette action est <strong>définitive</strong>. Saisissez votre mot de passe pour confirmer.</p><input type="password" id="dp" autocomplete="current-password" aria-label="Mot de passe"><p><button class="btn danger" id="dg">Supprimer définitivement</button></p><div id="de"></div>`);
      $("#dg", m.el).onclick = async () => { try { await A.del("/api/me", { password: $("#dp", m.el).value }); m.close(); A.S.user = null; A.S.me = null; A.chrome(); A.go("/"); A.toast("Compte supprimé."); } catch (x) { $("#de", m.el).innerHTML = `<div class="fb bad">${esc(x.message)}</div>`; } };
    };
  };

  /* ---------- offres / confidentialité / contact ---------- */
  V.pricing = async function (app) {
    const paid = A.S.config.paid, u = A.S.user;
    app.innerHTML = `<div class="wrap"><h1>Offres</h1><p class="lead muted">${paid ? "Le premier module de chaque parcours est gratuit." : "Sur cette plateforme, l'ensemble des contenus est ouvert."}</p>
      <div class="grid3"><div class="card plan"><h3>Découverte</h3><p class="muted">Pour essayer</p><ul><li>1er module de chaque parcours</li><li>Quiz et simulateur</li><li>Glossaire et comparatif</li></ul></div>
      <div class="card plan hl"><h3>Apprenant·e</h3><p class="muted">Pour se former</p><ul><li>Tous les parcours et les 12 missions</li><li>Examens et attestations</li><li>Modèles n8n à télécharger</li><li>Coach IA${A.S.config.coach ? "" : " (si activé)"}</li></ul>${paid && u && u.plan !== "pro" ? `<p><button class="btn" id="up">Passer à l'offre complète (démo)</button></p>` : ""}${paid && u && u.plan === "pro" ? `<p class="chip ok">✓ Votre offre</p>` : ""}</div>
      <div class="card plan"><h3>Équipe / entreprise</h3><p class="muted">Pour former un service</p><ul><li>Code d'organisation et places</li><li>Tableau de bord du responsable</li><li>Export CSV de la progression</li><li>Marque blanche (nom, couleur, certificats)</li></ul><p><a class="btn ghost" href="#/contact">Nous contacter</a></p></div></div>
      ${paid ? `<p class="tiny">Mode démonstration : le bouton ci-dessus active l'offre sans paiement. Branchez un prestataire de paiement avant la mise en vente.</p>` : ""}</div>`;
    const up = $("#up"); if (up) up.onclick = async () => { await A.post("/api/upgrade"); await A.refreshMe(); A.toast("Offre complète activée ✔"); A.go("/parcours"); };
  };

  V.privacy = async function (app) {
    const b = A.S.config.brand;
    app.innerHTML = `<div class="wrap narrow"><article class="card prose"><h1>Confidentialité et mentions</h1>
      <aside class="callout warn">Texte type fourni avec la plateforme : à relire et compléter par l'éditeur (identité, hébergeur, DPO) avant mise en ligne.</aside>
      <h2>Données collectées</h2><p>Nom, adresse e-mail, mot de passe (stocké haché, jamais en clair), progression pédagogique (exercices, leçons, points, attestations), notes personnelles.</p>
      <h2>Finalités</h2><p>Dispenser la formation, suivre la progression, délivrer des attestations. Le responsable de formation de votre organisation voit votre progression si vous avez rejoint avec son code.</p>
      <h2>Vos droits</h2><p>Depuis votre profil : <strong>télécharger</strong> vos données et <strong>supprimer</strong> votre compte. Pour toute demande : ${esc(b.contact)}.</p>
      <h2>Coach IA</h2><p>Si le coach est activé, le texte de votre question et le contenu de la leçon en cours sont transmis au fournisseur d'IA pour générer la réponse. N'y saisissez aucune donnée personnelle ou confidentielle.</p>
      <h2>Cookies</h2><p>Un unique cookie de session technique est utilisé pour vous maintenir connecté·e. Aucun traceur publicitaire.</p></article></div>`;
  };

  V.contact = async function (app) {
    const u = A.S.user, b = A.S.config.brand;
    app.innerHTML = `<div class="wrap narrow"><div class="card"><h1>Contact</h1><p class="muted">${esc(b.contact)}</p><form id="cf"><label>Nom<input name="name" required maxlength="80" value="${u ? esc(u.name) : ""}"></label><label>E-mail<input name="email" type="email" required value="${u ? esc(u.email) : ""}"></label><label>Message<textarea name="body" rows="5" required maxlength="3000"></textarea></label><div id="ce"></div><button class="btn">Envoyer</button></form></div></div>`;
    $("#cf").onsubmit = async e => { e.preventDefault(); try { await A.post("/api/contact", Object.fromEntries(new FormData(e.target))); $("#cf").innerHTML = `<div class="fb good">Merci ! Votre message a bien été enregistré.</div>`; } catch (x) { $("#ce").innerHTML = `<div class="fb bad">${esc(x.message)}</div>`; } };
  };
})();
