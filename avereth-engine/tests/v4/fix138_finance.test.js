// Build .138 (finance patch): price reading, complete handovers and payment direction, from the originals of
// testrun_10b/batch-20261031-140346Z (warrior, build .137) and the review there (§7/§8). The fixture holds the state
// folded from the stored events before each record and the recorded model answers; nothing is re-asked.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyWorldLegacy as applyWorld, legacyCommands } from './finance_legacy.js'; // Build .142: recorded pre-delta-1.13/cmd-1.8 answers
import { applyEvent } from '../../src/state.js';
import { applyWorld as applyWorldNow } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { sameGoods, rateUnits, acceptanceWhy } from '../../src/v4/trade.js';
import { financeText } from '../../tools/replay/contract_f.mjs';
import { priceEvidence, openConditionNear, payArgument, findQuote } from '../../src/v4/finance_evidence.js';
import { goldEvidence } from '../../src/economy.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { resolveCommandsLegacy as resolveCommands } from './finance_legacy.js';
import { planContext, withContentSkills, parsePlan, priceConflictNote } from '../../src/v4/planner.js';
import { planMessage } from '../../src/v4/runtime.js';
import { parseExtraction, worldVocab } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)

const content = await loadProductContent();
// Build .142 (finance consolidation): the recorded answers of these chains predate the finance contract; they run through
// the disclosed translation (tests/v4/finance_legacy.js → tools/replay/contract_f.mjs). The readers .138–.141 tested
// directly (tradePrice's NPC mode, agency.paysOut) are removed; their phrases are checked here against the readers
// that replace them (finance_evidence.priceEvidence / openConditionNear / payArgument). Fresh-answer classification:
// tests/v4/fix142_finance.test.js.
const FIX = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url))));
const R = FIX.records;
const world = (i, raw = R[i].raw) => applyWorld(structuredClone(R[i].state), content, structuredClone(raw), { msg: Number(i), prose: R[i].prose });
const offers = (res) => res.events.filter((e) => e.t === 'offer.created').map((e) => e.d.offer);
const rejected = (res, type) => res.events.filter((e) => e.t === 'delta.rejected' && e.d.item.type === type);
const coin = (res) => res.events.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta);
// Build .142: the reading of another's price words is the role the answer gives them (pricing), verified against the
// words; an open condition around them makes it non-binding (open:…)
const T = (quote) => ({ basis: 'total', quote }), U = (quote) => ({ basis: 'unit', quote });
function read(said, units, pricing, goods = []) {
    const ev = priceEvidence(pricing, { source: said, within: findQuote(said, said), content, units, goods });
    if (ev.state !== 'verified') return null;
    const at = ev.source?.ranges?.[0];
    return at && openConditionNear(said, at.start, at.end) ? `open:${ev.gold}` : ev.gold;
}
const ENC37 = 'obj.loot.crystal_beetle.chitin.f.enc_t37';
const ENC40 = 'obj.loot.crystal_beetle.chitin.f.enc_t40';

// ------------------------------------------------------------------------------------------------ original records
test('.138 #106/T53: 84 gold for the two stacks 7+14 at "4 gold the plate … 84 gold" is one bid, ids and units kept', () => {
    assert.match(R[106].original.find((e) => e.t === 'delta.rejected' && e.d.item.type === 'bid').d.reason, /84 gold is no sum the reply names/, '.137 refused it');
    const res = world(106);
    assert.deepEqual(rejected(res, 'bid'), []);
    const [o] = offers(res);
    assert.equal(o.price_gold, 84);
    assert.equal(o.bid, true);
    assert.deepEqual(o.lines.map((l) => [l.object, l.qty]), [[ENC37, 7], [ENC40, 14]]);
    assert.deepEqual(coin(res), [], 'a bid pays nothing before his acceptance');
});

