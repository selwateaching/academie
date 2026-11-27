/* Fabrique les vidéos de formation : enregistrement d'écran de la plateforme (simulateur) avec curseur et sous-titres.
 *
 *   python3 tools/export_video_data.py /tmp/builds.json
 *   AUTOMA_DB=/tmp/v.db PORT=5057 python3 server.py &            (serveur local, base vide)
 *   node tools/make_videos.js /tmp/builds.json http://localhost:5057 static/videos [id ...]
 *
 * Sorties : <id>.mp4 (sans voix, sous-titrée) et <id>.txt (texte de voix off à enregistrer).
 * Ce sont des démonstrations du SIMULATEUR d'AutomaLab, pas des enregistrements de Make, n8n ou Airtable.
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const [, , BUILDS, BASE, OUT, ...ONLY] = process.argv;
const builds = JSON.parse(fs.readFileSync(BUILDS, 'utf8'));
fs.mkdirSync(OUT, { recursive: true });

const NOTES = {
  trigger_email: "Tout scénario démarre par un déclencheur : ici, l'arrivée d'un e-mail.",
  trigger_form: "Le déclencheur est une réponse de formulaire : chaque envoi lance le scénario.",
  trigger_schedule: "Un déclencheur planifié part à heure fixe, sans événement externe.",
  trigger_webhook: "Un webhook démarre le scénario instantanément quand un autre outil l'appelle.",
  iterator: "Sur Make, une liste doit être éclatée en éléments avec un Iterator : un bundle par élément. Sur n8n, ce n'est pas nécessaire.",
  filter_if: "Un filtre ne laisse passer que ce qui respecte la condition : on évite de traiter des éléments inutiles.",
  router_switch: "Toujours prévoir une route par défaut : aucune donnée ne doit disparaître en silence.",
  crm_create: "« Chercher puis créer » évite les doublons si le déclencheur part deux fois.",
  approval: "Une personne valide avant toute action sensible. L'automatisation prépare, l'humain décide.",
  ai_draft: "L'IA prépare un brouillon, jamais un envoi automatique sans relecture.",
  ai_extract: "L'IA transforme un document en champs exploitables. Demandez un format JSON précis.",
  ai_classify: "La classification oriente la suite : donnez une liste fermée de catégories.",
  set_fields: "Ne garder que les champs utiles : moins de données, moins d'erreurs.",
  sheet_lookup: "On cherche avant d'agir : cette lecture sert à vérifier l'état actuel.",
  wait_delay: "Une pause permet de relancer plus tard sans bloquer le reste.",
  respond_webhook: "On répond à l'appelant avec le résultat du traitement.",
  error_notify: "Prévenir l'équipe en cas d'échec : une panne silencieuse est la pire des pannes.",
  doc_generate: "Le document est produit depuis un modèle avec des champs à remplacer.",
  drive_upload: "Un dossier par année et par mois, et un nom de fichier normalisé : on retrouve tout.",
  sheet_append: "On mappe des champs dynamiques plutôt que des valeurs écrites à la main.",
  sheet_update: "On met à jour le statut : c'est ce qui empêche un traitement en double.",
  email_send: "Le message utilise des champs dynamiques pour s'adapter à chaque destinataire.",
  slack_post: "Une alerte dans le bon canal : l'équipe concernée est prévenue.",
  task_create: "Une tâche assignée à un responsable : le suivi ne dépend plus de la mémoire de quelqu'un.",
  calendar_create: "L'événement est créé dans l'agenda sans ressaisie.",
};

const VIDEOS = [
  { id: 'v01-visite-plateforme', kind: 'tour', title: 'Visite de la plateforme' },
  { id: 'v02-premier-scenario-n8n', kind: 'build', ex: 'b-r-archivage-n8n', lesson: 'x-r-archivage', title: 'Votre premier scénario sur n8n',
    intro: "Nous allons construire l'archivage automatique de documents, étape par étape. Lisez le brief, repérez le déclencheur, les données, les règles et les actions.", outro: "Scénario validé. Lancez la simulation pour voir les données circuler, puis refaites le même projet sur Make." },
  { id: 'v03-meme-projet-sur-make', kind: 'build', ex: 'b-r-relances-make', lesson: 'x-r-relances', title: 'Le même type de projet sur Make',
    intro: "Relances de factures impayées sur Make. Le vocabulaire change : module au lieu de nœud, bundle au lieu d'item. Surveillez l'Iterator.", outro: "Remarquez l'Iterator, propre à Make. Sur n8n, les nœuds traitent chaque élément automatiquement." },
  { id: 'v04-eviter-les-doublons', kind: 'build', ex: 'b-r-crm-relances-make', lesson: 'x-r-crm-relances', title: 'Éviter les doublons',
    intro: "Un CRM intelligent : un prospect peut arriver deux fois. Comment éviter deux fiches pour la même personne ?", outro: "Retenez : chercher avant de créer, puis marquer ce qui est traité. C'est l'idempotence." },
  { id: 'v05-router-et-route-par-defaut', kind: 'build', ex: 'b-r-tri-support-n8n', lesson: 'x-r-tri-support', title: 'Router et route par défaut',
    intro: "Tri automatique des e-mails entrants. Chaque message est classé, puis orienté vers la bonne suite.", outro: "Sans route par défaut, un message inclassable disparaîtrait. Prévoyez toujours le cas non prévu." },
  { id: 'v06-validation-humaine', kind: 'build', ex: 'b-r-conges-make', lesson: 'x-r-conges', title: 'Mettre un humain dans la boucle',
    intro: "Demandes de congés : le scénario vérifie le solde, mais c'est le manager qui décide.", outro: "L'approbation humaine protège les décisions sensibles. Le scénario prépare, le manager valide." },
  { id: 'v07-assistant-ia-prudent', kind: 'build', ex: 'b-r-assistant-ia-n8n', lesson: 'x-r-assistant-ia', title: 'Un assistant IA prudent',
    intro: "L'IA lit, classe et prépare des réponses. Regardez où se place la relecture humaine.", outro: "Brouillon, relecture, puis envoi : l'IA accélère sans jamais décider seule." },
  { id: 'v08-systeme-complet', kind: 'build', ex: 'b-r-systeme-complet-n8n', lesson: 'x-r-systeme-complet', title: 'Le système complet',
    intro: "Projet de synthèse : webhook, base de données, IA, document, validation, tâche, alerte, réponse et gestion d'erreurs, dans un seul système.", outro: "Un système fiable se reconnaît à ses validations humaines et à sa gestion d'erreurs." },
  { id: 'v09-ecrire-une-expression', kind: 'expr', lesson: 'n2-l2', ex: 'q-n2-7', title: 'Écrire une expression n8n',
    intro: "Une expression lit ou transforme les données. Objectif : renvoyer « Validation » si le montant dépasse 1000.",
    tries: [['{{ $json.montant > 1000 ? "Auto" : "Validation" }}', "Première tentative : les deux valeurs sont inversées. Le correcteur le détecte."], ['{{ $json.montant > 1000 ? "Validation" : "Auto" }}', "Correction : condition, puis valeur si vrai, puis valeur si faux."]],
    outro: "Retenez la forme condition ? siVrai : siFaux." },
  { id: 'v10-formule-airtable', kind: 'expr', lesson: 'at2-l1', ex: 'q-at-14', title: 'Écrire une formule Airtable',
    intro: "Dans Airtable, un champ Formule calcule une valeur à partir des autres champs. Les champs s'écrivent entre accolades.",
    tries: [['IF({Montant} > 1000, "Validation", "Auto")', "La fonction IF prend la condition, puis la valeur si vrai, puis la valeur si faux."]],
    outro: "Une formule peut servir de drapeau que Make ou n8n lit ensuite." },
];

const wait = ms => new Promise(r => setTimeout(r, ms));
const readTime = t => Math.max(2400, t.length * 62);

async function setup(browser) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const p = await ctx.newPage();
  await p.goto(BASE);
  await p.evaluate(async () => {
    const call = (u, d) => fetch(u, { method: 'POST', headers: { 'X-Requested-With': 'automa', 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
    const r = await call('/api/register', { email: 'video@exemple.fr', password: 'motdepasse1', name: 'Camille Démo' });
    if (!r.ok) await call('/api/login', { email: 'video@exemple.fr', password: 'motdepasse1' });
  });
  const state = await ctx.storageState(); await ctx.close(); return state;
}

const OVERLAY = () => {
  const mk = () => {
    if (document.getElementById('vcap')) return;
    const cap = document.createElement('div'); cap.id = 'vcap';
    cap.style.cssText = 'position:fixed;left:50%;bottom:26px;transform:translateX(-50%);max-width:1000px;width:calc(100% - 80px);background:rgba(4,12,32,.92);color:#fff;font:600 22px/1.4 Inter,system-ui,sans-serif;padding:14px 22px;border-radius:14px;border:2px solid #2dd4bf;z-index:99999;text-align:center;display:none;box-shadow:0 8px 30px rgba(0,0,0,.4)';
    document.body.appendChild(cap);
    const cur = document.createElement('div'); cur.id = 'vcur';
    cur.style.cssText = 'position:fixed;width:26px;height:26px;border-radius:50%;background:rgba(255,159,67,.85);border:3px solid #fff;z-index:100000;pointer-events:none;transform:translate(-50%,-50%);left:-50px;top:-50px;transition:left .05s,top .05s';
    document.body.appendChild(cur);
    document.addEventListener('mousemove', e => { cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px'; }, true);
    document.addEventListener('mousedown', () => { cur.style.transform = 'translate(-50%,-50%) scale(.7)'; }, true);
    document.addEventListener('mouseup', () => { cur.style.transform = 'translate(-50%,-50%) scale(1)'; }, true);
  };
  if (document.body) mk(); else document.addEventListener('DOMContentLoaded', mk);
  setInterval(mk, 500);
};

async function record(browser, state, v) {
  const dir = fs.mkdtempSync('/tmp/vid-');
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, storageState: state, recordVideo: { dir, size: { width: 1280, height: 720 } } });
  const p = await ctx.newPage(); await p.addInitScript(OVERLAY);
  const script = [];
  const cap = async (t, ms) => { script.push(t); await p.evaluate(x => { const c = document.getElementById('vcap'); if (c) { c.textContent = x; c.style.display = 'block'; } }, t); await wait(ms || readTime(t)); };
  const hide = () => p.evaluate(() => { const c = document.getElementById('vcap'); if (c) c.style.display = 'none'; });
  const move = async loc => { const b = await loc.boundingBox(); if (b) await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 18 }); };
  const click = async loc => { await loc.scrollIntoViewIfNeeded(); await move(loc); await wait(250); await loc.click(); await wait(500); };
  const card = id => p.locator('#ex-' + id);

  await p.goto(BASE); await p.waitForSelector('.dash-top'); await hide();
  await p.evaluate(t => { const c = document.getElementById('vcap'); c.innerHTML = '<div style="font-size:30px;font-weight:800;color:#2dd4bf">AutomaLab</div><div>' + t + '</div>'; c.style.display = 'block'; }, v.title);
  script.push(v.title); await wait(3200);

  if (v.kind === 'tour') {
    await cap("Voici le tableau de bord : votre niveau, vos points, votre série de jours et la leçon à reprendre.");
    await click(p.locator('#nav a[href="#/parcours"]')); await p.waitForSelector('.track-card');
    await cap("Sept parcours : fondamentaux, Make, Airtable, n8n, IA, projets professionnels et professionnalisation.");
    await click(p.locator('a[href="#/parcours/make"]').first()); await p.waitForSelector('.module');
    await cap("Chaque parcours est découpé en modules, puis en leçons de quelques minutes, avec la progression affichée.");
    await click(p.locator('.lessons a').first()); await p.waitForSelector('.prose');
    await cap("Une leçon : les objectifs, le cours, puis des exercices à faire tout de suite.");
    await p.locator('#exs').scrollIntoViewIfNeeded().catch(() => { }); await wait(400);
    await cap("Les exercices sont corrigés immédiatement, avec une explication.");
    await click(p.locator('#nav a[href="#/modeles"]')); await p.waitForSelector('.recipe');
    await cap("Les modèles : 21 projets professionnels, avec le gain estimé et les pièges à éviter.");
    await click(p.locator('#nav a[href="#/projets"]')); await p.waitForSelector('#pf');
    await cap("Remettez vos projets : un responsable les corrige et vous donne un retour.");
    await click(p.locator('#nav a[href="#/competences"]')); await p.waitForSelector('.skill');
    await cap("La grille de compétences se remplit automatiquement. À vous de jouer !");
  } else {
    await p.goto(BASE + '/#/lecon/' + v.lesson); await p.waitForSelector('.prose'); await hide(); await wait(600);
    await cap(v.intro);
    const ex = v.ex, c = card(ex);
    await c.scrollIntoViewIfNeeded(); await wait(400);
    if (v.kind === 'build') {
      const b = builds[ex];
      await cap(`Objectif : construire ce ${b.platform === 'make' ? 'scénario Make' : 'workflow n8n'} en ${b.steps.length} étapes, avec les bons réglages.`);
      for (let i = 0; i < b.steps.length; i++) {
        const s = b.steps[i];
        const note = NOTES[s.node] || '';
        await cap(`Étape ${i + 1} : ${s.label}.` + (note ? ' ' + note : ''), readTime(s.label + note) - 600);
        await click(c.locator(`.pitem[data-id="${s.node}"]`));
        for (const [k, f] of Object.entries(s.cfg)) {
          const sel = c.locator(`.cfg select[data-k="${k}"]`);
          await move(sel); await wait(200); await sel.selectOption(f.value); await wait(450);
        }
        if (Object.keys(s.cfg).length) await cap('Réglages : ' + Object.values(s.cfg).map(f => `${f.label} → ${f.value}`).join(' · ') + '.', 2600);
      }
      await cap("Le scénario est complet. Validons : le correcteur vérifie les briques et les réglages.", 2400);
      await click(c.locator('[data-act=check]')); await c.locator('.fb.good').waitFor({ timeout: 10000 });
      await cap("Bravo ! Lançons maintenant la simulation avec des données d'exemple.", 2400);
      await click(c.locator('.sim button')); await c.locator('.simlog li.final').waitFor({ timeout: 40000 }); await wait(1500);
    } else {
      await c.scrollIntoViewIfNeeded();
      for (const [expr, text] of v.tries) {
        const inp = c.locator('.exprin'); await move(inp); await inp.fill(''); await inp.pressSequentially(expr, { delay: 45 });
        await cap(text, 3200);
        await click(c.locator('[data-act=check]')); await wait(1200);
        await cap(await c.locator('.fb').first().innerText().then(t => t.split('\n')[0]).catch(() => ''), 2200);
      }
    }
    await cap(v.outro);
  }
  await hide(); await wait(600);
  const vp = p.video(); await ctx.close(); const webm = await vp.path();
  const mp4 = path.join(OUT, v.id + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', webm, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', mp4]);
  fs.writeFileSync(path.join(OUT, v.id + '.txt'), `${v.title}\n\n` + script.join('\n\n') + '\n');
  const dur = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString().trim();
  console.log('OK', v.id, Math.round(dur) + ' s', Math.round(fs.statSync(mp4).size / 1024) + ' Ko');
  fs.rmSync(dir, { recursive: true, force: true });
}

(async () => {
  const browser = await chromium.launch();
  const state = await setup(browser);
  for (const v of VIDEOS) {
    if (ONLY.length && !ONLY.includes(v.id)) continue;
    try { await record(browser, state, v); } catch (e) { console.log('ÉCHEC', v.id, e.message.split('\n')[0]); }
  }
  await browser.close();
})();
