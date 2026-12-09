// Architekturtransformation Pakete 3/4, GPT-Restkorrekturen aus dem Gegenreview von Paket 2 (GPT-P2-01 bis -03),
// geprüft an der Reparaturgrenze interpret.narrowConsent und an der Buchungsgrenze (resolveCommands nach dem
// Planer-Wächter) auf denselben Originalzuständen wie tests/v4/arch2_gpt_p1.test.js.
//   GPT-P2-01: die Reparatur ändert die gewählte Ware nicht (ein gemeinsames Wort ist keine gleiche Ware), vervielfacht
//              keine ursprüngliche Zustimmung (eins zu eins) und lässt keine Empfängerbedingung fallen.
//   GPT-P2-02: eine ausdrücklich eingeschränkte Empfängerbezeichnung ("the senior clerk") bindet auch die
//              institutionelle Gebühr; der allgemeine Rollenregex nimmt sie nicht stellvertretend an.
//   GPT-P2-03: der Kauf übergibt Angebot und Position unmittelbar im service.granted; gleichartige Dienste, Teilmengen
//              und kombinierte Käufe bleiben eindeutige, dauerhafte Ansprüche.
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
import { foldChat } from '../../src/host.js';
import { membership } from '../../src/v4/domain.js';
import { recording } from '../../tools/gold/convert.mjs';

const content = await loadProductContent();
const clone = structuredClone;
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const T50 = R[99];
const TAM = T50.commands[0].to;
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
const answer = (commands) => JSON.stringify({ commands });
const ev = (quote) => ({ basis: 'total', quote });

// ------------------------------------------------------------------------------------------------ GPT-P2-01
const SMITH = 'npc.arch3_smith';
const buy = (what, quote, more = {}) => ({ seq: 1, type: 'buy', what, from: SMITH, qty: null, max_gold: null, any_price: false, price_evidence: null, quote, ...more });

test('GPT-P2-01 (1) ein gemeinsames Wort ist keine gleiche Ware: iron sword wird nicht zu iron shield', () => {
    const m = 'I buy the iron sword from the smith';
    let [c] = narrowConsent([buy('iron shield', m)], answer([buy('iron sword', m)]), m);
    assert.match(String(c.unclear), /goods|what/, 'until GPT-P2-01 "iron" alone made it the same goods');
    // a form repair of the same goods stays his choice (a shorter or a fuller name of the same thing)
    [c] = narrowConsent([buy('sword', m)], answer([buy('iron sword', m)]), m);
    assert.equal(c.unclear, undefined);
    [c] = narrowConsent([buy('two loaves of rye bread', m)], answer([buy('rye bread loaves', m)]), m);
    assert.equal(c.unclear, undefined);
    // across two kinds of step (his coin for the same words) the same holds
    const pay = { seq: 1, type: 'pay', to: SMITH, amount_gold: 8, for: 'the iron shield', money: { quote: '8 gold' }, recipient_quote: null, quote: m };
    [c] = narrowConsent([pay], answer([buy('iron sword', m, { max_gold: 8, price_evidence: ev('8 gold') })]), m + ' for 8 gold');
    assert.ok(c.unclear, 'a payment for other goods than his first reading');
});

test('GPT-P2-01 (2) eins zu eins: ein Handelsschritt der ersten Lesung autorisiert keine zwei reparierten Schritte', () => {
    const m = 'I buy the iron sword from the smith for at most 9 gold';
    const first = buy('iron sword', m, { max_gold: 9, price_evidence: ev('at most 9 gold') });
    const out = narrowConsent([first, { ...first, seq: 2 }], answer([first]), m);
    assert.equal(out[0].unclear, undefined);
    assert.ok(out[1].unclear, 'until GPT-P2-01 the one consent was given twice');
    // several steps of the first reading for the same words each keep their own (sell him the lot)
    const lot = 'I sell him the lot';
    const sell = (seq, object) => ({ seq, type: 'sell', object, to: SMITH, qty: null, min_gold: null, price_evidence: null, quote: lot });
    const both = narrowConsent([sell(1, 'obj.a'), sell(2, 'obj.b')], answer([sell(1, 'obj.a'), sell(2, 'obj.b')]), lot);
    assert.deepEqual(both.map((x) => x.unclear), [undefined, undefined]);
});

