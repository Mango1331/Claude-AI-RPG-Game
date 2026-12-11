// Nutzertest Phase 2 DESK-03 / ADDR-01 (N4-R-42008 #26 and #30, Rogue, user profile user_v3, candidate N4 2dc1cfc3):
// back in Ashbridge with the Guild clerk before him, "*i walk up to the counter* morning. im here to register as an
// adventurer — and ive a wolf kill to turn in for that sheep contract" planned the registration and the turn-in. The guard
// dropped both as "the purpose of a later visit to a Guild hall" ("im here to"), the engine said NOTHING TO BOOK and the
// story paid him 40 gold that never came. At #30 "*i wander back to garvins counter …* garvin. the seal for my forty
// whenever youve a moment" lost the turn-in again: the clerk's name opening his words read as the clerk's own act
// (npc_actor), and behind his step to the counter the desk step would not have gone to the hall. The contract stayed
// open; the day after, the board of the day before ran the run into its end.
// DESK-03: where the desk way reaches the town's hall from here (commands.js deskWay), "I'm here to …" is the desk step now
// ("so I can …" stays a purpose), and a step within the scene is no way elsewhere for the desk way.
// ADDR-01: a present person's name opening his words as an address ("Garvin, …", "Garvin. …") is whom he speaks to.
// DESK-03 also takes reading the board (#31 "have a look at the board": "NO BOARD HERE", the story walked him out of the
// hall) to the town's hall. BOARD-02 (#32): "Annehmen" on the board of the day before said only "the listing expired";
// five looks later the run ended. The refusal now names where today's notices are.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { validateActionSelection } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N4-R-42008.json.gz';
const E = await engineAt(root);
const Q = 'quest.a_lone_wolf_worries_the_bracken_sheep_pasture';
const HALL = 'loc.ashbridge.guild_hall';
const outcome = (t) => t.after.last?.outcome || {};
const all = (t) => [...t.events, ...t.replyEvents];
const plan = (commands) => [{ purpose: 'plan', content: JSON.stringify({ commands }) }];

test('DESK-03 N4-R-42008 #26: "im here to … turn in" in the town of the hall goes to the hall and pays once', async () => {
    const t = await replayTurn(E, RUN, 26, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.scene.at, 'loc.ashbridge');
    const a = outcome(t).actions.join('\n');
    assert.match(a, /GOES — to Adventurers' Guild hall, Ashbridge/);
    assert.match(a, /TURNS IN — "A Lone Wolf Worries the Bracken Sheep Pasture"/);
    assert.doesNotMatch(a, /NOTHING TO BOOK/);
    assert.deepEqual(outcome(t).dropped.map((d) => d.rule), ['redundant'], 'he is registered already: only that step is nothing');
    assert.equal(t.after.scene.at, HALL);
    assert.equal(t.after.quests[Q].status, 'completed');
    assert.equal(all(t).filter((e) => e.t === 'coin.changed' && /Guild payout/.test(e.d.why)).length, 1);
    assert.equal(t.after.entities.pc.sheet.gold, t.before.entities.pc.sheet.gold + 40);
});

test('DESK-03/ADDR-01 N4-R-42008 #30: "garvin. the seal for my forty" behind his step to the counter is his turn-in at the hall', async () => {
    const t = await replayTurn(E, RUN, 30, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.deepEqual(outcome(t).dropped, []);
    const a = outcome(t).actions;
    assert.match(a[0], /^1\. MOVES — to garvins counter, within Ashbridge/);
    assert.match(a.at(-2), /GOES — to Adventurers' Guild hall, Ashbridge/);
    assert.match(a.at(-1), /TURNS IN — "A Lone Wolf Worries the Bracken Sheep Pasture"/);
    assert.equal(t.after.quests[Q].status, 'completed');
});

test('DESK-03 guard: "so I can …" in the town stays the purpose of a later visit', async () => {
    const text = '*i walk up the street* i came back to ashbridge so i can turn in that sheep contract later';
    const t = await replayTurn(E, RUN, 26, { reply: false, text, answers: plan([
        { seq: 1, type: 'quest.turn_in', quest: Q, partial: null, quote: 'so i can turn in that sheep contract later' }]) });
    assert.deepEqual(t.errors, []);
    assert.ok(outcome(t).dropped.some((d) => d.type === 'quest.turn_in'), JSON.stringify(outcome(t).dropped));
    assert.equal(t.after.quests[Q].status, 'active');
});

test('ADDR-01 guard: the clerk named as the one who acts stays his act, not Alaric\'s', async () => {
    const text = 'garvin takes the slip off the counter and pays out the forty';
    const t = await replayTurn(E, RUN, 30, { reply: false, text, answers: plan([
        { seq: 1, type: 'quest.turn_in', quest: Q, partial: null, quote: 'garvin takes the slip off the counter and pays out the forty' }]) });
    assert.deepEqual(t.errors, []);
    assert.deepEqual(outcome(t).dropped.map((d) => d.rule), ['npc_actor']);
    assert.equal(t.after.quests[Q].status, 'active');
});

test('DESK-03 N4-R-42008 #31: "have a look at the board" at the clerk\'s counter reads it in the town\'s hall', async () => {
    const t = await replayTurn(E, RUN, 31, { reply: false });
    assert.deepEqual(t.errors, []);
    const a = outcome(t).actions.join('\n');
    assert.doesNotMatch(a, /NO BOARD HERE/);
    assert.match(a, /GOES — to Adventurers' Guild hall, Ashbridge/);
    // the run never asked the board model here, so the replay has no notices to give: the read itself is the point
    assert.match(a, /READS the board/);
    assert.equal(t.after.scene.at, HALL);
});

test('BOARD-02 N4-R-42008 #32: a notice of the day before is refused with the way to today\'s board', async () => {
    const t = await replayTurn(E, RUN, 31, { reply: false });
    for (const quest of ['quest.drive_off_the_rooting_boars_of_the_west_fields', 'quest.is_anyone_still_fishing_at_the_old_ferrymans_landing']) {
        const check = validateActionSelection({ id: 'x', kind: 'quest.accept', quest }, t.before, E.content);
        assert.equal(check.ok, false);
        assert.match(check.reason, /^the listing expired: the Guild renews its board every day; today's notices are on the board in the Guild hall/);
    }
});
