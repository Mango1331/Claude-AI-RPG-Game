// Naturtest (Architektur-Naturtest 2026-12-10), Korrekturrunde 2: Befunde der natürlichen OpenRouter-Abnahme am
// Experimentstand 0b51b0e1, je am betroffenen Pfad mit Gegenfällen. Originale: testrun_10b/openrouter-20261210-
// architektur-naturtest (Phase 1). Synthetische Zustände sind als solche benannt.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4 } from './adapted/turn.js';
import { recording } from '../../tools/gold/convert.mjs';
import { validateState } from '../../src/validate.js';
import { servedLine, purchaseQuantityLimit } from '../../src/v4/trade.js';
import { isLooseCoin } from '../../src/v4/domain.js';

const content = await loadProductContent();
const CORPUS = new URL('../corpus/target/', import.meta.url);
const CASES = JSON.parse(fs.readFileSync(new URL('cases.json', CORPUS), 'utf8')).cases;
function original(id) {
    const k = CASES.find((c) => c.id === id);
    const doc = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`originals/${k.run}.json.gz`, CORPUS))));
    const chat = recording(doc.chat).filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => [m, i]).filter(([m]) => m.is_user).map(([, i]) => i);
    const u = users[k.input - 1];
    return { chat, state: foldChat(chat.slice(0, u)).state, u };
}
const offerProblems = (s) => validateState(s, content).filter((p) => /offer|position/.test(p));

// ------------------------------------------------------------------------------------------------ KR2-01
// P1-A-31001 #9: a round of drinks (offer.t16.1, service meal, qty 1) bought once stays open by design (GPT-P34-02: a
// meal is priced per serving), but the integrity check counted it "1 of a lot of 1 bought and still open": the status
// line read "integrity: 1 problem(s)" and the runner's end check failed on a legitimate campaign.
const STALL = 'npc.stall_woman';
function withFishLine(state) {
    const s = structuredClone(state);
    s.offers['offer.t46.2'].lines.push({ id: 'l2', what: 'fish stew', kind: 'service', service: 'meal', qty: 1, price_gold: 3, said: 'fish is three', terms: 'firm', condition: null });
    return s;
}

test('KR2-01 a served meal bought (twice) stays open and whole: no integrity problem; the purchase limit reads the same rule', () => {
    const { state, u } = original('P1-bestellung-uebergabe');
    const s = withFishLine(state);
    assert.deepEqual(offerProblems(s), []);
    const buy = { seq: 1, type: 'buy', what: 'two fish stews', from: STALL, qty: 2, max_gold: null, any_price: false, price_evidence: null, quote: 'I buy two fish stews' };
    const t = playerTurnV4(structuredClone(s), content, 'I buy two fish stews and pay', { c: true, commands: [buy], msg: u });
    const o = t.state.offers['offer.t46.2'], l = o.lines.find((x) => x.what === 'fish stew');
    assert.equal(o.status, 'open'); assert.equal(l.sold, 2, 'two servings recorded on the one line');
    assert.ok(servedLine(l)); assert.equal(purchaseQuantityLimit(t.state, o, l), Number.MAX_SAFE_INTEGER);
    assert.deepEqual(offerProblems(t.state), [], 'until KR2-01: "2 of a lot of 1 bought and still open"');
});

test('KR2-01 counter-cases: a lot of goods, a meal tied to a thing shown and a broken count stay integrity problems', () => {
    const { state } = original('P1-bestellung-uebergabe');
    const s = withFishLine(state);
    const lineOf = (x) => x.offers['offer.t46.2'].lines.find((l) => l.what === 'fish stew');
    // the same line as goods: a lot bought up and still open
    let x = structuredClone(s); Object.assign(lineOf(x), { kind: 'goods', service: null, sold: 1 });
    assert.ok(offerProblems(x).some((p) => /1 of a lot of 1 bought and still open/.test(p)));
    // a meal that is a thing shown (an object): its lot is the thing
    x = structuredClone(s); Object.assign(lineOf(x), { object: 'obj.some_pie', sold: 1 });
    assert.ok(offerProblems(x).some((p) => /bought and still open/.test(p)));
    // a served meal with a count that is no whole number of servings
    for (const sold of [-1, 1.5, '2']) {
        x = structuredClone(s); lineOf(x).sold = sold;
        assert.ok(offerProblems(x).some((p) => /bought and still open/.test(p)), String(sold));
    }
    // a room for the night (service lodging) is no served meal
    assert.equal(servedLine({ kind: 'service', service: 'lodging', qty: 1 }), false);
});

// ------------------------------------------------------------------------------------------------ KR2-02
// P1-A-31001 #15/#16 (Glassmere Guild hall, 48 gold): the clerk names the fee ("Twenty gold the once"); the player answers
// "Twenty gold the once — done. I'll register, sign your rolls, and take the astrolabe contract after." The plan was
// guild.register, pay 20 gold (money "Twenty gold the once") and the contract (needs 2). The engine read no will to pay
// ("NOT REGISTERED — confirm registration at the Guild desk; no free payment was proposed"), the narrator told the
// registration anyway, and the next reply explained the missing membership away ("the stone read flat"). §13.2.2 (b): an
// institutional service needs the service chosen, the price known and its staff present; an explicitly chosen fee is
// not blocked. Host path (prepareGenerationAsync) with scripted planner and SYNTHETIC extractor answers.
import { newCampaign, act, answer, only, who, gold, all, HALL, PERSON, listed } from './chain_lib.js';
import { say, GO, inject, lastUser } from './patch8_lib.js';
import { agreesToAmount } from '../../src/v4/finance_evidence.js';

