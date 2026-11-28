/* Vidéos d'explication animées : diapositives qui se construisent pas à pas, sous-titres WebVTT, voix off facultative.
 *
 *   node tools/make_explainers.js <dossier_sortie> [--voice] [id_leçon ...]
 *
 * Sans --voice : vidéo muette + sous-titres (durées calculées sur la vitesse de lecture).
 * Avec --voice : voix de synthèse via tools/tts_openai.py (clé OpenAI enregistrée dans l'environnement),
 *                les durées suivent la voix. Les fichiers audio sont mis en cache (tools/.tts-cache).
 * Scripts : tools/explainers/scripts-*.js  — { "id-leçon": { title, scenes: [{ say, show }] } }
 * Formats de `show` : bullets | flow | compare | code | big
 */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const OUT = args[0];
const VOICE = args.includes('--voice');
const ONLY = args.slice(1).filter(a => !a.startsWith('--'));
fs.mkdirSync(OUT, { recursive: true });
const CACHE = path.join(__dirname, '.tts-cache'); fs.mkdirSync(CACHE, { recursive: true });

const SCRIPTS = {};
for (const f of fs.readdirSync(path.join(__dirname, 'explainers')).filter(f => f.endsWith('.js'))) Object.assign(SCRIPTS, require(path.join(__dirname, 'explainers', f)));

const TRACK_OF = id => ({ f: 'Fondamentaux', k: 'Make', at: 'Airtable', n: 'n8n', a: 'IA et agents', p: 'Professionnalisation' })[id.startsWith('at') ? 'at' : id[0]] || 'AutomaLab';

/* prononciation pour la voix de synthèse */
const PRON = [[/\bn8n\b/g, 'n huit n'], [/\bAPI\b/g, 'A P I'], [/\bJSON\b/g, 'jaïsonne'], [/\bRGPD\b/g, 'R G P D'], [/\bROI\b/g, 'R O I'], [/\bIA\b/g, 'I A'], [/\bCSV\b/g, 'C S V'],
  [/\bOAuth2?\b/g, 'o auth'], [/\bHTTP\b/g, 'H T T P'], [/\bPDF\b/g, 'P D F'], [/\bURL\b/g, 'U R L'], [/\bOCR\b/g, 'O C R'], [/\bDPA\b/g, 'D P A'], [/\bIF\b/g, 'i f'], [/\bLLM\b/g, 'L L M'], [/€/g, ' euros']];
const spoken = t => PRON.reduce((s, [r, v]) => s.replace(r, v), t);

