'use strict';
const express = require('express');
const store = require('../src/store');
const A = require('../src/auth');
const llm = require('../src/llm');
const ai = require('../src/ai');
const { KINDS } = require('../src/catalog');

const r = express.Router();
r.use(A.requireAuth);
const httpErr = (status, message, extra) => Object.assign(new Error(message), { status, ...extra });
const kinds = () => Object.fromEntries(Object.entries(KINDS).map(([k, v]) => [k, { label: v.label, icon: v.icon, category: v.category }]));

function solutionView(ex) {
  const d = ai.buildDeliverables(ex.solution_spec);
  return d.valid ? { svg: d.svg, doc: d.doc, n8n: d.n8n.workflow, make: d.make.blueprint, spec: ex.solution_spec, kinds: kinds() } : { spec: ex.solution_spec, kinds: kinds() };
}
const publicEx = (ex, withSolution) => {
  const { solution_spec, ...rest } = ex;
  return { ...rest, solution: withSolution ? solutionView(ex) : undefined };
};

/* ── Exercices ── */
r.get('/exercises', async (req, res) => {
  const admin = req.user.role === 'admin';
  const list = await store.find('exercises', (e) => admin || e.published);
  const subs = await store.find('submissions', (s) => s.userId === req.user.id);
  list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json({ items: list.map((e) => { const mine = subs.filter((s) => s.exerciseId === e.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0]; return { id: e.id, title: e.title, objective: e.objective, platform: e.platform, level: e.level, duration_min: e.duration_min, published: !!e.published, createdAt: e.createdAt, mySubmission: mine ? { id: mine.id, status: mine.status, grade: mine.grade ?? null } : null }; }) });
});

r.get('/exercises/:id', async (req, res, next) => {
  try {
    const ex = await store.get('exercises', req.params.id);
    const admin = req.user.role === 'admin';
    if (!ex || (!admin && !ex.published)) throw httpErr(404, 'Exercice introuvable.');
    const mine = (await store.find('submissions', (s) => s.userId === req.user.id && s.exerciseId === ex.id)).length > 0;
    res.json(publicEx(ex, admin || mine));      // le corrigé n'est visible qu'après avoir rendu son travail
  } catch (e) { next(e); }
});

r.post('/exercises/generate', A.requireRole('admin'), async (req, res, next) => {
  try {
    if (!llm.isConfigured()) throw httpErr(503, 'L\'IA n\'est pas connectée sur ce serveur (ANTHROPIC_API_KEY ou OPENAI_API_KEY manquante).', { code: 'llm_not_configured' });
    const out = await ai.generateExercise(req.body || {});
    if (out.validation.errors.length) throw httpErr(422, 'L\'IA n\'a pas produit un corrigé valide. Reformulez le thème et réessayez.', { details: out.validation.errors });
    const ex = await store.insert('exercises', { ...out.exercise, solution_spec: out.solution, published: false, createdBy: req.user.id, model: `${out.provider}/${out.model}` });
    await store.log(req.user.id, 'generate-exercise', { id: ex.id });
    res.status(201).json(publicEx(ex, true));
  } catch (e) { next(e); }
});

r.patch('/exercises/:id', A.requireRole('admin'), async (req, res, next) => {
  try {
    const b = req.body || {}; const patch = {};
    if (typeof b.published === 'boolean') patch.published = b.published;
    if (typeof b.title === 'string' && b.title.trim()) patch.title = b.title.trim().slice(0, 150);
    const ex = await store.update('exercises', req.params.id, patch);
    if (!ex) throw httpErr(404, 'Exercice introuvable.');
    res.json(publicEx(ex, true));
  } catch (e) { next(e); }
});
r.delete('/exercises/:id', A.requireRole('admin'), async (req, res) => { await store.remove('exercises', req.params.id); res.json({ ok: true }); });

/* ── Soumissions au formateur ── */
r.post('/submissions', A.requireRole('apprenant', 'client'), async (req, res, next) => {
  try {
    const { exerciseId, generationId, note } = req.body || {};
    if (!generationId) throw httpErr(400, 'Choisissez le projet à soumettre.');
    const g = await store.get('generations', generationId);
    if (!g || g.userId !== req.user.id || !g.spec) throw httpErr(400, 'Projet introuvable.');
    let ex = null;
    if (exerciseId) { ex = await store.get('exercises', exerciseId); if (!ex || !ex.published) throw httpErr(400, 'Exercice introuvable.'); }
    const sub = await store.insert('submissions', { userId: req.user.id, userName: req.user.name, exerciseId: ex ? ex.id : null, exerciseTitle: ex ? ex.title : null, generationId, projectTitle: g.title, snapshot: g.spec, testStatus: (g.test && g.test.status) || null, note: String(note || '').slice(0, 2000), status: 'soumis' });
    await store.log(req.user.id, 'submit', { id: sub.id });
    res.status(201).json({ id: sub.id, status: sub.status });
  } catch (e) { next(e); }
});

const subLight = (s) => ({ id: s.id, userName: s.userName, exerciseTitle: s.exerciseTitle, projectTitle: s.projectTitle, status: s.status, grade: s.grade ?? null, createdAt: s.createdAt });
r.get('/submissions', async (req, res) => {
  const admin = req.user.role === 'admin';
  const list = await store.find('submissions', (s) => admin || s.userId === req.user.id);
  list.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json({ items: list.map(subLight) });
});
r.get('/submissions/:id', async (req, res, next) => {
  try {
    const s = await store.get('submissions', req.params.id);
    if (!s || (s.userId !== req.user.id && req.user.role !== 'admin')) throw httpErr(404, 'Soumission introuvable.');
    const d = ai.buildDeliverables(s.snapshot);
    const ex = s.exerciseId ? await store.get('exercises', s.exerciseId) : null;
    res.json({ ...s, snapshot: undefined, spec: s.snapshot, valid: d.valid, svg: d.svg, validation: d.validation, checks: d.checks, kinds: kinds(), criteria: ex ? ex.criteria : [] });
  } catch (e) { next(e); }
});
r.patch('/submissions/:id', A.requireRole('admin'), async (req, res, next) => {
  try {
    const { grade, comment } = req.body || {};
    const g = Number(grade);
    if (!Number.isFinite(g) || g < 0 || g > 20) throw httpErr(400, 'La note doit être comprise entre 0 et 20.');
    const s = await store.update('submissions', req.params.id, { grade: Math.round(g * 2) / 2, comment: String(comment || '').slice(0, 3000), status: 'corrigé', gradedBy: req.user.id, gradedAt: new Date().toISOString() });
    if (!s) throw httpErr(404, 'Soumission introuvable.');
    await store.log(req.user.id, 'grade', { id: s.id });
    res.json(subLight(s));
  } catch (e) { next(e); }
});

module.exports = r;
