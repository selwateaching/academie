/* SVT (Sciences de la vie et de la Terre) : exercices.
 * Les fichiers data-<niveau>.js déposent leurs données dans window.SVT_DATA ; ce fichier (chargé avant catalog.js)
 * en fait des compétences d'exercices « SVT » pour chaque niveau, en français et en arabe.
 * Une compétence = une banque de questions à choix ; chaque tirage choisit une question et mélange les choix.
 */
(function (root) {
  'use strict';
  const GEN = root.MathsGen.GEN;
  const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const isAr = () => !!(root.STRINGS && root.STRINGS['svt.lang'] === 'ar');
  const pairs = {};   // identifiant de banque → liste de questions
  const dom = {};     // niveau → domaine SVT du catalogue
  const arCat = {};
  root.STRINGS['svt.lang'] = 'fr';
  root.STRINGS_AR['svt.lang'] = 'ar';
  root.AR_CATALOG = root.AR_CATALOG || {};

  GEN.svt_qcm = (p) => {
    const bank = pairs[p.bank], k = isAr() ? 1 : 0;
    const it = bank[R(0, bank.length - 1)];
    const ok = it.ok[k], bads = shuf(it.bad.map((b) => b[k]).filter((b, i, a) => b !== ok && a.indexOf(b) === i)).slice(0, 3);
    const choices = shuf([ok, ...bads]).map((v) => ({ v, label: v }));
    return { q: it.q[k], kind: 'choice', ans: ok, choices, exp: it.exp[k] };
  };

  const levels = root.SVT_DATA || {};
  Object.keys(levels).forEach((lv) => {
    const L = levels[lv], cats = [];
    L.ex.forEach(([cf, ca, skills], ci) => {
      arCat[cf] = ca;
      cats.push({ name: cf, skills: skills.map(([tf, ta, items], si) => {
        arCat[tf] = ta; const id = `${lv}.${ci}.${si}`; pairs[id] = items.map(([q, ok, bad, exp]) => ({ q, ok, bad, exp }));
        return [tf, 'svt_qcm', { bank: id }];
      }) });
    });
    dom[lv] = { name: 'SVT', cats };
  });
  arCat.SVT = 'علوم الطبيعة والحياة';
  Object.assign(root.AR_CATALOG, arCat);
  root.SVT_DOMAINS = dom;
  root.SVT_BANKS = pairs;
}(typeof window !== 'undefined' ? window : globalThis));
