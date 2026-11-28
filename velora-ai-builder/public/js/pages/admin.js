import { h, icon, modal, toast, fmtDate, fmtDay, copyText, ROLE_LABEL, emptyState, confirmBox } from '../ui.js';
import { get, post, patch, del } from '../api.js';
import { state } from '../main.js';

const section = (t, ...k) => h('div', { class: 'card' }, h('h2', null, t), ...k);

export async function users() {
  const [{ items }, inv] = await Promise.all([get('/admin/users'), get('/admin/invites')]);
  const reload = () => location.reload();
  const act = async (fn, ok) => { try { await fn(); toast(ok, 'ok'); reload(); } catch (e) { toast(e.message, 'err'); } };

  const role = h('select', null, [['apprenant', 'Apprenant (participant à une formation)'], ['client', 'Client']].map(([v, l]) => h('option', { value: v }, l)));
  const credits = h('input', { type: 'number', min: 0, max: 10000, value: 30 });
  const uses = h('input', { type: 'number', min: 1, max: 500, value: 1 });
  const days = h('input', { type: 'number', min: 1, max: 365, value: 30 });
  const label = h('input', { type: 'text', maxlength: 80, placeholder: 'Ex. : Session mars – groupe A' });

  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Utilisateurs & crédits'), h('p', null, 'Gérez les comptes, les rôles, les crédits IA et les invitations.'))),
    h('div', { class: 'card pad0' }, h('div', { class: 'table-wrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Utilisateur', 'Rôle', 'Crédits', 'Générations', 'Statut', 'Actions'].map((t) => h('th', null, t)))),
      h('tbody', null, items.map((u) => {
        const me = u.id === state.user.id;
        const sel = h('select', { style: 'width:auto', disabled: me, 'aria-label': `Rôle de ${u.name}`, onchange: () => act(() => patch(`/admin/users/${u.id}`, { role: sel.value }), 'Rôle mis à jour.') }, ['admin', 'client', 'apprenant'].map((r) => h('option', { value: r, selected: r === u.role }, ROLE_LABEL[r])));
        return h('tr', null, h('td', null, h('b', null, u.name), h('div', { class: 'muted small' }, u.email)), h('td', null, sel),
          h('td', null, u.role === 'admin' ? h('span', { class: 'muted' }, '∞') : h('div', { class: 'row', style: 'gap:6px' }, h('b', null, u.credits), h('button', { class: 'btn sm', onclick: () => creditDialog(u, reload) }, icon('coins'), 'Ajuster'))),
          h('td', null, u.generations), h('td', null, h('span', { class: `badge ${u.active ? 'ok' : 'err'}` }, u.active ? 'Actif' : 'Désactivé')),
          h('td', null, h('div', { class: 'row', style: 'gap:6px' },
            h('button', { class: 'btn sm', disabled: me, onclick: () => act(() => patch(`/admin/users/${u.id}`, { active: !u.active }), u.active ? 'Compte désactivé.' : 'Compte réactivé.') }, u.active ? 'Désactiver' : 'Réactiver'),
            h('button', { class: 'btn sm', onclick: async () => { if (!(await confirmBox(`Réinitialiser le mot de passe de ${u.name} ?`, 'Un mot de passe provisoire sera affiché une seule fois. Ses sessions seront fermées.', 'Réinitialiser'))) return; const r = await post(`/admin/users/${u.id}/reset-password`); modal({ title: 'Mot de passe provisoire', intro: 'Transmettez-le à la personne par un canal sûr. Il ne sera plus affiché.', body: h('pre', null, r.temporaryPassword), actions: [{ label: 'Copier', onclick: () => { copyText(r.temporaryPassword); return false; }, close: false }, { label: 'Fermer', class: 'primary' }] }); } }, icon('key'))))); })))),
    ),
    section('Inviter des apprenants ou des clients', h('p', { class: 'muted' }, 'Créez un code à usage limité. La personne le saisit à l\'inscription et reçoit le rôle et les crédits prévus.'),
      h('div', { class: 'grid g2' }, h('div', { class: 'field' }, h('label', null, 'Rôle'), role), h('div', { class: 'field' }, h('label', null, 'Crédits IA offerts'), credits), h('div', { class: 'field' }, h('label', null, 'Nombre d\'utilisations'), uses), h('div', { class: 'field' }, h('label', null, 'Validité (jours)'), days), h('div', { class: 'field', style: 'grid-column:1/-1' }, h('label', null, 'Libellé (facultatif)'), label)),
      h('button', { class: 'btn primary', onclick: () => act(() => post('/admin/invites', { role: role.value, credits: credits.value, uses: uses.value, days: days.value, label: label.value }), 'Code créé.') }, icon('ticket'), 'Créer un code d\'invitation')),
    h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Codes d\'invitation')),
      inv.items.length ? h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, ['Code', 'Rôle', 'Crédits', 'Utilisations restantes', 'Expire', ''].map((t) => h('th', null, t)))), h('tbody', null, inv.items.map((i) => h('tr', null,
        h('td', null, h('code', null, i.code), i.label ? h('div', { class: 'muted small' }, i.label) : null), h('td', null, ROLE_LABEL[i.role]), h('td', null, i.credits), h('td', null, `${i.uses_left} / ${i.uses_total}`), h('td', { class: 'small muted' }, fmtDay(new Date(i.expires).toISOString())),
        h('td', { class: 'right' }, h('button', { class: 'btn sm', onclick: () => copyText(i.code) }, icon('copy'), 'Copier'), ' ', h('button', { class: 'btn sm danger', 'aria-label': 'Supprimer', onclick: () => act(() => del(`/admin/invites/${i.id}`), 'Code supprimé.') }, icon('trash-2')))))))) : emptyState('ticket', 'Aucun code')));
}

