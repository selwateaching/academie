'use strict';
const crypto = require('crypto');
const { KINDS, EMAIL_FIELDS } = require('./catalog');
const { edges, layout, REF_RE } = require('./spec');

const uuidFrom = (s) => { const h = crypto.createHash('sha1').update(s).digest('hex'); return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-a${h.slice(17, 20)}-${h.slice(20, 32)}`; };

// Accès à un champ : a.b[0]['mon champ']
function accessor(path) {
  return path.split('.').map((seg) => {
    seg = seg.trim();
    const m = seg.match(/^([^[\]]*)((?:\[\d+\])*)$/);
    if (m && /^[A-Za-z_$][\w$]*$/.test(m[1])) return '.' + m[1] + m[2];
    if (m && m[1]) return `['${m[1].replace(/'/g, "\\'")}']${m[2]}`;
    return `['${seg.replace(/'/g, "\\'")}']`;
  }).join('');
}

function compileN8n(spec) {
  const warnings = [];
  const pos = layout(spec);
  const byId = new Map(spec.steps.map((s) => [s.id, s]));
  const names = new Map();
  const used = new Set();
  for (const s of spec.steps) {
    let n = s.name.replace(/[\r\n]+/g, ' ').slice(0, 60) || s.id, k = 2;
    const base = n;
    while (used.has(n.toLowerCase())) n = `${base} ${k++}`;
    used.add(n.toLowerCase()); names.set(s.id, n);
  }
  const expr = (id, path) => {
    const s = byId.get(id), def = KINDS[s.kind], q = `$('${names.get(id).replace(/'/g, "\\'")}').item.json`;
    if (!path) return def.n8n.out ? q + accessor(def.n8n.out) : q;
    if (s.kind === 'trigger_webhook') return q + '.body' + accessor(path);
    if (def.fields) { const first = path.split('.')[0]; const mapped = def.fields.n8n[first]; if (mapped) return q + accessor([mapped, ...path.split('.').slice(1)].join('.')); }
    return q + accessor(path);
  };
  const render = (str, withEq) => {
    if (typeof str !== 'string' || !new RegExp(REF_RE.source).test(str)) return str;
    const body = str.replace(REF_RE, (_, id, path) => `{{ ${expr(id, path)} }}`);
    return withEq ? '=' + body : body;
  };
  const ctx = { t: (s) => render(s, true), tr: (s) => render(s, false) };

  const nodes = [], connections = {};
  const connect = (fromName, outputIndex, toName) => {
    connections[fromName] = connections[fromName] || { main: [] };
    const m = connections[fromName].main;
    while (m.length <= outputIndex) m.push([]);
    m[outputIndex].push({ node: toName, type: 'main', index: 0 });
  };

  for (const s of spec.steps) {
    const def = KINDS[s.kind];
    const name = names.get(s.id);
    const p = pos[s.id];
    const node = {
      parameters: def.n8n.build(s.params, ctx),
      id: uuidFrom(`${spec.title}|${s.id}`),
      name,
      type: def.n8n.type,
      typeVersion: def.n8n.typeVersion,
      position: [250 + p.col * (def.n8n.approval ? 440 : 220), 300 + p.row * 160],
    };
    if (def.n8n.webhook) node.webhookId = uuidFrom(`wh|${spec.title}|${s.id}`);
    nodes.push(node);
    if (def.n8n.approval) {
      // « Envoyer et attendre » → un nœud Si vérifie la réponse
      const gate = `${name} – approuvé ?`;
      nodes.push({
        parameters: { conditions: { options: { caseSensitive: true, leftValue: '', typeValidation: 'loose' }, conditions: [{ id: 'a1', leftValue: '={{ $json.data.approved }}', rightValue: '', operator: { type: 'boolean', operation: 'true', singleValue: true } }], combinator: 'and' }, options: {} },
        id: uuidFrom(`${spec.title}|${s.id}|gate`), name: gate, type: 'n8n-nodes-base.if', typeVersion: 2.2, position: [node.position[0] + 220, node.position[1]],
      });
      connect(name, 0, gate);
      for (const e of edges(s)) connect(gate, e.label === 'Oui' ? 0 : 1, names.get(e.to));
      warnings.push(`« ${s.name} » : vérifiez à l'exécution de test que la réponse contient bien data.approved (selon la version de n8n).`);
      continue;
    }
    for (const e of edges(s)) connect(name, def.branches ? (e.label === 'Oui' ? 0 : 1) : 0, names.get(e.to));
  }

  const root = spec.steps.find((s) => KINDS[s.kind].category === 'trigger');
  nodes.push({
    parameters: { content: `## ${spec.title}\nGénéré par VELORA AI BUILDER (VeloraIA).\n**Avant d'activer :** connectez les identifiants de chaque nœud et lancez un test.`, height: 160, width: 380 },
    id: uuidFrom(`${spec.title}|note`), name: 'Note VELORA', type: 'n8n-nodes-base.stickyNote', typeVersion: 1, position: [250, 60],
  });

  for (const s of spec.steps) {
    const c = KINDS[s.kind].credential;
    if (c) warnings.push(`Identifiant à connecter dans le nœud « ${names.get(s.id)} » : ${c}.`);
  }
  return {
    workflow: { name: spec.title.slice(0, 100), nodes, connections, pinData: {}, settings: { executionOrder: 'v1' }, active: false, meta: { templateCredsSetupCompleted: false, generatedBy: 'VELORA AI BUILDER – VeloraIA' } },
    warnings: [...new Set(warnings)],
    trigger: root ? names.get(root.id) : null,
  };
}

module.exports = { compileN8n, uuidFrom, accessor };