async function atDesk() {
    const g = await newCampaign();
    await only(g, ['plan', 'board'], () => say(g, 'I walk to the Alderwatch Guild hall.', GO(HALL, 'I walk to the Alderwatch Guild hall')));
    await answer(g, 'Alaric enters the Guild hall. Maren, the clerk, looks up. "Registration is twenty gold the once."', PERSON({ ref: 'Maren', name: 'Maren', role: 'guild clerk', desc: ['guild clerk'] }));
    const clerk = who(g, 'Maren');
    assert.ok(clerk);
    return { g, clerk };
}
const REGISTER = (quote) => ({ type: 'guild.register', quote });
const FEE = (clerk, money, quote, more = {}) => ({ type: 'pay', to: clerk, amount_gold: 20, for: 'Guild registration', money: { quote: money }, recipient_quote: null, quote, ...more });
const member = (g) => all(g, 'guild.registered').length;

test('KR2-02 the original words: his agreement to the named fee registers him, pays 20 gold once and lets the contract that waits on it follow', async () => {
    const { g, clerk } = await atDesk();
    const coin = gold(g);
    const text = '"Twenty gold the once — done. I\'ll register, sign your rolls, and take the boar contract after."';
    const hunt = listed(g)[0];
    assert.ok(hunt, 'a contract on the board');
    await act(g, text, REGISTER("I'll register, sign your rolls"), FEE(clerk, 'Twenty gold the once', 'Twenty gold the once — done', { recipient_quote: 'the clerk' }),
        { type: 'quest.accept', quest: hunt.id, needs: 2, quote: 'take the boar contract after' });
    assert.equal(member(g), 1, 'until KR2-02: "NOT REGISTERED — … no free payment was proposed"');
    assert.equal(gold(g), coin - 20);
    assert.equal(g.state().quests[hunt.id].status, 'active');
    // the reply tells it; a second agreement pays nothing again
    await answer(g, 'Maren counts the coin, Alaric signs the rolls and takes the boar slip.');
    await act(g, 'Twenty gold — done.', FEE(clerk, 'Twenty gold', 'Twenty gold — done'));
    assert.equal(member(g), 1); assert.equal(gold(g), coin - 20, 'no second fee');
});

test('KR2-02 counter-cases: registration alone, a question, a refusal, another amount, a condition, too little coin and an absent named recipient pay nothing', async () => {
    const cases = [
        ['I\'d like to register.', [REGISTER('I\'d like to register')]],
        ['Twenty gold? That\'s steep. I\'ll think about it.', [FEE(null, 'Twenty gold', 'Twenty gold? That\'s steep')]],
        ['Twenty gold — no deal. Not today.', [REGISTER('Twenty gold — no deal'), FEE(null, 'Twenty gold', 'Twenty gold — no deal')]],
        ['Fifteen gold — done. Register me.', [REGISTER('Register me'), FEE(null, 'Fifteen gold', 'Fifteen gold — done')]],
        ['If it\'s twenty gold, deal. First tell me what the rolls bind me to.', [FEE(null, 'twenty gold', 'If it\'s twenty gold, deal')]],
        ['Twenty gold — done, but only to the guildmaster himself. Register me.', [REGISTER('Register me'), FEE(null, 'Twenty gold', 'Twenty gold — done, but only to the guildmaster himself', { recipient_quote: 'the guildmaster himself' })]],
    ];
    for (const [text, plan] of cases) {
        const { g, clerk } = await atDesk();
        const coin = gold(g);
        await say(g, text, ...plan.map((c) => (c.type === 'pay' ? { ...c, to: clerk } : c))); // a planner repair may be asked
        assert.equal(member(g), 0, text);
        assert.equal(gold(g), coin, text);
    }
    // too little coin: agreed, not paid
    const { g, clerk } = await atDesk();
    inject(g, [{ t: 'coin.changed', d: { id: 'pc', value: 5, delta: 5 - gold(g), why: 'test precondition' } }]);
    assert.equal(gold(g), 5);
    await say(g, 'Twenty gold — done. Register me.', REGISTER('Register me'), FEE(clerk, 'Twenty gold', 'Twenty gold — done'));
    assert.equal(member(g), 0); assert.equal(gold(g), 5);
});

test('KR2-02 the reading of agreement: echo and agreement, never a question, refusal or condition; free payments are not read by it', () => {
    for (const [t, q] of [['"Twenty gold the once — done. I\'ll register."', 'Twenty gold the once'], ['Twenty gold, deal!', 'Twenty gold'], ['Done — twenty gold.', 'twenty gold'], ['"Twenty gold? Done." I nod.', 'Twenty gold']])
        assert.equal(agreesToAmount(t, q), true, t);
    for (const [t, q] of [['Twenty gold? That\'s steep.', 'Twenty gold'], ['Twenty gold — no deal.', 'Twenty gold'], ['Twenty gold — done?', 'Twenty gold'], ['If it\'s twenty gold, deal.', 'twenty gold'],
        ['Twenty gold? Done? I don\'t think so.', 'Twenty gold'], ['I register. Twenty gold.', 'Twenty gold'], ['Twenty gold, they say — done, I suppose.', 'Twenty gold'], ['Twenty gold — done.', 'Thirty gold']])
        assert.equal(agreesToAmount(t, q), false, t);
});

// ------------------------------------------------------------------------------------------------ KR2-03
// P1-B-31003 #16/#17 (Ashbridge market, Manfrey): the reply priced a jar of teeth ("a gold, and I'm being friendly"), the
// extractor stored no offer; the player: "I'll take the cheap jar at the gold you named, if the offer stands." The plan
// quoted the narrator's words as his price evidence, the one repair "at the gold you named": the message was lost as
// "NOT EXECUTED — planner failed". Missing evidence already leaves a number unproven (no limit, no consent, nothing
// booked); a repaired plan whose only defect is price words that do not carry his number now does the same.
import { sayRepaired, outcomeOf, linesOf } from './patch8_lib.js';

