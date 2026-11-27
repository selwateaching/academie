/* Rendu et correction des exercices : qcm, tf, order, match, fill, expr, debug, build. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;
  const TYPE_LABEL = { qcm: "Question à choix", tf: "Vrai ou faux", order: "Remettre dans l'ordre", match: "Associer", fill: "Compléter", expr: "Écrire l'expression", debug: "Trouver le bug", build: "Construire le scénario" };
  A.ex.TYPE_LABEL = TYPE_LABEL;
  let uid = 0;

  /* ---------- constructeurs par type : { el, get(), lock(b) } ---------- */
  const builders = {
    qcm(ex) {
      const name = "q" + (++uid);
      const el = h(`<div class="opts" role="${ex.multi ? "group" : "radiogroup"}">${ex.options.map((o, i) =>
        `<label class="opt"><input type="${ex.multi ? "checkbox" : "radio"}" name="${name}" value="${i}"><span>${esc(o)}</span></label>`).join("")}</div>`);
      return { el, get: () => { const v = $$("input:checked", el).map(i => +i.value); return ex.multi ? v : (v.length ? v[0] : null); }, lock: b => $$("input", el).forEach(i => i.disabled = b),
        note: ex.multi ? "Plusieurs réponses possibles." : "" };
    },
    tf(ex) {
      const el = h(`<div class="tf"><button type="button" class="btn ghost" data-v="true">✔ Vrai</button><button type="button" class="btn ghost" data-v="false">✘ Faux</button></div>`);
      let val = null;
      $$("button", el).forEach(b => b.onclick = () => { val = b.dataset.v === "true"; $$("button", el).forEach(x => x.classList.toggle("sel", x === b)); });
      return { el, get: () => val, lock: b => $$("button", el).forEach(x => x.disabled = b) };
    },
    order(ex) {
      let items = [...ex.items];
      const el = h(`<ol class="order"></ol>`);
      const paint = () => {
        el.innerHTML = items.map((t, i) => `<li draggable="true" data-i="${i}"><span class="grip" aria-hidden="true">⠿</span><span class="ot">${esc(t)}</span>
          <span class="mv"><button type="button" class="ic" data-m="-1" aria-label="Monter" ${i === 0 ? "disabled" : ""}>↑</button><button type="button" class="ic" data-m="1" aria-label="Descendre" ${i === items.length - 1 ? "disabled" : ""}>↓</button></span></li>`).join("");
        $$("li", el).forEach(li => {
          const i = +li.dataset.i;
          $$("button", li).forEach(b => b.onclick = () => { const j = i + +b.dataset.m; [items[i], items[j]] = [items[j], items[i]]; paint(); const nb = $$("li", el)[j].querySelector(`button[data-m="${b.dataset.m}"]`); (nb || $$("li", el)[j].querySelector("button:not([disabled])"))?.focus(); });
          li.ondragstart = e => { e.dataTransfer.setData("text/plain", String(i)); li.classList.add("drag"); };
          li.ondragend = () => li.classList.remove("drag");
          li.ondragover = e => e.preventDefault();
          li.ondrop = e => { e.preventDefault(); const from = +e.dataTransfer.getData("text/plain"); if (Number.isNaN(from) || from === i) return; const [m] = items.splice(from, 1); items.splice(i, 0, m); paint(); };
        });
      };
      paint();
      return { el, get: () => items, lock: b => { el.classList.toggle("locked", b); }, note: "Glissez les lignes ou utilisez les flèches." };
    },
    match(ex) {
      const el = h(`<div class="match">${ex.left.map((l, i) => `<div class="mrow"><span class="ml">${esc(l)}</span><span class="arr" aria-hidden="true">↔</span>
        <select aria-label="${esc(l)}" data-l="${i}"><option value="">— choisir —</option>${ex.right.map(r => `<option>${esc(r)}</option>`).join("")}</select></div>`).join("")}</div>`);
      return { el, get: () => { const o = {}; $$("select", el).forEach(s => { if (s.value) o[ex.left[+s.dataset.l]] = s.value; }); return o; }, lock: b => $$("select", el).forEach(s => s.disabled = b) };
    },
    fill(ex) {
      const html = esc(ex.prompt).replace(/\{(\d+)\}/g, (_, n) => `<select class="blank" data-n="${n}" aria-label="Trou ${+n + 1}"><option value="">…</option>${ex.blanks[+n].options.map((o, i) => `<option value="${i}">${esc(o)}</option>`).join("")}</select>`);
      const el = h(`<p class="fill">${html}</p>`);
      return { el, get: () => ex.blanks.map((_, k) => { const v = $(`select[data-n="${k}"]`, el).value; return v === "" ? null : +v; }), lock: b => $$("select", el).forEach(s => s.disabled = b), hidePrompt: true };
    },
    expr(ex) {
      const mk = ex.platform === "make", at = ex.platform === "airtable";
      const el = h(`<div class="expr">
        <div class="exprdata"><div class="label">Données d'exemple <span class="chip ${mk ? "make" : at ? "alt" : "n8n"}">${mk ? "Make · module 1" : at ? "Airtable · champs de la ligne" : "n8n · $json"}</span></div><pre class="code"><code>${esc(JSON.stringify(ex.data, null, 2))}</code></pre></div>
        <label class="label" for="expr${++uid}">Votre expression</label>
        <input class="exprin" id="expr${uid}" type="text" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="${mk ? "{{1.champ}}" : at ? "IF({Champ} > 1, \"oui\", \"non\")" : "{{ $json.champ }}"}">
        <p class="tiny">${mk ? "Make : <code>{{1.champ}}</code> · fonctions avec <code>;</code> · textes entre guillemets doubles." : at ? "Airtable : champs entre accolades <code>{Champ}</code> · fonctions en MAJUSCULES, arguments séparés par des virgules." : "n8n : <code>{{ $json.champ }}</code> · JavaScript autorisé · textes entre guillemets."}</p></div>`);
      const inp = $("input", el);
      return { el, get: () => inp.value, lock: b => inp.disabled = b };
    },
    debug(ex) {
      const n = ++uid;
      const el = h(`<div class="debug"><div class="label">Le scénario ${ex.platform === "make" ? "Make" : "n8n"} :</div>
        <ol class="dsteps">${ex.steps.map((s, i) => `<li><label class="opt"><input type="radio" name="bug${n}" value="${i}"><span>${esc(s)}</span></label></li>`).join("")}</ol>
        <div class="label">① Cliquez l'étape qui pose problème · ② choisissez la bonne correction :</div>
        <div class="opts">${ex.fixes.map((f, i) => `<label class="opt"><input type="radio" name="fix${n}" value="${i}"><span>${esc(f)}</span></label>`).join("")}</div></div>`);
      const val = nm => { const c = $(`input[name="${nm}${n}"]:checked`, el); return c ? +c.value : null; };
      return { el, get: () => ({ step: val("bug"), fix: val("fix") }), lock: b => $$("input", el).forEach(i => i.disabled = b) };
    },
    build(ex) { return A.builder.mount(ex); },
  };

  /* ---------- carte d'exercice complète ---------- */
  A.ex.mount = function (ex, opts = {}) {
    const exam = !!opts.exam;
    const solved = ex.state && ex.state.solved;
    const card = h(`<section class="card ex ${ex.type}" id="ex-${esc(ex.id)}">
      <header class="ex-h"><span class="chip">${TYPE_LABEL[ex.type] || ex.type}</span>${solved && !exam ? `<span class="chip ok">✓ réussi</span>` : ""}</header>
      <div class="ex-body"></div><div class="ex-note tiny"></div>
      ${exam ? "" : `<div class="ex-actions"><button class="btn" type="button" data-act="check">Valider</button>${ex.has_hint ? `<button class="btn ghost" type="button" data-act="hint">💡 Indice</button>` : ""}${A.S.config?.coach ? `<button class="btn ghost" type="button" data-act="coach">🤖 Coach</button>` : ""}</div>
      <div class="hintbox" hidden></div><div class="feedback" role="status" aria-live="polite"></div>`}
    </section>`);
    const b = builders[ex.type](ex);
    const body = $(".ex-body", card);
    if (ex.type !== "build" && !b.hidePrompt) body.appendChild(h(`<div class="prompt">${A.md(ex.prompt)}</div>`));
    else if (ex.type === "build") body.appendChild(h(`<div class="prompt">${A.md(ex.prompt)}</div>`));
    body.appendChild(b.el);
    if (b.note) $(".ex-note", card).textContent = b.note;
    card.api = b;
    if (exam) return card;

    const fb = $(".feedback", card);
    const checkBtn = $("[data-act=check]", card);
    checkBtn.onclick = async () => {
      const answer = b.get();
      checkBtn.disabled = true;
      try {
        const res = await A.post(`/api/exercises/${ex.id}/submit`, { answer });
        A.celebrate(res);
        if (res.xp) { A.S.me && (A.S.me.xp = res.xp); A.chrome(); }
        showResult(card, ex, b, res);
        if (res.correct && opts.onSolved) opts.onSolved(ex.id, res);
      } catch (e) { fb.innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
      checkBtn.disabled = false;
    };
    const hintBtn = $("[data-act=hint]", card);
    if (hintBtn) hintBtn.onclick = async () => {
      const r = await A.get(`/api/exercises/${ex.id}/hint`);
      const hb = $(".hintbox", card); hb.hidden = false;
      hb.innerHTML = `💡 ${esc(r.hint)}${r.cost ? `<small> — ${esc(r.cost)}</small>` : ""}`;
    };
    const coachBtn = $("[data-act=coach]", card);
    if (coachBtn) coachBtn.onclick = () => A.coachDialog({ exercise_id: ex.id, lesson_id: opts.lessonId });
    return card;
  };

  function showResult(card, ex, b, res) {
    const fb = $(".feedback", card);
    const parts = [];
    if (res.correct) {
      parts.push(`<div class="fb good"><strong>✔ Bravo !</strong>${res.xp_gained ? ` <span class="xpchip">+${res.xp_gained} XP</span>` : ` <span class="tiny">(déjà réussi — pas de XP supplémentaires)</span>`}</div>`);
    } else if (ex.type === "build") {
      const st = res.feedback || [];
      const bad = st.filter(s => s.status !== "ok").length;
      parts.push(`<div class="fb bad"><strong>Pas encore.</strong> ${res.missing ? `Il manque ${A.plural(res.missing, "étape", "étapes")}. ` : ""}${bad ? `${A.plural(bad, "brique à revoir", "briques à revoir")} (marquées en rouge). ` : ""}Score : ${Math.round(res.score * 100)} %.</div>`);
    } else if (ex.type === "debug") {
      parts.push(`<div class="fb bad"><strong>Pas encore.</strong> Étape ${res.step_ok ? "✔ trouvée" : "✘ à revoir"} · correction ${res.fix_ok ? "✔ bonne" : "✘ à revoir"}.</div>`);
    } else if (["order", "match", "fill"].includes(ex.type) && res.score > 0) {
      parts.push(`<div class="fb bad"><strong>Presque !</strong> ${Math.round(res.score * 100)} % de bonnes réponses. Réessayez.</div>`);
    } else {
      parts.push(`<div class="fb bad"><strong>Pas tout à fait.</strong> Relisez la leçon ou prenez un indice, puis réessayez.</div>`);
    }
    if (res.solution && !res.correct) parts.push(`<div class="fb note"><strong>Bonne réponse :</strong> ${esc(res.solution)}</div>`);
    if (res.explain) parts.push(`<div class="fb note">📘 ${esc(res.explain)}</div>`);
    fb.innerHTML = parts.join("");
    if (ex.type === "build") {
      b.showFeedback(res);
      if (res.correct && res.run_log) fb.appendChild(A.builder.simButton(res.run_log, b));
      if (res.correct) {
        const sb = h(`<p><button type="button" class="btn ghost small">📘 Voir le corrigé détaillé</button></p>`);
        $("button", sb).onclick = async () => { const r = await A.get(`/api/exercises/${ex.id}/solution`); sb.replaceWith(A.builder.solutionBlock(ex, r.steps)); };
        fb.appendChild(sb);
      }
      if (res.solution_steps) fb.appendChild(A.builder.solutionBlock(ex, res.solution_steps));
    }
    if (res.correct) { $(".ex-h", card).querySelector(".chip.ok") || $(".ex-h", card).insertAdjacentHTML("beforeend", `<span class="chip ok">✓ réussi</span>`); }
  }

  /* ---------- coach IA ---------- */
  A.coachDialog = function (ctx) {
    const m = A.modal(`<h2>🤖 Coach</h2><p class="tiny">Posez votre question sur la leçon ou l'exercice. Le coach vous guide sans donner la solution complète.</p>
      <textarea id="coachQ" rows="3" maxlength="600" placeholder="Ex. : je ne comprends pas pourquoi mon expression renvoie vide…"></textarea>
      <p><button class="btn" id="coachGo">Demander</button></p><div id="coachA" class="coach-a" aria-live="polite"></div>`);
    $("#coachGo", m.el).onclick = async () => {
      const q = $("#coachQ", m.el).value.trim(); const out = $("#coachA", m.el);
      if (q.length < 4) return;
      out.innerHTML = `<p class="tiny">Le coach réfléchit…</p>`;
      try { const r = await A.post("/api/coach", { ...ctx, question: q }); out.innerHTML = `<div class="callout tip">${A.md(r.answer)}</div><p class="tiny">Questions restantes aujourd'hui : ${r.left}</p>`; }
      catch (e) { out.innerHTML = `<div class="fb bad">${esc(e.message)}</div>`; }
    };
  };
})();
