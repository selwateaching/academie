import { h, icon, modal, toast, md, fmtDate, statusBadge, copyText, asyncBtn, confirmBox, LEVEL_LABEL, PLATFORM_LABEL } from '../ui.js';
import { get, post, del } from '../api.js';
import { state, navigate, refreshMe } from '../main.js';

export default async function ({ params }) {
  const g = await get(`/generations/${params[0]}`);
  return view(g, { library: false });
}

/* ───────── Aiguillage selon le type ───────── */
export function view(g, opts = {}) {
  if (g.kind === 'agent') return agentView(g);
  if (g.correction) return correctionView(g);
  return scenarioView(g, opts);
}

const dlLink = (id, fmt, label, ic = 'download') => h('a', { class: 'btn sm', href: `/api/generations/${id}/download/${fmt}`, download: '' }, icon(ic), label);
const checkRow = (lvl, text) => h('div', { class: `check ${lvl}` }, icon(lvl === 'error' || lvl === 'erreur' ? 'circle-x' : lvl === 'warning' || lvl === 'avertissement' ? 'triangle-alert' : lvl === 'ok' ? 'circle-check' : 'info'), h('span', null, text));
const section = (title, ...kids) => h('div', { class: 'card' }, h('h2', null, title), ...kids);
const list = (items) => items && items.length ? h('ul', { style: 'margin:0;padding-left:20px' }, items.map((x) => h('li', null, x))) : h('p', { class: 'muted' }, 'Aucun.');

