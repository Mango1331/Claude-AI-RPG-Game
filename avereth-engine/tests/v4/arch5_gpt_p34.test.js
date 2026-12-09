// Architekturtransformation Paket 5, GPT-Restkorrekturen aus dem Gegenreview der Pakete 3 und 4 (GPT-P34-01 bis -07),
// jeweils am Original des Zielkorpus (tests/corpus/target, wertgleich in Gold gelesen wie tools/corpus/run.mjs --gold)
// bzw. am betroffenen Pfad, mit Gegenfällen. Aufgezeichnete Extractorantworten des alten Vertrags laufen über
// tools/extract_adapter.mjs (ADAPTED MOCK); eigene Antworten sind SYNTHETIC und im Zeilenvertrag geschrieben.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { applyWorld } from '../../src/v4/world.js';
import { parseExtraction, worldVocab, NOTHING_LINE } from '../../src/v4/extract.js';
import { recording } from '../../tools/gold/convert.mjs';
import { campaign, say, walk, delve, hero, fightAll, ahead, living, slotDelta, room, GO, CATA } from './patch8_lib.js';
import { unlistedDecision } from '../../src/v4/unlisted.js';
import { floorAt } from '../../src/v4/living.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { applyEvent } from '../../src/state.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { gearOfferProfile } from '../../src/v4/items.js';
import { paidServices, claimsGiven } from '../../src/v4/trade.js';
import { paidHereTexts } from '../../src/v4/catalog.js';
import path from 'node:path';
import { ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
import { processReplyAny, runExtraction, readableAnswer } from '../../src/v4/runtime.js';
import { replyHints, hintPanelLines } from '../../src/v4/reply_hints.js';

const content = await loadProductContent();
const CORPUS = new URL('../corpus/target/', import.meta.url);
const CASES = JSON.parse(fs.readFileSync(new URL('cases.json', CORPUS), 'utf8')).cases;
const J = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');

/** The state before the case's input (or its follow-up), the input and the reply, as the corpus runner builds them. */
function original(id, { follow = false } = {}) {
    const k = CASES.find((c) => c.id === id);
    const doc = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL(`originals/${k.run}.json.gz`, CORPUS))));
    const chat = recording(doc.chat).filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => [m, i]).filter(([m]) => m.is_user).map(([, i]) => i);
    const u = users[(follow ? k.follow : k.input) - 1];
    return { chat, state: foldChat(chat.slice(0, u)).state, u, input: chat[u], reply: chat[u + 1] };
}
const planOf = (msg) => JSON.parse(rec(msg).plan.raw.at(-1)).commands;

/** One answer in the line contract on the state as it stands after his turn (SYNTHETIC answers). */
function lines(s, text, prose, msg = 900) {
    const ids = { places: Object.keys(s.places), quests: Object.keys(s.quests), objects: Object.keys(s.objects) };
    const p = parseExtraction(text, worldVocab(content.deltaVocab, s), ids, s.last?.outcome?.expected_keys || {}, { state: s });
    return applyWorld(structuredClone(s), content, p.value, { msg, prose, invalid: p.rejected });
}

// ------------------------------------------------------------------------------------------------ GPT-P34-01
const BLANKET = 'obj.t118.folded_second_blanket_by_the_fire';
const CAMP = 'loc.glassmere.yard_behind_the_dye_house_harns_camp';
const HARN = 'npc.dyer_man';
const decke = () => original('P1-besitz-decke');
const resolution = (r, seq) => r.outcome.resolutions.find((x) => x.seq === seq);

test('GPT-P34-01 Original P1-besitz-decke (A0-24042 #60): the blanket he wraps up in to sleep stays at Harn\'s camp; the sleep is booked; chained into the follow-up', () => {
    const { state, u, input, reply, chat } = decke();
    assert.equal(state.objects[BLANKET].holder.loc, CAMP);
    const plan = planOf(input);
    assert.deepEqual(plan.map((c) => c.type), ['take', 'activity'], 'the recorded plan: take, then sleep wrapped up in it');
    const t = playerTurnV4(structuredClone(state), content, input.mes, { c: true, commands: plan, msg: u });
    assert.equal(resolution(t, 1).status, 'resolved');
    assert.equal(resolution(t, 1).reason, 'used where it lies');
    assert.ok(!t.events.some((e) => e.t === 'object.moved' && e.d.id === BLANKET), 'until GPT-P34-01 the take moved it into his pack for good');
    assert.equal(t.state.objects[BLANKET].holder.loc, CAMP);
    assert.ok(t.state.clock.minute > state.clock.minute + 360, 'the sleep until morning is booked');
    const r = replyTurnV4(t.state, content, rec(reply).extraction.raw, { msg: u + 1, prose: reply.mes });
    assert.equal(r.state.objects[BLANKET].holder.loc, CAMP, 'the recorded answer does not move it either');
    // chained: the follow-up "I tell Harn I'm off to the Guild hall ..., then head there" leaves it where it lies
    const f = original('P1-besitz-decke', { follow: true });
    const ft = playerTurnV4(structuredClone(r.state), content, f.input.mes, { c: true, commands: planOf(f.input), msg: f.u });
    assert.equal(ft.state.objects[BLANKET].holder.loc, CAMP);
    assert.ok(!Object.values(ft.state.objects).some((o) => o.holder?.entity === 'pc' && /blanket/.test(o.name)));
    assert.equal(chat.length > f.u, true);
});

test('GPT-P34-01 counter-cases: an explicit pick-up of the thing lying here is his; so is a take whose later step uses, gives or equips it', () => {
    const { state, u } = decke();
    const take = { seq: 1, type: 'take', object: BLANKET, qty: 1, quote: 'I take the folded blanket and roll it into my pack' };
    let t = playerTurnV4(structuredClone(state), content, take.quote, { c: true, commands: [take], msg: u });
    assert.equal(resolution(t, 1).status, 'resolved');
    assert.equal(t.state.objects[BLANKET].holder.entity, 'pc', 'an explicit pick-up of a thing lying here stays possible');
    // a sleep that does not name it does not make the take a use (he takes the blanket along and sleeps)
    const sleep = { seq: 2, type: 'activity', kind: 'sleep', what: null, minutes: null, until: 'morning', watch: null, shelter: null, quote: 'sleep until morning' };
    t = playerTurnV4(structuredClone(state), content, 'I take the blanket and sleep until morning', { c: true, commands: [take, sleep], msg: u });
    assert.equal(t.state.objects[BLANKET].holder.entity, 'pc');
    // the sleep under it as its shelter is a use of it where it lies
    t = playerTurnV4(structuredClone(state), content, 'I take the blanket and sleep under it', { c: true, commands: [take, { ...sleep, shelter: BLANKET, quote: 'sleep under it' }], msg: u });
    assert.equal(t.state.objects[BLANKET].holder.loc, CAMP);
    // a rest that names it, and a later step that gives it away: it is his to give, so the take books
    const rest = { seq: 2, type: 'activity', kind: 'rest', what: 'on the blanket', minutes: 60, until: null, watch: null, shelter: null, quote: 'rest on it' };
    t = playerTurnV4(structuredClone(state), content, 'I take the blanket, rest on it', { c: true, commands: [take, rest], msg: u });
    assert.equal(t.state.objects[BLANKET].holder.loc, CAMP, 'a rest on it is a use where it lies');
    const give = { seq: 3, type: 'give', object: BLANKET, to: HARN, qty: null, quote: 'then hand it to Harn' };
    t = playerTurnV4(structuredClone(state), content, 'I take the blanket, rest on it, then hand it to Harn', { c: true, commands: [take, rest, give], msg: u });
    assert.equal(resolution(t, 1).reason, undefined, 'a later step of his own that gives it: he takes it');
});

