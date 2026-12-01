// Loot stacks: does the same material of the same Rank stay one stack once the first stack has left his hands?
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected, outcomeOf } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const chat = structuredClone(f.prefix);
// (0) evidence already in the recorded product run: stacks of one name/rank held by Alaric
const s0 = st(chat);
const by = {};
for (const o of Object.values(s0.objects)) if (o.holder?.entity === 'pc' && o.source?.how === 'loot') (by[o.name] ||= []).push(`${o.id}×${o.qty}`);
console.log('RECORDED RUN, loot stacks held by Alaric, by name:'); for (const [n, l] of Object.entries(by)) console.log(' ', n, '=>', l.join(' | '));
// (1) a staged fight on the product path
async function fight(n) {
    await say(chat, content, 'I look around.', []);
    const r0 = await reply(chat, content, 'A grey wolf slinks out from behind the coal shed, hackles up.', { expected: {}, deltas: [{ seq: 1, type: 'creature.new', ref: `wolf${n}`, species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 1, present: true, band: 'ENGAGED', stronger: null, threat: null, population: 'independent', life_stage: 'adult' }] });
    if (rejected(r0.record).length) console.log('rejected', rejected(r0.record));
    const s = st(chat);
    const wolf = s.scene.present.filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead').at(-1);
    if (!wolf) throw new Error('no wolf: ' + JSON.stringify(r0.record.events.map(e => e.t)));
    for (let i = 0; i < 12; i++) {
        const a = await say(chat, content, 'I strike the wolf.', [{ type: 'use_skill', skill: 'warrior.basic_attack', target: wolf }]);
        if (a.record.events.some((e) => e.t === 'encounter.ended')) { console.log(`fight ${n} loot:`, JSON.stringify(outcomeOf(a.record).loot)); console.log(itemEvents(a.record).join('\n')); await reply(chat, content, 'The wolf lies still.'); return; }
        await reply(chat, content, 'The fight goes on.');
    }
    throw new Error('wolf did not fall');
}
const stacks = () => Object.values(st(chat).objects).filter(o => /Grey Wolf/.test(o.name)).map(o => `${o.id} ×${o.qty} holder=${JSON.stringify(o.holder)}`);
await fight(1); console.log('after fight 1:', stacks());
// he gives the whole first stack of pelts and fangs away (a sale without a number goes whole as well)
const pelts = Object.values(st(chat).objects).filter(o => /Grey Wolf/.test(o.name) && o.holder?.entity === 'pc');
const g = await say(chat, content, 'I give the smith the wolf pelt and fangs as a gift.', pelts.map(o => ({ type: 'give', object: o.id, qty: null, to: 'npc.npcalderwatch_smith' })));
console.log(resolutions(g.record)); await reply(chat, content, 'The smith takes them with a nod.');
await fight(2); console.log('after fight 2:', stacks());
await fight(3); console.log('after fight 3:', stacks());
