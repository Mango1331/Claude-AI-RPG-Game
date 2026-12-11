// Nutzertest Phase 2 CLAR-01 (N2-W-42001 #27, Warrior, three boars, candidate N2): "*i catch C on my flat and swing at B as
// it comes in*". The planner read Guard and an attack on boar B: two major actions in one turn. The refusal is right; its
// line was only "Choose at most one major and one minor." and named neither action (#28 found the way). D6 asks that a
// refusal says what was chosen and how to correct it: the line names both actions and their slot.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N2-W-42001.json.gz';
const E = await engineAt(root);

test('CLAR-01 N2-W-42001 #27: Guard and an attack together are refused with both actions named, nothing spent', async () => {
    const t = await replayTurn(E, RUN, 27, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.equal(t.action, 'not_executed');
    const text = JSON.stringify(E.host.rec(t.chat[t.index]));
    assert.match(text, /Choose at most one major and one minor: Guard and Basic Attack are both major actions; one of them this turn \(a minor action can go with it\)\./);
    assert.equal(t.events.length, 0, 'nothing booked');
    assert.equal(t.after.entities.pc.sheet.hp, t.before.entities.pc.sheet.hp);
});

test('CLAR-01 guard: #28 (his next words, one attack) runs as before', async () => {
    const t = await replayTurn(E, RUN, 28, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.notEqual(t.action, 'not_executed');
    assert.doesNotMatch(JSON.stringify(E.host.rec(t.chat[t.index])), /Choose at most one major/);
});