test('GPT-P34-01 gift and indirect moves: Harn\'s hand-over is his gift; a report moving the blanket into his pack needs a take of it', () => {
    const { state, u } = decke();
    // the blanket in Harn's own hands, handed over in the story: a gift (the giver's hand-over, world.js objectMove)
    const held = structuredClone(state);
    held.objects[BLANKET].holder = { entity: HARN };
    const wait = { seq: 1, type: 'activity', kind: 'wait', what: null, minutes: 10, until: null, watch: null, shelter: null, quote: 'I wait by the fire' };
    let t = playerTurnV4(held, content, wait.quote, { c: true, commands: [wait], msg: u });
    let r = lines(t.state, J({ type: 'object_moved', object: BLANKET, to: 'pc' }), 'Harn tossed him the folded blanket. "Keep it, lad."', u + 1);
    assert.equal(r.state.objects[BLANKET].holder.entity, 'pc', 'a present giver\'s hand-over is a gift');
    // lying here, no take of it: the report alone moves nothing into his pack
    t = playerTurnV4(structuredClone(state), content, wait.quote, { c: true, commands: [wait], msg: u });
    r = lines(t.state, J({ type: 'object_moved', object: BLANKET, to: 'pc' }), 'He pulled the folded blanket over his knees.', u + 1);
    assert.equal(r.state.objects[BLANKET].holder.loc, CAMP);
    assert.ok(r.rejected.some((x) => x.rule === 'pc_inventory'));
    // a take of another thing ("my arrows") is no take of the blanket: until GPT-P34-01 any take of the message let it pass
    const arrows = { seq: 1, type: 'take', object: { new: 'my arrows' }, qty: null, quote: 'I gather up my arrows' };
    t = playerTurnV4(structuredClone(state), content, arrows.quote, { c: true, commands: [arrows], msg: u });
    r = lines(t.state, J({ type: 'object_moved', object: BLANKET, to: 'pc' }), 'He gathered his arrows and, for good measure, the folded blanket.', u + 1);
    assert.equal(r.state.objects[BLANKET].holder.loc, CAMP, 'a take of his arrows does not take the blanket');
    assert.ok(r.rejected.some((x) => x.rule === 'pc_inventory'));
    // a take that names it is his take of it, as before
    const named = { seq: 1, type: 'take', object: { new: 'the folded blanket' }, qty: null, quote: 'I take the folded blanket' };
    t = playerTurnV4(structuredClone(state), content, named.quote, { c: true, commands: [named], msg: u });
    r = lines(t.state, J({ type: 'object_moved', object: BLANKET, to: 'pc' }), 'He took the folded blanket.', u + 1);
    assert.equal(r.state.objects[BLANKET].holder.entity, 'pc');
    // a new thing reported straight into his pack without his take stays refused (firewall pc_inventory, unchanged)
    t = playerTurnV4(structuredClone(state), content, wait.quote, { c: true, commands: [wait], msg: u });
    r = lines(t.state, J({ type: 'object', name: 'second wool blanket', kind: 'item', holder: 'pc' }), 'He found himself wrapped in a second wool blanket.', u + 1);
    assert.ok(!Object.values(r.state.objects).some((o) => o.name === 'second wool blanket' && o.holder?.entity === 'pc'));
});

// ------------------------------------------------------------------------------------------------ GPT-P34-02
// A0-24049 #24/#25: two fish stews ordered at the stall and paid in the same message. The recorded A0 prefix holds only
// the barley soup of the stall's offer: A0 refused "fish is three" of the same reply (message 46). The current engine
// records it (shown below on the reply's own words); the probes run on that offer, ADAPTED from the recorded prefix by
// exactly that one line.
const STALL = 'npc.stall_woman';
const soup = (follow = false) => original('P1-bestellung-uebergabe', { follow });
function withFishLine(state) {
    const s = structuredClone(state);
    s.offers['offer.t46.2'].lines.push({ id: 'l2', what: 'fish stew', kind: 'service', service: 'meal', qty: 1, price_gold: 3, said: 'fish is three', terms: 'firm', condition: null });
    return s;
}
const fishBuy = (quote) => ({ seq: 1, type: 'buy', what: 'two fish stews', from: STALL, qty: 2, max_gold: null, any_price: false, price_evidence: null, quote });
const coin = (s) => s.entities.pc.sheet.gold;

test('GPT-P34-02 the stall\'s offer: the reply of message 46 names the fish stew at three gold in its gold sentence; the recorded A0 prefix lacks the line', async () => {
    const { chat, state } = soup();
    const { priceEvidence, findQuote } = await import('../../src/v4/finance_evidence.js');
    const prose = chat[46].mes;
    const at = findQuote(prose, 'fish is three');
    assert.equal(at.state, 'found');
    const ev = priceEvidence({ basis: 'total', quote: 'fish is three' }, { source: prose, units: 1, reported: 3, within: at, goods: ['fish stew'], ownCurrency: true });
    assert.equal(ev.state, 'verified'); assert.equal(ev.gold, 3);
    assert.deepEqual(state.offers['offer.t46.2'].lines.map((l) => l.what), ['barley soup'], 'the recorded A0 prefix (A0 refused the line)');
});

test('GPT-P34-02 Original #24 on the stored offer: order and coin in one message buy the two stews at once; chained #25 pays nothing twice', () => {
    const { state, u, input, reply } = soup();
    const s = withFishLine(state);
    const plan = planOf(input);
    assert.deepEqual(plan.map((c) => c.type), ['buy', 'give']);
    assert.equal(plan[0].what, 'two fish stews'); assert.equal(plan[0].max_gold, null);
    const t = playerTurnV4(structuredClone(s), content, input.mes, { c: true, commands: plan, msg: u });
    assert.equal(resolution(t, 1).status, 'resolved', 'until GPT-P34-02: "two" was read as a word of the goods (no line), then a question, then one bowl of stock');
    assert.equal(coin(t.state), coin(s) - 6);
    const r = replyTurnV4(t.state, content, rec(reply).extraction.raw, { msg: u + 1, prose: reply.mes });
    assert.equal(coin(r.state), coin(s) - 6, 'the recorded answer books nothing more');
    // chained: "6 gold for the two fish stews, as you say." I count 6 gold into her palm — no second purchase
    const f = soup(true);
    const ft = playerTurnV4(structuredClone(r.state), content, f.input.mes, { c: true, commands: planOf(f.input), msg: f.u });
    assert.equal(coin(ft.state), coin(s) - 6, 'the repeated payment books no second 6 gold');
    assert.notEqual(resolution(ft, 1).status, 'resolved');
});

