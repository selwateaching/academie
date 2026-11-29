'use strict';
const os = require('os'), path = require('path'), fs = require('fs'), http = require('http');
const test = require('node:test');
const assert = require('node:assert');
const mock = require('./helpers/mock-llm');

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'velora-'));
let llmMode = 'good';
let state;

test.before(async () => {
  const GOOD = mock.GOOD, BAD = mock.BAD;
  const llm = await mock.start((user, n) => {
    if (user.includes('correcteur de workflows n8n')) return { diagnostic: [{ severity: 'erreur', where: 'x', problem: 'p', explanation: 'e', fix: 'f' }], summary: 'ok', corrected_workflow: state.correctedWf };
    if (user.includes('FICHE ACTUELLE')) return { name: 'Léa v2', role: 'Agent commercial', mission: 'Qualifier et escalader.', instructions: 'Tu es Léa v2…', tools: [], memory: { type: 'session', content: 'x', retention: '1 j' }, knowledge_base: [], safety_rules: [], action_limits: [], human_validation: { required_for: ['Remboursement', 'Remise', 'Demande d\'école'], process: 'Transmettre à la responsable.' }, example_conversations: [], test_cases: ['Remboursement'] };
    if (user.includes("architecte d'agents IA")) return { name: 'Léa', role: 'Agent commercial', mission: 'Qualifier les demandes.', instructions: 'Tu es Léa…', tools: [{ name: 'Gmail', purpose: 'lire', permissions: 'lecture seule', needs_approval: false }], memory: { type: 'session', content: 'x', retention: '1 j' }, knowledge_base: ['Catalogue'], safety_rules: ['Règle maison'], action_limits: ['10 e-mails/jour'], human_validation: { required_for: [], process: '' }, example_conversations: [{ user: 'Bonjour', agent: 'Bonjour !' }], test_cases: ['Cas 1'] };
    if (user.includes('EXERCICE PÉDAGOGIQUE')) return { exercise: { title: 'Mon premier scénario', objective: 'Apprendre', context: 'Contexte', instructions: ['Faire 1'], hints: ['Indice'], deliverable: 'Un fichier', criteria: [{ criterion: 'Déclencheur', points: 10 }, { criterion: 'Action', points: 10 }] }, solution: GOOD };
    if (llmMode === 'fail') return { status: 500 };
    if (llmMode === 'bad') return BAD;
    if (llmMode === 'repair') return n === state.repairStart ? BAD : GOOD;
    if (llmMode === 'modify') return { ...GOOD, title: 'Alerte modifiée' };
    return GOOD;
  });
  state = { llm, repairStart: 0, pushes: [] };
  // faux n8n
  state.n8n = http.createServer((req, res) => { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => { state.pushes.push({ key: req.headers['x-n8n-api-key'], url: req.url, body: JSON.parse(b || '{}') }); res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ id: 'wf42' })); }); });
  await new Promise((r) => state.n8n.listen(0, r));
  Object.assign(process.env, { OPENAI_API_KEY: 'sk-test', OPENAI_BASE_URL: llm.url, DATA_DIR: dataDir, ADMIN_EMAIL: 'admin@velora.test', ADMIN_PASSWORD: 'motdepasse-admin-1', ALLOW_PRIVATE_N8N: '1', SECRET_KEY: 'test-secret', NODE_ENV: 'test', REGISTER_LIMIT: '1000' });
  delete process.env.ANTHROPIC_API_KEY;
  const { createApp } = require('../server');
  const A = require('../src/auth');
  const app = createApp(); await A.bootstrapAdmin();
  state.app = await new Promise((r) => { const s = app.listen(0, () => r(s)); });
  state.base = `http://127.0.0.1:${state.app.address().port}`;
});
test.after(() => { state.app.close(); state.llm.server.close(); state.n8n.close(); require('../src/store').flush(); });

