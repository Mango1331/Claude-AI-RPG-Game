import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { applyWorldLegacy as applyWorld } from './finance_legacy.js'; // Build .142: pre-delta-1.13 scripted answers
import { offerAdvice } from '../../src/v4/trade.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { applyEvent } from '../../src/state.js';
// ADAPTED (Arch-P3, area model): the recordings' hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded as validateState } from '../helpers/area_model.js';

const content = await loadProductContent();
const original = JSON.parse(fs.readFileSync(new URL('./fixtures/batch16_false_refusals.json', import.meta.url)));
const MARLA = 'npc.marla_otterwell';
const tx = r => r.events.filter(e => e.t === 'transaction.completed');
const entered = r => r.events.some(e => e.t === 'scene.entered' && e.d.id === MARLA);

function replay(before, result) {
    const state = structuredClone(before);
    for (const event of JSON.parse(JSON.stringify(result.events))) applyEvent(state, event);
    assert.deepEqual(state, result.state, 'serialized event replay reproduces the result');
    assert.deepEqual(validateState(state, content), []);
}

test('batch16: original own 17-cp bid, same recorded acceptance: one payment and one transfer per lot', () => {
    const f = structuredClone(original.sale);
    // Fresh .143 answer: complete located commercial anchor, no ellipsis recovery.
    f.answer.deltas.find(d=>d.type==='bid').said = "17 gold for everything. That's desk price, same as I'd pay the next man.";
    // Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (wie tests/v4/handel_ohne_regel.js)
    for (const o of Object.values(f.state.objects)) if (o.kind === 'resource' || o.source?.how === 'loot') delete o.value_gold;
    const r = applyWorld(f.state, content, f.answer, { prose: f.prose, msg: 78 });
    const bid = r.events.find(e => e.t === 'offer.created' && e.d.offer.bid)?.d.offer;
    assert.ok(bid, 'the buyer herself offers 17 gold, not third-party advice');
    assert.equal(bid.price_gold, 17);
    assert.equal(bid.lines.length, 2);
    replay(f.state, r);
    const accepted = playerTurnV4(r.state, content, f.accept, { msg: 79, c: true, commands: f.commands });
    assert.equal(tx(accepted).length, 1);
    assert.equal(tx(accepted)[0].d.gold, 17);
    assert.equal(accepted.state.entities.pc.sheet.gold, r.state.entities.pc.sheet.gold + 17);
    for (const line of bid.lines) assert.deepEqual(accepted.state.objects[line.object].holder, { entity: bid.seller });
    replay(r.state, accepted);
    const repeat = playerTurnV4(accepted.state, content, 'I accept the same bid again.', { msg: 800, c: true,
        commands: [{ seq: 1, type: 'offer.accept', offer: bid.id, quote: 'I accept the same bid again.' }] });
    assert.equal(tx(repeat).length, 0);
    assert.deepEqual(applyWorld(f.state, content, f.answer, { prose: f.prose, msg: 78 }).events, r.events, 'swipe from the same prior state is deterministic');
});

for (const said of ["I'd pay 17 gold.", "I'll pay 17 gold.", "We'd pay 17 gold.", "We'll pay 17 gold.", 'I’d pay 17 gold.']) {
    test(`batch16: first-person bid is not another person's price: ${said}`, () => {
        assert.equal(offerAdvice('', said, 'Guild clerk', [], 'loc.glassmere.guild_hall'), false);
    });
}
for (const said of ['He will pay 17 gold.', "He'd pay 17 gold.", 'Halvard pays 17 gold.', "I'd pay 17 gold, but Halvard pays twenty."]) {
    test(`batch16: real third-party price advice remains advice: ${said}`, () => {
        assert.equal(offerAdvice('', said, 'Guild clerk', [], 'loc.glassmere.guild_hall'), true);
    });
}

function go(name, state = original.fork.state) {
    const input = `I follow ${name}.`;
    return playerTurnV4(state, content, input, { msg: 999, c: true,
        commands: [{ seq: 1, type: 'go', to: { new: name }, quote: input }] });
}
const blocked = r => r.outcome.resolutions.some(x => x.reason === 'blocked');