test('GPT-P34-02 counter-cases: combined buy and pay, a payment for the goods, too little coin, another amount, a question, a later hand-over', () => {
    const { state, u } = soup();
    const s = withFishLine(state);
    const pay = { seq: 2, type: 'pay', to: STALL, amount_gold: 6, for: 'two fish stews', money: { quote: '6 gold' }, recipient_quote: null, needs: 1, quote: 'count 6 gold into her palm' };
    // buy and pay steps of one message are one transaction
    let t = playerTurnV4(structuredClone(s), content, 'I buy two fish stews and count 6 gold into her palm', { c: true, commands: [fishBuy('I buy two fish stews'), pay], msg: u });
    assert.equal(coin(t.state), coin(s) - 6);
    assert.equal(resolution(t, 2).status, 'resolved');
    assert.ok(!t.state.decisions.some((d) => d.kind === 'payment'), 'no second payment card');
    // a payment for the goods alone buys as many as it names, at the stored price
    t = playerTurnV4(structuredClone(s), content, 'I pay her 6 gold for two fish stews', { c: true, commands: [{ ...pay, seq: 1, needs: undefined, quote: 'I pay her 6 gold for two fish stews' }], msg: u });
    assert.equal(coin(t.state), coin(s) - 6);
    const again = playerTurnV4(structuredClone(t.state), content, 'I pay her 6 gold for two fish stews', { c: true, commands: [{ ...pay, seq: 1, needs: undefined, quote: 'I pay her 6 gold for two fish stews' }], msg: u + 2 });
    assert.equal(coin(again.state), coin(t.state), 'paid again in words: a card at most, nothing booked');
    t = playerTurnV4(structuredClone(s), content, 'I pay her 3 gold for two fish stews', { c: true, commands: [{ ...pay, seq: 1, needs: undefined, amount_gold: 3, money: { quote: '3 gold' }, quote: 'I pay her 3 gold for two fish stews' }], msg: u });
    assert.equal(coin(t.state), coin(s), 'three gold for two stews of three each buys nothing');
    // too little coin
    const poor = structuredClone(s); poor.entities.pc.sheet.gold = 4;
    t = playerTurnV4(poor, content, '"Two fish stews — that\'s 6 gold up front, yes?" I hand her the coins.', { c: true, commands: [fishBuy('Two fish stews — that\'s 6 gold up front, yes?')], msg: u });
    assert.equal(coin(t.state), 4); assert.equal(resolution(t, 1).reason, 'not enough coin');
    // another amount than the stored total, a question alone, a hand-over he only promises
    for (const [text, quote] of [
        ['"Two fish stews — that\'s 5 gold up front, yes?" I hand her the coins.', 'Two fish stews — that\'s 5 gold up front, yes?'],
        ['"Two fish stews — how much?"', 'Two fish stews — how much?'],
        ['"Two fish stews — that\'s 6 gold up front, yes?" I will hand her the coins later.', 'Two fish stews — that\'s 6 gold up front, yes?'],
    ]) {
        t = playerTurnV4(structuredClone(s), content, text, { c: true, commands: [fishBuy(quote)], msg: u });
        assert.equal(coin(t.state), coin(s), text);
        assert.notEqual(resolution(t, 1).status, 'resolved', text);
    }
    // a count joined to its word is part of the name: "two-handed" is no quantity
    t = playerTurnV4(structuredClone(s), content, 'I buy a two-handed fish stew', { c: true, commands: [{ ...fishBuy('I buy a two-handed fish stew'), what: 'two-handed fish stew', qty: null }], msg: u });
    assert.equal(coin(t.state), coin(s));
});

test('GPT-P34-02 on the recorded A0 prefix (no fish stew line): nothing is bought in #24; #25 leaves a payment card, as recorded', () => {
    const { state, u, input } = soup();
    const t = playerTurnV4(structuredClone(state), content, input.mes, { c: true, commands: planOf(input), msg: u });
    assert.equal(resolution(t, 1).reason, 'no_price');
    assert.equal(coin(t.state), coin(state));
});

// ------------------------------------------------------------------------------------------------ GPT-P34-03
// Coupled travel (commands.js, Arch-Paket 3 §13.4.2) books HIS arrival at command time. Until GPT-P34-03 it also entered
// every known person his later steps named whose record put them at the destination (entity.at === to: coupledPeople),
// so the step there found them present: an absent trader, or one the record last saw there, was invented into the scene.
// SYNTHETIC scene on the product campaign (as tests/v4/patch10b2.test.js).
const camp0 = (await campaign(content)).state();
function quarry() {
    const s = structuredClone(camp0);
    s.places['loc.camp'] = { id: 'loc.camp', name: 'Quarry Camp', kind: 'site', parent: s.scene.location };
    s.places['loc.hall'] = { id: 'loc.hall', name: 'Guild hall', kind: 'guild_hall', parent: s.scene.location, tags: ['guild'] };
    s.places['loc.mill'] = { id: 'loc.mill', name: 'Old Mill', kind: 'site', parent: s.scene.location };
    s.scene.at = 'loc.hall'; s.scene.present = ['pc'];
    s.entities['npc.brenna'] = { id: 'npc.brenna', kind: 'npc', name: 'Brenna', descriptors: ['healer'], location: s.scene.location, at: 'loc.camp', status: 'alive' };
    s.objects.cargo = { id: 'cargo', name: 'tonic crates', kind: 'resource', qty: 2, stack: true, holder: { entity: 'pc' }, marks: [], for_quests: [] };
    return s;
}
const runCmds = (s, commands) => { const events = []; const out = resolveCommands(s, content, commands, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 90, text: commands.map((c) => c.quote).join(' ') }); return { events, out }; };
const goCamp = { seq: 1, type: 'go', to: 'loc.camp', quote: 'I go to Quarry Camp.' };
const giveBrenna = { seq: 2, type: 'give', object: 'cargo', to: 'npc.brenna', qty: 2, needs: 1, quote: 'and give the crates to Brenna' };

test('GPT-P34-03 a coupled way books his arrival, never the presence of the one he goes to; the hand-over waits for the story', () => {
    const s = quarry();
    const { out, events } = runCmds(s, [goCamp, giveBrenna]);
    assert.equal(out.auth.gos[0].booked, true, 'his arrival is booked at command time');
    assert.equal(s.scene.at, 'loc.camp');
    assert.ok(!events.some((e) => e.t === 'scene.entered' && e.d.id === 'npc.brenna'), 'until GPT-P34-03: entered because entity.at is the camp');
    assert.ok(!s.scene.present.includes('npc.brenna'));
    assert.equal(out.resolutions.find((r) => r.seq === 2).status, 'conditional');
    assert.equal(s.objects.cargo.holder.entity, 'pc');
    // the story shows her there and the crates change hands: booked once, at the camp
    s.last = { ...s.last, rejected: [], input: 'I go to Quarry Camp and give the crates to Brenna.', outcome: { ...out, c: true } };
    let r = lines(s, J({ type: 'person', id: 'npc.brenna', here: true }, { type: 'object_moved', object: 'cargo', to: 'npc.brenna', qty: 2 }), 'Brenna came out of the tent and took both crates.', 91);
    assert.equal(r.state.objects.cargo.holder.entity, 'npc.brenna');
    // she is not there in the story: he keeps them
    r = lines(s, J({ type: 'object_moved', object: 'cargo', to: 'npc.brenna', qty: 2 }), 'The camp was empty; Brenna was nowhere to be seen.', 91);
    assert.equal(r.state.objects.cargo.holder.entity, 'pc');
});

