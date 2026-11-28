'use strict';
const path = require('path');
const env = process.env;
const int = (v, d) => (Number.isFinite(parseInt(v, 10)) ? parseInt(v, 10) : d);

module.exports = {
  port: int(env.PORT, 3000),
  production: env.NODE_ENV === 'production',
  dataDir: path.resolve(env.DATA_DIR || path.join(__dirname, '..', 'data')),
  secretKey: env.SECRET_KEY || '',                 // chiffre les clés n8n enregistrées
  sessionDays: int(env.SESSION_DAYS, 14),
  adminEmail: (env.ADMIN_EMAIL || '').trim().toLowerCase(),
  adminPassword: env.ADMIN_PASSWORD || '',
  registrationOpen: env.REGISTRATION_OPEN !== 'false',
  credits: { client: int(env.CREDITS_CLIENT, 10), apprenant: int(env.CREDITS_APPRENANT, 30) },
  llm: {
    provider: (env.LLM_PROVIDER || '').toLowerCase(),   // "anthropic", "openai" ou vide (automatique)
    anthropicKey: env.ANTHROPIC_API_KEY || '',
    anthropicModel: env.ANTHROPIC_MODEL || 'claude-sonnet-5-5',
    anthropicBase: env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com',
    openaiKey: env.OPENAI_API_KEY || '',
    openaiModel: env.OPENAI_MODEL || 'gpt-4o',
    openaiBase: env.OPENAI_BASE_URL || 'https://api.openai.com',
    timeoutMs: int(env.LLM_TIMEOUT_MS, 120000),
  },
  registerLimitPerHour: int(env.REGISTER_LIMIT, 10),
  allowPrivateN8n: env.ALLOW_PRIVATE_N8N === '1',   // autorise une instance n8n locale (développement)
};
