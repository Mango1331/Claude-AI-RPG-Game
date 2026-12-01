// Arrows he gets as a world object (bought / given by the story) and a bow he equips: does the fight count them as ammunition?
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, outcomeOf } from './lib.mjs';
const content = await loadProductContent();
const bowSkill = content.skills.get(content.weaponAttacks?.bow);
console.log('weapon attack of a bow (ruleset 2):', bowSkill?.id, 'ammo', JSON.stringify(bowSkill?.ammo), '| content item', JSON.stringify(content.items.get(bowSkill?.ammo?.item)));
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
await say(chat, content, 'Thank you.', []);
const g = await reply(chat, content, 'The smith hands Alaric an old shortbow and a bundle of twenty standard arrows as thanks.', { expected: {}, deltas: [
    { seq: 1, type: 'object.new', name: 'shortbow', kind: 'item', qty: 1, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: true, teaches: null },
    { seq: 2, type: 'object.move', object: { new: 'shortbow' }, qty: null, to: 'pc' },
    { seq: 3, type: 'object.new', name: 'Standard Arrow', kind: 'item', qty: 20, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: null, teaches: null },
    { seq: 4, type: 'object.move', object: { new: 'Standard Arrow' }, qty: null, to: 'pc' },
] });
console.log('refused:', rejected(g.record));
let s = st(chat);
const bow = Object.values(s.objects).find(o => o.name === 'shortbow'), arrows = Object.values(s.objects).find(o => o.name === 'Standard Arrow');
console.log('bow:', bow.id, JSON.stringify(bow.profile), '| arrows:', arrows.id, 'qty', arrows.qty, 'use', arrows.use, JSON.stringify(arrows.holder));
const e = await say(chat, content, 'I string the shortbow and ready it.', [{ type: 'equip', object: bow.id, slot: null }]);
console.log(resolutions(e.record));
await reply(chat, content, 'Bow in hand.');
await say(chat, content, 'I look around.', []);
await reply(chat, content, 'A grey wolf slinks out from behind the coal shed.', { expected: {}, deltas: [{ seq: 1, type: 'creature.new', ref: 'wolf1', species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 1, present: true, band: 'SHORT', stronger: null, threat: null, population: 'independent', life_stage: 'adult' }] });
s = st(chat);
const wolf = s.scene.present.find((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead');
console.log('sheet inventory keys with "arrow":', Object.entries(s.entities.pc.sheet.inventory).filter(([k]) => /arrow/.test(k)));
const a = await say(chat, content, 'I shoot the wolf with my bow.', [{ type: 'use_skill', skill: bowSkill.id, target: wolf }]);
const o = outcomeOf(a.record);
console.log('shot ->', a.r.action, JSON.stringify({ illegal: o.illegal, note: o.note, text: o.text, kind: o.kind, records: (o.records || []).length }).slice(0, 400));
if (a.r.panels) console.log(String(a.r.panels).slice(0, 300));