/* ───────── Scénario ───────── */
function scenarioView(g, { library }) {
  const spec = g.spec;
  const host = h('div');
  let tab = library ? 'resume' : (g.valid === false ? 'resume' : 'resume');
  const tabs = [['resume', 'file-text', 'Résumé'], ['schema', 'workflow', 'Schéma'], ['etapes', 'layers', 'Étapes & configuration'], ['connexions', 'key', 'Connexions'], ['test', 'flask-conical', 'Test'], ['doc', 'book-open', 'Documentation'], ['fichiers', 'file-json', 'Fichiers']];
  const body = h('div');
  const bar = h('div', { class: 'tabs', role: 'tablist' });
  function draw() {
    bar.replaceChildren(...tabs.filter(([id]) => g.valid !== false || id === 'resume' || id === 'etapes').map(([id, ic, l]) => h('button', { class: id === tab ? 'on' : '', role: 'tab', onclick: () => { tab = id; draw(); } }, icon(ic, 'sm'), l)));
    body.replaceChildren(panels[tab]());
  }
  const reload = async (fresh, redraw = true) => { Object.assign(g, fresh); header.replaceWith(header = makeHeader()); if (redraw) draw(); };

  /* — En-tête + actions — */
  const makeHeader = () => {
    const a = [];
    if (library) {
      a.push(asyncBtn(h('button', { class: 'btn primary' }, icon('plus'), 'Utiliser ce modèle (gratuit)'), async () => { const r = await post(`/library/${g.library.id}/use`); toast('Modèle ajouté à vos projets.', 'ok'); navigate(`/generation/${r.id}`); }));
    } else {
      a.push(h('button', { class: 'btn', onclick: () => modifyDialog(g, reload) }, icon('pencil'), 'Modifier'),
        asyncBtn(h('button', { class: 'btn' }, icon('hammer'), 'Corriger'), async () => { try { const r = await post(`/generations/${g.id}/fix`); await refreshMe(); toast(r.message || 'Terminé.', 'ok'); await reload(r); } catch (e) { toast(e.message, 'err'); } }),
        h('button', { class: 'btn', onclick: () => explainDialog(g) }, icon('lightbulb'), 'Expliquer'),
        h('button', { class: 'btn', onclick: () => { tab = 'test'; draw(); } }, icon('flask-conical'), 'Tester'),
        g.valid !== false ? h('button', { class: 'btn', onclick: () => { tab = 'fichiers'; draw(); } }, icon('download'), 'Télécharger') : null,
        h('button', { class: `btn ${g.saved ? '' : 'primary'}`, onclick: () => saveDialog(g, reload) }, icon('save'), g.saved ? 'Renommer' : 'Enregistrer'),
        h('a', { class: 'btn primary', href: '#/generer' }, icon('sparkles'), 'Générer'));
    }
    return h('div', { class: 'result-h' },
      h('div', { class: 'row sb' }, h('div', null, h('div', { class: 'row', style: 'margin-bottom:6px' }, statusBadge(g.status), g.platform ? h('span', { class: 'badge blue' }, PLATFORM_LABEL[g.platform]) : null, g.input && g.input.level ? h('span', { class: 'badge' }, LEVEL_LABEL[g.input.level]) : null, library ? h('span', { class: 'badge' }, g.library.category) : null), h('h1', null, g.title), h('p', { class: 'muted small' }, library ? 'Modèle de démonstration VeloraIA' : `Créé le ${fmtDate(g.createdAt)}${g.model ? ` · ${g.model}` : ''}`)),
        library ? null : h('button', { class: 'btn ghost sm danger', onclick: async () => { if (await confirmBox('Supprimer cet élément ?', 'Cette action est définitive.', 'Supprimer', 'danger')) { await del(`/generations/${g.id}`); toast('Supprimé.'); navigate('/historique'); } } }, icon('trash-2'), 'Supprimer')),
      h('div', { class: 'actions' }, a));
  };
  let header = makeHeader();

  const panels = {
    resume: () => h('div', { class: 'stack' },
      g.valid === false ? h('div', { class: 'alert err' }, icon('circle-alert'), h('div', null, h('b', null, 'La structure de ce scénario est invalide : aucun fichier n\'a été généré. '), 'Utilisez « Modifier » pour demander une correction précise, ou « Corriger ».', list(g.validation.errors))) : null,
      g.validation && g.validation.warnings.length ? h('div', { class: 'alert warn' }, icon('triangle-alert'), h('div', null, h('b', null, 'À savoir avant de continuer'), list(g.validation.warnings))) : null,
      g.summaryText ? h('div', { class: 'alert info' }, icon('info'), g.summaryText) : null,
      g.diagnostic && g.diagnostic.length ? diagnosticCard(g.diagnostic) : null,
      section('Résumé du besoin', h('p', null, spec.summary || '—'), g.input && g.input.need ? h('details', null, h('summary', { class: 'muted small' }, 'Votre demande d\'origine'), h('p', { class: 'small' }, g.input.need)) : null),
      h('div', { class: 'grid g2' },
        section('Plateforme recommandée', h('p', null, h('b', null, PLATFORM_LABEL[spec.platform]), spec.platform_reason ? ` — ${spec.platform_reason}` : '')),
        section('Architecture proposée', h('p', null, spec.architecture || '—'))),
      h('div', { class: 'grid g2' },
        section('Applications utilisées', h('div', { class: 'stack', style: 'gap:8px' }, spec.apps.length ? spec.apps.map((a) => h('div', null, h('b', null, a.name), h('span', { class: 'muted' }, ` — ${a.role}`))) : h('span', { class: 'muted' }, '—'))),
        section('Risques et limites', list(spec.risks))),
      spec.beginner_notes && spec.beginner_notes.length ? section('Conseils pour débutants', list(spec.beginner_notes)) : null,
      g.history && g.history.length ? section('Historique des modifications', list(g.history.map((x) => `${fmtDate(x.at)} — ${x.instruction}`))) : null),

    schema: () => h('div', { class: 'stack' }, h('div', { class: 'diagram', html: g.svg }), h('div', { class: 'row small muted' }, legend('#16C7C2', 'Déclencheur'), legend('#2563EB', 'Action'), legend('#7C3AED', 'Condition / validation'), legend('#0EA5E9', 'IA'))),

    etapes: () => section('Configuration de chaque étape', spec.steps.map((s, i) => {
      const k = (g.kinds || {})[s.kind] || { label: s.kind, icon: 'zap', category: 'action' };
      const params = Object.entries(s.params || {});
      const out = [...s.next.map((n) => n), ...s.on_true.map((n) => `Oui → ${n}`), ...s.on_false.map((n) => `Non → ${n}`)];
      return h('div', { class: 'step' }, h('div', { class: `step-n ${k.category}` }, icon(k.icon)),
        h('div', null, h('div', { class: 'row' }, h('h3', null, `${i + 1}. ${s.name}`), h('span', { class: 'badge' }, k.label)), s.explain ? h('p', { style: 'margin:6px 0 0' }, s.explain) : null,
          params.length ? h('dl', { class: 'kv' }, params.map(([key, v]) => [h('dt', null, key), h('dd', null, typeof v === 'object' ? JSON.stringify(v, null, 1) : String(v))])) : null,
          out.length ? h('p', { class: 'muted small', style: 'margin:8px 0 0' }, 'Ensuite : ', out.map((o) => (spec.steps.find((x) => x.id === o) || {}).name || o).join(' ; ')) : null));
    })),

    connexions: () => {
      const creds = [...spec.credentials];
      return h('div', { class: 'stack' },
        section('Identifiants à préparer', creds.length ? creds.map((c) => h('div', { class: 'check ok' }, icon('key'), h('div', null, h('b', null, c.app), ' — ', c.what, c.how ? h('div', { class: 'muted small' }, c.how) : null))) : h('p', { class: 'muted' }, 'Aucun identifiant spécifique.'),
          h('div', { class: 'alert info', style: 'margin-top:12px' }, icon('shield-check'), 'Ne collez jamais une clé API dans une étape : créez-la dans la section « Identifiants » de n8n ou « Connexions » de Make.')),
        g.n8n ? section('À connecter dans n8n', g.n8n.warnings.map((w) => checkRow('info', w))) : null,
        g.make ? section('À connecter dans Make', [...g.make.warnings, ...g.make.notes].map((w) => checkRow(/EXPÉRIMENTAL|aucun|pas de/i.test(w) ? 'warning' : 'info', w))) : null);
    },

    test: () => testPanel(g, reload),
    doc: () => h('div', { class: 'card' }, h('div', { class: 'row end', style: 'justify-content:flex-end;margin-bottom:8px' }, library ? null : dlLink(g.id, 'md', 'Télécharger (.md)', 'file-down'), h('button', { class: 'btn sm', onclick: () => copyText(g.doc) }, icon('copy'), 'Copier')), md(g.doc)),
    fichiers: () => filesPanel(g, library, reload),
  };

  host.append(header, bar, body);
  draw();
  return host;
}