async function atStall() {
    const g = await newCampaign();
    await act(g, 'I look around the market.');
    await answer(g, 'At the trestle, Manfrey, a parts dealer, rocks a jar of teeth. "A gold, and I\'m being friendly."', PERSON({ ref: 'Manfrey', name: 'Manfrey', role: 'parts dealer', desc: ['parts dealer'] }));
    const seller = who(g, 'Manfrey');
    assert.ok(seller);
    return { g, seller };
}
const JAR = (seller, quote) => ({ type: 'buy', what: 'the cheap jar of wolf fangs', from: seller, qty: null, max_gold: 1, any_price: false, price_evidence: { basis: 'total', quote }, quote: 'I\'ll take the cheap jar at the gold you named, if the offer stands.' });
const TEXT = '"Call it a keepsake for a friend who fancies charms," I say. "I\'ll take the cheap jar at the gold you named, if the offer stands."';

test('KR2-03 the original: price words that never carry his number leave the buy open and unproven, not the message lost', async () => {
    const { g, seller } = await atStall();
    const coin = gold(g);
    const { r } = await sayRepaired(g, TEXT, [JAR(seller, "a gold, and I'm being friendly")], [JAR(seller, 'at the gold you named')]);
    const plan = lastUser(g).plan;
    assert.equal(plan.failed, false, 'until KR2-03: NOT EXECUTED — planner failed');
    assert.equal(plan.recovery, 'unproven_price');
    const res = outcomeOf(g).resolutions.find((x) => x.type === 'buy');
    assert.equal(res.status, 'pending');
    assert.match(linesOf(g), /NOT AGREED IN ADVANCE|no price/);
    assert.equal(gold(g), coin, 'nothing changes hands');
    assert.ok(r);
});

test('KR2-03 counter-cases: a proven price still binds, other defects still fail, a mismatched price never books either amount', async () => {
    // his own complete price words after the repair: the limit is proven as before (nothing is softened)
    {
        const { g, seller } = await atStall();
        await sayRepaired(g, 'I\'ll take the cheap jar for one gold.', [JAR(seller, 'a gold, and I\'m being friendly')], [{ ...JAR(seller, 'one gold'), quote: 'I\'ll take the cheap jar for one gold.' }]);
        assert.equal(lastUser(g).plan.recovery, undefined);
        assert.equal(lastUser(g).plan.failed, false);
    }
    // a defect that is no price evidence (an unknown seller id) keeps failing after the repair
    {
        const { g } = await atStall();
        await sayRepaired(g, TEXT, [JAR('npc.nobody', 'at the gold you named')], [JAR('npc.nobody', 'at the gold you named')]);
        assert.equal(lastUser(g).plan.failed, true);
    }
    // his words name 3 gold, the plan 5: after the repair neither amount binds; nothing is booked
    {
        const { g, seller } = await atStall();
        const coin = gold(g);
        const five = { ...JAR(seller, 'three gold'), max_gold: 5, quote: 'I\'ll take the cheap jar for three gold.' };
        await sayRepaired(g, 'I\'ll take the cheap jar for three gold.', [five], [five]);
        assert.equal(lastUser(g).plan.failed, false);
        assert.notEqual(outcomeOf(g).resolutions.find((x) => x.type === 'buy')?.status, 'resolved');
        assert.equal(gold(g), coin);
    }
});

// ------------------------------------------------------------------------------------------------ KR2-04
// P1-B-31003 #4 (Ashbridge, original lines): the extractor gave the innkeeper's person line (here: true) before the inn's
// place line (alaric_here: true). The move booked by the place line left the scene behind (reset_present), the innkeeper
// stayed on the street, and his breakfast offer was refused ("the seller … is not present"); the meal chain of #4–#10
// followed. The order of lines alone does not tell where someone was met (replay b19-warrior #252: the innkeeper at the
// hearth he left, then two moves): one the reply brought in whom its move left behind is with him at the place he reached
// when the report has them matter to his decision now (relevant) or they deal with him there (their offer; P1-F-31010 #15:
// the shopkeeper, relevant, whose offers came only later). Synthetic campaign (Alderwatch), the original line shapes.
import { J, OFFER, LINE, ANSWER, openOffer, withForce, QUIET } from './chain_lib.js';
const INN = (o = {}) => JSON.stringify({ type: 'place', ref: 'loc.alderwatch.broken_spear', name: 'Broken Spear', kind: 'site', known: 'here', alaric_here: true, parent: 'loc.alderwatch', function: 'other', ...o });
const KEEPER = (o = {}) => PERSON({ ref: 'innkeeper.brokenspear', role: 'innkeeper', desc: ['broad man, flour on one sleeve'], relevant: true, ...o });
const BREAKFAST = OFFER('innkeeper.brokenspear', [LINE('breakfast (bacon, eggs, bread)', 1, "Breakfast's 1 gold", 1, { kind: 'service', service: 'meal' })]);
async function toInn(lines) {
    const g = await newCampaign();
    await act(g, 'I head into the Broken Spear for breakfast.', GO({ new: 'Broken Spear' }, 'I head into the Broken Spear'));
    const r = await answer(g, 'Alaric pushes into the Broken Spear. A broad innkeeper wipes the counter. "Breakfast\'s 1 gold."', J(ANSWER(1, { with: null, met: null }), ...lines));
    const s = g.state();
    const keeper = Object.values(s.entities).find((e) => e.kind === 'npc' && (e.descriptors || []).includes('innkeeper'))?.id || null;
    return { g, r, s, keeper };
}

test('KR2-04 the innkeeper whose line comes before the inn\'s place line is in the inn with him; his offer stands', async () => {
    await withForce(QUIET, async () => {
        const { g, s, keeper } = await toInn([KEEPER(), INN(), BREAKFAST]);
        assert.equal(s.places[s.scene.at]?.name, 'Broken Spear', 'he is in the inn');
        assert.ok(keeper, 'the innkeeper exists');
        assert.ok(s.scene.present.includes(keeper), 'the innkeeper is with him in the inn (red: left on the street)');
        assert.equal(s.entities[keeper].at, s.scene.at, 'recorded at the inn');
        assert.ok(openOffer(g, keeper, /breakfast/), 'the breakfast offer stands (red: seller not present)');
        assert.equal(Object.values(s.entities).filter((e) => e.kind === 'npc' && (e.descriptors || []).includes('innkeeper')).length, 1, 'one innkeeper');
    });
});

