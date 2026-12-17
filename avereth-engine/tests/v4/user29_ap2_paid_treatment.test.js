// User29 AP2 P11 (Fachplan §6 P11, E3; GPT-FP04; §16.4): a paid treatment heals its patient once by floor(MaxHP × 30 %),
// never above the maximum, booked by the engine: in the purchase where it is to be given now, else held as a claim with
// its own unit id and patient and given when his own words redeem it (provider and patient here, patient hurt). Never
// from the story, never twice for one unit, never at full HP, at most one treatment per patient and turn.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { foldChat } from '../../src/host.js';
import { resolveCommands } from './adapted/commands.js';
import { applyWorld } from '../../src/v4/world.js';
import { deriveCharacter } from '../../src/derived.js';
import { validateState } from '../../src/validate.js';
import { bookPurchase, pricePositions, paidServices, deferredTreatment, treatmentPatient, claimsGiven } from '../../src/v4/trade.js';
import { lastingClaim } from '../../src/v4/domain.js';
import { paidHereTexts } from '../../src/v4/catalog.js';
import { bookOf } from '../../src/trade_input.js';

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user29_287.json.gz', import.meta.url))));
const DOC = 'npc.physicker';
const OFFER = 'offer.t150.7';
const HUD = F.chat[151].extra.avereth.events.find((e) => e.t === 'cmd.interpreted').d.commands;

/** The User29 state before #151 (turn 65 begun): Alaric HP 2 of 165 at the physicker on Copper Lane. */
function before151() {
    const s = foldChat(structuredClone(F.chat), 151).state;
    s.turn = 65;
    return s;
}
// Handel Stufe 3: seine Bitte um die bezahlte Behandlung ist trade auf ihrer Buchzeile (claim:<id>, bookOf), sonst ein Wunsch ohne
// Zeile; der alte buy-Schritt dieser Tests wird so übersetzt
const claimTrade = (s, c) => {
    const from = c.from === undefined ? DOC : c.from;
    const row = bookOf(s, content).find((r) => r.claim && (from === null || r.party === from));
    return { seq: c.seq, type: 'trade', line: row?.ref ?? null, with: from, what: c.what, side: 'buy', qty: null, alt: [], limit: null, quote: c.quote };
};
function run(s, commands, text = 'x', msg = 900) {
    const events = [];
    commands = commands.map((c) => (c.type === 'buy' ? claimTrade(s, c) : c));
    const ctx = resolveCommands(s, content, commands, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg, text });
    return { events, ctx, lines: (ctx.actions || []).join('\n') };
}
const hp = (s, who = 'pc') => s.entities[who].sheet.hp;
const maxHp = (s, who = 'pc') => deriveCharacter(s.entities[who].sheet, content).maxHp;
const treatments = (s) => (s.services || []).filter((x) => x.service === 'healing' && x.id);
const BUY = (what, more = {}) => ({ seq: 1, type: 'buy', what, from: DOC, qty: null, max_gold: null, any_price: false, quote: `I'm here for ${what}`, price_evidence: null, ...more });
const nextTurn = (s) => { s.turn += 1; s.clock.minute += 60; return s; };
const reload = (s) => JSON.parse(JSON.stringify(s));
function setLine(s, more) { Object.assign(s.offers[OFFER].lines[0], more); return s; }
function buyHud(s, units = 1) {
    const cmd = structuredClone(HUD);
    cmd[0].hudTrade.rows[0].units = units;
    cmd[0].hudTrade.total_gold = 30 * units;
    cmd[0].hudTrade.terms[0].units = units;
    cmd[0].hudTrade.terms[0].gold = 30 * units;
    cmd[0].hudTrade.terms[0].name = s.offers[OFFER].lines[0].what;
    return run(s, cmd, F.chat[151].mes);
}

