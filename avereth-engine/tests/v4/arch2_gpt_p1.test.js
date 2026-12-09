// Architekturtransformation Paket 2, GPT-Restkorrekturen aus dem Gegenreview von Paket 1 (GPT-P1-01 bis -03), geprüft
// an der Buchungsgrenze (resolveCommands nach dem Planer-Wächter) auf dem Originalzustand batch-20 #99 (wie
// tests/v4/arch1_offers.test.js) und an der Reparaturgrenze interpret.narrowConsent.
//   GPT-P1-01: eine Planner-Reparatur engt Preiswille und Wahl nur ein: keine höhere Grenze aus anderen Beträgen seiner
//              Nachricht, kein anderer Partner, keine andere Ware, Position oder Menge, kein neu hinzugefügter Handel;
//              eine erfundene Einschränkung des ungültigen ersten Plans bindet nichts (kein stiller Teilkauf).
//   GPT-P1-02: eine Empfängerbedingung seiner Worte bindet auch die institutionelle Gebühr (ohne recipient_quote, auf
//              dem direkten Annahmepfad, nur anwesendes Personal der Einrichtung, Mehrdeutigkeit fragt).
//   GPT-P1-03: ein bezahlter, noch geschuldeter Dienst bleibt Anspruch über Ortswechsel, Abwesenheit, spätere Begegnung,
//              Save/Reload und die Kappung der Dienstliste; nur ausdrücklich neu gewählt wird er wieder gekauft.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog } from '../../src/v4/catalog.js';
import { narrowConsent } from '../../src/v4/interpret.js';
import { paidServices } from '../../src/v4/trade.js';
import { tradeDraft } from '../../src/trade_input.js';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99];
const TAM = T50.commands[0].to;
const ODA = 'npc.arch2_oda';
// the drying shed with Tam and a second trader, Oda
const hall = (coin = 200) => {
    const s = clone(T50.state);
    s.entities.pc.sheet.gold = coin;
    s.entities[ODA] = { ...clone(s.entities[TAM]), id: ODA, name: 'Oda', known_name: 'Oda' };
    s.scene.present = [...s.scene.present, ODA];
    return s;
};
const next = (s) => { s.turn += 1; return s; };
const world = (s, deltas, prose, msg = 700) => applyWorld(clone(s), content, { scene: 'here', expected: {}, deltas }, { msg, prose });
const catalogOf = (s) => buildCatalog(s, content, { known: true, c: true });
function turn(s, message, commands, msg = 600) {
    const g = guardCommands(message, commands, guardContext(s, content, catalogOf(s)));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text: message });
    return { events, ctx, state: s };
}
const paid = (r) => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const L = (what, price_gold, said, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
const shop = () => {
    let s = next(hall());
    s = world(s, [{ seq: 1, type: 'offer', seller: TAM, lines: [L('carved bone flute', 7, '7 gold'), L('reed whistle', 12, '12 gold', 4)] }], 'Tam shows a flute for 7 gold and four reed whistles for 12 gold.').state;
    s = world(next(s), [{ seq: 1, type: 'offer', seller: ODA, lines: [L('carved bone flute', 12, '12 gold')] }], 'Oda holds up her own flute: 12 gold.', 701).state;
    const of = (who) => Object.values(s.offers).find((o) => o.status === 'open' && o.seller === who && !o.bid);
    return { s, tam: of(TAM), oda: of(ODA) };
};
const answer = (commands) => JSON.stringify({ commands });
const ev = (quote) => ({ basis: 'total', quote });
// the repaired plan as the runtime takes it (narrowConsent with the planner's catalog), then booked
const repaired = (s, message, first, repair) => turn(next(clone(s)), message, narrowConsent(repair, answer(first), message, catalogOf(s)));

test('GPT-P1-01 (1) mehrere Beträge: die Reparatur übernimmt keine höhere Grenze aus anderer Münze seiner Nachricht', () => {
    const { s, tam } = shop();
    const message = 'I buy the flute for at most 5 gold, and I pay Tam 20 gold for the map';
    const buy = { seq: 1, type: 'buy', what: 'carved bone flute', from: TAM, qty: null, max_gold: 5, any_price: false, price_evidence: ev('at most 5 gold'), quote: 'I buy the flute for at most 5 gold' };
    const pay = { seq: 2, type: 'pay', to: TAM, amount_gold: 20, for: 'the map', money: { quote: '20 gold' }, recipient_quote: null, quote: 'I pay Tam 20 gold for the map' };
    const r = repaired(s, message, [buy, pay], [{ ...buy, max_gold: 20, price_evidence: ev('20 gold') }, pay]);
    assert.equal(r.ctx.resolutions[0].status === 'resolved' && r.events.some((e) => e.t === 'transaction.completed' && e.d.offer === tam.id), false, 'the flute (7) is above his limit of 5');
    assert.deepEqual(narrowConsent([{ ...buy, max_gold: 20, price_evidence: ev('20 gold') }], answer([buy, pay]), message)[0].max_gold, 5);
    // a misread number of the first answer is corrected to what the same words say (b17-warrior#269), and a lower limit stands
    assert.equal(narrowConsent([{ ...buy, max_gold: 5 }], answer([{ ...buy, max_gold: 2 }]), message)[0].max_gold, 5);
    assert.equal(narrowConsent([{ ...buy, max_gold: 4, price_evidence: ev('4') }], answer([buy]), message)[0].max_gold, 4);
});

test('GPT-P1-01 (2) anderer Partner, andere Ware, Position oder Menge: Rückfrage, keine Buchung, kein stiller Teilkauf', () => {
    const { s, tam, oda } = shop();
    const flute = tam.lines.find((l) => /flute/.test(l.what)), whistle = tam.lines.find((l) => /whistle/.test(l.what));
    const accept = (msg, more = {}) => ({ seq: 1, type: 'offer.accept', offer: tam.id, lines: [flute.id], qty: null, agreed_gold: null, price_evidence: null, quote: msg, ...more });
    // another seller of the same goods (Oda's dearer flute)
    let m = 'I buy the flute from Tam';
    let r = repaired(s, m, [accept(m)], [{ ...accept(m), offer: oda.id, lines: [oda.lines[0].id] }]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].status, r.ctx.resolutions[0].reason], [[], 'clarify', 'choice unclear']);
    // other goods of the same seller
    m = 'I buy the flute';
    const buy = { seq: 1, type: 'buy', what: 'carved bone flute', from: TAM, qty: null, max_gold: null, any_price: false, price_evidence: null, quote: m };
    r = repaired(s, m, [buy], [{ ...buy, what: 'reed whistle' }]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].reason], [[], 'choice unclear']);
    // the first reading's positions are not cut down to a part of his purchase, nor widened
    m = 'I take the flute and a whistle';
    r = repaired(s, m, [accept(m)], [accept(m, { lines: [flute.id, whistle.id] })]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].reason], [[], 'choice unclear']);
    r = repaired(s, m, [accept(m, { lines: [flute.id, whistle.id] })], [accept(m)]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].reason], [[], 'choice unclear']);
    // nor its units
    m = 'I take two whistles';
    const two = accept(m, { lines: [whistle.id], qty: 2 });
    r = repaired(s, m, [{ ...two, qty: 1 }], [two]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].reason], [[], 'choice unclear']);
    r = repaired(s, m, [two], [{ ...two, qty: 3 }]);
    assert.deepEqual([paid(r), r.ctx.resolutions[0].reason], [[], 'choice unclear']);
    // the repair that repeats his first reading buys it, once
    r = repaired(s, m, [two], [two]);
    assert.deepEqual(paid(r), [-6]);
});