test('KR2-04 one who matters to his decision now (relevant) comes along without an offer in the same reply (P1-F-31010 #15 shape)', async () => {
    await withForce(QUIET, async () => {
        const { s, keeper } = await toInn([KEEPER(), INN()]);
        assert.equal(s.places[s.scene.at]?.name, 'Broken Spear');
        assert.ok(keeper && s.scene.present.includes(keeper), 'the shopkeeper the report has matter to him now is with him');
        const colour = await toInn([KEEPER({ relevant: false }), INN(), BREAKFAST]);
        assert.ok(colour.s.scene.present.includes(colour.keeper), 'scene colour who then offers him is with him by the offer');
    });
});

test('KR2-04 counter-cases: place line first unchanged; one met before the move who does not deal with him there, one reported away, or gone in the reply, or here when it began stays behind', async () => {
    await withForce(QUIET, async () => {
        // b19-warrior #252 shape: scene colour (not relevant) at the place he leaves, then his move, nothing of theirs after
        // it: they stay where he left them
        const left = await toInn([KEEPER({ relevant: false }), INN()]);
        assert.equal(left.s.places[left.s.scene.at]?.name, 'Broken Spear');
        assert.ok(left.keeper && !left.s.scene.present.includes(left.keeper), 'the innkeeper met before the move stays behind');
        // the order the contract shows first: unchanged
        const first = await toInn([INN(), KEEPER(), BREAKFAST]);
        assert.ok(first.s.scene.present.includes(first.keeper));
        assert.ok(openOffer(first.g, first.keeper, /breakfast/));
        // a person the reply reports elsewhere is not brought along
        const away = await toInn([PERSON({ ref: 'cook', name: 'Hilde', role: 'cook', here: false, away: { where: null } }), KEEPER(), INN(), BREAKFAST]);
        const hilde = who(away.g, 'Hilde');
        assert.ok(!hilde || !away.s.scene.present.includes(hilde), 'the cook reported away is not with him');
        assert.ok(away.s.scene.present.includes(away.keeper));
        // one who comes and goes in the same reply (a gone line) stays gone
        const gone = await toInn([PERSON({ ref: 'boy', name: 'Pell', role: 'stable boy', relevant: true }), JSON.stringify({ type: 'gone', who: 'boy', where: null }), INN()]);
        const pell = who(gone.g, 'Pell');
        assert.ok(pell, 'the stable boy exists');
        assert.ok(!gone.s.scene.present.includes(pell), 'the boy who went off is not carried into the inn');
        // one with him at the roadside when the reply began (no companion) is not carried by a here line
        const g = await newCampaign();
        await act(g, 'I greet the woman at the verge.');
        await answer(g, 'A woman named Wenna mends a net at the verge.', PERSON({ ref: 'Wenna', name: 'Wenna', role: 'netmender', relevant: true }));
        const wenna = who(g, 'Wenna');
        const verge = g.state().scene.at;
        assert.ok(g.state().scene.present.includes(wenna));
        await act(g, 'I head into the Broken Spear for breakfast.', GO({ new: 'Broken Spear' }, 'I head into the Broken Spear'));
        await answer(g, 'Alaric leaves Wenna at her nets and pushes into the Broken Spear.', J(ANSWER(1, { with: null, met: null }), PERSON({ id: wenna, ref: 'Wenna', name: 'Wenna', role: 'netmender' }), INN()));
        const s = g.state();
        assert.equal(s.places[s.scene.at]?.name, 'Broken Spear');
        assert.ok(!s.scene.present.includes(wenna), 'Wenna, here when the reply began, stays at the verge');
        assert.equal(s.entities[wenna].at ?? verge, verge);
    });
});

// ------------------------------------------------------------------------------------------------ KR2-05
// P1-A-31001 #10 (Glassmere, original words): Merrick named "A gold the bundle" and "I'll say two gold the pair and throw
// in a twist of yarrow"; the extractor gave the pair line its said with an editorial ellipsis ("Two bundles, and ... I'll
// say two gold the pair …") and that clause as its quote. The anchor took only a longer part around the quote, none
// existed, and the true offer was refused ("a price the reply does not name", no_action_anchor); #11 then met "only 1
// … is on offer". A part that is the quote itself is the offer's commercial clause; a bid keeps its stricter reading.
import { commercialAnchor, findQuote } from '../../src/v4/finance_evidence.js';
const MERRICK = 'He gave the price plain. "Dried nettle keeps a season. A gold the bundle. Two bundles, and because you stood a round for the sake of that fool Osric\'s purse — I\'ll say two gold the pair and throw in a twist of yarrow for the kitchen pot."';
const PAIR_QUOTE = "I'll say two gold the pair and throw in a twist of yarrow for the kitchen pot";

test('KR2-05 an elided said whose part is the price quote anchors the offer at that part', () => {
    const at = commercialAnchor(MERRICK, `Two bundles, and ... ${PAIR_QUOTE}`, { basis: 'total', quote: PAIR_QUOTE });
    assert.equal(at.state, 'found');
    assert.equal(MERRICK.slice(at.start, at.end), PAIR_QUOTE);
    // a longer part around the quote stays the anchor it was
    const longer = commercialAnchor(MERRICK, `Two bundles, and ... ${PAIR_QUOTE}`, { basis: 'total', quote: 'two gold the pair' });
    assert.equal(MERRICK.slice(longer.start, longer.end), PAIR_QUOTE);
});

