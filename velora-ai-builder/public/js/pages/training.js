import { h, icon, modal, toast, md, fmtDate, fmtDay, emptyState, confirmBox, LEVEL_LABEL, PLATFORM_LABEL } from '../ui.js';
import { get, post, patch, del } from '../api.js';
import { state, navigate, refreshMe } from '../main.js';

const subBadge = (s) => !s ? h('span', { class: 'badge' }, 'À faire') : s.status === 'corrigé' ? h('span', { class: 'badge ok' }, `Corrigé · ${s.grade}/20`) : h('span', { class: 'badge blue' }, 'Rendu');
const section = (t, ...k) => h('div', { class: 'card' }, h('h2', null, t), ...k);

/* ───────── Espace apprenant : liste ───────── */
export async function list() {
  const { items } = await get('/training/exercises');
  const subs = state.user.role === 'apprenant' ? (await get('/training/submissions')).items : [];
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Exercices pratiques'), h('p', null, 'Des projets à réaliser pas à pas. Le corrigé se débloque quand vous rendez votre travail.'))),
    items.length ? h('div', { class: 'grid g3' }, items.map((e) => h('a', { href: `#/exercices/${e.id}`, class: 'card lib-card', style: 'text-decoration:none' },
      h('div', { class: 'row sb' }, h('div', { class: 'ic-bg' }, icon('graduation-cap', 'lg')), subBadge(e.mySubmission)),
      h('h3', null, e.title), h('p', null, e.objective), h('div', { class: 'row small muted' }, h('span', { class: 'badge blue' }, PLATFORM_LABEL[e.platform]), h('span', { class: 'badge' }, LEVEL_LABEL[e.level]), `${e.duration_min} min`)))) : h('div', { class: 'card' }, emptyState('graduation-cap', 'Aucun exercice publié pour le moment', 'Votre formateur en publiera bientôt. En attendant, explorez la bibliothèque.', h('a', { class: 'btn', href: '#/bibliotheque' }, 'Voir la bibliothèque'))),
    subs.length ? h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Mes projets rendus')), h('div', { class: 'table-wrap' }, h('table', null, h('tbody', null, subs.map((s) => h('tr', { class: 'click', onclick: () => subDetail(s.id) }, h('td', null, h('b', null, s.exerciseTitle || s.projectTitle)), h('td', null, s.status === 'corrigé' ? h('span', { class: 'badge ok' }, `${s.grade}/20`) : h('span', { class: 'badge blue' }, 'En attente de correction')), h('td', { class: 'muted small right' }, fmtDay(s.createdAt)))))))) : null);
}

/* ───────── Détail d'un exercice ───────── */
export async function detail({ params }) {
  const ex = await get(`/training/exercises/${params[0]}`);
  const admin = state.user.role === 'admin';
  const hints = h('div');
  let shown = 0;
  const hintBtn = ex.hints.length ? h('button', { class: 'btn sm', onclick: () => { hints.append(h('div', { class: 'alert info', style: 'margin-top:8px' }, icon('lightbulb'), ex.hints[shown++])); if (shown >= ex.hints.length) hintBtn.remove(); } }, icon('lightbulb'), 'Un indice') : null;
  const submit = (state.user.role === 'apprenant' || state.user.role === 'client') ? await submitCard(ex) : null;
  const sol = ex.solution ? solutionCard(ex) : null;
  return h('div', { class: 'stack' }, h('a', { href: admin ? '#/admin/formation' : '#/exercices', class: 'small' }, '← Retour'),
    h('div', { class: 'page-h' }, h('div', null, h('div', { class: 'row', style: 'margin-bottom:6px' }, h('span', { class: 'badge blue' }, PLATFORM_LABEL[ex.platform]), h('span', { class: 'badge' }, LEVEL_LABEL[ex.level]), h('span', { class: 'badge' }, `${ex.duration_min} min`), admin ? h('span', { class: `badge ${ex.published ? 'ok' : 'warn'}` }, ex.published ? 'Publié' : 'Brouillon') : null), h('h1', null, ex.title), h('p', null, ex.objective))),
    section('Mise en situation', h('p', null, ex.context), ex.prerequisites.length ? h('div', null, h('b', null, 'Prérequis'), h('ul', null, ex.prerequisites.map((p) => h('li', null, p)))) : null),
    section('Consignes', h('ol', { style: 'margin:0;padding-left:20px;display:grid;gap:8px' }, ex.instructions.map((i) => h('li', null, i))), h('p', { style: 'margin-top:14px' }, h('b', null, 'À rendre : '), ex.deliverable), hintBtn, hints),
    section('Critères d\'évaluation (20 points)', h('table', null, h('tbody', null, ex.criteria.map((c) => h('tr', null, h('td', null, c.criterion), h('td', { class: 'right' }, h('b', null, `${c.points} pts`))))))),
    submit, sol);
}