test('GPT-P2-01 (3) eine Empfängerbedingung der ersten Lesung bleibt in der Reparatur', () => {
    const m = 'I pay only the senior clerk 20 gold';
    const pay = { seq: 1, type: 'pay', to: 'npc.x', amount_gold: 20, for: null, money: { quote: '20 gold' }, recipient_quote: 'the senior clerk', quote: m };
    const [c] = narrowConsent([{ ...pay, recipient_quote: null }], answer([pay]), m);
    assert.equal(c.recipient_quote, 'the senior clerk', 'a dropped condition of his would widen whom he pays');
    const acc = { seq: 1, type: 'offer.accept', offer: 'offer.registration', lines: null, qty: null, agreed_gold: null, price_evidence: null, party_words: 'the senior clerk', quote: m };
    assert.equal(narrowConsent([{ ...acc, party_words: null }], answer([acc]), m)[0].party_words, 'the senior clerk');
    // a repair that adds his own condition only narrows
    assert.equal(narrowConsent([pay], answer([{ ...pay, recipient_quote: null }]), m)[0].recipient_quote, 'the senior clerk');
});

// ------------------------------------------------------------------------------------------------ GPT-P2-02
// The Guild's fee on the original K0-24042 before E4 (as tests/v4/arch2_gpt_p1.test.js GPT-P1-02)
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

test('GPT-P2-02 (1) "only the senior clerk" bei einem gewöhnlichen Schreiber: Rückfrage, keine Buchung', () => {
    let m = 'I register with the Guild and only pay the senior clerk 20 gold';
    let x = registered(desk(), m, [REGISTER, fee('pay the senior clerk 20 gold', { recipient_quote: 'the senior clerk' })]);
    assert.deepEqual([x.member, x.paid], [false, []], 'until GPT-P2-02 the role pattern took "senior clerk" for the desk');
    x = registered(desk(), m, [REGISTER, fee('pay the senior clerk 20 gold')]);
    assert.deepEqual([x.member, x.paid], [false, []], 'also from his own words without recipient_quote');
    m = 'I register with the Guild and hand the 20 gold to the head registrar himself';
    x = registered(desk(), m, [REGISTER, fee('hand the 20 gold to the head registrar himself', { recipient_quote: 'the head registrar' })]);
    assert.deepEqual([x.member, x.paid], [false, []]);
});

test('GPT-P2-02 (2) die so bezeichnete Person ist da: gebucht; die gewöhnliche Gebühr bleibt unkompliziert', () => {
    const senior = { 'npc.arch3_senior': { name: 'Odile', known_name: null, descriptors: ['senior clerk of the Guild, grey-haired'] } };
    let m = 'I register with the Guild and only pay the senior clerk 20 gold';
    let x = registered(desk(senior), m, [REGISTER, fee('pay the senior clerk 20 gold', { to: 'npc.arch3_senior', recipient_quote: 'the senior clerk' })]);
    assert.deepEqual([x.member, x.paid], [true, [-20]], 'case 1');
    // the plain fee and the plain clerk stay institutional (GPT-P1-02)
    m = 'I register with the Guild and pay the clerk 20 gold';
    x = registered(desk(), m, [REGISTER, fee('pay the clerk 20 gold')]);
    assert.deepEqual([x.member, x.paid], [true, [-20]], 'case 2');
    m = 'I register with the Guild and pay the Guild clerk 20 gold';
    x = registered(desk(), m, [REGISTER, fee('pay the Guild clerk 20 gold', { recipient_quote: 'the Guild clerk' })]);
    assert.deepEqual([x.member, x.paid], [true, [-20]], 'case 3');
});