test('GPT-P1-01 (3) ein von der Reparatur neu hinzugefügter Handel bucht nichts; eine nur dort genannte Grenze anderer Münze auch nicht', () => {
    const { s, tam } = shop();
    let m = 'I look over the flute, and I pay Tam 20 gold for the map';
    const look = { seq: 1, type: 'other', what: 'looks over the flute', quote: 'I look over the flute' };
    const pay = { seq: 2, type: 'pay', to: TAM, amount_gold: 20, for: 'the map', money: { quote: '20 gold' }, recipient_quote: null, quote: 'I pay Tam 20 gold for the map' };
    const buy = { seq: 1, type: 'buy', what: 'carved bone flute', from: TAM, qty: null, max_gold: null, any_price: false, price_evidence: null, quote: 'I look over the flute' };
    let r = repaired(s, m, [look, pay], [buy, pay]);
    assert.ok(!r.events.some((e) => e.t === 'transaction.completed' && e.d.offer === tam.id), 'no flute bought');
    assert.equal(r.ctx.resolutions.find((x) => x.seq === 1).reason, 'choice unclear');
    // a price the first answer did not set stands in the repair only where his words of this step carry it
    m = 'I want the flute, and I pay Tam 20 gold for the map';
    const want = { ...buy, quote: 'I want the flute' };
    assert.equal(narrowConsent([{ ...want, max_gold: 20, price_evidence: ev('20 gold') }], answer([want, pay]), m)[0].unclear, 'a price his first reading did not set');
    m = 'I want the flute for 9 gold at most';
    const own = { ...buy, quote: m };
    assert.equal(narrowConsent([{ ...own, max_gold: 9, price_evidence: ev('9 gold at most') }], answer([own]), m)[0].unclear, undefined);
});

