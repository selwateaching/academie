'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { LIBRARY } = require('../src/library');
const { normalizeSpec, validateSpec } = require('../src/spec');
const { compileN8n } = require('../src/compile-n8n');
const { compileMake } = require('../src/compile-make');
const { checkN8nWorkflow, checkMakeBlueprint } = require('../src/checks');
const { renderDiagram } = require('../src/diagram');
const { buildDoc } = require('../src/docs');
const { GOOD } = require('./helpers/mock-llm');
const { diffWorkflows } = require('../src/ai');
const n8nClient = require('../src/n8n-client');

test('les 10 scénarios de la bibliothèque sont valides et compilent sans erreur', () => {
  assert.strictEqual(LIBRARY.length, 10);
  for (const l of LIBRARY) {
    const v = validateSpec(l.spec);
    assert.deepStrictEqual(v.errors, [], `${l.id}: ${v.errors}`);
    const n = compileN8n(l.spec), m = compileMake(l.spec);
    assert.deepStrictEqual(checkN8nWorkflow(n.workflow).filter((f) => f.level === 'error'), [], l.id);
    assert.deepStrictEqual(checkMakeBlueprint(m.blueprint).filter((f) => f.level === 'error'), [], l.id);
    assert.ok(renderDiagram(l.spec).startsWith('<svg'));
    assert.ok(buildDoc(l.spec).includes('## Étapes du scénario'));
    assert.strictEqual(n.workflow.active, false, 'un workflow généré ne doit jamais être actif');
  }
});

test('n8n : connexions, expressions et branches Oui/Non', () => {
  const spec = normalizeSpec(GOOD);
  const { workflow } = compileN8n(spec);
  const cond = workflow.connections['Contient « urgent » ?'].main;
  assert.strictEqual(cond.length, 2);
  assert.strictEqual(cond[0][0].node, 'Alerter');
  assert.strictEqual(cond[1][0].node, 'Journal');
  const slack = workflow.nodes.find((n) => n.name === 'Alerter');
  assert.match(slack.parameters.text, /^=Urgent : \{\{ \$\('Nouvel e-mail'\)\.item\.json\.Subject \}\}$/);
  const ids = workflow.nodes.map((n) => n.id); assert.strictEqual(new Set(ids).size, ids.length);
});

test('Make : routeur avec filtres opposés et numéros de modules cohérents', () => {
  const { blueprint } = compileMake(normalizeSpec(GOOD));
  const router = blueprint.flow.find((m) => m.module === 'builtin:BasicRouter');
  assert.ok(router);
  assert.strictEqual(router.routes.length, 2);
  assert.strictEqual(router.routes[0].flow[0].filter.conditions[0][0].o, 'text:contain');
  assert.strictEqual(router.routes[1].flow[0].filter.conditions[0][0].o, 'text:notcontain');
  assert.deepStrictEqual(checkMakeBlueprint(blueprint), []);
});

