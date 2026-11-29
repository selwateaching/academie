'use strict';
/**
 * Catalogue des types d'étapes (« kinds »).
 * L'IA ne peut utiliser QUE ces types : c'est ce qui garantit des fichiers n8n / Make
 * structurellement valides. Chaque type sait se traduire en nœud n8n et en module Make.
 *
 * Syntaxe neutre pour référencer une donnée d'une étape précédente : {{id_etape.champ}}
 *   - n8n  → ={{ $('Nom du nœud').item.json.champ }}
 *   - Make → {{numero_module.champ}}
 */

const asStr = (v, d = '') => (v === undefined || v === null ? d : String(v));
const kv = (obj) => Object.entries(obj && typeof obj === 'object' ? obj : {}).map(([name, value]) => ({ name, value: asStr(value) }));

// Champs standards des déclencheurs e-mail
const EMAIL_FIELDS = {
  n8n: { from: 'From', to: 'To', subject: 'Subject', text: 'snippet', date: 'internalDate', id: 'id' },
  make: { from: 'from.address', to: 'to[].address', subject: 'subject', text: 'textContent', date: 'date', id: 'id' },
};

// Les IA inventent parfois des opérateurs Gmail (« keyword: », « contains: »…) : on ne garde que la syntaxe réelle.
const cleanGmailQuery = (q) => asStr(q).replace(/\b(?:keywords?|contains?|mot|word|text):\s*/gi, '').trim();

const OPS = {
  equals: { n8n: { type: 'string', operation: 'equals' }, make: 'text:equal', neg: 'not_equals' },
  not_equals: { n8n: { type: 'string', operation: 'notEquals' }, make: 'text:notequal', neg: 'equals' },
  contains: { n8n: { type: 'string', operation: 'contains' }, make: 'text:contain', neg: 'not_contains' },
  not_contains: { n8n: { type: 'string', operation: 'notContains' }, make: 'text:notcontain', neg: 'contains' },
  gt: { n8n: { type: 'number', operation: 'gt' }, make: 'number:greater', neg: 'lte' },
  gte: { n8n: { type: 'number', operation: 'gte' }, make: 'number:greaterorequal', neg: 'lt' },
  lt: { n8n: { type: 'number', operation: 'lt' }, make: 'number:less', neg: 'gte' },
  lte: { n8n: { type: 'number', operation: 'lte' }, make: 'number:lessorequal', neg: 'gt' },
  is_empty: { n8n: { type: 'string', operation: 'empty', singleValue: true }, make: 'notexist', neg: 'is_not_empty' },
  is_not_empty: { n8n: { type: 'string', operation: 'notEmpty', singleValue: true }, make: 'exist', neg: 'is_empty' },
};

