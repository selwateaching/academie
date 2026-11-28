/* Back-office : vue d'ensemble, apprenants, organisations, messages. Réservé aux rôles admin et manager. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;

  A.views.admin = async function (app) {
    const role = A.S.user.role;
    const tabs = [["overview", "Vue d'ensemble"], ["users", "Apprenants"], ["projects", "Projets à corriger"], ["orgs", role === "admin" ? "Organisations" : "Mon organisation"]];
    if (role === "admin") tabs.push(["payments", "Paiements"], ["inbox", "Messages"]);
    app.innerHTML = `<div class="wrap"><h1>${role === "admin" ? "Administration" : "Mon équipe"}</h1><div class="tabs adm" role="tablist">${tabs.map(t => `<button class="btn small ghost" data-t="${t[0]}" role="tab">${t[1]}</button>`).join("")}</div><div id="adm"></div></div>`;
    const show = async t => {
      $$(".adm button").forEach(b => b.classList.toggle("ghost", b.dataset.t !== t));
      const box = $("#adm"); box.innerHTML = `<div class="skeleton"></div>`;
      try { await ({ overview, users, projects, orgs, payments, inbox })[t](box); } catch (e) { box.innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
    };
    $$(".adm button").forEach(b => b.onclick = () => show(b.dataset.t));
    show("overview");
  };

  async function overview(box) {
    const s = await A.get("/api/admin/stats");
    const mx = Math.max(1, ...s.signups.map(x => x.n)), cert = Object.values(s.certificates).reduce((a, b) => a + b, 0);
    const examTotal = s.exam_pass + s.exam_fail;
    box.innerHTML = `<div class="kpis">${kpi("Apprenants", s.users)}${kpi("Actifs (7 j)", s.active_7d)}${kpi("Progression moyenne", s.avg_completion + " %")}${kpi("Attestations", cert)}${kpi("Réussite aux examens", examTotal ? Math.round(s.exam_pass * 100 / examTotal) + " %" : "—")}${kpi("Projets à corriger", s.projects_pending)}</div>
      <div class="grid2"><div class="card"><h3>Inscriptions (14 jours)</h3><div class="spark">${s.signups.map(x => `<div class="sp" title="${x.day} : ${x.n}"><i class="${x.n ? "on" : ""}" style="height:${Math.max(4, Math.round(x.n * 100 / mx))}%"></i></div>`).join("")}</div></div>
      <div class="card"><h3>Progression moyenne par parcours</h3>${A.S.catalog.tracks.map(t => `<p class="tiny">${t.icon} ${esc(t.title)} — ${s.tracks[t.id]} %</p>${A.pct(s.tracks[t.id], t.title)}`).join("")}</div></div>
      <div class="card"><h3>Exercices les plus difficiles</h3>${s.hardest.length ? `<div class="tbl"><table><thead><tr><th>Exercice</th><th>Réussite</th><th>Apprenants</th><th>Tentatives</th></tr></thead><tbody>${s.hardest.map(x => `<tr><td>${esc(x.title)}</td><td>${x.rate} %</td><td>${x.learners}</td><td>${x.attempts}</td></tr>`).join("")}</tbody></table></div><p class="tiny">À renforcer en séance de groupe : ce sont les questions où vos apprenants butent le plus (affichées dès 3 apprenants).</p>` : `<p class="muted">Pas encore assez de données (il faut au moins 3 apprenants par exercice).</p>`}</div>
      ${s.role === "admin" ? `<p class="tiny">${s.messages} message(s) de contact · ${s.pw_requests} demande(s) de mot de passe en attente.</p>` : ""}`;
  }
  const kpi = (l, v) => `<div class="card kpi"><strong>${esc(v)}</strong><span>${esc(l)}</span></div>`;

  async function users(box) {
    const isAdmin = A.S.user.role === "admin";
    const orgs = isAdmin ? await A.get("/api/admin/orgs") : [];
    box.innerHTML = `<div class="toolbar"><input type="search" id="uq" placeholder="Rechercher un nom ou un e-mail…" aria-label="Rechercher"><a class="btn ghost small" href="/api/admin/export.csv" download>⬇ Export CSV</a></div><div class="card tbl"><table id="ut"><thead><tr><th>Nom</th><th>E-mail</th><th>Organisation</th><th>Progression</th><th>XP</th><th>Certificats</th><th>Dernière visite</th><th></th></tr></thead><tbody></tbody></table></div>`;
    let all = [];
    const paint = q => {
      const rows = all.filter(u => !q || (u.name + u.email).toLowerCase().includes(q));
      $("#ut tbody").innerHTML = rows.map(u => `<tr><td>${esc(u.name)} ${u.role !== "learner" ? `<span class="chip">${u.role === "admin" ? "admin" : "manager"}</span>` : ""}</td><td>${esc(u.email)}</td><td>${esc(u.org || "—")}</td><td>${A.pct(u.completion)}<small>${u.completion} %</small></td><td>${u.xp}</td><td>${u.certs.length}</td><td>${esc(u.last_seen)}</td><td><button class="btn small ghost" data-id="${u.id}">Détail</button></td></tr>`).join("") || `<tr><td colspan="8" class="muted">Aucun apprenant.</td></tr>`;
      $$("#ut button").forEach(b => b.onclick = () => detail(+b.dataset.id, orgs, () => load()));
    };
    const load = async () => { all = await A.get("/api/admin/users"); paint($("#uq").value.trim().toLowerCase()); };
    $("#uq").oninput = e => paint(e.target.value.trim().toLowerCase());
    await load();
  }

  async function detail(id, orgs, reload) {
    const d = await A.get(`/api/admin/users/${id}`); const isAdmin = A.S.user.role === "admin";
    const m = A.modal(`<h2>${esc(d.user.name)}</h2><p class="tiny">${esc(d.user.email)} · ${esc(d.xp.title)} · ${d.xp.xp} XP</p>
      ${A.S.catalog.tracks.map(t => `<p class="tiny">${t.icon} ${esc(t.title)} — ${d.tracks[t.id].pct} %</p>${A.pct(d.tracks[t.id].pct, t.title)}`).join("")}
      <h3>Certificats</h3>${d.certificates.length ? `<ul>${d.certificates.map(c => `<li><a href="#/certificat/${c.code}">${esc(A.trackTitle(c.track))}</a> — ${esc(c.issued_at)} (${c.score} %)</li>`).join("")}</ul>` : `<p class="muted">Aucun.</p>`}
      <h3>Derniers examens</h3>${d.exams.length ? `<ul>${d.exams.map(x => `<li>${esc(A.trackTitle(x.track))} — ${x.score} % ${x.passed ? "✔" : "✘"} (${esc(x.date)})</li>`).join("")}</ul>` : `<p class="muted">Aucun.</p>`}
      ${isAdmin ? `<h3>Gestion du compte</h3><div class="inline"><select id="ur" aria-label="Rôle"><option value="learner">Apprenant</option><option value="manager">Responsable d'équipe</option><option value="admin">Administrateur</option></select>
        <select id="up" aria-label="Offre"><option value="free">Offre gratuite</option><option value="pro">Offre complète</option></select>
        <select id="uo" aria-label="Organisation"><option value="">Sans organisation</option>${orgs.map(o => `<option value="${o.id}">${esc(o.name)}</option>`).join("")}</select></div>
        <p><button class="btn" id="us">Enregistrer</button> <button class="btn ghost" id="upw">Générer un mot de passe temporaire</button></p><div id="uout"></div>` : ""}`, { wide: true });
    if (isAdmin) {
      $("#ur", m.el).value = d.user.role; $("#up", m.el).value = d.user.plan; $("#uo", m.el).value = d.user.org_id || "";
      $("#us", m.el).onclick = async () => { try { await A.patch(`/api/admin/users/${id}`, { role: $("#ur", m.el).value, plan: $("#up", m.el).value, org_id: $("#uo", m.el).value ? +$("#uo", m.el).value : null }); A.toast("Enregistré ✔"); m.close(); reload(); } catch (e) { $("#uout", m.el).innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; } };
      $("#upw", m.el).onclick = async () => { if (!confirm("Remplacer le mot de passe de cet apprenant ?")) return; const r = await A.patch(`/api/admin/users/${id}`, { reset_password: true }); $("#uout", m.el).innerHTML = `<div class="fb good">Mot de passe temporaire : <code class="mono">${esc(r.temp_password)}</code><br><small>Communiquez-le de façon sûre ; il pourra le changer depuis son profil.</small></div>`; };
    }
  }

  async function projects(box) {
    const rubric = A.S.config.rubric;
    box.innerHTML = `<div class="toolbar"><select id="ps" aria-label="Statut"><option value="submitted">En attente</option><option value="revision">À reprendre</option><option value="validated">Validés</option></select></div><div id="pl"></div>`;
    const load = async () => {
      const list = await A.get("/api/admin/projects?status=" + $("#ps").value);
      $("#pl").innerHTML = list.length ? list.map(p => `<div class="card"><div class="lh"><strong>${esc(p.title)}</strong><span class="chip">${esc(p.platform)}</span></div><p class="tiny">${esc(p.user)} · ${esc(p.email)} · ${esc(p.date)} · ${p.mission === "final" ? "🏁 PROJET FINAL" : esc(p.mission)}</p>
        <p>${esc(p.description)}</p>${/^https?:\/\//.test(p.link) ? `<p><a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">🔗 Livrable</a></p>` : ""}${p.status !== "submitted" ? `<div class="fb note">${esc(p.feedback)} ${p.score !== null ? `(note ${p.score}/100)` : ""}</div>` : `<button class="btn small" data-id="${p.id}" data-final="${p.mission === "final" ? 1 : ""}">Corriger</button>`}</div>`).join("") : `<p class="muted">Aucun projet.</p>`;
      $$("#pl button").forEach(b => b.onclick = () => review(+b.dataset.id, !!b.dataset.final));
    };
    const review = (id, isFinal) => {
      const m = A.modal(`<h2>Corriger le projet</h2>${isFinal ? `<p class="tiny">Grille d'évaluation :</p><ol class="rubric">${rubric.map(r => `<li>${esc(r)}</li>`).join("")}</ol>` : ""}
        <label>Note sur 100 <input id="rs" type="number" min="0" max="100"></label><label>Retour à l'apprenant<textarea id="rf" rows="4" maxlength="2000"></textarea></label><div id="re"></div>
        <p><button class="btn" id="rv">✔ Valider</button> <button class="btn ghost" id="rr">↩ Demander une reprise</button></p>`);
      const send = async status => { try { await A.post(`/api/admin/projects/${id}/review`, { status, score: $("#rs", m.el).value, feedback: $("#rf", m.el).value }); m.close(); A.toast("Correction enregistrée ✔"); load(); } catch (e) { $("#re", m.el).innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; } };
      $("#rv", m.el).onclick = () => send("validated"); $("#rr", m.el).onclick = () => send("revision");
    };
    $("#ps").onchange = load; await load();
  }

  async function payments(box) {
    const rows = await A.get("/api/admin/payments");
    box.innerHTML = `<div class="card tbl"><table><thead><tr><th>Date</th><th>Apprenant</th><th>Offre</th><th>Moyen</th><th>Montant</th><th>Statut</th></tr></thead><tbody>${rows.map(p => `<tr><td>${esc(p.date)}</td><td>${esc(p.user)}<br><span class="tiny">${esc(p.email)}</span></td><td>${esc(A.planLabel(p.plan))}</td><td>${esc(p.provider)}</td><td>${p.amount} ${esc(p.currency)}</td><td><span class="chip ${p.status === "paid" ? "ok" : p.status === "failed" ? "warn" : ""}">${p.status === "paid" ? "payé" : p.status === "failed" ? "échoué" : "en attente"}</span></td></tr>`).join("") || `<tr><td colspan="6" class="muted">Aucun paiement.</td></tr>`}</tbody></table></div>
      <p class="tiny">Les paiements « en attente » sont des paiements commencés mais non confirmés par le prestataire : aucun accès n'est ouvert tant que Stripe ou Chargily ne confirme pas.</p>`;
  }

  async function orgs(box) {
    const isAdmin = A.S.user.role === "admin";
    const list = await A.get("/api/admin/orgs");
    box.innerHTML = `${isAdmin ? `<div class="card"><h3>Nouvelle organisation</h3><form id="of" class="inline"><input name="name" placeholder="Nom (ex. ACME Compta)" required maxlength="120" aria-label="Nom"><input name="code" placeholder="Code (facultatif)" maxlength="24" aria-label="Code"><input name="seats" type="number" min="0" placeholder="Places (0 = illimité)" aria-label="Places"><button class="btn">Créer</button></form><div id="oe"></div></div>` : ""}
      <div class="card tbl"><table><thead><tr><th>Organisation</th><th>Code d'inscription</th><th>Membres</th><th>Places</th>${isAdmin ? "<th></th>" : ""}</tr></thead><tbody>${list.map(o => `<tr><td>${esc(o.name)}</td><td><code class="mono">${esc(o.code)}</code></td><td>${o.members}</td><td>${o.seats || "illimité"}</td>${isAdmin ? `<td><button class="btn small ghost" data-del="${o.id}">Supprimer</button></td>` : ""}</tr>`).join("") || `<tr><td colspan="5" class="muted">Aucune organisation.</td></tr>`}</tbody></table></div>
      <p class="tiny">Transmettez le <strong>code</strong> à vos apprenants : ils le saisissent à l'inscription et rejoignent l'organisation (accès à tous les contenus, classement interne, suivi par le responsable).</p>`;
    const f = $("#of");
    if (f) f.onsubmit = async e => { e.preventDefault(); const d = Object.fromEntries(new FormData(e.target)); try { await A.post("/api/admin/orgs", { ...d, seats: +d.seats || 0 }); A.toast("Organisation créée ✔"); orgs(box); } catch (x) { $("#oe").innerHTML = `<div class="fb bad">${esc(x.message)}</div>`; } };
    $$("[data-del]").forEach(b => b.onclick = async () => { if (confirm("Supprimer cette organisation ? Les comptes sont conservés (sans organisation).")) { await A.del(`/api/admin/orgs/${b.dataset.del}`); orgs(box); } });
  }

  async function inbox(box) {
    const r = await A.get("/api/admin/inbox");
    box.innerHTML = `<div class="card"><h3>Demandes de mot de passe (${r.pw_requests.length})</h3>${r.pw_requests.length ? `<ul>${r.pw_requests.map(x => `<li>${esc(x.email)} <span class="tiny">${esc(x.date)}</span></li>`).join("")}</ul><p class="tiny">Ouvrez la fiche de l'apprenant (onglet Apprenants) pour générer un mot de passe temporaire.</p>` : `<p class="muted">Aucune.</p>`}</div>
      <div class="card"><h3>Messages (${r.messages.length})</h3>${r.messages.map(m => `<div class="msg"><strong>${esc(m.name)}</strong> &lt;${esc(m.email)}&gt; <span class="tiny">${esc(m.date)}</span><p>${esc(m.body)}</p><button class="btn small ghost" data-id="${m.id}">Supprimer</button></div>`).join("") || `<p class="muted">Aucun message.</p>`}</div>`;
    $$("[data-id]", box).forEach(b => b.onclick = async () => { await A.del(`/api/admin/messages/${b.dataset.id}`); inbox(box); });
  }
})();
