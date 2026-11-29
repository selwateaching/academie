'use strict';
const express = require('express');
const store = require('../src/store');
const A = require('../src/auth');
const llm = require('../src/llm');
const ai = require('../src/ai');
const n8nClient = require('../src/n8n-client');
const { LIBRARY } = require('../src/library');
const { validateSpec } = require('../src/spec');
const { checkN8nWorkflow } = require('../src/checks');
const { KINDS } = require('../src/catalog');

const r = express.Router();
r.use(A.requireAuth);
const aiLimit = A.rateLimit({ windowMs: 60e3, max: 12, key: (req) => req.user.id });
const httpErr = (status, message, extra) => Object.assign(new Error(message), { status, ...extra });
const slug = (s) => String(s || 'scenario').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'scenario';

/** Statut honnête : on n'écrit « testé » que si l'utilisateur l'a lui-même confirmé après un vrai test. */
function statusOf(g) {
  if (g.kind === 'scenario' || (g.kind === 'correction' && g.spec)) {
    if (g.invalid) return { code: 'invalide', label: 'Structure invalide – à corriger' };
    if (g.test && g.test.status === 'teste_ok') return { code: 'teste_ok', label: 'Testé avec succès (confirmé par vous)' };
    if (g.test && g.test.status === 'teste_echec') return { code: 'teste_echec', label: 'Test échoué – à corriger' };
    if (g.n8n_push) return { code: 'importe_n8n', label: 'Importé dans n8n (inactif) – non testé' };
    if (g.test && g.test.status === 'structure_validee') return { code: 'structure_validee', label: 'Structure vérifiée – non testé en conditions réelles' };
    return { code: 'brouillon', label: 'Brouillon – non testé' };
  }
  return { code: 'brouillon', label: g.kind === 'agent' ? 'Fiche agent – à tester avant mise en service' : 'Analyse' };
}

const light = (g) => ({ id: g.id, kind: g.kind, title: g.title, saved: !!g.saved, createdAt: g.createdAt, updatedAt: g.updatedAt, status: statusOf(g), platform: g.spec && g.spec.platform, level: g.input && g.input.level, credits: g.credits || 0, ownerId: g.userId });

function agentMarkdown(a) {
  const L = [`# ${a.name}`, `*${a.typeLabel}* — ${a.role}`, '', '## Mission', a.mission, '', '## Instructions (prompt système)', '```', a.instructions, '```', '', '## Outils autorisés'];
  L.push(...(a.tools.length ? a.tools.map((t) => `- **${t.name}** — ${t.purpose} _(${t.permissions || 'permissions à définir'}${t.needs_approval ? ' ; validation humaine requise' : ''})_`) : ['- Aucun outil.']));
  L.push('', '## Mémoire', `- Type : ${a.memory.type}`, `- Contenu : ${a.memory.content}`, `- Durée : ${a.memory.retention}`, '', '## Base documentaire', ...(a.knowledge_base.length ? a.knowledge_base.map((x) => `- ${x}`) : ['- Aucune.']));
  L.push('', '## Règles de sécurité', ...a.safety_rules.map((x) => `- ${x}`), '', '## Limites d\'action', ...(a.action_limits.length ? a.action_limits.map((x) => `- ${x}`) : ['- À définir.']));
  L.push('', '## Validation humaine', `**Obligatoire pour :** ${a.human_validation.required_for.join(' ; ')}`, '', a.human_validation.process);
  if (a.example_conversations.length) L.push('', '## Exemples de conversations', ...a.example_conversations.flatMap((c) => [`> **Utilisateur :** ${c.user}`, `> **Agent :** ${c.agent}`, '']));
  if (a.test_cases.length) L.push('## Cas de test avant mise en service', ...a.test_cases.map((x, i) => `${i + 1}. ${x}`));
  return L.join('\n');
}