// ------------------------------------------------------------------------------------------------ GPT-P2-03
const ODA = 'npc.arch3_oda';
const hall = (coin = 200) => {
    const s = clone(T50.state);
    s.entities.pc.sheet.gold = coin;
    s.entities[ODA] = { ...clone(s.entities[TAM]), id: ODA, name: 'Oda', known_name: 'Oda' };
    s.scene.present = [...s.scene.present, ODA];
    return s;
};
const S = (what, price_gold, said, qty = 1, service = 'other') => ({ what, kind: 'service', service, qty, price_gold, said, effect: null, teaches: null, equipment: false, phase: 'firm', condition: null, pricing: { basis: 'total', quote: said } });
const open = (s, who = TAM) => Object.values(s.offers).filter((o) => o.status === 'open' && o.seller === who && !o.bid);
const accept = (o, lines, quote, qty = null) => ({ seq: 1, type: 'offer.accept', offer: o.id, lines, qty, quote });
const granted = (r) => r.events.filter((e) => e.t === 'service.granted').map((e) => [e.d.offer, e.d.line]);

test('GPT-P2-03 (1) der Kauf trägt Angebot und Position im service.granted; zwei gleichartige offene Positionen bleiben eindeutig', () => {
    let s = next(hall());
    // the same guide told twice in two offers of Tam's: before GPT-P2-03 the fold could not tell under which it was sold
    s = world(s, [{ seq: 1, type: 'offer', seller: TAM, lines: [S('guiding him to the old mill', 5, '5 gold to the old mill')] }], 'Tam: "5 gold to the old mill."').state;
    s.events = [];
    s.offers['offer.arch3_again'] = { ...clone(open(s)[0]), id: 'offer.arch3_again' };
    const o = open(s)[0];
    const r = turn(next(s), 'I hire you to guide me to the old mill.', [accept(o, ['l1'], 'I hire you to guide me to the old mill.')]);
    assert.deepEqual(paid(r), [-5]);
    assert.deepEqual(granted(r), [[o.id, 'l1']]);
    assert.deepEqual(paidServices(r.state, TAM).map((x) => [x.offer, x.line.id]), [[o.id, 'l1']], 'until GPT-P2-03 the claim was lost (two lines alike)');
});

test('GPT-P2-03 (2) Teilmenge, Rest derselben Position und kombinierter Kauf: jeder Anspruch mit seiner Position', () => {
    let s = next(hall());
    s = world(s, [{ seq: 1, type: 'offer', seller: TAM, lines: [S('lesson in knife-throwing', 18, '18 gold for three lessons', 3), S('mending his cloak', 3, '3 gold to mend that cloak')] }], 'Tam: "Three lessons in knife-throwing, 18 gold for three lessons; and 3 gold to mend that cloak."').state;
    const o = open(s)[0];
    const lesson = o.lines.find((l) => /knife/.test(l.what)), mend = o.lines.find((l) => /mend/.test(l.what));
    // one lesson of the three: a part of the lot
    let r = turn(next(s), 'One lesson in knife-throwing, please.', [accept(o, [lesson.id], 'One lesson in knife-throwing, please.', 1)]);
    assert.deepEqual(paid(r), [-6]);
    assert.deepEqual(granted(r), [[o.id, lesson.id]]);
    s = r.state;
    // the rest of the same lot and the mending in one purchase: before GPT-P2-03 the fold did not find the lesson's
    // position again (taken by the first claim), so the second claim had none
    const both = 'The other two lessons, and mend my cloak.';
    r = turn(next(s), both, [accept(s.offers[o.id], [lesson.id, mend.id], both)]);
    assert.deepEqual(paid(r), [-15]);
    assert.deepEqual(granted(r).sort(), [[o.id, lesson.id], [o.id, mend.id]].sort());
    assert.deepEqual(r.state.services.filter((x) => x.offer === o.id).map((x) => x.line).sort(), [lesson.id, lesson.id, mend.id].sort());
});