test('P11 red/green: User29 #151, the HUD purchase of the physicker\'s treatment heals Alaric +49 (HP 2 → 51 of 165), once, in the purchase', () => {
    const s = before151();
    assert.equal(hp(s), 2);
    assert.equal(maxHp(s), 165);
    // the line's own follow-up look tomorrow is part of what he bought, not a postponement of the treatment
    assert.equal(deferredTreatment(s.offers[OFFER].lines[0]), null);
    const r = run(s, HUD, F.chat[151].mes);
    assert.equal(hp(s), 51, 'floor(165 × 0.30) = 49');
    const kinds = r.events.map((e) => e.t);
    assert.deepEqual(kinds.filter((t) => /^(?:transaction|coin|service|resource)\./.test(t)),
        ['transaction.completed', 'coin.changed', 'service.granted', 'service.fulfilled', 'resource.changed']);
    const granted = r.events.find((e) => e.t === 'service.granted').d;
    assert.equal(granted.patient, 'pc');
    assert.match(granted.id, /^svc:65:\d+:npc\.physicker:offer\.t150\.7:l1$/);
    assert.deepEqual(r.events.find((e) => e.t === 'service.fulfilled').d, { id: granted.id, patient: 'pc' });
    assert.equal(r.events.find((e) => e.t === 'resource.changed').d.value, 51);
    assert.match(r.lines, /TREATED — engine: Alaric \+49 HP \(HP 51\/165; paid treatment by physicker\)/);
    assert.equal(s.entities.pc.sheet.gold, 242, 'the price unchanged: 30 gold');
    assert.deepEqual(paidServices(s, DOC), [], 'given: no claim left');
    assert.deepEqual(validateState(s, content), []);
    // #152 (the reply that told the treatment) heals nothing more: its world as recorded, and a recover line beside it
    const prose = F.chat[152].mes;
    const raw = structuredClone(F.chat[152].extra.avereth.extraction.raw);
    applyWorld(s, content, raw, { msg: 152, prose });
    assert.equal(hp(s), 51);
    const t = reload(s);
    const w = applyWorld(t, content, { expected: {}, deltas: [{ seq: 1, type: 'recover', who: 'pc', hp: 40, sta: null }] }, { msg: 152, prose });
    assert.equal(hp(t), 51, 'no model-chosen HP beside the engine\'s treatment');
    assert.ok((w.events || []).some((e) => e.t === 'delta.rejected' && e.d.rule === 'engine_recovery'), JSON.stringify(w.events?.filter((e) => e.t === 'delta.rejected')));
});

test('P11 red check: before P11 the recorded #151 booked no HP and its service had no unit id (the original record)', () => {
    const rec = F.chat[151].extra.avereth.events;
    assert.ok(!rec.some((e) => e.t === 'resource.changed' && e.d.resource === 'hp'));
    assert.equal(rec.find((e) => e.t === 'service.granted').d.id, undefined);
    assert.equal(hp(foldChat(structuredClone(F.chat), 153).state), 2, 'the original run: still HP 2 after #152');
});

test('P11: capped at the maximum; at full HP nothing is given, the claim is held and given later when he asks for it', () => {
    const s = before151();
    s.entities.pc.sheet.hp = maxHp(s) - 10;
    buyHud(s);
    assert.equal(hp(s), maxHp(s), 'never above the maximum');
    const f = before151();
    f.entities.pc.sheet.hp = maxHp(f);
    const r = buyHud(f);
    assert.equal(hp(f), maxHp(f));
    assert.ok(!r.events.some((e) => e.t === 'service.fulfilled'), 'nothing fulfilled at full HP');
    assert.match(r.lines, /TREATMENT HELD — .*Alaric is at full HP/);
    const [held] = treatments(f);
    assert.ok(lastingClaim(held) && !held.fulfilled);
    // hurt later, a turn on, after a save and a reload: his words for the paid treatment give it, no coin
    let t = reload(nextTurn(f));
    t.entities.pc.sheet.hp = 10;
    const coin = t.entities.pc.sheet.gold;
    const r2 = run(t, [BUY('the treatment I paid for')], "I'm back. Stitch me up, as paid.");
    assert.equal(hp(t), 10 + 49);
    assert.equal(t.entities.pc.sheet.gold, coin, 'no new payment');
    assert.match(r2.lines, /TREATED — engine: Alaric \+49 HP/);
    assert.ok(treatments(t)[0].fulfilled);
    // a second request books nothing: the unit is given
    t = reload(nextTurn(t));
    t.entities.pc.sheet.hp = 10;
    const r3 = run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 10);
    assert.ok(!r3.events.some((e) => e.t === 'resource.changed' && e.d.resource === 'hp'));
});

