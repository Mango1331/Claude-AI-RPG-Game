#!/usr/bin/env node
// Adventure Simulation Lab · one entry point.
//   node tools/sim/cli.mjs run <config.json> [--out <dir>] [--workers <n|auto>] [--reps <n>]
//   node tools/sim/cli.mjs tasks                 list the registered tasks
//   node tools/sim/cli.mjs test                  the lab's own tool tests (node --test tools/sim/**/*.test.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { run } from './core/runner.mjs';
import { TASKS } from './core/tasks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d = null) => { const i = args.indexOf('--' + k); return i < 0 ? d : args[i + 1]; };

async function main() {
  const cmd = args[0];
  if (cmd === 'tasks') { for (const k of Object.keys(TASKS).sort()) console.log(k); return; }
  if (cmd === 'test') {
    const files = [];
    const walk = (d) => { for (const n of fs.readdirSync(d)) { const p = path.join(d, n); if (fs.statSync(p).isDirectory()) walk(p); else if (n.endsWith('.test.mjs')) files.push(p); } };
    walk(HERE);
    const r = spawnSync(process.execPath, ['--test', ...files.sort()], { stdio: 'inherit' });
    process.exitCode = r.status; return;
  }
  if (cmd === 'run') {
    const file = args[1];
    if (!file) throw Error('usage: cli.mjs run <config.json>');
    const config = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (opt('reps')) config.reps = Number(opt('reps'));
    const workers = opt('workers') === 'auto' ? 'auto' : Number(opt('workers', config.workers ?? 0));
    const out = path.resolve(opt('out', path.join('sim-out', path.basename(file, '.json'))));
    const r = await run(config, { out, workers, log: (m) => process.stderr.write(m + '\n') });
    const s = r.summary.runner;
    console.log(`${s.rows} rows · ${s.ok} ok · ${s.error} failed · ${r.perf.ms} ms · ${out}`);
    // an incomplete series is no passed run (ASL-06)
    if (s.error) { console.error(`incomplete: ${s.error} failed rows (summary.json runner.errors)`); process.exitCode = 2; }
    return;
  }
  console.log('usage: cli.mjs run <config.json> [--out dir] [--workers n|auto] | tasks | test');
}
if (import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().catch((e) => { console.error(e.stack || e.message); process.exitCode = 1; });
