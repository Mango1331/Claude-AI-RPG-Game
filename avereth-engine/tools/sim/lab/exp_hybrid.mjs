// Experiment T1h: the hybrid policy (heuristic + selective portfolio rollout) on the T1 scenarios and seeds.
// node exp_hybrid.mjs <n> <out.json> [profile]
import fs from 'node:fs';
import { build, play, pcC } from './gateway.mjs';
import { hybrid } from './policies.mjs';
import { SCENARIOS } from './scenarios.mjs';
const [nArg, outFile, profile = 'balanced'] = process.argv.slice(2); const n = Number(nArg || 30); const rows = [];
for (const sc of SCENARIOS) {
  const t0 = performance.now(); const r = { scenario: sc.id, policy: `hybrid-${profile}`, n, win: 0, death: 0, fled: 0, unfinished: 0, decisions: 0, escalations: 0, perSeed: '' };
  for (let s = 0; s < n; s++) { const ctx = build(sc, 9000 + s); const o = play(ctx, hybrid({ profile })); r[o in r ? o : 'unfinished']++; r.decisions += ctx.lab.decisions; r.escalations += ctx.lab.escalations || 0; r.perSeed += o[0]; }
  r.ms = performance.now() - t0; r.msPerDecision = r.ms / r.decisions; r.escalationShare = r.escalations / r.decisions; rows.push(r);
  console.log(`${sc.id.padEnd(26)} ${r.policy.padEnd(16)} win ${String(r.win).padStart(3)} death ${String(r.death).padStart(3)} fled ${String(r.fled).padStart(3)} ms/dec ${r.msPerDecision.toFixed(1)} escalated ${(100 * r.escalationShare).toFixed(0)} %`);
}
if (outFile) fs.writeFileSync(outFile, JSON.stringify({ rows }, null, 1));