test('validation : détecte type inconnu, boucle, référence future, fusion, absence de déclencheur', () => {
  const mk = (mut) => { const s = normalizeSpec(JSON.parse(JSON.stringify(GOOD))); mut(s); return validateSpec(s).errors.join(' | '); };
  assert.match(mk((s) => { s.steps[2].kind = 'nimporte_quoi'; }), /type inconnu/);
  assert.match(mk((s) => { s.steps[2].next = ['mail']; }), /déclencheur|boucle|plusieurs chemins/);
  assert.match(mk((s) => { s.steps[0].params.query = '{{slack.x}}'; }), /pas encore exécutée/);
  assert.match(mk((s) => { s.steps[3].next = []; s.steps[2].next = ['log']; }), /plusieurs chemins/);
  assert.match(mk((s) => { s.steps[0].kind = 'send_email'; s.steps[0].params = { to: 'a', subject: 'b', body: 'c' }; }), /exactement un déclencheur/);
  assert.match(mk((s) => { s.steps[1].on_false = []; }), /deux branches/);
  assert.match(mk((s) => { s.steps.push({ id: 'orphelin', kind: 'wait', name: 'x', explain: '', params: {}, next: [], on_true: [], on_false: [] }); }), /n'est reliée/);
});

test('contrôles n8n : secrets en dur, références mortes, orphelins, doublons', () => {
  const wf = compileN8n(normalizeSpec(GOOD)).workflow;
  wf.nodes[2].parameters.text = 'clé sk-abcdefghijklmnopqrstuvwxyz123456';
  wf.nodes[3].parameters.x = "={{ $('Fantôme').item.json.a }}";
  wf.nodes.push({ ...wf.nodes[2], id: 'zzz' });
  const msgs = checkN8nWorkflow(wf).map((f) => f.code);
  for (const c of ['secret', 'bad-ref', 'dup-name']) assert.ok(msgs.includes(c), c);
  assert.ok(checkN8nWorkflow({ nodes: [] }).some((f) => f.code === 'nodes'));
  assert.ok(checkN8nWorkflow('x').some((f) => f.code === 'format'));
});

test('diff de workflows', () => {
  const a = compileN8n(normalizeSpec(GOOD)).workflow, b = JSON.parse(JSON.stringify(a));
  b.nodes = b.nodes.filter((n) => n.name !== 'Journal'); b.nodes.find((n) => n.name === 'Alerter').parameters.text = 'autre';
  const d = diffWorkflows(a, b);
  assert.deepStrictEqual(d.removed.map((x) => x.name), ['Journal']);
  assert.deepStrictEqual(d.modified.map((x) => x.name), ['Alerter']);
});

test('sécurité n8n : adresses privées refusées', async () => {
  for (const u of ['http://169.254.169.254', 'https://127.0.0.1', 'https://10.0.0.5/x', 'https://192.168.1.2', 'ftp://exemple.fr', 'https://user:pw@exemple.fr']) await assert.rejects(() => n8nClient.assertSafeUrl(u), u);
});

test('filtre Gmail : les opérateurs inventés par l\'IA sont nettoyés', () => {
  const s = normalizeSpec(JSON.parse(JSON.stringify(GOOD))); s.steps[0].params.query = 'keyword:urgent label:devis';
  assert.strictEqual(compileN8n(s).workflow.nodes[0].parameters.filters.q, 'urgent label:devis');
  assert.strictEqual(compileMake(s).blueprint.flow[0].mapper.q, 'urgent label:devis');
});

test('e-mail Gmail (n8n) : champs vérifiés sur un vrai n8n (From, Subject, snippet, internalDate)', () => {
  const s = normalizeSpec(JSON.parse(JSON.stringify(GOOD)));
  s.steps[3].params.columns = { De: '{{mail.from}}', Objet: '{{mail.subject}}', Texte: '{{mail.text}}', Date: '{{mail.date}}' };
  const cols = compileN8n(s).workflow.nodes.find((n) => n.name === 'Journal').parameters.columns.value;
  assert.match(cols.De, /\.From \}\}$/); assert.match(cols.Objet, /\.Subject \}\}$/);
  assert.match(cols.Texte, /\.snippet \}\}$/); assert.match(cols.Date, /\.internalDate \}\}$/);
});

test('adresse e-mail d\'exemple inventée par l\'IA : avertissement clair', () => {
  const s = normalizeSpec({ ...GOOD, steps: [GOOD.steps[0], { id: 'rappel', kind: 'send_email', name: 'Rappel', explain: '', params: { to: 'vous@example.com', subject: 'x', body: 'y' }, next: [] }].map((x, i) => (i === 0 ? { ...x, next: ['rappel'] } : x)) });
  assert.ok(validateSpec(s).warnings.some((w) => /adresse d'exemple.*vous@example\.com/.test(w)));
  s.steps[1].params.to = '{{mail.from}}';
  assert.ok(!validateSpec(s).warnings.some((w) => /adresse d'exemple/.test(w)));
});