test('P11: a treatment for later (tomorrow, reserved, on a condition) heals nothing at the purchase; it survives a scene change and a reload and is given only by his own request with provider and patient there', () => {
    for (const more of [
        { what: 'stitching of his wound tomorrow morning', said: 'Come back tomorrow morning and I stitch it. Thirty gold.' },
        { what: 'a reserved treatment of his wound', said: 'Thirty gold reserves you a treatment.' },
    ]) {
        const s = setLine(before151(), more);
        const r = buyHud(s);
        assert.equal(hp(s), 2, more.what);
        assert.ok(!r.events.some((e) => e.t === 'service.fulfilled'));
        assert.match(r.lines, /TREATMENT HELD/);
        // the story telling him treated gives nothing; neither does a recover line of the extractor
        const w = applyWorld(s, content, { expected: {}, deltas: [{ seq: 1, type: 'recover', who: 'pc', hp: 40, sta: null }] }, { msg: 152, prose: 'The physicker treats Alaric and stitches the wound closed.' });
        assert.equal(hp(s), 2);
        assert.ok(w.events.some((e) => e.t === 'delta.rejected' && e.d.rule === 'engine_recovery'));
        // he leaves: the provider is not there; his request then gives nothing and the claim stays
        let t = reload(nextTurn(s));
        t.scene.present = ['pc'];
        const away = run(t, [BUY('the treatment I paid for', { from: null })]);
        assert.equal(hp(t), 2);
        assert.ok(!treatments(t)[0].fulfilled);
        t.scene.present = ['pc', DOC];
        const gone = run(t, [BUY('the treatment I paid for')]);
        assert.match(gone.lines, /TREATED — engine: Alaric \+49 HP/, more.what);
        assert.equal(hp(t), 51);
        assert.ok(treatments(reload(t))[0].fulfilled);
        assert.ok(!away.events.some((e) => e.t === 'resource.changed'));
    }
});

test('P11: a treatment line on a condition, or bought after the reply that told none, is held', () => {
    assert.equal(deferredTreatment({ what: 'treatment of his wound', said: 'Thirty gold.', condition: 'once the swelling goes down' }), 'it was offered on a condition');
    assert.equal(deferredTreatment({ what: 'stitching of his wound', said: 'Thirty gold, and I start now.' }), null);
    assert.match(deferredTreatment({ what: 'stitching of his wound', said: 'Thirty gold. I do it when you return from the warrens.' }), /when you return/);
    const s = before151();
    const sel = pricePositions(s.offers[OFFER], [{ id: 'l1', units: 1 }]);
    const r = bookPurchase(s, (e) => applyEvent(s, e), { offer: s.offers[OFFER], picks: sel.picks, gold: sel.gold, objectId: (x) => x, content, treatNow: false });
    assert.equal(hp(s), 2);
    assert.match(r.held[0].why, /after the reply/);
    assert.ok(lastingClaim(treatments(s)[0]));
});

test('P11: a later turn whose story tells a treatment without his request heals nothing (no recover from the story)', () => {
    const s = setLine(before151(), { what: 'stitching of his wound tomorrow' });
    buyHud(s);
    const t = reload(nextTurn(s));
    const w = applyWorld(t, content, { expected: {}, deltas: [{ seq: 1, type: 'recover', who: 'pc', hp: 49, sta: null }] }, { msg: 160, prose: 'The physicker washes and stitches the wound, as paid.' });
    assert.equal(hp(t), 2);
    assert.ok(w.events.some((e) => e.t === 'delta.rejected' && ['recover', 'engine_recovery'].includes(e.d.rule)));
    assert.ok(!treatments(t)[0].fulfilled, 'the claim stays');
    // and never given by claimsGiven from a reply
    assert.deepEqual(claimsGiven(s, t, w.events || []), []);
});

test('P11: several units in one purchase give one per turn; the rest is held with its count and given turn by turn, never more', () => {
    const s = setLine(before151(), { qty: 3, price_gold: 90 });
    s.entities.pc.sheet.hp = 2;
    const r = buyHud(s, 2);
    assert.equal(hp(s), 51);
    const [x] = treatments(s);
    assert.equal(x.units, 2);
    assert.equal(x.given, 1);
    assert.ok(!x.fulfilled);
    // a second request in the same turn gives nothing more
    const same = run(s, [BUY('the treatment I paid for')]);
    assert.equal(hp(s), 51);
    assert.match(same.lines, /already treated this turn/);
    let t = reload(nextTurn(s));
    run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 100);
    assert.ok(treatments(t)[0].fulfilled);
    t = reload(nextTurn(t));
    run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 100, 'two units, two treatments');
    assert.ok(r.lines.includes('TREATED'));
});

