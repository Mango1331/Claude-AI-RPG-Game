// User24 (.283) – Fachplan "Reise und Handels-HUD" (testrun_10b/user-20261202-204327-283) with the player's ENT-400: a
// way out of a building into the own settlement and an open search for a trade in the same message are one local way.
//   R1  M61/M62 as played: the archived planner answer through the command resolution, the original reply and the
//       archived extractor answer – he is inside the physiker's shop, the merchant is there, 132 cp, his loot unchanged;
//       the saved chat folds to the same state; the same plan with only the reply's way out ends out in Glassmere.
//   R2  the exterior variant: an arrival out in the town is kept; a report of the shop seen only from outside books no
//       interior and no merchant; a standpoint without an arrival keeps no street standpoint in the bath.
//   R3  GO to the own town plus the same search: the search is done in that turn (no "arrival pending"), one planner call,
//       one pulse roll, the search time once; inside and outside ends; an explicit stay and a fixed target hold.
//   H1  the trade tab: M58's bath offer (services only) gives prices and the chat hint, nothing is booked; M52's primers
//       ask for a quantity first, one primer is "80 cp"; M59's purchase in the chat debits the 8 cp exactly once.
//   H2  a mixed offer keeps its goods rows and gives the service its own reason; a lot bid is taken whole without fields.
// The fixture holds the original chat M0–M62 (no account data) with the archived extractor answers for M52–M62.
// "until 606540fb" marks a case red on the development head before this correction.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, processReplyAny } from '../../src/v4/runtime.js';
import { runExtraction } from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P3/4): the archived and scripted old-envelope extractor answers read as JSON Lines (tools/extract_adapter.mjs)
import { playerTurnV4 } from '../../src/v4/turn.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { buildCatalog } from '../../src/v4/catalog.js';
import { planContext, plannerUser, RELATION_RULE } from '../../src/v4/planner.js';
import { carriedObjects } from '../../src/v4/trade.js';
import { tradeDraft, localOffers, offerRows } from '../../src/trade_input.js';
import { tradeText } from '../../tools/replay/contract_s3.mjs'; // Handel Stufe 3: archived plans of the old trade contract translated

