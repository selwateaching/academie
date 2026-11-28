'use strict';
/**
 * Contrôles de structure des FICHIERS (n8n / Make). Ils vérifient que le fichier est cohérent ;
 * ils ne prouvent pas que le scénario fonctionne : seul un test réel dans n8n / Make le prouve.
 */
const SECRET_RE = /(sk-[A-Za-z0-9_-]{20,}|AIza[0-9A-Za-z_-]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|ghp_[A-Za-z0-9]{30,}|Bearer\s+[A-Za-z0-9._-]{24,}|-----BEGIN [A-Z ]*PRIVATE KEY-----)/;
const TRIGGER_RE = /(trigger|webhook|emailReadImap|cron|start)$/i;

function checkN8nWorkflow(wf) {
  const f = [];
  const add = (level, code, message, node) => f.push({ level, code, message, node: node || null });
  if (!wf || typeof wf !== 'object' || Array.isArray(wf)) { add('error', 'format', 'Le fichier n\'est pas un workflow n8n (objet JSON attendu).'); return f; }
  if (!Array.isArray(wf.nodes) || !wf.nodes.length) { add('error', 'nodes', 'Le workflow ne contient aucun nœud (« nodes »).'); return f; }
  if (typeof wf.connections !== 'object' || wf.connections === null || Array.isArray(wf.connections)) add('error', 'connections', 'La section « connections » est absente ou invalide.');
  const names = new Map(), ids = new Set();
  for (const [i, n] of wf.nodes.entries()) {
    const label = n && n.name ? n.name : `nœud n°${i + 1}`;
    if (!n || typeof n !== 'object') { add('error', 'node', `Nœud n°${i + 1} invalide.`); continue; }
    if (!n.name) add('error', 'node-name', `Nœud n°${i + 1} sans nom.`);
    if (!n.type) add('error', 'node-type', `Le nœud « ${label} » n'a pas de type.`);
    if (typeof n.typeVersion !== 'number') add('error', 'node-version', `Le nœud « ${label} » n'a pas de version (typeVersion).`, n.name);
    if (!Array.isArray(n.position) || n.position.length !== 2 || n.position.some((v) => typeof v !== 'number')) add('error', 'node-position', `Le nœud « ${label} » a une position invalide (deux nombres attendus).`, n.name);
    if (n.parameters !== undefined && (typeof n.parameters !== 'object' || n.parameters === null)) add('error', 'node-params', `Le nœud « ${label} » a des paramètres invalides.`, n.name);
    if (n.name) { if (names.has(n.name)) add('error', 'dup-name', `Deux nœuds portent le même nom : « ${n.name} ».`, n.name); names.set(n.name, n); }
    if (n.id) { if (ids.has(n.id)) add('error', 'dup-id', `Identifiant de nœud en double : ${n.id}.`, n.name); ids.add(n.id); }
    if (n.disabled) add('info', 'disabled', `Le nœud « ${label} » est désactivé.`, n.name);
  }
  const incoming = new Set();
  for (const [from, outs] of Object.entries(wf.connections || {})) {
    if (!names.has(from)) { add('error', 'conn-from', `Une connexion part d'un nœud qui n'existe pas : « ${from} ».`); continue; }
    for (const group of Object.values(outs || {})) for (const branch of group || []) for (const link of branch || []) {
      if (!link || !names.has(link.node)) add('error', 'conn-to', `La connexion « ${from} » → « ${link && link.node} » vise un nœud inexistant.`, from);
      else incoming.add(link.node);
    }
  }
  const real = wf.nodes.filter((n) => n && n.type && !/stickyNote$/.test(n.type));
  const triggers = real.filter((n) => TRIGGER_RE.test(n.type));
  if (!triggers.length) add('error', 'no-trigger', 'Aucun déclencheur : le workflow ne pourra pas démarrer tout seul.');
  if (triggers.length > 1) add('info', 'multi-trigger', `${triggers.length} déclencheurs détectés.`);
  for (const n of real) if (!TRIGGER_RE.test(n.type) && !incoming.has(n.name)) add('warning', 'orphan', `Le nœud « ${n.name} » n'est relié à aucun nœud précédent : il ne sera jamais exécuté.`, n.name);
  const dump = (n) => JSON.stringify(n.parameters || {});
  for (const n of real) {
    const d = dump(n);
    if (SECRET_RE.test(d)) add('error', 'secret', `Le nœud « ${n.name} » contient ce qui ressemble à une clé secrète écrite en dur. Utilisez un identifiant (credential) n8n à la place.`, n.name);
    if (/A_REMPLIR/.test(d)) add('warning', 'placeholder', `Le nœud « ${n.name} » contient une valeur à compléter (A_REMPLIR).`, n.name);
    for (const m of d.matchAll(/\$\(\\?["']([^"'\\]+)\\?["']\)/g)) if (!names.has(m[1])) add('error', 'bad-ref', `Le nœud « ${n.name} » lit les données du nœud « ${m[1]} », qui n'existe pas.`, n.name);
    if (/n8n-nodes-base\.code$/.test(n.type) && /(child_process|process\.env|eval\(|new Function)/.test(d)) add('warning', 'code-risk', `Le code du nœud « ${n.name} » utilise des fonctions sensibles (process.env, eval, child_process…).`, n.name);
    if (/n8n-nodes-base\.if$/.test(n.type)) {
      const out = (wf.connections[n.name] || {}).main || [];
      if (!out[1] || !out[1].length) add('info', 'if-single', `La condition « ${n.name} » n'a pas de chemin « sinon » : les cas refusés s'arrêtent là.`, n.name);
    }
  }
  if (wf.active === true) add('warning', 'active', 'Le workflow est marqué « actif » : à l\'import, vérifiez-le avant de le laisser actif.');
  if (!wf.settings || (!wf.settings.errorWorkflow && !real.some((n) => n.onError || n.continueOnFail))) add('info', 'no-error-handling', 'Aucune gestion d\'erreur (workflow d\'erreur ou « continuer en cas d\'erreur »). Recommandé avant la mise en production.');
  return f;
}

function checkMakeBlueprint(bp) {
  const f = [];
  const add = (level, code, message) => f.push({ level, code, message });
  if (!bp || typeof bp !== 'object' || !Array.isArray(bp.flow) || !bp.flow.length) { add('error', 'format', 'Blueprint Make invalide : la liste « flow » est absente ou vide.'); return f; }
  const ids = new Set();
  (function walk(flow) {
    for (const m of flow) {
      if (typeof m.id !== 'number') add('error', 'id', 'Un module n\'a pas d\'identifiant numérique.');
      else { if (ids.has(m.id)) add('error', 'dup-id', `Identifiant de module en double : ${m.id}.`); ids.add(m.id); }
      if (!m.module || !/^[\w-]+:[\w]+$/.test(m.module)) add('error', 'module', `Module invalide : « ${m.module} ».`);
      if (typeof m.version !== 'number') add('error', 'version', `Le module ${m.module} n'a pas de version.`);
      for (const r of m.routes || []) walk(r.flow || []);
    }
  })(bp.flow);
  const text = JSON.stringify(bp);
  if (SECRET_RE.test(text)) add('error', 'secret', 'Le blueprint contient ce qui ressemble à une clé secrète écrite en dur.');
  for (const m of text.matchAll(/\{\{(\d+)\./g)) if (!ids.has(Number(m[1]))) { add('error', 'bad-ref', `Une donnée fait référence au module ${m[1]}, qui n'existe pas.`); break; }
  return f;
}

module.exports = { checkN8nWorkflow, checkMakeBlueprint };
