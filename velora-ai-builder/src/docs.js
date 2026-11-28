'use strict';
const { KINDS } = require('./catalog');
const { edges } = require('./spec');

const bullet = (arr) => (arr.length ? arr.map((x) => `- ${x}`).join('\n') : '_Aucun._');

/** Documentation technique en Markdown, générée de façon déterministe à partir du scénario. */
function buildDoc(spec, { makeNotes = [], n8nWarnings = [], makeWarnings = [], validation = { errors: [], warnings: [] }, status = 'brouillon' } = {}) {
  const byId = new Map(spec.steps.map((s) => [s.id, s]));
  const L = [];
  L.push(`# ${spec.title}`, '', `_Document généré par VELORA AI BUILDER (VeloraIA) — statut : **${status}**_`, '');
  L.push('## Résumé du besoin', '', spec.summary || '_Non précisé._', '');
  if (spec.platform_reason) L.push('## Plateforme recommandée', '', `**${spec.platform === 'both' ? 'Make et n8n' : spec.platform === 'n8n' ? 'n8n' : 'Make'}** — ${spec.platform_reason}`, '');
  if (spec.architecture) L.push('## Architecture proposée', '', spec.architecture, '');
  L.push('## Applications utilisées', '', bullet(spec.apps.map((a) => `**${a.name}** — ${a.role}`)), '');
  L.push('## Étapes du scénario', '');
  spec.steps.forEach((s, i) => {
    const def = KINDS[s.kind] || { label: s.kind };
    L.push(`### ${i + 1}. ${s.name}`, `*Type : ${def.label}*`, '');
    if (s.explain) L.push(s.explain, '');
    const p = Object.entries(s.params || {}).map(([k, v]) => `- \`${k}\` : ${typeof v === 'object' ? '`' + JSON.stringify(v) + '`' : v}`);
    if (p.length) L.push('**Configuration**', '', ...p, '');
    const out = edges(s).map((e) => `${e.label ? e.label + ' → ' : ''}${(byId.get(e.to) || {}).name || e.to}`);
    if (out.length) L.push(`**Ensuite :** ${out.join(' ; ')}`, '');
  });
  L.push('## Identifiants et connexions à préparer', '');
  const creds = [...spec.credentials.map((c) => `**${c.app}** — ${c.what}${c.how ? ` _(${c.how})_` : ''}`)];
  for (const s of spec.steps) { const c = (KINDS[s.kind] || {}).credential; if (c && !spec.credentials.some((x) => x.app.toLowerCase().includes(c.split(' ')[0].toLowerCase()))) creds.push(`**${c}** — utilisé par « ${s.name} »`); }
  L.push(bullet([...new Set(creds)]), '');
  L.push('## Procédure de test', '', spec.test_plan.length ? spec.test_plan.map((t, i) => `${i + 1}. ${t}`).join('\n') : '_Voir l\'onglet Test._', '');
  if (spec.sample_payload) L.push('**Données d\'exemple**', '', '```json', JSON.stringify(spec.sample_payload, null, 2), '```', '');
  L.push('## Points d\'attention', '', bullet([...spec.risks, ...validation.warnings, ...n8nWarnings.filter((w) => !/^Identifiant à connecter/.test(w)), ...makeNotes, ...makeWarnings.filter((w) => !/^Connexion à créer/.test(w))]), '');
  L.push('## Importation', '',
    '**n8n** : Workflows → menu « ⋯ » → *Import from file* → choisissez le fichier `.n8n.json`. Le workflow est importé **inactif** ; connectez les identifiants, lancez un test, puis seulement activez-le.', '',
    '**Make** : Scénarios → *Create a new scenario* → menu « ⋯ » en bas → *Import Blueprint* → fichier `.make.json` (format expérimental, voir avertissements).', '');
  return L.join('\n');
}

module.exports = { buildDoc };
