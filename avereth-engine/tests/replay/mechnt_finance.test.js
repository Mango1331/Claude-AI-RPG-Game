// Mechanik-Naturtest (GPT-MECH-05): coin the engine itself credited him from a giver just now (a sale at its accepted bid,
// wages, a payout) is that coin when the reply shows it handed over (domain.js credits: "coin the story then shows him
// pick up there that day is this coin, not new coin"). Counter-checks on originals of the natural test, without a
// provider: the engine booked the sale in his turn; the reply's extraction adds the same coin as an independent gift.
//   K13-R #125 (18 gold for three glimmer shards, the shopkeeper): a989a370 booked the 18 twice when the gift's words
//              carry the amount ("eighteen gold"), whatever its why ("payment for the sale" too: the older .142 rule
//              wanted the goods named); without amount words the N9 B receipt card offered it again, and #pay booked it
//   W-57-T1 #155 (3 gold, the reed woman): without amount words the same card
// Now: refused as engine_booked (no booking, no card), with a correction that names the credited coin. Protections: a
// separate extra the reply's own words make one ("a little extra") is booked; the Guild's payout rule, the wages card
// of M-59 #71 (no engine credit, tests/replay/naturtest_finance.test.js) and the fold stay as they were.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { engineAt } from '../../tools/replay/replay.mjs';
import { loadNaturtest } from '../../tools/replay/naturtest.mjs';
import { LOG_KEYS } from '../../src/validate.js';
import { tradeText } from '../../tools/replay/contract_s3.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const none = async (q) => { throw new Error(`no model call expected (${q.purpose})`); };
const scripted = (list, map = null) => { const q = [...list]; return async ({ purpose }) => { const n = q.shift(); if (!n) throw new Error(`no recorded answer for ${purpose}`); return map ? map(n.content, purpose) : n.content; }; };

/** His recorded turn i and the recorded reply, the reply's extraction with one more line (gift); append: words added to the reply. */
async function withGift(id, i, gift, { append = '' } = {}) {
    const run = loadNaturtest(id);
    const chat = structuredClone(run.messages.slice(0, i));
    const user = structuredClone(run.messages[i]);
    delete user.extra.avereth;
    chat.push(user);
    // Handel Stufe 3: der aufgezeichnete Plan (vor cmd-2.0) auf das Angebotsbuch vor dem Zug übersetzt (contract_s3.mjs)
    const before = E.host.foldChat(chat, i).state;
    await E.runtime.prepareGenerationAsync(chat, E.content, { llm: scripted(run.answers[i] || [], (t, p) => (/^(?:plan|interpret)/.test(p) ? tradeText(t, before, E.content) : t)) });
    const narr = structuredClone(run.messages[i + 1]);
    delete narr.extra.avereth;
    narr.mes += append;
    chat.push(narr);
    const answers = (run.answers[i + 1] || []).map((a, k) => (k === 0 ? { ...a, content: `${a.content}\n${JSON.stringify(gift)}` } : a));
    if (E.runtime.processReplyAny(chat, i + 1, E.content).extract) await E.runtime.runExtraction(chat, i + 1, E.content, scripted(answers));
    const events = [...(E.host.rec(chat[i])?.events || []), ...(E.host.rec(chat[i + 1])?.events || [])];
    return { chat, events, before: E.host.foldChat(chat, i).state, rec: E.host.rec(chat[i + 1]) };
}
const coins = (r) => r.events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);
const cards = (r) => r.events.filter((e) => e.t === 'decision.opened').map((e) => e.d.decision);
const giftRule = (r) => r.events.filter((e) => e.t === 'delta.rejected' && e.d.item?.type === 'coin.gift').map((e) => e.d.rule);
function onceEach(chat) {
    const f = E.host.foldChat(chat);
    assert.deepEqual(f.errors || [], []);
    const seen = new Set();
    for (const m of chat) for (const e of E.host.rec(m)?.events || []) {
        const k = LOG_KEYS[e.t]?.(e.d);
        if (!k) continue;
        assert.ok(!seen.has(k[0]), k[1]);
        seen.add(k[0]);
    }
    return f.state;
}
const SHOP = 'npc.personglassmere_arcane_shopkeeper', REED = 'npc.reed_woman_old';
const gift = (from, gold, why, said, quote) => ({ type: 'coin.gift', from, gold, why, said, phase: 'transferred', relation: 'independent', ...(quote ? { money: { quote } } : {}) });