const HTML = `<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:1280px;height:720px;overflow:hidden;background:#0a1730;color:#e8f1fb;font:500 30px/1.4 Inter,system-ui,sans-serif;position:relative}
.bg{position:absolute;inset:0;background:radial-gradient(900px 500px at 90% 0,rgba(45,212,191,.22),transparent),linear-gradient(135deg,#0f2a5c,#0a1730 60%)}
.wrap{position:absolute;inset:0;padding:56px 80px 70px;display:flex;flex-direction:column;justify-content:center}
.brand{position:absolute;left:80px;bottom:24px;font:700 18px Inter;color:#9db4d3}.brand b{color:#2dd4bf}
.badge{position:absolute;right:80px;bottom:24px;font:700 16px Inter;color:#06243a;background:#2dd4bf;border-radius:99px;padding:3px 14px}
.win{background:#0e1c3d;border:2px solid #25407a;border-radius:16px;overflow:hidden;max-width:1080px;margin:0 auto;width:100%}
.win .bar{display:flex;align-items:center;gap:8px;padding:10px 14px;background:#07112a}.bar i{width:12px;height:12px;border-radius:50%;background:#3a4f86}
.bar .url{margin-left:12px;flex:1;background:#12244f;border-radius:8px;padding:4px 12px;font:500 18px "JetBrains Mono",monospace;color:#9db4d3}
.win .body{display:flex;min-height:300px}aside.sb{width:230px;background:#0a1730;padding:16px;display:grid;gap:8px;align-content:start}aside.sb div{padding:8px 12px;border-radius:8px;font:600 20px Inter;color:#9db4d3}aside.sb div.act{background:#17306a;color:#fff}
main.mn{flex:1;padding:24px 30px;display:grid;gap:16px;align-content:start}
.el{position:relative;font:500 24px Inter;border-radius:12px;padding:8px 14px;border:3px solid transparent;width:max-content;max-width:100%}.el.title{font:800 32px Inter;padding:0}
.el.btn2{background:#2dd4bf;color:#06243a;font-weight:800;padding:10px 22px}.el.field{background:#12244f;border:3px solid #25407a;width:560px;font-family:"JetBrains Mono",monospace;font-size:22px}
.el.key{background:#071026;border:3px dashed #2dd4bf;font-family:"JetBrains Mono",monospace;font-size:22px;display:flex;gap:18px;align-items:center}.el.key b{background:#25407a;border-radius:8px;padding:2px 12px;font:700 18px Inter;color:#fff}
.el.seg{background:#12244f;border:3px solid #25407a;font-size:22px;color:#cfe0f5}.el.warn2{background:#46341a;color:#ffb866;font-size:22px}.el.txt{color:#9db4d3;padding:0 4px}
.el.hide{opacity:0}.el.hl{border-color:#ff9f43;box-shadow:0 0 0 5px rgba(255,159,67,.28)}.el .n{position:absolute;left:-20px;top:-20px;width:38px;height:38px;border-radius:50%;background:#ff9f43;color:#3a1d00;font:800 22px Inter;display:grid;place-items:center;opacity:0}.el.hl .n{opacity:1}
.shotw{position:relative;margin:0 auto;flex:none}.shotimg{position:absolute;inset:0;overflow:hidden;border:3px solid #25407a;border-radius:14px;background:#fff}.shotimg img{position:absolute;max-width:none;display:block}
.mk{position:absolute;border:5px solid #ff9f43;border-radius:8px;opacity:0;box-shadow:0 0 0 4px rgba(255,159,67,.25)}.mk.on{opacity:1}.mk b{position:absolute;left:-16px;top:-16px;width:38px;height:38px;border-radius:50%;background:#ff9f43;color:#3a1d00;font:800 22px Inter;display:grid;place-items:center}
.cap2{margin-top:20px;text-align:center;font:600 26px/1.3 Inter;color:#cfe0f5;opacity:0}.cap2.on{opacity:1}
.tagb{display:inline-block;background:#46341a;color:#ffb866;border-radius:99px;padding:3px 14px;font:700 17px Inter;margin:0 0 12px}.h2s{font:800 38px/1.2 Inter;margin-bottom:12px}
h1{font:800 56px/1.15 Inter;max-width:1000px}h2{font:800 46px/1.2 Inter;margin-bottom:34px}
.tag{font:700 20px Inter;color:#ff9f43;letter-spacing:.12em;text-transform:uppercase;margin-bottom:18px}
ul{list-style:none;padding:0;display:grid;gap:20px}li{display:flex;gap:18px;align-items:flex-start;opacity:0;transform:translateX(-24px);transition:none}li.on{opacity:1;transform:none}
li::before{content:"";flex:none;width:16px;height:16px;border-radius:50%;background:#2dd4bf;margin-top:15px}
.flow{display:flex;align-items:flex-start;justify-content:center;gap:0;flex-wrap:nowrap;margin-top:20px}
.nd{width:150px;text-align:center;opacity:0}.nd.on{opacity:1}.nd .ic{width:96px;height:96px;margin:0 auto 12px;border-radius:24px;border:4px solid #2dd4bf;background:#10224a;display:grid;place-items:center;font-size:48px}
.nd .lb{font:600 20px/1.3 Inter;color:#cfe0f5}.ar{width:44px;height:4px;background:#5f7ba8;margin-top:48px;opacity:0;position:relative;flex:none}.ar.on{opacity:1}.ar::after{content:"";position:absolute;right:-3px;top:-8px;border:10px solid transparent;border-left:14px solid #5f7ba8}
.note{margin-top:42px;font:500 28px/1.4 Inter;color:#9db4d3;text-align:center;opacity:0}.note.on{opacity:1}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:36px}.col{background:#10224a;border:2px solid #25407a;border-radius:20px;padding:26px 30px;opacity:0}.col.on{opacity:1}.col h3{font:800 32px Inter;margin-bottom:14px}.col.l h3{color:#2dd4bf}.col.r h3{color:#ff9f43}
.col li{font-size:26px;opacity:1;transform:none}.col li::before{width:12px;height:12px;margin-top:12px}.col.r li::before{background:#ff9f43}
pre{background:#071026;border:2px solid #25407a;border-radius:18px;padding:28px 34px;font:500 30px/1.5 "JetBrains Mono",ui-monospace,monospace;color:#e7e9ff;white-space:pre-wrap;opacity:0}pre.on{opacity:1}
.big{margin:auto 0;font:800 54px/1.25 Inter;text-align:center;max-width:1000px;align-self:center}.big em{font-style:normal;color:#2dd4bf}
.title{margin:auto 0}
</style><div class="bg"></div><div class="wrap" id="w"></div><div class="brand"><b>⚡</b> AutomaLab</div><div class="badge" id="badge"></div>
<script>
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
window.steps=sc=>{const s=sc.show;if(s.type==='bullets')return s.items.length+1;if(s.type==='flow')return s.nodes.length*2;if(s.type==='compare')return 2+Math.max(s.left.items.length,s.right.items.length);if(s.type==='code')return 2;if(s.type==='ui')return Math.max(0,...s.els.map(e=>e.step||0))+1;if(s.type==='shot')return s.marks.length+1;return 2;};
window.draw=(sc,k,badge)=>{document.getElementById('badge').textContent=badge;const s=sc.show,w=document.getElementById('w');let h='';
 if(s.type==='title'){h='<div class="title"><div class="tag">'+esc(s.tag)+'</div><h1>'+esc(s.heading)+'</h1></div>';}
 else if(s.type==='bullets'){h='<h2>'+esc(s.heading)+'</h2><ul>'+s.items.map((t,i)=>'<li class="'+(i<k?'on':'')+'">'+esc(t)+'</li>').join('')+'</ul>';}
 else if(s.type==='flow'){h='<h2>'+esc(s.heading)+'</h2><div class="flow">'+s.nodes.map((n,i)=>(i?'<div class="ar '+(k>=i*2?'on':'')+'"></div>':'')+'<div class="nd '+(k>=i*2+1?'on':'')+'"><div class="ic">'+n[0]+'</div><div class="lb">'+esc(n[1])+'</div></div>').join('')+'</div>'+(s.note?'<div class="note '+(k>=s.nodes.length*2-1?'on':'')+'">'+esc(s.note)+'</div>':'');}
 else if(s.type==='compare'){const col=(c,cls,on)=>'<div class="col '+cls+' '+(on?'on':'')+'"><h3>'+esc(c.title)+'</h3><ul>'+c.items.map((t,i)=>(k>=2+i?'<li>'+esc(t)+'</li>':'')).join('')+'</ul></div>';h='<h2>'+esc(s.heading)+'</h2><div class="cols">'+col(s.left,'l',k>=1)+col(s.right,'r',k>=1)+'</div>';}
 else if(s.type==='code'){h='<h2>'+esc(s.heading)+'</h2><pre class="'+(k>=1?'on':'')+'">'+esc(s.code)+'</pre>'+(s.note?'<div class="note '+(k>=2?'on':'')+'">'+esc(s.note)+'</div>':'');}
 else if(s.type==='ui'){h=(s.tag?'<div class="tagb">'+esc(s.tag)+'</div>':'')+'<div class="h2s">'+esc(s.heading)+'</div><div class="win"><div class="bar"><i></i><i></i><i></i><span class="url">'+esc(s.url)+'</span></div><div class="body"><aside class="sb">'+(s.side||[]).map((t,i)=>'<div class="'+(i===s.active?'act':'')+'">'+esc(t)+'</div>').join('')+'</aside><main class="mn">'+s.els.map(e=>'<div class="el '+e.k+' '+(e.step&&k>=e.step?'hl':'')+' '+(e.step&&k<e.step?'hide':'')+'">'+(e.step?'<span class="n">'+e.step+'</span>':'')+(e.k==='key'?'<span>'+esc(e.t)+'</span><b>Copier</b>':esc(e.t))+'</div>').join('')+'</main></div></div>'+(s.note?'<div class="cap2 on">'+esc(s.note)+'</div>':'');}
 else if(s.type==='shot'){const W=s.size[0],H=s.size[1];const v=s.view||[0,0,W,H];const MAXH=s.maxh||430;const wc=Math.min(1040,MAXH*v[2]/v[3]);const sc=wc/v[2];const hc=v[3]*sc;
  h=(s.tag?'<div class="tagb">'+esc(s.tag)+'</div>':'')+'<div class="h2s">'+esc(s.heading)+'</div><div class="shotw" style="width:'+wc+'px;height:'+hc+'px"><div class="shotimg"><img src="'+s.dataUri+'" style="left:'+(-v[0]*sc)+'px;top:'+(-v[1]*sc)+'px;width:'+(W*sc)+'px"></div>'
  +s.marks.map((m,i)=>{let L=(m.box[0]-v[0])*sc,T=(m.box[1]-v[1])*sc,Wb=m.box[2]*sc,Hb=m.box[3]*sc;const MIN=40;if(Wb<MIN){L-=(MIN-Wb)/2;Wb=MIN;}if(Hb<MIN){T-=(MIN-Hb)/2;Hb=MIN;}return '<div class="mk '+(k>=i+1?'on':'')+'" style="left:'+L+'px;top:'+T+'px;width:'+Wb+'px;height:'+Hb+'px"><b>'+(i+1)+'</b></div>';}).join('')+'</div>'
  +(s.marks.map((m,i)=>k===i+1?'<div class="cap2 on">'+esc(m.label)+'</div>':'').join(''));}
 else {h='<div class="big">'+s.text.split('*').map((p,i)=>i%2?'<em>'+esc(p)+'</em>':esc(p)).join('')+'</div>';}
 w.innerHTML=h;};
</script>`;