const legend = (c, t) => h('span', { class: 'row', style: 'gap:6px' }, h('span', { style: `width:12px;height:12px;border-radius:4px;background:${c};display:inline-block` }), t);

/* — Fichiers : téléchargement + contrôle de structure + import n8n — */
function filesPanel(g, library, reload) {
  const errs = (c) => c.filter((f) => f.level === 'error'), warns = (c) => c.filter((f) => f.level === 'warning');
  const card = (ic, title, desc, checks, fmt, json, extra) => h('div', { class: 'card' },
    h('div', { class: 'file', style: 'border:0;padding:0' }, h('div', { class: 'ic-bg' }, icon(ic, 'lg')), h('div', null, h('h3', null, title), h('div', { class: 'muted small' }, desc), checks ? h('div', { style: 'margin-top:6px' }, errs(checks).length ? h('span', { class: 'badge err' }, `${errs(checks).length} erreur(s) de structure`) : h('span', { class: 'badge ok' }, 'Structure vérifiée'), ' ', warns(checks).length ? h('span', { class: 'badge warn' }, `${warns(checks).length} avertissement(s)`) : null) : null),
      h('div', { class: 'row' }, library ? null : dlLink(g.id, fmt, 'Télécharger'), h('button', { class: 'btn sm', onclick: () => copyText(JSON.stringify(json, null, 2)) }, icon('copy'), 'Copier'))),
    errs(checks || []).length ? h('div', { style: 'margin-top:10px' }, errs(checks).map((f) => checkRow('error', f.message))) : null,
    extra,
    h('details', { style: 'margin-top:10px' }, h('summary', { class: 'small muted' }, 'Aperçu du fichier'), h('pre', null, JSON.stringify(json, null, 2).slice(0, 6000) + (JSON.stringify(json).length > 6000 ? '\n… (tronqué)' : ''))));
  const n8nExtra = library ? null : (() => {
    const connected = state.user.n8n && state.user.n8n.connected;
    const btn = asyncBtn(h('button', { class: 'btn primary sm' }, icon('upload'), 'Envoyer dans mon n8n (inactif)'), async () => {
      if (!(await confirmBox('Créer ce workflow dans votre n8n ?', `Un nouveau workflow INACTIF sera créé dans ${state.user.n8n.url}. Il ne sera ni activé ni exécuté. Vous devrez connecter les identifiants, le tester, puis l'activer vous-même.`, 'Oui, créer (inactif)'))) return;
      try { const r = await post(`/generations/${g.id}/push-n8n`, { confirm: true }); toast(r.message, 'ok'); await reload(await get(`/generations/${g.id}`)); } catch (e) { toast(e.message, 'err'); }
    });
    return h('div', { class: 'alert info', style: 'margin-top:12px' }, icon('upload'), h('div', null, connected ? h('div', { class: 'stack', style: 'gap:8px' }, h('span', null, 'Votre n8n est connecté. L\'import crée le workflow ', h('b', null, 'inactif'), ' : rien ne s\'exécute.'), g.n8nPush ? h('span', { class: 'badge teal' }, `Déjà importé le ${fmtDate(g.n8nPush.at)}`) : null, btn) : h('span', null, 'Import manuel : n8n → Workflows → menu « ⋯ » → ', h('i', null, 'Import from file'), '. Ou ', h('a', { href: '#/parametres' }, 'connectez votre n8n'), ' pour l\'envoyer en un clic.')));
  })();
  return h('div', { class: 'stack' },
    h('div', { class: 'alert warn' }, icon('triangle-alert'), h('div', null, h('b', null, 'Ces fichiers n\'ont pas encore été testés dans n8n ou Make. '), 'Le contrôle de structure vérifie la cohérence du fichier, pas son bon fonctionnement. Importez, connectez vos identifiants, testez avec des données fictives, puis seulement activez.')),
    g.n8n ? card('file-json', 'Workflow n8n (.json)', 'Importable dans n8n · généré inactif', g.checks.n8n, 'n8n', g.n8n.workflow, n8nExtraWrap(n8nExtra)) : null,
    g.make ? card('file-json', 'Blueprint Make (.json) — expérimental', 'Make ne documente pas ce format : l\'import peut refuser certains champs. Le guide pas à pas fait foi.', g.checks.make, 'make', g.make.blueprint, null) : null,
    h('div', { class: 'grid g2' },
      h('div', { class: 'card file' }, h('div', { class: 'ic-bg' }, icon('book-open', 'lg')), h('div', null, h('h3', null, 'Documentation technique'), h('div', { class: 'muted small' }, 'Markdown')), library ? null : dlLink(g.id, 'md', 'Télécharger')),
      h('div', { class: 'card file' }, h('div', { class: 'ic-bg' }, icon('workflow', 'lg')), h('div', null, h('h3', null, 'Schéma du workflow'), h('div', { class: 'muted small' }, 'Image SVG')), library ? null : dlLink(g.id, 'svg', 'Télécharger'))),
    library ? null : h('div', { class: 'row' }, dlLink(g.id, 'spec', 'Exporter la spécification VELORA (.json)', 'file-json')));
}
const n8nExtraWrap = (x) => x;