test('GPT-P34-03 counter-cases: an absent trader, one last seen elsewhere, a payment there, a waiting companion, several ways', () => {
    // reported away (entity.away): not made present – until GPT-P34-03 only entity.at was read
    let s = quarry(); s.entities['npc.brenna'].away = { where: 'loc.mill', since: s.clock.minute };
    let t = runCmds(s, [goCamp, giveBrenna]);
    assert.ok(!s.scene.present.includes('npc.brenna'));
    assert.equal(s.objects.cargo.holder.entity, 'pc');
    // her home is the camp, the record last saw her at the mill
    s = quarry(); s.entities['npc.brenna'].home = 'loc.camp'; s.entities['npc.brenna'].at = 'loc.mill';
    t = runCmds(s, [goCamp, giveBrenna]);
    assert.ok(!s.scene.present.includes('npc.brenna'));
    // a payment to her there: no coin moves to one not in sight (no card either)
    s = quarry();
    const gold = s.entities.pc.sheet.gold;
    t = runCmds(s, [goCamp, { seq: 2, type: 'pay', to: 'npc.brenna', amount_gold: 5, for: 'the tonic', money: { quote: '5 gold' }, recipient_quote: null, needs: 1, quote: 'I pay Brenna 5 gold for the tonic' }]);
    assert.equal(s.scene.at, 'loc.camp', 'the arrival stands');
    assert.equal(s.entities.pc.sheet.gold, gold);
    assert.notEqual(t.out.resolutions.find((r) => r.seq === 2).status, 'resolved');
    // a later way of the same message waits for the hand-over that is still open (A0 rule, tests/v4/patch10b2.test.js D11)
    s = quarry();
    t = runCmds(s, [goCamp, giveBrenna, { seq: 3, type: 'go', to: 'loc.hall', needs: 2, quote: 'I return to the Guild.' }]);
    assert.equal(t.out.resolutions.find((r) => r.seq === 3).status, 'refused');
    // a companion who waits for him there is met again (the party's own record, arrival.js: mode wait, at); one who
    // waits elsewhere is not, whatever entity.at says
    for (const [waitsAt, met] of [['loc.camp', true], ['loc.mill', false]]) {
        s = quarry();
        s.entities['npc.tam'] = { id: 'npc.tam', kind: 'npc', name: 'Tam', descriptors: ['porter'], location: s.scene.location, at: 'loc.camp', status: 'alive' };
        s.party = { ...(s.party || {}), members: { 'npc.tam': { who: 'npc.tam', mode: 'wait', at: waitsAt } } };
        t = runCmds(s, [goCamp, giveBrenna]);
        assert.equal(t.out.auth.gos[0].booked, true);
        assert.equal(s.scene.present.includes('npc.tam'), met, waitsAt);
        assert.ok(!s.scene.present.includes('npc.brenna'));
    }
    // two ways in one message (unchanged since Arch-P3): they stay open travel, the World decides each arrival; the
    // hand-over after them waits for the story; nobody of either place is made present at command time
    s = quarry();
    t = runCmds(s, [goCamp, { seq: 2, type: 'go', to: 'loc.mill', needs: 1, quote: 'then on to the Old Mill' }, { ...giveBrenna, seq: 3, needs: 2 }]);
    assert.deepEqual(t.out.auth.gos.map((g) => [g.to, !!g.booked]), [['loc.camp', false], ['loc.mill', false]]);
    assert.deepEqual(t.out.resolutions.map((r) => r.status), ['authorized', 'authorized', 'conditional']);
    assert.equal(s.scene.at, 'loc.hall');
    assert.deepEqual(s.scene.present, ['pc']);
    // the Guild desk needs nobody in sight: the coupled way with a turn-in or acceptance there stays one turn
    // (tests/v4/patch_guild120.test.js, patch_batch101_guild.test.js, patch_batch3_guild_purchase.test.js, unchanged)
});

// ------------------------------------------------------------------------------------------------ GPT-P34-04
// A standard ware is one GEAR MARKET base with an article, quality words and a Rank at most ("common longsword"). Arch-P4
// made every equipment line without quality creative (the category's standard profile at the story's price), so a report
// that left the two fields out turned the market's longsword into a creative one at the narrated 10 gold (b19-warrior
// #112, replayed: the old answer carries neither field; A0 read them offline, tools/replay/contract_d.mjs, whose version
// gate ended at delta-1.x). The name gives them now (items.js standardGearFields); every other line keeps its rule.
const F138 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records[99];
const TAM = F138.commands[0].to;
const forge = (coin = 2000) => { const s = structuredClone(F138.state); s.entities.pc.sheet.gold = coin; s.turn += 1; return s; };
const W = (what, price_gold, said, more = {}) => ({ what, kind: 'goods', service: null, qty: 1, price_gold, said, effect: null, teaches: null, equipment: true, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said }, ...more });
const shown = (lineList, prose, s = forge()) => applyWorld(structuredClone(s), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAM, lines: lineList }] }, { msg: 700, prose });
const tamLine = (w) => Object.values(w.state.offers).filter((o) => o.status === 'open' && o.seller === TAM && !o.bid).at(-1)?.lines[0];
const standard = (base, quality) => gearOfferProfile(content, { what: `${quality} ${base}`, base, quality });
function buyIt(s, line) {
    const o = Object.values(s.offers).find((x) => x.lines.includes(line)) || Object.values(s.offers).find((x) => x.lines.some((l) => l.id === line.id && l.what === line.what));
    const quote = 'I buy it.';
    const g = guardCommands(quote, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [line.id], qty: null, quote }], guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 701, text: quote });
    return events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
}

test('GPT-P34-04 b19-warrior #112: a standard longsword the report gives without base and quality is the market\'s, at its price', () => {
    const prose = 'The smith lifted a plain blade from the rack. "This one\'s common, sound steel, 10 gold."';
    const bare = shown([W('common longsword', 10, "This one's common, sound steel, 10 gold")], prose);
    const full = shown([W('common longsword', 10, "This one's common, sound steel, 10 gold", { base: 'longsword', quality: 'common' })], prose);
    const [a, b] = [tamLine(bare), tamLine(full)];
    assert.ok(a && b, JSON.stringify(bare.rejected));
    // until GPT-P34-04: creative, 10 gold, its profile the same longsword values
    assert.equal(a.price_gold, 80);
    assert.deepEqual([a.what, a.base, a.quality, a.appearance], ['common F-Rank longsword', 'longsword', 'common', 'common longsword']);
    assert.deepEqual(a.profile, standard('longsword', 'common'));
    assert.deepEqual([b.price_gold, b.what, b.profile], [a.price_gold, a.what, a.profile], 'with and without the fields: one ware');
    assert.equal(a.evidence.reason, 'engine_price');
    // bought at the market price, never at the story's
    const s = structuredClone(bare.state);
    assert.deepEqual(buyIt(s, a), [-80]);
    // no quality word: the market's standard quality; a base given and the same name: the same ware
    for (const [what, more] of [['longsword', {}], ['a longsword', { base: 'longsword' }], ['common F-Rank longsword', {}]]) {
        const l = tamLine(shown([W(what, 10, '10 gold')], `"${what}, 10 gold."`));
        assert.deepEqual([l?.price_gold, l?.profile?.quality, l?.profile?.title], [80, 'common', 'longsword'], what);
    }
});

