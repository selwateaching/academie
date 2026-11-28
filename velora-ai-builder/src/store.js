'use strict';
/**
 * Stockage des données : un fichier JSON (écriture atomique) + sauvegardes automatiques.
 * Interface asynchrone volontairement identique à celle d'une base distante (Firestore) :
 * on pourra changer de stockage sans toucher au reste du code.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('./config');

const COLLECTIONS = ['users', 'sessions', 'generations', 'exercises', 'submissions', 'invites', 'logs'];
let data = null;
let file, backupDir, timer = null;

function load() {
  fs.mkdirSync(config.dataDir, { recursive: true });
  backupDir = path.join(config.dataDir, 'backups');
  fs.mkdirSync(backupDir, { recursive: true });
  file = path.join(config.dataDir, 'db.json');
  data = {};
  if (fs.existsSync(file)) {
    try { data = JSON.parse(fs.readFileSync(file, 'utf8')); }
    catch (e) { fs.copyFileSync(file, file + '.corrompu-' + Date.now()); console.error('db.json illisible, copie conservée :', e.message); data = {}; }
  }
  for (const c of COLLECTIONS) data[c] = data[c] || {};
}

function flush() {
  timer = null;
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, file);
}
function schedule() { if (!timer) timer = setTimeout(flush, 150); }

const col = (name) => { if (!data) load(); if (!data[name]) throw new Error('collection inconnue ' + name); return data[name]; };
const clone = (o) => (o === undefined ? undefined : JSON.parse(JSON.stringify(o)));

const store = {
  init: load,
  async insert(name, doc) {
    const d = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...doc };
    col(name)[d.id] = clone(d); schedule(); return clone(d);
  },
  async get(name, id) { return clone(col(name)[id]); },
  async update(name, id, patch) {
    const cur = col(name)[id]; if (!cur) return null;
    Object.assign(cur, clone(patch), { updatedAt: new Date().toISOString() }); schedule(); return clone(cur);
  },
  /** Ajoute `delta` à un champ numérique de façon atomique (aucune interruption possible entre lecture et écriture). */
  async adjust(name, id, field, delta, min = null) {
    const cur = col(name)[id]; if (!cur) return null;
    const next = (Number(cur[field]) || 0) + delta;
    if (min !== null && next < min) return null;
    cur[field] = next; cur.updatedAt = new Date().toISOString(); schedule(); return next;
  },
  async purgeSessions() { const now = Date.now(); const s = col('sessions'); for (const k of Object.keys(s)) if (s[k].expires < now) delete s[k]; schedule(); },
  async unset(name, id, field) { const cur = col(name)[id]; if (cur) { delete cur[field]; schedule(); } },
  async remove(name, id) { delete col(name)[id]; schedule(); },
  async find(name, pred = () => true) { return Object.values(col(name)).filter(pred).map(clone); },
  async count(name, pred = () => true) { return Object.values(col(name)).filter(pred).length; },
  async log(userId, action, detail = {}) {
    const logs = col('logs');
    const entry = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), userId: userId || null, action, detail };
    logs[entry.id] = entry;
    const ids = Object.keys(logs);
    if (ids.length > 5000) { ids.sort((a, b) => logs[a].createdAt.localeCompare(logs[b].createdAt)).slice(0, ids.length - 5000).forEach((i) => delete logs[i]); }
    schedule();
  },
  /** Copie de sauvegarde datée ; on garde les 20 plus récentes. */
  async backup() {
    if (timer) { clearTimeout(timer); flush(); }
    const name = `db-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
    fs.copyFileSync(file, path.join(backupDir, name));
    const all = fs.readdirSync(backupDir).filter((f) => f.startsWith('db-')).sort();
    for (const old of all.slice(0, Math.max(0, all.length - 20))) fs.unlinkSync(path.join(backupDir, old));
    return name;
  },
  listBackups() { if (!data) load(); return fs.readdirSync(backupDir).filter((f) => f.startsWith('db-')).sort().reverse(); },
  flush() { if (timer) { clearTimeout(timer); flush(); } },
};

process.on('exit', () => { try { if (timer) flush(); } catch (_) {} });
module.exports = store;
