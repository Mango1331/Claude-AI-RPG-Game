// single probes of reasoning settings on the reference route (guarded like every call)
import fs from 'node:fs';
import { turns } from './select.mjs';
const T='/home/user/cma/avereth-engine';
const { createGuard } = await import(`${T}/tools/cma/guard.mjs`);
const { readRoute, runJob } = await import(`${T}/tools/cma/openrouter.mjs`);
const D=new URL('.', import.meta.url).pathname; const guard=createGuard({ledger:`${D}ledger.jsonl`});
const [model, provider, ...efforts]=process.argv.slice(2);
const route=await readRoute(model, provider);
const t=turns.find(t=>t.key==='ivo:211'); const r=t.extract.request;
for (const e of efforts) {
  const id=`PROBE|${model}|${provider}|${e}|${Date.now()}`;
  const row=await runJob({id, role:'extract', variant:'probe-'+e, messages:r.messages, max_tokens:r.max_tokens, temperature:r.temperature, reasoning: e==='omit'?null:e}, route, guard);
  fs.appendFileSync(`${D}results/PROBE.jsonl`, JSON.stringify({...row, exp:'PROBE', reasoningSet:e})+'\n');
  console.log(e, row.status, row.ok, row.error||'', 'compl', row.completion_tokens, 'reason', row.reasoning_tokens, 'ms', row.ms, 'usd', row.cost);
}
console.log(guard.summary());
