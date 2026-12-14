// Mechanikrunde nach dem Naturtest, Paket 5 (Fachplan §12.6 N9 B; ENT-425): the confirmation card where the player's
// consent is the open question. Originals of the natural test, reproduced without a provider from tests/replay/naturtest/:
//   K14-R #16  he sells the pelt to Malessa; her 1 gold for it was refused (sale_evidence: the words do not show exactly
//              this sale): now a sale card, sold only by his #pay, once
//   M-59 #71   Mistress Cooper hands him the 3 gold wages; refused (coin_evidence): now a receipt card, booked by #pay, once
//   K14-R #68  "Twelve gold all told … I count out twelve gold": the bath line was told with a condition, so it has no
//              binding price; the firm lines cost 10, not 12: no card, nothing booked (the limitation stays visible). With
//              the firm lines' own total (a counter-check of the same state) a purchase card buys exactly those lines
//   M-59 #81   the planner turned the wages round (he pays her 3 gold): a free payment card that books nothing by itself
// A card is confirmed only by the player's own message "#pay <id>" (the HUD's second click sends exactly that); a "yes"
// is no confirmation. At the confirmation the existing booking paths check again (trade.js bookPurchase/bookSale, the
// gift's identity); the card lapses with his next acting message or a change of place.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { engineAt, loadRun, replayRun } from '../../tools/replay/replay.mjs';
import { loadNaturtest, replayTurn } from '../../tools/replay/naturtest.mjs';
import { applyEvent } from '../../src/state.js';
import { openCards, payCard } from '../v4/pay_card.js';
import { paymentsModel } from '../../src/ui/model/panes.js';
import { paymentsHtml } from '../../src/ui/view/hub.js';
import { openDecisionTexts } from '../../src/v4/catalog.js';
import { LOG_KEYS } from '../../src/validate.js';
import { arrivalEvents } from '../../src/v4/arrival.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const E = await engineAt(path.resolve(root));
const none = async (q) => { throw new Error(`no model call expected (${q.purpose})`); };
const gold = (s) => s.entities.pc.sheet.gold;
const all = (r) => [...r.events, ...r.replyEvents];
const coins = (events) => events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);
const rejected = (r, rule) => all(r).filter((e) => e.t === 'delta.rejected' && e.d.rule === rule);
const actions = (r) => (r.events.find((e) => e.t === 'outcome.recorded')?.d?.outcome?.actions || []).join('\n');

/** The player's own message after the replayed turn, through the host as ST sends it (no model call). */
async function send(chat, mes) {
    chat.push({ mes, is_user: true, is_system: false, extra: {} });
    const r = await E.runtime.prepareGenerationAsync(chat, E.content, { llm: none });
    const events = E.host.rec(chat[chat.length - 1])?.events || [];
    if (r.action === 'panels') chat.push({ mes: r.panels.join('\n\n'), is_user: false, is_system: true, extra: { avereth_panel: true } });
    return { r, events, text: (r.panels || []).join('\n') };
}
function folded(chat) {
    const f = E.host.foldChat(chat);
    assert.deepEqual(f.errors || [], [], 'the chat folds without errors');
    // no booking twice (validate.js LOG_KEYS: a gift once, a payout once …)
    const seen = new Set();
    for (const m of chat) for (const e of E.host.rec(m)?.events || []) {
        const k = LOG_KEYS[e.t]?.(e.d);
        if (!k) continue;
        assert.ok(!seen.has(k[0]), k[1]);
        seen.add(k[0]);
    }
    return f.state;
}