test('MECH-05 K13-R #125: the sale\'s 18 gold told again as an independent gift with its amount is booked once (a989a370: 18 + 18)', async () => {
    for (const why of ['payment for the sale', 'for the shards he handed over']) {
        const r = await withGift('K13-R', 125, gift(SHOP, 18, why, 'eighteen gold, stacked in rows on the scarred wood', 'eighteen gold'));
        assert.deepEqual(coins(r), [18], why);
        assert.deepEqual(giftRule(r), ['engine_booked'], why);
        assert.match((r.rec.corrections || []).join('\n'), /18 gold for Glimmer Crystal Shard ×3 are already in his purse/);
        const s = onceEach(r.chat);
        assert.equal(s.entities.pc.sheet.gold, r.before.entities.pc.sheet.gold + 18);
    }
});

test('MECH-05 K13-R #125 / W-57-T1 #155: the sale\'s coin told without its amount opens no receipt card (a989a370: a card, and #pay booked it again)', async () => {
    const shop = await withGift('K13-R', 125, gift(SHOP, 18, 'for the shards', 'counted the coin out of a locked drawer below'));
    const reed = await withGift('W-57-T1', 155, gift(REED, 3, 'for the skins and fangs', 'laid them on his palm one at a time'));
    // without amount words the report's amount equal to the credit is that coin, even when its why calls it thanks
    const thanks = await withGift('K13-R', 125, gift(SHOP, 18, 'thanks, a little extra', 'counted the coin out of a locked drawer below'));
    for (const [r, gold] of [[shop, 18], [reed, 3], [thanks, 18]]) {
        assert.deepEqual(cards(r), [], 'no card');
        assert.deepEqual(coins(r), [gold], 'the sale once');
        assert.deepEqual(giftRule(r), ['engine_booked'], 'told as the credited coin, not as missing words');
        assert.doesNotMatch((r.rec.corrections || []).join('\n'), /does not show this amount/);
        // nothing to confirm: a #pay of the card id a989a370 opened books nothing
        r.chat.push({ mes: `#pay dec.pay.t${r.before.turn}.r1`, is_user: true, is_system: false, extra: {} });
        await E.runtime.prepareGenerationAsync(r.chat, E.content, { llm: none });
        assert.deepEqual((E.host.rec(r.chat.at(-1))?.events || []).filter((e) => e.t === 'coin.changed'), []);
        onceEach(r.chat);
    }
});

test('MECH-05 protections: an extra the reply\'s own words make one is booked beside the sale; a Guild-hall giver stays the Guild\'s rule', async () => {
    const extra = ' Then, as an afterthought, she pressed two gold into his hand. "A little extra, for clean work."';
    const r = await withGift('K13-R', 125, gift(SHOP, 2, 'a little extra for clean work', 'she pressed two gold into his hand. "A little extra, for clean work."', 'two gold'), { append: extra });
    assert.deepEqual(coins(r), [18, 2]);
    const s = onceEach(r.chat);
    assert.equal(s.entities.pc.sheet.gold, r.before.entities.pc.sheet.gold + 20);
    // a separate thanks without amount words (another amount than the sale's): his card, booked once by #pay
    const tip = await withGift('K13-R', 125, gift(SHOP, 2, 'thanks for clean work', 'counted the coin out of a locked drawer below'));
    const [card] = cards(tip);
    assert.deepEqual([card?.route, card?.amount_gold, coins(tip)], ['receipt', 2, [18]]);
    tip.chat.push({ mes: `#pay ${card.id}`, is_user: true, is_system: false, extra: {} });
    await E.runtime.prepareGenerationAsync(tip.chat, E.content, { llm: none });
    assert.deepEqual((E.host.rec(tip.chat.at(-1))?.events || []).filter((e) => e.t === 'coin.changed').map((e) => e.d.delta), [2]);
    assert.equal(onceEach(tip.chat).entities.pc.sheet.gold, tip.before.entities.pc.sheet.gold + 20);
    // M-51-T1 #97: Ede at the Guild hall: the Guild's payout rule decides, as before
    const ede = await withGift('M-51-T1', 97, gift('npc.ede', 13, 'for the hides', 'thirteen gold in stamped rounds', 'thirteen gold'));
    assert.deepEqual([coins(ede), giftRule(ede)], [[13], ['guild_payout']]);
});
