import fs from 'node:fs';
import { build, ROUTES } from './experiments.mjs';
const T = '/home/user/cma/avereth-engine';
const { createGuard, maxCost } = await import(`${T}/tools/cma/guard.mjs`);
const { readRoute, runJob } = await import(`${T}/tools/cma/openrouter.mjs`);
const [name, ...flags] = process.argv.slice(2);
const dry = flags.includes('--dry'), conc = Number((flags.find(f => f.startsWith('--conc=')) || '--conc=3').slice(7)), limitN = Number((flags.find(f => f.startsWith('--n=')) || '--n=0').slice(4));
const D = new URL('.', import.meta.url).pathname;
const guard = createGuard({ ledger: `${D}ledger.jsonl` });
const outFile = `${D}results/${name}.jsonl`; fs.mkdirSync(`${D}results`, { recursive: true });
const prior = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)) : [];
const done = new Set(prior.filter(r => r.ok).map(r => r.job ?? r.id));
// a job tried before keeps its ledger id; a new attempt gets its own id (the ledger never reuses one)
const ledgerIds = new Set(fs.existsSync(`${D}ledger.jsonl`) ? fs.readFileSync(`${D}ledger.jsonl`, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l).id) : []);
const attemptId = (id) => { let k = 1, x = id; while (ledgerIds.has(x)) x = `${id}@a${++k}`; return x; };
let jobs = build(name).filter(j => !done.has(j.id)).map(j => ({ ...j, job: j.id, id: attemptId(j.id) }));
if (limitN) jobs = jobs.slice(0, limitN);
const routes = {};
for (const r of new Set(jobs.map(j => j.route))) routes[r] = dry ? { model: ROUTES[r][0], provider: ROUTES[r][1], price: { prompt: 1, completion: 1 } } : await readRoute(...ROUTES[r]);
if (dry) {
  const pc = (m) => m.reduce((n, x) => n + String(x.content).length + 16, 0);
  const real = await Promise.all([...new Set(jobs.map(j => j.route))].map(async r => [r, await readRoute(...ROUTES[r])]));
  const R = Object.fromEntries(real);
  const sum = jobs.reduce((s, j) => s + maxCost({ promptChars: pc(j.messages), maxTokens: j.max_tokens, price: R[j.route].price }), 0);
  console.log(JSON.stringify({ name, jobs: jobs.length, done: done.size, maxReserveSum: +sum.toFixed(4), routes: Object.fromEntries(real.map(([k, v]) => [k, `${v.model}@${v.provider} ${v.price.prompt.toFixed(3)}/${v.price.completion.toFixed(3)}`])), guard: guard.summary() }));
  process.exit(0);
}
console.log(`[${name}] ${jobs.length} jobs, done ${done.size}, guard`, guard.summary());
let i = 0, stop = null, n = 0;
async function worker() {
  while (!stop && i < jobs.length) {
    const j = jobs[i++];
    try {
      const row = await runJob(j, routes[j.route], guard);
      fs.appendFileSync(outFile, JSON.stringify({ ...row, job: j.job, exp: name, situation: j.situation, rep: j.rep, variant: j.variant, role: j.role, reasoningSet: j.reasoning, stream: j.stream }) + '\n');
      n++;
      if (n % 10 === 0) console.log(`[${name}] ${n}/${jobs.length}`, JSON.stringify(guard.summary()));
      if (!row.ok) console.log('NOT OK', j.id, row.status, row.error);
    } catch (err) {
      if (err.row) fs.appendFileSync(outFile, JSON.stringify({ ...err.row, exp: name, stopped: true }) + '\n');
      stop = err; console.log('STOP', j.id, err.message);
    }
  }
}
await Promise.all(Array.from({ length: conc }, worker));
console.log(`[${name}] finished ${n}`, JSON.stringify(guard.summary()), stop ? `STOPPED: ${stop.message}` : '');