function testProcedure(g, d) {
  const spec = g.spec, root = spec.steps.find((s) => KINDS[s.kind].category === 'trigger');
  const out = { checks: d.checks, steps: [...spec.test_plan], sample: spec.sample_payload || null, curl: null };
  if (root && root.kind === 'trigger_webhook') {
    const path = String(root.params.path || 'velora-demo').replace(/[^a-zA-Z0-9\-_/]/g, '-');
    out.curl = `curl -X ${String(root.params.method || 'POST').toUpperCase()} "https://VOTRE-N8N/webhook-test/${path}" \\\n  -H "Content-Type: application/json" \\\n  -d '${JSON.stringify(spec.sample_payload || { exemple: 'valeur' })}'`;
  }
  out.universal = ['Ne jamais activer le scénario avant d\'avoir réussi un test complet.', 'Utilisez uniquement des données fictives et vos propres adresses e-mail.', 'Dans n8n : bouton « Execute workflow » puis cliquez sur chaque nœud pour contrôler les données. Dans Make : « Run once ».', 'Quand tout est correct, revenez ici et cliquez sur « J\'ai testé avec succès ».'];
  return out;
}

function present(g, user) {
  const base = { ...light(g), input: g.input || null, history: g.history || [], test: g.test || null, n8nPush: g.n8n_push || null, model: g.model || null };
  if (g.kind === 'agent') return { ...base, agent: g.agent, markdown: agentMarkdown(g.agent) };
  if (g.kind === 'correction' && g.original) return { ...base, correction: { diagnostic: g.diagnostic, summary: g.summary, before: g.before, after: g.after, diff: g.diff, hasCorrected: !!g.corrected, autoOnly: !!g.autoOnly } };
  const d = ai.buildDeliverables(g.spec);
  const out = { ...base, spec: g.spec, validation: d.validation, valid: d.valid, diagnostic: g.diagnostic || null, summaryText: g.summary || null };
  if (d.valid) Object.assign(out, { svg: d.svg, doc: d.doc, n8n: { workflow: d.n8n.workflow, warnings: d.n8n.warnings }, make: { blueprint: d.make.blueprint, warnings: d.make.warnings, notes: d.make.notes }, checks: d.checks, kinds: Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, { label: v.label, icon: v.icon, category: v.category }])) });
  else out.kinds = Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, { label: v.label, icon: v.icon, category: v.category }]));
  return out;
}

async function ownGen(req) {
  const g = await store.get('generations', req.params.id);
  if (!g || (g.userId !== req.user.id && req.user.role !== 'admin')) throw httpErr(404, 'Élément introuvable.');
  return g;
}
function needLlm() { if (!llm.isConfigured()) throw httpErr(503, 'L\'IA n\'est pas encore connectée sur ce serveur : l\'administrateur doit renseigner ANTHROPIC_API_KEY ou OPENAI_API_KEY. Les bibliothèques, validations et exports restent utilisables.', { code: 'llm_not_configured' }); }
/** Débite 1 crédit, exécute, rembourse si échec. */
async function withCredit(req, reason, fn, cost = 1) {
  needLlm();
  if (!(await A.spendCredit(req.user, cost, reason))) throw httpErr(402, 'Crédits IA insuffisants. Contactez VeloraIA pour en obtenir davantage.', { code: 'no_credits' });
  try { return await fn(); } catch (e) { await A.refundCredit(req.user, cost, reason); throw e; }
}

/* ───────── Liste / lecture ───────── */
r.get('/generations', async (req, res) => {
  const { saved, kind, q, all } = req.query;
  const mine = req.user.role === 'admin' && all === '1' ? () => true : (g) => g.userId === req.user.id;
  let list = await store.find('generations', (g) => mine(g) && (!saved || g.saved) && (!kind || g.kind === kind) && (!q || String(g.title).toLowerCase().includes(String(q).toLowerCase())));
  list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json({ items: list.slice(0, 300).map(light) });
});
r.get('/generations/:id', async (req, res, next) => { try { res.json(present(await ownGen(req), req.user)); } catch (e) { next(e); } });
r.delete('/generations/:id', async (req, res, next) => { try { const g = await ownGen(req); await store.remove('generations', g.id); await store.log(req.user.id, 'delete-generation', { id: g.id }); res.json({ ok: true }); } catch (e) { next(e); } });

