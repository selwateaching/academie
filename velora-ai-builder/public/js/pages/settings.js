import { h, icon, toast, ROLE_LABEL, asyncBtn, confirmBox } from '../ui.js';
import { put, patch, post, del, get } from '../api.js';
import { state, refreshMe } from '../main.js';

const section = (t, ...k) => h('div', { class: 'card' }, h('h2', null, t), ...k);

export default async function () {
  const u = state.user;
  const name = h('input', { type: 'text', value: u.name, maxlength: 80 });
  const cur = h('input', { type: 'password', autocomplete: 'current-password' }), nw = h('input', { type: 'password', autocomplete: 'new-password' });
  const url = h('input', { type: 'url', placeholder: 'https://n8n.mon-domaine.fr', value: (u.n8n && u.n8n.url) || '' });
  const key = h('input', { type: 'password', placeholder: u.n8n && u.n8n.connected ? '•••••••• (déjà enregistrée)' : 'Clé API n8n', autocomplete: 'off' });
  const run = (fn, ok) => async () => { try { await fn(); await refreshMe(); toast(ok, 'ok'); location.reload(); } catch (e) { toast(e.message, 'err'); } };
  return h('div', { class: 'stack', style: 'max-width:720px' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Paramètres'), h('p', null, `${u.email} · ${ROLE_LABEL[u.role]}`))),
    section('Profil', h('div', { class: 'field' }, h('label', null, 'Nom affiché'), name), asyncBtn(h('button', { class: 'btn primary' }, 'Enregistrer'), run(() => patch('/me', { name: name.value }), 'Profil mis à jour.'))),
    section('Mot de passe', h('div', { class: 'field' }, h('label', null, 'Mot de passe actuel'), cur), h('div', { class: 'field' }, h('label', null, 'Nouveau mot de passe'), nw, h('span', { class: 'hint' }, '10 caractères minimum.')), asyncBtn(h('button', { class: 'btn primary' }, 'Changer le mot de passe'), async () => { try { await post('/me/password', { current: cur.value, next: nw.value }); cur.value = nw.value = ''; toast('Mot de passe modifié.', 'ok'); } catch (e) { toast(e.message, 'err'); } })),
    section('Connexion à votre n8n (facultatif)',
      h('p', { class: 'muted' }, 'Permet d\'envoyer un workflow généré directement dans votre n8n, toujours en mode INACTIF et uniquement quand vous cliquez et confirmez. VELORA n\'active ni n\'exécute jamais rien.'),
      h('details', { style: 'margin-bottom:14px' }, h('summary', { class: 'small' }, 'Où trouver la clé API ?'), h('ol', { class: 'small muted' }, h('li', null, 'Ouvrez votre n8n → icône de votre profil → Paramètres.'), h('li', null, 'Section « n8n API » → « Create an API key ».'), h('li', null, 'Copiez la clé et collez-la ci-dessous. Elle est chiffrée et n\'est jamais réaffichée.'))),
      h('div', { class: 'field' }, h('label', null, 'Adresse de votre n8n'), url, h('span', { class: 'hint' }, 'En https:// obligatoire. Les adresses internes (localhost, réseau privé) sont refusées par sécurité.')),
      h('div', { class: 'field' }, h('label', null, 'Clé API n8n'), key),
      h('div', { class: 'row' }, asyncBtn(h('button', { class: 'btn primary' }, icon('link'), u.n8n && u.n8n.connected ? 'Mettre à jour' : 'Connecter'), run(() => put('/me/n8n', { url: url.value, apiKey: key.value }), 'n8n connecté.')),
        u.n8n && u.n8n.connected ? h('button', { class: 'btn danger', onclick: async () => { if (await confirmBox('Déconnecter n8n ?', 'La clé enregistrée sera supprimée.', 'Déconnecter', 'danger')) await run(() => del('/me/n8n'), 'n8n déconnecté.')(); } }, 'Déconnecter') : null)),
    u.role === 'admin' ? section('Connexion à l\'IA', state.llm.configured ? h('div', { class: 'alert ok' }, icon('circle-check'), `Connectée : ${state.llm.provider} · modèle ${state.llm.model}.`) : h('div', { class: 'alert warn' }, icon('triangle-alert'), 'Non connectée. Ajoutez ANTHROPIC_API_KEY ou OPENAI_API_KEY dans les variables d\'environnement du serveur (voir LISEZ-MOI.md), puis redémarrez.'), h('p', { class: 'muted small', style: 'margin-top:10px' }, 'Les clés restent sur le serveur : elles ne sont jamais envoyées au navigateur.')) : null);
}

export async function credits() {
  const u = state.user;
  return h('div', { class: 'stack', style: 'max-width:720px' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Abonnement & crédits'), h('p', null, 'Suivez votre consommation d\'IA.'))),
    h('div', { class: 'card stat' }, h('div', { class: 'ic-bg t' }, icon('coins')), h('div', { class: 'v' }, u.credits), h('div', { class: 'l' }, 'crédits IA restants')),
    section('Comment ça marche ?', h('ul', { style: 'margin:0;padding-left:20px;display:grid;gap:6px' }, h('li', null, 'Générer, modifier, corriger, expliquer, créer un agent : ', h('b', null, '1 crédit'), ' par action.'), h('li', null, 'Bibliothèque, vérifications de structure, analyse automatique, téléchargements et exports : ', h('b', null, 'gratuits'), '.'), h('li', null, 'Si une génération échoue ou produit un résultat invalide, le crédit est ', h('b', null, 'remboursé automatiquement'), '.'))),
    section('Obtenir davantage de crédits', h('p', null, 'Les abonnements et recharges sont gérés par VeloraIA.'), h('a', { class: 'btn primary', href: 'https://www.veloraia.fr', target: '_blank', rel: 'noopener' }, icon('globe'), 'Contacter VeloraIA')));
}
