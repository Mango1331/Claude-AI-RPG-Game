// The shared runner (D9, U13, Reise §5): cases × variants × repetitions, paired seeds, optional worker threads,
// JSONL rows + summary + meta (+ REPORT.md and further files of the task). A task is a module function run(caseSpec, ctx) → row fields; tasks are registered in
// core/tasks.mjs or named as "<module path>#<export>".
//
// Config (JSON):
//   {task, reps=1, seed_base=0, defaults={}, grid={axis:[values]}, cases=[{...}], variants=[null|{id,patches,lab}],
//    pair_ignore=[case keys that keep the seed], workers=0, trace=false}
// Every case is defaults ⊕ grid point ⊕ explicit case. Its pair key is the case without variant and repetition: all
// variants of one case and repetition get the same engine seed (common random numbers). Rows are written in a fixed
// order (case, variant, repetition), so a rerun is byte-identical (no timestamps, timings go to perf.json).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { loadEngine } from './engine.mjs';
import { caseSeed, seedOf, streams } from './rng.mjs';
import { resolveProfile } from './profiles.mjs';
import { metaBlock, SCHEMAS } from './meta.mjs';
import { loadTask } from './tasks.mjs';

import { stable } from './cells.mjs';

/** Expand a config into case specs (without variant), each with id and pair key. */
export function expandCases(config) {
  const grid = Object.entries(config.grid || {});
  let points = [{}];
  for (const [axis, values] of grid) points = points.flatMap((p) => values.map((v) => ({ ...p, [axis]: v })));
  const explicit = config.cases?.length ? config.cases : [{}];
  const out = [];
  for (const p of points) for (const e of explicit) {
    const spec = { ...(config.defaults || {}), ...p, ...e };
    const key = stable(Object.fromEntries(Object.entries(spec).filter(([k]) => k !== 'id')));
    // pair_ignore: case keys that do not change the seed (e.g. "path": play and core on the same dice)
    const pairKey = stable(Object.fromEntries(Object.entries(spec).filter(([k]) => k !== 'id' && !(config.pair_ignore || []).includes(k))));
    out.push({ ...spec, id: spec.id ? (points.length > 1 ? `${spec.id}|${stable(p)}` : spec.id) : `c${seedOf(key).toString(36)}`, pair: seedOf(pairKey).toString(36), key });
  }
  const ids = new Set(out.map((x) => x.id));
  if (ids.size !== out.length) throw Error('case ids must be unique');
  return out;
}

// keys every task takes: the case's name and pairing (runner), the profile (runJob resolves it)
export const COMMON_KEYS = ['id', 'pair', 'key', 'label', 'profile', 'profile_overrides'];
/**
 * ASL-R04: one check of a config's cases for every task: a key the task does not read is a configuration error before
 * any job runs (no silent default); task.keys lists what it reads, task.check adds its own value checks.
 */
export function checkCases(id, task, cases) {
  if (!task.keys) return;
  const known = new Set([...COMMON_KEYS, ...task.keys]), bad = new Map();
  for (const cs of cases) {
    for (const k of Object.keys(cs)) if (!known.has(k) && cs[k] !== undefined) bad.set(k, (bad.get(k) || 0) + 1);
    if (task.check) task.check(cs);
  }
  if (bad.size) throw Error(`config: ${id} does not take ${[...bad.keys()].map((k) => `"${k}"`).join(', ')} (it takes ${task.keys.join(', ')}; and ${COMMON_KEYS.filter((k) => !['pair', 'key'].includes(k)).join(', ')})`);
}

/** The jobs of a config in output order. */
export function jobsOf(config) {
  const cases = expandCases(config);
  const variants = config.variants?.length ? config.variants : [null];
  const reps = config.reps ?? 1;
  const jobs = [];
  cases.forEach((cs, ci) => variants.forEach((v, vi) => { for (let rep = 0; rep < reps; rep++) jobs.push({ ci, vi, rep }); }));
  return { cases, variants, jobs };
}

/** Run one job in this thread. */
export async function runJob(config, cases, variants, job) {
  const cs = cases[job.ci];
  const engine = await loadEngine(variants[job.vi]);
  const task = await loadTask(config.task);
  const seed = caseSeed(cs.pair, job.rep, config.seed_base ?? 0);
  const profile = resolveProfile(cs.profile, cs.profile_overrides || {});
  const ctx = { engine, c: engine.c, seed, rep: job.rep, profile, streams: streams(seed), trace: !!config.trace };
  let row;
  try {
    row = await task.run(cs, ctx);
  } catch (e) {
    row = { status: 'error', error: String(e?.message || e).slice(0, 400) };
    if (config.throw) throw e;
  }
  // spec: the case's effective parameters (defaults ⊕ grid point ⊕ case), the key of cells and pairs (core/cells.mjs)
  const { id: _id, pair: _pair, key: _key, ...spec } = cs;
  return { case: cs.id, pair: cs.pair, rep: job.rep, variant: engine.variant.id, content_hash: engine.contentHash.slice(0, 16), seed, profile: profile.name, status: 'ok', ...row, spec };
}

