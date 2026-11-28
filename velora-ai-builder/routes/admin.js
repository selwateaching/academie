'use strict';
const crypto = require('crypto');
const express = require('express');
const store = require('../src/store');
const A = require('../src/auth');
const llm = require('../src/llm');

const r = express.Router();
const httpErr = (status, message) => Object.assign(new Error(message), { status });

/* ── Tableau de bord (chaque rôle voit ses propres données) ── */
r.get('/dashboard', A.requireAuth, async (req, res) => {
  const u = req.user;
  const mine = await store.find('generations', (g) => g.userId === u.id);
  mine.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const recent = mine.slice(0, 5).map((g) => ({ id: g.id, kind: g.kind, title: g.title, createdAt: g.createdAt, saved: !!g.saved }));
  const base = { role: u.role, credits: u.role === 'admin' ? null : u.credits, generations: mine.length, saved: mine.filter((g) => g.saved).length, recent, llm: { configured: llm.isConfigured() } };
  if (u.role === 'apprenant') {
    const exs = await store.find('exercises', (e) => e.published);
    const subs = await store.find('submissions', (s) => s.userId === u.id && s.exerciseId);
    const done = new Set(subs.map((s) => s.exerciseId));
    base.training = { total: exs.length, submitted: exs.filter((e) => done.has(e.id)).length, graded: subs.filter((s) => s.status === 'corrigé').length };
  }
  if (u.role === 'admin') {
    const users = await store.find('users'); const gens = await store.find('generations');
    const days = [...Array(14)].map((_, i) => new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10));
    const perDay = Object.fromEntries(days.map((d) => [d, 0])); gens.forEach((g) => { const d = g.createdAt.slice(0, 10); if (d in perDay) perDay[d]++; });
    base.admin = {
      users: { total: users.length, admin: users.filter((x) => x.role === 'admin').length, apprenant: users.filter((x) => x.role === 'apprenant').length, client: users.filter((x) => x.role === 'client').length },
      generations: { total: gens.length, scenario: gens.filter((g) => g.kind === 'scenario').length, agent: gens.filter((g) => g.kind === 'agent').length, correction: gens.filter((g) => g.kind === 'correction').length, invalid: gens.filter((g) => g.invalid).length },
      creditsSpent: gens.reduce((t, g) => t + (g.credits || 0), 0),
      pendingSubmissions: await store.count('submissions', (s) => s.status === 'soumis'),
      perDay: days.map((d) => ({ day: d, count: perDay[d] })),
      llm: llm.info(),
    };
  }
  res.json(base);
});

/* ── Administration (réservé au rôle admin) ── */
const admin = express.Router();
admin.use(A.requireRole('admin'));

const row = (u, gens) => ({ ...A.publicUser(u), credits: u.credits, generations: gens.filter((g) => g.userId === u.id).length });
admin.get('/users', async (req, res) => {
  const users = await store.find('users'); const gens = await store.find('generations');
  users.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
  res.json({ items: users.map((u) => row(u, gens)) });
});
admin.patch('/users/:id', async (req, res, next) => {
  try {
    const u = await store.get('users', req.params.id);
    if (!u) throw httpErr(404, 'Utilisateur introuvable.');
    const b = req.body || {}; const patch = {};
    if (b.role !== undefined) { if (!A.ROLES.includes(b.role)) throw httpErr(400, 'Rôle invalide.'); patch.role = b.role; }
    if (b.active !== undefined) patch.active = !!b.active;
    if (b.name !== undefined) patch.name = String(b.name).trim().slice(0, 80) || u.name;
    if (b.credits !== undefined) { const n = Math.round(Number(b.credits)); if (!Number.isFinite(n) || n < 0 || n > 100000) throw httpErr(400, 'Nombre de crédits invalide.'); patch.credits = n; }
    if (b.addCredits !== undefined) { const n = Math.round(Number(b.addCredits)); if (!Number.isFinite(n) || Math.abs(n) > 100000) throw httpErr(400, 'Nombre de crédits invalide.'); patch.credits = Math.max(0, (u.credits || 0) + n); }
    if (u.id === req.user.id && (patch.role && patch.role !== 'admin' || patch.active === false)) throw httpErr(400, 'Vous ne pouvez pas retirer vos propres droits ni désactiver votre compte.');
    if (u.role === 'admin' && ((patch.role && patch.role !== 'admin') || patch.active === false)) {
      const admins = await store.count('users', (x) => x.role === 'admin' && x.active !== false);
      if (admins <= 1) throw httpErr(400, 'Il doit rester au moins un administrateur actif.');
    }
    const upd = await store.update('users', u.id, patch);
    if (patch.active === false) for (const s of await store.find('sessions', (s) => s.userId === u.id)) await store.remove('sessions', s.id);
    await store.log(req.user.id, 'admin-update-user', { target: u.id, fields: Object.keys(patch) });
    res.json(row(upd, []));
  } catch (e) { next(e); }
});
/** Mot de passe provisoire, affiché une seule fois à l'administrateur. */
admin.post('/users/:id/reset-password', async (req, res, next) => {
  try {
    const u = await store.get('users', req.params.id);
    if (!u) throw httpErr(404, 'Utilisateur introuvable.');
    const temp = crypto.randomBytes(9).toString('base64url');
    await store.update('users', u.id, { passwordHash: A.hashPassword(temp) });
    for (const s of await store.find('sessions', (s) => s.userId === u.id)) await store.remove('sessions', s.id);
    await store.log(req.user.id, 'admin-reset-password', { target: u.id });
    res.json({ temporaryPassword: temp });
  } catch (e) { next(e); }
});

admin.get('/invites', async (req, res) => { const l = await store.find('invites'); l.sort((a, b) => b.createdAt.localeCompare(a.createdAt)); res.json({ items: l }); });
admin.post('/invites', async (req, res, next) => {
  try {
    const b = req.body || {};
    if (!['apprenant', 'client'].includes(b.role)) throw httpErr(400, 'Rôle de l\'invitation invalide.');
    const credits = Math.max(0, Math.min(10000, Math.round(Number(b.credits) || 0)));
    const uses = Math.max(1, Math.min(500, Math.round(Number(b.uses) || 1)));
    const days = Math.max(1, Math.min(365, Math.round(Number(b.days) || 30)));
    const code = (b.role === 'apprenant' ? 'APP-' : 'CLI-') + crypto.randomBytes(4).toString('hex').toUpperCase();
    const inv = await store.insert('invites', { code, role: b.role, credits, uses_left: uses, uses_total: uses, expires: Date.now() + days * 864e5, label: String(b.label || '').slice(0, 80), createdBy: req.user.id });
    res.status(201).json(inv);
  } catch (e) { next(e); }
});
admin.delete('/invites/:id', async (req, res) => { await store.remove('invites', req.params.id); res.json({ ok: true }); });

admin.get('/logs', async (req, res) => {
  const users = new Map((await store.find('users')).map((u) => [u.id, u.email]));
  const l = await store.find('logs'); l.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  res.json({ items: l.slice(0, 200).map((x) => ({ at: x.createdAt, user: users.get(x.userId) || '—', action: x.action, detail: x.detail })) });
});
admin.get('/backups', (req, res) => res.json({ items: store.listBackups() }));
admin.post('/backups', async (req, res) => { const name = await store.backup(); await store.log(req.user.id, 'backup', { name }); res.json({ name }); });

r.use('/admin', admin);
module.exports = r;
