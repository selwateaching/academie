import { h, icon, toast } from '../ui.js';
import { post } from '../api.js';
import { refreshMe } from '../main.js';

export default async function ({ state, navigate }) {
  let mode = 'json';
  const area = h('textarea', { id: 'content', style: 'min-height:260px;font-family:ui-monospace,Menlo,monospace;font-size:13px', maxlength: 300000 });
  const out = h('div');
  const file = h('input', { type: 'file', accept: '.json,application/json', 'aria-label': 'Importer un fichier JSON', onchange: () => { const f = file.files[0]; if (!f) return; if (f.size > 300000) { toast('Fichier trop volumineux (300 Ko max).', 'err'); return; } const r = new FileReader(); r.onload = () => { area.value = r.result; }; r.readAsText(f); } });
  const modes = h('div', { class: 'tabs-s' });
  const hint = h('span', { class: 'hint' });
  const auto = h('button', { class: 'btn lg' }, icon('search'), 'Analyse automatique (gratuite)');
  const ai = h('button', { class: 'btn primary lg' }, icon('wrench'), 'Analyse + correction IA');
  function draw() {
    modes.replaceChildren(...[['json', 'Fichier n8n (JSON)'], ['text', 'Décrire mon workflow']].map(([m, l]) => h('button', { type: 'button', class: m === mode ? 'on' : '', onclick: () => { mode = m; draw(); } }, l)));
    area.placeholder = mode === 'json' ? '{ "name": "Mon workflow", "nodes": [ … ], "connections": { … } }' : 'Décrivez votre workflow existant et le problème rencontré (ex. : « Quand je reçois une commande, un e-mail part au client mais parfois il part deux fois… »).';
    area.style.fontFamily = mode === 'json' ? 'ui-monospace,Menlo,monospace' : 'inherit';
    hint.textContent = mode === 'json' ? 'Dans n8n : ouvrez le workflow → menu « ⋯ » → Download. Ou sélectionnez tous les nœuds (Ctrl+A), copiez (Ctrl+C) et collez ici.' : 'Plus vous donnez de détails (applications, étapes, symptômes), meilleure est l\'analyse.';
    auto.style.display = mode === 'json' ? '' : 'none';
  }
  async function run(btn, kind) {
    out.replaceChildren(); const old = [...btn.childNodes]; btn.disabled = true; btn.replaceChildren(h('span', { class: 'spinner' }), ' Analyse…');
    try { const g = await post('/corrections', { mode: kind, kind: mode, content: area.value }); await refreshMe(); navigate(`/generation/${g.id}`); }
    catch (e) { out.replaceChildren(h('div', { class: 'alert err', role: 'alert' }, icon('circle-alert'), e.message)); btn.disabled = false; btn.replaceChildren(...old); }
  }
  auto.addEventListener('click', () => run(auto, 'auto')); ai.addEventListener('click', () => run(ai, 'ai'));
  draw();
  return h('div', { class: 'stack' },
    h('div', { class: 'page-h' }, h('div', null, h('h1', null, 'Correcteur IA'), h('p', null, 'Importez un workflow existant ou décrivez-le : VELORA repère les erreurs, les explique simplement, propose une version corrigée et la compare à l\'originale.'))),
    h('div', { class: 'card' }, modes, h('div', { class: 'field' }, h('label', { for: 'content' }, mode === 'json' ? 'Contenu du workflow' : 'Description'), area, hint), mode === 'json' ? h('div', { class: 'field' }, h('label', null, 'ou importer un fichier'), file) : null, out),
    h('div', { class: 'row', style: 'justify-content:flex-end' }, mode === 'json' ? auto : null, ai),
    h('div', { class: 'alert info' }, icon('info'), h('div', null, h('b', null, 'Analyse automatique : '), 'contrôles de structure sans IA (nœuds, connexions, références, clés secrètes en dur…), gratuits. ', h('b', null, 'Correction IA : '), '1 crédit, remboursé si aucune version valide n\'est produite. Aucune correction n\'est appliquée à votre n8n.')));
}
