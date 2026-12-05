// .286 GPT-OPT-05 (main: recherche/AVERETH_OPT_REISEKONTINUITAET.md §3, §15.4): the inventory gate on the object a report's words
// resolve to. C2-s285b T60/T85 (ABC2 long run): the rope Alaric had just taken was reported as {new: "coiled tarred rope"} and
// moved to Maren without any give of his – the firewall's rule (what he holds leaves him only by his own command) read ids
// only, the world moved it. Decision Ownership is a test assertion (product: off); the protection is the world's own rule on
// the resolved object. Legitimate ways stay: his own give, an NPC's gift to him, his own take.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadChat, playTurn, observe, PLAN, EXTRACT } from '../helpers/movement_chain.js';
import { assertOwnership } from '../../src/v4/world.js';

const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));
const MAREN = 'npc.maren';
const rejected = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);
const turn = async (chat, player, prose, commands, deltas) => {
    const t = await playTurn(chat, player, prose, { plan: [PLAN(commands)], extract: [EXTRACT({ scene: null, expected: {}, deltas })] });
    return { t, o: await observe(t.chat, t.x) };
};
const held = (o, name) => Object.values(o.state.objects).filter((x) => x.name === name && x.holder?.entity === 'pc');
const ROPE = { seq: 1, type: 'object.new', name: 'coiled tarred rope', kind: 'item', qty: 1, holder: 'pc', in: null, effect: null, unit: null, for_quest: null, equipment: null, teaches: null, anchor: null };

test('GPT-OPT-05 (C2-s285b T85 pattern): the rope he takes stays his when the report moves it by its new name to someone he never gave it to; the next reply hears it', async () => {
    const chat = U22.slice(0, 15); // Maren at the counter
    const r = await turn(chat, '*i take the coil of rope off the wall and lay it on the counter*', 'Alaric took the coil of rope off the wall and laid it on the counter. Maren pulled it toward her and began to work at the cut end.',
        [{ seq: 1, type: 'take', object: { new: 'coiled tarred rope' }, qty: 1, quote: 'i take the coil of rope off the wall' }],
        [ROPE, { seq: 2, type: 'object.move', object: { new: 'coiled tarred rope' }, to: MAREN, qty: 1 }]);
    assert.equal(held(r.o, 'coiled tarred rope').length, 1, 'still his');
    assert.ok(rejected(r.o).includes('object.move:pc_inventory'));
    assert.ok(r.o.record.corrections.some((l) => /stays his unless he gives, drops, sells or uses it himself/.test(l)));
    // the same move by the object's id: the firewall's rule as before
    const id = held(r.o, 'coiled tarred rope')[0].id;
    const again = await turn(r.t.chat, '*i watch her work*', 'Maren kept the rope.', [], [{ seq: 1, type: 'object.move', object: id, to: MAREN, qty: 1 }]);
    assert.equal(held(again.o, 'coiled tarred rope').length, 1);
    assert.ok(rejected(again.o).includes('object.move:pc_inventory'));
});

test('GPT-OPT-05 legitimate ways stay: his own give hands it over; a gift to him and his own take make it his – also under the Decision Ownership assertion', async () => {
    assertOwnership(true);
    try {
        const chat = U22.slice(0, 15);
        const taken = await turn(chat, '*i take the coil of rope off the wall*', 'Alaric took the coil of rope off the wall.',
            [{ seq: 1, type: 'take', object: { new: 'coiled tarred rope' }, qty: 1, quote: 'i take the coil of rope off the wall' }], [ROPE]);
        const rope = held(taken.o, 'coiled tarred rope')[0];
        assert.ok(rope, 'his own take');
        const given = await turn(taken.t.chat, '*i give the rope to Maren*', 'Alaric handed the rope to Maren. She took it.',
            [{ seq: 1, type: 'give', object: rope.id, qty: 1, to: MAREN, quote: 'i give the rope to Maren' }],
            [{ seq: 1, type: 'object.move', object: rope.id, to: MAREN, qty: 1 }]);
        assert.equal(given.o.state.objects[rope.id].holder?.entity, MAREN, 'his own give');
        const gift = await turn(chat, '*i wait at the counter*', 'Maren pushed a small brass token across the counter. "Take it, you will need it at the gate."', [],
            [{ seq: 1, type: 'object.new', name: 'small brass token', kind: 'item', qty: 1, holder: MAREN, in: null, effect: null, unit: null, for_quest: null, equipment: null, teaches: null, anchor: null },
                { seq: 2, type: 'object.move', object: { new: 'small brass token' }, to: 'pc', qty: 1 }]);
        assert.equal(held(gift.o, 'small brass token').length, 1, 'her gift');
    } finally { assertOwnership(false); }
});

test('GPT-OPT-05 (C2-s286 T132): the engine\'s perception at a delta\'s step – who sees him first, the meeting memory – is the engine\'s own record: a leave after someone new came in passes the Decision Ownership assertion', async () => {
    assertOwnership(true);
    try {
        const chat = structuredClone(U22.slice(0, 15));
        chat.findLast((m) => Array.isArray(m.extra?.avereth?.events)).extra.avereth.events.push({ t: 'entity.created', d: { entity: { id: 'npc.wat', kind: 'npc', name: 'Wat', descriptors: ['porter'], traits: '', status: 'alive', at: 'loc.ashbridge.guild_hall', created: { turn: 1, minute: 0 }, card: {} } } });
        const r = await turn(chat, '*i wait at the counter*', 'Wat the porter came in with a crate. Maren nodded to Alaric, gathered her ledger and went out through the back door.', [],
            [{ seq: 1, type: 'enter', who: 'npc.wat', evidence: 'Wat the porter came in with a crate' },
                { seq: 2, type: 'leave', who: MAREN, evidence: 'went out through the back door' }]);
        assert.ok(!r.o.state.scene.present.includes(MAREN));
        assert.ok(r.o.state.scene.present.includes('npc.wat'));
        assert.ok(Object.values(r.o.state.memories || {}).some((m) => m.kind === 'meeting' && (m.who || []).includes('npc.wat')) || (r.o.record.events || []).some((e) => e.t === 'memory.recorded' && e.d.memory.kind === 'meeting'), 'Wat first saw him');
    } finally { assertOwnership(false); }
});