/** Run a config: returns {rows, summary, meta}; with out writes results.jsonl, summary.json, meta.json, perf.json. */
export async function run(config, { out = null, workers = config.workers ?? 0, log = () => {}, onRow = null } = {}) {
  const t0 = performance.now();
  const { cases, variants, jobs } = jobsOf(config);
  const task = await loadTask(config.task);
  checkCases(config.task, task, cases);
  let rows;
  const n = Math.min(workers === 'auto' ? os.availableParallelism() : workers, jobs.length);
  if (n > 1) rows = await inWorkers(config, jobs, n, log, onRow);
  else { rows = []; for (const [i, j] of jobs.entries()) { rows.push(await runJob(config, cases, variants, j)); onRow?.(rows[i]); if ((i + 1) % 50 === 0) log(`${i + 1}/${jobs.length}`); } }
  const engines = await Promise.all(variants.map((v) => loadEngine(v)));
  const meta = { ...metaBlock({ schema: SCHEMAS.result, engine: engines[0], task: config.task, config }), variants: engines.map((e) => metaBlock({ schema: SCHEMAS.result, engine: e, task: config.task }).variant), cases: cases.length, reps: config.reps ?? 1 };
  // valid and failed rows openly (ASL-06): a series with failed rows is incomplete, its comparisons are not passed
  const failed = rows.filter((r) => r.status !== 'ok');
  const runner = { rows: rows.length, ok: rows.length - failed.length, error: failed.length, complete: failed.length === 0,
    errors: failed.slice(0, 20).map((r) => ({ case: r.case, variant: r.variant, rep: r.rep, seed: r.seed, error: r.error })) };
  const summary = { schema: SCHEMAS.summary, task: config.task, runner, ...(task.summarize ? task.summarize(rows, { cases, variants: engines.map((e) => e.variant.id), config }) : generic(rows)) };
  const perf = { jobs: jobs.length, workers: n > 1 ? n : 1, ms: Math.round(performance.now() - t0) };
  if (out) {
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, 'results.jsonl'), rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
    fs.writeFileSync(path.join(out, 'summary.json'), JSON.stringify(summary, null, 1) + '\n');
    fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(meta, null, 1) + '\n');
    fs.writeFileSync(path.join(out, 'perf.json'), JSON.stringify(perf) + '\n');
    if (task.report) {
      const warn = runner.complete ? '' : `> **Incomplete series: ${runner.error} of ${runner.rows} rows failed.** Cells and comparisons that miss rows are not valid results; the failed rows are listed in summary.json (runner.errors).\n\n`;
      fs.writeFileSync(path.join(out, 'REPORT.md'), warn + task.report(summary, meta) + '\n');
    }
    fs.writeFileSync(path.join(out, 'cases.json'), JSON.stringify(cases.map(({ key: _k, ...x }) => x), null, 1) + '\n');
    // further files of a task (e.g. tactics.fight: econ_combat.json for the economy lab)
    if (task.files) for (const [name, body] of Object.entries(task.files(summary, meta) || {})) fs.writeFileSync(path.join(out, name), JSON.stringify(body, null, 1) + '\n');
  }
  return { rows, summary, meta, perf };
}

function generic(rows) {
  const by = {};
  for (const r of rows) (by[r.status] ||= 0), by[r.status]++;
  return { rows: rows.length, status: by };
}

async function inWorkers(config, jobs, n, log, onRow) {
  const file = fileURLToPath(new URL('./worker.mjs', import.meta.url));
  const parts = Array.from({ length: n }, () => []);
  jobs.forEach((j, i) => parts[i % n].push({ ...j, i }));
  const results = new Array(jobs.length);
  let done = 0;
  await Promise.all(parts.map((part) => new Promise((resolve, reject) => {
    const w = new Worker(file, { workerData: { config, jobs: part } });
    w.on('message', (m) => {
      if (!m.row) return;
      results[m.i] = m.row;
      try { onRow?.(m.row); } catch (e) { reject(e); }
      if (++done % 50 === 0) log(`${done}/${jobs.length}`);
    });
    w.on('error', reject);
    w.on('exit', (code) => (code ? reject(Error(`worker exit ${code}`)) : resolve()));
  })));
  return results;
}
