// Forschung E · Experiment V: validation against the five natural solo F1 clears (Mage, L1 start, level-ups inside
// the floor) and the effect of in-dungeon growth on the balance models. Usage: node run_grow.mjs <root> <out> [n]
import fs from 'node:fs'; import path from 'node:path';
import { lib } from './sim276lib.mjs';
const [root, out, nArg] = process.argv.slice(2); const N = Number(nArg || 60);
const L = await lib(root);
const MODELS = {
  M0_ist: {},
  M1_verteilt: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion'); return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b' })), ...rest]; } },
  M6_kombi: { slots: (sl) => { const m = sl.filter((x) => x.role === 'minion'); const rest = sl.filter((x) => x.role !== 'minion'); return [...m, ...m.map((x) => ({ ...x, id: x.id + '_b', count: [1, 2] })), ...rest.map((x) => ({ ...x, retinue: [{ anchor: m[0].anchor, count: 2 }] }))]; } },
};
const rows = [];
for (const [mn, mod] of Object.entries(MODELS)) for (const [d, fl] of [['loc.glimmerdeep_grotto', 1], ['loc.mossback_warrens', 1], ['loc.old_crown_catacombs', 1]])
  for (const cls of ['mage', 'warrior', 'rogue']) for (const grow of [false, true]) for (const [pn, pol] of [['none', { rest: 'none' }], ['rest', { rest: 'needed', restHp: 0.7, restRes: 0.5, maxRestH: 8 }]]) {
    const base = { cls, level: 1, kit: 'aoe', prof: 1, gear: 'starter', potions: pn === 'rest' ? 0 : 0 };
    const r = L.many(base, (k) => L.floorPlan(d, fl, `V|${d}|c${k}`, mod), N, { ...pol, grow });
    rows.push({ model: mn, dungeon: d, cls, grow, policy: pn, ...r });
  }
fs.writeFileSync(path.join(out, 'grow_results.json'), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(r.model, r.dungeon.slice(4, 14), r.cls.padEnd(7), r.grow ? 'grow' : 'fix ', r.policy.padEnd(4), 'clear', r.clear, 'death', r.death, 'rests', r.rests?.toFixed?.(2), 'h', r.restH?.toFixed?.(1), 'endL', r.endLevel?.toFixed?.(1));