/* ───────── Générer ───────── */
r.post('/generations', aiLimit, async (req, res, next) => {
  try {
    const b = req.body || {};
    const out = await withCredit(req, 'génération de scénario', () => ai.generateScenario(b));
    const invalid = out.validation.errors.length > 0;
    if (invalid) await A.refundCredit(req.user, 1, 'scénario invalide après correction automatique');
    const g = await store.insert('generations', { kind: 'scenario', userId: req.user.id, title: out.spec.title, input: out.input, spec: out.spec, invalid, history: [], saved: false, test: null, credits: invalid ? 0 : 1, model: `${out.provider}/${out.model}`, repaired: out.repaired });
    await store.log(req.user.id, 'generate', { id: g.id, invalid, repaired: out.repaired, usage: out.usage || null });
    res.status(201).json(present(g, req.user));
  } catch (e) { next(e); }
});

r.post('/generations/:id/modify', aiLimit, async (req, res, next) => {
  try {
    const g = await ownGen(req);
    const ins = (req.body || {}).instruction;
    if (g.kind === 'agent') {
      const out = await withCredit(req, 'modification d\'agent', () => ai.reviseAgent(g.agent, ins));
      const upd = await store.update('generations', g.id, { agent: out.agent, title: out.agent.name, history: [...(g.history || []), { at: new Date().toISOString(), instruction: String(ins).slice(0, 300) }], credits: (g.credits || 0) + 1 });
      await store.log(req.user.id, 'modify-agent', { id: g.id });
      return res.json(present(upd, req.user));
    }
    if (!g.spec) throw httpErr(400, 'Cet élément ne peut pas être modifié ainsi.');
    const out = await withCredit(req, 'modification de scénario', () => ai.reviseScenario(g.spec, ins));
    if (out.validation.errors.length) {
      await A.refundCredit(req.user, 1, 'modification invalide');
      throw httpErr(422, 'L\'IA n\'a pas réussi à produire une version valide. Votre scénario d\'origine est conservé ; reformulez la modification.', { details: out.validation.errors });
    }
    const upd = await store.update('generations', g.id, { spec: out.spec, title: out.spec.title, invalid: false, test: null, n8n_push: undefined, history: [...(g.history || []), { at: new Date().toISOString(), instruction: String(ins).slice(0, 300) }], credits: (g.credits || 0) + 1 });
    await store.unset('generations', g.id, 'n8n_push');
    await store.log(req.user.id, 'modify', { id: g.id });
    res.json(present({ ...upd, n8n_push: undefined }, req.user));
  } catch (e) { next(e); }
});

r.post('/generations/:id/fix', aiLimit, async (req, res, next) => {
  try {
    const g = await ownGen(req);
    if (!g.spec) throw httpErr(400, 'Rien à corriger ici.');
    const v = validateSpec(g.spec);
    if (!v.errors.length && !v.warnings.length) return res.json({ ...present(g, req.user), message: 'Aucun problème détecté : rien à corriger.' });
    const out = await withCredit(req, 'correction de scénario', () => ai.fixScenario(g.spec, v.errors, v.warnings));
    const better = out.validation.errors.length < v.errors.length || (!out.validation.errors.length && out.validation.warnings.length <= v.warnings.length);
    if (!better) { await A.refundCredit(req.user, 1, 'correction sans amélioration'); return res.json({ ...present(g, req.user), message: 'L\'IA n\'a pas trouvé de meilleure version. Votre scénario est inchangé (crédit remboursé).' }); }
    const upd = await store.update('generations', g.id, { spec: out.spec, title: out.spec.title, invalid: out.validation.errors.length > 0, test: null, history: [...(g.history || []), { at: new Date().toISOString(), instruction: 'Correction automatique' }], credits: (g.credits || 0) + 1 });
    await store.unset('generations', g.id, 'n8n_push');
    res.json({ ...present({ ...upd, n8n_push: undefined }, req.user), message: 'Scénario corrigé. Relisez les changements avant de continuer.' });
  } catch (e) { next(e); }
});

