'use strict';
const express = require('express');
const config = require('../src/config');
const store = require('../src/store');
const A = require('../src/auth');
const llm = require('../src/llm');
const n8n = require('../src/n8n-client');

const r = express.Router();
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const loginLimit = A.rateLimit({ windowMs: 10 * 60e3, max: 10, key: (req) => `${req.ip}|${String((req.body && req.body.email) || '').toLowerCase()}` });
const registerLimit = A.rateLimit({ windowMs: 60 * 60e3, max: config.registerLimitPerHour, key: (req) => req.ip });

const me = (user) => ({ user: A.publicUser(user), llm: { configured: llm.isConfigured(), ...(user.role === 'admin' ? llm.info() || {} : {}) } });

r.post('/register', registerLimit, async (req, res) => {
  const { email, password, name, code } = req.body || {};
  const mail = String(email || '').trim().toLowerCase();
  if (!EMAIL.test(mail)) return res.status(400).json({ error: 'Adresse e-mail invalide.' });
  if (typeof password !== 'string' || password.length < 10) return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 10 caractères.' });
  const nm = String(name || '').trim().slice(0, 80);
  if (!nm) return res.status(400).json({ error: 'Indiquez votre nom.' });
  let role = 'client', credits = config.credits.client, invite = null;
  if (code) {
    invite = (await store.find('invites', (i) => i.code === String(code).trim().toUpperCase()))[0];
    if (!invite || invite.uses_left < 1 || (invite.expires && invite.expires < Date.now())) return res.status(400).json({ error: 'Code d\'invitation invalide ou expiré.' });
    role = invite.role; credits = invite.credits;
  } else if (!config.registrationOpen) return res.status(403).json({ error: 'Les inscriptions sont sur invitation : demandez un code à VeloraIA.' });
  if ((await store.find('users', (u) => u.email === mail)).length) return res.status(400).json({ error: 'Un compte existe déjà avec cet e-mail.' });
  const user = await store.insert('users', { email: mail, name: nm, role, credits, passwordHash: A.hashPassword(password), active: true, invite: invite ? invite.code : null });
  if (invite) await store.update('invites', invite.id, { uses_left: invite.uses_left - 1 });
  await store.log(user.id, 'register', { role });
  await A.createSession(res, user.id, req);
  res.status(201).json(me(user));
});

r.post('/login', loginLimit, async (req, res) => {
  const { email, password } = req.body || {};
  const mail = String(email || '').trim().toLowerCase();
  const user = (await store.find('users', (u) => u.email === mail))[0];
  const ok = user && user.active !== false && typeof password === 'string' && A.verifyPassword(password, user.passwordHash);
  if (!ok) { await store.log(user && user.id, 'login-failed', { email: mail.slice(0, 80) }); return res.status(401).json({ error: 'E-mail ou mot de passe incorrect.' }); }
  await A.createSession(res, user.id, req);
  await store.log(user.id, 'login');
  res.json(me(user));
});

r.post('/logout', async (req, res) => { await A.destroySession(req, res); res.json({ ok: true }); });
r.get('/me', A.requireAuth, (req, res) => res.json(me(req.user)));

r.patch('/me', A.requireAuth, async (req, res) => {
  const name = String((req.body || {}).name || '').trim().slice(0, 80);
  if (!name) return res.status(400).json({ error: 'Nom invalide.' });
  const u = await store.update('users', req.user.id, { name });
  res.json(me(u));
});

r.post('/me/password', A.requireAuth, async (req, res) => {
  const { current, next } = req.body || {};
  if (!A.verifyPassword(String(current || ''), req.user.passwordHash)) return res.status(400).json({ error: 'Mot de passe actuel incorrect.' });
  if (typeof next !== 'string' || next.length < 10) return res.status(400).json({ error: 'Le nouveau mot de passe doit contenir au moins 10 caractères.' });
  await store.update('users', req.user.id, { passwordHash: A.hashPassword(next) });
  await store.log(req.user.id, 'password-changed');
  res.json({ ok: true });
});

// Connexion à VOTRE instance n8n (clé chiffrée au repos, jamais renvoyée au navigateur)
r.put('/me/n8n', A.requireAuth, async (req, res, next) => {
  try {
    const url = await n8n.assertSafeUrl(String((req.body || {}).url || '').trim());
    const key = String((req.body || {}).apiKey || '').trim();
    if (key.length < 10 || key.length > 600) return res.status(400).json({ error: 'Clé API n8n invalide.' });
    const u = await store.update('users', req.user.id, { n8n: { url, keyEnc: A.encrypt(key) } });
    await store.log(req.user.id, 'n8n-connected', { url });
    res.json(me(u));
  } catch (e) { next(e); }
});
r.delete('/me/n8n', A.requireAuth, async (req, res) => {
  await store.unset('users', req.user.id, 'n8n');
  res.json(me(await store.get('users', req.user.id)));
});

module.exports = r;