function creditDialog(u, reload) {
  const n = h('input', { type: 'number', value: 10, step: 1 });
  modal({ title: `Crédits de ${u.name}`, intro: `Solde actuel : ${u.credits}. Saisissez un nombre positif pour ajouter, négatif pour retirer.`, body: h('div', { class: 'field' }, n),
    actions: [{ label: 'Annuler' }, { label: 'Appliquer', class: 'primary', onclick: async () => { try { await patch(`/admin/users/${u.id}`, { addCredits: n.value }); toast('Crédits mis à jour.', 'ok'); reload(); } catch (e) { toast(e.message, 'err'); return false; } } }] });
}

export async function logs() {
  const [{ items }, b] = await Promise.all([get('/admin/logs'), get('/admin/backups')]);
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Journal & sauvegardes'), h('p', null, 'Traçabilité des actions et copies de sécurité des données.'))),
    section('Sauvegardes', h('p', { class: 'muted' }, 'Une sauvegarde automatique est faite chaque jour (20 conservées). Attention : sur Render, le disque n\'est durable que si vous avez ajouté un « Disk » (voir LISEZ-MOI.md).'),
      h('div', { class: 'row' }, h('button', { class: 'btn primary', onclick: async () => { const r = await post('/admin/backups'); toast(`Sauvegarde créée : ${r.name}`, 'ok'); location.reload(); } }, icon('save'), 'Sauvegarder maintenant'), h('span', { class: 'muted small' }, b.items.length ? `Dernière : ${b.items[0]}` : 'Aucune sauvegarde')),
      b.items.length ? h('details', { style: 'margin-top:10px' }, h('summary', { class: 'small muted' }, `${b.items.length} sauvegarde(s)`), h('ul', { class: 'small' }, b.items.map((x) => h('li', null, x)))) : null),
    h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Journal d\'activité (200 dernières lignes)')),
      h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, ['Date', 'Utilisateur', 'Action', 'Détail'].map((t) => h('th', null, t)))), h('tbody', null, items.map((l) => h('tr', null, h('td', { class: 'small muted', style: 'white-space:nowrap' }, fmtDate(l.at)), h('td', { class: 'small' }, l.user), h('td', null, h('span', { class: `badge ${l.action === 'error' || l.action === 'login-failed' ? 'err' : ''}` }, l.action)), h('td', { class: 'small muted' }, JSON.stringify(l.detail).slice(0, 140)))))))));
}
