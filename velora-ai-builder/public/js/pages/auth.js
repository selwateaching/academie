import { h, icon, asyncBtn, toast } from '../ui.js';
import { post } from '../api.js';
import { state } from '../main.js';

export default function () {
  let mode = 'login';
  const msg = h('div');
  const card = h('div', { class: 'auth-card' });
  function draw() {
    const email = h('input', { type: 'email', id: 'email', autocomplete: 'email', required: true });
    const pw = h('input', { type: 'password', id: 'pw', autocomplete: mode === 'login' ? 'current-password' : 'new-password', required: true, minlength: mode === 'login' ? 1 : 10 });
    const name = h('input', { type: 'text', id: 'name', autocomplete: 'name', maxlength: 80 });
    const code = h('input', { type: 'text', id: 'code', placeholder: 'ex. APP-1A2B3C4D', autocapitalize: 'characters' });
    const submit = h('button', { class: 'btn primary lg', style: 'width:100%', type: 'submit' }, mode === 'login' ? 'Se connecter' : 'Créer mon compte');
    const form = h('form', { onsubmit: async (e) => {
      e.preventDefault(); msg.replaceChildren(); submit.disabled = true;
      try {
        const r = mode === 'login' ? await post('/login', { email: email.value, password: pw.value }) : await post('/register', { email: email.value, password: pw.value, name: name.value, code: code.value.trim() || undefined });
        state.user = r.user; state.llm = r.llm; location.hash = '#/'; window.dispatchEvent(new HashChangeEvent('hashchange'));
      } catch (err) { msg.replaceChildren(h('div', { class: 'alert err', role: 'alert' }, icon('circle-alert'), err.message)); submit.disabled = false; }
    } },
      mode === 'register' ? h('div', { class: 'field' }, h('label', { for: 'name' }, 'Votre nom'), name) : null,
      h('div', { class: 'field' }, h('label', { for: 'email' }, 'Adresse e-mail'), email),
      h('div', { class: 'field' }, h('label', { for: 'pw' }, 'Mot de passe'), pw, mode === 'register' ? h('span', { class: 'hint' }, '10 caractères minimum. Une phrase facile à retenir est idéale.') : null),
      mode === 'register' ? h('div', { class: 'field' }, h('label', { for: 'code' }, 'Code d\'invitation (facultatif)'), code, h('span', { class: 'hint' }, 'Les participants aux formations reçoivent un code de VeloraIA.')) : null,
      msg, submit);
    card.replaceChildren(
      h('h2', null, mode === 'login' ? 'Bon retour 👋' : 'Créer votre espace'),
      h('p', { class: 'muted' }, mode === 'login' ? 'Connectez-vous pour accéder à votre espace.' : 'Quelques secondes suffisent.'),
      h('div', { class: 'tabs-s', role: 'tablist' }, ['login', 'register'].map((m) => h('button', { type: 'button', class: m === mode ? 'on' : '', role: 'tab', onclick: () => { mode = m; msg.replaceChildren(); draw(); } }, m === 'login' ? 'Connexion' : 'Inscription'))),
      form);
  }
  draw();
  return h('div', { class: 'auth' },
    h('section', { class: 'auth-brand' },
      h('div', { class: 'logo' }, h('div', { class: 'logo-mark' }, 'V'), h('div', null, h('span', null, 'VELORA ', h('b', null, 'AI BUILDER')), h('small', null, 'PAR VELORAIA'))),
      h('div', null, h('h1', null, 'L\'intelligence artificielle qui conçoit vos automatisations et vos agents IA.'),
        h('p', null, 'Décrivez ce que vous voulez automatiser. VELORA conçoit le scénario Make ou n8n, le schéma, les fichiers à importer et la documentation.'),
        h('ul', { class: 'auth-points' },
          [['workflow', 'Scénarios Make et n8n générés à partir d\'une simple phrase'], ['shield-check', 'Rien n\'est activé ni envoyé sans votre validation explicite'], ['graduation-cap', 'Pensé pour les débutants : chaque étape est expliquée']].map(([i, t]) => h('li', null, icon(i), t)))),
      h('div', { class: 'small', style: 'color:#64748B' }, '© VeloraIA · ', h('a', { href: 'https://www.veloraia.fr', target: '_blank', rel: 'noopener', style: 'color:#94A3B8' }, 'www.veloraia.fr'))),
    h('section', { class: 'auth-form-wrap' }, card));
}