async function submitCard(ex) {
  if (ex.solution) return null;
  const { items } = await get('/generations?kind=scenario');
  const ok = items.filter((g) => g.status.code !== 'invalide');
  const sel = h('select', null, ok.map((g) => h('option', { value: g.id }, g.title)));
  const note = h('textarea', { placeholder: 'Un message pour le formateur (facultatif)', style: 'min-height:80px' });
  return section('Rendre mon travail', ok.length ? h('div', null, h('p', { class: 'muted' }, 'Créez votre scénario avec l\'Assistant IA (ou à la main dans n8n/Make), enregistrez-le, puis rendez-le ici. Le corrigé s\'affichera ensuite.'), h('div', { class: 'field' }, h('label', null, 'Mon projet'), sel), h('div', { class: 'field' }, h('label', null, 'Message'), note),
    h('button', { class: 'btn primary', onclick: async (e) => { if (!(await confirmBox('Rendre ce projet ?', 'Le corrigé sera débloqué et votre formateur recevra votre travail.', 'Rendre'))) return; try { await post('/training/submissions', { exerciseId: ex.id, generationId: sel.value, note: note.value }); toast('Projet rendu.', 'ok'); navigate(`/exercices/${ex.id}`); location.reload(); } catch (err) { toast(err.message, 'err'); } } }, icon('send'), 'Rendre mon projet'))
    : h('div', null, h('p', null, 'Vous n\'avez pas encore de scénario valide à rendre.'), h('a', { class: 'btn primary', href: '#/generer' }, icon('sparkles'), 'Créer un scénario')));
}

function solutionCard(ex) {
  const s = ex.solution;
  return h('div', { class: 'stack' }, h('div', { class: 'alert ok' }, icon('badge-check'), h('div', null, h('b', null, 'Corrigé débloqué. '), 'Comparez-le avec votre propre solution : il en existe souvent plusieurs valables.')),
    s.svg ? h('div', { class: 'card' }, h('h2', null, 'Schéma du corrigé'), h('div', { class: 'diagram', html: s.svg })) : null,
    s.doc ? h('div', { class: 'card' }, h('h2', null, 'Tutoriel du corrigé'), md(s.doc)) : null);
}

/* ───────── Détail d'une soumission (apprenant / formateur) ───────── */
async function subDetail(id) {
  const s = await get(`/training/submissions/${id}`);
  const admin = state.user.role === 'admin';
  const grade = h('input', { type: 'number', min: 0, max: 20, step: 0.5, value: s.grade ?? '' });
  const comment = h('textarea', { placeholder: 'Commentaire pour l\'apprenant', style: 'min-height:90px' }); comment.value = s.comment || '';
  const body = h('div', { class: 'stack' },
    h('p', { class: 'muted small' }, `${s.userName} · rendu le ${fmtDate(s.createdAt)}`),
    s.note ? h('div', { class: 'alert info' }, icon('message-square'), s.note) : null,
    h('p', null, h('b', null, 'Statut du test déclaré : '), ({ teste_ok: 'testé avec succès (par l\'apprenant)', teste_echec: 'test échoué', structure_validee: 'structure vérifiée seulement' })[s.testStatus] || 'non testé'),
    s.valid && s.svg ? h('div', { class: 'diagram', html: s.svg }) : h('div', { class: 'alert err' }, icon('circle-alert'), 'Le scénario rendu a une structure invalide.'),
    s.criteria && s.criteria.length ? h('div', null, h('b', null, 'Critères :'), h('ul', null, s.criteria.map((c) => h('li', null, `${c.criterion} (${c.points} pts)`)))) : null,
    admin ? h('div', { class: 'grid g2' }, h('div', { class: 'field' }, h('label', null, 'Note /20'), grade), h('div', { class: 'field', style: 'grid-column:1/-1' }, h('label', null, 'Commentaire'), comment))
      : s.status === 'corrigé' ? h('div', { class: 'alert ok' }, icon('badge-check'), h('div', null, h('b', null, `Note : ${s.grade}/20`), s.comment ? h('p', { style: 'margin:6px 0 0' }, s.comment) : null)) : h('div', { class: 'alert info' }, icon('clock'), 'En attente de correction par le formateur.'));
  modal({ title: s.exerciseTitle || s.projectTitle, body, actions: admin ? [{ label: 'Fermer' }, { label: 'Enregistrer la note', class: 'primary', onclick: async () => { try { await patch(`/training/submissions/${id}`, { grade: grade.value, comment: comment.value }); toast('Note enregistrée.', 'ok'); navigate('/admin/formation'); location.reload(); } catch (e) { toast(e.message, 'err'); return false; } } }] : [{ label: 'Fermer' }] });
}