const content = await loadProductContent();
const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url))));
const chat = F.chat.slice(1);
const TOWN = 'loc.glassmere', BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir', SHOP = 'loc.glassmere.physikers_shop_on_tanners_row';
const MERCHANT = 'npc.physiker_tanners_row';
const PLAN61 = rec(chat[61]).plan.raw[0];
const X62 = JSON.parse(F.extractor['62'][0]);
const INSIDE = chat[62].mes;
const OUTSIDE = INSIDE.split('\n\n').slice(0, 2).join('\n\n'); // he comes out and walks Tanner's Row; the shop is not entered
const STANDPOINT = X62.expected['1'].standpoint;
// ADAPTED MOCK (Arch-P3/4, §13.7.2, §13.8): X62 in the line contract – the archived arrive at the shop's id (the adapter
// drops an arrive at a known id as the default arrival of a way of his to it; no way of his goes to the shop) is the
// place line of the known shop he goes into, by its id as the vocabulary asks ("a known place by its id as ref"),
// alaric_here; no standpoint (standpoints are gone) and no answer for a step that is no way; the reply's scene dropped
const X62L = { ...X62, scene: null, expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: SHOP, by: null, how: null, alaric_here: true }, ...X62.deltas.slice(1)] };
const SEARCH = { seq: 2, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at' };
const GO_TOWN = JSON.stringify({ commands: [{ seq: 1, type: 'go', to: TOWN, quote: 'i leave the Bath' }, SEARCH] });
const coin = (s) => s.entities.pc.sheet.gold;
const carried = (s) => carriedObjects(s, content).map((o) => [o.id, o.qty ?? o.units ?? 1]).sort();
const s61 = () => foldChat(chat, 61).state;

/** M61 once more through the runtime's command resolution with a planner answer (archived or a variant). */
async function turn61(plan = PLAN61) {
    const base = structuredClone(chat.slice(0, 62));
    delete base[61].extra.avereth;
    const calls = [];
    await prepareGenerationAsync(base, content, { llm: async (req) => { calls.push(req.purpose); return plan; } });
    const r = rec(base[61]);
    return { base, calls, r, outcome: r.events.find((e) => e.t === 'outcome.recorded').d.outcome };
}
/** M62 with its prose (original or a variant) through the reply processing and the extraction with an extractor answer. */
async function reply62(base, prose, raw) {
    const c = [...structuredClone(base), structuredClone(chat[62])];
    const m = c[62];
    delete m.extra.avereth; delete m.extra.display_text;
    m.mes = prose; if (Array.isArray(m.swipes)) m.swipes[m.swipe_id || 0] = prose;
    processReplyAny(c, 62, content);
    let asked = 0;
    await runExtraction(c, 62, content, async () => { asked += 1; return JSON.stringify(raw); });
    const r = rec(m);
    return { chat: c, r, state: foldChat(c).state, asked, rejected: (r.rejected || []).map((x) => `${x.type}:${x.rule}`), corrections: r.corrections || [] };
}
/** The same in one process step: the player's turn with scripted commands, then the world with an extractor answer. */
function scripted(text, commands, raw, prose, { clock = null, frame = null } = {}) {
    const s = s61(); if (clock != null) s.clock.minute = clock;
    const t = playerTurnV4(s, content, text, { msg: 61, commands, c: true, skipPulse: true, ...(frame ? { interp: { travel_frame: frame } } : {}) });
    const st = structuredClone(t.state); st.last = { ...(st.last || {}), outcome: t.outcome, input: text };
    const w = applyWorld(st, content, raw, { msg: 62, prose });
    return { t, w, lines: t.outcome.actions.join('\n'), at: w.state.scene.at, merchant: !!w.state.entities[MERCHANT],
        rejected: w.rejected.map((x) => `${x.type}:${x.rule}:${x.why || ''}`), corrections: w.corrections };
}

// ------------------------------------------------------------------------------------------------ R1
test('R1 M61/M62 as played: one local way out and its search; he ends inside the physiker\'s shop with the merchant, 132 gold, his loot unchanged', async () => {
    const before = s61();
    const { base, calls, r, outcome } = await turn61();
    assert.deepEqual(calls, ['plan'], 'one planner call, no repair');
    // Arch-P3/4 (§13.4.3, §13.8 "Szenenfokus, lokale GO zu Mikroorten", "Standpunkte"): the archived go {scene: "out of the
    // bathhouse, into Glassmere"} was authorized as a LOCAL APPROACH carrying its search (auth.local) → a go to a scene is
    // a movement within the place he is at (resolved, no way, no local step form); the search is its own FINDS
    assert.deepEqual(r.events.filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.seq, e.d.type, e.d.status]), [[1, 'go', 'resolved'], [2, 'activity', 'resolved']]);
    assert.deepEqual([outcome.auth.tradeWalk, outcome.auth.local, outcome.auth.approach, outcome.auth.gos], [undefined, undefined, undefined, []]);
    assert.match(outcome.actions[0], /^1\. MOVES — to out of the bathhouse, into Glassmere, within bathhouse by the old laundry weir: he stays at bathhouse by the old laundry weir; no other place is reached by this step\./);
    assert.match(outcome.actions[1], /^2\. FINDS — Glassmere \(city\) has: .* Show the trades he can see or is pointed to as places he may go; he decides where to go, nothing is entered, bought or sold yet\./);
    assert.deepEqual(r.events.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), [10]);
    assert.equal(r.events.filter((e) => e.t === 'pulse.rolled').length, 1);

    const m = await reply62(base, INSIDE, X62L); // Arch-P3/4: X62 → X62L (ADAPTED MOCK, above)
    assert.equal(m.asked, 1, 'one extractor call');
    assert.equal(m.state.scene.at, SHOP, 'until 606540fb: bathhouse, "did not voluntarily travel"');
    assert.ok(m.state.entities[MERCHANT] && m.state.scene.present.includes(MERCHANT), 'the merchant is there');
    assert.deepEqual([m.rejected, m.corrections], [[], []], 'no contrary correction');
    assert.equal(coin(m.state), 132);
    assert.deepEqual(carried(m.state), carried(before), 'his loot is unchanged: nothing is sold by the arrival');
    assert.equal(buildCatalog(m.state, content, { c: true }).here.id, SHOP, 'the next turn is read at the shop');
    assert.deepEqual(rec(m.chat[62]).events.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), [15], 'the way takes its time once');
    // the saved chat folds to the same state (event log refold)
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(m.chat))).state, m.state);

    // the same plan with only the first two paragraphs (he comes out and walks Tanner's Row): out in Glassmere, no merchant.
    // .285 E4a (Fachplan §6.2: metInside is replaced by the extractor's rule §3.6/1 "an arrive at a building only when the reply
    // has him inside it"): the report of these paragraphs has him out in the town. The archived X62 was made for the whole
    // reply; against the shortened prose its arrival in the shop is still the report's, which World takes – it reads no prose
    // against the report any more (until E4a: the clause and the reply's global scene showed the shop "from outside")
    const outX = { ...X62L, deltas: [{ ...X62L.deltas[0], place: TOWN }] }; // Arch-P3/4: arrive at TOWN → place line TOWN alaric_here (ADAPTED MOCK)
    const out = await reply62(base, OUTSIDE, outX);
    assert.equal(out.state.scene.at, TOWN);
    assert.equal(out.state.entities[MERCHANT], undefined);
    assert.equal(coin(out.state), 132);
    assert.doesNotMatch(out.corrections.join('\n'), /did not voluntarily travel/);
    const trusted = await reply62(base, OUTSIDE, X62L); // Arch-P3/4: X62 → X62L (ADAPTED MOCK)
    assert.equal(trusted.state.scene.at, SHOP, 'the report\'s own arrival in the shop stands (X rule §3.6/1; until E4a: Glassmere)');
});

