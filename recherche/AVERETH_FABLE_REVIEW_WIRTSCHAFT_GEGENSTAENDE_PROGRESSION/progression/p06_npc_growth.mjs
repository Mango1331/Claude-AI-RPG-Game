// Companion progression vs a freshly generated person of the same level (archived User21 party campaign as the start state)
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { imp, P } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat } = await imp('src/host.js');
const { awardXp } = await imp('src/progression.js');
const { applyEvent } = await imp('src/state.js');
const { materialise } = await imp('src/engine.js');
const { Dice } = await imp('src/rng.js');
const { rankOf, deriveCharacter } = await imp('src/derived.js');
const { validateState } = await imp('src/validate.js');
const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276.jsonl.gz')).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const s = structuredClone(foldChat(chat).state);
const B = 'npc.brenna';
const sh = () => s.entities[B].sheet;
console.log('Brenna before: L', sh().level, 'xp', sh().xp, 'free', sh().free_points, 'stats', JSON.stringify(sh().stats), 'skills', Object.keys(sh().skills).join(','), 'generated.signature', sh().generated.signature, 'generated.rank', sh().generated.rank);
// product award: enough for Level 4 -> 15 (400+500+...+1400 = 9900, minus the 119 he has)
const ev = awardXp(sh(), 9900 - sh().xp, content, 'probe', B);
console.log('events:', ev.map(e => e.t).reduce((m, t) => (m[t] = (m[t] || 0) + 1, m), {}), '| kinds other than xp/level/stat:', ev.filter(e => !['xp.changed', 'level.up', 'stat.assigned'].includes(e.t)).length);
ev.forEach(e => applyEvent(s, e));
console.log('Brenna after: L', sh().level, 'xp', sh().xp, 'free', sh().free_points, 'stats', JSON.stringify(sh().stats), 'skills', Object.keys(sh().skills).join(','));
console.log('  generated.signature:', sh().generated.signature, '| generated.rank:', sh().generated.rank, '| rankOf(level):', rankOf(sh().level, content), '| loot.js:125 expression ->', sh().generated?.rank || rankOf(sh().level || 1, content));
console.log('  invariants:', validateState(s, content).filter(x => /brenna/.test(x)).join('; ') || 'none broken');
// a freshly generated adventurer (warrior) of the same level through the product's materialise
const dice = new Dice(s.rng.seed, s.rng.n);
const emit = (e) => applyEvent(s, e);
emit({ t: 'entity.created', d: { entity: { id: 'npc.fresh', kind: 'npc', name: 'Corin', descriptors: ['adventurer', 'warrior'], class: 'warrior', level: 15, status: 'alive', location: s.scene.location, at: s.scene.at, template: 'adventurer' } } });
materialise(s, content, dice, emit, 'npc.fresh');
const f = s.entities['npc.fresh'].sheet;
console.log('fresh L15 adventurer warrior: stats', JSON.stringify(f.stats), 'skills', Object.keys(f.skills).join(','), '| signature', f.generated.signature, '| generated.rank', f.generated.rank, '| template', f.template);
