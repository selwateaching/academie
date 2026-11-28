'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const config = require('./config');
const store = require('./store');

const COOKIE = 'velora_sid';
const ROLES = ['admin', 'apprenant', 'client'];

/* ── Mots de passe : scrypt (intégré à Node, aucune dépendance) ── */
function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const h = crypto.scryptSync(pw, salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('hex')}$${h.toString('hex')}`;
}
function verifyPassword(pw, stored) {
  const [alg, saltHex, hashHex] = String(stored || '').split('$');
  if (alg !== 'scrypt') return false;
  const h = crypto.scryptSync(pw, Buffer.from(saltHex, 'hex'), 64, { N: 16384, r: 8, p: 1 });
  const exp = Buffer.from(hashHex, 'hex');
  return exp.length === h.length && crypto.timingSafeEqual(h, exp);
}

/* ── Clé de chiffrement (pour les clés API n8n enregistrées) ── */
let secret;
function secretKey() {
  if (secret) return secret;
  let raw = config.secretKey;
  if (!raw) {
    const f = path.join(config.dataDir, 'secret.key');
    if (!fs.existsSync(f)) { fs.mkdirSync(config.dataDir, { recursive: true }); fs.writeFileSync(f, crypto.randomBytes(32).toString('hex'), { mode: 0o600 }); }
    raw = fs.readFileSync(f, 'utf8');
  }
  secret = crypto.createHash('sha256').update(raw).digest();
  return secret;
}
function encrypt(text) {
  const iv = crypto.randomBytes(12);
  const c = crypto.createCipheriv('aes-256-gcm', secretKey(), iv);
  const enc = Buffer.concat([c.update(text, 'utf8'), c.final()]);
  return [iv, c.getAuthTag(), enc].map((b) => b.toString('base64')).join('.');
}
function decrypt(blob) {
  const [iv, tag, enc] = String(blob).split('.').map((s) => Buffer.from(s, 'base64'));
  const d = crypto.createDecipheriv('aes-256-gcm', secretKey(), iv);
  d.setAuthTag(tag);
  return Buffer.concat([d.update(enc), d.final()]).toString('utf8');
}

/* ── Sessions ── */
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
async function createSession(res, userId, req) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = Date.now() + config.sessionDays * 864e5;
  await store.insert('sessions', { id: sha(token), userId, expires, ua: String(req.headers['user-agent'] || '').slice(0, 120) });
  res.cookie(COOKIE, token, { httpOnly: true, sameSite: 'lax', secure: config.production, maxAge: config.sessionDays * 864e5, path: '/' });
}
function readCookie(req, name) {
  const m = String(req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(name + '='));
  return m ? decodeURIComponent(m.slice(name.length + 1)) : null;
}
async function destroySession(req, res) {
  const t = readCookie(req, COOKIE);
  if (t) await store.remove('sessions', sha(t));
  res.clearCookie(COOKIE, { path: '/' });
}

const publicUser = (u) => u && ({ id: u.id, email: u.email, name: u.name, role: u.role, credits: u.role === 'admin' ? null : u.credits, active: u.active !== false, createdAt: u.createdAt, n8n: u.n8n ? { url: u.n8n.url, connected: true } : { connected: false } });

/* ── Middlewares ── */
async function loadUser(req, res, next) {
  req.user = null;
  const t = readCookie(req, COOKIE);
  if (t) {
    const s = await store.get('sessions', sha(t));
    if (s && s.expires > Date.now()) {
      const u = await store.get('users', s.userId);
      if (u && u.active !== false) req.user = u;
    } else if (s) await store.remove('sessions', s.id);
  }
  next();
}
const requireAuth = (req, res, next) => (req.user ? next() : res.status(401).json({ error: 'Connexion requise.', code: 'auth' }));
const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ error: 'Connexion requise.', code: 'auth' });
  if (!roles.includes(req.user.role)) return res.status(403).json({ error: 'Accès non autorisé pour votre espace.', code: 'forbidden' });
  next();
};

/** Protection CSRF : en-tête personnalisé obligatoire + origine identique si elle est envoyée. */
function csrf(req, res, next) {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  const origin = req.headers.origin;
  if (origin) { try { if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'Origine refusée.' }); } catch (_) { return res.status(403).json({ error: 'Origine refusée.' }); } }
  if (req.headers['x-requested-with'] !== 'velora') return res.status(403).json({ error: 'Requête refusée.' });
  next();
}

/* ── Limitation de débit (en mémoire) ── */
function rateLimit({ windowMs, max, key }) {
  const hits = new Map();
  setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (v.reset < now) hits.delete(k); }, 60000).unref();
  return (req, res, next) => {
    const k = key(req); const now = Date.now();
    let h = hits.get(k);
    if (!h || h.reset < now) { h = { n: 0, reset: now + windowMs }; hits.set(k, h); }
    if (++h.n > max) { res.set('Retry-After', Math.ceil((h.reset - now) / 1000)); return res.status(429).json({ error: 'Trop de tentatives. Patientez un moment avant de réessayer.' }); }
    next();
  };
}

/* ── Crédits ── */
async function spendCredit(user, n, reason) {
  if (user.role === 'admin') return true;
  const left = await store.adjust('users', user.id, 'credits', -n, 0); // atomique : refuse si le solde est insuffisant
  if (left === null) return false;
  await store.log(user.id, 'credits', { delta: -n, reason });
  return true;
}
async function refundCredit(user, n, reason) {
  if (user.role === 'admin') return;
  await store.adjust('users', user.id, 'credits', n);
  await store.log(user.id, 'credits', { delta: n, reason: 'remboursement : ' + reason });
}

/** Crée le compte administrateur initial à partir de ADMIN_EMAIL / ADMIN_PASSWORD. */
async function bootstrapAdmin() {
  if (!config.adminEmail || !config.adminPassword) return null;
  const existing = (await store.find('users', (u) => u.email === config.adminEmail))[0];
  if (existing) return existing;
  const u = await store.insert('users', { email: config.adminEmail, name: 'Administrateur VeloraIA', role: 'admin', passwordHash: hashPassword(config.adminPassword), credits: 0, active: true });
  await store.log(u.id, 'admin-created');
  return u;
}

module.exports = { ROLES, hashPassword, verifyPassword, encrypt, decrypt, createSession, destroySession, publicUser, loadUser, requireAuth, requireRole, csrf, rateLimit, spendCredit, refundCredit, bootstrapAdmin };
