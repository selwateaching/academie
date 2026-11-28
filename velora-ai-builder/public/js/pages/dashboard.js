import { h, icon, fmtDate, ROLE_LABEL, emptyState } from '../ui.js';
import { get } from '../api.js';

const KIND = { scenario: 'Scénario', agent: 'Agent IA', correction: 'Correction' };

export default async function ({ state }) {
  const d = await get('/dashboard');
  const u = state.user;
  const stat = (ic, v, l, cls = '') => h('div', { class: 'card stat' }, h('div', { class: `ic-bg ${cls}` }, icon(ic)), h('div', { class: 'v' }, v), h('div', { class: 'l' }, l));
  const alerts = [];
  if (!d.llm.configured) alerts.push(h('div', { class: 'alert warn' }, icon('triangle-alert'), h('div', null, h('b', null, 'L\'IA n\'est pas encore connectée. '), u.role === 'admin' ? 'Ajoutez ANTHROPIC_API_KEY ou OPENAI_API_KEY dans les variables d\'environnement du serveur (guide dans le fichier LISEZ-MOI.md). En attendant, la bibliothèque et les exports fonctionnent.' : 'La génération par IA sera disponible dès que VeloraIA aura finalisé la connexion. La bibliothèque reste utilisable.')));
  if (u.role !== 'admin' && d.credits <= 2) alerts.push(h('div', { class: 'alert info' }, icon('coins'), h('div', null, `Il vous reste ${d.credits} crédit${d.credits > 1 ? 's' : ''} IA. Contactez VeloraIA pour en obtenir davantage.`)));

  const stats = [];
  if (u.role === 'admin') {
    const a = d.admin;
    stats.push(stat('users', a.users.total, `utilisateurs (${a.users.client} clients · ${a.users.apprenant} apprenants)`), stat('sparkles', a.generations.total, `générations (${a.generations.scenario} scénarios · ${a.generations.agent} agents)`, 't'), stat('coins', a.creditsSpent, 'crédits IA consommés'), stat('clipboard-check', a.pendingSubmissions, 'projets rendus à corriger', 't'));
  } else {
    stats.push(stat('coins', d.credits, 'crédits IA restants'), stat('sparkles', d.generations, 'générations réalisées', 't'), stat('folder', d.saved, 'projets enregistrés'));
    if (d.training) stats.push(stat('graduation-cap', `${d.training.submitted}/${d.training.total}`, 'exercices rendus', 't'));
  }

  const actions = h('div', { class: 'grid g3' },
    [['sparkles', 'Générer un scénario', 'Décrivez votre besoin en français.', '/generer'], ['library', 'Explorer la bibliothèque', '10 scénarios prêts à étudier et importer.', '/bibliotheque'],
      u.role === 'apprenant' ? ['graduation-cap', 'Faire un exercice', 'Entraînez-vous pas à pas.', '/exercices'] : ['bot', 'Créer un agent IA', 'Commercial, RH, service client…', '/agents']]
      .map(([i, t, s, to]) => h('a', { href: '#' + to, class: 'card lib-card', style: 'text-decoration:none' }, h('div', { class: 'ic-bg' }, icon(i, 'lg')), h('h3', null, t), h('p', null, s))));

  let chart = null;
  if (d.admin) {
    const max = Math.max(1, ...d.admin.perDay.map((x) => x.count));
    chart = h('div', { class: 'card' }, h('h2', null, 'Activité des 14 derniers jours'), h('div', { class: 'bars', role: 'img', 'aria-label': 'Générations par jour' }, d.admin.perDay.map((x) => h('div', { title: `${x.day} : ${x.count}`, style: `height:${Math.max(3, (x.count / max) * 100)}%` }))), h('div', { class: 'bars-l' }, d.admin.perDay.map((x) => h('span', null, x.day.slice(8)))));
  }

  const recent = h('div', { class: 'card pad0' }, h('div', { class: 'row sb', style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Activité récente'), h('a', { href: '#/historique', class: 'small' }, 'Tout voir')),
    d.recent.length ? h('div', { class: 'table-wrap' }, h('table', null, h('tbody', null, d.recent.map((g) => h('tr', { class: 'click', onclick: () => { location.hash = `#/generation/${g.id}`; } }, h('td', null, h('b', null, g.title)), h('td', null, h('span', { class: 'badge' }, KIND[g.kind] || g.kind)), h('td', { class: 'muted small right' }, fmtDate(g.createdAt))))))) : emptyState('sparkles', 'Rien pour le moment', 'Vos générations apparaîtront ici.'));

  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, `Bonjour ${u.name.split(' ')[0]}`), h('p', null, `Espace ${ROLE_LABEL[u.role].toLowerCase()} · VELORA AI BUILDER`))),
    ...alerts, h('div', { class: `grid ${stats.length === 4 ? 'g4' : 'g3'}` }, stats), actions, chart, recent);
}