test('KR2-05 counter-cases: parts out of order or not in the reply, a said found whole, and a bid are read as before', () => {
    const pricing = { basis: 'total', quote: PAIR_QUOTE };
    assert.equal(commercialAnchor(MERRICK, `${PAIR_QUOTE} ... Two bundles, and`, pricing).state, 'missing', 'parts out of the reply\'s order');
    assert.equal(commercialAnchor(MERRICK, `Three bundles, and ... ${PAIR_QUOTE}`, pricing).state, 'missing', 'a part the reply does not carry');
    assert.deepEqual(commercialAnchor(MERRICK, PAIR_QUOTE, pricing), findQuote(MERRICK, PAIR_QUOTE), 'a whole said is its own place');
    const bid = commercialAnchor(MERRICK, `Two bundles, and ... ${PAIR_QUOTE}`, pricing, { buyer: 'npc.merrick', people: [], goods: ['nettle'] });
    assert.notEqual(bid.state, 'found', 'a bid needs a part beyond its quote, as before');
});

test('KR2-05 in the world: the pair offer stands at its words\' two gold; a reported price its words do not carry stays refused', async () => {
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        await act(g, 'I ask the herbalist for nettle.');
        await answer(g, `A herbalist named Merrick sits at the verge with his sacks. ${MERRICK}`, J(PERSON({ ref: 'Merrick', name: 'Merrick', role: 'herbalist', relevant: true }),
            OFFER('Merrick', [LINE('dried nettle, a bundle', 1, 'A gold the bundle', 1, { pricing: { basis: 'total', quote: 'A gold the bundle' } })]),
            OFFER('Merrick', [LINE('dried nettle, two bundles, plus a twist of yarrow', 2, `Two bundles, and ... ${PAIR_QUOTE}`, 2, { pricing: { basis: 'total', quote: PAIR_QUOTE } })])));
        const merrick = who(g, 'Merrick');
        const pair = openOffer(g, merrick, /two bundles/);
        assert.ok(pair, 'the pair offer stands (red: a price the reply does not name)');
        assert.equal(pair.lines[0].price_gold, 2);
        assert.equal(pair.lines[0].qty, 2);
        const h = await newCampaign();
        await act(h, 'I ask the herbalist for nettle.');
        await answer(h, `A herbalist named Merrick sits at the verge with his sacks. ${MERRICK}`, J(PERSON({ ref: 'Merrick', name: 'Merrick', role: 'herbalist', relevant: true }),
            OFFER('Merrick', [LINE('dried nettle, two bundles, plus a twist of yarrow', 3, `Two bundles, and ... ${PAIR_QUOTE}`, 2, { pricing: { basis: 'total', quote: PAIR_QUOTE } })])));
        const wrong = openOffer(h, who(h, 'Merrick'), /two bundles/);
        assert.ok(!wrong || wrong.lines[0].price_gold !== 3, 'three gold is not what the words carry: never offered at three');
    });
});

// ------------------------------------------------------------------------------------------------ KR2-06
// P1-D-31009 #4 ("I sign the form as Alaric and hand it back with twenty gold for the registration.") and P1-B-31004 #7
// ("… and I pay her the four gold now."): the reader of his own outgoing coin (finance_evidence.js payArgument, §5.2
// narrow core) read both as no hand-over – the coin given together with a thing of the same act, and the present of the
// act after the money. #4 was refused as "no free payment was proposed" (twelve inputs to an active contract followed);
// #7 as "NOT PAID — no hand-over". Original words, host path for the fee.
import { payArgument } from '../../src/v4/finance_evidence.js';
const PAY = (t, gold, money, quote, more = {}) => payArgument(t, { type: 'pay', to: 'npc.x', amount_gold: gold, for: null, money: { quote: money }, recipient_quote: null, quote, ...more }, { present: [] });

test('KR2-06 the original registration words register him and pay the fee once', async () => {
    const { g, clerk } = await atDesk();
    const coin = gold(g);
    const text = 'I sign the form as Alaric and hand it back with twenty gold for the registration.';
    await act(g, text, REGISTER('I sign the form as Alaric'), FEE(clerk, 'twenty gold', 'hand it back with twenty gold for the registration', { for: 'registration' }));
    assert.equal(member(g), 1, 'until KR2-06: "NOT REGISTERED — … no free payment was proposed"');
    assert.equal(gold(g), coin - 20);
});

test('KR2-06 the reading: coin handed with a thing, and the present of the act; never without, a later time, a condition or a question of the fee', () => {
    const orig = 'I accept the innkeeper\'s offer of four gold for the bed, meal, bread and ale, and I pay her the four gold now. Then I eat the meal.';
    assert.equal(PAY(orig, 4, 'four gold', 'I pay her the four gold now', { recipient_quote: 'the innkeeper' }).act, 'outgoing', 'P1-B-31004 #7 (red: unclear)');
    for (const t of ['I pay her the four gold right away.', 'I pay her the four gold at once.', 'I pay her the four gold now and leave.'])
        assert.equal(PAY(t, 4, 'four gold', t.slice(0, -1)).act, 'outgoing', t);
    for (const t of ['I hand it back with twenty gold.', 'I hand her the form with twenty gold.', 'I give her the form along with twenty gold.', 'I hand the clerk the form and twenty gold.'])
        assert.equal(PAY(t, 20, 'twenty gold', t.slice(0, -1)).act, 'outgoing', t);
    for (const t of ['I pay her the four gold tomorrow.', 'I pay her the four gold later.', 'I pay her the four gold now if she agrees.', 'I pay her the four gold when the room is ready.'])
        assert.equal(PAY(t, 4, 'four gold', t.slice(0, -1)).act, 'unclear', t);
    for (const t of ['I hand it back without twenty gold.', 'I hand it back with twenty gold still in my purse.', 'I hand him the map with twenty gold marked on it.',
        'I hand it back with a question: is twenty gold the fee?', 'I hand it back and ask if twenty gold is fair.', 'I hand it back with twenty gold worth of gems.'])
        assert.equal(PAY(t, 20, 'twenty gold', t.replace(/[.?]$/, '')).act, 'unclear', t);
});

