// Balancing I/II: one fight's booked actions, bands and damage. POLICY=tactical|heuristic POT=n
// node tools/sim/balance1/trace.mjs cls level foe count band kit seed [patchJSON]
import { loadEngine } from '../core/engine.mjs';
import { createAdventurer } from '../core/adventurer.mjs';
import { fight } from '../tactics/fight.mjs';
const [cls, level, foe, count, band, kit, seed, patch] = process.argv.slice(2);
const { c } = await loadEngine(patch ? { id: 'v', patches: JSON.parse(patch) } : null);
const policy = process.env.POLICY || 'heuristic';
const a = createAdventurer(c, { cls, level: +level, kit: kit.includes(',') ? kit.split(',') : kit, stats: process.env.STATS || 'balanced', potions: { hp: +(process.env.POT ?? 1) } }, { seed: +seed, profile: 'natürlich', ...(policy !== 'heuristic' ? {} : {}) });
if (policy !== 'heuristic') a.profile.tactics = { ...a.profile.tactics, policy };
const npc = foe === 'bandit';
const r = fight(a, { tag: 't', foes: [{ ...(npc ? { npc: 'bandit' } : { anchor: foe }), level: +level + +(process.env.GAP || 0), count: +count }], band, opening: 'foe' }, { path: 'play', trace: 'all', keepRecords: true });
console.log('outcome', r.outcome, 'rounds', r.rounds, 'hp', r.after?.hp, 'potions', r.items_used?.length ?? r.items_used);
for (const d of r.trace || []) if (d) console.log('  decide', JSON.stringify(d.booked || d.act || {}).slice(0, 140), d.why || '', d.rejected?.length ? 'rejected:' + d.rejected.map((x) => x.reason).join('|').slice(0, 120) : '');
for (const x of r.records || []) { const s = (x.strikes || []).map((k) => `${k.target}:${k.power}-${k.defense}=${k.final}`).join(','); console.log(x.round, x.actor, x.kind, x.skill || x.item || x.dir || '', x.change || x.reposition || '', s); }