/* — Test : vérifications réelles + marche à suivre — */
function testPanel(g, reload) {
  const out = h('div', { class: 'stack' });
  if (g.status.code === 'modele') { out.append(h('div', { class: 'alert info' }, icon('info'), 'Ajoutez ce modèle à vos projets pour lancer les vérifications et suivre votre test.')); return out; }
  const run = asyncBtn(h('button', { class: 'btn primary' }, icon('flask-conical'), 'Lancer les vérifications'), async () => {
    try { const r = await post(`/generations/${g.id}/test`); await reload(await get(`/generations/${g.id}`), false); show(r); } catch (e) { toast(e.message, 'err'); }
  });
  function show(r) {
    if (r.errors) { out.replaceChildren(h('div', { class: 'alert err' }, icon('circle-alert'), h('div', null, 'Structure invalide :', list(r.errors)))); return; }
    const all = [...r.checks.n8n.map((f) => ({ ...f, p: 'n8n' })), ...r.checks.make.map((f) => ({ ...f, p: 'Make' }))];
    out.replaceChildren(
      h('div', { class: 'alert info' }, icon('info'), r.disclaimer),
      section('Vérifications automatiques de structure', all.length ? all.map((f) => checkRow(f.level === 'info' ? 'info' : f.level, `[${f.p}] ${f.message}`)) : checkRow('ok', 'Aucun problème de structure détecté (n8n et Make).')),
      section('Procédure de test pas à pas', h('ol', { style: 'margin:0;padding-left:20px;display:grid;gap:6px' }, [...r.steps, ...r.universal].map((s) => h('li', null, s))),
        r.curl ? h('div', null, h('h3', { style: 'margin-top:16px' }, 'Envoyer des données de test au webhook'), h('pre', null, r.curl), h('button', { class: 'btn sm', onclick: () => copyText(r.curl) }, icon('copy'), 'Copier la commande'), h('p', { class: 'muted small' }, 'Remplacez VOTRE-N8N par l\'adresse de votre n8n. En mode test, cliquez d\'abord sur « Listen for test event » dans n8n.')) : null,
        r.sample ? h('div', null, h('h3', { style: 'margin-top:16px' }, 'Données d\'exemple'), h('pre', null, JSON.stringify(r.sample, null, 2))) : null),
      confirmCard());
  }
  const confirmCard = () => section('Résultat de votre test réel', h('p', { class: 'muted' }, 'Après avoir testé dans n8n ou Make avec des données fictives, indiquez le résultat. VELORA n\'affichera « testé » que sur votre confirmation.'),
    h('div', { class: 'row' },
      h('button', { class: 'btn accent', onclick: () => mark('ok') }, icon('circle-check'), 'J\'ai testé avec succès'),
      h('button', { class: 'btn danger', onclick: () => mark('echec') }, icon('x'), 'Le test a échoué')),
    g.test && g.test.at && ['teste_ok', 'teste_echec'].includes(g.test.status) ? h('p', { class: 'small muted', style: 'margin-top:10px' }, `Dernier résultat : ${g.test.status === 'teste_ok' ? 'réussi' : 'échoué'} le ${fmtDate(g.test.at)}${g.test.notes ? ` — « ${g.test.notes} »` : ''}`) : null);
  async function mark(result) {
    const notes = h('textarea', { placeholder: 'Facultatif : qu\'avez-vous constaté ?', style: 'min-height:80px' });
    modal({ title: result === 'ok' ? 'Confirmer le test réussi' : 'Signaler un test échoué', intro: result === 'ok' ? 'Vous confirmez avoir exécuté le scénario avec des données fictives et obtenu le résultat attendu.' : 'Le statut passera à « Test échoué ». Utilisez ensuite « Modifier » pour décrire le problème.', body: notes,
      actions: [{ label: 'Annuler' }, { label: 'Confirmer', class: 'primary', onclick: async () => { try { await reload(await post(`/generations/${g.id}/test-result`, { result, notes: notes.value })); toast('Statut mis à jour.', 'ok'); } catch (e) { toast(e.message, 'err'); } } }] });
  }
  out.append(h('div', { class: 'card' }, h('h2', null, 'Tester ce scénario'), h('p', { class: 'muted' }, 'Les vérifications contrôlent la cohérence des fichiers (gratuit, instantané). Le vrai test se fait ensuite dans n8n ou Make avec la marche à suivre ci-dessous.'), run));
  return out;
}

