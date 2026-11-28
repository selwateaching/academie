import { h, icon, toast } from '../ui.js';
import { post } from '../api.js';

const EXAMPLES = [
  'Quand un client remplit le formulaire de mon site, je veux enregistrer sa demande dans Google Sheets et lui envoyer un e-mail de confirmation.',
  'Chaque lundi à 8h, je veux recevoir par e-mail la liste des factures impayées de plus de 30 jours.',
  'Quand je reçois un e-mail contenant « urgent », je veux être alerté sur Slack et noter le message dans un tableau.',
];

const seg = (name, opts, def) => h('div', { class: 'seg', role: 'radiogroup' }, opts.map(([v, l]) => h('label', null, h('input', { type: 'radio', name, value: v, checked: v === def }), h('span', null, l))));
const val = (root, name) => root.querySelector(`input[name=${name}]:checked`).value;

export default async function ({ state, navigate }) {
  const need = h('textarea', { id: 'need', maxlength: 4000, placeholder: 'Ex. : Quand quelqu\'un me demande un devis sur mon site, je veux enregistrer la demande, préparer une réponse et la valider avant l\'envoi.' });
  const goal = h('select', { id: 'goal' }, [['complet', 'Un scénario complet prêt à importer'], ['securise', 'Une version sécurisée (validation humaine)'], ['tutoriel', 'Un tutoriel pas à pas pour apprendre'], ['architecture', 'Une architecture / schéma d\'abord']].map(([v, l]) => h('option', { value: v }, l)));
  const out = h('div');
  const form = h('div', { class: 'card' },
    h('div', { class: 'field' }, h('label', { for: 'need' }, '1. Décrivez votre besoin'), need,
      h('div', { class: 'chips' }, EXAMPLES.map((e, i) => h('button', { type: 'button', class: 'chip', onclick: () => { need.value = e; need.focus(); } }, `Exemple ${i + 1}`)))),
    h('div', { class: 'grid g2' },
      h('div', { class: 'field' }, h('label', null, '2. Plateforme'), seg('platform', [['make', 'Make'], ['n8n', 'n8n'], ['both', 'Les deux']], 'both'), h('span', { class: 'hint' }, 'Pas de préférence ? Gardez « Les deux » : VELORA recommande la plus adaptée.')),
      h('div', { class: 'field' }, h('label', null, '3. Votre niveau'), seg('level', [['debutant', 'Débutant'], ['intermediaire', 'Intermédiaire'], ['avance', 'Avancé']], 'debutant'), h('span', { class: 'hint' }, 'Adapte la complexité et la quantité d\'explications.'))),
    h('div', { class: 'field' }, h('label', { for: 'goal' }, '4. Résultat souhaité'), goal),
    out);
  const btn = h('button', { class: 'btn primary lg' }, icon('sparkles'), 'Générer mon scénario');
  btn.addEventListener('click', async () => {
    out.replaceChildren();
    if (need.value.trim().length < 15) { out.replaceChildren(h('div', { class: 'alert err' }, icon('circle-alert'), 'Décrivez votre besoin en une ou deux phrases (15 caractères minimum).')); need.focus(); return; }
    btn.disabled = true; btn.replaceChildren(h('span', { class: 'spinner' }), ' L\'IA conçoit votre scénario…');
    out.replaceChildren(h('div', { class: 'alert info' }, h('span', { class: 'spinner' }), 'Analyse du besoin, choix de la plateforme, conception du workflow et contrôle de la structure : comptez 20 à 60 secondes. Ne fermez pas la page.'));
    try {
      const g = await post('/generations', { need: need.value, platform: val(form, 'platform'), level: val(form, 'level'), goal: goal.value });
      const me = await (await import('../main.js')).refreshMe();
      if (g.valid === false) toast('Le scénario produit contient des erreurs : consultez-les et utilisez « Modifier ».', 'err'); else toast('Scénario généré. Relisez-le puis testez-le avant toute activation.', 'ok');
      navigate(`/generation/${g.id}`);
    } catch (e) {
      out.replaceChildren(h('div', { class: 'alert err', role: 'alert' }, icon('circle-alert'), h('div', null, e.message, e.data && e.data.details ? h('ul', null, e.data.details.map((d) => h('li', null, d))) : null)));
      btn.disabled = false; btn.replaceChildren(icon('sparkles'), 'Générer mon scénario');
    }
  });
  const notice = !state.llm.configured ? h('div', { class: 'alert warn' }, icon('triangle-alert'), h('div', null, h('b', null, 'L\'IA n\'est pas encore connectée sur ce serveur. '), 'La génération est indisponible tant que l\'administrateur n\'a pas renseigné une clé API. Vous pouvez déjà explorer la ', h('a', { href: '#/bibliotheque' }, 'bibliothèque'), '.')) : null;
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, state.user.role === 'apprenant' ? 'Assistant IA' : 'Générateur de scénarios'), h('p', null, 'Expliquez simplement ce que vous voulez automatiser : VELORA s\'occupe du reste.'))),
    notice, form,
    h('div', { class: 'row sb' }, h('span', { class: 'muted small' }, state.user.role === 'admin' ? 'Administrateur : génération illimitée.' : `Coût : 1 crédit IA (remboursé si la génération échoue). Solde : ${state.user.credits}.`), btn),
    h('div', { class: 'alert info' }, icon('shield-check'), h('div', null, h('b', null, 'Sécurité : '), 'rien n\'est activé, envoyé ou exécuté automatiquement. Vous testez d\'abord avec des données fictives, puis vous décidez d\'activer.')));
}
