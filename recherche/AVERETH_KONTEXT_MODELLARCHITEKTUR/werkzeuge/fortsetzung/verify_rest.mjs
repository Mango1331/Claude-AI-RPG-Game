// Verify every settled, not yet verified F3 call against OpenRouter's generation record (provider checked).
import fs from 'node:fs';
import { createGuard } from '/home/user/cma/avereth-engine/tools/cma/guard.mjs';
import { readRoute, verifyCall } from '/home/user/cma/avereth-engine/tools/cma/openrouter.mjs';
const D = new URL('.', import.meta.url).pathname;
const ROUTES = { glm53: ['z-ai/glm-5.3-flash', 'wafer/us'], glm47: ['z-ai/glm-4.7-flash', 'cloudflare'], glm47off: ['z-ai/glm-4.7-flash', 'cloudflare'],
  oss20low: ['openai/gpt-oss-20b', 'coreweave/fp4'], oss20med: ['openai/gpt-oss-20b', 'coreweave/fp4'],
  qwen3a3b: ['qwen/qwen3-30b-a3b-instruct-2507', 'nebius/fp8'], mistral24: ['mistralai/mistral-small-3.2-24b-instruct', 'deepinfra/fp8'] };
const guard = createGuard({ ledger: `${D}../exp/ledger.jsonl` });
const rows = fs.readFileSync(guard.ledger, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
const by = new Map();
for (const r of rows) { const x = by.get(r.id) || {}; x[r.kind] = r; by.set(r.id, x); }
const routes = {};
let done = 0, left = 0;
for (const [id, x] of by) {
  if (x.verify || !x.settle?.generation) continue;
  const route = id.split('|')[1];
  routes[route] ??= await readRoute(...ROUTES[route]);
  const v = await verifyCall(guard, id, x.settle.generation, routes[route], { delays: [0, 2000, 5000] });
  if (v === null) left++; else done++;
}
console.log({ verified: done, stillProvisional: left, holds: [...by.values()].filter((x) => x.hold && !x.verify).length }, guard.summary());
