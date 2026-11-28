/* AutomaLab — noyau : API, état, utilitaires, rendu Markdown, routeur. Aucun script inline (CSP). */
"use strict";
const A = window.A = { S: { user: null, config: null, catalog: null, progress: null, me: null }, routes: [], views: {}, ex: {} };

/* ---------- utilitaires ---------- */
A.esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
A.$ = (sel, el = document) => el.querySelector(sel);
A.$$ = (sel, el = document) => [...el.querySelectorAll(sel)];
A.h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
A.fmtDate = iso => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
A.shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
A.plural = (n, one, many) => `${n} ${n > 1 ? many : one}`;

A.api = async (method, url, data) => {
  const opt = { method, headers: { "X-Requested-With": "automa" }, credentials: "same-origin" };
  if (data !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = JSON.stringify(data); }
  else if (method !== "GET") { opt.headers["Content-Type"] = "application/json"; opt.body = "{}"; }
  let res;
  try { res = await fetch(url, opt); } catch (e) { throw Object.assign(new Error("Connexion impossible. Vérifiez votre réseau."), { status: 0 }); }
  const ct = res.headers.get("content-type") || "";
  const body = ct.includes("json") ? await res.json() : null;
  if (!res.ok) throw Object.assign(new Error((body && body.error) || "Une erreur est survenue."), { status: res.status, body });
  return body;
};
A.get = u => A.api("GET", u); A.post = (u, d) => A.api("POST", u, d || {}); A.put = (u, d) => A.api("PUT", u, d); A.patch = (u, d) => A.api("PATCH", u, d); A.del = (u, d) => A.api("DELETE", u, d || {});

A.toast = (msg, kind = "info", ms = 4200) => {
  const el = A.h(`<div class="toast ${kind}" role="status">${msg}</div>`);
  A.$("#toasts").appendChild(el);
  setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 300); }, ms);
};

A.modal = (html, { wide = false } = {}) => {
  const m = A.$("#modal");
  m.innerHTML = `<div class="modal-box ${wide ? "wide" : ""}" role="dialog" aria-modal="true"><button class="modal-x" aria-label="Fermer">×</button>${html}</div>`;
  m.hidden = false;
  const close = () => { m.hidden = true; m.innerHTML = ""; document.removeEventListener("keydown", onKey); };
  const onKey = e => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", onKey);
  m.onclick = e => { if (e.target === m) close(); };
  A.$(".modal-x", m).onclick = close;
  A.$("button, input, select, textarea", A.$(".modal-box", m))?.focus();
  return { el: A.$(".modal-box", m), close };
};

