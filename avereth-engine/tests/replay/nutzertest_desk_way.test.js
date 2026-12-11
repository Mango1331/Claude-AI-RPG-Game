// Nutzertest Phase 2 DESK-02 (N2-W-42001-T1 #67, Warrior, user profile, candidate N2H c8b496b4): out at the Millbrook ford,
// "*i wipe the blade clean and start walking back to ashbridge to turn in the quest and sell these skins*" planned go to
// loc.ashbridge and the turn-in. He arrived in the town, and "CANNOT TURN IN — contracts are turned in at a Guild hall"
// while the story paid him the 45 gold (not booked); #68 repeated it at the desk. deskWay (Nutzertest Phase 1) sent a desk
// step to the town's hall only without a way of his own before it.
// DESK-02: after his own way to a town whose Guild hall the world knows, the desk step goes on to that hall in the same way
// (a known place, coupled, with its time). A way to the hall itself, or a way anywhere else, stays as it was.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-W-42001-T1.json.gz';
const E = await engineAt(root);
const Q = 'quest.serpents_in_the_millbrook_reeds_cull_of_2';
const actions = (t) => (t.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []);
const QUOTE = 'start walking back to ashbridge to turn in the quest and sell these skins';
const plan = (to) => [{ purpose: 'plan', content: JSON.stringify({ commands: [
    { seq: 1, type: 'go', to, quote: QUOTE }, { seq: 2, type: 'quest.turn_in', quest: Q, partial: null, quote: 'turn in the quest' }] }) }];
const all = (t) => [...t.events, ...t.replyEvents];

test('DESK-02 N2-W-42001-T1 #67: his way back to the town and the turn-in go on to the Guild hall; paid once', async () => {
    const t = await replayTurn(E, RUN, 67, { reply: true });
    assert.deepEqual(t.errors, []);
    const a = actions(t);
    assert.equal(a.length, 3);
    assert.match(a[0], /^1\. GOES — to Ashbridge/);
    assert.match(a[1], /^2\. GOES — to Adventurers' Guild hall, Ashbridge/);
    assert.match(a[2], /^3\. TURNS IN, when he reaches the Guild hall — "Serpents in the Millbrook Reeds — Cull of 2"/);
    assert.equal(t.after.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(t.after.quests[Q].status, 'completed');
    assert.equal(all(t).filter((e) => e.t === 'coin.changed' && /Guild payout/.test(e.d.why)).length, 1);
    assert.equal(t.after.entities.pc.sheet.gold, t.before.entities.pc.sheet.gold + 45);
    assert.deepEqual(all(t).filter((e) => e.t === 'time.advanced' && e.d.why === 'travel').map((e) => e.d.minutes), [60, 15]);
});

test('DESK-02 guard: a way to the Guild hall itself gets no second way', async () => {
    const t = await replayTurn(E, RUN, 67, { reply: false, answers: plan('loc.ashbridge.guild_hall') });
    assert.deepEqual(t.errors, []);
    const a = actions(t);
    assert.equal(a.filter((x) => /GOES —/.test(x)).length, 1, a.join('\n'));
    assert.match(a.at(-1), /TURNS IN/);
});

test('DESK-02 guard: a way to a place that is no town with a hall leaves the desk step as before', async () => {
    const t = await replayTurn(E, RUN, 67, { reply: false, answers: plan({ new: 'the old mill upstream' }) });
    assert.deepEqual(t.errors, []);
    const a = actions(t);
    assert.equal(a.filter((x) => /GOES —/.test(x)).length, 1, a.join('\n'));
    assert.doesNotMatch(a.join('\n'), /Guild hall, Ashbridge/);
});
