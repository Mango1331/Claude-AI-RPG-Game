// A learning goal opened from a manual, the manual then leaves his hands (dropped), a second copy of the same primer is
// obtained: can the goal go on, be finished with a teacher, or be given up? All through the product host path.
import { imp } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { campaign, say, inject, outcomeOf, lastUser } = await imp('tests/v4/patch8_lib.js');
const { itemTraits } = await imp('src/v4/items.js');
const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const PRIMER = { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null };
const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
const thing = (id, name, teaches, kind = 'document') => inject(g, [{ t: 'object.created', d: { object: { id, name, kind, stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind, teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
const goals = () => JSON.stringify(Object.values(g.state().growth?.goals || {}).map(x => [x.id, x.target.fn, `${x.lp}/${x.need}`, x.status, x.source.kind, x.source.object || x.source.who]));
const line = () => (outcomeOf(g)?.actions || []).join(' / ').slice(0, 230);
const next = async () => g.reply('Time passes.', { expected: {}, deltas: [] });
thing('obj.primer', 'Primer of the Steady Guard', PRIMER);
await say(g, '*I study the primer for two hours*', ACT('study', { minutes: 120, material: 'obj.primer', quote: 'I study the primer for two hours' }));
console.log('1 study        :', goals()); await next();
await say(g, '*I drop the primer*', { type: 'drop', object: 'obj.primer', qty: null, quote: 'I drop the primer' });
console.log('2 drop         :', line().slice(0, 90), '| holder', JSON.stringify(g.state().objects['obj.primer'].holder)); await next();
thing('obj.primer2', 'Primer of the Steady Guard', PRIMER);
await say(g, '*I study the new primer for two hours*', ACT('study', { minutes: 120, material: 'obj.primer2', learn: 'guard', quote: 'I study the new primer for two hours' }));
console.log('3 second copy  :', line()); console.log('               ', goals()); await next();
await say(g, '*I study the new primer for two hours*', ACT('study', { minutes: 120, material: 'obj.primer2', learn: 'learn.1', quote: 'I study the new primer for two hours' }));
console.log('3b learn.1+copy:', line()); await next();
// a teacher who committed to teach him (a guard, trained warrior; the fact "teaches Alaric" as the engine reads it)
const s0 = g.state();
inject(g, [
  { t: 'entity.created', d: { entity: { id: 'npc.holt', kind: 'npc', name: 'Holt', descriptors: ['guard'], status: 'alive', location: s0.scene.location, at: s0.scene.at, template: 'guard' } } },
  { t: 'scene.entered', d: { id: 'npc.holt', band: 'SHORT', cover: 'none' } },
  { t: 'fact.asserted', d: { fact: { id: 'f.holt.teaches', s: 'npc.holt', p: 'teaches', o: 'Alaric', since: { turn: s0.turn, minute: s0.clock.minute }, source: { kind: 'engine' } } } },
]);
for (let day = 0; day < 3; day++) {
  await say(g, '*I train the guard with Holt for three hours*', ACT('train', { minutes: 180, learn: 'learn.1', teacher: 'npc.holt', quote: 'I train the guard with Holt for three hours' }));
  console.log(`4 teacher day ${day}:`, line().slice(0, 150)); console.log('               ', goals(), '| learn_failed', JSON.stringify(outcomeOf(g)?.learn_failed || null)?.slice(0, 200)); await next();
  await say(g, '*I sleep until morning*', ACT('sleep', { until: 'morning', quote: 'I sleep until morning' })); await next();
}
console.log('5 skills       :', Object.keys(g.state().entities.pc.sheet.skills).join(','), '| goals', goals());