test('GPT-P34-04 counter-cases: a quality without base stays refused; named and creative gear keep the story\'s price; haggling moves no standard price', () => {
    // a quality given without a base: refused, as since .133 (tests/v4/d133_gear.test.js, unchanged)
    assert.deepEqual(shown([W('fine sword', 60, '60 gold', { quality: 'fine' })], '"Fine sword, 60 gold."').rejected.map((x) => x.rule), ['gear_offer']);
    // individually named gear and a longsword with words of its own: creative, at the price the story names
    for (const what of ['Wolfbite, a longsword', 'dwarven longsword with a wolf pommel']) {
        const l = tamLine(shown([W(what, 45, '45 gold')], `"${what}. 45 gold."`));
        assert.equal(l?.price_gold, 45, what);
        assert.deepEqual([l.profile.title, l.profile.quality], ['longsword', 'common'], what);
    }
    // creative gear without any base word of the market: its category's profile, the story's price (Arch-P4 (4))
    const sabre = tamLine(shown([W('wolf-hilt sabre', 40, '40 gold')], '"A wolf-hilt sabre, 40 gold."'));
    assert.equal(sabre.price_gold, 40);
    // a base given that its name does not carry: the line is read as given (base, no quality: creative), not renamed
    const odd = tamLine(shown([W('longsword', 30, '30 gold', { base: 'sabre' })], '"Longsword, 30 gold."'));
    assert.deepEqual([odd?.price_gold, odd?.profile?.title], [30, 'sabre']);
    // haggling: the smith drops to 60 for the standard longsword; the market price stands (no new balance)
    const first = shown([W('common longsword', 80, '80 gold')], '"Common longsword, 80 gold."');
    const again = shown([W('common longsword', 60, '60 gold, since it\'s you')], 'He sighed. "Fine – 60 gold, since it\'s you."', first.state);
    assert.equal(tamLine(again).price_gold, 80);
    // a creative piece haggled down: the new narrated price is its price (Arch-P4: values never by the price)
    const wolf = shown([W('Wolfbite, a longsword', 45, '45 gold')], '"Wolfbite, a longsword. 45 gold."');
    const cheaper = shown([W('Wolfbite, a longsword', 35, '35 gold, then')], 'He grunted. "35 gold, then."', wolf.state);
    assert.equal(tamLine(cheaper).price_gold, 35);
    assert.deepEqual(tamLine(cheaper).profile, tamLine(wolf).profile);
});

// ------------------------------------------------------------------------------------------------ GPT-P34-05
// A paid service is owed until a consequence of a reply gives it (trade.js claimsGiven). Until GPT-P34-05 one thing handed
// over gave every owed claim of its provider that shared a word with it: one dagger both of two paid daggers, a dagger
// sheath both, the first of two daggers on one line the whole line; an answer he paid for was never given at all.
const svcWorld = (s, deltas, prose, msg = 700) => applyWorld(structuredClone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose });
const SV = (what, price_gold, said, qty = 1) => ({ what, kind: 'service', service: 'other', qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
const NEWTHING = (seq, name, holder, qty = 1) => ({ seq, type: 'object.new', name, kind: 'item', qty, unit: null, holder });
const TOPC = (seq, name, qty = 1) => ({ seq, type: 'object.move', object: { new: name }, qty, to: 'pc' });
const givenOf = (w) => w.events.filter((e) => e.t === 'service.fulfilled').map((e) => e.d);
/** He asks (quote), Tam names the service at its price (prose), he accepts: the state with the claim owed. */
function paidTo(s, what, price, said, quote, qty = 1) {
    s = structuredClone(s); s.turn += 1; s.last = { ...(s.last || {}), input: quote };
    const w = svcWorld(s, [{ seq: 1, type: 'offer', seller: TAM, lines: [SV(what, price, said, qty)] }], `Tam nods. "${said}."`);
    const o = Object.values(w.state.offers).filter((x) => x.status === 'open' && x.seller === TAM && !x.bid).at(-1);
    assert.ok(o, `${what}: ${w.system.join(' ')}`);
    const t = structuredClone(w.state); t.turn += 1;
    const g = guardCommands(quote, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [o.lines[0].id], qty: null, quote }], guardContext(t, content, buildCatalog(t, content, { known: true, c: true })));
    resolveCommands(t, content, g.kept, (e) => applyEvent(t, e), { c: true, msg: 701, text: quote });
    assert.equal(t.services.at(-1)?.offer, o.id, 'the claim is booked under its offer line');
    return t;
}
const dagger = (s = forge(200)) => paidTo(s, 'forging a dagger with his crest', 6, '6 gold and I forge you a dagger with your crest', 'I pay you to forge the dagger.');
const later = (s) => { s = structuredClone(s); s.turn += 1; return s; };

