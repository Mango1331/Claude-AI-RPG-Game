// .281 Gegenreview 2, Gruppe 5 – Restbestand im Katalog (Befund 19; ENT-354, ENT-360; Etappe 5 offene Lose mit
// line.sold, Etappe 9 F5b-Kataloge). No provider, no network.
//  (Nr. 19) After part of a lot was bought the offer stays open with line.sold (Etappe 5). The CATALOG of the planner
//  and the extractor (src/v4/catalog.js buildCatalog, rendered by src/v4/interpret.js catalogText) shows what is left of
//  the position and the price of that, read the same way as the narrator's TRADE HERE NOW (src/v4/trade.js leftText:
//  purchaseQuantityLimit, linePrice), and the planner's check of his acceptance (trade.js acceptanceWhy on the catalog's
//  offer) prices that rest as the booking boundary does. No new price: the stored lot and its price stay the truth.
//  The Guild's stock of manuals is no lot and is shown as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { resolveCommands } from '../../src/v4/commands.js';
import { guardCommands } from '../../src/v4/agency.js';
import { guardContext, buildCatalog, extractorCatalog } from '../../src/v4/catalog.js';
import { catalogText } from '../../src/v4/interpret.js';
import { parsePlan, planContext, withContentSkills } from '../../src/v4/planner.js';
import { buildContext } from '../../src/context.js';
import { foldChat } from '../../src/host.js';
import * as V from '../../src/validate.js';

const content = await loadProductContent();
const R = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/batch20_finance138.json.gz', import.meta.url)))).records;
const TAM = R[99].commands[0].to; // the Guild hall: Tam the crateman present
const hall = () => { const s = structuredClone(R[99].state); s.entities.pc.sheet.gold = 200; return s; };
const next = (s) => { s.turn += 1; return s; };
const TOTAL = (quote) => ({ basis: 'total', quote });
const L = (what, gold, words, qty = 1) => ({ what, kind: 'goods', service: null, qty, price_gold: gold, said: `${words} for the ${what}`, phase: 'firm', condition: null, pricing: TOTAL(words), equipment: false });
const tamOffer = (s) => Object.values(s.offers).filter((o) => o.seller === TAM && !o.bid).at(-1);
const blockOf = (text, head) => text.split('\n\n').find((b) => b.startsWith(head)) || '';
function turn(s, message, commands) {
    const g = guardCommands(message, commands, guardContext(s, content, buildCatalog(s, content, { known: true, c: true })));
    const events = [];
    const ctx = resolveCommands(s, content, g.kept, (e) => { events.push(e); applyEvent(s, e); }, { c: true, msg: 600, text: message });
    s.last = { ...(s.last || {}), input: message, outcome: { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked, c: true, actions: ctx.actions, kind: 'v4' } };
    return { events, ctx };
}
const offersLine = (cat) => catalogText(cat).split('\n').find((l) => l.startsWith('OFFERS:')) || '';
const paid = (r) => r.events.filter((e) => e.t === 'coin.changed' && e.d.id === 'pc').map((e) => e.d.delta);
const plan = (s, message, command) => parsePlan(JSON.stringify({ commands: [command] }), content.commandVocab,
    withContentSkills(planContext(s, content, buildCatalog(s, content, { known: true, c: true })), content, s), message);