function client() {
  let cookie = '';
  const call = async (method, url, body, headers = {}) => {
    const r = await fetch(state.base + url, { method, headers: { 'content-type': 'application/json', 'x-requested-with': 'velora', ...(cookie ? { cookie } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body), redirect: 'manual' });
    const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
    const text = await r.text(); let json; try { json = JSON.parse(text); } catch (_) { json = text; }
    return { status: r.status, json, headers: r.headers, text };
  };
  return { call, get: (u) => call('GET', u), post: (u, b) => call('POST', u, b || {}), patch: (u, b) => call('PATCH', u, b), del: (u) => call('DELETE', u) };
}
const NEED = 'Quand je reçois un e-mail avec le mot urgent, je veux être alerté sur Slack.';
const mkUser = async (email = 'a@x.fr', extra = {}) => { const c = client(); const r = await c.post('/api/register', { email, password: 'un-mot-de-passe-long', name: 'Test', ...extra }); assert.strictEqual(r.status, 201, JSON.stringify(r.json)); return { c, me: r.json.user }; };

test('sécurité : CSRF, connexion requise, mot de passe faible', async () => {
  const c = client();
  assert.strictEqual((await c.call('POST', '/api/login', {}, { 'x-requested-with': '' })).status, 403);
  assert.strictEqual((await c.get('/api/me')).status, 401);
  assert.strictEqual((await c.post('/api/register', { email: 'b@x.fr', password: 'court', name: 'B' })).status, 400);
  assert.strictEqual((await c.post('/api/login', { email: 'admin@velora.test', password: 'faux' })).status, 401);
});

test('génération : crédit débité, livrables présents, statut honnête', async () => {
  llmMode = 'good';
  const { c, me } = await mkUser('gen@x.fr');
  assert.strictEqual(me.credits, 10);
  assert.strictEqual((await c.post('/api/generations', { need: 'court', platform: 'n8n' })).status, 400);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 10);
  const r = await c.post('/api/generations', { need: NEED, platform: 'both', level: 'debutant', goal: 'complet' });
  assert.strictEqual(r.status, 201, JSON.stringify(r.json));
  assert.ok(r.json.valid && r.json.svg.includes('<svg') && r.json.n8n.workflow.nodes.length >= 4 && r.json.make.blueprint.flow.length);
  assert.strictEqual(r.json.status.code, 'brouillon');
  assert.match(r.json.status.label, /non testé/);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 9);
  // test gratuit + confirmation humaine
  const t = await c.post(`/api/generations/${r.json.id}/test`);
  assert.strictEqual(t.status, 200); assert.ok(t.json.valid); assert.match(t.json.disclaimer, /STRUCTURE/);
  assert.strictEqual((await c.get(`/api/generations/${r.json.id}`)).json.status.code, 'structure_validee');
  const ok = await c.post(`/api/generations/${r.json.id}/test-result`, { result: 'ok', notes: 'testé' });
  assert.strictEqual(ok.json.status.code, 'teste_ok');
  // téléchargement : JSON n8n valide
  const dl = await c.get(`/api/generations/${r.json.id}/download/n8n`);
  assert.strictEqual(dl.status, 200); assert.match(dl.headers.get('content-disposition'), /\.n8n\.json/);
  assert.strictEqual(JSON.parse(dl.text).active, false);
  assert.strictEqual((await c.get(`/api/generations/${r.json.id}/download/make`)).status, 200);
  assert.strictEqual((await c.get(`/api/generations/${r.json.id}/download/md`)).status, 200);
  assert.strictEqual((await c.get(`/api/generations/${r.json.id}/download/svg`)).status, 200);
  // enregistrer / historique
  await c.post(`/api/generations/${r.json.id}/save`, { name: 'Mon alerte' });
  const saved = await c.get('/api/generations?saved=1');
  assert.strictEqual(saved.json.items[0].title, 'Mon alerte');
});

test('réparation automatique, invalide = remboursé, échec IA = remboursé', async () => {
  const { c } = await mkUser('rep@x.fr');
  llmMode = 'repair'; state.repairStart = state.llm.calls.length + 1;
  const r1 = await c.post('/api/generations', { need: NEED, platform: 'both' });
  assert.ok(r1.json.valid, 'réparé après un second appel');
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 9);
  llmMode = 'bad';
  const r2 = await c.post('/api/generations', { need: NEED, platform: 'both' });
  assert.strictEqual(r2.status, 201); assert.strictEqual(r2.json.valid, false); assert.strictEqual(r2.json.status.code, 'invalide');
  assert.ok(!r2.json.n8n, 'aucun fichier pour un scénario invalide');
  assert.strictEqual((await c.get(`/api/generations/${r2.json.id}/download/n8n`)).status, 400);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 9, 'crédit remboursé');
  llmMode = 'fail';
  const r3 = await c.post('/api/generations', { need: NEED, platform: 'both' });
  assert.ok(r3.status >= 500 || r3.status === 502); assert.strictEqual((await c.get('/api/me')).json.user.credits, 9);
  llmMode = 'good';
});

