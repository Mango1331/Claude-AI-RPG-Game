// F3: extractor comparison of smaller models on the .300 engine. Each run is the product's own extraction path
// (runExtraction: one call, one emergency retry on an unusable answer) on the chat of a recorded II-B reply, with one
// fixed OpenRouter route per model (no fallback), every call through the shared budget guard. What counts is what the
// engine accepted and booked.
import fs from 'node:fs'; import zlib from 'node:zlib'; import path from 'node:path';
const E = '/home/user/cma/avereth-engine';
const { loadContentPack } = await import(`${E}/src/content.js`);
const { runExtraction, applyExtraction, extractionRequest } = await import(`${E}/src/v4/runtime.js`);
const { rec } = await import(`${E}/src/host.js`);
const B = await import(`${E}/tools/bench_extract.mjs`);
const { createGuard, maxCost } = await import(`${E}/tools/cma/guard.mjs`);
const { readRoute, runJob } = await import(`${E}/tools/cma/openrouter.mjs`);
const D = new URL('.', import.meta.url).pathname;
const content = await loadContentPack(async (f) => JSON.parse(fs.readFileSync(path.join(E, 'content', f), 'utf8')));
export const ROUTES = {
  glm53: ['z-ai/glm-5.3-flash', 'wafer/us', 'low'],
  glm47: ['z-ai/glm-4.7-flash', 'cloudflare', null],
  glm47off: ['z-ai/glm-4.7-flash', 'cloudflare', 'none'],
  oss20low: ['openai/gpt-oss-20b', 'coreweave/fp4', 'low'],
  oss20med: ['openai/gpt-oss-20b', 'coreweave/fp4', 'medium'],
  qwen3a3b: ['qwen/qwen3-30b-a3b-instruct-2507', 'nebius/fp8', null],
  mistral24: ['mistralai/mistral-small-3.2-24b-instruct', 'deepinfra/fp8', null],
};
const args = process.argv.slice(2);
const flag = (n, d) => (args.find((a) => a.startsWith(`--${n}=`)) || `--${n}=${d}`).split('=')[1];
const dry = args.includes('--dry'), conc = Number(flag('conc', 6)), reps = Number(flag('reps', 2));
const only = flag('routes', Object.keys(ROUTES).join(',')).split(',');
const situations = JSON.parse(fs.readFileSync(`${D}situations.json`));
const chats = Object.fromEntries(situations.map((key) => [key, JSON.parse(zlib.gunzipSync(fs.readFileSync(`${D}../x3/chats/${key.replace(':', '_')}.json.gz`)))]));
const LEDGER = `${D}../exp/ledger.jsonl`;
const guard = createGuard({ ledger: LEDGER });
const OUT = `${D}results.jsonl`;
const prior = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : [];
const done = new Set(prior.filter((r) => !r.providerFailure).map((r) => `${r.route}|${r.key}|${r.rep}`));
const ledgerIds = new Set(fs.readFileSync(LEDGER, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l).id));
const fresh = (id) => { let k = 1, x = id; while (ledgerIds.has(x)) x = `${id}@a${++k}`; ledgerIds.add(x); return x; };

const compact = (e) => [e.t, JSON.stringify(e.d ?? null).slice(0, 400)];
const booked = (msg) => (rec(msg)?.events || []).filter((e) => !['extract.applied', 'extract.failed'].includes(e.t));

// reference: the original live answer (GLM-5.3-Flash low, II-B) applied by the .300 engine
const refFile = `${D}reference.json`;
const reference = fs.existsSync(refFile) ? JSON.parse(fs.readFileSync(refFile)) : {};
for (const key of situations) {
  if (reference[key]) continue;
  const x = chats[key], c = B.pendingChat(x.chat, x.i), req = extractionRequest(c, x.i, content);
  const p = B.readPhysical(x.original, req, content, c[x.i].mes);
  if (p.valid) applyExtraction(c, x.i, content, p, { hash: req.hash, readGuildOnArrival: true });
  reference[key] = { valid: p.valid, world: B.worldEvidence(c, x.i).state, events: booked(c[x.i]).map(compact), reply: c[x.i].mes, before: B.worldEvidence(B.pendingChat(x.chat, x.i), x.i - 1).state };
}
fs.writeFileSync(refFile, JSON.stringify(reference));