test('Nr. 19: after part of a lot was bought the planner\'s and the extractor\'s CATALOG show what is left and its price, as TRADE HERE NOW does; the planner prices the rest as the booking does (until Gruppe 5: "3 for 9 gold" and "agreed price 3 cp differs from this offer\'s 9 gold")', () => {
    // a lot of three bottles for nine copper and a single coil of rope; two bottles bought (Etappe 5: the lot stays open)
    const s = next(applyWorld(hall(), content, { scene: 'here', expected: {}, deltas: [{ seq: 1, type: 'offer', seller: TAM, lines: [L('bottles of lamp oil', 9, '9 gold', 3), L('coil of rope', 4, '4 gold')] }] },
        { msg: 700, prose: 'Tam sets three bottles and a coil of rope on the crate. "9 gold for the bottles of lamp oil. 4 gold for the coil of rope."' }).state);
    const o = tamOffer(s);
    const oil = o.lines.find((l) => /lamp oil/.test(l.what));
    // before any purchase the lot as offered (unchanged)
    assert.match(offersLine(buildCatalog(s, content, { known: true, c: true })), /item="bottles of lamp oil"; 3 for 9 gold/);
    assert.deepEqual(paid(turn(s, 'I buy two of them.', [{ seq: 1, type: 'offer.accept', offer: o.id, lines: [oil.id], qty: 2, quote: 'I buy two of them.' }])), [-6]);
    next(s);
    assert.deepEqual([s.offers[o.id].status, s.offers[o.id].lines.find((l) => l.id === oil.id).sold], ['open', 2]);
    // the region's invariant (src/validate.js S7 offers): what was bought of an open lot stays below the lot
    const offerProblems = (x) => V.validateState(x, content).filter((p) => /offer|position/.test(p));
    assert.deepEqual(offerProblems(s), []);

    // the narrator's TRADE HERE NOW and both catalogs say the same rest
    const trade = blockOf(buildContext(structuredClone(s), content, { input: 'And the last one?', lastReply: '', outcome: s.last?.outcome, situations: ['trade'], budget: 0, rulesBudget: 0 }).text, 'TRADE HERE NOW');
    assert.match(trade, /bottles of lamp oil: [^·]+ · 1 left, 3 gold for them/);
    const ex = extractorCatalog(s, content, { known: true, c: true });
    for (const [who, cat, text] of [['planner', buildCatalog(s, content, { known: true, c: true }), null], ['extractor', ex.catalog, ex.text]]) {
        const line = (text ?? catalogText(cat)).split('\n').find((x) => x.startsWith('OFFERS:')) || '';
        assert.match(line, /item="bottles of lamp oil"; 1 left, 3 gold for them/, `${who}: what is left and its price`);
        assert.doesNotMatch(line, /3 for 9 gold/, `${who}: until Gruppe 5 the lot as first offered`);
        assert.match(line, /item="coil of rope"; 4 gold/, `${who}: an untouched position as before`);
        // the stored lot stays the truth of the price (no new price): the catalog's position keeps lot and price
        const l = cat.offers.find((x) => x.id === o.id).lines.find((x) => x.id === oil.id);
        assert.deepEqual([l.qty, l.price_gold, l.sold], [3, 9, 2], who);
    }

    // the planner's check of his acceptance prices the rest as the booking boundary does
    const accept = (more) => ({ seq: 1, type: 'offer.accept', offer: o.id, lines: [oil.id], qty: null, party_words: null, agreed_gold: null, price_evidence: null, ...more });
    const last = 'I take the last bottle for 3 gold.';
    const p = plan(s, last, accept({ quote: last, agreed_gold: 3, price_evidence: TOTAL('3 gold') }));
    assert.deepEqual([p.errors, p.commands?.[0]?.agreed_gold], [[], 3], (p.errors || []).join('; '));
    // a price that is not the rest's stays a question (the check itself is unchanged)
    const nine = 'I take the last bottle for 9 gold.';
    const q = plan(s, nine, accept({ quote: nine, agreed_gold: 9, price_evidence: TOTAL('9 gold') }));
    assert.ok((q.errors || []).some((e) => /agreed price 9 gold differs from this offer's 3 gold/.test(e)), (q.errors || []).join('; '));
    // the booking: the one bottle left for three copper; the lot is bought up and leaves the catalog's open positions
    const r = turn(s, last, [accept({ quote: last, agreed_gold: 3, price_evidence: TOTAL('3 gold') })]);
    assert.deepEqual(paid(r), [-3]);
    next(s);
    const after = offersLine(buildCatalog(s, content, { known: true, c: true }));
    assert.doesNotMatch(after, /lamp oil/);
    assert.match(after, /item="coil of rope"; 4 gold/);
    assert.deepEqual([s.offers[o.id].status, s.offers[o.id].lines.map((l) => l.id)], ['open', ['l2']]);
    assert.deepEqual(offerProblems(s), []);
});

test('Nr. 19: the Guild\'s stock of manuals is no lot: copies sold before change nothing in the catalog', () => {
    // User08: the Guild primers at the hall's desk (trade_hud_207); two copies of a primer sold (domain.js counts them)
    const f = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user08_205_trade.json.gz', import.meta.url))));
    const { state: s, errors } = foldChat(f.chat.slice(0, 13));
    assert.deepEqual(errors, []);
    const m = Object.values(s.offers).find((o) => o.stock === 'manuals' && o.status === 'open');
    m.lines[0].sold = 2;
    const cat = buildCatalog(s, content, { known: true, c: true });
    const l = cat.offers.find((x) => x.id === m.id)?.lines.find((x) => x.id === m.lines[0].id);
    assert.ok(l, 'the stock is on offer here');
    assert.deepEqual([l.sold, l.left], [undefined, undefined], 'no lot: nothing of it is counted off');
    assert.match(offersLine(cat), new RegExp(`item="${m.lines[0].what}"; ${m.lines[0].price_gold} gold`));
});