test('batch16: original left passage is not barred by the fitted slab in the right passage', () => {
    const f = original.fork;
    const r = playerTurnV4(f.state, content, f.input, { msg: 297, c: true, commands: f.commands });
    assert.equal(blocked(r), false);
    assert.equal(r.outcome.resolutions[0].status, 'authorized');
    assert.equal(r.state.scene.at, f.state.scene.at, 'GO authorization alone is not an arrival');
    replay(f.state, r);
});

for (const name of ['the right passage', 'the right-hand sloping passage', 'down the right-hand sloping passage, following the cold draught', 'the fitted slab']) {
    test(`batch16: the actual blocked route stays blocked as ${name}`, () => {
        const r = go(name);
        assert.equal(blocked(r), true);
        assert.equal(r.state.scene.at, original.fork.state.scene.at);
    });
}

test('batch16: a different new route does not inherit a blocker from one shared word', () => {
    assert.equal(blocked(go('the narrow upper passage')), false);
    assert.equal(blocked(go('the left-hand corridor')), false);
});

test('batch16: canonical passage identity and its blocker prevail over free route wording', () => {
    const s = structuredClone(original.fork.state);
    const from = s.scene.at;
    const to = 'loc.test_right_gallery';
    s.places[to] = { id: to, name: 'Right gallery', kind: 'interior', parent: s.places[from].parent, known: 'seen', level: 2 };
    s.links['link.test_right'] = { id: 'link.test_right', a: from, b: to, name: 'narrow upper passage', both: true, hidden: false, feature: 'feat.4', dir: null };
    assert.equal(blocked(go('the narrow upper passage', s)), true);
    assert.equal(blocked(go('Right gallery', s)), true);
});

test('batch16: original Marla short name permits her arrival and dependent memory, replay and swipe', () => {
    const f = original.marla;
    const r = applyWorld(f.state, content, f.answer, { prose: f.prose, msg: 142 });
    assert.equal(entered(r), true);
    assert.ok(r.events.some(e => e.t === 'memory.recorded' && e.d.memory.who?.includes(MARLA)));
    assert.ok(!r.rejected.some(x => x.rule === 'npc_presence' || x.rule === 'npc_continuity'));
    replay(f.state, r);
    assert.deepEqual(applyWorld(f.state, content, f.answer, { prose: f.prose, msg: 142 }).events, r.events);
});

function marla(prose, state = original.marla.state) {
    return applyWorld(state, content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'enter', who: MARLA, evidence: prose }] }, { prose, msg: 900 });
}

test('batch16: two known Marlas remain distinct when the report supplies an exact ID', () => {
    const state = structuredClone(original.marla.state);
    state.entities['npc.marla_other'] = { ...structuredClone(state.entities[MARLA]), id: 'npc.marla_other', name: 'Marla Reed', known_name: 'Marla Reed', descriptors: [] };
    const r = marla('Marla stood beside the gate, holding a fork.', state);
    assert.equal(entered(r), true);
    assert.equal(r.state.entities[MARLA].name, 'Marla Otterwell');
    assert.equal(r.state.entities['npc.marla_other'].name, 'Marla Reed');
    assert.equal(entered(marla('Marla Otterwell stood beside the gate, holding a fork.', state)), true);
});

test('batch16: a known NPC sharing the player name is admitted only by her reported ID', () => {
    const state = structuredClone(original.marla.state);
    state.entities[MARLA].name = 'Alaric Otterwell';
    state.entities[MARLA].known_name = 'Alaric Otterwell';
    state.entities[MARLA].descriptors = [];
    assert.equal(entered(marla('Alaric stood beside the gate, holding a fork.', state)), true);
});

for (const prose of ['Marla was not beside the gate.', 'He remembered Marla standing beside the gate.', 'If Marla stood beside the gate, she would see him.', 'Doss stood beside the gate, holding a fork.']) {
    test(`batch16: the explicit known ID resolves independently of the supporting words: ${prose}`, () => {
        assert.equal(entered(marla(prose)), true);
    });
}
