// node trace3.mjs cls level foe count band kit seed [patchJSON]
import { loadEngine } from '../../../tools/sim/core/engine.mjs';
import { createAdventurer } from '../../../tools/sim/core/adventurer.mjs';
import { fight } from '../../../tools/sim/tactics/fight.mjs';
const [cls, level, foe, count, band, kit, seed, patch] = process.argv.slice(2);
const { c } = await loadEngine(patch ? [{ id: 'v', patches: JSON.parse(patch) }][0] : null);
const a = createAdventurer(c, { cls, level: +level, kit, stats: 'balanced', potions: { hp: +(process.env.POT ?? 1) } }, { seed: +seed, profile: 'natürlich' });
const npc = foe === 'bandit';
const r = fight(a, { tag: 't', foes: [{ ...(npc ? { npc: 'bandit' } : { anchor: foe }), level: +level, count: +count }], band, opening: 'foe' }, { path: 'play', trace: 'all', keepRecords: true });
console.log('outcome', r.outcome, 'rounds', r.rounds, 'hp', r.after?.hp);
for (const x of r.records || []) { const s = (x.strikes || []).map((k) => `${k.target}:${k.power}-${k.defense}=${k.final}${k.reduced ? '[' + k.reduced + ']' : ''}`).join(','); console.log(x.round, x.actor, x.kind, x.skill || x.item || x.dir || '', x.change || '', s, x.why ? '«' + x.why.slice(0, 70) + '»' : ''); }
