import { h, icon, fmtDate, statusBadge, emptyState, modal, toast, confirmBox } from '../ui.js';
import { get, post, del } from '../api.js';
import { state } from '../main.js';

const KIND = { scenario: 'Scénario', agent: 'Agent IA', correction: 'Correction' };

async function listPage({ saved, title, subtitle }) {
  const kindSel = h('select', { style: 'max-width:200px', 'aria-label': 'Filtrer par type' }, [['', 'Tous les types'], ['scenario', 'Scénarios'], ['agent', 'Agents IA'], ['correction', 'Corrections']].map(([v, l]) => h('option', { value: v }, l)));
  const q = h('input', { type: 'text', placeholder: 'Rechercher…', style: 'max-width:260px', 'aria-label': 'Rechercher' });
  const box = h('div', { class: 'card pad0' });
  const isLearner = state.user.role === 'apprenant';
  async function load() {
    const params = new URLSearchParams(); if (saved) params.set('saved', '1'); if (kindSel.value) params.set('kind', kindSel.value); if (q.value) params.set('q', q.value);
    const { items } = await get(`/generations?${params}`);
    box.replaceChildren(items.length ? h('div', { class: 'table-wrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Titre', 'Type', 'Statut', 'Date', ''].map((t) => h('th', null, t)))),
      h('tbody', null, items.map((g) => h('tr', { class: 'click', onclick: (e) => { if (!e.target.closest('button')) location.hash = `#/generation/${g.id}`; } },
        h('td', null, h('b', null, g.title), g.saved && !saved ? h('span', { class: 'badge', style: 'margin-left:8px' }, 'enregistré') : null),
        h('td', null, h('span', { class: 'badge' }, KIND[g.kind])), h('td', null, statusBadge(g.status)), h('td', { class: 'muted small' }, fmtDate(g.createdAt)),
        h('td', { class: 'right' }, isLearner && g.kind === 'scenario' && g.status.code !== 'invalide' ? h('button', { class: 'btn sm', onclick: () => submitDialog(g) }, icon('send'), 'Soumettre') : null)))))
    ) : emptyState(saved ? 'folder' : 'history', saved ? 'Aucun projet enregistré' : 'Aucune génération', saved ? 'Générez un scénario puis cliquez sur « Enregistrer ».' : 'Vos générations apparaîtront ici.', h('a', { class: 'btn primary', href: '#/generer' }, icon('sparkles'), 'Générer un scénario')));
  }
  kindSel.addEventListener('change', load); let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(load, 250); });
  await load();
  return h('div', { class: 'stack' }, h('div', { class: 'page-h' }, h('div', null, h('h1', null, title), h('p', null, subtitle)), h('div', { class: 'row' }, kindSel, q)), box);
}

export const projects = () => listPage({ saved: true, title: state.user.role === 'client' ? 'Ma bibliothèque personnelle' : 'Mes projets', subtitle: 'Les scénarios, agents et corrections que vous avez enregistrés.' });
export const history = () => listPage({ saved: false, title: 'Historique', subtitle: 'Toutes vos générations, enregistrées ou non.' });

async function submitDialog(g) {
  const { items } = await get('/training/exercises');
  const sel = h('select', null, h('option', { value: '' }, 'Projet libre (sans exercice)'), items.map((e) => h('option', { value: e.id }, e.title)));
  const note = h('textarea', { placeholder: 'Un message pour le formateur (facultatif)', style: 'min-height:90px' });
  modal({ title: 'Soumettre au formateur', intro: `Projet : « ${g.title} ». Le formateur verra le scénario tel qu'il est aujourd'hui.`, body: h('div', null, h('div', { class: 'field' }, h('label', null, 'Exercice concerné'), sel), h('div', { class: 'field' }, h('label', null, 'Message'), note)),
    actions: [{ label: 'Annuler' }, { label: 'Envoyer', class: 'primary', onclick: async () => { try { await post('/training/submissions', { exerciseId: sel.value || undefined, generationId: g.id, note: note.value }); toast('Projet envoyé au formateur.', 'ok'); } catch (e) { toast(e.message, 'err'); return false; } } }] });
}