/* — Boîtes de dialogue — */
function modifyDialog(g, reload) {
  const t = h('textarea', { placeholder: 'Ex. : Ajoute une étape qui prévient mon associé par Slack quand le montant dépasse 1000 €.' });
  modal({ title: g.kind === 'agent' ? 'Modifier l\'agent' : 'Modifier le scénario', intro: `Décrivez le changement souhaité. Coût : 1 crédit IA. Votre version actuelle est conservée si la modification échoue.`, body: h('div', { class: 'field' }, t),
    actions: [{ label: 'Annuler' }, { label: 'Appliquer', class: 'primary', close: false, onclick: async (ev, { close }) => {
      if (t.value.trim().length < 5) { toast('Décrivez la modification.', 'err'); return false; }
      const b = ev.currentTarget; b.disabled = true; b.replaceChildren(h('span', { class: 'spinner' }), ' En cours…');
      try { const r = await post(`/generations/${g.id}/modify`, { instruction: t.value }); await refreshMe(); close(); toast('Scénario modifié.', 'ok'); await reload(r); }
      catch (e) { b.disabled = false; b.textContent = 'Appliquer'; toast(e.message + (e.data && e.data.details ? ' — ' + e.data.details.join(' ; ') : ''), 'err'); }
    } }] });
}
function explainDialog(g) {
  const q = h('input', { type: 'text', placeholder: 'Ex. : Pourquoi faut-il une condition ici ? (laisser vide = explication complète)' });
  const out = h('div');
  modal({ title: 'Expliquer à un débutant', intro: 'L\'IA vous explique ce scénario simplement. Coût : 1 crédit IA.', body: h('div', null, h('div', { class: 'field' }, q), out),
    actions: [{ label: 'Fermer' }, { label: 'Expliquer', class: 'primary', close: false, onclick: async (ev) => {
      const b = ev.currentTarget; b.disabled = true; b.replaceChildren(h('span', { class: 'spinner' }), ' En cours…');
      try { const r = await post(`/generations/${g.id}/explain`, { question: q.value }); await refreshMe(); out.replaceChildren(md(r.text)); } catch (e) { out.replaceChildren(h('div', { class: 'alert err' }, icon('circle-alert'), e.message)); }
      b.disabled = false; b.textContent = 'Expliquer';
    } }] });
}
function saveDialog(g, reload) {
  const n = h('input', { type: 'text', value: g.title, maxlength: 120 });
  modal({ title: g.saved ? 'Renommer le projet' : 'Enregistrer dans mes projets', body: h('div', { class: 'field' }, h('label', null, 'Nom du projet'), n),
    actions: [{ label: 'Annuler' }, { label: 'Enregistrer', class: 'primary', onclick: async () => { try { await reload(await post(`/generations/${g.id}/save`, { name: n.value })); toast('Projet enregistré.', 'ok'); } catch (e) { toast(e.message, 'err'); } } }] });
}

