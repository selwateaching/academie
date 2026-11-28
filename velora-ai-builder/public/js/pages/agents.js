import { h, icon, toast, fmtDate, emptyState } from '../ui.js';
import { get, post } from '../api.js';
import { refreshMe } from '../main.js';

export default async function ({ state, navigate }) {
  const [{ types }, { items }] = await Promise.all([get('/agent-types'), get('/generations?kind=agent')]);
  const type = h('select', { id: 'type' }, types.map((t) => h('option', { value: t.id }, t.label)));
  const need = h('textarea', { id: 'need', maxlength: 4000, placeholder: 'Ex. : Un agent qui répond aux demandes de rendez-vous de mon cabinet, vérifie mes disponibilités et prépare une confirmation que je valide avant envoi.' });
  const out = h('div');
  const btn = h('button', { class: 'btn primary lg' }, icon('bot'), 'Créer mon agent');
  btn.addEventListener('click', async () => {
    out.replaceChildren();
    if (need.value.trim().length < 15) { out.replaceChildren(h('div', { class: 'alert err' }, icon('circle-alert'), 'Décrivez le rôle de l\'agent (15 caractères minimum).')); return; }
    btn.disabled = true; btn.replaceChildren(h('span', { class: 'spinner' }), ' Conception en cours…');
    out.replaceChildren(h('div', { class: 'alert info' }, h('span', { class: 'spinner' }), 'L\'IA conçoit la fiche de l\'agent (mission, instructions, outils, sécurité) : 20 à 60 secondes.'));
    try { const g = await post('/agents', { type: type.value, need: need.value }); await refreshMe(); toast('Agent créé.', 'ok'); navigate(`/generation/${g.id}`); }
    catch (e) { out.replaceChildren(h('div', { class: 'alert err', role: 'alert' }, icon('circle-alert'), e.message)); btn.disabled = false; btn.replaceChildren(icon('bot'), 'Créer mon agent'); }
  });
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Créateur d\'agents IA'), h('p', null, 'Nom, rôle, mission, instructions, outils, mémoire, règles de sécurité, limites et validation humaine : une fiche complète.'))),
    !state.llm.configured ? h('div', { class: 'alert warn' }, icon('triangle-alert'), 'L\'IA n\'est pas encore connectée sur ce serveur : la création d\'agents est indisponible pour le moment.') : null,
    h('div', { class: 'card' }, h('div', { class: 'field' }, h('label', { for: 'type' }, 'Type d\'agent'), type), h('div', { class: 'field' }, h('label', { for: 'need' }, 'Que doit faire cet agent ?'), need), out),
    h('div', { class: 'row sb' }, h('span', { class: 'muted small' }, state.user.role === 'admin' ? 'Illimité (administrateur).' : `Coût : 1 crédit IA. Solde : ${state.user.credits}.`), btn),
    h('div', { class: 'alert info' }, icon('shield-check'), 'Un socle de règles de sécurité est ajouté automatiquement à chaque agent (pas de secret, pas d\'action irréversible sans validation humaine, RGPD…).'),
    h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Mes agents')),
      items.length ? h('div', { class: 'table-wrap' }, h('table', null, h('tbody', null, items.map((g) => h('tr', { class: 'click', onclick: () => { location.hash = `#/generation/${g.id}`; } }, h('td', null, h('b', null, g.title)), h('td', { class: 'muted small right' }, fmtDate(g.createdAt))))))) : emptyState('bot', 'Aucun agent pour le moment')));
}