const jobs = [];
for (let rep = 1; rep <= reps; rep++) for (const key of situations) for (const route of only) if (!done.has(`${route}|${key}|${rep}`)) jobs.push({ route, key, rep });
const routes = {};
for (const r of only) routes[r] = await readRoute(ROUTES[r][0], ROUTES[r][1]);
if (dry) {
  const pc = (m) => m.reduce((n, x) => n + String(x.content).length + 16, 0);
  let sum = 0;
  for (const j of jobs) { const x = chats[j.key], c = B.pendingChat(x.chat, x.i), req = extractionRequest(c, x.i, content); sum += 2 * maxCost({ promptChars: pc(req.messages) + 3000, maxTokens: 4000, price: routes[j.route].bound }); }
  console.log(JSON.stringify({ jobs: jobs.length, worstCaseReserveSum: +sum.toFixed(4), routes: Object.fromEntries(Object.entries(routes).map(([k, v]) => [k, `${v.model}@${v.provider} ${v.price.prompt.toFixed(3)}/${v.price.completion.toFixed(3)} bound ${v.bound.prompt.toFixed(3)}/${v.bound.completion.toFixed(3)} ctx ${v.context}`])), guard: guard.summary() }));
  process.exit(0);
}
console.log(`[F3] ${jobs.length} runs, guard`, JSON.stringify(guard.summary()));
let next = 0, stop = null, n = 0;
async function one(j) {
  const [model, provider, reasoning] = ROUTES[j.route];
  const x = chats[j.key], c = B.pendingChat(x.chat, x.i);
  const calls = [];
  const t0 = Date.now();
  const llm = async ({ messages, purpose, temperature, maxTokens }) => {
    const id = fresh(`F3|${j.route}|${j.key}|r${j.rep}|${purpose}`);
    const row = await runJob({ id, role: 'extract', variant: j.route, situation: j.key, rep: j.rep, messages, max_tokens: maxTokens, temperature, reasoning, stream: false }, routes[j.route], guard, { timeoutMs: 300000 });
    calls.push({ purpose, ok: row.ok, status: row.status, error: row.error, ms: row.ms, finish: row.finish, prompt_tokens: row.prompt_tokens, completion_tokens: row.completion_tokens, reasoning_tokens: row.reasoning_tokens, cost: row.cost, verified: row.verified ?? null, servedBy: row.servedBy, chars: row.content?.length ?? 0, content: row.content });
    if (!row.ok && (row.held || row.status >= 400 || row.error)) {
      if (row.content === '' && row.status === 200 && !row.error) return { content: '', finish_reason: row.finish, usage: null };
      throw Object.assign(new Error(row.error || `HTTP ${row.status}`), { code: 'LLM_PROVIDER', status: row.status });
    }
    return { content: row.content, finish_reason: row.finish, usage: { prompt_tokens: row.prompt_tokens, completion_tokens: row.completion_tokens, completion_tokens_details: { reasoning_tokens: row.reasoning_tokens } } };
  };
  const result = await runExtraction(c, x.i, content, llm, { readGuildOnArrival: true });
  const r = rec(c[x.i]);
  const ev = booked(c[x.i]);
  const world = B.worldEvidence(c, x.i).state;
  const providerFailure = calls.some((k) => !k.ok && k.status !== 200);
  return {
    key: j.key, route: j.route, rep: j.rep, model, provider, reasoning, status: r?.extraction?.status ?? null, emergency: !!r?.extraction?.emergency, recovery: r?.extraction?.recovery ?? null,
    error: r?.extraction?.error ?? null, changed: !!result?.changed, events: ev.map(compact), types: [...new Set(ev.map((e) => e.t))], rejectedDeltas: ev.filter((e) => e.t === 'delta.rejected').length,
    worldDiffRef: B.summaryDiff(reference[j.key].world, world), world, calls, ms: Date.now() - t0, providerFailure,
  };
}
async function worker() {
  while (!stop && next < jobs.length) {
    const j = jobs[next++];
    try {
      const row = await one(j);
      fs.appendFileSync(OUT, JSON.stringify(row) + '\n');
      n++;
      if (n % 12 === 0) console.log(`[F3] ${n}/${jobs.length}`, JSON.stringify(guard.summary()));
      if (row.providerFailure) console.log('PROVIDER', j.route, j.key, j.rep, row.calls.map((k) => `${k.status}:${k.error}`).join(' | '));
    } catch (err) {
      if (err.code === 'BUDGET') { stop = err; console.log('STOP', j.route, j.key, err.message); }
      else { console.log('ERROR', j.route, j.key, j.rep, err.message); fs.appendFileSync(OUT, JSON.stringify({ ...j, providerFailure: true, harnessError: err.message }) + '\n'); }
    }
  }
}
await Promise.all(Array.from({ length: conc }, worker));
console.log(`[F3] finished ${n}`, JSON.stringify(guard.summary()), stop ? `STOPPED: ${stop.message}` : '');
