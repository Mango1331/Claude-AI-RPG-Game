import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fork, spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { catalog } from './catalog.mjs';
import { ROOT, loadEngine } from '../core/engine.mjs';
import { TASKS, loadTask } from '../core/tasks.mjs';
import { normaliseVariant } from '../core/variants.mjs';
import { checkCases, expandCases } from '../core/runner.mjs';
import { resolveProfile } from '../core/profiles.mjs';
import { metaBlock, SCHEMAS } from '../core/meta.mjs';

const data = await catalog();
const product = await loadEngine();
const assets = { '/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'],
  '/style.css': ['style.css', 'text/css'], '/range.svg': ['range.svg', 'image/svg+xml'] };
const write = (dir, name, obj) => fs.writeFileSync(path.join(dir, name), JSON.stringify(obj, null, 2) + '\n');
const requireThat = (ok, message) => { if (!ok) throw Error(message); };
const integer = (n, min, max) => Number.isSafeInteger(n) && n >= min && n <= max;
const record = value => value && typeof value === 'object' && !Array.isArray(value);

async function validate(config) {
  const { task, reps = 1, workers = 0, seed_base = 0, grid = {}, cases = [], variants = [] } = config;
  // The CLI also accepts arbitrary module paths. Never expose that feature over HTTP.
  requireThat(typeof task === 'string' && Object.hasOwn(TASKS, task), 'Unbekanntes Modul.');
  requireThat(integer(reps, 1, 100000) && Number.isSafeInteger(seed_base), 'Wiederholungen und Seed müssen ganze Zahlen sein.');
  requireThat(workers === 'auto' || integer(workers, 0, 64), 'Worker bitte zwischen 0 und 64 oder automatisch wählen.');
  requireThat(record(config.defaults ?? {}) && record(grid) && Array.isArray(cases) && cases.every(record)
    && Array.isArray(variants) && Array.isArray(config.pair_ignore ?? []), 'Ungültige Struktur der Konfiguration.');
  let total = reps * (variants.length || 1) * (cases.length || 1);
  for (const axis of Object.values(grid)) {
    requireThat(Array.isArray(axis) && axis.length, 'Jede Achse braucht mindestens einen Eintrag.');
    total *= axis.length;
  }
  requireThat(total <= 100000 && variants.length <= 64, 'Bitte auf höchstens 100.000 Läufe und 64 Varianten begrenzen.');
  const mod = await loadTask(task);
  const expanded = expandCases(config);
  checkCases(task, mod, expanded);
  for (const cs of expanded) {
    resolveProfile(cs.profile, cs.profile_overrides);
    if (mod.keys.includes('cls')) requireThat(Object.hasOwn(data.classes, cs.cls ?? (task === 'progression.ward' ? 'mage' : '')), 'Unbekannte oder fehlende Klasse.');
    if (task === 'travel.journey') requireThat(Object.hasOwn(data.places, cs.to), 'Bitte einen gültigen Zielort wählen.');
    if (cs.stats && typeof cs.stats === 'object') requireThat(Object.keys(cs.stats).length, 'Bitte mindestens ein Attribut gewichten.');
    if (cs.level != null) requireThat(integer(cs.level, 1, 29), 'Startlevel muss zwischen 1 und 29 liegen.');
    if (cs.kit instanceof Array) requireThat(new Set(cs.kit).size === 2 && cs.kit.length === 2 && cs.kit.every(k => data.pools[cs.cls ?? 'mage'].includes(k)), 'Bitte zwei verschiedene Startfähigkeiten der Klasse wählen.');
    if (cs.from || cs.to) requireThat(cs.from !== cs.to, 'Start und Ziel müssen verschieden sein.');
    if (cs.count != null) requireThat(integer(cs.count, 1, 100), 'Bitte die Gruppengröße prüfen.');
  }
  const ids = new Set(), originals = {};
  for (const variant of variants) {
    const v = normaliseVariant(variant);
    requireThat(typeof v.id === 'string' && !ids.has(v.id) && (v.product || v.id !== 'product'), 'Jede Variante braucht eine eindeutige Kennung.');
    ids.add(v.id);
    for (const patch of v.patches) {
      const target = data.targets[patch.target];
      requireThat(task !== 'econ.fast' && target && (target.choices
        ? patch.op === 'set' && target.choices.includes(patch.value) : Number.isFinite(patch.value)),
        'Ungültiger Spielwert für ' + patch.target);
      originals[patch.target] = target.original;
    }
  }
  return { total, originals, expanded };
}

function openLocal(value, folder = false) {
  const [cmd, ...args] = process.platform === 'win32'
    ? folder ? ['explorer.exe', value] : ['cmd.exe', '/d', '/c', 'start', '""', value]
    : [process.platform === 'darwin' ? 'open' : 'xdg-open', value];
  return new Promise((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: 'ignore', windowsHide: !folder });
    p.once('error', reject);
    // Explorer can stay alive for as long as its window is open.
    if (folder && process.platform === 'win32') {
      p.once('spawn', () => { p.unref(); resolve(); });
      return;
    }
    p.once('exit', code => code
      ? reject(Error('Automatisches Öffnen fehlgeschlagen. Bitte manuell öffnen: ' + value)) : resolve());
  });
}

