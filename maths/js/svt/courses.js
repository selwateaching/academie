/* SVT (Sciences de la vie et de la Terre) : cours illustrés.
 * Chargé après courses.js et lang/ar-figs.js. Lit window.SVT_DATA (fichiers data-<niveau>.js) et ajoute
 * les cours français (COURSES), les cours arabes (AR_COURSES), les schémas (FIG) et leurs légendes arabes (AR_FIGS).
 * Cours : { id, icon, t:[fr,ar], i:[fr,ar], steps:[[h,p,fig]…], recap:[[fr,ar]…], quiz:[[q,[choix…],bonne]…] }  (chaque texte = [fr, ar])
 * Schémas (fig) : ['row', items] | ['cycle', items] | ['parts', emoji, items] | ['cols', gauche, droite] | ['layers', items] | ['bars', items]
 *   item = [emoji, fr, ar] ; layers : [fr, ar, couleur] ; bars : [fr, ar, valeur, couleur] ; cols : [fr, ar, [[fr, ar]…]]
 */
(function () {
  'use strict';
  const K = window.CourseKit, { C, svg, FIG } = K;
  const Cn = { vert: '#16a34a', bleu: '#0ea5e9', or: '#f59e0b', rouge: '#ef4444', brun: '#92400e', gris: '#64748b', rose: '#db2777', violet: '#7c3aed' };
  const tx = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.f || 'currentColor'}" stroke="none" font-size="${o.s || 12}" font-weight="${o.w || 700}" text-anchor="${o.a || 'middle'}">${s}</text>`;
  const emo = (x, y, e, s = 30, cls = '') => `<text${cls ? ` class="${cls}"` : ''} x="${x}" y="${y}" font-size="${s}" text-anchor="middle" fill="#000" stroke="none">${e}</text>`;
  const arrowDef = (id, c) => `<defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}" stroke="none"/></marker></defs>`;
  const figs = {}; // légendes arabes
  const cap = (fr, ar) => { if (ar) figs[fr] = ar; return fr; };

  const B = {
    row: (id, items) => {
      const n = items.length, w = 360, step = w / n; let b = arrowDef('a' + id, Cn.gris);
      items.forEach(([e, fr, ar], i) => {
        const x = step * i + step / 2;
        b += emo(x, 62, e, n > 4 ? 30 : 36, i === n - 1 ? 'pop' : '') + tx(x, 100, cap(fr, ar), { s: n > 4 ? 10.5 : 12 });
        if (i < n - 1) b += `<path d="M${x + step / 2 - 14} 54H${x + step / 2 + 6}" stroke="${Cn.gris}" stroke-width="2.5" marker-end="url(#a${id})"/>`;
      });
      return svg(360, 120, b);
    },
    cycle: (id, items) => {
      const n = items.length, cx = 180, cy = 92, r = 62; let b = arrowDef('a' + id, Cn.gris);
      items.forEach(([e, fr, ar], i) => {
        const a = (i / n) * 2 * Math.PI - Math.PI / 2, x = cx + r * 1.55 * Math.cos(a), y = cy + r * 0.95 * Math.sin(a);
        const a2 = ((i + 0.5) / n) * 2 * Math.PI - Math.PI / 2, ax = cx + r * 1.55 * Math.cos(a2), ay = cy + r * 0.95 * Math.sin(a2);
        const a3 = ((i + 0.62) / n) * 2 * Math.PI - Math.PI / 2, bx = cx + r * 1.55 * Math.cos(a3), by = cy + r * 0.95 * Math.sin(a3);
        b += emo(x.toFixed(1), (y + 8).toFixed(1), e, 28, i === 0 ? 'pop' : '') + tx(x.toFixed(1), (y + (Math.sin(a) > 0.3 ? 28 : -22)).toFixed(1), cap(fr, ar), { s: 11 });
        b += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}" stroke="${Cn.gris}" stroke-width="2.5" marker-end="url(#a${id})"/>`;
      });
      return svg(360, 190, b);
    },
    parts: (id, center, items) => {
      const n = items.length; let b = emo(180, 112, center, 84, 'pop');
      items.forEach(([e, fr, ar], i) => {
        const left = i % 2 === 0, row = Math.floor(i / 2), rows = Math.ceil(n / 2), y = 24 + row * (150 / Math.max(rows, 1)) + 20;
        const x = left ? 40 : 320;
        b += `<path d="M${left ? x + 34 : x - 34} ${y - 4}L${left ? 140 : 220} ${60 + row * (100 / Math.max(rows, 1))}" stroke="${Cn.gris}" stroke-width="1.6" stroke-dasharray="4 4"/>`;
        b += (e ? emo(x, y + 6, e, 22) : '') + tx(x, y + 26, cap(fr, ar), { s: 11 });
      });
      return svg(360, 190, b);
    },
    cols: (id, a, c) => {
      let b = '';
      [[a, 95, Cn.vert], [c, 265, Cn.bleu]].forEach(([col, x, k]) => {
        b += `<rect x="${x - 82}" y="8" width="164" height="${34 + col[2].length * 24}" rx="10" fill="${k}" fill-opacity=".12" stroke="${k}" stroke-width="2.5"/>` + tx(x, 30, cap(col[0], col[1]), { s: 13, f: k });
        col[2].forEach(([fr, ar], i) => { b += tx(x, 56 + i * 24, cap(fr, ar), { s: 11.5, w: 600 }); });
      });
      return svg(360, 50 + Math.max(a[2].length, c[2].length) * 24, b);
    },
    layers: (id, items) => {
      const h = 34; let b = '';
      items.forEach(([fr, ar, k], i) => { b += `<rect class="${i === 0 ? 'pop' : ''}" x="30" y="${8 + i * h}" width="300" height="${h - 4}" rx="6" fill="${k}" fill-opacity=".3" stroke="${k}" stroke-width="2.5"/>` + tx(180, 8 + i * h + 21, cap(fr, ar), { s: 12.5 }); });
      return svg(360, 14 + items.length * h, b);
    },
    bars: (id, items) => {
      const mx = Math.max(...items.map((x) => x[2])), n = items.length, bw = Math.min(54, 300 / n - 10); let b = L0(30, 150, 340, 150);
      items.forEach(([fr, ar, v, k], i) => {
        const x = 40 + (300 / n) * i + (300 / n - bw) / 2, hh = (v / mx) * 110;
        b += `<rect x="${x.toFixed(1)}" y="${(150 - hh).toFixed(1)}" width="${bw.toFixed(1)}" height="${hh.toFixed(1)}" rx="4" fill="${k || Cn.vert}" fill-opacity=".55" stroke="${k || Cn.vert}" stroke-width="2"/>` + tx((x + bw / 2).toFixed(1), (144 - hh).toFixed(1), v, { s: 12 }) + tx((x + bw / 2).toFixed(1), 168, cap(fr, ar), { s: 10.5 });
      });
      return svg(360, 178, b);
    },
  };
  const L0 = (a, b2, c, d) => `<line x1="${a}" y1="${b2}" x2="${c}" y2="${d}" stroke="currentColor" stroke-width="2.5"/>`;

  const D = window.SVT_DATA || {};
  window.AR_COURSES = window.AR_COURSES || {};
  Object.keys(D).forEach((lv) => D[lv].courses.forEach((c) => {
    const key = (i) => `svt_${c.id}_${i}`;
    const steps = c.steps.map((s, i) => {
      let fk;
      if (s[2]) { fk = key(i); const [kind, ...args] = s[2]; FIG[fk] = () => B[kind](fk, ...args); FIG[fk](); }
      return { h: s[0][0], p: s[1][0], fig: fk };
    });
    const course = { id: c.id, subj: 'svt', level: lv, icon: c.icon, title: c.t[0], intro: c.i[0], steps, recap: c.recap.map((r) => r[0]),
      quiz: c.quiz.map(([q, ch, a]) => ({ q: q[0], choices: ch.map((x) => x[0]), a })) };
    window.COURSES.push(course);
    window.AR_COURSES[c.id] = { title: c.t[1], intro: c.i[1], recap: c.recap.map((r) => r[1]),
      steps: c.steps.map((s) => ({ h: s[0][1], p: s[1][1] })), quiz: c.quiz.map(([q, ch]) => ({ q: q[1], choices: ch.map((x) => x[1]) })) };
  }));
  window.AR_FIGS = Object.assign(window.AR_FIGS || {}, figs);
  // ordre d'affichage : tous les cours d'un niveau restent groupés par matière dans l'interface ; ici on ajoute la matière
  if (!window.COURSE_SUBJECTS.some((s) => s.id === 'svt')) window.COURSE_SUBJECTS.push({ id: 'svt', label: 'SVT', icon: '🌱', color: '#15803d' });
  void C;
}());