function diagnosticCard(diag) {
  return section('Diagnostic', diag.map((d) => h('div', { class: `check ${d.severity}` }, icon(d.severity === 'erreur' ? 'circle-alert' : d.severity === 'avertissement' ? 'triangle-alert' : 'lightbulb'),
    h('div', null, h('b', null, d.where ? `${d.where} — ` : ''), d.problem, d.explanation ? h('div', { class: 'muted small' }, d.explanation) : null, d.fix ? h('div', { class: 'small' }, h('b', null, 'Correction : '), d.fix) : null))));
}

/* ───────── Correction ───────── */
function correctionView(g) {
  const c = g.correction;
  const lv = (f) => (f.level === 'error' ? 'error' : f.level === 'warning' ? 'warning' : 'info');
  return h('div', { class: 'stack' },
    h('div', { class: 'result-h' }, h('div', null, h('span', { class: 'badge' }, 'Correcteur IA'), h('h1', { style: 'margin-top:8px' }, g.title), h('p', { class: 'muted small' }, `Créé le ${fmtDate(g.createdAt)}`)),
      h('div', { class: 'actions' }, c.hasCorrected ? dlLink(g.id, 'n8n', 'Télécharger la version corrigée') : null, dlLink(g.id, 'original', 'Fichier d\'origine', 'file-json'), h('a', { class: 'btn primary', href: '#/correcteur' }, icon('wrench'), 'Nouvelle analyse'))),
    c.summary ? h('div', { class: 'alert info' }, icon('info'), c.summary) : null,
    c.diagnostic && c.diagnostic.length ? diagnosticCard(c.diagnostic) : null,
    h('div', { class: 'grid g2' },
      section(`Contrôle automatique — fichier d'origine (${c.before.length})`, c.before.length ? c.before.map((f) => checkRow(lv(f), f.message)) : checkRow('ok', 'Aucun problème détecté.')),
      c.after ? section(`Version corrigée (${c.after.length})`, c.after.length ? c.after.map((f) => checkRow(lv(f), f.message)) : checkRow('ok', 'Aucun problème détecté.')) : section('Version corrigée', h('p', { class: 'muted' }, c.autoOnly ? 'Analyse automatique uniquement. Lancez « Analyse + correction IA » pour obtenir une version corrigée.' : 'Aucune version corrigée valide n\'a pu être produite.'))),
    c.diff ? section('Comparaison des deux versions', h('div', { class: 'stack', style: 'gap:6px' },
      c.diff.added.map((n) => h('div', { class: 'check ok' }, icon('plus'), h('span', null, h('b', null, 'Ajouté : '), n.name, h('span', { class: 'muted small' }, ` (${n.type})`)))),
      c.diff.removed.map((n) => h('div', { class: 'check error' }, icon('x'), h('span', null, h('b', null, 'Supprimé : '), n.name))),
      c.diff.modified.map((n) => h('div', { class: 'check warning' }, icon('pencil'), h('span', null, h('b', null, 'Modifié : '), n.name, h('span', { class: 'muted small' }, ` — ${n.changes.join(', ')}`)))),
      c.diff.connectionsChanged ? h('div', { class: 'check info' }, icon('git-branch'), 'Les connexions entre nœuds ont été modifiées.') : null,
      !c.diff.added.length && !c.diff.removed.length && !c.diff.modified.length && !c.diff.connectionsChanged ? h('p', { class: 'muted' }, 'Aucune différence.') : null),
      h('p', { class: 'muted small', style: 'margin-top:12px' }, 'Testez la version corrigée dans n8n avec des données fictives avant de remplacer votre workflow actuel.')) : null);
}