let child, current, dir;
function persist() {
  write(dir, 'status.json', current);
}
function stop() {
  if (!child) return;
  current.state = 'stopping';
  persist();
  child.kill();
}
function start(config, { total, originals, expanded }) {
  requireThat(!child, 'Ein Versuch läuft bereits.');
  const id = new Date().toISOString().replace(/[:.]/g, '-') + '_' + config.task + '_' + randomUUID().slice(0, 8);
  const out = path.join(ROOT, 'sim-out', id);
  fs.mkdirSync(out, { recursive: true });
  write(out, 'config.json', config);
  write(out, 'cases.json', expanded.map(({ key, ...cs }) => cs));
  // These two preliminary files also make interrupted experiments reproducible.
  write(out, 'meta.json', metaBlock({ schema: SCHEMAS.result, engine: product, task: config.task, config }));
  dir = out;
  current = { id, task: config.task, state: 'running', complete: false, started: Date.now(), done: 0, total,
    originals, assumptions: [
      'Gleiche pair, rep und seed_base koppeln die Seeds aller Inhaltsvarianten. product ist der unveränderte Inhalt.',
      'Startlevel über 1 sind synthetisch. Profile steuern Entscheidungen. Weitere Annahmen stehen je nach Modul in setup, status_detail, assumptions und REPORT.md.',
      config.task === 'econ.fast' ? 'Statistisches Wirtschaftsmodell mit abstrakten Reisen und Kämpfen.' :
        'Szenarien und Gegneraufstellung sind Laboreinstellungen. PULSE II bestimmt Gefahren auf Reisen.',
    ] };
  persist();
  child = fork(new URL('./run.mjs', import.meta.url), [out], { cwd: ROOT, silent: true });
  let result, failure = '';
  child.stdout.resume();
  child.stderr.on('data', b => { failure = (failure + b).slice(-2000); });
  child.on('error', err => { failure = err.message; });
  child.on('message', msg => {
    if (msg.done) current.done = msg.done;
    if (msg.result) result = msg.result;
    if (msg.error) failure = msg.error;
  });
  child.once('close', code => {
    const stopped = current.state === 'stopping';
    child = null;
    current.ended = Date.now();
    current.complete = !stopped && code === 0 && result?.complete === true && current.done === total;
    current.state = stopped ? 'stopped' : current.complete ? 'finished' : 'error';
    if (current.state === 'error') current.error = failure || result?.errors?.[0]?.error || 'Unvollständige Serie. Bitte summary.json prüfen.';
    persist();
  });
}

async function body(req) {
  let text = '';
  req.setEncoding('utf8');
  for await (const chunk of req) {
    text += chunk;
    requireThat(text.length <= 1000000, 'Konfiguration zu groß.');
  }
  return JSON.parse(text, (key, value) => {
    requireThat(!['__proto__', 'constructor', 'prototype'].includes(key), 'Ungültiger Schlüssel.');
    return value;
  });
}
const server = http.createServer(async (req, res) => {
  const json = obj => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
  res.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'");
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const host = '127.0.0.1:' + server.address().port;
  try {
    requireThat(req.headers.host === host, 'Nur lokal erreichbar.');
    if (req.method === 'GET') {
      if (req.url === '/favicon.ico') { res.writeHead(204); return res.end(); }
      if (req.url === '/catalog') return json(data);
      if (req.url === '/status') return json(current || {});
      if (!Object.hasOwn(assets, req.url)) { res.writeHead(404); return res.end(); }
      const [file, type] = assets[req.url];
      res.setHeader('Content-Type', type + '; charset=utf-8');
      return res.end(fs.readFileSync(new URL(file, import.meta.url)));
    }
    requireThat(req.method === 'POST' && req.headers.origin === 'http://' + host &&
      req.headers['content-type'] === 'application/json', 'Nur Anfragen aus dem lokalen Labor sind erlaubt.');
    const config = await body(req);
    if (req.url === '/start' || req.url === '/validate') {
      const plan = await validate(config);
      if (req.url === '/validate') return json({ total: plan.total });
      start(config, plan);
    } else if (req.url === '/stop' && current && config.id === current.id) stop();
    else if (req.url === '/open' && current && config.id === current.id) await openLocal(dir, true);
    else throw Error('Versuch nicht gefunden.');
    json(current);
  } catch (e) { res.statusCode = 400; json({ error: e.message }); }
});
server.on('error', err => { console.error('Lokaler Start fehlgeschlagen:', err.message); process.exitCode = 1; });
server.listen(0, '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + server.address().port;
  console.log('Avereth Simulation Lab  ' + url + '\nFenster offen lassen. Beenden mit Strg+C.');
  if (!process.argv.includes('--no-open')) openLocal(url).catch(err => console.error(err.message, url));
});
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { stop(); server.close(); });
