'use strict';
/**
 * Import d'un workflow dans VOTRE instance n8n (API publique n8n).
 * Le workflow est toujours créé INACTIF ; il n'est jamais activé ni exécuté par VELORA.
 */
const dns = require('dns').promises;
const net = require('net');
const config = require('./config');

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 100 && b >= 64 && b <= 127);
  }
  const l = ip.toLowerCase();
  return l === '::1' || l === '::' || l.startsWith('fc') || l.startsWith('fd') || l.startsWith('fe80') || l.startsWith('::ffff:127.') || l.startsWith('::ffff:10.') || l.startsWith('::ffff:192.168.');
}

/** Refuse les adresses internes (protection contre le détournement du serveur, dit « SSRF »). */
async function assertSafeUrl(raw) {
  let u;
  try { u = new URL(raw); } catch (_) { throw httpErr(400, 'Adresse n8n invalide. Exemple : https://n8n.mon-domaine.fr'); }
  if (!['https:', 'http:'].includes(u.protocol)) throw httpErr(400, 'L\'adresse n8n doit commencer par https://');
  if (u.protocol === 'http:' && !config.allowPrivateN8n) throw httpErr(400, 'Utilisez une adresse en https:// (connexion chiffrée obligatoire).');
  if (u.username || u.password) throw httpErr(400, 'N\'écrivez pas d\'identifiants dans l\'adresse.');
  if (!config.allowPrivateN8n) {
    const addrs = net.isIP(u.hostname) ? [{ address: u.hostname }] : await dns.lookup(u.hostname, { all: true }).catch(() => { throw httpErr(400, 'Adresse n8n introuvable (nom de domaine inconnu).'); });
    if (addrs.some((a) => isPrivateIp(a.address))) throw httpErr(400, 'Cette adresse pointe vers un réseau privé : refusée par sécurité.');
  }
  return u.origin + u.pathname.replace(/\/+$/, '');
}
const httpErr = (status, message) => Object.assign(new Error(message), { status });

async function createWorkflow(baseUrl, apiKey, workflow) {
  const url = await assertSafeUrl(baseUrl);
  const body = { name: workflow.name, nodes: workflow.nodes, connections: workflow.connections, settings: workflow.settings || { executionOrder: 'v1' } };
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(`${url}/api/v1/workflows`, { method: 'POST', headers: { 'content-type': 'application/json', 'X-N8N-API-KEY': apiKey }, body: JSON.stringify(body), signal: ctl.signal, redirect: 'error' });
    const text = await r.text(); let j = null; try { j = JSON.parse(text); } catch (_) {}
    if (r.status === 401 || r.status === 403) throw httpErr(400, 'n8n a refusé la clé API. Vérifiez la clé (Paramètres → API de n8n).');
    if (!r.ok) throw httpErr(502, `n8n a refusé le workflow (${r.status}) : ${String((j && j.message) || text).slice(0, 300)}`);
    return { id: j && j.id, url: j && j.id ? `${url}/workflow/${j.id}` : url };
  } catch (e) {
    if (e.status) throw e;
    throw httpErr(502, e.name === 'AbortError' ? 'n8n n\'a pas répondu à temps.' : 'Impossible de joindre votre instance n8n depuis le serveur.');
  } finally { clearTimeout(t); }
}

module.exports = { assertSafeUrl, createWorkflow, isPrivateIp };
