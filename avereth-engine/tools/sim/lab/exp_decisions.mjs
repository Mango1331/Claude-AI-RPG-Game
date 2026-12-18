// Experiment T1: decision quality of player policies on paired seeds (same fight seeds for every policy).
// node exp_decisions.mjs <n> <out.json> [scenarioFilter] [policyFilter]
import fs from 'node:fs';
import { build, play, pcC } from './gateway.mjs';
import { greedy, klite, kplus, utility, rollout, novice } from './policies.mjs';
const [nArg, outFile, scF, polF] = process.argv.slice(2);
const n = Number(nArg || 40);
import { SCENARIOS } from './scenarios.mjs';
export { SCENARIOS };
const POLICIES = {
  novice: () => novice({ seed: 3 }),
  greedy: () => greedy(),
  klite: () => klite(),
  'k-v2order': () => klite({ multikill: false }),
  kplus: () => kplus(),
  'kplus-noverify': () => kplus({ verify: false }),
  utility: () => utility({ samples: 4 }),
  'rollout-bal': () => rollout({ profile: 'balanced', samples: 8, k: 4 }),
  'rollout-caut': () => rollout({ profile: 'cautious', samples: 8, k: 4 }),
  'rollout-aggr': () => rollout({ profile: 'aggressive', samples: 8, k: 4 }),
  'rollout-portfolio': () => rollout({ profile: 'balanced', samples: 8, k: 4, portfolio: [() => kplus({ flee: false }), () => greedy()] }),
  'rollout-portfolio-aggr': () => rollout({ profile: 'aggressive', samples: 8, k: 4, portfolio: [() => kplus({ flee: false }), () => greedy()] }),
  'rollout-perfect': () => rollout({ profile: 'balanced', samples: 1, k: 4, perfect: true }),
};
const rows = [];
for (const sc of SCENARIOS.filter((s) => !scF || s.id.includes(scF))) for (const [pn, mk] of Object.entries(POLICIES).filter(([p]) => !polF || polF.split(',').includes(p))) {
  const t0 = performance.now(); const r = { scenario: sc.id, policy: pn, n, win: 0, death: 0, fled: 0, unfinished: 0, hpEnd: 0, rounds: 0, potHp: 0, potRes: 0, decisions: 0, illegal: 0, perSeed: [] };
  for (let s = 0; s < n; s++) {
    const ctx = build(sc, 9000 + s); const o = play(ctx, mk());
    r[o === 'win' ? 'win' : o === 'death' ? 'death' : o === 'fled' ? 'fled' : 'unfinished']++;
    const pc = pcC(ctx); if (o === 'win') r.hpEnd += pc.current.hp / pc.fixed.max_hp;
    r.rounds += ctx.enc.round; r.potHp += ctx.lab.potionsUsed.hp; r.potRes += ctx.lab.potionsUsed.res; r.decisions += ctx.lab.decisions; r.illegal += ctx.lab.illegal || 0;
    r.perSeed.push(o[0]);
  }
  r.ms = performance.now() - t0; r.msPerDecision = r.ms / Math.max(1, r.decisions); r.hpEnd = r.win ? r.hpEnd / r.win : null; r.rounds /= n; r.potHp /= n; r.potRes /= n; r.perSeed = r.perSeed.join('');
  rows.push(r);
  console.log(`${sc.id.padEnd(26)} ${pn.padEnd(13)} win ${String(r.win).padStart(3)} death ${String(r.death).padStart(3)} fled ${String(r.fled).padStart(3)} unf ${r.unfinished} hpEnd ${r.hpEnd?.toFixed(2)} rounds ${r.rounds.toFixed(1)} potHp ${r.potHp.toFixed(2)} ms/dec ${r.msPerDecision.toFixed(1)} illegal ${r.illegal}`);
}
if (outFile) fs.writeFileSync(outFile, JSON.stringify({ engine: JSON.parse(fs.readFileSync(new URL('../../../package.json', import.meta.url))).version, node: process.version, seeds: [9000, 9000 + n - 1], rows }, null, 1));