// ------------------------------------------------------------------------------------------------ R2
test('R2 exterior variant: an arrival out in the town or on a street is kept; the shop seen from outside books no interior; a standpoint alone keeps none in the bath', async () => {
    const { base } = await turn61();
    // a fitting arrival out in Glassmere
    // Arch-P3/4 (§13.7.2, ADAPTED MOCK): the arrive at TOWN's id → its place line, alaric_here; no standpoint (gone)
    const town = await reply62(base, OUTSIDE, { expected: {}, deltas: [{ seq: 1, type: 'place.reported', place: TOWN, by: null, how: null, alaric_here: true }] });
    assert.deepEqual([town.state.scene.at, town.rejected, town.corrections], [TOWN, [], []], 'until 606540fb: bathhouse, "did not voluntarily travel"');
    // a new street of the town, open ground
    const street = await reply62(base, OUTSIDE, { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', evidence: STANDPOINT, at: { new: { name: "Tanner's Row", kind: 'site', parent: TOWN } }, with: null, open: true }] }); // Arch-P3/4: no standpoint (ADAPTED MOCK)
    assert.deepEqual([street.state.scene.at, street.rejected], ['loc.glassmere.tanners_row', []]);
    // a standpoint without any arrival out there: no street standpoint in the bath, and the narrator hears where he is
    const alone = await reply62(base, OUTSIDE, { scene: null, expected: {}, deltas: [] }); // Arch-P3/4: no standpoint (ADAPTED MOCK)
    assert.equal(alone.state.scene.at, BATH);
    assert.equal(alone.state.scene.focus ?? null, null, 'until 606540fb: the street standpoint is kept in the bathhouse');
    // Arch-P3/4 (§13.4.1, §13.8 "Standpunkte innerhalb eines Ortes", "Ankunftsbelege"): ['expected:standpoint_evidence'] and the
    // correction "Alaric is still at bathhouse …: the last reply's way out into Glassmere is not confirmed by an arrival there"
    // are gone with the standpoint and its arrival evidence → nothing refused, no correction (he is in the bath)
    assert.deepEqual([alone.rejected, alone.corrections], [[], []]);
    assert.doesNotMatch(alone.corrections.join('\n'), /did not voluntarily travel/);
});

// ------------------------------------------------------------------------------------------------ R3
test('R3 GO to the own town plus the same search: the search is done in that turn; inside and outside ends; one call, one roll, the time once', async () => {
    const { base, calls, r, outcome } = await turn61(GO_TOWN);
    assert.deepEqual(calls, ['plan']);
    assert.deepEqual(r.events.filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.seq, e.d.status, e.d.reason ?? null]).map((x) => x.slice(0, 2)), [[1, 'authorized'], [2, 'resolved']], 'until 606540fb: the search refused as "arrival pending"');
    assert.match(outcome.actions[0], /^1\. GOES — out into Glassmere to find a store to sell my loot at \(step 2\)\./);
    assert.match(outcome.actions[1], /^2\. FINDS — /);
    assert.deepEqual(r.events.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), [10]);
    assert.equal(r.events.filter((e) => e.t === 'pulse.rolled').length, 1);
    const goX = { ...X62L, expected: { 1: { arrived: true } } }; // Arch-P3/4: X62 → X62L (ADAPTED MOCK, above)
    const inside = await reply62(base, INSIDE, goX);
    assert.deepEqual([inside.state.scene.at, inside.state.scene.present.includes(MERCHANT), coin(inside.state), inside.rejected, inside.corrections], [SHOP, true, 132, [], []]);
    // .285 E4a (§6.2, X rule §3.6/1 in place of metInside): the outside variant's report has him out in the town, as in R1
    const outside = await reply62(base, OUTSIDE, { ...goX, scene: null, deltas: [{ ...X62.deltas[0], at: TOWN, open: null }] });
    assert.deepEqual([outside.state.scene.at, !!outside.state.entities[MERCHANT]], [TOWN, false]);
    // the planner is told the way out of the building into the town itself: .285 E3 (plan-c0.6) by the relation rule (exit, to
    // the place he comes out into) and the catalog that names it, in place of the LOCAL REACH line ("out of bathhouse by the
    // old laundry weir into Glassmere itself is go.to = the id of Glassmere")
    const user = plannerUser(planContext(s61(), content, buildCatalog(s61(), content)), 'x').split('\n');
    assert.equal(user.find((l) => l.startsWith('LOCAL REACH')), undefined);
    assert.match(RELATION_RULE, /exit to go out of a building, room or Dungeon part \(to: the place he comes out into\)/);
    assert.ok(user.find((l) => l.startsWith('HERE:')).includes('Glassmere › bathhouse by the old laundry weir (loc.glassmere.bathhouse_by_the_old_laundry_weir)'));
    assert.match(user.find((l) => l.startsWith('PLACES:')), /loc\.glassmere \(Glassmere, city in Caelreth\)/);
});