// ------------------------------------------------------------------------------------------------ K14-R #16: the sale card
test('N9 B K14-R #16: the sale the reply tells (1 gold for the pelt) is a sale card, no refusal; nothing sold before his #pay', async () => {
    const r = await replayTurn(E, 'K14-R', 16);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(rejected(r, 'sale_evidence'), [], 'K14: refused as sale_evidence');
    const [card] = openCards(r.after);
    assert.deepEqual({ ...card, source: null }, {
        id: 'dec.pay.t16.s1', kind: 'payment', state: 'needs_confirmation', route: 'sale', seller: 'npc.malessa', at: 'loc.alderwatch.guild_hall',
        amount_gold: 1, what: 'F-Rank Feral Dog Pelt', object: 'obj.loot.feral_dog.pelt.f', units: 1, floor: 1, turn: 16, source: null,
    });
    assert.deepEqual(coins(all(r)), [], 'no coin');
    assert.ok(!all(r).some((e) => e.t === 'object.moved'), 'the pelt stays his');
    assert.equal(r.after.objects['obj.loot.feral_dog.pelt.f'].holder.entity, 'pc');
    assert.equal(gold(r.after), gold(r.before));
    // the card in the HUD row (its own words), the catalog's OPEN DECISION and the narrator's view
    const [row] = paymentsModel(r.after, E.content);
    assert.deepEqual({ id: row.id, route: row.route, amount: row.amount, enough: row.enough }, { id: card.id, route: 'sale', amount: 1, enough: true });
    assert.equal(row.afterText, `${gold(r.after) + 1} gold`);
    assert.match(paymentsHtml([row]), /Verkauf offen: F-Rank Feral Dog Pelt an .* für <b>1 gold<\/b>.*data-av-pay="dec\.pay\.t16\.s1"/s);
    assert.match(paymentsHtml([row], { confirm: card.id }), /Wirklich verkaufen\? Geldbeutel danach \d+ gold\..*Ja, verkaufen/s);
    assert.match(openDecisionTexts(r.after).join('\n'), /SALE CARD/);
    // the reply's own System line names the card and its one way of confirmation
    assert.deepEqual(E.host.rec(r.chat[r.index + 1]).system, ['SALE CARD — NOT SOLD YET: F-Rank Feral Dog Pelt to Malessa for 1 gold, as the reply tells it; the engine books a sale only by an accepted bid. To sell exactly this, send on its own: #pay dec.pay.t16.s1']);
});

test('N9 B K14-R #16: his #pay sells exactly the pelt to Malessa for 1 gold, once; a second #pay sells nothing', async () => {
    const r = await replayTurn(E, 'K14-R', 16);
    const id = openCards(r.after)[0].id;
    const before = gold(r.after);
    const pay = await send(r.chat, `#pay ${id}`);
    assert.match(pay.text, /SOLD — F-Rank Feral Dog Pelt to Malessa for 1 gold \(card dec\.pay\.t16\.s1\)/);
    assert.deepEqual(pay.events.map((e) => e.t), ['decision.closed', 'object.moved', 'coin.changed', 'transaction.completed']);
    let s = folded(r.chat);
    assert.equal(gold(s), before + 1);
    assert.equal(s.objects['obj.loot.feral_dog.pelt.f'].holder.entity, 'npc.malessa');
    assert.deepEqual(openCards(s), []);
    const again = await send(r.chat, `#pay ${id}`);
    assert.match(again.text, /there is no open payment card dec\.pay\.t16\.s1/);
    assert.deepEqual(coins(again.events), []);
    s = folded(r.chat);
    assert.equal(gold(s), before + 1, 'no double booking');
});

test('N9 B K14-R #16 → #17: the card lapses with his next acting message (K14-R #17 "I pick up the gold": no sale, no coin)', async () => {
    const r = await replayTurn(E, 'K14-R', 16);
    const id = openCards(r.after)[0].id;
    const run = loadNaturtest('K14-R');
    const next = await replayTurn(E, 'K14-R', 17, { chat: [...r.chat, ...structuredClone(run.messages.slice(r.chat.length))] });
    assert.deepEqual(next.errors, []);
    assert.ok(next.events.some((e) => e.t === 'decision.closed' && e.d.id === id && e.d.status === 'expired'));
    assert.deepEqual(coins(all(next)), []);
    assert.equal(next.after.objects['obj.loot.feral_dog.pelt.f'].holder.entity, 'pc', 'not sold by the story');
    const late = payCard(structuredClone(next.after), E.content, id);
    assert.equal(late.paid, false);
    assert.match(late.line, /no open payment card/);
});