// Build .144 (S2): a rate per piece for several pieces is no binding bid (no 28, no 4); a total the reply names is
// ("fifty-six the lot", the coin word of its sentence). The recorded old answers report the rate: they now store no
// bid and the engine asks for the total; a fresh answer with the total stores 56 and sells once.
// plan §7.1: the total carries its own coin word; "fifty-six the lot" (copper taken from the sentence) binds nothing
const fresh116 = (own = true) => {
    const raw = structuredClone(R[116].raw);
    const bid = raw.deltas.find((d) => d.type === 'bid');
    const said = own ? bid.said.replace('fifty-six the lot', '56 gold the lot') : bid.said;
    Object.assign(bid, { said, phase: 'firm', condition: null, pricing: own ? { basis: 'total', quote: '56 gold' } : { basis: 'total', quote: 'fifty-six' } });
    return applyWorldNow(structuredClone(R[116].state), content, raw, { msg: 116, prose: R[116].prose.replace(R[116].raw.deltas.find((d) => d.type === 'bid').said, said) });
};
test('.138 #110/T55 (.144): "4 gold each" for seven is no binding bid; the total is asked for; nothing credited', () => {
    assert.ok(R[110].original.some((e) => e.t === 'delta.rejected' && e.d.item.type === 'bid'), '.137 refused it');
    const res = world(110);
    assert.deepEqual(offers(res).filter((o) => o.terms === 'firm' || o.terms === undefined), []);
    assert.ok(res.system.some((x) => /^PRICE OPEN — /.test(x)), res.system.join('\n'));
    assert.deepEqual(coin(res), []);
    assert.equal(res.events.some((e) => /credit/.test(e.t)), false);
});

test('.138 #116/T58 (.144): "56 gold the lot" stores 56 gold for fourteen, never the 4 cp shadow price; the linked currency supplies the unit', () => {
    assert.equal(R[116].original.find((e) => e.t === 'offer.created').d.offer.price_gold, 4, '.137 stored 4 gold');
    assert.deepEqual(offers(world(116)).filter((o) => o.terms === 'firm' || o.terms === undefined).map((o) => o.price_gold), [], 'the recorded rate answer: no bid');
    assert.deepEqual(offers(fresh116(false)).filter((o) => o.terms === 'firm' || o.terms === undefined).map((o) => o.price_gold), [56], 'the same buyer supplies the currency of the fifty-six total');
    const res = fresh116();
    const [o] = offers(res);
    assert.equal(o.price_gold, 56);
    assert.deepEqual(o.lines.map((l) => [l.object, l.qty]), [[ENC40, 14]]);
    // the narrated seven-plate sale of the same reply stays unpaid: a gift and a sale summary are no sale
    assert.equal(rejected(res, 'coin.gift').length, 1);
    // gewählte Regel (Mechanikrunde N9 B, ENT-425): the sale the reply tells at his own floor (seven plates, 28 gold) is no
    // longer refused as a summary but his sale card; it sells only by his own "#pay <id>" (tests/replay/naturtest_finance.test.js)
    assert.deepEqual(rejected(res, 'expected'), []);
    const card = res.events.find((e) => e.t === 'decision.opened' && e.d.decision.route === 'sale')?.d.decision;
    assert.deepEqual([card.amount_gold, card.object, card.units, card.floor], [28, ENC37, 7, 28]);
    assert.deepEqual(coin(res), []);
});

test('.138 T62 after #116: his 56 cp acceptance of the stored bid books exactly 14 plates for 56 gold, once', () => {
    const s = fresh116().state;
    const offer = Object.values(s.offers).find((o) => o.bid && o.status === 'open' && o.lines.some((l) => l.object === ENC40));
    const quote = "I accept the smith's standing bid: 4 gold per plate, 56 gold for all fourteen";
    const c = { seq: 1, type: 'offer.accept', offer: offer.id, lines: null, qty: null, party_words: null, agreed_gold: 56, quote };
    assert.equal(acceptanceWhy(c, offer, 'the smith', rateUnits(offer.lines, (id) => s.objects[id])), null);
    const before = s.entities.pc.sheet.gold;
    const events = [];
    resolveCommands(s, content, [c], (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 123 });
    assert.equal(s.entities.pc.sheet.gold, before + 56);
    assert.equal(events.filter((e) => e.t === 'transaction.completed').length, 1);
    assert.equal(s.objects[ENC40].holder.entity === 'pc', false);
    assert.equal(s.objects[ENC37].holder.entity, 'pc', 'the other stack stays his');
    // a second acceptance of the same bid books nothing
    const again = [];
    resolveCommands(s, content, [{ ...c, seq: 2 }], (e) => { again.push(e); applyEvent(s, e); }, { c: true, msg: 124 });
    assert.equal(again.filter((e) => e.t === 'coin.changed').length, 0);
});

