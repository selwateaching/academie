'use strict';
const path = require('path');
const express = require('express');
const config = require('./src/config');
const store = require('./src/store');
const A = require('./src/auth');
const llm = require('./src/llm');

function createApp() {
  store.init();
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Render place le site derrière un proxy HTTPS

  // En-têtes de sécurité
  app.use((req, res, next) => {
    res.set({
      'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
      'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'same-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()', 'Cross-Origin-Opener-Policy': 'same-origin',
    });
    if (config.production) res.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    next();
  });

  app.get('/healthz', (req, res) => res.json({ ok: true }));

  app.use('/api', express.json({ limit: '400kb' }));
  app.use('/api', (req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
  app.use('/api', A.loadUser, A.csrf);
  app.use('/api', require('./routes/account'));
  app.use('/api', require('./routes/generations'));
  app.use('/api/training', require('./routes/training'));
  app.use('/api', require('./routes/admin'));
  app.use('/api', (req, res) => res.status(404).json({ error: 'Route inconnue.' }));

  app.use(express.static(path.join(__dirname, 'public'), { maxAge: config.production ? '1h' : 0, setHeaders: (res, p) => { if (p.endsWith('.woff2')) res.set('Cache-Control', 'public, max-age=31536000, immutable'); else if (/\.(css|js|html|svg)$/.test(p)) res.set('Cache-Control', 'no-cache'); } }));
  app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

  // Gestion centralisée des erreurs : messages clairs pour l'utilisateur, détails dans les journaux serveur
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err && err.type === 'entity.too.large') return res.status(413).json({ error: 'Contenu trop volumineux.' });
    if (err && err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Requête illisible.' });
    const status = err.status || 500;
    if (status >= 500 && !(err instanceof llm.LlmError)) console.error('[erreur]', req.method, req.path, err);
    store.log(req.user && req.user.id, 'error', { path: req.path, status, code: err.code || null, message: String(err.message).slice(0, 200) }).catch(() => {});
    res.status(status).json({ error: status === 500 ? 'Une erreur interne est survenue. Réessayez ; si elle persiste, contactez VeloraIA.' : err.message, code: err.code || undefined, details: err.details });
  });
  return app;
}

async function main() {
  const app = createApp();
  await A.bootstrapAdmin();
  const users = await store.count('users');
  if (!users) console.warn('⚠ Aucun compte : définissez ADMIN_EMAIL et ADMIN_PASSWORD pour créer l\'administrateur au démarrage.');
  if (!llm.isConfigured()) console.warn('⚠ IA non connectée : définissez ANTHROPIC_API_KEY ou OPENAI_API_KEY (la bibliothèque reste utilisable).');
  // Sauvegarde automatique toutes les 24 h (+ une au démarrage)
  store.purgeSessions().catch(() => {});
  store.backup().catch(() => {});
  setInterval(() => { store.purgeSessions().catch(() => {}); store.backup().catch((e) => console.error('sauvegarde', e.message)); }, 24 * 3600e3).unref();
  const server = app.listen(config.port, () => console.log(`VELORA AI BUILDER prêt sur http://localhost:${config.port}`));
  for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => { store.flush(); server.close(() => process.exit(0)); });
}

if (require.main === module) main().catch((e) => { console.error(e); process.exit(1); });
module.exports = { createApp };
