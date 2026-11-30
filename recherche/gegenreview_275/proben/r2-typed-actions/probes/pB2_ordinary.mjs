// Probe B2: an Ordinary offer open while the slots fill up (three held, the offer made, a fourth gained after it).
import { ROOT, content, foldChat, AI } from './h.mjs';
const { campaign, say, inject } = await import(`${ROOT}/tests/v4/patch8_lib.js`);
const { definePassive, gainPassive } = await import(`${ROOT}/src/passives.js`);
const { engineEvidence, passiveOffers } = await import(`${ROOT}/src/v4/passive_growth.js`);
const { growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const ORIGIN = { kind: 'training', note: 'a test precondition' };
const unrated = (id, name, effects, more = {}) => ({ id, name, description: 'A test Passive.', origin: ORIGIN, rank: 'F', scope: 'always', effects, ...more });
const FOUR = [
  unrated('dyn.passive_iron_hide', 'Iron Hide', [{ kind: 'stat_bonus', stat: 'DEF', value: 2 }]),
  unrated('dyn.passive_deep_wells', 'Deep Wells', [{ kind: 'max_bonus', resource: 'mp', value: 10 }]),
  unrated('dyn.passive_keen_edge', 'Keen Edge', [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }]),
  unrated('dyn.passive_quiet_mind', 'Quiet Mind', [{ kind: 'core_stat_bonus', stat: 'WIL', value: 2 }]),
];
const ORD = { key: 'test.ordinary_relic', quality: 'ordinary', why: 'an ordinary quality of a test fixture', effects: [{ kind: 'core_stat_bonus', stat: 'AGI', value: 2 }] };
const named = (q, name) => JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name, flavor: 'x' })) });
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
for (const def of FOUR.slice(0, 3)) { inject(g, definePassive(g.state(), content, def).events); inject(g, gainPassive(g.state(), content, 'pc', def.id, 'test').events); }
inject(g, engineEvidence(g.state(), content, ORD).events);
const base = g.llm; g.llm = async (q) => (q.purpose.startsWith('forge') ? named(q, 'Quick Feet') : base(q));
await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
await g.reply('He rests.');
console.log('offers after 3 held:', passiveOffers(g.state()).map((o) => [o.id, o.quality]));
inject(g, definePassive(g.state(), content, FOUR[3]).events); inject(g, gainPassive(g.state(), content, 'pc', FOUR[3].id, 'test').events);
const s = g.state(), o = passiveOffers(s)[0];
console.log('held', Object.keys(s.entities.pc.sheet.passives).length, 'offer still open', !!o);
console.log('model', JSON.stringify(growthModel(s, content).offers));
console.log('preview no replace:', AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: o.id }, s, content).reason);
console.log('preview with replace:', AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: o.id, replace: 'dyn.passive_iron_hide' }, s, content).reason);