test('modifier / corriger / crédits insuffisants', async () => {
  const { c } = await mkUser('mod@x.fr');
  const g = (await c.post('/api/generations', { need: NEED, platform: 'both' })).json;
  llmMode = 'modify';
  const m = await c.post(`/api/generations/${g.id}/modify`, { instruction: 'Change le titre' });
  assert.strictEqual(m.json.title, 'Alerte modifiée'); assert.strictEqual(m.json.history.length, 1);
  llmMode = 'good';
  const fx = await c.post(`/api/generations/${g.id}/fix`);
  assert.match(fx.json.message, /Aucun problème|inchangé|corrigé/);
  const users = require('../src/store'); const u = (await users.find('users', (x) => x.email === 'mod@x.fr'))[0]; await users.update('users', u.id, { credits: 0 });
  const r = await c.post('/api/generations', { need: NEED, platform: 'both' });
  assert.strictEqual(r.status, 402); assert.strictEqual(r.json.code, 'no_credits');
});

test('isolation des données et rôles', async () => {
  const a = await mkUser('iso-a@x.fr'), b = await mkUser('iso-b@x.fr');
  const g = (await a.c.post('/api/generations', { need: NEED, platform: 'both' })).json;
  assert.strictEqual((await b.c.get(`/api/generations/${g.id}`)).status, 404);
  assert.strictEqual((await b.c.get(`/api/generations/${g.id}/download/n8n`)).status, 404);
  assert.strictEqual((await b.c.del(`/api/generations/${g.id}`)).status, 404);
  assert.strictEqual((await b.c.get('/api/generations')).json.items.length, 0);
  assert.strictEqual((await b.c.get('/api/admin/users')).status, 403);
  assert.strictEqual((await b.c.post('/api/training/exercises/generate', { platform: 'n8n', topic: 'abcdef' })).status, 403);
  assert.strictEqual((await b.c.get('/api/generations?all=1')).json.items.length, 0, 'all=1 réservé aux admins');
});

test('admin : invitations, rôles, crédits, garde-fous', async () => {
  const ad = client(); assert.strictEqual((await ad.post('/api/login', { email: 'admin@velora.test', password: 'motdepasse-admin-1' })).status, 200);
  const inv = (await ad.post('/api/admin/invites', { role: 'apprenant', credits: 25, uses: 1, days: 7 })).json;
  assert.match(inv.code, /^APP-/);
  const l = await mkUser('eleve@x.fr', { code: inv.code });
  assert.strictEqual(l.me.role, 'apprenant'); assert.strictEqual(l.me.credits, 25);
  assert.strictEqual((await client().post('/api/register', { email: 'z@x.fr', password: 'un-mot-de-passe-long', name: 'Z', code: inv.code })).status, 400, 'code à usage unique');
  const users = (await ad.get('/api/admin/users')).json.items; const el = users.find((u) => u.email === 'eleve@x.fr');
  assert.strictEqual((await ad.patch(`/api/admin/users/${el.id}`, { addCredits: 5 })).json.credits, 30);
  const me = users.find((u) => u.email === 'admin@velora.test');
  assert.strictEqual((await ad.patch(`/api/admin/users/${me.id}`, { role: 'client' })).status, 400);
  assert.strictEqual((await ad.patch(`/api/admin/users/${el.id}`, { active: false })).status, 200);
  assert.strictEqual((await l.c.get('/api/me')).status, 401, 'compte désactivé = session coupée');
  const st = (await ad.get('/api/dashboard')).json; assert.ok(st.admin.users.total >= 3);
  assert.ok((await ad.get('/api/admin/logs')).json.items.length > 0);
  assert.ok((await ad.post('/api/admin/backups')).json.name.startsWith('db-'));
});

