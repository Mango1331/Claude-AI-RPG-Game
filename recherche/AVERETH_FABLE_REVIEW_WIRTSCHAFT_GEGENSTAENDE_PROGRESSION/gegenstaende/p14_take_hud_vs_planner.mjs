// The same pick-up by the HUD's system action (#take) and by the planner's take command, a person (not a trader's ware) present.
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
async function setup() {
    const chat = structuredClone(f.prefix);
    await say(chat, content, 'I look around the yard.', []);
    const r = await reply(chat, content, 'A bent horseshoe lies in the dust by the gate.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'bent horseshoe', kind: 'item', qty: 1, unit: null, holder: 'here', for_quest: null, in: null, effect: null, equipment: null, teaches: null }] });
    const o = Object.values(st(chat).objects).find(x => x.name === 'bent horseshoe');
    return { chat, o };
}
{
    const { chat, o } = await setup();
    console.log('object:', o.id, JSON.stringify(o.holder), 'present:', st(chat).scene.present.join(','));
    const a = await say(chat, content, `#take ${o.id}`, []);
    console.log('HUD #take      ->', a.r.action, JSON.stringify(a.r.panels || '').slice(0, 260), '| events:', itemEvents(rec2(chat)));
    console.log('   holder now:', JSON.stringify(st(chat).objects[o.id].holder));
}
{
    const { chat, o } = await setup();
    const a = await say(chat, content, 'I pick up the bent horseshoe.', [{ type: 'take', object: o.id, qty: null }]);
    console.log('planner take   ->', resolutions(a.record), '| events:', itemEvents(a.record));
    console.log('   holder now:', JSON.stringify(st(chat).objects[o.id].holder));
}
function rec2(chat) { const m = chat.findLast(x => x.is_user); return m.extra?.avereth || { events: [] }; }
