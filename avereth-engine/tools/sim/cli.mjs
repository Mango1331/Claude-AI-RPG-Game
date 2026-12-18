#!/usr/bin/env node
// Adventure Simulation Lab · one entry point.
//   node tools/sim/cli.mjs run <config.json> [--out <dir>] [--workers <n|auto>] [--reps <n>]
//   node tools/sim/cli.mjs replay <config.json> --case <id> --rep <n> [--variant <id>] [--trace all|sample] [--out f]
//                                                one row again on its own seed, with the decision records of its fights
//   node tools/sim/cli.mjs tasks                 list the registered tasks
//   node tools/sim/cli.mjs test                  the lab's own tool tests (node --test tools/sim/**/*.test.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { run, jobsOf, runJob } from './core/runner.mjs';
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
  if (cmd === 'replay') {
    // the same case, repetition and variant: the seed comes from the case's pair key and the repetition, so the row is
    // the one of the series; only trace is added (it changes no pair key)
    const config = JSON.parse(fs.readFileSync(args[1], 'utf8'));
    const { cases, variants } = jobsOf(config);
    const ci = cases.findIndex((x) => x.id === opt('case')), rep = Number(opt('rep', 0));
    if (ci < 0) throw Error(`no case ${opt('case')} (cases: ${cases.map((x) => x.id).join(', ')})`);
    const vi = opt('variant') ? variants.findIndex((v) => (v?.id ?? 'product') === opt('variant')) : 0;
    if (vi < 0) throw Error(`no variant ${opt('variant')}`);
    cases[ci] = { ...cases[ci], trace: opt('trace', 'all') };
    const row = await runJob({ ...config, throw: true }, cases, variants, { ci, vi, rep });
    const text = JSON.stringify(row, null, 1) + '\n';
    if (opt('out')) { fs.writeFileSync(opt('out'), text); console.log(`${row.case} rep ${rep} seed ${row.seed} · ${opt('out')}`); } else process.stdout.write(text);
    return;
  }
  console.log('usage: cli.mjs run <config.json> [--out dir] [--workers n|auto] | replay <config.json> --case <id> --rep <n> | tasks | test');
}
if (import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) main().catch((e) => { console.error(e.stack || e.message); process.exitCode = 1; });