/* ───────── Espace formateur (admin) ───────── */
export async function admin({ state }) {
  const [{ items: exs }, { items: subs }] = await Promise.all([get('/training/exercises'), get('/training/submissions')]);
  const topic = h('input', { type: 'text', maxlength: 500, placeholder: 'Ex. : Envoyer automatiquement un e-mail de bienvenue à chaque nouvel inscrit' });
  const plat = h('select', null, [['n8n', 'n8n'], ['make', 'Make']].map(([v, l]) => h('option', { value: v }, l)));
  const lvl = h('select', null, [['debutant', 'Débutant'], ['intermediaire', 'Intermédiaire'], ['avance', 'Avancé']].map(([v, l]) => h('option', { value: v }, l)));
  const out = h('div');
  const gen = h('button', { class: 'btn primary' }, icon('sparkles'), 'Créer l\'exercice');
  gen.addEventListener('click', async () => {
    out.replaceChildren(); gen.disabled = true; gen.replaceChildren(h('span', { class: 'spinner' }), ' Création…');
    try { const ex = await post('/training/exercises/generate', { platform: plat.value, level: lvl.value, topic: topic.value }); toast('Exercice créé (brouillon). Relisez-le puis publiez-le.', 'ok'); navigate(`/exercices/${ex.id}`); }
    catch (e) { out.replaceChildren(h('div', { class: 'alert err' }, icon('circle-alert'), e.message)); gen.disabled = false; gen.replaceChildren(icon('sparkles'), 'Créer l\'exercice'); }
  });
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Formation'), h('p', null, 'Créez des exercices avec corrigé, publiez-les, puis corrigez les projets rendus.'))),
    section('Créer un exercice avec l\'IA', h('div', { class: 'grid g3' }, h('div', { class: 'field', style: 'grid-column:span 3' }, h('label', null, 'Thème'), topic), h('div', { class: 'field' }, h('label', null, 'Plateforme'), plat), h('div', { class: 'field' }, h('label', null, 'Niveau'), lvl)), out, h('div', { class: 'row', style: 'justify-content:flex-end' }, gen), h('p', { class: 'muted small' }, 'Génère : mise en situation, consignes, indices, critères sur 20 et corrigé (scénario compilé, schéma et tutoriel). Le corrigé est vérifié automatiquement.')),
    h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Exercices')),
      exs.length ? h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, ['Titre', 'Plateforme', 'Niveau', 'Statut', ''].map((t) => h('th', null, t)))), h('tbody', null, exs.map((e) => h('tr', null,
        h('td', null, h('a', { href: `#/exercices/${e.id}` }, h('b', null, e.title))), h('td', null, PLATFORM_LABEL[e.platform]), h('td', null, LEVEL_LABEL[e.level]), h('td', null, h('span', { class: `badge ${e.published ? 'ok' : 'warn'}` }, e.published ? 'Publié' : 'Brouillon')),
        h('td', { class: 'right' }, h('button', { class: 'btn sm', onclick: async () => { await patch(`/training/exercises/${e.id}`, { published: !e.published }); toast(e.published ? 'Dépublié.' : 'Publié pour les apprenants.', 'ok'); location.reload(); } }, e.published ? 'Dépublier' : 'Publier'), ' ', h('button', { class: 'btn sm danger', onclick: async () => { if (await confirmBox('Supprimer cet exercice ?', 'Cette action est définitive.', 'Supprimer', 'danger')) { await del(`/training/exercises/${e.id}`); location.reload(); } } }, icon('trash-2')))))))) : emptyState('graduation-cap', 'Aucun exercice')),
    h('div', { class: 'card pad0' }, h('div', { style: 'padding:18px 22px 6px' }, h('h2', { style: 'margin:0' }, 'Projets rendus')),
      subs.length ? h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, ['Apprenant', 'Exercice / projet', 'Statut', 'Date'].map((t) => h('th', null, t)))), h('tbody', null, subs.map((s) => h('tr', { class: 'click', onclick: () => subDetail(s.id) }, h('td', null, h('b', null, s.userName)), h('td', null, s.exerciseTitle || s.projectTitle), h('td', null, s.status === 'corrigé' ? h('span', { class: 'badge ok' }, `${s.grade}/20`) : h('span', { class: 'badge warn' }, 'À corriger')), h('td', { class: 'muted small' }, fmtDay(s.createdAt))))))) : emptyState('clipboard-check', 'Aucun projet rendu')));
}