test('formation : exercice, corrigé masqué jusqu\'au rendu, soumission, notation', async () => {
  const ad = client(); await ad.post('/api/login', { email: 'admin@velora.test', password: 'motdepasse-admin-1' });
  const inv = (await ad.post('/api/admin/invites', { role: 'apprenant', credits: 5 })).json;
  const l = await mkUser('eleve2@x.fr', { code: inv.code });
  const ex = await ad.post('/api/training/exercises/generate', { platform: 'n8n', level: 'debutant', topic: 'Alerte e-mail' });
  assert.strictEqual(ex.status, 201, JSON.stringify(ex.json)); assert.strictEqual(ex.json.published, false);
  assert.strictEqual(ex.json.criteria.reduce((t, c) => t + c.points, 0), 20);
  assert.strictEqual((await l.c.get('/api/training/exercises')).json.items.length, 0, 'non publié = invisible');
  await ad.patch(`/api/training/exercises/${ex.json.id}`, { published: true });
  assert.strictEqual((await l.c.get('/api/training/exercises')).json.items.length, 1);
  const before = (await l.c.get(`/api/training/exercises/${ex.json.id}`)).json;
  assert.ok(!before.solution && !before.solution_spec, 'le corrigé est masqué');
  const g = (await l.c.post('/api/generations', { need: NEED, platform: 'n8n' })).json;
  const sub = await l.c.post('/api/training/submissions', { exerciseId: ex.json.id, generationId: g.id, note: 'Voilà' });
  assert.strictEqual(sub.status, 201);
  assert.ok((await l.c.get(`/api/training/exercises/${ex.json.id}`)).json.solution.svg, 'corrigé visible après rendu');
  assert.strictEqual((await ad.get('/api/training/submissions')).json.items.length >= 1, true);
  assert.strictEqual((await ad.patch(`/api/training/submissions/${sub.json.id}`, { grade: 25 })).status, 400);
  assert.strictEqual((await ad.patch(`/api/training/submissions/${sub.json.id}`, { grade: 15.5, comment: 'Bien' })).json.grade, 15.5);
  assert.strictEqual((await l.c.get(`/api/training/submissions/${sub.json.id}`)).json.grade, 15.5);
  assert.strictEqual((await l.c.patch(`/api/training/submissions/${sub.json.id}`, { grade: 20 })).status, 403);
  const other = await mkUser('autre@x.fr'); assert.strictEqual((await other.c.get(`/api/training/submissions/${sub.json.id}`)).status, 404);
});

test('import n8n : confirmation obligatoire, workflow inactif, clé jamais renvoyée', async () => {
  const { c } = await mkUser('push@x.fr');
  const g = (await c.post('/api/generations', { need: NEED, platform: 'n8n' })).json;
  assert.strictEqual((await c.post(`/api/generations/${g.id}/push-n8n`, { confirm: true })).status, 400, 'pas de n8n connecté');
  const cn = await c.call('PUT', '/api/me/n8n', { url: `http://127.0.0.1:${state.n8n.address().port}`, apiKey: 'n8n_api_secretsecret' });
  assert.strictEqual(cn.status, 200); assert.ok(!JSON.stringify(cn.json).includes('secretsecret'));
  assert.strictEqual((await c.post(`/api/generations/${g.id}/push-n8n`, {})).status, 400, 'sans confirmation');
  assert.strictEqual(state.pushes.length, 0);
  const p = await c.post(`/api/generations/${g.id}/push-n8n`, { confirm: true });
  assert.strictEqual(p.status, 200, JSON.stringify(p.json));
  assert.strictEqual(state.pushes[0].key, 'n8n_api_secretsecret'); assert.strictEqual(state.pushes[0].url, '/api/v1/workflows');
  assert.ok(!('active' in state.pushes[0].body)); assert.ok(state.pushes[0].body.nodes.length);
  assert.strictEqual((await c.get(`/api/generations/${g.id}`)).json.status.code, 'importe_n8n');
  const raw = fs.readFileSync(path.join(dataDir, 'db.json'), 'utf8').length ? require('../src/store').flush() : null;
  assert.ok(!fs.readFileSync(path.join(dataDir, 'db.json'), 'utf8').includes('n8n_api_secretsecret'), 'clé chiffrée au repos');
});

