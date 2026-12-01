// A thing a person carries (established by the story on that person) and that person killed in a fight:
// does it reach Alaric by the automatic loot, and may he take it from the body?
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, outcomeOf } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
await say(chat, content, 'I look around.', []);
const r0 = await reply(chat, content, 'A scarred cutpurse steps out from behind the coal shed, a short blade in his fist and a stolen ledger under his arm. He lunges at Alaric.', { expected: {}, deltas: [
    { seq: 1, type: 'person.new', ref: 'cutpurse', name: null, role: 'bandit', desc: ['scarred cutpurse'], present: true, relevant: true, threat: true, at: null, band: 'ENGAGED', armed: 'short blade' },
    { seq: 2, type: 'object.new', name: 'stolen ledger', kind: 'document', qty: 1, unit: null, holder: 'cutpurse', for_quest: null, in: null, effect: null, equipment: null, teaches: null },
    { seq: 3, type: 'hostile', who: 'cutpurse', target: 'pc', act: 'attack', how: 'lunges with the short blade' },
] });
console.log('reply events:', r0.record.events.map(e => e.t).join(','), rejected(r0.record));
let s = st(chat);
const npc = s.scene.present.find((id) => /cutpurse/.test(JSON.stringify(s.entities[id]?.descriptors || [])));
const ledger = Object.values(s.objects).find(o => o.name === 'stolen ledger');
console.log('npc', npc, 'ledger', ledger?.id, JSON.stringify(ledger?.holder));
for (let i = 0; i < 14; i++) {
    const a = await say(chat, content, 'I strike the cutpurse.', [{ type: 'use_skill', skill: 'warrior.basic_attack', target: npc }]);
    const o = outcomeOf(a.record);
    if (i === 0) console.log('first action:', a.r.action, JSON.stringify(o).slice(0, 300));
    if (a.record.events.some((e) => e.t === 'encounter.ended')) { console.log('fight ended; loot:', JSON.stringify(o.loot)); console.log(itemEvents(a.record).join('\n')); break; }
    await reply(chat, content, 'The fight goes on.');
}
s = st(chat);
console.log('npc status', s.entities[npc]?.status, 'looted', s.entities[npc]?.looted, 'present', s.scene.present.includes(npc));
console.log('ledger holder after the fight:', JSON.stringify(s.objects[ledger.id].holder), 'in pack:', s.entities.pc.sheet.inventory[ledger.id]);
await reply(chat, content, 'The cutpurse lies dead in the yard, the ledger still under his arm.');
const t = await say(chat, content, 'I take the stolen ledger from the body.', [{ type: 'take', object: ledger.id, qty: null }]);
console.log(resolutions(t.record)); console.log(itemEvents(t.record));
const t2 = await reply(chat, content, 'Alaric pulls the ledger from under the dead man\'s arm and tucks it away.', { expected: {}, deltas: [{ seq: 1, type: 'object.move', object: ledger.id, qty: null, to: 'pc' }] });
console.log('extractor move:', itemEvents(t2.record), rejected(t2.record));
console.log('ledger holder at the end:', JSON.stringify(st(chat).objects[ledger.id].holder));
