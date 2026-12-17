// User28 U28-15 (testrun_10b/user-20261212-025145-287, T68/T69): Alaric asked Harsk for a bid on reedcat and wolf parts
// through the trade HUD. The engine opened the sales with the ids of the stacks he chose (obj.loot.wolf.*.f.enc_t61);
// the extractor wrote the bid with the ids of the first wolf parts, sold to Harsk at T35 (obj.loot.wolf.pelt.f,
// .fang.f). The bid was refused as a whole ("a bid is for things Alaric holds"), no acceptance was possible, and
// nothing told the player why. Here: the extractor sees the ids, quantities and buyer of his open sales; a bid line
// is assigned to the stack he chose only when that open sale proves it (same buyer, same loot stack, same units);
// everything else is refused as before, with a correction the player and the next reply read.
import test from 'node:test';
import { withoutRule } from './handel_ohne_regel.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { tradeDraft } from '../../src/trade_input.js';
import { heldUnits } from '../../src/v4/trade.js';
import { prepareGenerationAsync, processReplyAny, runExtraction } from '../../src/v4/runtime.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user28_287_trade.json.gz', import.meta.url))));
// Handel Stufe 1.5: die Gebotsmechanik dieses Laufs auf Beute ohne Engine-Wert (tests/v4/handel_ohne_regel.js)
withoutRule(F.chat);
const HARSK = 'npc.exchange_buyer';
const PELT = 'obj.loot.wolf.pelt.f.enc_t61', FANG = 'obj.loot.wolf.fang.f.enc_t61';
const OLD_PELT = 'obj.loot.wolf.pelt.f', OLD_FANG = 'obj.loot.wolf.fang.f';
const REED = ['obj.loot.reedcat.pelt.f', 'obj.loot.reedcat.claw.f', 'obj.loot.reedcat.fang.f'];

function state(chat, end) {
    const { state: s, errors } = foldChat(chat, end);
    assert.deepEqual(errors, []);
    return s;
}
const noModel = async () => { throw Error('unexpected model request'); };
const gold = (s) => s.entities.pc.sheet.gold;
const holder = (s, id) => s.objects[id]?.holder?.entity;

/** His trade HUD request, as the panel sends it (src/trade_input.js tradeDraft). */
function hudAsk(chat, rows) {
    const draft = tradeDraft(state(chat), content, { kind: 'trade.ask', party: HARSK, rows });
    assert.ok(draft.ok, draft.reason);
    const input = { v: 1, id: 'u28-ask', revision: 1, base_revision: actionPrefix(chat), mode: 'hud_roleplay', selection: { id: 'u28-choice', ...draft.selection }, text: draft.label, label: draft.label };
    chat.push({ is_user: true, mes: input.text, extra: { avereth_action_input: input } });
}
/** His own words, read by a scripted planner (the free-text way of the same request). */
async function freeText(chat, text, commands) {
    chat.push({ is_user: true, is_system: false, mes: text, extra: {} });
    return prepareGenerationAsync(chat, content, { llm: async ({ purpose }) => (purpose.startsWith('plan') ? JSON.stringify({ commands }) : null) });
}
/** The narrator's reply and the extractor's answer (raw JSON Lines); returns the reply's record and the extractor request. */
async function reply(chat, prose, raw) {
    chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = chat.length - 1;
    processReplyAny(chat, id, content, {});
    const asked = [];
    await runExtraction(chat, id, content, async ({ messages, purpose }) => { asked.push({ purpose, messages }); return raw; });
    return { r: rec(chat[id]), asked };
}
/** The live T68 answer with other bid lines (the archived model answer otherwise unchanged). */
function answer(lines, raw = F.t68.extractor) {
    const [bid, ...rest] = raw.split('\n');
    return [JSON.stringify({ ...JSON.parse(bid), lines }), ...rest].join('\n');
}
const T68_ROWS = F.t68.input.selection.rows;
const LIVE_LINES = [[REED[0], 2], [REED[1], 5], [REED[2], 1], [PELT, 2], [FANG, 3]];
const bidOf = (r) => r.events.find((e) => e.t === 'offer.created' && e.d.offer.bid)?.d.offer;
const refusals = (r) => r.events.filter((e) => e.t === 'delta.rejected' && e.d.item.type === 'bid');

