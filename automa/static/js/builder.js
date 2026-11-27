/* Constructeur de scénario : palette → canvas ordonné → réglages → vérification → simulation. */
"use strict";
(function () {
  const { esc, h, $, $$ } = A;
  const CATS = { trigger: "Déclencheurs", action: "Actions", logic: "Logique", error: "Erreurs" };
  const MAX_STEPS = 14;
  A.builder = {};

  A.builder.mount = function (ex) {
    const nodes = A.S.catalog.nodes;
    const plat = ex.platform;
    const unit = plat === "make" ? "module" : "nœud";
    let steps = [], sel = -1, locked = false, marks = null;

    const el = h(`<div class="bld ${plat}">
      <div class="bld-head"><span class="chip ${plat}">${plat === "make" ? "Make · scénario" : "n8n · workflow"}</span><span class="tiny">≈ ${ex.expected} ${unit}s attendus · cliquez une brique pour l'ajouter, puis réglez-la.</span>
        <span class="grow"></span><button type="button" class="btn small ghost" data-act="clear">Tout effacer</button></div>
      <div class="bld-grid">
        <aside class="pal" aria-label="Palette de briques"><input type="search" class="palq" placeholder="Rechercher une brique…" aria-label="Rechercher une brique"><div class="pal-list"></div></aside>
        <div class="bld-main"><div class="canvas" aria-label="Scénario en construction"></div><div class="cfg" aria-live="polite"></div></div>
      </div></div>`);
    const pal = $(".pal-list", el), canvas = $(".canvas", el), cfg = $(".cfg", el);

    const nm = id => nodes[id].name[plat];

    function paintPalette() {
      const q = $(".palq", el).value.trim().toLowerCase();
      const groups = {};
      ex.palette.forEach(id => {
        const n = nodes[id];
        if (q && !(nm(id) + " " + n.tip).toLowerCase().includes(q)) return;
        (groups[n.cat] = groups[n.cat] || []).push(id);
      });
      pal.innerHTML = Object.keys(CATS).filter(c => groups[c]).map(c => `<div class="pgroup"><div class="ptitle">${CATS[c]}</div>${groups[c].map(id =>
        `<button type="button" class="pitem ${c}" data-id="${id}" title="${esc(nodes[id].tip || "")}"><span class="pi">${nodes[id].icon}</span><span>${esc(nm(id))}</span></button>`).join("")}</div>`).join("")
        || `<p class="tiny">Aucune brique ne correspond.</p>`;
      $$(".pitem", pal).forEach(b => b.onclick = () => add(b.dataset.id));
    }

    function add(id) {
      if (locked) return;
      if (steps.length >= MAX_STEPS) return A.toast(`Maximum ${MAX_STEPS} briques.`, "warn");
      steps.push({ node: id, cfg: {} });
      sel = steps.length - 1; marks = null; paint();
      const target = $$(".nd", canvas)[sel];
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }

    function clearMarks() {
      marks = null;
      $$(".nd", canvas).forEach(b => b.classList.remove("ok", "wrong_node", "bad_cfg", "extra"));
      $$(".mark", canvas).forEach(m => m.parentNode.removeChild(m));
      $$(".fld.err", cfg).forEach(f => f.classList.remove("err"));
    }

    function paint() {
      if (!steps.length) {
        canvas.innerHTML = `<div class="empty">Votre scénario est vide.<br>Commencez par un <strong>déclencheur</strong> dans la palette ←</div>`;
      } else {
        canvas.innerHTML = steps.map((s, i) => {
          const n = nodes[s.node]; const mk = marks && marks[i];
          const cls = ["nd", n.cat, i === sel ? "sel" : "", mk ? mk.status : ""].join(" ");
          const badge = mk ? ({ ok: "✓", wrong_node: "✗", bad_cfg: "⚠", extra: "∅" }[mk.status] || "") : "";
          return `${i ? `<span class="link" aria-hidden="true"></span>` : ""}<div class="ndw"><button type="button" class="${cls}" data-i="${i}" draggable="true" aria-label="Étape ${i + 1} : ${esc(nm(s.node))}">
            <span class="num">${i + 1}</span><span class="ico">${n.icon}</span>${badge ? `<span class="mark">${badge}</span>` : ""}</button><span class="ndl">${esc(nm(s.node))}</span></div>`;
        }).join("");
      }
      $$(".nd", canvas).forEach(b => {
        const i = +b.dataset.i;
        b.onclick = () => { sel = i; paint(); };
        b.ondragstart = e => { e.dataTransfer.setData("text/plain", String(i)); };
        b.ondragover = e => e.preventDefault();
        b.ondrop = e => {
          e.preventDefault();
          const from = +e.dataTransfer.getData("text/plain");
          if (locked || Number.isNaN(from) || from === i) return;
          const moved = steps.splice(from, 1)[0]; steps.splice(i, 0, moved);
          sel = i; marks = null; paint();
        };
      });
      paintCfg();
    }

    function paintCfg() {
      if (sel < 0 || !steps[sel]) { cfg.innerHTML = steps.length ? `<p class="tiny">Sélectionnez une étape pour la régler.</p>` : ""; return; }
      const s = steps[sel], n = nodes[s.node], mk = marks && marks[sel];
      const fields = Object.entries(n.fields);
      cfg.innerHTML = `<div class="cfg-h"><strong>${n.icon} Étape ${sel + 1} — ${esc(nm(s.node))}</strong>
          <span class="mvs"><button type="button" class="ic" data-m="-1" ${sel === 0 ? "disabled" : ""} aria-label="Déplacer avant">←</button><button type="button" class="ic" data-m="1" ${sel === steps.length - 1 ? "disabled" : ""} aria-label="Déplacer après">→</button><button type="button" class="ic del" data-m="x" aria-label="Supprimer l'étape">🗑</button></span></div>
        ${n.tip ? `<p class="tiny">${esc(n.tip)}</p>` : ""}
        ${mk && mk.status === "wrong_node" ? `<div class="fb bad">Ce n'est pas la bonne brique à cette place.</div>` : ""}
        ${mk && mk.status === "extra" ? `<div class="fb bad">Brique en trop : le scénario attendu est plus court.</div>` : ""}
        ${fields.length ? `<div class="fields">${fields.map(([k, f]) => `<label class="fld ${mk && (mk.fields || []).indexOf(k) >= 0 ? "err" : ""}"><span>${esc(f.label)}</span>
          <select data-k="${k}"><option value="">— choisir —</option>${f.options.map(o => `<option ${s.cfg[k] === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select></label>`).join("")}</div>`
        : `<p class="tiny">Aucun réglage à faire sur cette brique.</p>`}`;
      $$("select", cfg).forEach(sl => sl.onchange = () => {
        if (locked) return;
        if (sl.value) s.cfg[sl.dataset.k] = sl.value; else delete s.cfg[sl.dataset.k];
        clearMarks();
      });
      $$(".mvs button", cfg).forEach(b => b.onclick = () => {
        if (locked) return;
        marks = null;
        if (b.dataset.m === "x") { steps.splice(sel, 1); sel = Math.min(sel, steps.length - 1); }
        else { const j = sel + +b.dataset.m; const t = steps[sel]; steps[sel] = steps[j]; steps[j] = t; sel = j; }
        paint();
      });
    }

    $(".palq", el).oninput = paintPalette;
    $("[data-act=clear]", el).onclick = () => { if (locked) return; steps = []; sel = -1; marks = null; paint(); };
    paintPalette(); paint();

    return {
      el, get: () => steps.map(s => ({ node: s.node, cfg: s.cfg })), lock: b => { locked = b; },
      showFeedback(res) {
        marks = res.feedback || [];
        const firstBad = marks.findIndex(m => m.status !== "ok");
        if (firstBad >= 0) sel = firstBad;
        paint();
      },
      highlight(i) {
        $$(".nd", canvas).forEach((b, k) => b.classList.toggle("run", k === i));
        const t = $$(".nd", canvas)[i];
        if (t && t.scrollIntoView) t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      },
      count: () => steps.length,
    };
  };

  /* ---------- simulation d'exécution ---------- */
  A.builder.simButton = function (log, b) {
    const wrap = h(`<div class="sim"><button type="button" class="btn alt">▶ Lancer la simulation avec des données d'exemple</button><ol class="simlog" hidden></ol></div>`);
    const btn = $("button", wrap), ol = $(".simlog", wrap);
    btn.onclick = () => {
      btn.disabled = true; ol.hidden = false;
      ol.innerHTML = log.map((l, i) => `<li data-i="${i}" class="pending"><span class="dot"></span><div><strong>${esc(l.label)}</strong><div class="logline"></div></div></li>`).join("");
      let i = 0;
      const tick = () => {
        if (i > 0) $(`li[data-i="${i - 1}"]`, ol).className = "done";
        if (i >= log.length) {
          b.highlight(-1);
          ol.insertAdjacentHTML("beforeend", `<li class="final"><span class="dot"></span><div><strong>✔ Exécution terminée sans erreur</strong><div class="logline">${log.length} étapes · durée simulée 3,2 s</div></div></li>`);
          btn.disabled = false; btn.textContent = "↻ Relancer la simulation";
          return;
        }
        const li = $(`li[data-i="${i}"]`, ol);
        li.className = "running"; $(".logline", li).textContent = log[i].log;
        b.highlight(i); i++; setTimeout(tick, 750);
      };
      tick();
    };
    return wrap;
  };

  A.builder.solutionBlock = function (ex, steps) {
    const nodes = A.S.catalog.nodes;
    return h(`<details class="solution" open><summary>🔍 Voir une solution possible</summary><ol>${steps.map(s => {
      const cfg = Object.entries(s.cfg || {}).map(([k, v]) => `${esc(nodes[s.node].fields[k].label)} : <em>${esc(v)}</em>`).join(" · ");
      return `<li>${nodes[s.node].icon} <strong>${esc(nodes[s.node].name[ex.platform])}</strong>${cfg ? `<br><span class="tiny">${cfg}</span>` : ""}<br><span class="tiny">${esc(s.label)}</span></li>`;
    }).join("")}</ol></details>`);
  };
})();
