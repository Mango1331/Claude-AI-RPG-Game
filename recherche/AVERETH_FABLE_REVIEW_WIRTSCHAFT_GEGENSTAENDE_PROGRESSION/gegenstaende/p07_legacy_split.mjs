// Legacy campaign (ruleset 1, planner path): two partial hand-overs of one stack in ONE message.
// State: the recorded live run tests/v4/live_1007.json at #46 (as tests/v4/c664.test.js loads it), then fights staged on the host path.
import fs from 'node:fs';
import { P, loadContent, say, reply, st, resolutions, itemEvents, outcomeOf, validateState } from './lib.mjs';
const content = await loadContent();
const fx = JSON.parse(fs.readFileSync(`${P}/tests/v4/live_1007.json`, 'utf8'));
const chat = fx.messages.slice(0, 47).map((m) => ({ mes: m.mes, is_user: m.user, is_system: !!m.system, extra: m.events ? { avereth: { v: 3, events: structuredClone(m.events) } } : {} }));
let s = st(chat);
console.log('ruleset', s.meta.ruleset, 'present', s.scene.present);
for (let n = 1; n <= 3; n++) {
    await say(chat, content, 'I look around.', []);
    await reply(chat, content, 'A grey wolf slinks out of the ditch.', { expected: {}, deltas: [{ seq: 1, type: 'creature.new', ref: `wolf${n}`, species: 'grey wolf', anchor: 'wolf', desc: ['lean grey wolf'], count: 1, present: true, band: 'SHORT', stronger: null, threat: null }] });
    s = st(chat);
    const wolf = s.scene.present.filter((id) => s.entities[id]?.kind === 'creature' && s.entities[id].status !== 'dead').at(-1);
    for (let i = 0; i < 12; i++) {
        const a = await say(chat, content, 'flame lance the wolf', [{ type: 'use_skill', skill: 'mage.flame_lance', target: wolf }]);
        if (a.record.events.some((e) => e.t === 'encounter.ended')) break;
        await reply(chat, content, 'The fight goes on.');
    }
    await reply(chat, content, 'The wolf lies still.');
}
s = st(chat);
const fang = Object.values(s.objects).find(o => /Fang/.test(o.name) && o.holder?.entity === 'pc');
const total = () => Object.values(st(chat).objects).filter(o => /Grey Wolf Fang/.test(o.name) && !o.holder?.consumed).map(o => `${o.id}×${o.qty}@${JSON.stringify(o.holder)}`);
console.log('before:', total());
const a = await say(chat, content, 'I lay one fang on the ground, and then another one.', [{ type: 'drop', object: fang.id, qty: 1 }, { type: 'drop', object: fang.id, qty: 1 }]);
console.log(resolutions(a.record)); console.log(itemEvents(a.record).join('\n'));
console.log('after :', total());
console.log('validateState:', JSON.stringify(validateState(st(chat), content)));
