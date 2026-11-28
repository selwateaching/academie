'use strict';
// Faux fournisseur d'IA (compatible OpenAI) pour les tests : aucune clé, aucun réseau externe.
const http = require('http');

const GOOD = {
  title: 'Alerte e-mail vers Slack', summary: 'Chaque e-mail urgent est signalé sur Slack.', platform: 'both', platform_reason: 'Simple.',
  architecture: 'Gmail → condition → Slack.', apps: [{ name: 'Gmail', role: 'Source' }, { name: 'Slack', role: 'Alerte' }],
  credentials: [{ app: 'Slack', what: 'Connexion OAuth', how: 'Autoriser dans n8n' }],
  steps: [
    { id: 'mail', kind: 'trigger_email', name: 'Nouvel e-mail', explain: 'Démarre à chaque e-mail.', params: { query: 'label:urgent' }, next: ['test'] },
    { id: 'test', kind: 'condition', name: 'Contient « urgent » ?', explain: 'Teste l\'objet.', params: { left: '{{mail.subject}}', op: 'contains', right: 'urgent' }, on_true: ['slack'], on_false: ['log'] },
    { id: 'slack', kind: 'slack_message', name: 'Alerter', explain: 'Poste sur Slack.', params: { channel: '#alertes', text: 'Urgent : {{mail.subject}}' } },
    { id: 'log', kind: 'sheets_append', name: 'Journal', explain: 'Garde une trace.', params: { sheet_id: 'A_REMPLIR', columns: { Objet: '{{mail.subject}}' } } },
  ],
  sample_payload: null, test_plan: ['Envoyez-vous un e-mail urgent.', 'Vérifiez Slack.', 'N\'activez rien avant le test.'], risks: ['Faux positifs possibles.'], beginner_notes: [],
};
const BAD = JSON.parse(JSON.stringify(GOOD)); BAD.steps[2].kind = 'module_inexistant'; BAD.steps[3].params.columns = {};

function start(handler) {
  return new Promise((resolve) => {
    const calls = [];
    const server = http.createServer((req, res) => {
      let body = ''; req.on('data', (c) => (body += c));
      req.on('end', () => {
        const j = JSON.parse(body || '{}'); calls.push(j);
        const user = (j.messages || []).map((m) => m.content).join('\n');
        const out = handler(user, calls.length);
        if (out && out.status) { res.writeHead(out.status, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ error: { message: 'boom' } })); }
        const content = typeof out === 'string' ? out : JSON.stringify(out);
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ choices: [{ message: { content } }], usage: { prompt_tokens: 1, completion_tokens: 1 } }));
      });
    });
    server.listen(0, () => resolve({ server, calls, url: `http://127.0.0.1:${server.address().port}` }));
  });
}
module.exports = { start, GOOD, BAD };
