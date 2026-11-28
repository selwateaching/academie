import { h, $, icon, toast, ROLE_LABEL } from './ui.js';
import { get, post } from './api.js';

export const state = { user: null, llm: { configured: false } };
const app = $('#app');

export function navigate(path) { if (location.hash === '#' + path) route(); else location.hash = '#' + path; }
export async function refreshMe() { const r = await get('/me'); state.user = r.user; state.llm = r.llm; return r; }

const NAV = {
  admin: [['Pilotage', [['/', 'layout-dashboard', 'Tableau de bord'], ['/generer', 'sparkles', 'Générateur de scénarios'], ['/agents', 'bot', 'Agents IA'], ['/correcteur', 'wrench', 'Correcteur IA']]],
    ['Contenus', [['/bibliotheque', 'library', 'Bibliothèque'], ['/projets', 'folder', 'Projets enregistrés'], ['/historique', 'history', 'Historique des générations']]],
    ['Formation', [['/admin/formation', 'graduation-cap', 'Exercices & projets rendus']]],
    ['Administration', [['/admin/utilisateurs', 'users', 'Utilisateurs & crédits'], ['/admin/journal', 'activity', 'Journal & sauvegardes']]]],
  apprenant: [['Apprendre', [['/', 'layout-dashboard', 'Tableau de bord'], ['/generer', 'sparkles', 'Assistant IA'], ['/exercices', 'graduation-cap', 'Exercices'], ['/bibliotheque', 'library', 'Bibliothèque']]],
    ['Mon travail', [['/projets', 'folder', 'Mes projets'], ['/historique', 'history', 'Historique']]]],
  client: [['Automatiser', [['/', 'layout-dashboard', 'Tableau de bord'], ['/generer', 'sparkles', 'Générateur'], ['/agents', 'bot', 'Créateur d\'agents IA'], ['/correcteur', 'wrench', 'Correcteur IA']]],
    ['Mes contenus', [['/bibliotheque', 'library', 'Bibliothèque'], ['/projets', 'folder', 'Mes projets'], ['/historique', 'history', 'Historique'], ['/credits', 'coins', 'Abonnement & crédits']]]],
};

const ROUTES = [
  [/^\/$/, () => import('./pages/dashboard.js')],
  [/^\/generer$/, () => import('./pages/generator.js')],
  [/^\/generation\/([\w-]+)$/, () => import('./pages/result.js')],
  [/^\/bibliotheque$/, () => import('./pages/library.js')],
  [/^\/bibliotheque\/([\w-]+)$/, () => import('./pages/library.js').then((m) => ({ default: m.detail }))],
  [/^\/projets$/, () => import('./pages/projects.js').then((m) => ({ default: m.projects }))],
  [/^\/historique$/, () => import('./pages/projects.js').then((m) => ({ default: m.history }))],
  [/^\/agents$/, () => import('./pages/agents.js')],
  [/^\/correcteur$/, () => import('./pages/corrector.js')],
  [/^\/exercices$/, () => import('./pages/training.js').then((m) => ({ default: m.list }))],
  [/^\/exercices\/([\w-]+)$/, () => import('./pages/training.js').then((m) => ({ default: m.detail }))],
  [/^\/admin\/formation$/, () => import('./pages/training.js').then((m) => ({ default: m.admin })), ['admin']],
  [/^\/admin\/utilisateurs$/, () => import('./pages/admin.js').then((m) => ({ default: m.users })), ['admin']],
  [/^\/admin\/journal$/, () => import('./pages/admin.js').then((m) => ({ default: m.logs })), ['admin']],
  [/^\/parametres$/, () => import('./pages/settings.js')],
  [/^\/credits$/, () => import('./pages/settings.js').then((m) => ({ default: m.credits }))],
];

function logo() {
  return h('div', { class: 'logo' }, h('div', { class: 'logo-mark' }, 'V'), h('div', null, h('span', null, 'VELORA ', h('b', null, 'AI BUILDER')), h('small', null, 'PAR VELORAIA')));
}

function shell(content, path) {
  const u = state.user;
  const side = h('aside', { class: 'side', id: 'side' }, logo(),
    h('nav', { class: 'nav', 'aria-label': 'Navigation principale' }, (NAV[u.role] || []).map(([title, items]) => [h('div', { class: 'nav-h' }, title), items.map(([to, ic, label]) => h('a', { href: '#' + to, class: (to === '/' ? path === '/' : path === to || (to !== '/' && path.startsWith(to + '/'))) ? 'on' : '' , onclick: () => side.classList.remove('open') }, icon(ic), label))])),
    h('div', { class: 'side-foot' },
      u.role !== 'admin' ? h('div', { class: 'credit-pill' }, icon('coins'), h('span', null, h('b', null, u.credits), ' crédit', u.credits > 1 ? 's' : '', ' IA')) : null,
      h('div', { class: 'who' }, h('div', { class: 'avatar' }, (u.name || '?').trim().slice(0, 1).toUpperCase()), h('div', null, h('b', null, u.name), h('span', null, ROLE_LABEL[u.role]))),
      h('a', { class: 'btn ghost sm', href: '#/parametres', style: 'color:#CBD5E1;justify-content:flex-start' }, icon('settings'), 'Paramètres'),
      h('button', { class: 'btn ghost sm', style: 'color:#CBD5E1;justify-content:flex-start', onclick: async () => { await post('/logout'); state.user = null; route(); } }, icon('log-out'), 'Se déconnecter')));
  const top = h('div', { class: 'topbar' }, logo(), h('button', { class: 'btn sm', 'aria-label': 'Ouvrir le menu', onclick: () => side.classList.toggle('open') }, icon('menu')));
  return h('div', { class: 'shell' }, side, h('div', { class: 'main' }, top, h('main', { class: 'page fade', id: 'page' }, content)));
}

let token = 0;
async function route() {
  const my = ++token;
  const path = (location.hash.slice(1) || '/').split('?')[0];
  if (!state.user) {
    try { await refreshMe(); } catch (_) { /* non connecté */ }
  }
  if (!state.user) { const m = await import('./pages/auth.js'); app.replaceChildren(m.default()); return; }
  const hit = ROUTES.map(([re, load, roles]) => [path.match(re), load, roles]).find(([m]) => m);
  if (!hit) { app.replaceChildren(shell(h('div', { class: 'card' }, h('h2', null, 'Page introuvable'), h('a', { href: '#/' }, 'Retour au tableau de bord')), path)); return; }
  const [m, load, roles] = hit;
  if (roles && !roles.includes(state.user.role)) { navigate('/'); return; }
  const holder = h('div', { class: 'loading' }, h('span', { class: 'spinner' }), 'Chargement…');
  app.replaceChildren(shell(holder, path));
  try {
    const mod = await load();
    const node = await mod.default({ state, params: m.slice(1), navigate, refreshMe, rerender: route });
    if (my !== token) return;
    holder.replaceWith(node);
    window.scrollTo(0, 0);
  } catch (e) {
    if (my !== token) return;
    holder.replaceWith(h('div', { class: 'alert err' }, icon('circle-alert'), h('div', null, e.message || 'Erreur inattendue.')));
  }
}

window.addEventListener('hashchange', route);
window.addEventListener('velora:logout', () => { state.user = null; route(); });
fetch('/icons.svg').then((r) => r.text()).then((svg) => { const d = h('div', { html: svg, 'aria-hidden': 'true' }); document.body.prepend(d); }).finally(route);
