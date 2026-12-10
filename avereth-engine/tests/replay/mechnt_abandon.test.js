// Mechanik-Naturtest 10.12.2026, QAB-01 (M3-M-32045 t46, Phase 3 on K2): the clerk had asked about a listing the
// narrator had told ("Ledger Correction … Sent for, or just spoken with?"); the Mage answered "Just spoken with … Strike
// that one from my name and keep it clear of the board for me". The planner read "that one" as his only active contract
// (the chisel) and planned quest.abandon; the engine gave it up at the desk and took back its slip: no payout, the
// contract gone for good. Giving up a contract cannot be undone, so the agency guard keeps it only when its words say the
// act or name a contract as the planner is taught (abandon, give up, cancel, quit, drop; quest, contract, job, slip) or
// name the contract itself; anything else is a probable misreading and is removed like every other one (nothing booked).
// Originals: tests/replay/fixtures/mechnt.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';
import { guardCommands } from '../../src/v4/agency.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const M45 = 'tests/replay/fixtures/mechnt/M3-M-32045.json.gz';
const E = await engineAt(root);
const CHISEL = 'quest.the_academys_relief_slab_chisel_at_the_cleft';

test('QAB-01 M3-M-32045 t46: "Strike that one from my name" gives up no contract – the chisel contract and its slip stay', async () => {
    const r = await replayTurn(E, M45, 46, { reply: false });
    assert.deepEqual(r.errors, []);
    assert.equal(r.events.some((e) => e.t === 'quest.status' && e.d.to === 'abandoned'), false, JSON.stringify(r.events.filter((e) => /quest/.test(e.t))));
    assert.equal(r.events.some((e) => e.t === 'object.consumed'), false);
    assert.equal(r.after.quests[CHISEL].status, 'active');
});

const context = { quests: new Map([[CHISEL, { title: "The Academy's Relief-Slab Chisel at the Cleft" }], ['quest.ferry_job', { title: 'Ferry Job' }]]) };
const abandon = (quest, quote) => ({ seq: 1, type: 'quest.abandon', quest, quote });
const kept = (message, c) => guardCommands(message, [c], context);

test('QAB-01 guard: words that neither give up nor name the contract are a misreading; the drop says why', () => {
    const msg = "\"Just spoken with, I'm afraid. Strike that one from my name and keep it clear of the board for me; I'll not have the Guild looking a fool.\"";
    const g = kept(msg, abandon(CHISEL, "Strike that one from my name and keep it clear of the board for me; I'll not have the Guild looking a fool."));
    assert.deepEqual(g.kept, []);
    assert.equal(g.dropped[0].rule, 'unnamed');
    const yes = kept('"Yes, strike that one."', abandon('quest.ferry_job', 'Yes, strike that one.'));
    assert.deepEqual(yes.kept, []);
});

test('QAB-01 guard: the give-up words of the planner prompt and a named contract or slip are kept', () => {
    for (const [message, quest, quote] of [
        ['I give up the ferry job.', 'quest.ferry_job', 'I give up the ferry job.'],
        ['*i walk back to the guild office and hand the slip back*', 'quest.ferry_job', 'hand the slip back'],
        ['I cancel this job.', 'quest.ferry_job', 'I cancel this job.'],
        ['I abandon the quest.', 'quest.ferry_job', 'I abandon the quest.'],
        ['"I\'m giving it up, sorry."', 'quest.ferry_job', "I'm giving it up, sorry."],
        ['"Strike the chisel job from my name."', CHISEL, 'Strike the chisel job from my name.'],
        ['"I quit."', 'quest.ferry_job', 'I quit.'],
        ['*I am done with this job; pay me for the part I did*', 'quest.ferry_job', 'I am done with this job'],
        ['"Take the contract back, I\'m through."', CHISEL, "Take the contract back, I'm through."],
    ]) {
        const g = kept(message, abandon(quest, quote));
        assert.equal(g.kept.length, 1, `${message}: ${JSON.stringify(g.dropped)}`);
    }
});

test('QAB-01 guard: a contract the guard does not know is left to the engine (it refuses an unknown contract itself)', () => {
    const g = guardCommands('"Strike that one."', [abandon('quest.no_such', 'Strike that one.')], context);
    assert.equal(g.kept.length, 1);
});