r.post('/generations/:id/explain', aiLimit, async (req, res, next) => {
  try {
    const g = await ownGen(req);
    if (!g.spec) throw httpErr(400, 'Explication indisponible pour cet élément.');
    const out = await withCredit(req, 'explication', () => ai.explainScenario(g.spec, (req.body || {}).question));
    res.json({ text: out.text });
  } catch (e) { next(e); }
});

/* ───────── Tester (gratuit) : vérifications réelles de structure + marche à suivre ───────── */
r.post('/generations/:id/test', async (req, res, next) => {
  try {
    const g = await ownGen(req);
    if (!g.spec) throw httpErr(400, 'Test indisponible pour cet élément.');
    const d = ai.buildDeliverables(g.spec);
    if (!d.valid) return res.json({ valid: false, errors: d.validation.errors });
    const hasError = [...d.checks.n8n, ...d.checks.make].some((f) => f.level === 'error');
    if (!hasError && !(g.test && ['teste_ok', 'teste_echec'].includes(g.test.status))) await store.update('generations', g.id, { test: { status: 'structure_validee', at: new Date().toISOString() } });
    res.json({ valid: !hasError, ...testProcedure(g, d), disclaimer: 'Ces contrôles vérifient la STRUCTURE des fichiers. Ils ne prouvent pas que le scénario fonctionne : seul un test réel dans n8n ou Make le prouve.' });
  } catch (e) { next(e); }
});
r.post('/generations/:id/test-result', async (req, res, next) => {
  try {
    const g = await ownGen(req);
    const { result, notes } = req.body || {};
    if (!['ok', 'echec'].includes(result)) throw httpErr(400, 'Résultat invalide.');
    if (!ai.buildDeliverables(g.spec || { steps: [] }).valid) throw httpErr(400, 'Corrigez d\'abord la structure du scénario.');
    await store.update('generations', g.id, { test: { status: result === 'ok' ? 'teste_ok' : 'teste_echec', at: new Date().toISOString(), notes: String(notes || '').slice(0, 1000), by: req.user.id } });
    await store.log(req.user.id, 'test-result', { id: g.id, result });
    res.json(present(await store.get('generations', g.id), req.user));
  } catch (e) { next(e); }
});

r.post('/generations/:id/save', async (req, res, next) => {
  try {
    const g = await ownGen(req);
    const name = String((req.body || {}).name || '').trim().slice(0, 120);
    const upd = await store.update('generations', g.id, { saved: true, title: name || g.title });
    res.json(present(upd, req.user));
  } catch (e) { next(e); }
});

