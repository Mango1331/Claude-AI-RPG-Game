// Nutzertest Phase 2 TAKE-01 (N2-M-42003 #27/#28, Mage, user profile, candidate N2 65d26460): the clerk's salve pot stood on
// the counter (a story object of the hall); the copper price the narrator gave had been refused. With the ground's "Take" the
// player wrote "*i put a coin down beside the pot*": buy of the pot (no price known: WANTS) and take of obj.t52, which went
// into his pack for nothing. At #28 "one gold for the pot" accepted the clerk's offer and made a second pot (obj.t55): two
// pots for one gold, unnoticed. D3: the engine protects possession and double bookings.
// TAKE-01: a thing that a buy or an accepted offer of the same message names becomes his by that purchase only, never by a
// take beside it (commands.js take). The purchase then binds the pot on the counter: one pot for one gold.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-M-42003.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);
const POT = 'obj.t52.tallow_and_copper_salve_small_clay_pot';
const pots = (st) => Object.values(st.objects || {}).filter((o) => /salve/.test(o.name) && o.holder?.entity === 'pc');
const actions = (t) => (t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');

test('TAKE-01 N2-M-42003 #27: the pot he is buying in the same message is not taken for nothing beside the purchase', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: true, carry: true });
    assert.deepEqual(t.errors, []);
    assert.match(actions(t), /^1\. WANTS — tallow-and-copper salve \(small clay pot\); no price is known\./);
    assert.match(actions(t), /2\. NOT TAKEN — tallow-and-copper salve \(small clay pot\): he is buying it in this message/);
    assert.equal(t.events.filter((e) => e.t === 'object.moved').length, 0);
    assert.deepEqual(t.after.objects[POT].holder, { loc: 'loc.alderwatch.guild_hall' });
    assert.equal(t.after.entities.pc.sheet.gold, 80);
});

test('TAKE-01 #28: his purchase for one gold gives him the one pot from the counter, no second one', async () => {
    const t27 = await replayTurn(E, RUN, 27, { reply: true, carry: true });
    const chat = t27.chat.concat(run.messages.slice(t27.chat.length));
    const t = await replayTurn(E, RUN, 28, { reply: true, chat, carry: true });
    assert.deepEqual(t.errors, []);
    assert.match(actions(t), /ACCEPTS the offer — tallow-and-copper salve \(small clay pot\) for 1 gold/);
    assert.deepEqual(pots(t.after).map((o) => o.id), [POT]);
    assert.equal(t.after.entities.pc.sheet.gold, 79);
});

test('TAKE-01 guard: a buy of something else beside the take leaves the take as before', async () => {
    const plan = [{ purpose: 'plan', content: JSON.stringify({ commands: [
        { seq: 1, type: 'buy', what: 'a tallow candle', from: 'npc.clerk_1', qty: 1, max_gold: null, any_price: false, price_evidence: null, quote: 'i put a coin down beside the pot' },
        { seq: 2, type: 'take', object: POT, qty: 1, quote: 'I take "tallow-and-copper salve (small clay pot)" from the ground.' }] }) }];
    const t = await replayTurn(E, RUN, 27, { reply: false, answers: plan });
    assert.deepEqual(t.errors, []);
    assert.doesNotMatch(actions(t), /NOT TAKEN/);
    assert.equal(t.events.filter((e) => e.t === 'object.moved' && e.d.id === POT).length, 1);
});
