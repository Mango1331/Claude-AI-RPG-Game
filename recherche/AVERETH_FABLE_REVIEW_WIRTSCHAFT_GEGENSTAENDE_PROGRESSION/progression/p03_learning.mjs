// Learning from a manual through the product host path (Chat4 + scripted planner): what is booked, the career "training
// style" credit of feats.js, and a plain "train" without a learn target while one goal is open
import { imp } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { campaign, say, inject, outcomeOf, lastUser } = await imp('tests/v4/patch8_lib.js');
const { itemTraits } = await imp('src/v4/items.js');
const { developmentFeats } = await imp('src/v4/feats.js');
const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
const thing = (id, name, teaches, kind = 'document') => inject(g, [{ t: 'object.created', d: { object: { id, name, kind, stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind, teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
thing('obj.primer', 'Primer of the Steady Guard', { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null });
const show = (label) => { const s = g.state(); const ev = lastUser(g).events; console.log(`\n== ${label}`); console.log('events:', ev.filter(e => /^(growth|skill|career|time|object\.consumed)/.test(e.t)).map(e => e.t + ' ' + JSON.stringify(e.d).slice(0, 150)).join('\n        ')); console.log('line:', (outcomeOf(g)?.actions || []).join(' / ').slice(0, 260)); console.log('goals:', JSON.stringify(Object.values(s.growth?.goals || {}).map(x => [x.id, x.lp, x.need, x.status])), 'career.style:', JSON.stringify(s.career?.style || null), 'clock', s.clock.minute); };
await say(g, '*I study the primer for two hours*', ACT('study', { minutes: 120, material: 'obj.primer', quote: 'I study the primer for two hours' }));
show('study the manual 120 min');
// feats.js developmentFeats on exactly the events the product booked for that turn
const turnEvents = lastUser(g).events;
console.log('growth.session event shape:', JSON.stringify(turnEvents.find(e => e.t === 'growth.session')?.d));
console.log('developmentFeats(turn events) ->', JSON.stringify(developmentFeats(g.state(), content, turnEvents)));
await g.reply('He reads and practises the stance.', { expected: {}, deltas: [] });
await say(g, '*I keep training for two hours*', ACT('train', { minutes: 120, quote: 'I keep training for two hours' }));
show('plain "train 120 min" (planner gave learn:null), one goal open');
await g.reply('He trains.', { expected: {}, deltas: [] });
await say(g, '*I keep training the guard for two hours*', ACT('train', { minutes: 120, learn: 'learn.1', quote: 'I keep training the guard for two hours' }));
show('train with learn: learn.1');