// ------------------------------------------------------------------------------------------------ KR2-07
// The extractor's lines that said nothing wrong, only less than the schema asks: P1-B-31003 #3 four places of Ashbridge
// he saw (known here, how "seen" – the Dungeon line's word) dropped whole, the inn among them; P1-D-31009 #7, P1-G-31012
// #18, P1-H-31014 #10 listed threads resolved by their id ("status resolved, resolution …") dropped for want of text and
// kind. What the line leaves out is the record's own: the how of a place he is in is not read, a listed thread keeps its
// words and kind. A told place's how, a new thread and an unknown id are read as before.
import { parseExtraction, worldVocab } from '../../src/v4/extract.js';
function parsed(state, lines) {
    const ids = { places: Object.keys(state.places), quests: Object.keys(state.quests), objects: Object.keys(state.objects) };
    return parseExtraction(lines.map((l) => JSON.stringify(l)).join('\n'), worldVocab(content.deltaVocab, state), ids, {}, { state });
}
const SEEN = { type: 'place', ref: 'loc.alderwatch.broken_spear', name: 'the Broken Spear', kind: 'site', known: 'here', alaric_here: false, parent: 'loc.alderwatch', function: 'other', where: 'near the market square', how: 'seen' };

test('KR2-07 a place he sees here with how "seen" and a listed thread resolved by its id are read', async () => {
    const g = await newCampaign();
    const s = structuredClone(g.state());
    s.threads['thread.t6.1'] = { id: 'thread.t6.1', text: 'Return at the noon bell for the countersign', kind: 'request', status: 'open', who: ['pc'] };
    const p = parsed(s, [SEEN, { type: 'thread', id: 'thread.t6.1', status: 'resolved', resolution: 'Alaric returned at the noon bell', who: ['pc'] }]);
    assert.deepEqual(p.rejected || [], [], JSON.stringify(p.rejected));
    const deltas = p.value.deltas;
    assert.ok(deltas.some((d) => d.type === 'place.reported'), 'the seen place is kept (red: how "seen" not in […])');
    const th = deltas.find((d) => d.type === 'thread');
    assert.equal(th?.text, 'Return at the noon bell for the countersign');
    assert.equal(th?.kind, 'request');
    assert.equal(th?.status, 'resolved');
});

test('KR2-07 counter-cases: a told place with how "seen", a new thread without words and an unknown thread id stay dropped', async () => {
    const g = await newCampaign();
    const s = structuredClone(g.state());
    const told = parsed(s, [{ ...SEEN, known: 'told', alaric_here: null }]);
    assert.equal((told.rejected || []).length, 1, 'a told place says how it was told');
    const fresh = parsed(s, [{ type: 'thread', id: null, kind: 'request', status: 'open', who: ['pc'] }]);
    assert.equal((fresh.rejected || []).length, 1, 'a new thread needs its words');
    const unknown = parsed(s, [{ type: 'thread', id: 'thread.t99.9', status: 'resolved', resolution: 'done', who: ['pc'] }]);
    assert.equal((unknown.rejected || []).length, 1, 'an unknown id brings no words of its own');
});

// ------------------------------------------------------------------------------------------------ KR2-08
// P1-D-31007-T1 #4 "I pay the twenty gold and sign the registration form." The plan's money quote held his verb with the
// coin ("I pay the twenty gold"); the act was read only before the quote (nothing), so his plain payment read as no
// hand-over: "NOT REGISTERED — no free payment was proposed", the plate told anyway, no contract for the rest of the run.
// A money quote that carries his giving verb before the coin reads as the bare coin would; one without it as before.
test('KR2-08 the original words: pay first, then sign – registered, the fee paid once', async () => {
    const { g, clerk } = await atDesk();
    const coin = gold(g);
    await act(g, 'I pay the twenty gold and sign the registration form.', FEE(clerk, 'I pay the twenty gold', 'I pay the twenty gold', { for: 'registration' }), REGISTER('sign the registration form'));
    assert.equal(member(g), 1, 'until KR2-08: "NOT REGISTERED — … no free payment was proposed"');
    assert.equal(gold(g), coin - 20);
});

test('KR2-08 the reading: the verb inside the money quote is the verb before the coin; time, condition, claim and a quote without the verb as before', () => {
    const t = 'I pay the twenty gold and sign the registration form.';
    assert.equal(PAY(t, 20, 'I pay the twenty gold', 'I pay the twenty gold').act, 'outgoing', 'red: unclear');
    assert.equal(PAY(t, 20, 'twenty gold', 'I pay the twenty gold').act, 'outgoing', 'the bare coin, as before');
    for (const [w, q, want] of [
        ['I pay the twenty gold tomorrow.', 'I pay the twenty gold tomorrow', 'unclear'],
        ['I pay the twenty gold if she signs.', 'I pay the twenty gold if she signs', 'unclear'],
        ['I hand her the twenty gold into my purse.', 'I hand her the twenty gold into my purse', 'unclear'],
        ['Pay me the twenty gold.', 'Pay me the twenty gold', 'claim'],
        ['I ask whether twenty gold is fair.', 'whether twenty gold is fair', 'unclear'],
    ]) assert.equal(PAY(w, 20, q, w.replace(/[.?]$/, '')).act, want, w);
    // P1-F-31013 #13: the money quote without his verb keeps the quote's own bounds (its "deposit")
    const dep = 'I hand over the two gold deposit and say: "Three gold ten agreed."';
    assert.equal(PAY(dep, 2, 'the two gold deposit', 'I hand over the two gold deposit').act, 'outgoing');
});