test('GPT-P1-01 (4) ungültige erste Antwort: eine erfundene Einschränkung bindet nichts; unlesbare erste Antwort ist ein erster Plan', () => {
    const { s, tam } = shop();
    const m = 'I buy the flute from Tam';
    const accept = { seq: 1, type: 'offer.accept', offer: tam.id, lines: [tam.lines[0].id], qty: null, agreed_gold: null, price_evidence: null, quote: m };
    // the first answer named an offer and a seller the catalog does not hold: the repair's valid ones stand
    let r = repaired(s, m, [{ ...accept, offer: 'offer.invented' }], [accept]);
    assert.deepEqual(paid(r), [-7]);
    const buy = { seq: 1, type: 'buy', what: 'carved bone flute', from: 'npc.invented', qty: null, max_gold: null, any_price: false, price_evidence: null, quote: m };
    r = repaired(s, m, [buy], [{ ...buy, from: TAM }]);
    assert.deepEqual(paid(r), [-7]);
    // an unreadable first answer holds nothing: the repaired plan is the first plan and books exactly as a first plan
    // does (the checks of every plan: his words, evidence, payee, funds)
    const said = 'I pay Tam for the flute';
    const guessed = [{ seq: 1, type: 'pay', to: TAM, amount_gold: 9, for: 'the flute', money: { quote: '9 gold' }, recipient_quote: null, quote: said }];
    assert.equal(narrowConsent(guessed, 'not json', said, catalogOf(s)), guessed);
    const asFirst = turn(next(clone(s)), said, guessed), asRepair = turn(next(clone(s)), said, narrowConsent(guessed, 'not json', said, catalogOf(s)));
    assert.deepEqual([paid(asRepair), asRepair.ctx.resolutions], [paid(asFirst), asFirst.ctx.resolutions]);
    assert.ok(!paid(asRepair).includes(-9), 'money his words do not name is paid by no plan');
});

