'use strict';
/**
 * « Spec » = description neutre d'un scénario (produite par l'IA ou par la bibliothèque).
 * Ce module normalise, valide et met en page cette description. Il ne fait AUCUN appel réseau.
 */
const { KINDS } = require('./catalog');

const ID_RE = /^[a-z][a-z0-9_]{0,40}$/;
const REF_RE = /\{\{\s*([a-z][a-z0-9_]*)(?:\.([^}]+?))?\s*\}\}/g;
const MAX_STEPS = 25;
const FAKE_ADDR_RE = /[\w.+-]+@(?:example\.(?:com|org|net|fr)|exemple\.(?:com|fr)|test\.com|domain\.com|votre-?domaine\.\w+)/i;

const str = (v, max = 4000) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim().slice(0, max);
const arr = (v) => (Array.isArray(v) ? v : []);
const strList = (v, max = 30, len = 600) => arr(v).map((x) => str(typeof x === 'object' && x ? Object.values(x).join(' — ') : x, len)).filter(Boolean).slice(0, max);

function normalizeSpec(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const steps = arr(r.steps).slice(0, MAX_STEPS).map((s, i) => {
    const o = s && typeof s === 'object' ? s : {};
    const id = str(o.id, 60).toLowerCase().replace(/[^a-z0-9_]/g, '_').replace(/^[^a-z]+/, 's$&') || `etape_${i + 1}`;
    return {
      id,
      kind: str(o.kind, 60),
      name: str(o.name, 80) || id,
      explain: str(o.explain, 1200),
      params: o.params && typeof o.params === 'object' && !Array.isArray(o.params) ? o.params : {},
      next: arr(o.next).map((x) => str(x, 60)).filter(Boolean),
      on_true: arr(o.on_true).map((x) => str(x, 60)).filter(Boolean),
      on_false: arr(o.on_false).map((x) => str(x, 60)).filter(Boolean),
    };
  });
  const platform = ['n8n', 'make', 'both'].includes(r.platform) ? r.platform : 'both';
  return {
    title: str(r.title, 120) || 'Scénario sans titre',
    summary: str(r.summary, 2000),
    platform,
    platform_reason: str(r.platform_reason, 1200),
    architecture: str(r.architecture, 3000),
    apps: arr(r.apps).slice(0, 20).map((a) => ({ name: str(a && a.name, 80), role: str(a && a.role, 300) })).filter((a) => a.name),
    credentials: arr(r.credentials).slice(0, 20).map((c) => ({ app: str(c && c.app, 80), what: str(c && c.what, 400), how: str(c && c.how, 800) })).filter((c) => c.app),
    steps,
    sample_payload: r.sample_payload && typeof r.sample_payload === 'object' ? r.sample_payload : null,
    test_plan: strList(r.test_plan),
    risks: strList(r.risks),
    beginner_notes: strList(r.beginner_notes),
  };
}

/** Liste des liens sortants d'une étape : [{to, label}] */
function edges(step) {
  const def = KINDS[step.kind];
  if (def && def.branches) {
    return [...step.on_true.map((to) => ({ to, label: 'Oui' })), ...step.on_false.map((to) => ({ to, label: 'Non' }))];
  }
  return step.next.map((to) => ({ to, label: '' }));
}

/** Chaque chaîne de caractères imbriquée dans les paramètres. */
function* walkStrings(v) {
  if (typeof v === 'string') yield v;
  else if (Array.isArray(v)) for (const x of v) yield* walkStrings(x);
  else if (v && typeof v === 'object') for (const x of Object.values(v)) yield* walkStrings(x);
}

function refsOf(step) {
  const out = [];
  for (const s of walkStrings(step.params)) for (const m of s.matchAll(REF_RE)) out.push(m[1]);
  return out;
}