const KINDS = {
  /* ───────── Déclencheurs ───────── */
  trigger_webhook: {
    label: 'Réception d\'un webhook', category: 'trigger', icon: 'webhook',
    doc: 'Démarre quand une application envoie des données à une URL. params: {path (texte court sans espace), method ("POST"|"GET")}. Sortie: les champs envoyés, référencés par {{id.champ}}.',
    required: [],
    n8n: {
      type: 'n8n-nodes-base.webhook', typeVersion: 2, webhook: true,
      build: (p) => ({ httpMethod: asStr(p.method, 'POST').toUpperCase(), path: asStr(p.path, 'velora-demo').replace(/[^a-zA-Z0-9\-_/]/g, '-'), responseMode: p.respond ? 'responseNode' : 'onReceived', options: {} }),
    },
    make: { module: 'gateway:CustomWebHook', version: 1, build: () => ({ parameters: { hook: null, maxResults: 1 }, mapper: {} }) },
  },
  trigger_schedule: {
    label: 'Planification (horaire)', category: 'trigger', icon: 'clock',
    doc: 'Démarre à intervalle régulier. params: {every: "minutes"|"hours"|"days"|"weeks", interval (nombre, défaut 1), hour (0-23, pour days/weeks), weekday (0=dimanche … 6=samedi, pour weeks)}.',
    required: [],
    n8n: {
      type: 'n8n-nodes-base.scheduleTrigger', typeVersion: 1.2,
      build: (p) => {
        const every = ['minutes', 'hours', 'days', 'weeks'].includes(p.every) ? p.every : 'days';
        const n = Math.max(1, parseInt(p.interval, 10) || 1);
        const rule = { field: every };
        rule[`${every}Interval`] = n;
        if (every === 'days' || every === 'weeks') rule.triggerAtHour = Math.min(23, Math.max(0, parseInt(p.hour, 10) || 9));
        if (every === 'weeks') rule.triggerAtDay = [Math.min(6, Math.max(0, parseInt(p.weekday, 10) || 1))];
        return { rule: { interval: [rule] } };
      },
    },
    make: null,
    makeNote: (p) => `Planification à régler dans Make (bouton horloge sous le premier module) : toutes les ${parseInt(p.interval, 10) || 1} ${({ minutes: 'minute(s)', hours: 'heure(s)', days: 'jour(s)', weeks: 'semaine(s)' })[p.every] || 'jour(s)'}${p.hour !== undefined ? ` à ${p.hour} h` : ''}.`,
  },
  trigger_email: {
    label: 'Nouvel e-mail reçu (Gmail)', category: 'trigger', icon: 'mail',
    doc: 'Démarre à chaque nouvel e-mail Gmail. params: {query (recherche Gmail RÉELLE uniquement : mot simple "urgent", "subject:urgent", "from:client@x.fr", "label:devis", "is:unread" ; jamais "keyword:")}. Champs: {{id.from}}, {{id.subject}}, {{id.text}}, {{id.date}}.',
    required: [], credential: 'Gmail (OAuth2)', fields: EMAIL_FIELDS,
    n8n: {
      type: 'n8n-nodes-base.gmailTrigger', typeVersion: 1.2,
      build: (p) => ({ pollTimes: { item: [{ mode: 'everyMinute' }] }, simple: true, filters: p.query ? { q: cleanGmailQuery(p.query) } : {}, options: {} }),
    },
    make: { module: 'google-email:watchEmails', version: 2, build: (p) => ({ parameters: { account: null, folder: 'INBOX' }, mapper: { filterType: 'gmail', q: cleanGmailQuery(p.query), maxResults: '10', markSeen: false } }) },
  },
  trigger_form: {
    label: 'Formulaire en ligne', category: 'trigger', icon: 'file-text',
    doc: 'Démarre quand quelqu\'un remplit un formulaire hébergé par l\'outil. params: {title, fields: ["Nom","Email",…]}. Champs: {{id.Nom}} (nom exact du champ).',
    required: ['fields'],
    n8n: {
      type: 'n8n-nodes-base.formTrigger', typeVersion: 2.2, webhook: true,
      build: (p) => ({ formTitle: asStr(p.title, 'Formulaire'), formDescription: '', formFields: { values: (Array.isArray(p.fields) ? p.fields : []).map((f) => ({ fieldLabel: asStr(f), requiredField: true })) }, options: {} }),
    },
    make: { module: 'gateway:CustomWebHook', version: 1, build: () => ({ parameters: { hook: null, maxResults: 1 }, mapper: {} }) },
    makeNote: () => 'Make n\'a pas de formulaire intégré : le webhook reçoit les données d\'un formulaire externe (Tally, Typeform, Google Forms…).',
  },
  trigger_manual: {
    label: 'Démarrage manuel', category: 'trigger', icon: 'mouse-pointer-click',
    doc: 'Démarre quand on clique sur « Exécuter ». Idéal pour tester et pour les exercices. params: {}.',
    required: [],
    n8n: { type: 'n8n-nodes-base.manualTrigger', typeVersion: 1, build: () => ({}) },
    make: null, makeNote: () => 'Dans Make, lancez le scénario avec le bouton « Run once ».',
  },

  /* ───────── Actions ───────── */
  http_request: {
    label: 'Appel d\'une API (HTTP)', category: 'action', icon: 'globe',
    doc: 'Appelle n\'importe quelle API web. params: {method, url, headers:{nom:valeur}, body:{champ:valeur} (à plat)}. Les valeurs peuvent contenir {{id.champ}}.',
    required: ['url'],
    n8n: {
      type: 'n8n-nodes-base.httpRequest', typeVersion: 4.2,
      build: (p, c) => {
        const method = asStr(p.method, 'GET').toUpperCase();
        const out = { method, url: c.t(asStr(p.url)), options: {} };
        const headers = kv(p.headers);
        if (headers.length) { out.sendHeaders = true; out.headerParameters = { parameters: headers.map((h) => ({ name: h.name, value: c.t(h.value) })) }; }
        const body = kv(p.body);
        if (body.length && method !== 'GET') { out.sendBody = true; out.contentType = 'json'; out.specifyBody = 'keypair'; out.bodyParameters = { parameters: body.map((h) => ({ name: h.name, value: c.t(h.value) })) }; }
        return out;
      },
    },
    make: {
      module: 'http:ActionSendData', version: 3,
      build: (p, c) => {
        const method = asStr(p.method, 'GET').toUpperCase();
        const mapper = { url: c.t(asStr(p.url)), method: method.toLowerCase(), headers: kv(p.headers).map((h) => ({ name: h.name, value: c.t(h.value) })), serializeUrl: false, shareCookies: false, parseResponse: true, timeout: '', followRedirect: true, rejectUnauthorized: true };
        const body = kv(p.body);
        if (body.length && method !== 'GET') {
          mapper.bodyType = 'raw'; mapper.contentType = 'application/json';
          mapper.data = '{' + body.map((b) => `${JSON.stringify(b.name)}: ${JSON.stringify(c.t(b.value))}`).join(', ') + '}';
        }
        return { parameters: { handleErrors: true, useNewZLibDeCompress: true }, mapper };
      },
    },
  },
  set_fields: {
    label: 'Préparer / transformer des données', category: 'action', icon: 'layers',
    doc: 'Crée ou calcule des champs. params: {fields:{nom_champ: valeur}}. Valeurs: texte ou {{id.champ}}.',
    required: ['fields'],
    n8n: {
      type: 'n8n-nodes-base.set', typeVersion: 3.4,
      build: (p, c) => ({ assignments: { assignments: kv(p.fields).map((f, i) => ({ id: `f${i + 1}`, name: f.name, value: c.t(f.value), type: 'string' })) }, options: {} }),
    },
    make: { module: 'util:SetVariables', version: 1, build: (p, c) => ({ parameters: {}, mapper: { variables: kv(p.fields).map((f) => ({ name: f.name, value: c.t(f.value) })), scope: 'roundtrip' } }) },
  },
  code: {
    label: 'Code JavaScript', category: 'action', icon: 'code',
    doc: 'À utiliser seulement si aucune autre étape ne convient (n8n uniquement). params: {js: "code JavaScript n8n"}. Le code doit se terminer par return items;',
    required: ['js'], n8nOnly: true,
    n8n: { type: 'n8n-nodes-base.code', typeVersion: 2, build: (p) => ({ jsCode: asStr(p.js, 'return $input.all();') }) },
    make: null, makeNote: () => 'Make n\'exécute pas de JavaScript : remplacez cette étape par des modules « Outils » (formules, texte, tableaux).',
  },
  send_email: {
    label: 'Envoyer un e-mail (Gmail)', category: 'action', icon: 'send',
    doc: 'Envoie un e-mail. params: {to, subject, body}. Valeurs avec {{id.champ}}.',
    required: ['to', 'subject', 'body'], credential: 'Gmail (OAuth2)',
    n8n: {
      type: 'n8n-nodes-base.gmail', typeVersion: 2.1,
      build: (p, c) => ({ resource: 'message', operation: 'send', sendTo: c.t(asStr(p.to)), subject: c.t(asStr(p.subject)), emailType: 'text', message: c.t(asStr(p.body)), options: {} }),
    },
    make: { module: 'google-email:sendEmail', version: 2, build: (p, c) => ({ parameters: { account: null }, mapper: { to: [c.t(asStr(p.to))], subject: c.t(asStr(p.subject)), html: c.t(asStr(p.body)).replace(/\n/g, '<br>') } }) },
  },
  human_approval: {
    label: 'Validation humaine par e-mail', category: 'logic', icon: 'user-check',
    doc: 'Met le scénario en pause et demande une approbation (boutons Approuver / Refuser dans un e-mail). params: {to, message}. Suite: on_true = approuvé, on_false = refusé. À utiliser avant toute action sensible (envoi client, paiement, suppression).',
    required: ['to', 'message'], credential: 'Gmail (OAuth2)', branches: true, n8nOnly: true,
    n8n: {
      type: 'n8n-nodes-base.gmail', typeVersion: 2.1, approval: true,
      build: (p, c) => ({ resource: 'message', operation: 'sendAndWait', sendTo: c.t(asStr(p.to)), subject: 'Validation requise', message: c.t(asStr(p.message)), responseType: 'approval', approvalOptions: { values: { approvalType: 'double' } }, options: {} }),
    },
    make: null, makeNote: () => 'Make n\'a pas de pause d\'approbation native : envoyez l\'e-mail puis utilisez un second scénario (webhook) déclenché par le bouton d\'approbation.',
  },
  sheets_append: {
    label: 'Ajouter une ligne (Google Sheets)', category: 'action', icon: 'file-spreadsheet',
    doc: 'Ajoute une ligne dans une feuille. params: {sheet_id (identifiant du classeur, laisser "A_REMPLIR" si inconnu), sheet_name, columns:{En-tête: valeur}}.',
    required: ['columns'], credential: 'Google Sheets (OAuth2)',
    n8n: {
      type: 'n8n-nodes-base.googleSheets', typeVersion: 4.5,
      build: (p, c) => ({
        operation: 'append',
        documentId: { __rl: true, mode: 'id', value: asStr(p.sheet_id, 'A_REMPLIR') },
        sheetName: { __rl: true, mode: 'name', value: asStr(p.sheet_name, 'Feuille 1') },
        columns: { mappingMode: 'defineBelow', value: Object.fromEntries(kv(p.columns).map((f) => [f.name, c.t(f.value)])), matchingColumns: [], schema: [] },
        options: {},
      }),
    },
    make: {
      module: 'google-sheets:addRow', version: 2,
      build: (p, c) => ({ parameters: { account: null }, mapper: { mode: 'select', insertUnformatted: false, valueInputOption: 'USER_ENTERED', spreadsheetId: asStr(p.sheet_id, 'A_REMPLIR'), sheetId: asStr(p.sheet_name, 'Feuille 1'), values: Object.fromEntries(kv(p.columns).map((f, i) => [String(i), c.t(f.value)])) } }),
    },
    makeNote: (p) => `Google Sheets (Make) : les colonnes sont désignées par leur rang. Ordre à respecter : ${kv(p.columns).map((f) => f.name).join(' → ')}.`,
  },
  slack_message: {
    label: 'Message Slack', category: 'action', icon: 'message-square',
    doc: 'Poste un message dans un canal Slack. params: {channel, text}.',
    required: ['channel', 'text'], credential: 'Slack (OAuth2 ou jeton)',
    n8n: {
      type: 'n8n-nodes-base.slack', typeVersion: 2.3,
      build: (p, c) => ({ select: 'channel', channelId: { __rl: true, mode: 'name', value: asStr(p.channel).replace(/^#/, '') }, text: c.t(asStr(p.text)), otherOptions: {} }),
    },
    make: { module: 'slack:CreateMessage', version: 4, build: (p, c) => ({ parameters: { __IMTCONN__: null }, mapper: { channelType: 'public', channel: asStr(p.channel).replace(/^#/, ''), text: c.t(asStr(p.text)) } }) },
  },
  ai_text: {
    label: 'Rédaction / analyse par IA (OpenAI)', category: 'ai', icon: 'brain',
    doc: 'Demande à une IA de rédiger, résumer, classer ou extraire. params: {system (consigne de rôle), prompt (texte avec {{id.champ}}), model (défaut "gpt-4o-mini")}. Sortie: le texte généré (pas de champ à préciser).',
    required: ['prompt'], credential: 'OpenAI (clé API)',
    n8n: {
      type: 'n8n-nodes-base.httpRequest', typeVersion: 4.2,
      build: (p, c) => ({
        method: 'POST', url: 'https://api.openai.com/v1/chat/completions',
        authentication: 'predefinedCredentialType', nodeCredentialType: 'openAiApi',
        sendBody: true, contentType: 'json', specifyBody: 'keypair',
        bodyParameters: { parameters: [{ name: 'model', value: asStr(p.model, 'gpt-4o-mini') }, { name: 'messages', value: `={{ JSON.stringify([{role:'system',content:${JSON.stringify(asStr(p.system, 'Tu es un assistant professionnel.'))}},{role:'user',content:${jsString(c.t(asStr(p.prompt)))}}]) }}` }] },
        options: {},
      }),
      out: 'choices[0].message.content',
    },
    make: {
      module: 'openai-gpt-3:CreateCompletion', version: 1, out: 'choices[].message.content',
      build: (p, c) => ({ parameters: { __IMTCONN__: null }, mapper: { model: asStr(p.model, 'gpt-4o-mini'), select: 'chat', messages: [{ role: 'system', content: asStr(p.system, 'Tu es un assistant professionnel.') }, { role: 'user', content: c.t(asStr(p.prompt)) }], max_tokens: '1000', temperature: '0.3' } }),
    },
    makeNote: () => 'Module OpenAI de Make : connexion par clé API OpenAI. Si le module a changé de nom dans votre version, choisissez « Create a Completion / Chat ».',
  },
  pdf_generate: {
    label: 'Générer un document PDF', category: 'action', icon: 'file-badge',
    doc: 'Transforme du HTML en PDF via un service de conversion (Gotenberg, PDFShift, DocRaptor…). params: {service_url, html (contenu avec {{id.champ}}), filename}.',
    required: ['html'], credential: 'Clé du service PDF choisi',
    n8n: {
      type: 'n8n-nodes-base.httpRequest', typeVersion: 4.2,
      build: (p, c) => ({ method: 'POST', url: asStr(p.service_url, 'https://A_REMPLIR_service-pdf.example/convert'), sendBody: true, contentType: 'json', specifyBody: 'keypair', bodyParameters: { parameters: [{ name: 'source', value: c.t(asStr(p.html)) }, { name: 'filename', value: asStr(p.filename, 'document.pdf') }] }, options: { response: { response: { responseFormat: 'file' } } } }),
    },
    make: { module: 'http:ActionSendData', version: 3, build: (p, c) => ({ parameters: { handleErrors: true }, mapper: { url: asStr(p.service_url, 'https://A_REMPLIR_service-pdf.example/convert'), method: 'post', bodyType: 'raw', contentType: 'application/json', data: JSON.stringify({ source: c.t(asStr(p.html)), filename: asStr(p.filename, 'document.pdf') }), parseResponse: false } }) },
    makeNote: () => 'Adaptez l\'URL et les champs aux exigences du service PDF que vous choisissez (chaque service a son format).',
  },
  calendar_event: {
    label: 'Créer un rendez-vous (Google Agenda)', category: 'action', icon: 'calendar-plus',
    doc: 'Crée un événement. params: {calendar (e-mail de l\'agenda), title, start (date-heure ISO ou {{id.champ}}), end}.',
    required: ['title', 'start'], credential: 'Google Agenda (OAuth2)',
    n8n: {
      type: 'n8n-nodes-base.googleCalendar', typeVersion: 1.3,
      build: (p, c) => ({ resource: 'event', operation: 'create', calendar: { __rl: true, mode: 'id', value: asStr(p.calendar, 'A_REMPLIR') }, start: c.t(asStr(p.start)), end: c.t(asStr(p.end, p.start)), additionalFields: { summary: c.t(asStr(p.title)) } }),
    },
    make: { module: 'google-calendar:createAnEvent', version: 4, build: (p, c) => ({ parameters: { __IMTCONN__: null }, mapper: { select: 'detail', calendar: asStr(p.calendar, 'A_REMPLIR'), summary: c.t(asStr(p.title)), start: c.t(asStr(p.start)), end: c.t(asStr(p.end, p.start)) } }) },
  },
  wait: {
    label: 'Attendre', category: 'logic', icon: 'timer',
    doc: 'Pause. params: {amount (nombre), unit: "seconds"|"minutes"|"hours"|"days"}.',
    required: [],
    n8n: { type: 'n8n-nodes-base.wait', typeVersion: 1.1, webhook: true, build: (p) => ({ resume: 'timeInterval', amount: Math.max(1, parseInt(p.amount, 10) || 1), unit: ['seconds', 'minutes', 'hours', 'days'].includes(p.unit) ? p.unit : 'minutes' }) },
    make: { module: 'util:FunctionSleep', version: 1, build: (p) => ({ parameters: {}, mapper: { duration: String(Math.min(300, (Math.max(1, parseInt(p.amount, 10) || 1)) * ({ seconds: 1, minutes: 60, hours: 3600, days: 86400 }[p.unit] || 60))) } }) },
    makeNote: () => 'Make limite la pause à 300 secondes : pour une attente plus longue, planifiez un second scénario.',
  },
  respond_webhook: {
    label: 'Répondre au webhook', category: 'action', icon: 'reply',
    doc: 'Renvoie une réponse à l\'application qui a appelé le webhook (le déclencheur doit être trigger_webhook). params: {body:{champ:valeur}}.',
    required: [],
    n8n: { type: 'n8n-nodes-base.respondToWebhook', typeVersion: 1.1, build: (p, c) => ({ respondWith: 'json', responseBody: '=' + JSON.stringify(Object.fromEntries(kv(p.body).map((f) => [f.name, c.tr(f.value)]))), options: {} }) },
    make: { module: 'gateway:WebhookRespond', version: 1, build: (p, c) => ({ parameters: {}, mapper: { status: '200', body: JSON.stringify(Object.fromEntries(kv(p.body).map((f) => [f.name, c.t(f.value)]))), headers: [{ key: 'Content-Type', value: 'application/json' }] } }) },
  },

  /* ───────── Logique ───────── */
  condition: {
    label: 'Condition (Si … alors … sinon)', category: 'logic', icon: 'git-branch',
    doc: 'Sépare le parcours en deux. params: {left (valeur testée, ex "{{id.montant}}"), op: "equals"|"not_equals"|"contains"|"not_contains"|"gt"|"gte"|"lt"|"lte"|"is_empty"|"is_not_empty", right}. Utiliser on_true et on_false (listes d\'ids) au lieu de next.',
    required: ['left', 'op'], branches: true,
    n8n: {
      type: 'n8n-nodes-base.if', typeVersion: 2.2,
      build: (p, c) => {
        const op = OPS[p.op] || OPS.equals;
        const cond = { id: 'c1', leftValue: c.t(asStr(p.left)), rightValue: op.n8n.singleValue ? '' : c.t(asStr(p.right)), operator: { type: op.n8n.type, operation: op.n8n.operation } };
        if (op.n8n.singleValue) cond.operator.singleValue = true;
        return { conditions: { options: { caseSensitive: false, leftValue: '', typeValidation: 'loose' }, conditions: [cond], combinator: 'and' }, options: {} };
      },
    },
    make: { module: 'builtin:BasicRouter', version: 1, router: true, build: () => ({ mapper: null }) },
  },
};

function jsString(templated) {
  // Convertit une chaîne n8n (éventuellement "={{ … }}") en expression JS littérale
  if (!templated.startsWith('=')) return JSON.stringify(templated);
  const body = templated.slice(1);
  const parts = body.split(/\{\{\s*([\s\S]+?)\s*\}\}/g);
  return parts.map((s, i) => (i % 2 ? `(${s})` : JSON.stringify(s))).filter((s) => s !== '""').join(' + ') || '""';
}

const KIND_IDS = Object.keys(KINDS);

/** Résumé du catalogue injecté dans les prompts de l'IA. */
function catalogForPrompt() {
  return KIND_IDS.map((k) => `- ${k} — ${KINDS[k].label}. ${KINDS[k].doc}`).join('\n');
}

module.exports = { KINDS, KIND_IDS, OPS, EMAIL_FIELDS, catalogForPrompt, asStr, kv };
