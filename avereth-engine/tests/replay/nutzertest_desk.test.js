// Nutzertest Phase 1 (11.12.2026), N1-G-41001-T1 (Mage, Stand N1 a4f346c6): the way back from the mile stone was booked
// to Alderwatch (#12), the story told him up to the Guild counter. #13 "*i walk up to the counter and put the ring on the
// boards* found it in the ditch by the stone *i say and slide the slip over too*" planned the turn-in alone: "CANNOT TURN
// IN — contracts are turned in at a Guild hall", the story invented a clerk's lunch break, the run ended unpaid (#14).
// Fix (commands.js deskWay): a desk step in a town whose Guild hall the world knows, with no way of his before it, goes to
// that hall first as a coupled way; the step runs at the desk with its own checks.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { deskWay } from '../../src/v4/commands.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N1-G-41001-T1.json.gz';
const QUEST = 'quest.the_ring_at_the_old_mile_stone';
const HALL = 'loc.alderwatch.guild_hall';
const E = await engineAt(root);
const t13 = await replayTurn(E, RUN, 13, { reply: false });

test('Nutzertest N1-G-41001-T1 #13: in Alderwatch, the turn-in at the counter goes into the hall first and is paid there, once', () => {
    assert.deepEqual(t13.errors, []);
    assert.equal(t13.before.scene.at, 'loc.alderwatch', 'the recorded prefix: he stands in the town, not in its hall');
    assert.equal(t13.before.quests[QUEST].status, 'active');
    assert.equal(t13.after.scene.at, HALL, 'the short way into the hall is booked');
    assert.equal(t13.after.quests[QUEST].status, 'completed');
    const paid = t13.after.entities.pc.sheet.gold - t13.before.entities.pc.sheet.gold;
    assert.ok(paid > 0, `the contract pays once (${paid} gold)`);
    assert.ok(!Object.values(t13.after.objects).some((o) => o.holder?.entity === 'pc' && /wedding band/i.test(o.name || '')), 'the ring is handed over');
});

// Nutzertest Phase 1 (N1-G-41001-T1 #8 and #12, N1-B-41003 #24): the reply's report of a turn whose way was booked had the
// line "Your last reply left open what happened to: action 1; the engine treats it as not done" for the next narrator,
// although a way asks no answer line and its arrival stood booked (runtime.js applyExtraction). A step that owes its line
// stays named (tests/v4/golden_v12.test.js, reply18_missing_expected).
test('Nutzertest N1-G-41001-T1 #8/#12: a booked way is never told to the next narrator as "not done"', async () => {
    for (const n of [8, 12]) {
        const t = await replayTurn(E, RUN, n, { reply: true });
        assert.deepEqual(t.errors, []);
        assert.equal(t.after.scene.at === t.before.scene.at, false, `#${n}: the way arrived`);
        assert.doesNotMatch(JSON.stringify(t.chat.slice(t.index)), /left open what happened to/, `#${n}`);
    }
});

// Protection (deskWay itself, on the state before #13): the way is added only in a town with a known hall, outside the hall,
// with no way of his own before the desk step, out of a fight and outside a dungeon; anything else stays as planned and
// the desk step keeps its own refusal ("contracts are turned in at a Guild hall").
test('Nutzertest deskWay protected: no way in the hall, in a fight, in a dungeon, in the wilds, in a town without a hall, or after his own go', () => {
    const s0 = t13.before;
    const turnIn = { seq: 1, type: 'quest.turn_in', quest: QUEST, quote: 'slide the slip over' };
    const at = (loc, more = {}) => ({ ...s0, ...more, scene: { ...s0.scene, at: loc } });
    // the case of #13: one go to the town's hall, then the desk step one later
    const made = deskWay(s0, [turnIn]);
    assert.deepEqual(made.map((c) => [c.seq, c.type, c.to ?? null]), [[1, 'go', HALL], [2, 'quest.turn_in', null]]);
    assert.equal(made[0].desk_way, true);
    // a step before the desk keeps its place and number
    const look = { seq: 1, type: 'look' };
    assert.deepEqual(deskWay(s0, [look, { ...turnIn, seq: 2 }]).map((c) => [c.seq, c.type]), [[1, 'look'], [2, 'go'], [3, 'quest.turn_in']]);
    for (const [why, s, cmds] of [
        ['in the hall', at(HALL), [turnIn]],
        ['in a fight', { ...s0, encounter: { id: 'enc.test' } }, [turnIn]],
        ['in a dungeon', at('loc.mossback_warrens'), [turnIn]],
        ['in the wilds (no settlement)', at('loc.alderwatch.umland.the_old_mile_stone_on_the_west_road'), [turnIn]],
        ['in a town without a hall', at('loc.thornheart'), [turnIn]],
        ['after his own go', s0, [{ seq: 1, type: 'go', to: 'loc.alderwatch.the_quartermasters_stall_in_the_yard' }, { ...turnIn, seq: 2 }]],
        ['no desk step', s0, [look]],
    ]) assert.deepEqual(deskWay(s, cmds), cmds, why);
});