test('N9 B K14-R #16: at the confirmation the sale is checked again (the pelt gone, the buyer away, another place)', async () => {
    const r = await replayTurn(E, 'K14-R', 16);
    const id = openCards(r.after)[0].id;
    // the pelt no longer his
    let s = structuredClone(r.after);
    applyEvent(s, { t: 'object.moved', d: { id: 'obj.loot.feral_dog.pelt.f', to: { entity: 'npc.malessa' } } });
    let p = payCard(s, E.content, id);
    assert.equal(p.paid, false, p.line);
    assert.deepEqual(coins(p.events), []);
    // the buyer gone
    s = structuredClone(r.after);
    s.scene.present = s.scene.present.filter((x) => x !== 'npc.malessa');
    p = payCard(s, E.content, id);
    assert.equal(p.paid, false);
    assert.match(p.line, /Malessa is not here any more/);
    // another place
    s = structuredClone(r.after);
    s.scene.at = 'loc.alderwatch';
    assert.match(payCard(s, E.content, id).line, /lapsed: he is no longer where it was made/);
});

// ------------------------------------------------------------------------------------------------ M-59 #71: the receipt card
test('N9 B M-59 #71: the wages Mistress Cooper hands him are a receipt card; #pay books the 3 gold once', async () => {
    const r = await replayTurn(E, 'M-59', 71);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(rejected(r, 'coin_evidence'), [], 'K14: refused as coin_evidence');
    const [card] = openCards(r.after);
    assert.equal(card.route, 'receipt');
    assert.equal(card.seller, 'npc.mistress_cooper');
    assert.equal(card.amount_gold, 3);
    assert.equal(card.what, 'wages for the night watch, as agreed');
    assert.match(card.gift, /^gift\./);
    assert.deepEqual(coins(all(r)), [], 'not booked before his #pay');
    assert.match(E.host.rec(r.chat[r.index + 1]).system.join('\n'), /^RECEIPT CARD — NOT BOOKED YET: 3 gold from Mistress Cooper \(wages for the night watch, as agreed\).*#pay dec\.pay\.t67\.r1$/);
    const [row] = paymentsModel(r.after, E.content);
    assert.match(paymentsHtml([row]), /Übergabe offen: <b>3 gold<\/b> von .*Annehmen…/s);
    const before = gold(r.after);
    const pay = await send(r.chat, `#pay ${card.id}`);
    assert.match(pay.text, /RECEIVED — 3 gold from Mistress Cooper/);
    const tx = pay.events.find((e) => e.t === 'transaction.completed');
    assert.equal(tx.d.gift.id, card.gift, 'booked as the gift the reply told (its identity)');
    let s = folded(r.chat);
    assert.equal(gold(s), before + 3);
    assert.ok(s.credits.some((c) => c.gift?.id === card.gift));
    // once: the same card again, or a card of the same gift
    assert.equal((await send(r.chat, `#pay ${card.id}`)).events.some((e) => e.t === 'coin.changed'), false);
    s = folded(r.chat);
    const twin = { ...card, id: 'dec.pay.t67.r9', state: 'needs_confirmation', turn: s.turn, at: s.scene.at };
    s.decisions.push(twin);
    const p = payCard(s, E.content, twin.id);
    assert.equal(p.paid, false);
    assert.match(p.line, /booked already/);
    assert.equal(gold(s), before + 3);
});

test('N9 B M-59 #72: a non-acting command (#audit) keeps the card open', async () => {
    const r = await replayTurn(E, 'M-59', 71);
    const run = loadNaturtest('M-59');
    const next = await replayTurn(E, 'M-59', 72, { chat: [...r.chat, ...structuredClone(run.messages.slice(r.chat.length))] });
    assert.equal(next.chat[next.index].mes, '#audit');
    assert.deepEqual(openCards(next.after).map((d) => d.route), ['receipt']);
    assert.equal(payCard(structuredClone(next.after), E.content, openCards(next.after)[0].id).paid, true);
});

// ------------------------------------------------------------------------------------------------ K14-R #68: the purchase card
// Nutzertest D3 (ENT-430, variant B): his plain "I count out twelve gold and pay the barman" is his will to pay; 12 gold
// for lines of which only 10 gold are firm (the bath has no binding price) is a purchase up to his limit of 12, whose total
// the seller names (the buy rule), not "NOT PAID — no hand-over". No card, nothing booked in this message
test('N9 B K14-R #68 original: 12 gold for room, supper and the conditional bath: no card (the firm lines cost 10), nothing booked', async () => {
    const r = await replayTurn(E, 'K14-R', 68);
    assert.deepEqual(r.errors, []);
    assert.deepEqual(openCards(r.after), []);
    assert.deepEqual(coins(all(r)), []);
    assert.match(actions(r), /^1\. BUYS — the big room, supper and the bath if the price is at most 12 gold: the seller may name ONE total/);
    const offer = r.before.offers['offer.t134.5'];
    assert.equal(offer.lines.find((l) => /bath/.test(l.what)).terms, 'conditional', 'the bath line has no binding price');
});

// Nutzertest D3: the card is for words that carry the amount without his will to pay ("I reach for my purse"); his plain
// "I count out ten gold and pay the barman" for exactly the open lines buys them at once (test below)
const TEN = '"Ten gold all told, then — the small room at six, supper at four." I reach for my purse before sitting down.';
const TEN_PLAN = [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: 'npc.mitre_key_barman', amount_gold: 10, for: 'the small room and supper',
    money: { quote: 'Ten gold all told' }, recipient_quote: 'the barman', quote: 'Ten gold all told, then — the small room at six, supper at four.' }] }) }];
