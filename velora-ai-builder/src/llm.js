'use strict';
/**
 * Appels aux modèles d'IA (Claude et/ou OpenAI), exclusivement depuis le serveur :
 * les clés API ne sont jamais envoyées au navigateur.
 */
const config = require('./config');

class LlmError extends Error {
  constructor(code, message, status = 502) { super(message); this.code = code; this.status = status; }
}

function provider() {
  const c = config.llm;
  if (c.provider === 'anthropic' && c.anthropicKey) return 'anthropic';
  if (c.provider === 'openai' && c.openaiKey) return 'openai';
  if (!c.provider) { if (c.anthropicKey) return 'anthropic'; if (c.openaiKey) return 'openai'; }
  return null;
}
const isConfigured = () => provider() !== null;
const info = () => { const p = provider(); return p ? { provider: p, model: p === 'anthropic' ? config.llm.anthropicModel : config.llm.openaiModel } : null; };

async function post(url, headers, body) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), config.llm.timeoutMs);
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body), signal: ctl.signal });
    const text = await r.text();
    let json = null; try { json = JSON.parse(text); } catch (_) {}
    if (!r.ok) {
      const msg = (json && (json.error && (json.error.message || json.error))) || text.slice(0, 200);
      if (r.status === 401 || r.status === 403) throw new LlmError('llm_auth', 'La clé API de l\'IA est refusée par le fournisseur. Vérifiez-la dans les variables d\'environnement du serveur.');
      if (r.status === 429) throw new LlmError('llm_rate', 'Le fournisseur d\'IA est momentanément saturé ou votre quota est épuisé. Réessayez dans un instant.', 503);
      throw new LlmError('llm_http', `Erreur du fournisseur d'IA (${r.status}) : ${String(msg).slice(0, 200)}`);
    }
    return json;
  } catch (e) {
    if (e instanceof LlmError) throw e;
    if (e.name === 'AbortError') throw new LlmError('llm_timeout', 'L\'IA a mis trop de temps à répondre. Réessayez avec une description plus courte.', 504);
    throw new LlmError('llm_network', 'Impossible de joindre le fournisseur d\'IA depuis le serveur.');
  } finally { clearTimeout(t); }
}

/** Extrait un objet JSON d'un texte (gère les blocs ```json). */
function extractJson(text) {
  let s = String(text || '').trim();
  s = s.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  try { return JSON.parse(s); } catch (_) {}
  const a = s.indexOf('{'), b = s.lastIndexOf('}');
  if (a >= 0 && b > a) { try { return JSON.parse(s.slice(a, b + 1)); } catch (_) {} }
  throw new LlmError('llm_json', 'La réponse de l\'IA n\'était pas exploitable. Réessayez.');
}

async function complete({ system, user, maxTokens = 6000, json = true }) {
  const p = provider();
  if (!p) throw new LlmError('llm_not_configured', 'Aucune clé d\'IA n\'est configurée sur le serveur (ANTHROPIC_API_KEY ou OPENAI_API_KEY).', 503);
  let text, usage;
  if (p === 'anthropic') {
    const r = await post(`${config.llm.anthropicBase}/v1/messages`, { 'x-api-key': config.llm.anthropicKey, 'anthropic-version': '2023-06-01' },
      { model: config.llm.anthropicModel, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] });
    text = (r.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('');
    usage = r.usage;
  } else {
    const body = { model: config.llm.openaiModel, max_completion_tokens: maxTokens, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] };
    if (json) body.response_format = { type: 'json_object' };
    const r = await post(`${config.llm.openaiBase}/v1/chat/completions`, { authorization: `Bearer ${config.llm.openaiKey}` }, body);
    text = r.choices && r.choices[0] && r.choices[0].message && r.choices[0].message.content;
    usage = r.usage;
  }
  if (!text) throw new LlmError('llm_empty', 'L\'IA a renvoyé une réponse vide. Réessayez.');
  return { data: json ? extractJson(text) : text, usage, ...info() };
}

module.exports = { complete, isConfigured, info, LlmError, extractJson };