test('.138 #218/T109: "3 gold, then a fourth added" pays 4, not 3', () => {
    assert.equal(R[218].original.find((e) => e.t === 'coin.changed').d.delta, 3, '.137 booked 3');
    const res = world(218);
    assert.deepEqual(coin(res), [4]);
    assert.equal(res.events.filter((e) => e.t === 'transaction.completed').length, 1);
});

// ------------------------------------------------------------------------------------------------ price reading
// Build .144 (S2): a rate per piece for several pieces is no price any more (total_required); totals, equivalent coins,
// other sums and conditions read as before
test('.138 price reading (.144 totals only): confirmed totals, equivalent coins, other sums and conditions; a rate × units binds nothing', () => {
    for (const [said, total] of [['56 gold for the fourteen, if the appraiser approves.', '56 gold'], ['56 gold for the fourteen, unless they are chipped.', '56 gold'], ['56 gold for the fourteen, if you finish the work tomorrow.', '56 gold']])
        assert.equal(read(said, 14, T(total)), 'open:56', said);
    assert.equal(read('56 gold for the fourteen, if you would rather have coin than credit.', 14, T('56 gold')), 56, 'a payment choice is no price condition');
    assert.equal(read('4 gold each, 56 gold total.', 14, T('56 gold')), 56);
    assert.equal(read('4 gold each, 56 gold total.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, 56 gold total.', 14, T('4 gold')), null, 'the unit price is no total of fourteen (gate 2)');
    assert.equal(read("I'll give you 4 gold each. That's 84 gold.", 21, T('84 gold')), 84);
    assert.equal(read("140 gold — that's 140 gold", 1, T('140 gold')), 140, 'one sum said twice counts once');
    assert.equal(read('The sword costs 140 gold; I have 193 gold.', 1, T('140 gold')), 140, 'his purse is no part of the price');
    assert.equal(read('4 gold each, and the gland I had at 6 gold.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, if the appraiser approves.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, unless they are chipped.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, if you would rather have coin than credit.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, 56 gold total, if the appraiser approves.', 14, T('56 gold')), 'open:56');
    assert.equal(read('4 gold each, if you want cash and the appraiser approves.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('56 gold the lot, if you want coin or credit.', 14, T('56 gold')), 56);
    assert.equal(read('If the appraiser approves, 4 gold each, 56 gold total.', 14, T('56 gold')), 'open:56');
    assert.equal(read('4 gold each, if you finish the work tomorrow.', 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read("34 gold the lot, if you're leaving them together", 4, T('34 gold')), 34);
    assert.equal(read("1 gold a bowl, if you're wanting it", 1, T('1 gold')), 1);
    assert.equal(read("4 gold a plate, if you want them, and I'll take all fourteen.", 14, U('4 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('4 gold each, but 50 gold for the lot.', 14, T('50 gold')), 50, 'an explicit lot price may differ from the rate');
    assert.equal(read("If they're all of a match, I'd give you 8 gold apiece. Fifty-six the lot.", 7, U('8 gold')), null, '.144: a rate per piece for several pieces binds nothing');
    assert.equal(read('20 gold a fair deal.', 3, T('20 gold')), 20, '.107: a judgement is no rate');
    assert.equal(read('50 gold the pair.', 2, T('50 gold')), 50);
    assert.equal(read('Plates at 4 gold each, so twenty-four for the six. Gland at six. Gel at four.', 0, U('4 gold')), null, 'different goods never share one rate');
    assert.equal(read('1 gold or two per plate.', 4, U('1 gold')), null, 'a range is no price');
});

test('.138 same goods: stacks share a rate only when every own property agrees; ids and units stay per line', () => {
    const s = R[106].state;
    assert.equal(sameGoods(s.objects[ENC37], s.objects[ENC40]), true);
    const lines = [{ object: ENC37, qty: 7 }, { object: ENC40, qty: 14 }];
    assert.equal(rateUnits(lines, (id) => s.objects[id]), 21);
    const finer = { ...s.objects[ENC40], quality: 'fine' };
    const level = { ...s.objects[ENC40], level: 4 };
    const unit = { ...s.objects[ENC40], unit: 'bundle' };
    for (const other of [finer, level, unit]) assert.equal(rateUnits(lines, (id) => (id === ENC40 ? other : s.objects[id])), 0);
    assert.equal(rateUnits([{ object: ENC40, qty: 14 }], () => null), 14, 'one line keeps its own units');
});

test('.138 handover amounts: additions to the same handover, unrelated later numbers, sentence boundaries', () => {
    const ev = (t) => goldEvidence(t);
    assert.deepEqual([ev("3 gold, then a fourth added after a moment's thought.").gold, ev("3 gold, then a fourth added after a moment's thought.").complete], [4, true]);
    assert.deepEqual([ev('3 gold, then he visits the fourth stall.').gold, ev('3 gold, then he visits the fourth stall.').complete], [3, true]);
    assert.equal(ev('3 gold, then two more.').gold, 5);
    assert.equal(ev('3 gold, and a few more.').complete, false, 'an unresolved addition is no complete sum');
    assert.equal(ev('Five pelts, nine fangs. Ten and eighteen. 40 gold.').gold, 40, 'numbers of the sentence before are other prices');
    assert.deepEqual(ev('84 gold—84 gold.').sums.map((x) => x.gold), [84, 84]);
    assert.equal(ev('20 gold and four plates').gold, 20);
    assert.equal(ev('15 gold').gold, 15);
    assert.equal(ev('18 gold').gold, 18);
});

test('.138 gifts and handovers: an unresolved addition is not booked as a part; ordinary gifts unchanged', () => {
    const base = R[218].raw;
    const vague = structuredClone(base);
    const gift = vague.deltas.find((d) => d.type === 'coin.gift');
    const said = gift.said;
    gift.said = '3 gold, and a few more';
    const prose = R[218].prose.replace(said, gift.said);
    const res = applyWorld(structuredClone(R[218].state), content, vague, { msg: 218, prose });
    assert.deepEqual(coin(res), [], 'no silent partial payment');
    assert.equal(rejected(res, 'coin.gift').length, 1);
});

// ------------------------------------------------------------------------------------------------ payment direction
const T50 = R[99];
const t50Context = (state = T50.state) => guardContext(state, content, buildCatalog(state, content, { known: true, c: true }));

test('.138 T50: "I\'ll take that 50 gold now" pays nobody, also with enough coin', () => {
    assert.equal(T50.commands[0].type, 'pay');
    const rich = structuredClone(T50.state);
    rich.entities.pc.sheet.gold = 200;
    // Build .142: the handler itself reads the act (payArgument) – a claim for his own money pays nobody, whether or not
    // a guard ran before it (.137 paid −50 here whenever the guard let it through)
    const events = [];
    const ctx = resolveCommands(structuredClone(rich), content, T50.commands, (e) => events.push(e), { c: true, msg: 99, text: T50.message });
    assert.deepEqual(events.filter((e) => e.t === 'coin.changed'), []);
    assert.equal(ctx.resolutions[0].status, 'refused');
    const g = guardCommands(T50.message, legacyCommands(T50.commands, content), t50Context(rich));
    assert.deepEqual(g.kept, []);
    assert.deepEqual(g.dropped.map((d) => d.rule), ['not_paying']);
});

test('.138 payment direction (now .142 payArgument): his own payments stay possible; claims for money owed to him are no pay', () => {
    const tam = T50.commands[0].to;
    const present = (T50.state.scene.present || []).filter((id) => id !== 'pc' && T50.state.entities[id]).map((id) => ({ id, names: [T50.state.entities[id].name, ...(T50.state.entities[id].descriptors || [])].filter(Boolean) }));
    // the money words a fresh answer names (cmd-1.8 money), read in the whole act
    const act = (message, money = '5 gold', amount = 5, to = tam) => payArgument(message, { to, amount_gold: amount, quote: message, money: money ? { quote: money } : null }, { content, present }).act;
    for (const q of ['I pay him 5 gold for his trouble', 'I hand Tam 5 gold', 'I toss him 5 gold', 'Here are 5 gold, Tam', 'Take these 5 gold, Tam', 'I tip him 5 gold', 'I put 5 gold on the counter for him'])
        assert.equal(act(q), 'outgoing', q);
    for (const q of ["I'll take that 5 gold now", 'Pay me the 5 gold', 'Give me my 5 gold', 'You owe me 5 gold'])
        assert.equal(act(q), 'claim', q);
    for (const q of ['Pay up, Tam', 'I collect my wages now']) assert.equal(act(q, null), 'claim', q);
    // outside the narrow core: no payment now, a concrete proposal (§5.2) – never a payment because a verb and a number stand somewhere
    for (const q of ['I leave 5 gold on the crate for him', 'I put 5 gold on the crate for him', 'I settle up with Tam: 5 gold'])
        assert.equal(act(q), 'unclear', q);
    assert.equal(act('I give back the 5 gold I owe him'), 'outgoing');
    // another amount than the command's is not this payment
    assert.equal(payArgument('I give him 15 gold', { to: tam, amount_gold: 5, quote: 'I give him 15 gold', money: { quote: '15 gold' } }, { content, present }).state, 'contradicted');
    // a separate tip after asking for his wage stays possible; the claim does not ride on it
    const boy = present.find((p) => p.id !== tam);
    const both = 'I collect my wages and pay the porter 1 gold.';
    assert.equal(guardCommands(both, [{ seq: 1, type: 'pay', to: tam, amount_gold: 50, for: null, quote: both, money: null, recipient_quote: null }], t50Context()).kept.length, 0);
    if (boy) assert.equal(guardCommands(both, [{ seq: 1, type: 'pay', to: boy.id, amount_gold: 1, for: null, quote: 'pay the porter 1 gold', money: { quote: '1 gold' }, recipient_quote: null }], t50Context()).kept.length, 1);
});

// ------------------------------------------------------------------------------------------------ clarification
test('.138 T62 (#123): a known price conflict is named in the safe clarification; nothing is executed', async () => {
    const s = R[123].state;
    const catalog = buildCatalog(s, content, { known: true, c: true });
    const ctx = withContentSkills(planContext(s, content, catalog), content, s);
    const first = parsePlan(R[123].plan_raw[0], content.commandVocab, ctx, R[123].message);
    assert.equal(first.tradeConflict, true);
    assert.match(first.tradeNote, /standing bid is 4 gold for 14 × F-Rank Crystal Beetle Chitin Plate; you named 56 gold\. Nothing changed hands\./);
    const answers = [...R[123].plan_raw];
    const p = await planMessage(async () => answers.shift(), content, ctx, R[123].message);
    assert.equal(p.commands.length, 1);
    assert.equal(p.commands[0].type, 'clarify');
    assert.equal(p.commands[0].question, first.tradeNote);
    assert.doesNotMatch(p.commands[0].question, /agreed_gold|\$\.commands/);
});

test('.138 clarification: the general question stays for a conflict without a known price', async () => {
    const s = R[123].state;
    const ctx = withContentSkills(planContext(s, content, buildCatalog(s, content, { known: true, c: true })), content, s);
    const offer = Object.values(s.offers).find((o) => o.bid && o.status === 'open');
    const answer = JSON.stringify({ commands: [{ seq: 1, type: 'offer.accept', offer: offer.id, lines: null, qty: null, party_words: 'Bram', agreed_gold: null, quote: 'I accept' }] });
    const answers = [answer, answer];
    const p = await planMessage(async () => answers.shift(), content, ctx, 'I accept');
    assert.match(p.commands[0].question, /^Do you buy or sell, which goods, with whom, and at what total price\?/);
    assert.match(priceConflictNote({ seller: 'Doss, the steward', bid: false, lines: [{ what: 'Rope', qty: 1 }] }, 20, 15), /^Doss's standing offer is 20 gold for Rope; you named 15 gold/);
});

// ------------------------------------------------------------------------------------------------ sale stays sale
const issues = (i, raw = R[i].raw) => {
    const s = R[i].state;
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests || {}), objects: Object.keys(s.objects || {}) };
    return parseExtraction(JSON.stringify(raw), worldVocab(content.deltaVocab, s), ids, R[i].expected_keys, { sceneRequired: true, startScene: s.scene.at, state: s, content, explicitArrivals: true })
        .issues.filter((x) => /goods Alaric sells/.test(x.why));
};

test('.138 extractor: sale proceeds reported as coin.gift do not request an unbooked bid repair (crystal T26/T29/T32, T58, #382)', () => {
    for (const i of [52, 58, 64, 116, 382]) assert.equal(issues(i).length, 0, `#${i}`);
    // a recount, a thanks beside the sale and a bid that covers the goods ask nothing
    const recount = structuredClone(R[64].raw);
    recount.deltas.find((d) => d.type === 'coin.gift').repeat_of = 'credit.26.7fc89b24';
    assert.equal(issues(64, recount).length, 0);
    const thanks = structuredClone(R[64].raw);
    Object.assign(thanks.deltas.find((d) => d.type === 'coin.gift'), { why: 'thanks for the clean work on the shard' });
    assert.equal(issues(64, thanks).length, 0);
    const covered = structuredClone(R[64].raw);
    const shard = Object.values(R[64].state.objects).find((o) => o.holder?.entity === 'pc' && /crystal shard/.test(o.name));
    covered.deltas.push({ scene: null, seq: 9, type: 'bid', buyer: 'npc.doss', lines: [{ object: shard.id, qty: 1 }], price_gold: 100, said: '100 gold, as agreed.' });
    assert.equal(issues(64, covered).length, 0);
});

test('.138 #382: the bid is created at 150 gold and the gift beside it pays nothing; his explicit acceptance then pays 150 exactly once', () => {
    const raw = structuredClone(R[382].raw);
    const gift = raw.deltas.find((d) => d.type === 'coin.gift');
    raw.deltas.push({ scene: null, seq: 9, type: 'bid', buyer: gift.from, lines: [{ object: 'obj.loot.bog_strider.chitin.f', qty: 15 }, { object: 'obj.loot.bog_strider.venom.f', qty: 4 }], price_gold: 150, said: gift.said });
    const res = applyWorld(structuredClone(R[382].state), content, raw, { msg: 382, prose: R[382].prose });
    const [o] = offers(res);
    assert.equal(o.price_gold, 150);
    assert.deepEqual(o.lines.map((l) => l.qty), [15, 4]);
    // the reply itself completes no sale: the planner wrote 150 cp as minimum of each of the two positions (300 together),
    // so the bid stays open; nothing is paid in this reply
    assert.deepEqual(coin(res), []);
    assert.equal(res.events.some((e) => e.t === 'transaction.completed'), false);
    assert.equal(rejected(res, 'coin.gift').length, 1, 'the gift is no payment');
    const s = res.state;
    const before = s.entities.pc.sheet.gold;
    const c = { seq: 1, type: 'offer.accept', offer: o.id, lines: null, qty: null, party_words: null, agreed_gold: 150, quote: 'I accept the 150 gold for the plates and glands.' };
    const events = [];
    resolveCommands(s, content, [c], (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 383 });
    assert.equal(s.entities.pc.sheet.gold, before + 150);
    assert.equal(events.filter((e) => e.t === 'transaction.completed').length, 1);
    const again = [];
    resolveCommands(s, content, [{ ...c, seq: 2 }], (e) => { again.push(e); applyEvent(s, e); }, { c: true, msg: 384 });
    assert.equal(again.filter((e) => e.t === 'coin.changed').length, 0, 'sold once');
});

test('.138 refusal reasons claim no payment that did not happen (T26 and T32 of the crystal shard)', () => {
    // Build .142: the recorded answers cannot say what the coin is for (translated relation "unclear") – the refusal says
    // so and claims no booking; a fresh answer's relation gives the concrete reason
    for (const i of [52, 64]) {
        const why = rejected(world(i), 'coin.gift')[0].d.reason;
        assert.doesNotMatch(why, /booked this turn|already in his purse/, `#${i}`);
    }
    const fresh = (i, relation) => {
        const raw = structuredClone(R[i].raw);
        const g = raw.deltas.find((d) => d.type === 'coin.gift');
        Object.assign(g, { phase: 'transferred', relation, money: { quote: g.said } });
        return rejected(applyWorld(structuredClone(R[i].state), content, raw, { msg: i, prose: R[i].prose }), 'coin.gift')[0]?.d.reason;
    };
    assert.match(fresh(52, 'trade_settlement'), /accepted bid/);
    assert.doesNotMatch(fresh(52, 'trade_settlement'), /booked this turn/);
    // reported as independent while its own why names the goods: T26 the shard he still holds, T32 the sale credited
    assert.match(fresh(52, 'independent'), /crystal shard, which Alaric still holds.*accepted bid/);
    assert.match(fresh(64, 'independent'), /F-Rank Crystal Beetle Chitin Plate.*34 gold/);
});

test('.138 review: an original bid under an open condition stores no binding price; the payment choice alone does', () => {
    for (const [said, want] of [['4 gold each, 56 gold total, if the appraiser approves.', null], ['4 gold each, if you want cash and the appraiser approves.', null],
        ['4 gold each, if you want cash, and the appraiser approves.', null], ['If the appraiser approves, 4 gold each, 56 gold total.', null],
        ['4 gold each, if you finish the work tomorrow.', null], ['4 gold each, if you want the coin more than the credit.', null],
        // Build .144 (S2): the same conditions around the total; only the plain payment choice binds
        ['56 gold for the fourteen, if the appraiser approves.', null], ['56 gold for the fourteen, if you finish the work tomorrow.', null],
        ['56 gold for the fourteen, if you want the coin more than the credit.', 56]]) {
        const raw = structuredClone(R[116].raw);
        const bid = raw.deltas.find((d) => d.type === 'bid');
        const prose = R[116].prose.replace(bid.said, said);
        bid.said = said;
        if (said.startsWith('Fifty-six')) Object.assign(bid, { phase: /appraiser|tomorrow/.test(said) ? 'conditional' : 'firm', condition: /appraiser|tomorrow/.test(said) ? 'a condition' : null, pricing: { basis: 'total', quote: '56 gold' } });
        const res = (said.startsWith('Fifty-six') ? applyWorldNow : applyWorld)(structuredClone(R[116].state), content, raw, { msg: 116, prose });
        // Build .142 (§6.1): a price under an open condition may stay visible, but never binding (terms not firm)
        const firm = offers(res).filter((o) => o.terms === 'firm');
        assert.deepEqual(firm.map((o) => o.price_gold), want === null ? [] : [want], said);
        assert.deepEqual(coin(res), [], said);
    }
});

// ------------------------------------------------------------------------------------------------ amount of the act
test('.139 corpus b17-rogue#19: "I have 30 gold—I\'ll give two to Bree" pays the two gold of the act, not the 30 gold he holds', async () => {
    // Paket 1C: until A0 the message was "I have three silver—I'll give two to Bree" and "two" took the silver of its
    // sentence (20 cp). Adapted value-equally the purse is "30 gold"; the bare "two" is no sum of the old coin and stays:
    // in gold it is two gold (an ellipsis is not adapted). The recorded answers (20, the repair 30) are no longer his act.
    const RP = await import('../../tools/replay/replay.mjs');
    const { prepareGenerationAsync } = await import('../../src/v4/runtime.js');
    const { rec } = await import('../../src/host.js');
    const run = RP.loadRun('b17-rogue');
    const recorded = run.answers[19].map((a) => a.content);
    assert.deepEqual(recorded.map((a) => JSON.parse(a).commands[0].amount_gold), [20, 30], 'recorded: 20 first, the repair 30');
    const play = async (answer) => {
        const chat = run.chat.slice(0, 20);
        chat[19] = structuredClone(chat[19]);
        delete chat[19].extra.avereth;
        const answers = [...answer], asked = [];
        await prepareGenerationAsync(chat, content, { type: 'normal', settings: {}, llm: async ({ purpose }) => { asked.push(purpose); return answers.shift(); } });
        return { asked, r: rec(chat[19]) };
    };
    // Build .144 (S1): the act is a payment card of exactly his amount, paid only by his #pay; no coin moves from words
    const card = (r) => r.events.filter((e) => e.t === 'decision.opened' && e.d.decision.state === 'needs_confirmation').map((e) => e.d.decision.amount_gold);
    // the first answer in the finance contract: "two" with the sentence's coin, gold – one call, a card of 2
    const fresh = JSON.parse(recorded[0]);
    Object.assign(fresh.commands[0], { amount_gold: 2, money: { quote: 'two' }, recipient_quote: 'Bree' });
    const now = await play([JSON.stringify(fresh)]);
    assert.deepEqual(now.asked, ['plan']);
    assert.deepEqual(now.r.events.filter((e) => e.t === 'coin.changed'), []);
    assert.deepEqual(card(now.r), [2]);
    // the recorded repair alone (the 30 gold he holds) is not the coin of his act: nothing paid
    const repairOnly = await play([financeText(recorded[1], 'plan', null, content, { message: run.chat[19].mes })]);
    assert.deepEqual(repairOnly.r.events.filter((e) => e.t === 'coin.changed'), []);
    // the planner's amount check and the handler read the same act: neither his purse nor the old 20 is what he gives
    const { amountErrors } = await import('../../src/v4/interpret.js');
    const quote = "I have 30 gold—I'll give two to Bree for the days she can't work";
    const cmd = (amount_gold) => [{ seq: 1, type: 'pay', to: 'npc.bree', amount_gold, for: null, quote, money: { quote: 'two' }, recipient_quote: null }];
    const catalog = { present: [{ id: 'npc.bree', handle: 'Bree' }] };
    assert.deepEqual(amountErrors(cmd(2), catalog, quote), []);
    assert.equal(amountErrors(cmd(30), catalog, quote).length, 1, 'the 30 gold he holds are not what he gives');
    assert.equal(amountErrors(cmd(20), catalog, quote).length, 1, 'two gold are not twenty');
});

// .141: a quantity of goods is not coin, and linked conditions retain their prerequisites.
test('.141 non-money acts never carry a pay, but cash and an inherited coin unit do', () => {
    const s = structuredClone(T50.state); s.entities.pc.sheet.gold = 200;
    const ctx = t50Context(s);
    for (const quote of ['I give Tam two loaves and collect my 50 gold.', 'I put my hood up and collect my 50 gold.', 'I hand Tam two plates and collect my wages.']) {
        const g = guardCommands(quote, [{ ...T50.commands[0], quote }], ctx);
        const events = [];
        resolveCommands(structuredClone(s), content, g.kept, e => events.push(e), { c: true, text: quote });
        assert.equal(g.kept.length, 0, quote);
        assert.equal(events.some(e => e.t === 'coin.changed'), false, quote);
    }
    for (const quote of ['I hand Tam 5 gold.', 'I settle up with Tam: 5 gold', 'I settle up with Tam.'])
        assert.equal(guardCommands(quote, [{ ...T50.commands[0], amount_gold: 5, quote }], ctx).kept.length, 1, quote);
});

test('.141 all linked NPC conditions are checked, including speaker prerequisites and a second unless', () => {
    const quotes = [
        "4 gold each, if you want cash and I must obtain the appraiser's approval.",
        '4 gold each, if you want the coin, unless the plates are cracked.',
        '4 gold each, if you want cash and I must obtain approval for 56 gold.',
    ];
    for (const said of quotes) {
        const s = structuredClone(R[116].state), raw = structuredClone(R[116].raw);
        const bid = raw.deltas.find(d => d.type === 'bid');
        bid.said = said; raw.deltas = [bid]; raw.expected = {};
        s.decisions.push({ id: 'dec.review.sale', kind: 'sale', turn: s.turn, at: s.scene.at,
            seller: bid.buyer, object: bid.lines[0].object, qty: 14, min_gold: 56, seq: 1 });
        const res = applyWorld(s, content, raw, { msg: 116, prose: said });
        assert.deepEqual(offers(res).filter((o) => o.terms === 'firm'), [], said);
        assert.deepEqual(coin(res), [], said);
    }
    // Build .144 (S2): the payment choice is still no condition – but a rate per piece binds nothing; the total does
    assert.equal(read("4 gold each, if you want cash and I'll take all fourteen.", 14, U('4 gold')), null);
    assert.equal(read("56 gold for all fourteen, if you want cash.", 14, T('56 gold')), 56);
});