test('R3 counter-checks: an explicit stay and a limit hold; a fixed shop is the diagnosis of the end the story gives (.286); a trade that is closed keeps him out in the town', () => {
    const T = '*after i finish cleaning and washing my clothes i leave the Bath and look for a store to sell my loot at*';
    const orig = JSON.parse(PLAN61).commands;
    const search = (what, quote) => ({ ...SEARCH, what, quote });
    // he stays and asks (the planner's travel_frame "stay": directions only): no way out, the plain FINDS line, the bath holds
    // (.285 E2, Fachplan §3.2 R1/N2: a search command alone is a step; his stated stay is his limit, planner.js travel_frame)
    const stay = scripted('*i stay in the bath and ask the worker where i can sell my loot*', [search('where i can sell my loot', 'ask the worker where i can sell my loot')], X62L, INSIDE, { frame: 'stay' });
    assert.equal(stay.t.outcome.auth.tradeWalk, undefined);
    // Arch-P3/4 (§13.4.3, §13.7.3): FINDS "he decides where to go, nothing is entered …" → the one FINDS of a search (no
    // local step form); [BATH, merchant false] → he stays in the bath (no way of his: the shop line moves nobody), the
    // merchant's person line is read where he is (a person placed elsewhere snaps to the current place)
    assert.match(stay.lines, /FINDS — .*he may stop and choose, or go into a business that is open; nothing is bought, sold, priced or handed over yet/);
    assert.deepEqual([stay.at, stay.merchant], [BATH, true]);
    // a fixed shop of his own (GO): the physiker's shop is another shop, not a stop on the way – until .285 he did not get there,
    // whether the extractor reports the step arrived or (as the archived answer does) only a standpoint. .286 (open movement
    // authority): his own way ends where the story has him, in the physiker's shop with its merchant; the check is the diagnosis
    const fixed = [{ seq: 1, type: 'go', to: 'loc.glassmere.lantern_stone_sellers_shop', quote: "i leave the bath and go to the lantern-stone seller's shop" }, search('a store to sell my loot at', 'to sell my loot')];
    const fixedText = "*i leave the bath and go to the lantern-stone seller's shop to sell my loot*";
    const fixedGo = scripted(fixedText, fixed, X62L, INSIDE); // Arch-P3/4: X62 → X62L (ADAPTED MOCK)
    assert.equal(fixedGo.t.outcome.auth.tradeWalk, undefined);
    assert.deepEqual([fixedGo.at, fixedGo.merchant], [SHOP, true]);
    // Arch-P3/4 (§13.4.1, §13.8 "arrive mit Endpunkt-, Umfang-, Tor- und Chronologieprüfung"): the .286 diagnosis (cOpen "physiker's
    // shop on Tanner's Row is another shop than lantern-stone seller's shop") is gone with the endpoint check → the story's end
    // stands, nothing refused, no correction
    assert.deepEqual([fixedGo.rejected, fixedGo.corrections], [[], []]);
    const fixedArrived = scripted(fixedText, fixed, { ...X62L, expected: { 1: { arrived: true } } }, INSIDE); // Arch-P3/4: X62L
    assert.deepEqual([fixedArrived.at, fixedArrived.merchant], [SHOP, true]);
    // Arch-P3/4 (§13.4.1, §13.8): the cOpen diagnosis "… is not where his step goes" is gone → nothing refused, no correction
    assert.deepEqual([fixedArrived.rejected, fixedArrived.corrections], [[], []]);
    // the same fixed shop as a focus: no open search, the old local approach; his own way is named, not "did not travel"
    const fixedFocus = scripted("*i leave the bath and go to the lantern-stone seller's shop to sell my loot*", [{ seq: 1, type: 'go', to: { scene: "out of the bathhouse, to the lantern-stone seller's shop in Glassmere" }, quote: "i leave the bath and go to the lantern-stone seller's shop" }, search('a store to sell my loot at', 'to sell my loot')], X62L, INSIDE); // Arch-P3/4: X62L
    assert.equal(fixedFocus.t.outcome.auth.tradeWalk, undefined);
    // .285 (Fachplan Reise/Ort/Szene §3.2, §4.9): the approach out of the bath is a local step of his own; another shop was no
    // end of it (the turn end named it). .286: its end is where the story has him (diagnosis), never "did not voluntarily travel"
    assert.deepEqual([fixedFocus.at, fixedFocus.merchant], [SHOP, true]);
    // Arch-P3/4 (§13.4.3, §13.8): its search in the town lets the shop line put him there; the cOpen diagnosis is gone (nothing refused)
    assert.deepEqual(fixedFocus.rejected, []);
    assert.doesNotMatch(fixedFocus.corrections.join('\n'), /did not voluntarily travel/);
    // a smith: .285 (Fachplan §3.2 N2, V5): any open business he is met in ends his search – the physiker's shop is booked
    const smith = scripted('*i leave the bath and look for a smith to sell my loot to*', [orig[0], search('a smith to sell my loot to', 'look for a smith to sell my loot to')], X62L, INSIDE); // Arch-P3/4: X62L
    // .285 E4a (§3.1): the trades and the open state are the step's search (until E4a: auth.tradeWalk)
    // Arch-P3/4 (§13.4.3, §13.8 "Szenenfokus, lokale GO zu Mikroorten"): auth.local (the approach carrying the search) is gone →
    // the search is its own FINDS, naming the trade he looks for
    assert.match(smith.lines, /^2\. FINDS — Glassmere \(city\) has: blacksmith \/ armorer\./m);
    assert.deepEqual([smith.at, smith.merchant, smith.rejected], [SHOP, true, []]);
    // in the evening only the inns are open: the shop is closed now
    const evening = scripted(T, orig, X62L, INSIDE, { clock: Math.floor(s61().clock.minute / 1440) * 1440 + 20 * 60 });
    // Arch-P3/4 (§13.4.3, §13.8 "world.js passage-Ablehnungen", "lokale GO zu Mikroorten"): auth.local's search.open ['inn'] → the
    // FINDS tells the narrator what is open; the closed-shop refusal "arrive:passage:physiker's shop on Tanner's Row is closed now"
    // and [TOWN, false] are gone with the arrive checks → his search ends where the story has him, nothing refused
    assert.match(evening.lines, /^2\. FINDS — .*Most fronts are closing for the evening; inns and taverns stay open\./m);
    assert.deepEqual([evening.at, evening.merchant, evening.rejected], [SHOP, true, []]);
    // .285 (Fachplan §3.2 R1, V5): a search without a stated way out is its own way out of the bath into an open business;
    // a way out without a search keeps the old approach
    assert.equal(scripted('*i look for a store to sell my loot at*', [search('a store to sell my loot at', 'look for a store to sell my loot at')], X62L, INSIDE).at, SHOP); // Arch-P3/4: X62L
    const only = scripted('*i leave the bath*', [orig[0]], X62L, INSIDE); // Arch-P3/4: X62L
    assert.equal(only.t.outcome.auth.tradeWalk, undefined);
    // .286: until .285 he stayed in the bath (the old approach's end); now his way out ends where the story has him (diagnosis)
    // Arch-P3/4 (§13.4.3 "innerhalb eines Ortes: nichts gebucht", §13.8 .286 diagnosis removed): SHOP and cOpen → the way out is a
    // MOVES within the bath, no way of his and no search: the shop line moves nobody (as the well in r282 B03/C05), he stays in the
    // bath, nothing refused. Mechanik-Naturtest LOC-01 (M3-M-32051 #6): the physiker's shop is a place outside the bath he
    // stands in, one he did not choose (his words name no shop): the snap is now said – the narrator's correction of the
    // next turn (the overreach notice); where he is and what is refused stay as they were
    assert.deepEqual([only.at, only.rejected], [BATH, []]);
    assert.deepEqual(only.corrections, ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to physiker's shop on Tanner's Row without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]);
});

