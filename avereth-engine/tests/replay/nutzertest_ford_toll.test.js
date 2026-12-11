// Nutzertest Phase 3 (P3-W-43001, Warrior, user profile user_v3, candidate N7 d676a605): SURR-01. At the ford on the east
// road two toll bandits stopped him; at 3 HP, after "Toll. Sixty gold and you walk", he tried three times to buy his life:
// #22 "*i hold up my hands and drop the sword* i dont have sixty. i have sixty five total, take it and let me go" (the
// planner quoted across the asterisks → "Kampfhandlungen und Voraussetzungen ausdrücklich klären."), #23 the HUD's surrender
// without terms beside words of gold (D6 conflict, correct), #24 "i surrender *i say and offer him all sixty five gold for my
// life*" (planned as give → "An offer or condition cannot release property."); #25 he fled and died. Words that offer make an
// offer, as the HUD's „Angebot“ does (nothing leaves him before the other side accepts); a quote is read as his own words
// asterisks aside, as agency.js reads every other command; the reason of a refused surrender is told in his language.
import test from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { replayTurn } from '../../tools/replay/naturtest.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const RUN = 'tests/replay/fixtures/nutzertest/P3-W-43001.json.gz';
const E = await engineAt(root);
const refusal = (t) => String(E.host.rec(t.chat[t.index])?.action_error || '');
const coins = (t) => (t.events || []).filter((e) => e.t === 'coin.changed');
const plan = (text, quote, mode) => [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'surrender',
    target: 'npc.ford_billhooks', terms: [{ object: 'coin', qty: 65, mode, quote }], quote: text }] }) }];

test('SURR-01 P3-W-43001 #24: "offer him all sixty five gold for my life" is a surrender offering 65 gold; nothing moves yet', async () => {
    const t = await replayTurn(E, RUN, 24, {});
    assert.deepEqual(t.errors, []);
    assert.equal(refusal(t), '');
    const n = t.after.encounter.negotiation;
    assert.equal(n.stage, 'offered');
    assert.equal(n.target, 'npc.ford_billhooks');
    assert.deepEqual(n.terms.map((x) => [x.object, x.qty, x.mode]), [['coin', 65, 'offer']]);
    assert.deepEqual(n.released, []);
    assert.equal(t.after.entities.pc.sheet.gold, 65);
    assert.deepEqual(coins(t), []);
});

test('SURR-01 P3-W-43001 #22: a quote across the asterisks is his words; the refusal names the missing gold and the way out', async () => {
    const t = await replayTurn(E, RUN, 22, {});
    assert.deepEqual(t.errors, []);
    assert.equal(refusal(t), 'Kapitulation nicht ausgeführt: der Goldbetrag steht nicht in deinen Worten. Nenne ihn mit „gold“ („65 gold“, „all my gold“), oder wähle es im HUD unter „Angebot“ und sende erneut.');
    assert.equal(t.after.encounter.negotiation, undefined);
    assert.deepEqual(coins(t), []);
});

test('SURR-01 guard: words that hand the gold over now still hand it over now', async () => {
    const text = 'i surrender *i say and hand him sixty five gold*';
    const t = await replayTurn(E, RUN, 24, { text, answers: plan(text, 'hand him sixty five gold', 'give') });
    assert.deepEqual(t.errors, []);
    assert.equal(refusal(t), '');
    assert.deepEqual(t.after.encounter.negotiation.terms.map((x) => x.mode), ['give']);
    assert.equal(t.after.entities.pc.sheet.gold, 0);
    assert.deepEqual(coins(t).map((e) => e.d.delta), [-65]);
});

test('SURR-01 guard: words that withhold the gold are refused, nothing offered, nothing moved', async () => {
    const text = "i surrender *i say, but i won't give him my sixty five gold*";
    const t = await replayTurn(E, RUN, 24, { text, answers: plan(text, "i won't give him my sixty five gold", 'give') });
    assert.deepEqual(t.errors, []);
    assert.notEqual(refusal(t), '');
    assert.equal(t.after.encounter.negotiation, undefined);
    assert.equal(t.after.entities.pc.sheet.gold, 65);
    assert.deepEqual(coins(t), []);
});
