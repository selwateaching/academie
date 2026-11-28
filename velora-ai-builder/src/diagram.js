'use strict';
const { KINDS } = require('./catalog');
const { edges, layout } = require('./spec');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const COLORS = { trigger: '#16C7C2', action: '#2563EB', logic: '#7C3AED', ai: '#0EA5E9' };

/**
 * Schéma SVG d'un scénario. opts.icons=true utilise le sprite Lucide de la page (#i-nom).
 * Sans icônes (téléchargement), le fichier est totalement autonome.
 */
function renderDiagram(spec, opts = {}) {
  const W = 200, H = 70, GX = 70, GY = 34, PAD = 24;
  const pos = layout(spec);
  const cols = Math.max(...Object.values(pos).map((p) => p.col)) + 1;
  const rows = Math.max(...Object.values(pos).map((p) => p.row)) + 1;
  const width = PAD * 2 + cols * W + (cols - 1) * GX;
  const height = PAD * 2 + rows * H + (rows - 1) * GY;
  const xy = (id) => ({ x: PAD + pos[id].col * (W + GX), y: PAD + pos[id].row * (H + GY) });
  const byId = new Map(spec.steps.map((s) => [s.id, s]));
  let links = '', cards = '';
  spec.steps.forEach((s, idx) => {
    for (const e of edges(s)) {
      if (!byId.has(e.to)) continue;
      const a = xy(s.id), b = xy(e.to);
      const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2, mx = (x1 + x2) / 2;
      links += `<path class="vd-link" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" marker-end="url(#vd-arrow)"/>`;
      if (e.label) links += `<g transform="translate(${mx},${(y1 + y2) / 2})"><rect x="-17" y="-10" width="34" height="20" rx="10" class="vd-chip ${e.label === 'Oui' ? 'yes' : 'no'}"/><text y="4" text-anchor="middle" class="vd-chip-t">${e.label}</text></g>`;
    }
    const def = KINDS[s.kind] || { label: s.kind, category: 'action', icon: 'zap' };
    const { x, y } = xy(s.id);
    const color = COLORS[def.category] || COLORS.action;
    cards += `<g class="vd-node" transform="translate(${x},${y})">
      <rect width="${W}" height="${H}" rx="12" class="vd-card"/>
      <rect width="6" height="${H}" rx="3" fill="${color}"/>
      ${opts.icons ? `<g transform="translate(18,${H / 2 - 11})" color="${color}"><use href="#i-${def.icon}" width="22" height="22"/></g>` : `<circle cx="30" cy="${H / 2}" r="11" fill="${color}" opacity=".14"/><text x="30" y="${H / 2 + 4}" text-anchor="middle" class="vd-num" fill="${color}">${idx + 1}</text>`}
      <text x="52" y="${H / 2 - 5}" class="vd-title">${esc(clip(s.name, 21))}</text>
      <text x="52" y="${H / 2 + 14}" class="vd-sub">${esc(clip(def.label, 28))}</text>
    </g>`;
  });
  const style = `.vd-link{fill:none;stroke:#94A3B8;stroke-width:2}.vd-card{fill:#fff;stroke:#E2E8F0;stroke-width:1.5}.vd-title{font:600 13px Inter,system-ui,sans-serif;fill:#101827}.vd-sub{font:400 11px Inter,system-ui,sans-serif;fill:#64748B}.vd-num{font:700 11px Inter,system-ui,sans-serif}.vd-chip.yes{fill:#DCFCE7}.vd-chip.no{fill:#FEE2E2}.vd-chip-t{font:600 11px Inter,system-ui,sans-serif;fill:#334155}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Schéma du scénario ${esc(spec.title)}"><style>${style}</style><defs><marker id="vd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#94A3B8"/></marker></defs>${links}${cards}</svg>`;
}

module.exports = { renderDiagram, esc };