// ------------------------------------------------------------------------------------------------ H1
test('H1 M58 bath offer (services only): since Arch P1D both services are chosen in the panel like goods; opening and choosing book nothing', () => {
    const s = foldChat(chat, 59).state;
    const party = 'npc.bathhouse_worker', offer = 'offer.t58.3';
    const o = localOffers(s, party).find((x) => x.id === offer);
    assert.deepEqual(o.lines.map((l) => [l.id, l.price_gold]), [['l1', 8], ['l2', 5]]);
    // Arch P1D (Fachplan §13.2.3, ENT-417: "Dasselbe Angebots-HUD unterstützt solche Leistungen"): until P1D the panel
    // had no row for either service and sent him to the chat ("Dienste und Gebühren werden im Gespräch vereinbart")
    assert.deepEqual(offerRows(s, o).rows.map((r) => [r.line.id, r.max]), [['l1', 1], ['l2', 1]]);
    const before = structuredClone(s);
    const open = tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [] });
    assert.deepEqual([open.ok, open.reason], [false, 'Bei der gewünschten Ware eine Menge eintragen.']);
    // a chosen service is a purchase draft at its stored price; "Verhandeln" keeps asking for better terms
    const tub = tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [{ id: 'l1', units: 1 }] });
    assert.deepEqual([tub.ok, tub.selection?.total_gold, tub.selection?.terms?.[0]?.service], [true, 8, o.lines[0].service]);
    const ask = tradeDraft(s, content, { kind: 'trade.ask', party, offer, rows: [] });
    assert.equal(ask.ok, true);
    // UI-9 uses the same public role handle as the offer, without a catalog description.
    // The full proposal must ask about both services, without accepting either or exposing a private name.
    const expected = 'I ask Bathhouse Worker for better terms on private tub with hot water, clean linen and a private room at the back, common pool wash, no door. I have not accepted the deal.';
    assert.equal(ask.label, expected);
    const masked = structuredClone(s);
    Object.assign(masked.entities[party], { name: 'PrivateTestName', known_name: '' });
    assert.equal(tradeDraft(masked, content, { kind: 'trade.ask', party, offer, rows: [] }).label, expected);
    assert.deepEqual(s, before, 'opening and choosing book nothing');
});