/* ───────── Téléchargements ───────── */
r.get('/generations/:id/download/:fmt', async (req, res, next) => {
  try {
    const g = await ownGen(req); const fmt = req.params.fmt;
    const send = (name, type, body) => { res.set({ 'Content-Type': `${type}; charset=utf-8`, 'Content-Disposition': `attachment; filename="${name}"`, 'X-Content-Type-Options': 'nosniff' }); res.send(body); };
    const base = slug(g.title || (g.agent && g.agent.name));
    if (g.kind === 'agent') {
      if (fmt === 'json') return send(`${base}.agent.json`, 'application/json', JSON.stringify(g.agent, null, 2));
      if (fmt === 'md') return send(`${base}.agent.md`, 'text/markdown', agentMarkdown(g.agent));
      if (fmt === 'prompt') return send(`${base}.prompt.txt`, 'text/plain', g.agent.instructions);
      throw httpErr(404, 'Format inconnu.');
    }
    if (g.kind === 'correction' && g.original) {
      if (fmt === 'n8n' && g.corrected) return send(`${base}.corrige.n8n.json`, 'application/json', JSON.stringify(g.corrected, null, 2));
      if (fmt === 'original') return send(`${base}.original.n8n.json`, 'application/json', JSON.stringify(g.original, null, 2));
      throw httpErr(404, 'Format inconnu.');
    }
    const d = ai.buildDeliverables(g.spec);
    if (!d.valid) throw httpErr(400, 'La structure du scénario est invalide : corrigez-la avant de télécharger.');
    if (fmt === 'n8n') { if (d.checks.n8n.some((f) => f.level === 'error')) throw httpErr(400, 'Le fichier n8n contient des erreurs de structure.'); return send(`${base}.n8n.json`, 'application/json', JSON.stringify(d.n8n.workflow, null, 2)); }
    if (fmt === 'make') return send(`${base}.make.json`, 'application/json', JSON.stringify(d.make.blueprint, null, 2));
    if (fmt === 'md') return send(`${base}.documentation.md`, 'text/markdown', d.doc);
    if (fmt === 'svg') return send(`${base}.schema.svg`, 'image/svg+xml', require('../src/diagram').renderDiagram(g.spec, { icons: false }));
    if (fmt === 'spec') return send(`${base}.velora.json`, 'application/json', JSON.stringify(g.spec, null, 2));
    throw httpErr(404, 'Format inconnu.');
  } catch (e) { next(e); }
});

/* ───────── Import dans n8n (action externe : confirmation explicite obligatoire) ───────── */
r.post('/generations/:id/push-n8n', async (req, res, next) => {
  try {
    const g = await ownGen(req);
    if ((req.body || {}).confirm !== true) throw httpErr(400, 'Confirmation requise : cette action crée un workflow (inactif) dans votre n8n.');
    const u = await store.get('users', req.user.id);
    if (!u.n8n) throw httpErr(400, 'Connectez d\'abord votre n8n dans Paramètres.');
    const d = ai.buildDeliverables(g.spec || { steps: [] });
    if (!d.valid || d.checks.n8n.some((f) => f.level === 'error')) throw httpErr(400, 'Le fichier n8n contient des erreurs : corrigez-le avant l\'import.');
    const wf = { ...d.n8n.workflow, active: undefined };
    const out = await n8nClient.createWorkflow(u.n8n.url, A.decrypt(u.n8n.keyEnc), wf);
    await store.update('generations', g.id, { n8n_push: { at: new Date().toISOString(), id: out.id, url: out.url } });
    await store.log(req.user.id, 'push-n8n', { id: g.id, workflow: out.id });
    res.json({ ok: true, ...out, message: 'Workflow créé dans n8n, INACTIF. Connectez les identifiants, testez, puis activez-le vous-même.' });
  } catch (e) { next(e); }
});

/* ───────── Agents IA ───────── */
r.get('/agent-types', (req, res) => res.json({ types: Object.entries(ai.AGENT_TYPES).map(([id, label]) => ({ id, label })) }));
r.post('/agents', aiLimit, async (req, res, next) => {
  try {
    const b = req.body || {};
    const out = await withCredit(req, 'création d\'agent', () => ai.generateAgent({ type: b.type, need: b.need }));
    const g = await store.insert('generations', { kind: 'agent', userId: req.user.id, title: out.agent.name, agent: out.agent, input: { type: b.type, need: String(b.need).slice(0, 4000) }, saved: false, credits: 1, model: `${out.provider}/${out.model}` });
    await store.log(req.user.id, 'generate-agent', { id: g.id });
    res.status(201).json(present(g, req.user));
  } catch (e) { next(e); }
});