const wait = ms => new Promise(r => setTimeout(r, ms));
const sh = (cmd, a) => execFileSync(cmd, a, { stdio: ['ignore', 'pipe', 'pipe'] }).toString();
const dur = f => parseFloat(sh('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).trim());
const words = t => t.trim().split(/\s+/).length;

function voiceFile(text) {
  const key = crypto.createHash('sha1').update(text + (process.env.OPENAI_TTS_VOICE || '') + (process.env.OPENAI_TTS_MODEL || '')).digest('hex').slice(0, 20);
  const mp3 = path.join(CACHE, key + '.mp3');
  if (!fs.existsSync(mp3)) sh('python3', [path.join(__dirname, 'tts_openai.py'), spoken(text), mp3]);
  return mp3;
}

const ts = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = (s % 60).toFixed(3).padStart(6, '0'); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${x}`; };

async function render(browser, id) {
  const L = SCRIPTS[id];
  const badge = TRACK_OF(id);
  const scenes = [{ say: `Dans cette leçon : ${L.title}.`, show: { type: 'title', tag: badge, heading: L.title } }, ...L.scenes];
  for (const sc of scenes) {
    if (sc.show.type === 'shot') {
      const buf = fs.readFileSync(path.join(__dirname, 'screens', sc.show.src));
      sc.show.dataUri = 'data:image/png;base64,' + buf.toString('base64');
      sc.show.size = [buf.readUInt32BE(16), buf.readUInt32BE(20)];
    }
  }
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.setContent(HTML); await page.evaluate(() => document.fonts.ready);
  const work = fs.mkdtempSync('/tmp/exp-'); const segs = []; const cues = []; let t0 = 0;
  for (let si = 0; si < scenes.length; si++) {
    const sc = scenes[si];
    const n = await page.evaluate(x => window.steps(x), sc);
    let D, audio = null;
    if (VOICE) { audio = voiceFile(sc.say); D = dur(audio) + 0.7; } else D = Math.max(4.5, words(sc.say) / 2.4 + 0.8);
    // étapes : la première (titre seul) dure 12 % de la scène, le reste est réparti
    const stage = [], first = Math.min(1.6, D * 0.12), rest = (D - first) / Math.max(1, n - 1);
    const list = [];
    for (let k = 0; k < n; k++) {
      await page.evaluate(([x, kk, b]) => window.draw(x, kk, b), [sc, k, badge]);
      const png = path.join(work, `s${si}-${k}.png`); await page.screenshot({ path: png });
      list.push(`file '${png}'\nduration ${(k === 0 ? first : rest).toFixed(3)}`);
    }
    list.push(`file '${path.join(work, `s${si}-${n - 1}.png`)}'`);
    const lf = path.join(work, `l${si}.txt`); fs.writeFileSync(lf, list.join('\n'));
    const seg = path.join(work, `seg${si}.mp4`);
    const a = ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lf];
    if (audio) a.push('-i', audio, '-af', 'apad', '-shortest');
    a.push('-vf', 'fps=25,format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '27');
    if (audio) a.push('-c:a', 'aac', '-b:a', '96k', '-ar', '44100', '-ac', '1'); else a.push('-an');
    a.push('-t', D.toFixed(3), seg); sh('ffmpeg', a); segs.push(seg);
    // sous-titres : une phrase par repère, durée proportionnelle au nombre de caractères
    const sentences = sc.say.split(/(?<=[.!?…])\s+/).filter(Boolean); const tot = sentences.reduce((x, s) => x + s.length, 0); let c = t0;
    for (const s of sentences) { const d = (D - 0.5) * s.length / tot; cues.push(`${ts(c)} --> ${ts(c + d)}\n${s}`); c += d; }
    t0 += D;
  }
  const lst = path.join(work, 'all.txt'); fs.writeFileSync(lst, segs.map(s => `file '${s}'`).join('\n'));
  const mp4 = path.join(OUT, `e-${id}.mp4`);
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', mp4]);
  fs.writeFileSync(path.join(OUT, `e-${id}.vtt`), 'WEBVTT\n\n' + cues.join('\n\n') + '\n');
  fs.writeFileSync(path.join(OUT, `e-${id}.txt`), `${L.title}\n\n` + scenes.map(s => s.say).join('\n\n') + '\n');
  console.log('OK', id, Math.round(dur(mp4)) + ' s', Math.round(fs.statSync(mp4).size / 1024) + ' Ko', VOICE ? 'voix' : 'muet');
  await page.close(); fs.rmSync(work, { recursive: true, force: true });
}

(async () => {
  const browser = await chromium.launch();
  for (const id of Object.keys(SCRIPTS)) {
    if (ONLY.length && !ONLY.includes(id)) continue;
    try { await render(browser, id); } catch (e) { console.log('ÉCHEC', id, (e.stderr ? e.stderr.toString() : e.message).split('\n')[0]); }
  }
  await browser.close();
})();
