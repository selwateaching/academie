'use strict';
const { KINDS, OPS, EMAIL_FIELDS, kv, asStr } = require('./catalog');
const { edges, layout, REF_RE } = require('./spec');

/**
 * Génère un blueprint Make (format d'export de scénario).
 * ATTENTION : Make ne documente pas ce format publiquement. Les blueprints générés
 * sont donc marqués « expérimentaux » : le guide pas à pas reste la référence si l'import échoue.
 */
function compileMake(spec) {
  const warnings = [], notes = [];
  const pos = layout(spec);
  const byId = new Map(spec.steps.map((s) => [s.id, s]));
  const moduleId = new Map(); // id d'étape -> numéro de module Make (ou null)
  const routerIds = new Map(); // id d'étape -> numéro du routeur Make associé
  let counter = 0;
  const nextId = () => ++counter;

  // 1) numérotation dans l'ordre d'exécution (préordre)
  const order = [];
  (function walk(id) {
    const s = byId.get(id); if (!s) return;
    order.push(s);
    for (const e of edges(s)) walk(e.to);
  })(spec.steps.find((s) => KINDS[s.kind].category === 'trigger').id);
  for (const s of order) {
    const def = KINDS[s.kind];
    if (def.make && def.make.router) { const id = nextId(); moduleId.set(s.id, id); routerIds.set(s.id, id); continue; }
    if (def.make === null && def.category === 'trigger') moduleId.set(s.id, null);
    else moduleId.set(s.id, nextId());
    if (def.branches || edges(s).length > 1) routerIds.set(s.id, nextId());
  }

  const ref = (id, path) => {
    const s = byId.get(id), def = KINDS[s.kind], mid = moduleId.get(id);
    if (mid == null) { warnings.push(`« ${s.name} » n'a pas de module dans Make : la donnée {{${id}.${path || ''}}} est à reconnecter.`); return `{{A_RECONNECTER}}`; }
    if (s.kind === 'human_approval') return `{{${mid}.${path || 'approved'}}}`;
    if (!path) return `{{${mid}.${(def.make && def.make.out) || 'result'}}}`;
    if (def.fields) { const first = path.split('.')[0]; const mapped = def.fields.make[first]; if (mapped) return `{{${mid}.${[mapped, ...path.split('.').slice(1)].join('.')}}}`; }
    return `{{${mid}.${path.trim()}}}`;
  };
  const ctx = { t: (str) => (typeof str === 'string' ? str.replace(REF_RE, (_, id, path) => ref(id, path)) : str) };
  ctx.tr = ctx.t;

  const designer = (s) => { const p = pos[s.id]; return { x: p.col * 300, y: p.row * 150 }; };

  function moduleFor(s) {
    const def = KINDS[s.kind];
    const id = moduleId.get(s.id);
    if (def.makeNote) { const n = def.makeNote(s.params); if (n) notes.push(`${s.name} : ${n}`); }
    if (def.make) {
      const b = def.make.build(s.params, ctx);
      return { id, module: def.make.module, version: def.make.version, parameters: b.parameters || {}, mapper: b.mapper === undefined ? {} : b.mapper, metadata: { designer: designer(s), restore: {}, parameters: [], expect: [] } };
    }
    // Pas d'équivalent : module de remplacement SÛR (valeur « refusé » par défaut pour une approbation)
    if (s.kind === 'human_approval') {
      return { id, module: 'util:SetVariables', version: 1, parameters: {}, mapper: { variables: [{ name: 'approved', value: 'false' }], scope: 'roundtrip' }, metadata: { designer: designer(s), restore: {}, parameters: [], expect: [] } };
    }
    return { id, module: 'util:SetVariables', version: 1, parameters: {}, mapper: { variables: [{ name: 'A_REMPLACER', value: `Étape « ${s.name} » à construire dans Make` }], scope: 'roundtrip' }, metadata: { designer: designer(s), restore: {}, parameters: [], expect: [] } };
  }

  function filterFor(s, positive) {
    let op = OPS[s.params.op] || OPS.equals, key = s.params.op in OPS ? s.params.op : 'equals';
    if (!positive) { key = op.neg; op = OPS[key]; }
    const cond = { a: ctx.t(asStr(s.params.left)), o: op.make };
    if (!['exist', 'notexist'].includes(op.make)) cond.b = ctx.t(asStr(s.params.right));
    return { name: positive ? 'Oui' : 'Non', conditions: [[cond]] };
  }

  function emit(id, flow) {
    const s = byId.get(id), def = KINDS[s.kind];
    if (moduleId.get(id) != null) {
      if (!(def.make && def.make.router)) flow.push(moduleFor(s)); // le routeur d'une condition est ajouté plus bas
    } else if (def.makeNote) notes.push(`${s.name} : ${def.makeNote(s.params)}`);
    const ch = edges(s).filter((e) => byId.has(e.to));
    if (def.branches) {
      const router = { id: routerIds.get(s.id), module: 'builtin:BasicRouter', version: 1, mapper: null, metadata: { designer: designer(s) }, routes: [] };
      if (s.kind === 'human_approval') {
        const synthetic = { ...s, params: { left: `{{${s.id}.approved}}`, op: 'equals', right: 'true' } };
        warnings.push(`« ${s.name} » : remplacez le module de remplacement par votre mécanisme d'approbation (la valeur « approved » est « false » tant qu'il n'est pas branché).`);
        buildRoutes(synthetic, ch, router);
      } else {
        buildRoutes(s, ch, router);
      }
      flow.push(router);
    } else if (ch.length === 1) {
      emit(ch[0].to, flow);
    } else if (ch.length > 1) {
      const router = { id: routerIds.get(s.id), module: 'builtin:BasicRouter', version: 1, mapper: null, metadata: { designer: designer(s) }, routes: [] };
      for (const e of ch) { const f = []; emit(e.to, f); router.routes.push({ flow: f }); }
      warnings.push(`« ${s.name} » : plusieurs branches parallèles. Dans Make, les routes s'exécutent l'une après l'autre (ordre non garanti).`);
      flow.push(router);
    }
  }
  function buildRoutes(s, ch, router) {
    for (const positive of [true, false]) {
      const f = [];
      for (const e of ch.filter((x) => (x.label === 'Oui') === positive)) emit(e.to, f);
      if (f.length) f[0].filter = filterFor(s, positive);
      router.routes.push({ flow: f });
    }
  }

  const root = spec.steps.find((s) => KINDS[s.kind].category === 'trigger');
  const flow = [];
  emit(root.id, flow);

  for (const s of spec.steps) {
    const c = KINDS[s.kind].credential;
    if (c) warnings.push(`Connexion à créer dans le module « ${s.name} » : ${c}.`);
  }
  warnings.push('Blueprint EXPÉRIMENTAL : Make peut refuser certains champs à l\'import. Dans ce cas, suivez le guide pas à pas (étape par étape).');

  return {
    blueprint: {
      name: spec.title.slice(0, 100),
      flow,
      metadata: { instant: root.kind === 'trigger_webhook', version: 1, scenario: { roundtrips: 1, maxErrors: 3, autoCommit: true, autoCommitTriggerLast: true, sequential: false, slots: null, confidential: false, dataloss: false, dlq: false, freshVariables: false }, designer: { orphans: [] } },
    },
    notes: [...new Set(notes)],
    warnings: [...new Set(warnings)],
  };
}

module.exports = { compileMake };
