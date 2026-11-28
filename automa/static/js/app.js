/* Démarrage : thème, configuration, session, routes. */
"use strict";
(async function () {
  try { const t = localStorage.getItem("theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) { /* stockage indisponible */ }
  const V = A.views;
  A.route("/", V.landing);
  A.route("/presentation", app => V.landing(app, true));
  A.route("/connexion", app => V.auth(app, "login"));
  A.route("/inscription", app => V.auth(app, "register"));
  A.route("/parcours", V.catalog);
  A.route("/parcours/:id", V.track);
  A.route("/lecon/:id", V.lesson, { auth: true });
  A.route("/modeles", V.recipes);
  A.route("/modele/:id", V.recipe);
  A.route("/glossaire", V.glossary);
  A.route("/projets", app => V.projects(app, ""), { auth: true });
  A.route("/projets/:id", V.projects, { auth: true });
  A.route("/competences", V.skills, { auth: true });
  A.route("/portfolio", V.portfolio, { auth: true });
  A.route("/revision", V.review, { auth: true });
  A.route("/examen/:track", V.exam, { auth: true });
  A.route("/certificat/:code", V.certificate);
  A.route("/verifier", V.verify);
  A.route("/classement", V.leaderboard, { auth: true });
  A.route("/profil", V.profile, { auth: true });
  A.route("/tarifs", V.pricing);
  A.route("/paiement/:id", V.payResult, { auth: true });
  A.route("/confidentialite", V.privacy);
  A.route("/contact", V.contact);
  A.route("/admin", V.admin, { auth: true, staff: true });

  try {
    const [config, catalog] = await Promise.all([A.get("/api/config"), A.get("/api/catalog")]);
    A.S.config = config; A.S.catalog = catalog;
    document.documentElement.style.setProperty("--brand", config.brand.color);
    document.title = `${config.brand.name} — apprendre n8n et Make en construisant de vrais scénarios`;
    await A.refreshMe();
  } catch (e) {
    A.$("#app").innerHTML = `<div class="wrap narrow"><div class="card center"><h1>Service momentanément indisponible</h1><p>${A.esc(e.message)}</p><p><button class="btn" id="retry">Réessayer</button></p></div></div>`;
    A.$("#retry").onclick = () => location.reload();
    return;
  }
  window.addEventListener("hashchange", A.render);
  A.chrome();
  A.render();
})();