const tenGold = () => replayTurn(E, 'K14-R', 68, { reply: false, text: TEN, answers: TEN_PLAN });

const TEN_PAID = '"Ten gold all told, then — the small room at six, supper at four." I count out ten gold and pay the barman before sitting down.';
const TEN_PAID_PLAN = [{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: 'npc.mitre_key_barman', amount_gold: 10, for: 'the small room and supper',
    money: { quote: 'I count out ten gold' }, recipient_quote: 'the barman', quote: 'I count out ten gold and pay the barman before sitting down' }] }) }];

test('Nutzertest D3 K14-R #68: his clear payment of exactly the open lines (6 + 4 = 10 gold) buys them now, once; no card', async () => {
    const r = await replayTurn(E, 'K14-R', 68, { reply: false, text: TEN_PAID, answers: TEN_PAID_PLAN });
    assert.deepEqual(r.errors, []);
    assert.deepEqual(openCards(r.after), []);
    assert.deepEqual(coins(r.events), [-10]);
    assert.deepEqual(r.events.filter((e) => e.t === 'service.granted').map((e) => [e.d.service, e.d.line]), [['lodging', 'l1'], ['meal', 'l2']]);
    assert.match(actions(r), /^1\. ACCEPTS the offer — small room .*hot supper.* for 10 gold; he pays the barman\./);
    assert.equal(gold(r.after), gold(r.before) - 10);
});

test('N9 B K14-R #68 counter-check: the open offer\'s own lines for exactly the named 10 gold make a purchase card; nothing paid before #pay', async () => {
    const r = await tenGold();
    assert.deepEqual(r.errors, []);
    const [card] = openCards(r.after);
    assert.equal(card.route, 'offer');
    assert.equal(card.seller, 'npc.mitre_key_barman');
    assert.equal(card.amount_gold, 10);
    assert.deepEqual(card.picks, [{ offer: 'offer.t132.4', line: 'l1', units: 1, gold: 6 }, { offer: 'offer.t132.4', line: 'l2', units: 1, gold: 4 }]);
    assert.deepEqual(coins(r.events), []);
    assert.match(actions(r), /NOT PAID — the small room and supper: .*Confirmation card dec\.pay\.t\d+\.1: buy small room .*\(6 gold\); hot supper.*\(4 gold\) from the barman for 10 gold/);
    const [row] = paymentsModel(r.after, E.content);
    assert.match(paymentsHtml([row]), /Kauf offen: <b>10 gold<\/b> an .*Bezahlen…/s);
    assert.match(openDecisionTexts(r.after).join('\n'), /PURCHASE CARD/);
});