test('GPT-P34-05 two identical made-to-measure works: one dagger handed over gives one claim; the next gives the other', () => {
    const s = paidTo(dagger(), 'forging a dagger with his crest', 6, '6 gold for another dagger with your crest', 'Forge me another dagger with my crest, I pay for another one.');
    const claims = paidServices(s, TAM);
    assert.equal(claims.length, 2);
    const one = svcWorld(later(s), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over the first crested dagger.');
    // until GPT-P34-05: both claims given by the one dagger
    assert.deepEqual(givenOf(one), [{ offer: claims[0].offer, line: claims[0].line.id }]);
    assert.deepEqual(paidServices(one.state, TAM).map((x) => x.offer), [claims[1].offer]);
    const two = svcWorld(later(one.state), [NEWTHING(1, 'second crested dagger', TAM), TOPC(2, 'second crested dagger')], 'Tam hands over the second one.', 702);
    assert.deepEqual(givenOf(two), [{ offer: claims[1].offer, line: claims[1].line.id }]);
    assert.equal(paidServices(two.state, TAM).length, 0);
    // two in one reply: both
    const both = svcWorld(later(s), [NEWTHING(1, 'crested dagger', TAM, 2), TOPC(2, 'crested dagger', 2)], 'Tam hands over both crested daggers.');
    assert.equal(givenOf(both).length, 2);
});

test('GPT-P34-05 a similar thing is not the work; a work of two pieces is given piece by piece; save and reload keep it', () => {
    // a dagger sheath is no dagger (its head word): nothing is given
    const s = dagger();
    const sheath = svcWorld(later(s), [NEWTHING(1, 'dagger sheath', TAM), TOPC(2, 'dagger sheath')], 'Tam hands over a plain dagger sheath he had lying about.');
    assert.deepEqual(givenOf(sheath), [], 'until GPT-P34-05: given by the shared word "dagger"');
    // a sheath of its own paid as well: the sheath gives that claim, the dagger stays owed
    const both = paidTo(s, 'making a sheath for the dagger', 2, '2 gold and I make a sheath for the dagger', 'Make me a sheath for it.');
    const w = svcWorld(later(both), [NEWTHING(1, 'dagger sheath', TAM), TOPC(2, 'dagger sheath')], 'Tam hands over the new dagger sheath.');
    assert.deepEqual(givenOf(w).map((x) => x.offer), [both.services.at(-1).offer]);
    assert.deepEqual(paidServices(w.state, TAM).map((x) => x.line.what), ['forging a dagger with his crest']);
    // two daggers on one line: the first is a part, the second the rest
    const pair = paidTo(forge(200), 'forging two daggers with his crest', 12, '12 gold for two daggers with your crest', 'I pay for the two daggers.', 2);
    assert.equal(pair.services.at(-1).units, 2);
    const first = svcWorld(later(pair), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over the first of the two crested daggers.');
    assert.deepEqual(givenOf(first), [{ offer: pair.services.at(-1).offer, line: pair.services.at(-1).line, units: 1 }], 'until GPT-P34-05: the whole line');
    assert.ok(first.system.some((x) => /^SERVICE GIVEN IN PART — forging two daggers with his crest \(Tam\): 1 of 2 given now \(handed over\)/.test(x)), first.system.join('\n'));
    assert.match(paidHereTexts(first.state, content).join('\n'), /forging two daggers with his crest, 12 gold to Tam .*still owed to him \(1 of 2 given\)/);
    const rest = svcWorld(later(first.state), [NEWTHING(1, 'second crested dagger', TAM), TOPC(2, 'second crested dagger')], 'Tam hands over the second dagger.', 702);
    assert.deepEqual(givenOf(rest), [{ offer: pair.services.at(-1).offer, line: pair.services.at(-1).line, units: 1 }]);
    assert.equal(rest.state.services.at(-1).fulfilled, true);
    assert.equal(paidServices(rest.state, TAM).length, 0);
    // save/reload and a revision: the same events folded onto the state before give the same claims
    const f = later(pair);
    for (const e of [...first.events]) applyEvent(f, structuredClone(e));
    assert.deepEqual(f.services, first.state.services);
});

test('GPT-P34-05 guidance, a told answer, an order again; the claim belongs to its provider', () => {
    // a paid answer: given by what Tam tells him, not by another's words or by an unrelated fact
    const info = paidTo(forge(200), 'telling him where the smugglers hide', 3, '3 gold and I tell you where the smugglers hide', 'I pay you to tell me.');
    const learn = (from, o) => ({ seq: 1, type: 'learn', from, who: 'pc', s: 'the smugglers', p: 'hide at', o, how: 'told' });
    const told = svcWorld(later(info), [learn(TAM, 'the old quarry')], 'Tam lowers his voice. "The smugglers hide at the old quarry."');
    assert.equal(givenOf(told).length, 1, 'until GPT-P34-05: never given');
    assert.ok(told.system.some((x) => /^SERVICE GIVEN — telling him where the smugglers hide \(Tam\): .*\(told\)/.test(x)));
    const other = svcWorld(later(info), [{ seq: 1, type: 'learn', from: TAM, who: 'pc', s: 'the weather', p: 'turns', o: 'cold tonight', how: 'told' }], 'Tam glances at the sky. "Cold tonight."');
    assert.deepEqual(givenOf(other), []);
    // guidance (as tests/v4/arch4_trade.test.js (5) builds the reply's move): taken to the place it names, the guide with
    // him – given; taken elsewhere, or without the guide – owed; two paid guidances to the same place, one way – one
    const guide = paidTo(forge(200), 'guiding him to the old mill', 5, '5 gold and I take you to the old mill', 'I hire you to guide me to the old mill.');
    const taken = (before, name, present = ['pc', TAM]) => {
        const after = structuredClone(before);
        after.places['loc.p5.there'] = { id: 'loc.p5.there', name, kind: 'site', parent: before.places[before.scene.at]?.parent ?? null };
        after.scene.at = 'loc.p5.there';
        after.scene.present = present;
        return claimsGiven(before, after, [{ t: 'scene.moved', d: { at: 'loc.p5.there' } }]);
    };
    assert.deepEqual(taken(guide, 'the old mill').map((x) => [x.what, x.how]), [['guiding him to the old mill', 'taken there']]);
    assert.deepEqual(taken(guide, 'the river ford'), [], 'part of the way');
    assert.deepEqual(taken(guide, 'the old mill', ['pc']), [], 'without the guide');
    const twice = paidTo(guide, 'guiding him to the old mill', 5, '5 gold and I take you to the old mill again', 'Guide me to the old mill again, another time.');
    assert.equal(taken(twice, 'the old mill').length, 1, 'until GPT-P34-05: both');
    // an order again after it was given: a new claim, and the next giving gives that one only
    const d1 = svcWorld(later(dagger()), [NEWTHING(1, 'crested dagger', TAM), TOPC(2, 'crested dagger')], 'Tam hands over the crested dagger.');
    assert.equal(paidServices(d1.state, TAM).length, 0);
    const again = paidTo(d1.state, 'forging a dagger with his crest', 6, '6 gold for another dagger with your crest', 'Forge me another dagger with my crest.');
    const d2 = svcWorld(later(again), [NEWTHING(1, 'new crested dagger', TAM), TOPC(2, 'new crested dagger')], 'Tam hands over the new crested dagger.', 704);
    assert.deepEqual(givenOf(d2).map((x) => x.offer), [again.services.at(-1).offer]);
    assert.equal(again.services.filter((x) => x.fulfilled).length, 1);
});

// ------------------------------------------------------------------------------------------------ GPT-P34-06
// Until GPT-P34-06 an answer without any line was a clean empty report whenever no step asked an answer line ("A reply
// that establishes nothing and asks no step: return nothing"): an empty, failed or cut-off model answer and a report of
// nothing were the same, and a new person the reply showed was simply lost. Now a report of nothing is its one line
// {"type":"nothing"} (extract.js NOTHING_LINE); an empty answer has no usable line – the one emergency retry (§13.7.4).
// An answer that leaves out an answer line a step asks, or that ran out at the token limit, was recorded as complete
// too (only dropped lines and the emergency retry marked one partial): no hint, no "Erneut übernehmen". §13.7.4 stays.
const gold6 = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const T6 = (id) => gold6.turns.find((t) => t.id === id);
const fill6 = (answer, expectedKeys = {}) => {
    const a = structuredClone(answer);
    for (const d of a.deltas || []) {
        const spec = content.deltaVocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) if (d[k] === undefined) d[k] = f.nullable ? null : k === 'count' ? 1 : d[k];
    }
    for (const [k, t] of Object.entries(expectedKeys)) if ((t === 'buy' || t === 'pay') && a.expected?.[k] && a.expected[k].taken_anyway === undefined) a.expected[k].taken_anyway = false;
    return a;
};
async function atHall() {
    const g = new Chat4(content, { listings: gold6.board_generator.listings });
    const w = content.classes.get('warrior');
    await g.player('Warrior');
    await g.player(w.skill_pool.slice(0, 2).map((id) => content.skills.get(id).name).join(' and '));
    for (const id of ['t1', 't2', 't3']) {
        const t = T6(id);
        await g.player(t.player, t.commands);
        await g.reply('The story goes on.', fill6(t.recovery, t.expected_keys));
    }
    return g;
}
/** The reply `prose` is read by an extractor that answers `answers` one call after the other ({content, finish_reason}). */
async function readBy(g, prose, answers) {
    g.chat.push({ mes: prose, is_user: false, is_system: false, extra: {} });
    const id = g.chat.length - 1;
    const p = processReplyAny(g.chat, id, content, {});
    const calls = [];
    const llm = async ({ purpose }) => { calls.push(purpose); const a = answers[Math.min(calls.length - 1, answers.length - 1)]; return typeof a === 'string' ? { content: a, finish_reason: 'stop' } : a; };
    const x = p.extract ? await runExtraction(g.chat, id, content, llm) : { changed: false };
    const r = rec(g.chat[id]);
    return { id, x, r, calls, hints: replyHints(r), panel: hintPanelLines(r).join('\n') };
}
const BED_LINE = '{"type":"offer","seller":"npc.guild_clerk","lines":[{"what":"bed in the Guild dormitory","kind":"service","service":"lodging","qty":1,"price_gold":4,"said":"4 gold","effect":null,"teaches":null,"equipment":null,"base":null,"quality":null,"phase":"firm","condition":null,"pricing":{"basis":"total","quote":"4 gold"}}]}';
const clerkOffer = (g) => Object.values(g.state().offers).find((o) => o.seller === 'npc.guild_clerk' && o.lines.some((l) => l.what === 'bed in the Guild dormitory'));
const BED_ASK = ["I'll take a bed if it's no more than 6 gold.", [{ seq: 1, type: 'buy', what: 'a bed for the night', from: null, qty: null, max_gold: 6, any_price: false, quote: "I'll take a bed if it's no more than 6 gold" }]];

test('GPT-P34-06 a report of nothing is its explicit line; an empty answer is none: an ordinary scene, a new person met, a desk-only step', async () => {
    const g = await atHall();
    await g.player('I look around the hall.', []);
    // the explicit report of nothing: complete, one call
    const plain = await readBy(g, 'The hall is quiet; a clerk sorts papers.', [NOTHING_LINE]);
    assert.deepEqual([plain.r.extraction.status, plain.r.extraction.partial, plain.calls], ['applied', undefined, ['extract']]);
    assert.deepEqual(plain.hints.filter((h) => h.kind === 'incomplete'), []);
    // an empty answer in the same scene: no report (until GPT-P34-06: applied as complete) – the one emergency retry
    await g.player('I look around once more.', []);
    const empty = await readBy(g, 'Still quiet.', ['', NOTHING_LINE]);
    assert.deepEqual([empty.calls, empty.r.extraction.status, empty.r.extraction.emergency, empty.r.extraction.recovery], [['extract', 'extract_emergency'], 'applied', true, 'empty']);
    // a new person in a conversation without a step of his: an empty answer loses her no longer – the emergency
    // contract (people, creatures, things, places) reads her
    await g.player('I greet the woman by the window.', []);
    const MAREN = '{"type":"person","ref":"Maren","id":null,"name":"Maren","role":"traveller","here":true,"home":null,"home_change":null,"armed":null,"individual_rank":null,"threat":false,"relevant":true,"unseen":false}';
    const met = await readBy(g, 'A grey-haired woman by the window nods back. "Maren," she says.', ['', MAREN]);
    assert.deepEqual([met.calls, met.r.extraction.status, met.r.extraction.partial], [['extract', 'extract_emergency'], 'applied', true]);
    assert.ok(Object.values(g.state().entities).some((e) => e.name === 'Maren'), 'until GPT-P34-06: the empty answer was the report');
    // reported at once: complete
    await g.player('I ask Maren where she is headed.', []);
    const told = await readBy(g, 'Maren shrugs. "North, to the coast."', [MAREN]);
    assert.deepEqual([told.r.extraction.status, told.r.extraction.partial, told.calls], ['applied', undefined, ['extract']]);
    // a step at the Guild desk asks only its optional answer line (handled_by): the report of nothing reads it as no
    // handler shown, nothing missing, readable; an empty text is no report there either (runtime.js read)
    const desk = parseExtraction(NOTHING_LINE, worldVocab(content.deltaVocab, g.state()), {}, { 1: 'desk' }, { state: g.state() });
    assert.deepEqual([desk.value.expected, desk.missing, desk.complete, readableAnswer(desk)], [{ 1: { handled_by: null } }, [], true, true]);
});

test('GPT-P34-06 an answer line a step asks that is left out, or an answer cut at the token limit, marks the takeover incomplete', async () => {
    // world lines, no answer line for his buy: applied as far as it goes, incomplete (until GPT-P34-06: complete)
    let g = await atHall();
    await g.player(...BED_ASK);
    const nol = await readBy(g, '"A bed? 4 gold," says the clerk.', [BED_LINE]);
    assert.deepEqual(nol.calls, ['extract'], 'no further call: the answer had a usable line');
    assert.equal(nol.r.extraction.status, 'applied');
    assert.deepEqual(nol.r.extraction.missing, ['1']);
    assert.equal(nol.r.extraction.partial, true);
    assert.ok(clerkOffer(g), 'the offer line is applied');
    assert.match(nol.panel, /WORLD TAKEOVER INCOMPLETE — the answer line for step 1 is missing/);
    // complete lines, but the call stopped at the token limit: what came may not be all
    g = await atHall();
    await g.player(...BED_ASK);
    const cut = await readBy(g, '"A bed? 4 gold," says the clerk.', [{ content: `${BED_LINE}\n{"type":"answer","step":"1","priced":true,"taken_anyway":false}`, finish_reason: 'length' }]);
    assert.deepEqual([cut.r.extraction.status, cut.r.extraction.partial, cut.r.extraction.cut], ['applied', true, true]);
    assert.ok(clerkOffer(g), 'its complete lines are applied');
    assert.match(cut.panel, /WORLD TAKEOVER INCOMPLETE — the report broke off at the length limit/);
    // counter: a way of his asks only an optional answer line (with, met; he arrives by default, Arch-Paket 3): the report
    // of nothing on a quiet walk is complete, no further call; the answer line left out of a way is no missing line
    g = await atHall();
    const town = g.state().places[g.state().scene.at].parent;
    await g.player('I walk into town.', [{ seq: 1, type: 'go', to: town, quote: 'I walk into town' }]);
    const walk = await readBy(g, 'He walks the last stretch into town.', [NOTHING_LINE]);
    assert.deepEqual([walk.calls, walk.r.extraction.status, walk.r.extraction.partial], [['extract'], 'applied', undefined]);
    assert.equal(g.state().scene.at, town, 'his arrival by default');
    assert.deepEqual(walk.hints.filter((h) => h.kind === 'incomplete'), []);
});

test('GPT-P34-06 an empty answer while a step asks one, a line broken off, a failed emergency retry (§13.7.4 unchanged)', async () => {
    // empty while his buy asks an answer: the one emergency retry (its contract: people, creatures, things, places, a halt,
    // the dead; no offer); it answers – applied as the emergency's, incomplete, nothing bought until "Erneut übernehmen"
    let g = await atHall();
    await g.player(...BED_ASK);
    const coin = g.state().entities.pc.sheet.gold;
    const saved = await readBy(g, '"A bed? 4 gold," says the clerk.', ['', `${BED_LINE}\n{"type":"answer","step":"1","priced":true,"taken_anyway":false}`]);
    assert.deepEqual(saved.calls, ['extract', 'extract_emergency']);
    assert.deepEqual([saved.r.extraction.status, saved.r.extraction.emergency, saved.r.extraction.recovery, saved.r.extraction.partial], ['applied', true, 'empty', true]);
    assert.equal(g.state().entities.pc.sheet.gold, coin);
    assert.match(saved.panel, /WORLD TAKEOVER INCOMPLETE/);
    // empty twice: failed, the standard results, incomplete
    g = await atHall();
    await g.player(...BED_ASK);
    const failed = await readBy(g, '"A bed? 4 gold," says the clerk.', ['', '']);
    assert.deepEqual(failed.calls, ['extract', 'extract_emergency']);
    assert.deepEqual([failed.r.extraction.status, failed.r.extraction.incomplete], ['failed', true]);
    assert.match(failed.panel, /WORLD TAKEOVER INCOMPLETE — no line of the report could be read/);
    // a line broken off inside it (the answer ends mid-object): dropped, the rest applied, incomplete
    g = await atHall();
    await g.player(...BED_ASK);
    const broke = await readBy(g, '"A bed? 4 gold," says the clerk.', [`${BED_LINE}\n{"type":"answer","step":"1","pri`]);
    assert.deepEqual([broke.r.extraction.status, broke.r.extraction.partial, broke.r.extraction.dropped], ['applied', true, 1]);
});

// ------------------------------------------------------------------------------------------------ GPT-P34-07
// Presence of known people and creatures, one rule on both paths. world.js: a creature line by the id of a known creature
// is its entrance (Arch-P3/4: the pursuit into the next room too); until GPT-P34-07 that held for an individual of any
// Dungeon level, so a ghoul left on level 2 came up to level 1 by a reply's line. unlisted.js: a party member waiting
// elsewhere was moved here by the planner's reading (here:true), while world.js admitPresence keeps them (GPT-P2-06); and
// one present beside another known candidate of the same role was taken without a question. SYNTHETIC answers.
const creatureLine = (s, id) => J({ type: 'creature', ref: 'it', id, species: s.entities[id].species, count: 1, desc: null, young: false, here: true, anchor: null, threat: true, armed: null, stronger: null, individual_rank: null, unseen: false, more: false, across: null });
async function catacombs() {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The ruined chapel; a stair goes down.' });
    await delve(g, 'First Burial Gallery');
    return g;
}

test('GPT-P34-07 Dungeon: one of level 1 pursuing him through its rooms comes in; one left on level 2 stays there when a reply on level 1 reports it', async () => {
    // case 2: the skeleton of the gallery follows him into the side crypt (the same level): it is here
    let g = await catacombs();
    let s = g.state();
    const foe = s.scene.present.find((x) => s.entities[x]?.kind === 'creature');
    const gallery = s.scene.at;
    await delve(g, 'Side Crypt', { parent: gallery, words: 'into the side crypt', text: '*I slip into the side crypt*', bring: false });
    await say(g, '*I hold my breath*');
    await g.reply('The skeleton from the gallery shambles in after him.', creatureLine(g.state(), foe));
    s = g.state();
    assert.notEqual(s.scene.at, gallery);
    assert.equal(floorAt(s, s.scene.at), s.entities[foe].slot.floor);
    assert.ok(s.scene.present.includes(foe), 'the pursuit within its level');
    // case 1: level 1 cleared, down to level 2, a ghoul met and left standing there, back up the stair
    g = await catacombs();
    await fightAll(g);
    for (let i = 0; i < 8 && !living(g).run.floors[1].cleared; i++) { await delve(g, `Part 1.${i + 1}`); await fightAll(g); }
    assert.ok(living(g).run.floors[1].cleared);
    const up = g.state().scene.at;
    await say(g, '*I go down the stair*', GO({ new: 'down the stair' }, 'I go down the stair'));
    const a = ahead(g);
    assert.equal(a.floor, 2);
    await g.reply('A ghoul turns in the ossuary.', { expected: { 1: { arrived: true, at: room('Lower Ossuary'), with: null } }, deltas: [slotDelta(a.slot)] });
    s = g.state();
    const ghoul = s.scene.present.find((x) => s.entities[x]?.kind === 'creature');
    assert.equal(s.entities[ghoul].slot.floor, 2);
    await say(g, '*I run back up the stair*', GO(up, 'I run back up the stair'));
    await g.reply('He runs back up to the hall.', { expected: { 1: { arrived: true, at: up, with: null } }, deltas: [] });
    assert.equal(floorAt(g.state(), g.state().scene.at), 1);
    await say(g, '*I listen*');
    const r = await g.reply('The ghoul from the ossuary claws its way up after him.', creatureLine(g.state(), ghoul));
    s = g.state();
    assert.ok(!s.scene.present.includes(ghoul), 'until GPT-P34-07: entered on level 1');
    assert.equal(floorAt(s, s.entities[ghoul].left.at), 2, 'it stands where he left it, on level 2');
    assert.ok(!s.encounter, 'no fight with it on level 1');
    assert.ok(!r.record.events.some((e) => e.t === 'scene.entered' && e.d.id === ghoul));
});

// a scene at the Guild hall of the quarry state (GPT-P34-03): Odo, a healer, is present; Brenna, a healer too, was last
// seen here; Tam waits for him at the camp
function hallOf({ brenna = 'loc.hall', odo = true } = {}) {
    const s = quarry();
    s.entities['npc.brenna'].at = brenna;
    if (odo) { s.entities['npc.odo'] = { id: 'npc.odo', kind: 'npc', name: 'Odo', descriptors: ['healer'], location: s.scene.location, at: 'loc.hall', status: 'alive' }; s.scene.present.push('npc.odo'); }
    s.entities['npc.tam'] = { id: 'npc.tam', kind: 'npc', name: 'Tam', descriptors: ['porter'], location: s.scene.location, at: 'loc.camp', status: 'alive' };
    s.party = { ...(s.party || {}), members: { 'npc.tam': { who: 'npc.tam', mode: 'wait', at: 'loc.camp' } } };
    return s;
}
const payTo = (to, name, here) => ({ seq: 1, type: 'pay', to, amount_gold: 2, for: null, money: null, recipient_quote: null, quote: `I pay ${name} 2 gold`, unlisted: { kind: 'person', name, here } });

test('GPT-P34-07 unlisted: a companion waiting elsewhere stays where he waits; one present beside another of the role is a question', () => {
    // case 3: Tam waits at the camp; the planner reads him here: not moved (here:true as here:false), as world.js keeps him
    let s = hallOf();
    for (const here of [true, false]) {
        const d = unlistedDecision(s, content, payTo('npc.tam', 'Tam', here), { recent: 'Tam set down the crates by the door.' });
        assert.equal(d.events, undefined, 'until GPT-P34-07: party.member at the hall, scene.entered');
        assert.match(d.result.line, /Tam is not here \(waits at Quarry Camp\)/);
    }
    // the world's line for him keeps him too (Arch-P4, GPT-P2-06): one rule
    s.last = { ...s.last, outcome: { ...(s.last?.outcome || {}), c: true } };
    let r = lines(s, J({ type: 'person', id: 'npc.tam', here: true }), 'Tam set down the crates by the door.', 91);
    assert.ok(!r.state.scene.present.includes('npc.tam'));
    assert.deepEqual([r.state.party.members['npc.tam'].mode, r.state.party.members['npc.tam'].at], ['wait', 'loc.camp']);
    // case 5: "the healer" with Odo present and Brenna last seen here: a question with both names, nothing chosen
    s = hallOf();
    let d = unlistedDecision(s, content, payTo({ new: 'the healer' }, 'the healer', true), { recent: 'The healer looked up.' });
    assert.equal(d.command, undefined, 'until GPT-P34-07: Odo, the one present, without a question');
    assert.match(d.result.line, /which one does he mean, (?:Odo or Brenna|Brenna or Odo)\?/);
    // counter: the one healer of this place, present: he is the one meant
    s = hallOf({ brenna: 'loc.camp' });
    d = unlistedDecision(s, content, payTo({ new: 'the healer' }, 'the healer', true), { recent: 'The healer looked up.' });
    assert.equal(d.command.to, 'npc.odo');
    // counter: by name the present one is meant, whoever else shares the role
    s = hallOf();
    assert.equal(unlistedDecision(s, content, payTo({ new: 'Odo' }, 'Odo', true), { recent: 'Odo looked up.' }).command.to, 'npc.odo');
});

test('GPT-P34-07 an ordinary return: one reported away whom the reply shows again is here, by the planner\'s reading and by the world\'s line', () => {
    // case 4: Brenna was reported at the mill; the last reply shows her at the hall again
    let s = hallOf({ odo: false });
    s.entities['npc.brenna'].away = { where: 'loc.mill', since: s.clock.minute };
    const d = unlistedDecision(s, content, payTo('npc.brenna', 'Brenna', true), { recent: 'Brenna came back in from the rain.' });
    assert.equal(d.command.to, 'npc.brenna');
    assert.deepEqual(d.events, [{ t: 'scene.entered', d: { id: 'npc.brenna', band: 'SHORT' } }]);
    assert.match(d.line, /^PRESENT — Brenna \(npc\.brenna\) is here, as the last reply shows; the reported absence is over\.$/);
    s.last = { ...s.last, outcome: { ...(s.last?.outcome || {}), c: true } };
    const r = lines(s, J({ type: 'person', id: 'npc.brenna', here: true }), 'Brenna came back in from the rain.', 91);
    assert.ok(r.state.scene.present.includes('npc.brenna'));
    assert.equal(r.state.entities['npc.brenna'].away, undefined);
});
