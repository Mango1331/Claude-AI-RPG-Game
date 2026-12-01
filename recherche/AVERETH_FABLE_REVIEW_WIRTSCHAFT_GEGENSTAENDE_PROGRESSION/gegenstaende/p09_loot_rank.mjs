// The Rank of looted gear: an E-Rank person (person.new individual_rank E -> experienced adventurer, starter kit) killed in a fight.
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, outcomeOf, imp, applyEvent } from './lib.mjs';
const content = await loadProductContent();
const { lootEvents } = await imp('src/v4/loot.js');
const { itemProfile, rankRefusal, profileOf } = await imp('src/v4/items.js');
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
await say(chat, content, 'I look around.', []);
const r0 = await reply(chat, content, 'A hard-eyed veteran sellsword steps into the yard, longsword drawn, and comes at Alaric.', { expected: {}, deltas: [
    { seq: 1, type: 'person.new', individual_rank: 'E', ref: 'sellsword', name: null, role: 'sellsword', desc: ['hard-eyed veteran sellsword'], present: true, relevant: true, threat: true, at: null, band: 'ENGAGED', armed: null },
] });
console.log(rejected(r0.record));
let s = st(chat);
const npc = s.scene.present.find((id) => /sellsword/.test(JSON.stringify(s.entities[id]?.descriptors || [])));
let ended = null;
for (let i = 0; i < 25 && !ended; i++) {
    const a = await say(chat, content, 'I strike the sellsword.', [{ type: 'use_skill', skill: 'warrior.basic_attack', target: npc }]);
    if (i === 0) { const e = st(chat).entities[npc]; console.log('NPC sheet by the engine: level', e.sheet?.level, 'rank', e.sheet?.generated?.rank, 'template', e.sheet?.template, 'equipment', JSON.stringify(e.sheet?.equipment)); }
    if (a.record.events.some((e) => e.t === 'encounter.ended')) ended = a; else await reply(chat, content, 'The fight goes on.');
}
s = st(chat);
console.log('fight ended:', !!ended, 'pc hp', s.entities.pc.sheet.hp, 'npc status', s.entities[npc].status);
let created = ended ? ended.record.events.filter(e => e.t === 'object.created' && e.d.object.source?.how === 'loot').map(e => e.d.object) : [];
if (!created.length) {
    // fallback (HAND-BUILT step): Alaric did not win the staged fight; the same NPC (sheet built by the engine) marked dead, a minimal ended encounter
    console.log('FALLBACK: marking the engine-built NPC dead and calling lootEvents with a minimal encounter (hand-built)');
    applyEvent(s, { t: 'entity.status', d: { id: npc, status: 'dead' } });
    if (s.entities.pc.sheet.hp <= 0) s.entities.pc.sheet.hp = 1;
    const enc = { id: 'enc.probe', combatants: { pc: { id: 'pc', side: 'pc', current: { hp: 5 } }, [npc]: { id: npc, side: 'hostile', current: { hp: 0, defeated: true } } } };
    created = lootEvents(s, content, enc).events.filter(e => e.t === 'object.created').map(e => e.d.object);
}
for (const o of created) {
    console.log('LOOT:', o.name, '| rank', o.rank, '| profile', JSON.stringify(o.profile));
    console.log('   may Alaric (level', s.entities.pc.sheet.level, ') equip it?', rankRefusal(content, s.entities.pc.sheet.level, profileOf(content, o)) || 'yes');
}
console.log('content template for comparison:', JSON.stringify(itemProfile(content, { name: 'Starter Longsword' })));
console.log('a shop\'s common E-Rank longsword :', JSON.stringify(itemProfile(content, { name: 'common E-Rank longsword', balance: true })));