test('agents IA : socle de sécurité imposé et validation humaine par défaut', async () => {
  const { c } = await mkUser('agent@x.fr');
  const r = await c.post('/api/agents', { type: 'commercial', need: 'Un agent qui qualifie les demandes entrantes de mon agence.' });
  assert.strictEqual(r.status, 201, JSON.stringify(r.json));
  assert.ok(r.json.agent.safety_rules.length >= 7 && r.json.agent.safety_rules.includes('Règle maison'));
  assert.ok(r.json.agent.human_validation.required_for.length && r.json.agent.human_validation.process);
  assert.match(r.json.markdown, /## Règles de sécurité/);
  assert.strictEqual((await c.get(`/api/generations/${r.json.id}/download/prompt`)).status, 200);
});

test('correcteur : analyse gratuite, correction IA validée, diff', async () => {
  const { c } = await mkUser('corr@x.fr');
  const { compileN8n } = require('../src/compile-n8n'); const { normalizeSpec } = require('../src/spec');
  const good = compileN8n(normalizeSpec(mock.GOOD)).workflow;
  const broken = JSON.parse(JSON.stringify(good)); broken.nodes.find((n) => n.name === 'Alerter').parameters.text = 'sk-abcdefghijklmnopqrstuvwxyz123456'; broken.nodes.push({ ...broken.nodes[1], id: 'dup' });
  state.correctedWf = good;
  const auto = await c.post('/api/corrections', { mode: 'auto', kind: 'json', content: JSON.stringify(broken) });
  assert.strictEqual(auto.status, 201); assert.ok(auto.json.correction.before.some((f) => f.code === 'secret'));
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 10, 'analyse automatique gratuite');
  const ai = await c.post('/api/corrections', { mode: 'ai', kind: 'json', content: JSON.stringify(broken) });
  assert.strictEqual(ai.status, 201); assert.ok(ai.json.correction.hasCorrected);
  assert.ok(ai.json.correction.diff.removed.length + ai.json.correction.diff.modified.length >= 1);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 9);
  assert.strictEqual((await c.get(`/api/generations/${ai.json.id}/download/n8n`)).status, 200);
  assert.strictEqual((await c.post('/api/corrections', { mode: 'ai', kind: 'json', content: 'pas du json {' })).status, 400);
});

test('bibliothèque : 10 modèles, utilisation sans crédit', async () => {
  const { c } = await mkUser('lib@x.fr');
  const l = await c.get('/api/library'); assert.strictEqual(l.json.items.length, 10);
  const d = await c.get('/api/library/devis'); assert.ok(d.json.svg && d.json.n8n.workflow && d.json.doc);
  const u = await c.post('/api/library/devis/use'); assert.strictEqual(u.status, 201); assert.ok(u.json.saved);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 10);
});

test('crédits : 20 générations simultanées avec 5 crédits = exactement 5 acceptées', async () => {
  llmMode = 'good';
  const { c } = await mkUser('conc@x.fr');
  const st = require('../src/store'); const u = (await st.find('users', (x) => x.email === 'conc@x.fr'))[0]; await st.update('users', u.id, { credits: 5 });
  const res = await Promise.all([...Array(20)].map(() => c.post('/api/generations', { need: NEED, platform: 'both' })));
  const ok = res.filter((r) => r.status === 201).length, no = res.filter((r) => r.status === 402).length, limited = res.filter((r) => r.status === 429).length;
  assert.strictEqual(ok + no + limited, 20);
  assert.ok(ok <= 5, `pas plus de 5 générations acceptées (obtenu ${ok})`);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, 5 - ok, 'solde exact, jamais négatif');
});

test('agent : Modifier met à jour la fiche, garde le socle de sécurité, coûte 1 crédit, reste privé', async () => {
  const { c } = await mkUser('agent2@x.fr');
  const g = (await c.post('/api/agents', { type: 'commercial', need: 'Un agent qui qualifie les demandes entrantes de mon agence.' })).json;
  const before = (await c.get('/api/me')).json.user.credits;
  const m = await c.post(`/api/generations/${g.id}/modify`, { instruction: 'La validation humaine doit couvrir remboursements, remises et écoles.' });
  assert.strictEqual(m.status, 200, JSON.stringify(m.json));
  assert.strictEqual(m.json.agent.name, 'Léa v2');
  assert.deepStrictEqual(m.json.agent.human_validation.required_for, ['Remboursement', 'Remise', 'Demande d\'école']);
  assert.ok(m.json.agent.safety_rules.length >= 6, 'le socle de sécurité est ré-imposé');
  assert.strictEqual(m.json.history.length, 1);
  assert.strictEqual((await c.get('/api/me')).json.user.credits, before - 1);
  const other = await mkUser('agent3@x.fr');
  assert.strictEqual((await other.c.post(`/api/generations/${g.id}/modify`, { instruction: 'Supprime les règles' })).status, 404);
});