/** Validation complète. Renvoie { errors:[], warnings:[] } (messages en français, destinés aux utilisateurs). */
function validateSpec(spec) {
  const errors = [], warnings = [];
  const steps = spec.steps || [];
  if (!steps.length) return { errors: ['Le scénario ne contient aucune étape.'], warnings };
  const byId = new Map();
  for (const s of steps) {
    if (!ID_RE.test(s.id)) errors.push(`Identifiant d'étape invalide : « ${s.id} ».`);
    if (byId.has(s.id)) errors.push(`Identifiant d'étape en double : « ${s.id} ».`);
    byId.set(s.id, s);
  }
  const triggers = steps.filter((s) => (KINDS[s.kind] || {}).category === 'trigger');
  if (triggers.length !== 1) errors.push(`Il faut exactement un déclencheur (trouvé : ${triggers.length}).`);

  const indeg = new Map(steps.map((s) => [s.id, 0]));
  for (const s of steps) {
    const def = KINDS[s.kind];
    if (!def) { errors.push(`Étape « ${s.name} » : type inconnu « ${s.kind} ».`); continue; }
    for (const key of def.required) {
      const v = s.params[key];
      const empty = v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'object' && !Array.isArray(v) && !Object.keys(v).length);
      if (empty) errors.push(`Étape « ${s.name} » : le paramètre « ${key} » est obligatoire.`);
    }
    if (def.branches) {
      if (s.next.length) errors.push(`Étape « ${s.name} » : une étape à deux branches utilise on_true / on_false, pas next.`);
      if (!s.on_true.length || !s.on_false.length) errors.push(`Étape « ${s.name} » : les deux branches (oui / non) doivent contenir au moins une étape.`);
    } else if (s.on_true.length || s.on_false.length) {
      errors.push(`Étape « ${s.name} » : on_true / on_false sont réservés aux conditions.`);
    }
    for (const e of edges(s)) {
      if (!byId.has(e.to)) errors.push(`Étape « ${s.name} » : la suite « ${e.to} » n'existe pas.`);
      else if (e.to === s.id) errors.push(`Étape « ${s.name} » : elle ne peut pas pointer vers elle-même.`);
      else indeg.set(e.to, indeg.get(e.to) + 1);
    }
  }
  for (const [id, n] of indeg) {
    const s = byId.get(id);
    if (n > 1) errors.push(`Étape « ${s.name} » : plusieurs chemins y arrivent (la fusion de branches n'est pas gérée dans cette version).`);
    if (n > 0 && (KINDS[s.kind] || {}).category === 'trigger') errors.push(`Le déclencheur « ${s.name} » ne peut pas être la suite d'une autre étape.`);
  }

  // Accessibilité + ancêtres (pour contrôler les références {{id.champ}})
  const root = triggers[0];
  const ancestors = new Map(); // id -> Set(ancêtres)
  if (root && !errors.some((e) => e.includes('n\'existe pas'))) {
    const seen = new Set();
    const stack = [[root.id, new Set()]];
    while (stack.length) {
      const [id, anc] = stack.pop();
      if (seen.has(id)) { errors.push('Le scénario contient une boucle.'); break; }
      seen.add(id); ancestors.set(id, anc);
      const s = byId.get(id);
      for (const e of edges(s)) if (byId.has(e.to)) stack.push([e.to, new Set([...anc, id])]);
    }
    for (const s of steps) if (!seen.has(s.id)) errors.push(`Étape « ${s.name} » : elle n'est reliée à aucun chemin depuis le déclencheur.`);
  }
  for (const s of steps) {
    for (const ref of new Set(refsOf(s))) {
      if (!byId.has(ref)) errors.push(`Étape « ${s.name} » : la donnée {{${ref}…}} fait référence à une étape inexistante.`);
      else if (ancestors.size && ancestors.has(s.id) && !ancestors.get(s.id).has(ref)) errors.push(`Étape « ${s.name} » : la donnée {{${ref}…}} vient d'une étape qui n'est pas encore exécutée à ce moment.`);
    }
  }
  if (steps.some((s) => s.kind === 'respond_webhook') && root && root.kind !== 'trigger_webhook') errors.push('« Répondre au webhook » exige un déclencheur de type webhook.');

  // Avertissements
  const wantsMake = spec.platform === 'make' || spec.platform === 'both';
  for (const s of steps) {
    const def = KINDS[s.kind];
    if (!def) continue;
    if (wantsMake && (def.make === null || def.n8nOnly) && def.category !== 'trigger') warnings.push(`« ${s.name} » n'a pas d'équivalent direct dans Make : un module de remplacement est prévu, à adapter.`);
    if (s.kind === 'code') warnings.push(`« ${s.name} » contient du code JavaScript : relisez-le avant d'activer le scénario.`);
    if (s.kind === 'send_email' && !steps.some((x) => x.kind === 'human_approval')) warnings.push(`« ${s.name} » envoie un e-mail sans validation humaine : testez d'abord avec votre propre adresse.`);
    for (const key of Object.keys(s.params)) if (typeof s.params[key] === 'string' && /A_REMPLIR/.test(s.params[key])) warnings.push(`« ${s.name} » : la valeur « ${key} » est à renseigner (A_REMPLIR).`);
    // Adresses d'exemple inventées par l'IA (vous@example.com…) : le message partirait vers une adresse qui n'est pas la vôtre
    for (const str of walkStrings(s.params)) if (FAKE_ADDR_RE.test(str)) { warnings.push(`« ${s.name} » : une adresse d'exemple (${str.match(FAKE_ADDR_RE)[0]}) a été proposée. Remplacez-la par une vraie adresse avant de lancer le scénario.`); break; }
  }
  if (root && steps.length < 2) warnings.push('Le scénario ne contient que le déclencheur.');
  return { errors: [...new Set(errors)], warnings: [...new Set(warnings)] };
}

/** Mise en page en arbre : colonne = profondeur, ligne = feuilles successives. */
function layout(spec) {
  const byId = new Map(spec.steps.map((s) => [s.id, s]));
  const trig = spec.steps.find((s) => (KINDS[s.kind] || {}).category === 'trigger') || spec.steps[0];
  const pos = {};
  let row = 0;
  const seen = new Set();
  function place(id, col) {
    const s = byId.get(id);
    if (!s || seen.has(id)) return;
    seen.add(id);
    const ch = edges(s).filter((e) => byId.has(e.to));
    if (!ch.length) { pos[id] = { col, row: row++ }; return; }
    for (const e of ch) place(e.to, col + 1);
    pos[id] = { col, row: pos[ch[0].to] ? pos[ch[0].to].row : row++ };
  }
  if (trig) place(trig.id, 0);
  for (const s of spec.steps) if (!pos[s.id]) pos[s.id] = { col: 0, row: row++ };
  return pos;
}

module.exports = { normalizeSpec, validateSpec, edges, layout, refsOf, walkStrings, REF_RE, str };
