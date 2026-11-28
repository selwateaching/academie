// Outils d'interface : construction DOM sûre (jamais d'HTML venant de l'utilisateur), icônes, modales, Markdown.
export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v == null) continue;
    if (k === 'class') el.className = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // réservé aux contenus générés et échappés par NOTRE serveur
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
export const $ = (sel, root = document) => root.querySelector(sel);

export function icon(name, cls = '') {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('class', `ic ${cls}`.trim()); s.setAttribute('aria-hidden', 'true');
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', `#i-${name}`); s.append(u); return s;
}

export function toast(msg, type = '') {
  const t = h('div', { class: `toast ${type}` }, icon(type === 'err' ? 'circle-alert' : type === 'ok' ? 'circle-check' : 'info'), h('span', null, msg));
  $('#toasts').append(t); setTimeout(() => t.remove(), type === 'err' ? 7000 : 4000);
}

/** Fenêtre modale. body = élément ; renvoie { close }. */
export function modal({ title, intro, body, actions = [] }) {
  const prev = document.activeElement;
  const close = () => { ov.remove(); document.removeEventListener('keydown', esc); if (prev && prev.focus) prev.focus(); };
  const esc = (e) => { if (e.key === 'Escape') close(); };
  const ov = h('div', { class: 'overlay', role: 'dialog', 'aria-modal': 'true', onclick: (e) => { if (e.target === ov) close(); } },
    h('div', { class: 'modal' }, h('h2', null, title), intro ? h('p', { class: 'muted' }, intro) : null, body || null,
      h('div', { class: 'row end' }, actions.map((a) => h('button', { class: `btn ${a.class || ''}`, onclick: async (ev) => { const r = a.onclick ? await a.onclick(ev, { close }) : null; if (a.close !== false && r !== false) close(); } }, a.label)))));
  document.body.append(ov); document.addEventListener('keydown', esc);
  const f = ov.querySelector('textarea,input,select,button.primary'); if (f) f.focus();
  return { close };
}
export const confirmBox = (title, intro, label = 'Confirmer', cls = 'primary') => new Promise((res) => {
  let done = false; const m = modal({ title, intro, actions: [{ label: 'Annuler', onclick: () => { done = true; res(false); } }, { label, class: cls, onclick: () => { done = true; res(true); } }] });
  void m; void done;
});

/** Bouton qui affiche un spinner pendant une action asynchrone. */
export function asyncBtn(btn, fn) {
  btn.addEventListener('click', async () => {
    if (btn.disabled) return; const html = [...btn.childNodes]; btn.disabled = true; btn.replaceChildren(h('span', { class: 'spinner' }), ' En cours…');
    try { await fn(); } finally { btn.disabled = false; btn.replaceChildren(...html); }
  });
  return btn;
}

/** Mini-rendu Markdown : le texte est ÉCHAPPÉ d'abord, donc aucune injection HTML possible. */
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:]|$)/g, '$1<em>$2</em>').replace(/(^|[\s(])\*([^*]+)\*(?=[\s).,;:]|$)/g, '$1<em>$2</em>');
export function md(src) {
  const out = []; let list = null, code = null, para = [];
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (const line of String(src || '').split('\n')) {
    if (code !== null) { if (line.startsWith('```')) { out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`); code = null; } else code.push(line); continue; }
    if (line.startsWith('```')) { flushP(); flushL(); code = []; continue; }
    let m;
    if ((m = line.match(/^(#{1,3})\s+(.*)/))) { flushP(); flushL(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); }
    else if ((m = line.match(/^\s*[-*]\s+(.*)/))) { flushP(); if (list !== 'ul') { flushL(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^\s*\d+\.\s+(.*)/))) { flushP(); if (list !== 'ol') { flushL(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^>\s?(.*)/))) { flushP(); flushL(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); }
    else if (!line.trim()) { flushP(); flushL(); }
    else { flushL(); para.push(line.trim()); }
  }
  flushP(); flushL(); if (code !== null) out.push(`<pre><code>${esc(code.join('\n'))}</code></pre>`);
  return h('div', { class: 'md', html: out.join('\n') });
}

export const fmtDate = (iso) => iso ? new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
export const fmtDay = (iso) => iso ? new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '';
export const ROLE_LABEL = { admin: 'Administrateur', apprenant: 'Apprenant', client: 'Client' };
export const LEVEL_LABEL = { debutant: 'Débutant', intermediaire: 'Intermédiaire', avance: 'Avancé', 'débutant': 'Débutant', 'intermédiaire': 'Intermédiaire', 'avancé': 'Avancé' };
export const PLATFORM_LABEL = { n8n: 'n8n', make: 'Make', both: 'Make + n8n' };
export function statusBadge(s) {
  const map = { teste_ok: 'ok', structure_validee: 'blue', importe_n8n: 'teal', brouillon: '', invalide: 'err', teste_echec: 'err', modele: 'blue' };
  return h('span', { class: `badge ${map[s.code] ?? ''}` }, s.label);
}
export function emptyState(ic, title, text, action) {
  return h('div', { class: 'empty' }, icon(ic), h('h3', null, title), text ? h('p', null, text) : null, action || null);
}
export function copyText(text) { return navigator.clipboard.writeText(text).then(() => toast('Copié dans le presse-papiers.', 'ok'), () => toast('Copie impossible : sélectionnez le texte manuellement.', 'err')); }