/* ---------- Markdown allégé (contenu de confiance, mais tout est échappé) ---------- */
A.md = function (src) {
  const inline = t => A.esc(t)
    .replace(/`([^`]+)`/g, (_, c) => `<code>${c.replace(/\\\|/g, "|")}</code>`)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\\\|/g, "|");
  const lines = src.replace(/\r/g, "").split("\n");
  const out = []; let i = 0;
  const splitRow = r => r.replace(/^\s*\|/, "").replace(/\|\s*$/, "").replace(/\\\|/g, "\u0001").split("|").map(c => c.replace(/\u0001/g, "\\|").trim());
  while (i < lines.length) {
    const ln = lines[i];
    const im = ln.match(/^!\[([^\]]*)\]\((\/img\/[^)\s]+)\)\s*$/);
    if (im) { out.push(`<figure class="fig"><img src="${A.esc(im[2])}" alt="${A.esc(im[1])}" loading="lazy"><figcaption class="tiny">${A.esc(im[1])}</figcaption></figure>`); i++; continue; }
    if (/^```/.test(ln)) {
      const lang = ln.slice(3).trim(); const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++; out.push(`<pre class="code" data-lang="${A.esc(lang)}"><code>${A.esc(buf.join("\n"))}</code></pre>`); continue;
    }
    let m;
    if ((m = ln.match(/^(#{1,3})\s+(.*)$/))) { const lv = m[1].length + 1; out.push(`<h${lv}>${inline(m[2])}</h${lv}>`); i++; continue; }
    if (/^\s*\|.*\|\s*$/.test(ln) && i + 1 < lines.length && /^\s*\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
      const head = splitRow(ln); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|.*\|\s*$/.test(lines[i])) rows.push(splitRow(lines[i++]));
      out.push(`<div class="tbl"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`); continue;
    }
    if (/^>\s?/.test(ln)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ""));
      const txt = buf.join(" "); const kind = /^⚠/.test(txt) ? "warn" : /^💡/.test(txt) ? "tip" : "note";
      out.push(`<aside class="callout ${kind}">${inline(txt)}</aside>`); continue;
    }
    if (/^\s*[-*]\s+/.test(ln)) {
      const buf = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) buf.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      out.push(`<ul>${buf.map(b => `<li>${inline(b)}</li>`).join("")}</ul>`); continue;
    }
    if (/^\s*\d+\.\s+/.test(ln)) {
      const buf = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) buf.push(lines[i++].replace(/^\s*\d+\.\s+/, ""));
      out.push(`<ol>${buf.map(b => `<li>${inline(b)}</li>`).join("")}</ol>`); continue;
    }
    if (!ln.trim()) { i++; continue; }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,3}\s|```|>|\s*[-*]\s|\s*\d+\.\s|\s*\|)/.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) { buf.push(lines[i++]); }
    out.push(`<p>${inline(buf.join(" "))}</p>`);
  }
  return out.join("\n");
};

/* ---------- routeur ---------- */
A.route = (pattern, handler, opts = {}) => A.routes.push({ re: new RegExp("^" + pattern.replace(/:[a-z]+/g, "([^/]+)") + "$"), handler, opts });
A.currentPath = () => (location.hash.replace(/^#/, "") || "/").split("?")[0];
A.go = path => { if (location.hash === "#" + path) A.render(); else location.hash = path; };
A.render = async () => {
  const path = A.currentPath();
  const app = A.$("#app");
  for (const r of A.routes) {
    const m = path.match(r.re);
    if (!m) continue;
    if (r.opts.auth && !A.S.user) { sessionStorage.setItem("after", path); return A.go("/connexion"); }
    if (r.opts.staff && !(A.S.user && ["admin", "manager"].includes(A.S.user.role))) return A.go("/");
    app.innerHTML = `<div class="wrap"><div class="skeleton"></div></div>`;
    window.scrollTo(0, 0);
    const token = A._r = (A._r || 0) + 1;   // une réponse tardive d'une page quittée ne doit pas rediriger ni écraser la page courante
    try { await r.handler(app, ...m.slice(1).map(decodeURIComponent)); }
    catch (e) {
      if (token !== A._r) return;
      if (e.status === 401) { A.S.user = null; A.chrome(); sessionStorage.setItem("after", path); return A.go("/connexion"); }
      if (e.status === 402) { app.innerHTML = `<div class="wrap narrow"><div class="card center"><h1>🔒 Offre complète</h1><p>${A.esc(e.message)}</p><p><a class="btn" href="#/tarifs">Voir les offres</a></p></div></div>`; return; }
      app.innerHTML = `<div class="wrap narrow"><div class="card center"><h1>Oups</h1><p>${A.esc(e.message)}</p><p><a class="btn" href="#/">Retour à l'accueil</a></p></div></div>`;
    }
    A.chrome(path); app.focus({ preventScroll: true });
    return;
  }
  app.innerHTML = `<div class="wrap narrow"><div class="card center"><h1>Page introuvable</h1><p><a class="btn" href="#/">Retour à l'accueil</a></p></div></div>`;
};

A.refreshMe = async () => {
  const r = await A.get("/api/me");
  A.S.user = r.user; A.S.me = r.user ? r : null;
};
A.levelBar = xp => `<div class="lvl"><div class="lvl-top"><strong>Niveau ${xp.level} · ${A.esc(xp.title)}</strong><span>${xp.xp} XP${xp.to ? ` / ${xp.to}` : ""}</span></div><div class="bar"><i style="width:${xp.pct}%"></i></div></div>`;
A.pct = (n, label = "") => `<div class="pbar" role="progressbar" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="100" ${label ? `aria-label="${A.esc(label)}"` : ""}><i style="width:${n}%"></i></div>`;
A.celebrate = res => {
  if (!res) return;
  if (res.xp_gained) A.toast(`+${res.xp_gained} XP ✨`, "xp");
  (res.new_badges || []).forEach(b => A.toast(`${b.icon} Badge débloqué : <strong>${A.esc(b.title)}</strong>`, "badge", 6000));
  if (res.certificate && res.certificate.code) A.toast(`🎓 Attestation obtenue ! <a href="#/certificat/${res.certificate.code}">Voir</a>`, "badge", 9000);
};
A.trackTitle = id => id === "all" ? "Expert·e en automatisation administrative" : (A.S.catalog.tracks.find(t => t.id === id) || {}).title || id;

A.planLabel = plan => { const L = { free: "Découverte", make: "Make", n8n: "n8n avancé", expert: "Expert", pro: "Expert" }; return (plan || "free").split(",").map(p => L[p] || p).join(" + "); };