test('H1 M52 primers: no quantity asks for one, one primer is "Kaufen · 80 gold"', () => {
    const s = foldChat(chat, 53).state;
    const party = 'npc.glassmereclerk', offer = 'offer.manuals.locglassmereguild_hall';
    const none = tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [] });
    assert.deepEqual([none.ok, none.reason], [false, 'Bei der gewünschten Ware eine Menge eintragen.'], 'until 606540fb: "Zuerst Ware und Menge auswählen."');
    const one = tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [{ id: 'strike', units: 1 }] });
    assert.deepEqual([one.ok, one.selection.total_gold], [true, 80]);
    assert.ok(offerRows(s, localOffers(s, party).find((x) => x.id === offer)).rows.every((r) => r.max >= 1), 'each primer has a quantity field');
});

test('H1 M59 purchase in the chat: the archived planner answers and the M60 extraction debit the 8 cp exactly once', async () => {
    const raws = rec(chat[59]).plan.raw;
    const base = structuredClone(chat.slice(0, 60));
    delete base[59].extra.avereth;
    const calls = []; let i = 0;
    const before = foldChat(base.slice(0, 59)).state;
    await prepareGenerationAsync(base, content, { llm: async (req) => { calls.push(req.purpose); return tradeText(raws[i++], before, content); } });
    // Handel Stufe 3: the archived first plan, translated, names the BOOK line (no repair); the purchase is booked with his
    // message and the M60 reply adds no second debit (R5)
    assert.equal(calls[0], 'plan');
    const c = [...base, structuredClone(chat[60])];
    delete c[60].extra.avereth; delete c[60].extra.display_text;
    processReplyAny(c, 60, content);
    await runExtraction(c, 60, content, async () => F.extractor['60'][0]);
    const all = c.slice(59).flatMap((m) => rec(m)?.events || []);
    assert.deepEqual(all.filter((e) => e.t === 'transaction.completed').map((e) => [e.d.offer, e.d.gold]), [['offer.t58.3', 8]]);
    assert.deepEqual(all.filter((e) => e.t === 'coin.changed').map((e) => e.d.delta), [-8]);
    assert.deepEqual([coin(foldChat(chat, 59).state), coin(foldChat(c).state)], [140, 132]);
});

