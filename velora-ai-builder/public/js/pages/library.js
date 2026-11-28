import { h, icon, LEVEL_LABEL, PLATFORM_LABEL } from '../ui.js';
import { get } from '../api.js';
import { view } from './result.js';

export default async function () {
  const { items } = await get('/library');
  const cats = [...new Set(items.map((i) => i.category))];
  let cat = '';
  const grid = h('div', { class: 'grid g3' });
  const chips = h('div', { class: 'chips' });
  function draw() {
    chips.replaceChildren(...['', ...cats].map((c) => h('button', { class: `chip${c === cat ? ' on' : ''}`, style: c === cat ? 'background:var(--night);color:#fff;border-color:var(--night)' : '', onclick: () => { cat = c; draw(); } }, c || 'Tous')));
    grid.replaceChildren(...items.filter((i) => !cat || i.category === cat).map((i) => h('a', { href: `#/bibliotheque/${i.id}`, class: 'card lib-card', style: 'text-decoration:none' },
      h('div', { class: 'row sb' }, h('div', { class: 'ic-bg' }, icon(i.icon, 'lg')), h('span', { class: 'badge' }, LEVEL_LABEL[i.level])),
      h('h3', null, i.title), h('p', null, i.summary), h('div', { class: 'row small muted', style: 'margin-top:4px' }, h('span', { class: 'badge blue' }, PLATFORM_LABEL[i.platform]), `${i.steps} étapes`, h('span', null, i.category)))));
  }
  draw();
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Bibliothèque de scénarios'), h('p', null, 'Dix projets complets avec description, schéma, configuration et fichiers. Utilisation gratuite (aucun crédit IA).'))),
    chips, grid);
}

export async function detail({ params }) {
  const g = await get(`/library/${params[0]}`);
  return h('div', { class: 'stack' }, h('a', { href: '#/bibliotheque', class: 'small' }, '← Retour à la bibliothèque'), view(g, { library: true }));
}