// ------------------------------------------------------------------------------------------------ KR2-09
// P1-C-31006-T1 #17 "I pay the innkeep three gold for the room and supper.": the planner gave his words for the party
// ("the innkeep"); the party check found no whole word "innkeep" in "innkeeper, keeps the painted stag inn at Thornford"
// and refused: "NOT AGREED — counterparty the innkeep is not innkeeper". The short agent form of a role word names the role
// of its -er form; a direct address ("Done, Innkeep.") still has to say the name; other words stay another party.
import { acceptanceWhy } from '../../src/v4/trade.js';
const F147 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch22_fix147.json.gz', import.meta.url))));
function partyWhy(party_words, label, quote = "I'll buy the common dagger and hand over the coins.") {
    const offer = structuredClone(F147.offer);
    offer.lines[2].said = 'Hand me the coins and take it; good work, I say.';
    return acceptanceWhy({ seq: 1, type: 'offer.accept', offer: offer.id, lines: ['l4'], quote, agreed_gold: 80, party_words }, offer, label);
}

test('KR2-09 the short agent form of his role names the party: innkeep, barkeep, shopkeep', () => {
    assert.equal(partyWhy('the innkeep', 'innkeeper, keeps the painted stag inn at Thornford'), null, 'red: counterparty the innkeep is not innkeeper');
    assert.equal(partyWhy('the barkeep', 'barkeeper of the Gull'), null);
    assert.equal(partyWhy('shopkeep', 'shopkeeper, sells rope and lamp oil'), null);
    assert.equal(partyWhy('the innkeeper', 'innkeeper of the Painted Stag'), null, 'the full word, as before');
});

test('KR2-09 counter-cases: another word, a part of the word and a direct address stay another party', () => {
    for (const [w, label] of [['the inn', 'innkeeper of the Painted Stag'], ['the keep', 'innkeeper of the Painted Stag'],
        ['the fishmonger', 'innkeeper of the Painted Stag'], ['the innkeep', 'fishmonger at the quay'], ['the barkeep', 'innkeeper of the Painted Stag']])
        assert.match(partyWhy(w, label) || '', /counterparty/, `${w} / ${label}`);
    assert.match(partyWhy(null, 'Tam, innkeeper of the Painted Stag', "I'll buy the common dagger and hand over the coins. Done, Innkeep.") || '', /counterparty/, 'a direct address says the name');
});

// ------------------------------------------------------------------------------------------------ KR2-10
// P1-H-31017 #5, #15, #16: his ways to a place not known yet out on the land ("the wooded hills" from the realm road) never
// arrived: the engine ends such a find only where the report's place line puts him (world.js openFindGoal, §13.4.3), but
// the report was told of every GO "nothing to answer about his arrival (the engine books it)"; it reported none, and he
// stayed "On the way to the wooded hills" with no travel time for twelve inputs ("NOT ARRIVED — … stopped on the way").
// The report is now told, for exactly such a way, that the engine cannot book this arrival and how it ends.
import { extractionRequest, processReplyAny } from '../../src/v4/runtime.js';
async function requestAfter(text, to, { onLand = true, calls = ['plan'] } = {}) {
    const g = await newCampaign();
    if (onLand) inject(g, [{ t: 'scene.moved', d: { at: 'realm.caelreth', location: 'realm.caelreth', place: 'Caelreth', reset_present: true } }]);
    await only(g, calls, () => say(g, text, GO(to, text)));
    const prose = 'He walks on under the trees.';
    const id = g.chat.push({ mes: prose, is_user: false, is_system: false, extra: {}, swipe_id: 0, swipes: [prose], swipe_info: [{ extra: {} }] }) - 1;
    processReplyAny(g.chat, id, content);
    const req = extractionRequest(g.chat, id, content);
    return { g, user: (req?.messages || []).map((m) => m.content).join('\n') };
}
const FIND_HINT = /GO 1 goes to find the wooded hills, a place not known yet, out on the land: the engine cannot book this arrival\. Where the reply shows him get there, or end that way at a place, report that place as a place line with alaric_here true/;

test('KR2-10 a way to a place not known yet out on the land tells the report that only its place line ends it', async () => {
    const { g, user } = await requestAfter('I take the right fork toward the wooded hills.', { new: 'the wooded hills' });
    assert.equal(g.state().places[g.state().scene.at]?.kind, 'realm', 'set out from the realm road');
    assert.match(user, FIND_HINT, 'red: only "nothing to answer about his arrival (the engine books it)"');
    assert.match(user, /nothing to answer about his arrival \(the engine books it\)/, 'the answer line of the GO is unchanged');
});

test('KR2-10 counter-cases: a known place and a place not known yet in his town keep the GO answer alone', async () => {
    const known = await requestAfter('I walk to the Alderwatch Guild hall.', HALL, { onLand: false, calls: ['plan', 'board'] });
    assert.match(known.user, /nothing to answer about his arrival/);
    assert.doesNotMatch(known.user, /goes to find/);
    const town = await requestAfter("I look for the cooper's yard.", { new: "the cooper's yard" }, { onLand: false });
    assert.ok(town.user.length > 0);
    assert.doesNotMatch(town.user, /goes to find/, 'a find in his town ends where the story shows him (§13.4.3)');
});

// ------------------------------------------------------------------------------------------------ KR2-14
// Naturtest Phase 2, P2-R-24053-T1 #43–#44 and #56–#58: at a place out on the land (the warden's office at Hollow Bridge,
// Gill's Point, sites of the Alderwatch countryside) his ways to places not known yet ("up the west drove track") were finds
// nearby: "GOES — to find …, here in Gill's Point". The reply walked them off, the report gave no place line, and location
// and clock stayed for three inputs. Such a find ends only by the report's place line (world.js findScope), as KR2-10's way
// further out; the KR2-10 hint excluded every find nearby. Recorded requests of all 779 replies: the hint now stands in 31
// turns of 8 runs, 23 of which never arrived. The GO answer and the narrator's line are unchanged.
const GILLS = 'loc.alderwatch.umland.gills_point';
async function requestFrom(at, text, to, extra = {}) {
    const g = await newCampaign();
    if (at) inject(g, [
        { t: 'place.created', d: { place: { id: at, name: "Gill's Point", kind: 'site', parent: 'loc.alderwatch.umland', realm: 'realm.valedorn_crown', tags: [], by: 'reply', created: { turn: 1, minute: 0 }, known: 'reported', reports: [] } } },
        { t: 'scene.moved', d: { at, location: at, place: "Gill's Point", reset_present: true } }]);
    await only(g, ['plan'], () => say(g, text, { ...GO(to, text), ...extra }));
    const prose = 'They go on up the track.';
    const id = g.chat.push({ mes: prose, is_user: false, is_system: false, extra: {}, swipe_id: 0, swipes: [prose], swipe_info: [{ extra: {} }] }) - 1;
    processReplyAny(g.chat, id, content);
    const req = extractionRequest(g.chat, id, content);
    return { g, user: (req?.messages || []).map((m) => m.content).join('\n') };
}

