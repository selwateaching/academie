// Copie la police Inter et construit le sprite d'icônes Lucide dans /public.
// À relancer uniquement si vous changez la liste des icônes (npm run assets).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ICONS = ['sparkles','layout-dashboard','library','history','graduation-cap','settings','users','bot','wrench','folder','download','save','play','pencil','lightbulb','check','circle-check','triangle-alert','x','log-out','coins','workflow','webhook','clock','mail','globe','send','database','message-square','brain','timer','reply','calendar','file-text','user-check','git-branch','code','file-json','upload','shield-check','copy','trash-2','plus','search','chevron-right','eye','book-open','clipboard-check','activity','key','link','rocket','zap','file-down','message-circle','file-spreadsheet','calendar-plus','circle-alert','info','flask-conical','mouse-pointer-click','arrow-right','layers','badge-check','hammer','ticket','file-badge','menu','circle-x'];
const src = path.join(root, 'node_modules/lucide-static/icons');
let symbols = '';
for (const name of ICONS) {
  const svg = fs.readFileSync(path.join(src, name + '.svg'), 'utf8');
  const inner = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
  symbols += `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</symbol>\n`;
}
fs.writeFileSync(path.join(root, 'public/icons.svg'), `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols}</svg>\n`);
const fonts = path.join(root, 'node_modules/@fontsource-variable/inter/files');
for (const f of ['inter-latin-wght-normal.woff2', 'inter-latin-ext-wght-normal.woff2']) fs.copyFileSync(path.join(fonts, f), path.join(root, 'public/fonts', f));
console.log('Assets générés :', ICONS.length, 'icônes + polices Inter');