test('N9 B K14-R #68 counter-check: his #pay buys exactly those lines (lodging and supper granted), once', async () => {
    const r = await tenGold();
    const id = openCards(r.after)[0].id;
    const before = gold(r.after);
    const pay = await send(r.chat, `#pay ${id}`);
    assert.match(pay.text, /PAID — 10 gold to the barman/);
    let s = folded(r.chat);
    assert.equal(gold(s), before - 10);
    assert.deepEqual(pay.events.filter((e) => e.t === 'service.granted').map((e) => [e.d.service, e.d.line]), [['lodging', 'l1'], ['meal', 'l2']]);
    assert.deepEqual(pay.events.find((e) => e.t === 'transaction.completed').d.lines, ['l1', 'l2']);
    assert.deepEqual(coins((await send(r.chat, `#pay ${id}`)).events), []);
    s = folded(r.chat);
    assert.equal(gold(s), before - 10, 'no double booking');
});

test('N9 B K14-R #68 counter-check: at the confirmation the purchase is checked again (offer gone, price changed, coin short, seller away)', async () => {
    const r = await tenGold();
    const id = openCards(r.after)[0].id;
    const refused = (change, re) => {
        const s = structuredClone(r.after);
        change(s);
        const p = payCard(s, E.content, id);
        assert.equal(p.paid, false, p.line);
        assert.deepEqual(coins(p.events), []);
        assert.ok(!p.events.some((e) => e.t === 'service.granted'));
        if (re) assert.match(p.line, re);
    };
    refused((s) => applyEvent(s, { t: 'offer.closed', d: { id: 'offer.t132.4', status: 'withdrawn' } }));
    refused((s) => { s.offers['offer.t132.4'].lines[0].price_gold = 7; });
    refused((s) => { s.entities.pc.sheet.gold = 9; });
    refused((s) => { s.scene.present = s.scene.present.filter((x) => x !== 'npc.mitre_key_barman'); }, /not here any more/);
});

test('N9 B K14-R #68 counter-check: an edited player message no longer carries its card (host input binding)', async () => {
    const r = await tenGold();
    const chat = r.chat;
    const id = openCards(r.after)[0].id;
    chat[r.index].mes = chat[r.index].mes.replace('Ten gold', 'Ten gold, no, twelve');
    const err = E.host.inputRecordError(chat[r.index], r.index);
    assert.match(err?.error || '', /payment input changed/);
    const s = E.host.foldChat(chat).state;
    assert.equal(openCards(s).some((d) => d.id === id), false, 'the card of the changed message is gone');
});

// ------------------------------------------------------------------------------------------------ M-59 #81: protection
test('N9 B M-59 #81 protection: the planner turned the wages round (he pays her 3): a free card that books nothing without #pay', async () => {
    const r = await replayTurn(E, 'M-59', 81);
    assert.deepEqual(r.errors, []);
    const opened = r.events.filter((e) => e.t === 'decision.opened' && e.d.decision.kind === 'payment').map((e) => e.d.decision);
    assert.deepEqual(opened.map((d) => [d.route, d.amount_gold, d.seller]), [['free', 3, 'npc.mistress_cooper']]);
    assert.deepEqual(coins(all(r)), [], 'no coin moved');
    assert.equal(gold(r.after), gold(r.before));
    // the card stays the player's: only his own #pay would pay it, and nothing in the reply did
    assert.deepEqual(openCards(r.after).map((d) => [d.route, d.amount_gold]), [['free', 3]]);
});