// ------------------------------------------------------------------------------------------------ H2
test('H2 a mixed offer keeps its goods rows and gives a service its own reason; a lot bid is taken whole without fields', () => {
    const s = foldChat(chat, 53).state;
    const party = 'npc.glassmereclerk', offer = 'offer.manuals.locglassmereguild_hall';
    s.offers[offer].lines.push({ id: 'stamp', what: 'registration stamp', kind: 'service', service: 'other', qty: 1, price_gold: 5, terms: 'firm', condition: null });
    const o = localOffers(s, party).find((x) => x.id === offer);
    assert.deepEqual(offerRows(s, o).rows.map((r) => r.line.id), ['strike', 'bolt', 'guard', 'ward', 'mend'].filter((id) => o.lines.some((l) => l.id === id)));
    assert.equal(tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [] }).reason, 'Bei der gewünschten Ware eine Menge eintragen.');
    assert.equal(tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [{ id: 'bolt', units: 1 }] }).selection.total_gold, 80);
    // the Guild's own (canon) offer: its fee-like service stays in the chat (Arch P1D: only the wording of the reason changed)
    assert.equal(tradeDraft(s, content, { kind: 'trade.accept', party, offer, rows: [{ id: 'stamp', units: 1 }] }).reason, 'Gebühren, Arbeit für die Gegenseite und Angebote unter Bedingungen werden im Gespräch vereinbart.');
    // User08's lot bid: no field to fill, the panel takes the whole lot (ui_trade.js selectedLot) and it is valid
    const u8 = foldChat(JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user08_205_trade.json.gz', import.meta.url)))).chat).state;
    const lot = localOffers(u8, 'npc.npchide_buyer').find((x) => x.id === 'offer.t60.3');
    assert.deepEqual(offerRows(u8, lot), { lot: true, rows: [] });
    const whole = tradeDraft(u8, content, { kind: 'trade.accept', party: 'npc.npchide_buyer', offer: lot.id, rows: lot.lines.map((l) => ({ id: l.id, units: l.qty })) });
    assert.equal(whole.ok, true, whole.reason);
});
