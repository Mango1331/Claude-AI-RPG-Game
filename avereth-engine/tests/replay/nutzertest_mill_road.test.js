// Nutzertest Phase 2, wave C (N4-M-42009, Mage, user profile user_v3, candidate N4 2dc1cfc3, 80 inputs):
// RCPT-01 (#56): Dredge paid the agreed twenty for the adder: "… and counted twenty gold into Alaric's palm, whole coins …
// 'Twenty, as agreed.'" The extractor reported the handover with said "Twenty, as agreed." and its money words beside it;
// the engine looked for the money only inside said, opened a receipt card ("wallet 111 gold → 131 gold" read as booked),
// the card lapsed with his next step and "#pay" two turns later found nothing: twenty gold lost. Money words that stand
// once in the same paragraph as the handover's own words, read there exactly, are that handover's money (D3).
// HUD-19 (#71): "Näher gehen → Arcane Bolt → Wild Boar A" chosen, "*i step closer and loose the bolt at the big one*" typed;
// the planner's step closer was the selection's own, its bolt went at Wild Boar B. D6 refused rightly, but "Dein Text"
// showed the step closer, and he took it for a movement problem. It now shows the step that differs.
// FORD-01 (#45): halted on his way to Coldford mill yard at the flooded ford where he stands, "the broad shallows it is
// *i wade in*" was refused as "arrival pending": getting past the obstacle here is the way itself.
// BOARD-03 (#40): "Annehmen" on the board card of the day before for the bell contract he had turned in and been paid
// for said only "Dieser Vertrag ist hier nicht mehr annehmbar". The refusal now says why.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn, loadNaturtest, userIndex } from '../../tools/replay/naturtest.mjs';
import { validateActionSelection } from '../../src/action_input.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/N4-M-42009.json.gz';
const E = await engineAt(root);
const all = (t) => [...t.events, ...t.replyEvents];
const outcome = (t) => t.after.last?.outcome || {};
const refusal = (t) => E.host.rec(t.chat[t.index])?.action_error || '';

test('RCPT-01 N4-M-42009 #56: the agreed twenty counted into his palm beside "Twenty, as agreed." are booked once', async () => {
    const t = await replayTurn(E, RUN, 56, { reply: true });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.entities.pc.sheet.gold, 111);
    assert.equal(t.after.entities.pc.sheet.gold, 131);
    const paid = all(t).filter((e) => e.t === 'transaction.completed');
    assert.equal(paid.length, 1);
    assert.equal(paid[0].d.from, 'npc.dredge');
    assert.equal(paid[0].d.gold, 20);
    assert.ok(!all(t).some((e) => e.t === 'decision.opened'), 'no receipt card');
});

test('RCPT-01 guard: money words in another paragraph than the handover\'s own words stay a receipt card', async () => {
    const run = loadNaturtest(RUN);
    const recorded = run.answers[userIndex(run, 56) + 1];
    const extracted = recorded.map((a) => ({ ...a, content: a.content.replace('"said":"Twenty, as agreed."', '"said":"Is he bitten? Bring him in, then."') }));
    assert.notDeepEqual(extracted, recorded);
    const t = await replayTurn(E, RUN, 56, { reply: true, extracted });
    assert.deepEqual(t.errors, []);
    assert.equal(t.after.entities.pc.sheet.gold, 111);
    assert.ok(!all(t).some((e) => e.t === 'transaction.completed'));
    assert.ok(all(t).some((e) => e.t === 'decision.opened' && e.d.decision.route === 'receipt' && e.d.decision.amount_gold === 20));
});

test('HUD-19 N4-M-42009 #71: the refusal shows the plan step that differs from the selection, not its first step', async () => {
    const t = await replayTurn(E, RUN, 71, { reply: false });
    assert.deepEqual(t.errors, []);
    const r = refusal(t);
    assert.match(r, /^Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich/);
    assert.match(r, /Ausgewählt: „Näher gehen → Arcane Bolt → Wild Boar A/);
    assert.match(r, /Dein Text: „loose the bolt at the big one before they notice me“ – geplant als Arcane Bolt → Wild Boar B\./, r);
    assert.ok(!t.events.some((e) => e.t === 'resource.changed'), 'nothing ran');
});

test('FORD-01 N4-M-42009 #45: wading the flooded ford where he stands is rolled on his way, not held for the arrival', async () => {
    const t = await replayTurn(E, RUN, 45, { reply: false });
    assert.deepEqual(t.errors, []);
    assert.equal(t.before.features['feat.1'].at, t.before.scene.at);
    const a = outcome(t).actions;
    assert.match(a[0], /^1\. CONTINUES — toward Coldford mill yard/);
    assert.match(a[1], /^2\. (?:GETS PAST|FAILS) — collapsed culvert and flooded ford \(feat\.1\)/);
    assert.ok(!a.some((l) => /arrival pending|has not arrived yet/.test(l)));
    assert.equal(outcome(t).resolutions.find((r) => r.seq === 2).status, 'resolved');
});

test('FORD-01 guard: making the obstacle harmless after the journey step still waits for the arrival', async () => {
    const t = await replayTurn(E, RUN, 45, { reply: false, answers: [{ purpose: 'plan', content: JSON.stringify({ commands: [
        { seq: 1, type: 'journey.continue', quote: 'right then, the broad shallows it is' },
        { seq: 2, type: 'attempt', feature: 'feat.1', aim: 'disable', approach: 'clearing the culvert', stat: 'VIT', tool: null, possible: null, quote: 'i wade in, keeping off the roadbed like he said' }] }) }] });
    assert.deepEqual(t.errors, []);
    assert.equal(outcome(t).resolutions.find((r) => r.seq === 2).reason, 'arrival pending');
    assert.equal(t.after.features['feat.1'].status, 'active');
});

test('BOARD-03 N4-M-42009 #40: "Annehmen" on yesterday\'s card for a contract he turned in says why it is refused', async () => {
    const t = await replayTurn(E, RUN, 40, { reply: false });
    const quest = 'quest.the_shepherds_lost_bronze_bell';
    assert.equal(t.before.quests[quest].status, 'completed');
    const check = validateActionSelection({ id: 'x', kind: 'quest.accept', quest }, t.before, E.content);
    assert.equal(check.ok, false);
    assert.equal(check.reason, 'Dieser Vertrag ist hier nicht mehr annehmbar (er hat ihn schon abgegeben und ist bezahlt)');
});