/* ───────── Agent IA ───────── */
function agentView(g) {
  const a = g.agent;
  return h('div', { class: 'stack' },
    h('div', { class: 'result-h' }, h('div', { class: 'row sb' }, h('div', null, h('div', { class: 'row', style: 'margin-bottom:6px' }, statusBadge(g.status), h('span', { class: 'badge blue' }, a.typeLabel)), h('h1', null, a.name), h('p', { class: 'muted' }, a.role)),
      h('button', { class: 'btn ghost sm danger', onclick: async () => { if (await confirmBox('Supprimer cet agent ?', 'Cette action est définitive.', 'Supprimer', 'danger')) { await del(`/generations/${g.id}`); navigate('/agents'); } } }, icon('trash-2'), 'Supprimer')),
      h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => modifyDialog(g, async () => location.reload()) }, icon('pencil'), 'Modifier'), dlLink(g.id, 'md', 'Fiche complète (.md)', 'file-down'), dlLink(g.id, 'json', 'Définition (.json)', 'file-json'), dlLink(g.id, 'prompt', 'Instructions (.txt)', 'file-text'), h('button', { class: 'btn', onclick: () => copyText(a.instructions) }, icon('copy'), 'Copier les instructions'), h('a', { class: 'btn primary', href: '#/agents' }, icon('bot'), 'Nouvel agent'))),
    h('div', { class: 'alert warn' }, icon('triangle-alert'), h('div', null, h('b', null, 'Fiche de conception, pas un agent en service. '), 'Cet agent n\'est connecté à aucun outil : testez-le d\'abord avec les cas de test ci-dessous, avec des données fictives, avant toute mise en service.')),
    section('Mission', h('p', null, a.mission)),
    section('Instructions de l\'agent (prompt système)', h('pre', null, a.instructions)),
    h('div', { class: 'grid g2' },
      section('Outils autorisés', a.tools.length ? a.tools.map((t) => h('div', { style: 'margin-bottom:10px' }, h('b', null, t.name), t.needs_approval ? h('span', { class: 'badge warn', style: 'margin-left:8px' }, 'validation requise') : null, h('div', { class: 'muted small' }, `${t.purpose}${t.permissions ? ` · ${t.permissions}` : ''}`))) : h('p', { class: 'muted' }, 'Aucun outil.')),
      section('Mémoire & base documentaire', h('p', null, h('b', null, 'Mémoire : '), `${a.memory.type}${a.memory.retention ? ` (${a.memory.retention})` : ''}`, a.memory.content ? h('span', { class: 'muted' }, ` — ${a.memory.content}`) : null), h('b', null, 'Sources :'), list(a.knowledge_base))),
    h('div', { class: 'grid g2' }, section('Règles de sécurité', list(a.safety_rules)), section('Limites d\'action', list(a.action_limits))),
    section('Processus de validation humaine', h('p', null, h('b', null, 'Obligatoire pour : '), a.human_validation.required_for.join(' ; ')), h('p', null, a.human_validation.process)),
    a.example_conversations.length ? section('Exemples de conversations', a.example_conversations.map((c) => h('div', { style: 'margin-bottom:12px' }, h('div', { class: 'small muted' }, 'Utilisateur'), h('p', { style: 'margin:0 0 4px' }, c.user), h('div', { class: 'small muted' }, 'Agent'), h('p', { style: 'margin:0' }, c.agent)))) : null,
    a.test_cases.length ? section('Cas de test avant mise en service', h('ol', { style: 'margin:0;padding-left:20px' }, a.test_cases.map((t) => h('li', null, t)))) : null);
}