test('U28 T68 (HUD): the extractor reads the ids, units and buyer of his open sales', async () => {
    const chat = structuredClone(F.chat);
    hudAsk(chat, T68_ROWS);
    await prepareGenerationAsync(chat, content, { llm: noModel });
    const sales = state(chat).decisions.filter((d) => d.kind === 'sale');
    assert.deepEqual(sales.map((d) => [d.object, d.qty, d.seller]), LIVE_LINES.map(([id, n]) => [id, n, HARSK]));
    const { asked } = await reply(chat, F.t68.reply, F.t68.extractor);
    const prompt = asked.find((x) => x.purpose.startsWith('extract')).messages.map((m) => m.content).join('\n');
    const open = prompt.split('\n').find((l) => l.startsWith('OPEN DECISIONS:'));
    assert.ok(open, 'the extractor sees his open decisions');
    for (const [id, n] of LIVE_LINES) assert.match(open, new RegExp(`sale: ${n} × [^·]*\\[${id.replace(/\./g, '\\.')}\\] to ${HARSK.replace(/\./g, '\\.')} \\[Harsk\\]`));
});

for (const turn of ['t68', 't69']) test(`U28 ${turn.toUpperCase()} (HUD, live answer with the old wolf ids): the bid is recorded for the stacks he chose, and he can accept it`, async () => {
    const chat = structuredClone(F.chat);
    const rows = F[turn].input.selection.rows;
    hudAsk(chat, rows);
    await prepareGenerationAsync(chat, content, { llm: noModel });
    const before = state(chat);
    const { r } = await reply(chat, F[turn].reply, F[turn].extractor);
    assert.deepEqual(refusals(r), []);
    const bid = bidOf(r);
    assert.ok(bid, 'a bid is recorded');
    assert.equal(bid.seller, HARSK);
    assert.equal(bid.terms, 'firm');
    assert.equal(bid.price_gold, turn === 't68' ? 42 : 45);
    assert.deepEqual(bid.lines.map((l) => [l.object, l.qty]), rows.map((x) => [x.id, x.units]));
    // the assignment is on the record: which line named which id, and the open sale that proves the stack he chose
    const notes = r.events.filter((e) => e.t === 'note' && e.d.kind === 'bid.object.assigned').map((e) => [e.d.named, e.d.object, e.d.decision]);
    assert.deepEqual(notes.map(([a, b]) => [a, b]), [[OLD_PELT, PELT], [OLD_FANG, FANG]]);
    assert.ok(notes.every(([, , d]) => /^dec\.t6[89]\.\d$/.test(d)));
    // nothing changed hands: his stacks are his, Harsk's own old pieces are Harsk's, the purse is unchanged
    const after = state(chat);
    assert.equal(holder(after, PELT), 'pc'); assert.equal(holder(after, FANG), 'pc');
    assert.equal(holder(after, OLD_PELT), HARSK); assert.equal(holder(after, OLD_FANG), HARSK);
    assert.equal(gold(after), gold(before));
    // his acceptance in the trade HUD sells exactly these stacks at the bid's price
    const accept = tradeDraft(after, content, { kind: 'trade.accept', party: HARSK, offer: bid.id, rows: bid.lines.map((l) => ({ id: l.id, units: l.qty })) });
    assert.ok(accept.ok, accept.reason);
    const input = { v: 1, id: 'u28-accept', revision: 1, base_revision: actionPrefix(chat), mode: 'hud_roleplay', selection: { id: 'u28-accept-choice', ...accept.selection }, text: accept.label, label: accept.label };
    chat.push({ is_user: true, mes: input.text, extra: { avereth_action_input: input } });
    await prepareGenerationAsync(chat, content, { llm: noModel });
    const sold = state(chat);
    assert.equal(gold(sold), gold(before) + bid.price_gold);
    assert.equal(holder(sold, PELT), HARSK); assert.equal(holder(sold, FANG), HARSK);
    for (const l of bid.lines) assert.equal(heldUnits(sold, l.object), heldUnits(after, l.object) - l.qty, l.object);
    assert.equal(sold.objects[OLD_PELT].qty ?? 1, 1);
});

test('U28 T68 (free text): the same request in his own words is assigned through its open sales', async () => {
    const chat = structuredClone(F.chat);
    const text = 'I ask Harsk what he would pay for my two reedcat pelts, five claws, the reedcat fang, two wolf pelts and three wolf fangs. They stay mine until I agree.';
    const quotes = ['two reedcat pelts', 'five claws', 'the reedcat fang', 'two wolf pelts', 'three wolf fangs'];
    const commands = LIVE_LINES.map(([object, qty], i) => ({ seq: i + 1, type: 'sell', object, qty, to: HARSK, min_gold: null, price_evidence: null, quote: quotes[i] }));
    await freeText(chat, text, commands);
    assert.deepEqual(state(chat).decisions.filter((d) => d.kind === 'sale').map((d) => [d.object, d.qty, d.seller]), LIVE_LINES.map(([id, n]) => [id, n, HARSK]));
    const { r } = await reply(chat, F.t68.reply, F.t68.extractor);
    assert.deepEqual(refusals(r), []);
    assert.deepEqual(bidOf(r).lines.map((l) => [l.object, l.qty]), LIVE_LINES);
});