/* ───────── Correcteur ───────── */
r.post('/corrections', aiLimit, async (req, res, next) => {
  try {
    const { mode, kind, content } = req.body || {};
    const text = String(content || '');
    if (text.length < 10) throw httpErr(400, 'Collez le workflow (JSON n8n) ou décrivez-le.');
    if (text.length > 300000) throw httpErr(400, 'Fichier trop volumineux (300 Ko maximum).');
    if (kind === 'json') {
      let wf; try { wf = JSON.parse(text); } catch (_) { throw httpErr(400, 'Ce n\'est pas du JSON valide. Collez le contenu complet du fichier exporté depuis n8n.'); }
      const before = checkN8nWorkflow(wf);
      const title = `Analyse : ${String((wf && wf.name) || 'workflow n8n').slice(0, 80)}`;
      if (mode !== 'ai') {
        const g = await store.insert('generations', { kind: 'correction', userId: req.user.id, title, original: wf, before, autoOnly: true, diagnostic: [], summary: '', credits: 0 });
        return res.status(201).json(present(g, req.user));
      }
      const out = await withCredit(req, 'correction de workflow n8n', () => ai.correctN8nJson(wf, before));
      const okCorrected = out.corrected && !out.after.some((f) => f.level === 'error');
      if (!okCorrected) await A.refundCredit(req.user, 1, 'correction n8n non valide');
      const g = await store.insert('generations', { kind: 'correction', userId: req.user.id, title, original: wf, before, corrected: okCorrected ? out.corrected : undefined, after: okCorrected ? out.after : undefined, diff: okCorrected ? ai.diffWorkflows(wf, out.corrected) : undefined, diagnostic: out.diagnostic, summary: okCorrected ? out.summary : `${out.summary}\n\n⚠ L'IA n'a pas réussi à produire une version corrigée valide : seul le diagnostic est fourni (crédit remboursé).`, credits: okCorrected ? 1 : 0, model: `${out.provider}/${out.model}` });
      return res.status(201).json(present(g, req.user));
    }
    const out = await withCredit(req, 'correction par description', () => ai.correctFromText(text));
    const invalid = out.validation.errors.length > 0;
    if (invalid) await A.refundCredit(req.user, 1, 'correction invalide');
    const g = await store.insert('generations', { kind: 'correction', userId: req.user.id, title: `Correction : ${out.spec.title}`, spec: out.spec, input: { need: text.slice(0, 4000) }, invalid, diagnostic: out.diagnostic, summary: out.summary, history: [], credits: invalid ? 0 : 1, model: `${out.provider}/${out.model}` });
    res.status(201).json(present(g, req.user));
  } catch (e) { next(e); }
});

/* ───────── Bibliothèque ───────── */
r.get('/library', (req, res) => res.json({ items: LIBRARY.map((l) => ({ id: l.id, icon: l.icon, level: l.level, category: l.category, title: l.spec.title, summary: l.spec.summary, platform: l.spec.platform, steps: l.spec.steps.length })) }));
r.get('/library/:id', (req, res, next) => {
  const l = LIBRARY.find((x) => x.id === req.params.id);
  if (!l) return next(httpErr(404, 'Modèle introuvable.'));
  const g = { id: `lib-${l.id}`, kind: 'scenario', title: l.spec.title, spec: l.spec, input: { library: l.id }, createdAt: new Date(0).toISOString() };
  const p = present(g, req.user); p.library = { id: l.id, level: l.level, category: l.category }; p.status = { code: 'modele', label: 'Modèle de démonstration – non testé dans votre environnement' };
  res.json(p);
});
r.post('/library/:id/use', async (req, res, next) => {
  try {
    const l = LIBRARY.find((x) => x.id === req.params.id);
    if (!l) throw httpErr(404, 'Modèle introuvable.');
    const g = await store.insert('generations', { kind: 'scenario', userId: req.user.id, title: l.spec.title, spec: JSON.parse(JSON.stringify(l.spec)), input: { library: l.id, platform: l.spec.platform }, invalid: false, saved: true, history: [], credits: 0, model: 'bibliothèque' });
    await store.log(req.user.id, 'use-library', { id: l.id });
    res.status(201).json(present(g, req.user));
  } catch (e) { next(e); }
});

module.exports = r;
module.exports.present = present;
module.exports.statusOf = statusOf;