test('KR2-14 a find nearby out on the land tells the report that only its place line ends it', async () => {
    const { g, user } = await requestFrom(GILLS, 'We back away quiet up the west drove track.', { new: 'the west drove track' });
    assert.equal(g.state().scene.at, GILLS, 'set out from a site of the countryside');
    assert.match(user, /here in Gill's Point/, 'the GO answer is unchanged');
    assert.match(user, /GO 1 goes to find the west drove track, a place not known yet near Gill's Point: the engine cannot book this arrival\. Where the reply shows him get there, or end that way at a place, report that place as a place line with alaric_here true/,
        'red: only "here in Gill\'s Point" (the KR2-10 hint left out every find nearby)');
});

test('KR2-14 counter-cases: a find in his town and a find within a place he names keep the GO answer alone', async () => {
    const town = await requestFrom(null, "I look for the cooper's yard.", { new: "the cooper's yard" });
    assert.ok(town.user.length > 0);
    assert.doesNotMatch(town.user, /goes to find/, 'a find in his town ends where the story shows him (§13.4.3)');
    const within = await requestFrom(GILLS, 'I walk down to the reed line.', { new: 'the reed line' }, { within: GILLS });
    assert.ok(within.user.length > 0);
    assert.doesNotMatch(within.user, /goes to find/, 'a find within a place he named keeps its own frame');
});

// ------------------------------------------------------------------------------------------------ KR2-11
// P1-E-31008 #16 "I sheathe my sword and call out to the spear goblin": the planner read unequip, the engine emptied his
// weapon slot (UNEQUIPS — Starter Longsword) in a goblin den. The command's own definition (content/commands.json):
// "Not sheathing or slinging the weapon he keeps." The guard drops exactly that; taking off or stowing stays an unequip.
import { guardCommands } from '../../src/v4/agency.js';
const UNEQUIP = (quote, object = 'item.starter_longsword_r2') => ({ seq: 1, type: 'unequip', object, quote });
const unequipRules = (message, quote) => (guardCommands(message, [UNEQUIP(quote)], {}).dropped || []).map((d) => d.rule);

test('KR2-11 sheathing or slinging the weapon he keeps is no unequip', () => {
    assert.deepEqual(unequipRules('I sheathe my sword and call out to the spear goblin: "Sword is down."', 'I sheathe my sword'), ['keeps_weapon'], 'red: UNEQUIPS — Starter Longsword');
    assert.deepEqual(unequipRules('I sling my bow over my shoulder.', 'I sling my bow over my shoulder'), ['keeps_weapon']);
    assert.deepEqual(unequipRules('I slide the dagger back into its sheath.', 'I slide the dagger back into its sheath'), ['keeps_weapon']);
});

test('KR2-11 counter-cases: taking off, stowing or removing stays an unequip', () => {
    for (const [m, q] of [['I take off my armor.', 'I take off my armor'], ['I sheathe my sword and stow it in my pack.', 'I sheathe my sword and stow it in my pack'],
        ['I remove the sheath from my belt.', 'I remove the sheath from my belt'], ['I unbuckle and take off my sword belt.', 'take off my sword belt'], ['I unequip my bow.', 'I unequip my bow']])
        assert.deepEqual(unequipRules(m, q), [], m);
});

// ------------------------------------------------------------------------------------------------ KR2-13
// Naturtest Phase 2, P2-R-24046 #63 (message 125): "I sweep the eighteen coins into my purse" after the stag's sale price
// (18 gold, engine-booked). The plan took {"new":"the eighteen coins"}; "eighteen" was not among the amount words of the
// loose-coin reading (thirteen..nineteen, "dozen" and "twenty-five" were missing there, though economy.js reads them), so
// the take was a thing: "TAKES — the eighteen coins … (the story decides)" and obj.t126.the_eighteen_coins, an item, in his
// pack. Free reproduction on the original record (replay of the run at the fixed engine): the coin line, no object.
test('KR2-13 an amount in the shared number words is loose coin: the teens, a dozen, a hyphenated or grouped amount', () => {
    for (const t of ['the eighteen coins', 'eighteen coins', 'the eighteen gold coins', 'his eighteen coins', 'thirteen coins', 'the nineteen silver',
        'twenty-five coins', 'a dozen coins', '1,200 gold'])
        assert.equal(isLooseCoin(t), true, `${t} (until KR2-13: an item)`);
});

test('KR2-13 counter-cases: amounts read before stay coin; a holder, a thing of metal or a count of other things stays a thing', () => {
    for (const t of ['18 coins', 'the coins', 'twenty gold', 'the 18 gold', 'a few coins', 'the hundred gold', 'the guild reward']) assert.equal(isLooseCoin(t), true, t);
    for (const t of ['a coin purse', 'coin purse', 'the purse of coins', 'a pouch of coins', 'a ring in gold', 'the gold ring', 'eighteen arrows',
        'the eighteen-gold sword', 'a seventeen-year-old coin', 'a pair of small gold pieces', 'quest'])
        assert.equal(isLooseCoin(t), false, t);
});