test('U28 guard: a piece another person really owns is never assigned; the whole lot is refused with a correction', async () => {
    const chat = structuredClone(F.chat);
    // he asks only for his reedcat parts; the bid adds Harsk's own old wolf pelt (no sale of his proves any wolf stack)
    hudAsk(chat, T68_ROWS.slice(0, 3));
    await prepareGenerationAsync(chat, content, { llm: noModel });
    const before = state(chat);
    const { r } = await reply(chat, F.t68.reply, answer([...LIVE_LINES.slice(0, 3).map(([object, qty]) => ({ object, qty })), { object: OLD_PELT, qty: 1 }]));
    assert.equal(bidOf(r), undefined);
    assert.equal(refusals(r).length, 1);
    assert.match(refusals(r)[0].d.reason, /not his/);
    // the player reads why (system line, turn card), the next reply is told that nothing was sold
    assert.ok((r.system || []).some((l) => /^BID NOT RECORDED — /.test(l) && /F-Rank Wolf Pelt/.test(l) && /Harsk/.test(l)), JSON.stringify(r.system));
    assert.ok((r.corrections || []).some((l) => /No bid was recorded/.test(l) && /Nothing was sold/.test(l)), JSON.stringify(r.corrections));
    const card = turnChanges(state(chat, chat.length - 2), state(chat), rec(chat.at(-2)), r, content);
    assert.ok(card.items.some((i) => /Gebot nicht übernommen/.test(i.text) && /nichts verkauft/.test(i.text)), JSON.stringify(card.items));
    const after = state(chat);
    assert.equal(holder(after, OLD_PELT), HARSK);
    for (const id of REED) assert.equal(holder(after, id), 'pc');
    assert.equal(gold(after), gold(before));
    assert.deepEqual(Object.values(after.offers).filter((o) => o.bid && o.turn === after.turn), []);
});

test('U28 guard: a bid line with other units than his open sale is not assigned to it', async () => {
    const chat = structuredClone(F.chat);
    hudAsk(chat, T68_ROWS);
    await prepareGenerationAsync(chat, content, { llm: noModel });
    // two wolf pelts are on sale; the line names one (another lot than the one he offered)
    const lines = LIVE_LINES.map(([object, qty]) => ({ object: object === PELT ? OLD_PELT : object === FANG ? OLD_FANG : object, qty: object === PELT ? 1 : qty }));
    const { r } = await reply(chat, F.t68.reply, answer(lines));
    assert.equal(bidOf(r), undefined);
    assert.match(refusals(r)[0].d.reason, /obj\.loot\.wolf\.pelt\.f/);
    assert.ok((r.corrections || []).some((l) => /No bid was recorded/.test(l)));
});

test('U28 guard: a sale that names no buyer proves no assignment to a bid of Harsk', async () => {
    const chat = structuredClone(F.chat);
    const commands = LIVE_LINES.map(([object, qty], i) => ({ seq: i + 1, type: 'sell', object, qty, to: null, min_gold: null, price_evidence: null, quote: 'I want to sell my reedcat and wolf parts' }));
    await freeText(chat, 'I want to sell my reedcat and wolf parts.', commands);
    assert.ok(state(chat).decisions.filter((d) => d.kind === 'sale').every((d) => d.seller === null));
    const { r } = await reply(chat, F.t68.reply, F.t68.extractor);
    assert.equal(bidOf(r), undefined);
    assert.equal(refusals(r).length, 1);
});

test('U28 guard: a piece of the same name but no stack of his choice is not assigned by its name', async () => {
    const chat = structuredClone(F.chat);
    // a wolf pelt of the story in Harsk's hands (not of the loot stack he chose), with the very name of his stack
    const story = { id: 'obj.t150.wolf_pelt', name: 'F-Rank Wolf Pelt', kind: 'resource', stack: true, qty: 2, unit: null, holder: { entity: HARSK }, marks: [], for_quests: [], source: { turn: 67, how: 'story' } };
    const last = rec(chat.at(-1));
    last.events.splice(-1, 0, { t: 'object.created', d: { object: story } });
    hudAsk(chat, T68_ROWS);
    await prepareGenerationAsync(chat, content, { llm: noModel });
    const lines = LIVE_LINES.map(([object, qty]) => ({ object: object === PELT ? story.id : object, qty }));
    const { r } = await reply(chat, F.t68.reply, answer(lines));
    assert.equal(bidOf(r), undefined);
    assert.match(refusals(r)[0].d.reason, /obj\.t150\.wolf_pelt/);
    assert.equal(holder(state(chat), story.id), HARSK);
});
