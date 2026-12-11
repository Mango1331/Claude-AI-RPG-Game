// Nutzertest Phase 2 BACK-01 (N3-W-42004 #23–#29, Warrior, user profile user_v3, candidate N3 a8fe547c): after the first boar
// fell at Halloway's orchard two more had broken away into the brush (wild boar 1 and 2, left there). He took the west
// trail after them; his search failed, and the story still showed one grown boar standing its ground among the hazel.
// The extractor added it; the engine refused it (Patch 5 "group_unclear: 1 wild boar: 2 of this kind were left here a short
// while ago; the reply does not say which"). The boar of the story was not in the world: his next four attacks on it ended
// in "ATTACK — TARGET NEEDED … is not a valid target in the active scene".
// BACK-01 (D5: reuse what exists; no precautionary refusal for every thinkable model error): fewer than were left here are
// among them, hurt as they were (never unhurt copies); a whole group of just that many first, else in order.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N3-W-42004.json.gz';
const E = await engineAt(root);
const run = loadNaturtest(RUN);

test('BACK-01 N3-W-42004 #23: the one boar the story shows after his search is one of the two left there, no refusal, no copy', async () => {
    const t = await replayTurn(E, RUN, 23, { reply: true, carry: true });
    assert.deepEqual(t.errors, []);
    const left = ['mon.wild_boar_1', 'mon.wild_boar_2'];
    assert.ok(left.every((id) => t.before.entities[id]?.left && !t.before.scene.present.includes(id)), 'both were left here');
    assert.ok(!t.replyEvents.some((e) => e.t === 'delta.rejected' && e.d.rule === 'group_unclear'), 'no refusal');
    assert.deepEqual(left.filter((id) => t.after.scene.present.includes(id)), ['mon.wild_boar_1'], 'one of them is here again');
    assert.equal(t.after.entities['mon.wild_boar_3'], undefined, 'no unhurt copy');
});

test('BACK-01 #24: his next plan sees that boar present, so the HUD and the planner can aim at it', async () => {
    const t23 = await replayTurn(E, RUN, 23, { reply: true, carry: true });
    const chat = t23.chat.concat(run.messages.slice(t23.chat.length));
    const t = await replayTurn(E, RUN, 24, { reply: false, chat, carry: true });
    assert.deepEqual(t.errors, []);
    assert.ok(t.before.scene.present.includes('mon.wild_boar_1'));
    const plan = JSON.stringify(t.prompts.filter((p) => p.purpose === 'plan')).replace(/\\"/g, '"');
    assert.match(plan, /mon\.wild_boar_1 \[Wild Boar G\] \(wild boar/);
});