test('N9 B K14-R #68 counter-check: a typed "Yes." is no confirmation: the card lapses with that message, nothing is bought', async () => {
    const r = await tenGold();
    const id = openCards(r.after)[0].id;
    r.chat.push({ mes: 'Yes.', is_user: true, is_system: false, extra: {} });
    const llm = async (q) => { if (q.purpose.startsWith('plan')) return JSON.stringify({ commands: [] }); throw new Error(`no ${q.purpose}`); };
    await E.runtime.prepareGenerationAsync(r.chat, E.content, { llm });
    const events = E.host.rec(r.chat[r.chat.length - 1]).events;
    assert.ok(events.some((e) => e.t === 'decision.closed' && e.d.id === id && e.d.status === 'expired'));
    assert.deepEqual(coins(events), []);
    const s = folded(r.chat);
    assert.deepEqual(openCards(s), []);
    assert.equal(payCard(s, E.content, id).paid, false);
});

test('N9 B: every card route lapses with a change of place (arrival.js), as the free payment card did', async () => {
    const cards = [await replayTurn(E, 'K14-R', 16), await replayTurn(E, 'M-59', 71), await tenGold()];
    for (const r of cards) {
        const [card] = openCards(r.after);
        const closed = arrivalEvents(r.after, E.content, { to: 'loc.alderwatch' }).filter((e) => e.t === 'decision.closed');
        assert.deepEqual(closed.map((e) => e.d), [{ id: card.id, status: 'expired' }], card.route);
    }
});

// ------------------------------------------------------------------------------------------------ the frozen finance reader
// Nutzertest D3 (ENT-430, decision of 10.12.2026) is that decision: reportedPrice and the payee rule of payArgument. The
// reader stays frozen at that state; a further change needs a decision of its own again.
// User29 P07/P10 (Fachplan §6 P07/P10, decisions of the User29 Verbesserungspatch; GPT-FP03, §15 W1) is the next one: a
// condition binds its own clause (ownStatement, "if you pay now" met by the purchase) and a bare number of a price speech
// takes its coin from the same speaker's passage before (passageCoin). Frozen again at that state
// User30 .289 A3 (user decision of the User30 Korrekturpatch: trade simplified in full, incl. the GPT precisions; C30-A3)
// is the next one: a concessive or comparing "even if / even when / no matter if / as if" is no open condition
// (CONCESSIVE), and words that only say which of his goods stay out of a lot delimit it (lotDelimitation). Frozen again
test('N9 B: the finance reader is frozen (src/v4/finance_evidence.js unchanged; a change needs a decision of its own)', () => {
    const text = fs.readFileSync(path.join(root, 'src/v4/finance_evidence.js'), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(crypto.createHash('sha256').update(text).digest('hex'), '2e58dc21abeb1bcfab082c9a6c450cff84890f13719ae3155fea058a32aaa95a');
});

test('N9 B batch b16-rogue-sale #80: sale cards of a reply that then takes him elsewhere lapse in it and are told as lapsed, never offered for #pay', async () => {
    const id = 'b16-rogue-sale#80';
    const c = (await replayRun(E, loadRun('b16-rogue-sale'), { only: new Set([id]) })).cases[id];
    // Nutzertest D3 (ENT-430): the pelts and the fangs the reply sells to the clerk for 17 gold are one lot, one card
    // (before: two cards of 17 gold each, for one told price)
    const opened = c.events.filter((e) => e.t === 'decision.opened' && e.d.decision.route === 'sale').map((e) => e.d.decision);
    assert.equal(opened.length, 1);
    assert.deepEqual(opened[0].items.map((x) => [x.object, x.units]), [['obj.loot.otterhound.pelt.f', 4], ['obj.loot.otterhound.fang.f', 9]]);
    assert.equal(opened[0].amount_gold, 17);
    for (const card of opened.map((d) => d.id)) assert.ok(c.events.some((e) => e.t === 'decision.closed' && e.d.id === card && e.d.status === 'expired'), card);
    const lines = c.system.filter((l) => /SALE CARD/.test(l));
    assert.equal(lines.length, 1);
    for (const l of lines) assert.match(l, /^SALE CARD LAPSED — .* was not sold: he is no longer where it was made\. Nothing changed hands\.$/);
    assert.ok(!c.system.some((l) => /#pay/.test(l)));
    assert.ok(!c.events.some((e) => e.t === 'coin.changed'));
});