test('P11: two purchases of the same line have their own unit ids; the second of a turn is held and given later', () => {
    const s = before151();
    Object.assign(s.offers[OFFER].lines[0], { qty: 3, price_gold: 90 });
    const sel = () => pricePositions(s.offers[OFFER], [{ id: 'l1', units: 1 }]);
    const emit = (e) => applyEvent(s, e);
    const a = bookPurchase(s, emit, { offer: s.offers[OFFER], picks: sel().picks, gold: 30, objectId: (x) => x, content });
    assert.equal(a.error, undefined);
    assert.equal(hp(s), 51);
    // the first is given: a second purchase in the same turn is a new unit with its own id, held (one per patient and turn)
    const b = bookPurchase(s, emit, { offer: s.offers[OFFER], picks: sel().picks, gold: 30, objectId: (x) => x, content });
    assert.equal(b.error, undefined, JSON.stringify(b));
    const all = treatments(s);
    assert.equal(all.length, 2);
    assert.match(all[1].id, /:2$/);
    assert.equal(hp(s), 51);
    assert.equal(b.held?.[0]?.why, 'Alaric was already treated this turn');
    // the rest of the same lot stays purchasable (claimAgainWhy): a third unit, its own id, held as well
    const c = bookPurchase(s, emit, { offer: s.offers[OFFER], picks: sel().picks, gold: 30, objectId: (x) => x, content });
    assert.equal(c.error, undefined);
    assert.deepEqual(treatments(s).map((x) => [x.id.split(':').length, !!x.fulfilled]), [[6, true], [7, false], [7, false]]);
    // one per turn, each by its own id, never two at once; nothing more once all are given
    let t = reload(nextTurn(s));
    const r1 = run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 100);
    assert.equal(r1.events.filter((e) => e.t === 'service.fulfilled').length, 1);
    t = reload(nextTurn(t));
    run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 149);
    assert.ok(treatments(t).every((x) => x.fulfilled));
    t = reload(nextTurn(t));
    run(t, [BUY('the treatment I paid for')]);
    assert.equal(hp(t), 149);
});

test('P11: the patient is the one party member the line names; a line for another person here heals nobody; a healing potion is a ware, no redemption', () => {
    const s = before151();
    // a party member here, named by the line
    s.entities['npc.oak'] = { ...structuredClone(s.entities.pc), id: 'npc.oak', name: 'Oak', kind: 'npc', status: 'alive' };
    s.entities['npc.oak'].sheet.hp = 5;
    s.party = { members: { 'npc.oak': { who: 'npc.oak', mode: 'follow' } } };
    s.scene.present.push('npc.oak');
    assert.equal(treatmentPatient(s, { what: 'stitching for Oak' }), 'npc.oak');
    setLine(s, { what: 'stitching for Oak' });
    const r = buyHud(s);
    assert.equal(hp(s, 'npc.oak'), 5 + Math.floor(maxHp(s, 'npc.oak') * 0.3));
    assert.equal(hp(s), 2, 'not Alaric');
    assert.match(r.lines, /TREATED — engine: Oak \+/);
    // another person here, not of his party: nobody is healed by the engine and no claim is held
    const o = before151();
    o.entities['npc.tam'] = { ...structuredClone(o.entities[DOC]), id: 'npc.tam', name: 'Tam' };
    o.scene.present.push('npc.tam');
    setLine(o, { what: 'stitching for Tam' });
    assert.equal(treatmentPatient(o, o.offers[OFFER].lines[0]), null);
    buyHud(o);
    assert.equal(hp(o), 2);
    assert.deepEqual(treatments(o), []);
    // a held treatment is not redeemed by words for a healing potion
    const p = setLine(before151(), { what: 'stitching of his wound tomorrow' });
    buyHud(p);
    const t = reload(nextTurn(p));
    // Handel Stufe 3: ein Heiltrank ist eine Ware – der Planer nennt dafür nicht die Behandlungszeile (claim), also keinen Zeilenbezug
    run(t, [{ seq: 1, type: 'trade', line: null, with: null, what: 'a healing potion', side: 'buy', qty: null, alt: [], limit: null, quote: "I'm here for a healing potion" }]);
    assert.equal(hp(t), 2);
    assert.ok(!treatments(t)[0].fulfilled);
});

test('P11: the planner\'s PAID HERE names a held treatment and how it is asked for; a given one is gone', () => {
    const s = setLine(before151(), { what: 'stitching of his wound tomorrow' });
    buyHud(s);
    const [line] = paidHereTexts(s, content);
    assert.match(line, /stitching of his wound tomorrow, 30 gold to .*the service itself is still owed to him.*a paid treatment he asks to be given now is a buy with its words/);
    const g = before151();
    buyHud(g);
    assert.deepEqual(paidHereTexts(g, content), []);
});

test('P11: a revision or swipe of the purchase drops the treatment with it (fold of the records as they are)', () => {
    const s = before151();
    const r = run(s, HUD, F.chat[151].mes, 151);
    const chat = structuredClone(F.chat);
    const turnBegun = chat[151].extra.avereth.events.slice(0, 2);
    chat[151].extra.avereth.events = [...turnBegun, ...r.events];
    assert.equal(hp(foldChat(structuredClone(chat), 152).state), 51, 'the new record folds to the treatment');
    assert.equal(hp(foldChat(structuredClone(chat), 151).state), 2, 'without the purchase (swipe, revision): no treatment');
    // the same record folded twice is the same state (no events from the reducer)
    assert.deepEqual(foldChat(structuredClone(chat), 152).state.services, foldChat(structuredClone(chat), 152).state.services);
});