// ------------------------------------------------------------------------------------------------ GPT-P1-02
// The Guild's fee with a recipient he chose (Fachplan §13.2.2 b, ENT-413), on the original K0-24042 before E4: Alaric
// at the Glassmere Guild hall, the one clerk at the desk (whom the engine knows as "the guard"). The plain fee stays
// institutional; a recipient he names binds also without recipient_quote, must be here, of the desk and one person,
// on the pay path and on the acceptance of the fee offer alike.
import { foldChat } from '../../src/host.js';
import { membership } from '../../src/v4/domain.js';
import { recording } from '../../tools/gold/convert.mjs';
const K0 = (() => {
    const d = recording(JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../corpus/target/originals/K0-24042.json.gz', import.meta.url)))));
    const chat = d.chat.filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    return foldChat(chat.slice(0, users[3])).state;
})();
const CLERK = 'npc.glassmere_guild_clerk';
const desk = (more = {}) => {
    const s = clone(K0);
    for (const [id, e] of Object.entries(more)) { s.entities[id] = { id, kind: 'npc', status: 'alive', location: s.scene.at, ...e }; s.scene.present.push(id); }
    return s;
};
const REGISTER = { seq: 1, type: 'guild.register', quote: 'I register with the Guild' };
const fee = (quote, more = {}) => ({ seq: 2, type: 'pay', to: CLERK, amount_gold: 20, for: 'Guild registration', money: { quote: '20 gold' }, recipient_quote: null, quote, ...more });
const registered = (s, message, commands) => { const r = turn(next(s), message, commands); return { member: !!membership(r.state), paid: paid(r), r }; };

test('GPT-P1-01 (5) dieselben Worte als anderer Zahlungsschritt (A0-24049 E25): kein neuer Handel, die Grenze seiner Worte bleibt', () => {
    // Original A0-24049 E25: the first answer accepts an offer that is not there; the repair pays the stall woman for the
    // same words. Until the cross reading the candidate of GPT-P1-01 asked "which trade?" instead of the story turn
    const message = '"6 gold for the two fish stews, as you say." I count 6 gold into her palm and give Petch his bowl.';
    const catalog = { present: [{ id: 'npc.stall_woman' }, { id: 'npc.pickpocket_boy' }], objects: [], offers: [] };
    const first = [{ seq: 1, type: 'offer.accept', offer: 'offer.t46.2', lines: ['l1'], qty: null, party_words: null, agreed_gold: 6, price_evidence: ev('6 gold for the two fish stews, as you say'), quote: '6 gold for the two fish stews, as you say.' }];
    const pay = (amount, quote = '6 gold') => ({ seq: 1, type: 'pay', to: 'npc.stall_woman', amount_gold: amount, for: 'two bowls of fish stew', money: { quote }, recipient_quote: null, quote: '6 gold for the two fish stews, as you say.' });
    const [same] = narrowConsent([pay(6)], answer(first), message, catalog);
    assert.equal(same.unclear, undefined, 'the same words, another step: no new trade');
    assert.equal(same.amount_gold, 6);
    // the repair may not raise what his words agreed to
    const [more] = narrowConsent([pay(9, 'I count 6 gold')], answer(first), message, catalog);
    assert.equal(more.amount_gold, 6);
    // a payment for other words of his is still a trade his first reading did not have
    const [other] = narrowConsent([{ ...pay(6), quote: 'give Petch his bowl' }], answer(first), message, catalog);
    assert.match(other.unclear, /did not have/);
    // a limit read as an acceptance takes the stored offer only within it
    const buy = [{ seq: 1, type: 'buy', what: 'two fish stews', from: 'npc.stall_woman', qty: null, max_gold: 6, any_price: false, price_evidence: ev('6 gold for the two fish stews'), quote: '6 gold for the two fish stews, as you say.' }];
    const [acc] = narrowConsent([{ ...first[0], offer: 'offer.real', agreed_gold: null, price_evidence: null }], answer(buy), message, { ...catalog, offers: [{ id: 'offer.real' }] });
    assert.deepEqual([acc.unclear, acc.max_gold], [undefined, 6]);
});

test('GPT-P1-02 (1) eine Empfängerbedingung seiner Worte bindet auch ohne recipient_quote; die einfache Gebühr bleibt institutionell', () => {
    let m = 'I register with the Guild and pay the 20 gold fee only to the guildmaster himself';
    let x = registered(desk(), m, [REGISTER, fee('pay the 20 gold fee only to the guildmaster himself')]);
    assert.deepEqual([x.member, x.paid], [false, []], 'the guildmaster is not here');
    m = 'I register with the Guild and pay 20 gold to the clerk\'s assistant';
    x = registered(desk(), m, [REGISTER, fee('pay 20 gold to the clerk\'s assistant')]);
    assert.deepEqual([x.member, x.paid], [false, []], 'someone of the clerk is not the desk');
    // no recipient of his: the fee is the Guild's, whoever takes the coin
    m = 'I register with the Guild and pay the 20 gold fee';
    x = registered(desk(), m, [REGISTER, fee('pay the 20 gold fee')]);
    assert.deepEqual([x.member, x.paid], [true, [-20]]);
    m = 'I register with the Guild and pay the clerk 20 gold';
    x = registered(desk(), m, [REGISTER, fee('pay the clerk 20 gold')]);
    assert.deepEqual([x.member, x.paid], [true, [-20]]);
});

test('GPT-P1-02 (2) eine genannte Person nimmt die Gebühr nur anwesend und als Personal der Einrichtung; Mehrdeutigkeit fragt', () => {
    const tam = { 'npc.arch2_tam': { name: 'Tam', known_name: 'Tam', descriptors: ['wiry trader with a pack of pelts'] } };
    let m = 'I register with the Guild and pay Tam 20 gold';
    let x = registered(desk(tam), m, [REGISTER, fee('pay Tam 20 gold', { to: 'npc.arch2_tam', recipient_quote: 'Tam' })]);
    assert.deepEqual([x.member, x.paid], [false, []], 'a trader in the hall takes no Guild fee');
    x = registered(desk(tam), m, [REGISTER, fee('pay Tam 20 gold', { to: 'npc.arch2_tam' })]);
    assert.deepEqual([x.member, x.paid], [false, []], 'also without recipient_quote');
    // the clerk by name: a person of the desk
    const mara = { 'npc.arch2_mara': { name: 'Mara', known_name: 'Mara', descriptors: ['Guild registrar with a ledger'] } };
    m = 'I register with the Guild and pay Mara 20 gold';
    x = registered(desk(mara), m, [REGISTER, fee('pay Mara 20 gold', { to: 'npc.arch2_mara', recipient_quote: 'Mara' })]);
    assert.deepEqual([x.member, x.paid], [true, [-20]]);
    // a name two present people answer to is no one person
    const twins = { 'npc.arch2_tam': tam['npc.arch2_tam'], 'npc.arch2_tam2': { name: 'Tam', known_name: 'Tam', descriptors: ['Guild clerk'] } };
    x = registered(desk(twins), m = 'I register with the Guild and pay Tam 20 gold', [REGISTER, fee('pay Tam 20 gold', { to: 'npc.arch2_tam2', recipient_quote: 'Tam' })]);
    assert.deepEqual([x.member, x.paid], [false, []]);
});

test('GPT-P1-02 (3) der direkte Annahmepfad der Gebühr bindet seinen Empfänger wie die Zahlung', () => {
    const accept = (quote, more = {}) => ({ seq: 2, type: 'offer.accept', offer: 'offer.registration', lines: null, qty: null, agreed_gold: null, price_evidence: null, party_words: null, quote, ...more });
    let m = 'I register with the Guild and hand the 20 gold fee to the clerk\'s assistant';
    let x = registered(desk(), m, [REGISTER, accept('hand the 20 gold fee to the clerk\'s assistant')]);
    assert.deepEqual([x.member, x.paid], [false, []]);
    x = registered(desk(), m, [REGISTER, accept('hand the 20 gold fee to the clerk\'s assistant', { party_words: 'the clerk\'s assistant' })]);
    assert.deepEqual([x.member, x.paid], [false, []]);
    // the desk is the Guild: "the clerk" as his party words accepts its fee, as on the pay path
    m = 'I register with the Guild and accept the clerk\'s terms, paying the fee';
    x = registered(desk(), m, [REGISTER, accept('accept the clerk\'s terms, paying the fee', { party_words: 'the clerk' })]);
    assert.deepEqual([x.member, x.paid], [true, [-20]]);
    x = registered(desk(), m = 'I register with the Guild and pay the fee', [REGISTER, accept('pay the fee')]);
    assert.deepEqual([x.member, x.paid], [true, [-20]]);
});

// ------------------------------------------------------------------------------------------------ GPT-P1-03
// one campaign as its events: every step applies its events to the state and keeps them, so that the same history can be
// folded again (save and reload: the state is its events) or without one of its turns (a revision)
const S = (what, price_gold, said, service = 'other') => ({ ...L(what, price_gold, said), kind: 'service', service });
const GUIDE = 'guiding him to the old mill';
const guideLine = () => S(GUIDE, 5, '5 gold and I take you to the old mill');
function story() {
    const base = next(hall());
    const log = [];
    const keep = (r) => { log.push(...r.events); return r; };
    let s = clone(base);
    const step = {
        get s() { return s; }, base, log,
        events(list) { for (const e of list) { applyEvent(s, e); log.push(e); } },
        // a turn begins with his input (the event the runtime writes; the reply's world reads his words from it)
        tick(input = '') { step.events([{ t: 'turn.begun', d: { turn: s.turn + 1, input } }]); },
        offer(lines, prose, who = TAM) { step.tick(); const r = keep(world(s, [{ seq: 1, type: 'offer', seller: who, lines }], prose)); s = r.state; return r; },
        // the reply to his input of this turn
        reply(lines, prose, who = TAM) { const r = keep(world(s, [{ seq: 1, type: 'offer', seller: who, lines }], prose)); s = r.state; return r; },
        act(message, commands) { step.tick(message); return keep(turn(s, message, commands)); },
        hud(o, rows) {
            const d = tradeDraft(s, content, { kind: 'trade.accept', party: o.seller, offer: o.id, rows });
            if (!d.ok) return { draft: d, events: [] };
            step.tick(d.label);
            return { draft: d, ...keep(turn(s, d.label, [{ seq: 1, type: 'offer.accept', offer: o.id, lines: rows.map((r) => r.id), qty: null, quote: d.label, hudTrade: d.selection }])) };
        },
        // he leaves Tam's shed and Tam, five hours pass, and he meets Tam (and Oda) again somewhere else: the cleft itself
        apart() {
            const shed = s.scene.at;
            step.tick('I go to the porters\' hall and wait there.');
            step.events([{ t: 'scene.moved', d: { at: 'loc.academy_cleft.porters_hall', reset_present: true } }, { t: 'time.advanced', d: { minutes: 300 } }]);
            step.tick('I walk out into the cleft.');
            const here = s.places[shed].parent;
            step.events([{ t: 'scene.moved', d: { at: here, reset_present: true } }, ...[TAM, ODA].flatMap((id) => [{ t: 'scene.entered', d: { id } }, { t: 'entity.updated', d: { id, set: { at: here } } }])]);
        },
    };
    return step;
}
const open = (s, who = TAM) => Object.values(s.offers).filter((o) => o.status === 'open' && o.seller === who && !o.bid);
const guideOpen = (s) => open(s).some((o) => o.lines.some((l) => l.what === GUIDE));
const refold = (base, events) => { const s = clone(base); for (const e of events) applyEvent(s, e); return s; };
const pays = (r) => (r.events || []).filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const payFor = (what, quote) => ({ seq: 1, type: 'pay', to: TAM, amount_gold: 5, for: what, money: { quote: 'the 5 gold' }, recipient_quote: null, quote });
const buyIt = (what, quote) => ({ seq: 1, type: 'buy', what, from: TAM, qty: null, max_gold: null, any_price: false, price_evidence: null, quote });
function guideBought() {
    const st = story();
    const w = st.offer([guideLine()], 'Tam shoulders his coat. "5 gold and I take you to the old mill."');
    const o = open(st.s).at(-1);
    st.cut = st.log.length;
    assert.deepEqual(pays(st.act('I hire you to guide me to the old mill.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'I hire you to guide me to the old mill.' }])), [-5]);
    return { st, w, o };
}

test('GPT-P1-03 (1) Führung nach Ortswechsel und späterer Begegnung: der Anspruch bleibt, nichts wird noch einmal abgebucht', () => {
    const { st } = guideBought();
    st.apart();
    assert.notEqual(st.s.scene.at, 'loc.academy_cleft.tams_drying_shed');
    const [claim] = paidServices(st.s, TAM);
    assert.ok(claim && claim.line.what === GUIDE && claim.earlier, 'until Paket 2 the claim ended with the encounter');
    // the narrator has Tam repeat his old terms: no new offer, no consent
    const told = st.offer([guideLine()], 'Tam grins. "5 gold and I take you to the old mill, as I said."');
    assert.equal(guideOpen(st.s), false, 'an old offer told again is no new one');
    assert.ok(told.system.some((x) => /^PAID ALREADY — guiding him to the old mill: paid to .* on an earlier meeting/.test(x)));
    // paying or buying it again by his words books nothing
    let r = st.act('I hand Tam the 5 gold for guiding me to the old mill.', [payFor(GUIDE, 'I hand Tam the 5 gold for guiding me to the old mill.')]);
    assert.deepEqual([pays(r), r.ctx.resolutions[0].reason], [[], 'paid already']);
    r = st.act('Guiding me to the old mill, I pay you for it.', [buyIt('guiding me to the old mill', 'Guiding me to the old mill, I pay you for it.')]);
    assert.deepEqual([pays(r), r.ctx.resolutions[0].reason], [[], 'paid already']);
    assert.equal(st.s.entities.pc.sheet.gold, 195);
});

test('GPT-P1-03 (2) Save/Reload, Revision und Kappung: der Anspruch ist Ereignisgeschichte; zehn spätere Dienste verdrängen ihn nicht', () => {
    const { st } = guideBought();
    st.apart();
    // eleven meals and beds later (none of them a lasting claim)
    for (let i = 0; i < 11; i++) st.events([{ t: 'service.granted', d: { service: i % 2 ? 'meal' : 'lodging', what: 'stew', by: ODA, at: st.s.scene.at, turn: st.s.turn } }]);
    assert.equal(st.s.services.length, 11, 'the ten last and the owed claim');
    assert.deepEqual(paidServices(st.s, TAM).map((x) => x.line.what), [GUIDE], 'until Paket 2 the cap of ten dropped it');
    // save and reload: the same history folds to the same claim
    const reloaded = refold(st.base, JSON.parse(JSON.stringify(st.log)));
    assert.deepEqual(reloaded.services, st.s.services);
    assert.deepEqual(paidServices(reloaded, TAM).map((x) => [x.line.what, x.earlier]), [[GUIDE, true]]);
    // a revision of the purchase turn (swipe or edit: the history up to it, then his new input): no claim, the guide
    // is bought by the revised turn as by the first
    const revised = refold(st.base, st.log.slice(0, st.cut));
    assert.deepEqual(paidServices(revised, TAM), []);
    const o = open(revised).find((x) => x.lines.some((l) => l.what === GUIDE));
    applyEvent(revised, { t: 'turn.begun', d: { turn: revised.turn + 1, input: 'I hire you to guide me to the old mill.' } });
    const again = turn(revised, 'I hire you to guide me to the old mill.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: ['l1'], qty: null, quote: 'I hire you to guide me to the old mill.' }]);
    assert.deepEqual(pays(again), [-5]);
});

test('GPT-P1-03 (3) ausdrücklich neu gewählt bleibt derselbe Dienst kaufbar: Freitext, Angebot auf seine Bitte und HUD', () => {
    const { st } = guideBought();
    st.apart();
    // his words ask for another one: a purchase of it opens, the reported line is a new position (marked anew)
    const ask = 'Another trip to the old mill tomorrow, Tam: guide me there again.';
    const r = st.act(ask, [buyIt('another guided trip to the old mill', ask)]);
    assert.notEqual(r.ctx.resolutions[0].reason, 'paid already');
    const w = st.reply([guideLine()], 'Tam nods. "Again? 5 gold and I take you to the old mill."');
    const line = open(st.s).flatMap((o) => o.lines.map((l) => ({ o, l }))).find((x) => x.l.what === GUIDE);
    assert.ok(line && line.l.anew === true, w.system.join(' | '));
    const panel = st.hud(line.o, [{ id: line.l.id, units: 1 }]);
    assert.ok(panel.draft.ok, panel.draft.reason);
    assert.deepEqual(pays(panel), [-5], 'the second trip is his new choice');
    assert.deepEqual(paidServices(st.s, TAM).map((x) => x.line.what), [GUIDE, GUIDE], 'two trips owed');
    // a different service of his stays a purchase as before
    st.offer([S('mending his cloak', 3, '3 gold and I mend that cloak')], 'Tam eyes his cloak. "3 gold and I mend that cloak."');
    const mend = open(st.s).flatMap((o) => o.lines.map((l) => ({ o, l }))).find((x) => x.l.what === 'mending his cloak');
    assert.deepEqual(pays(st.act('Mend it.', [{ seq: 1, type: 'offer.accept', offer: mend.o.id, lines: [mend.l.id], qty: null, quote: 'Mend it.' }])), [-3]);
    assert.equal(paidServices(st.s, TAM).length, 3, 'several claims side by side');
});

test('GPT-P1-03 (4) gemeinsame Buchungsgrenze: eine ältere Position desselben Dienstes bucht weder per HUD noch per Freitext, auch nicht im Kombikauf', () => {
    const { st } = guideBought();
    st.apart();
    // a standing offer from before Paket 2 (the guide offered again in the later encounter, recorded without `anew`)
    st.events([{ t: 'offer.created', d: { offer: { id: 'offer.arch2_stale', seller: TAM, at: st.s.scene.at, status: 'open', canon: false, turn: st.s.turn, lines: [
        { id: 'l1', what: GUIDE, kind: 'service', service: 'other', qty: 1, price_gold: 5 },
        { id: 'l2', what: 'hooded lantern', kind: 'goods', service: null, qty: 1, price_gold: 4, equipment: false, profile: null }] } } }]);
    const stale = st.s.offers['offer.arch2_stale'];
    let r = st.hud(stale, [{ id: 'l1', units: 1 }, { id: 'l2', units: 1 }]);
    assert.ok(r.draft.ok, r.draft.reason);
    assert.deepEqual([pays(r), r.ctx.resolutions[0].status], [[], 'clarify'], 'until Paket 2 the guide was paid twice');
    r = st.act('Yes, take me to the old mill.', [{ seq: 1, type: 'offer.accept', offer: stale.id, lines: ['l1'], qty: null, quote: 'Yes, take me to the old mill.' }]);
    assert.deepEqual([pays(r), r.ctx.resolutions[0].status], [[], 'clarify']);
    // the lantern alone is bought
    r = st.hud(st.s.offers['offer.arch2_stale'], [{ id: 'l2', units: 1 }]);
    assert.deepEqual(pays(r), [-4]);
    // another person's guide is another service
    st.offer([guideLine()], 'Oda: "5 gold and I take you to the old mill, cheaper than Tam."', ODA);
    const oda = open(st.s, ODA).flatMap((o) => o.lines.map((l) => ({ o, l }))).find((x) => x.l.what === GUIDE);
    assert.ok(oda && !oda.l.anew);
    assert.deepEqual(pays(st.act('Then you guide me, Oda.', [{ seq: 1, type: 'offer.accept', offer: oda.o.id, lines: [oda.l.id], qty: null, quote: 'Then you guide me, Oda.' }])), [-5]);
});

test('GPT-P1-03 (5) eigene Regeln bleiben: Mahlzeit, Bett und Behandlung früherer Begegnungen sind kein Dauer-Anspruch', () => {
    const st = story();
    st.events([
        { t: 'service.granted', d: { service: 'meal', what: 'bowl of stew', by: TAM, at: st.s.scene.at, turn: st.s.turn, offer: 'o.m', line: 'l1' } },
        { t: 'service.granted', d: { service: 'healing', what: 'dressing his cut', by: TAM, at: st.s.scene.at, turn: st.s.turn, offer: 'o.h', line: 'l1' } },
        { t: 'offer.created', d: { offer: { id: 'o.m', seller: TAM, at: st.s.scene.at, status: 'open', canon: false, turn: st.s.turn, lines: [{ id: 'l1', what: 'bowl of stew', kind: 'service', service: 'meal', qty: 1, price_gold: 2 }] } } },
        { t: 'offer.created', d: { offer: { id: 'o.h', seller: TAM, at: st.s.scene.at, status: 'open', canon: false, turn: st.s.turn, lines: [{ id: 'l1', what: 'dressing his cut', kind: 'service', service: 'healing', qty: 1, price_gold: 3 }] } } }]);
    st.apart();
    assert.deepEqual(paidServices(st.s, TAM), [], 'a meal is served like goods, a treatment is the engine\'s in its turn');
});
