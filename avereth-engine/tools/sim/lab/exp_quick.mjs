import { build, play, pcC, outcome } from './gateway.mjs';
import { greedy, klite, utility, rollout, novice } from './policies.mjs';
const spec = { cls: 'warrior', level: 5, foes: [{ anchor: 'wolf', level: 5, count: 3 }], band: 'SHORT', potions: { hp: 2, res: 1 } };
for (const [name, mk] of [['greedy', greedy], ['klite', klite], ['utility', () => utility()], ['rollout', () => rollout({ samples: 8 })]]) {
  const t0 = performance.now(); const res = {}; let dec = 0;
  for (let s = 0; s < 10; s++) { const ctx = build(spec, 500 + s); const o = play(ctx, mk(), { trace: s === 0 }); res[o] = (res[o] || 0) + 1; dec += ctx.lab.decisions; if (s === 0) console.log(name, JSON.stringify(ctx.lab.trace.slice(0, 6))); }
  console.log(name, JSON.stringify(res), 'ms/fight', ((performance.now() - t0) / 10).toFixed(1), 'ms/decision', ((performance.now() - t0) / dec).toFixed(2));
}
