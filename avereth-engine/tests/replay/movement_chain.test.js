// Fachplan Reise/Ort/Szene (main: recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md, Fassung 3.1) – E0 acceptance
// frame. Every case runs one player turn over the full data path (tests/helpers/movement_chain.js) and checks the hard
// criteria AK1–AK5 (§10.1): one consistent end state that survives the save, a next turn that builds on it, a narrator
// who knows where Alaric is, every told consequence booked or said to have not happened (player line in the same turn),
// the real protections intact. Place ids, a complete movement and rejection counts are target values (Zielwerte): their
// cases are separate and stay `todo` until the stage that is to reach them; a target value is no hard criterion.
// A case red on the product base .284 (0fe1ba53) carries `todo` with the stage that turns it green (documented in
// docs/BUILD_285_REISE_ORT_SZENE.md); a protection case is green from the start.
// Originals: User25 (testrun_10b/user-20261203-033638-284, byte-exact chat), User24 (tests/v4/fixtures/user24_originals),
// User22 (tests/v4/fixtures/user22_277). Synthetic answers are marked as such in the case name.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
    content, loadChat, playTurn, observe, archivedAnswers, archivedReport, proseOf, toldPlaces, missed,
    assertAK1, assertAK2, assertAK3, assertAK4, PLAN, EXTRACT,
} from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';

const U25 = loadChat(new URL('./movement/user25_284.jsonl.gz', import.meta.url));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));

const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
const DEN_SIGN = 'thread.t8.1';
const GLASSMERE = 'loc.glassmere';
const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const LANTERN = 'loc.glassmere.lantern_stone_sellers_shop';

/** All hard criteria AK1–AK4 at once; AK5 is the case's own protection. */
function hard(o, report, { notWithPc = [] } = {}) {
    assertAK1(o, { notWithPc });
    assertAK2(o);
    assertAK3(o, report);
    assertAK4(o, report);
}
/**
 * .286 the open movement authority (content/rules.json movement.authority "open", world.js opensEnd): an arrival of his own step
 * that the end check of .285 refused (another place than he chose, past his limit, beyond the area of his way, an adapter's
 * frame) is booked where the report puts him; the check stays as diagnosis (extract.applied c_open). A case that named such a
 * refusal names it as that diagnosis now, with the class .285 refused it by. Place identity, one new place per step, real
 * obstacles (blocked), a step's condition, Dungeon, PULSE, combat and no_go stay as they were.
 */
const openEnds = (o) => (o.record?.events || []).find((e) => e.t === 'extract.applied')?.d?.c_open || [];
function opened(o, cls, to = o.state.scene.at) {
    assert.ok(openEnds(o).some((x) => x.cls === cls && (to == null || x.to === to)), `.286 open: the ${cls} end check for ${to} kept as diagnosis – ${JSON.stringify(openEnds(o).map((x) => [x.cls, x.to]))}`);
}
/** Creatures this turn brought into being (they belong to where the reply told them). */
const newCreatures = (before) => (e, id) => e.kind === 'creature' && !before.entities?.[id];
const rejectedRules = (o) => (o.record?.rejected || []).map((x) => `${x.type}:${x.rule}`);

// ------------------------------------------------------------------------------------------------ User25 M21/M22 (A1, A2)
const den = async (swipe, { extract = null, plan = null } = {}) => {
    const t = await playTurn(U25.slice(0, 21), U25[21], proseOf(U25[22], swipe), { plan, extract: extract ?? archivedAnswers(U25[22], swipe) });
    return { t, o: await observe(t.chat, t.x) };
};

test('A1a User25 M21/M22 as chosen (original P and X): one reality at the end of the turn (AK1–AK5)', async () => {
    const report = archivedReport(U25[22], 1);
    const before = foldChat(U25, 21).state;
    const { t, o } = await den(1);
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    hard(o, report, { notWithPc: [newCreatures(before)] });
    // AK5: not inside the den, no fight
    assert.ok(!/interior|inside|chamber/i.test(o.state.places[o.state.scene.at].name));
    assert.equal(o.state.encounter, null);
});

test('A1a target: the den mouth is booked as the shown anchor\'s place with its slab and overhang (Arch-Paket 2: no way in to a room)', async () => { // .284 red, E1 green
    const { o } = await den(1);
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /den mouth/i);
    assert.equal(at.parent, HABITAT);
    assert.equal(at.realizes, DEN_SIGN);
    assert.deepEqual(rejectedRules(o).filter((r) => /^(?:arrive|time|feature|passage|thread):/.test(r)), []);
    // .286: the way into the den's interior was known (a link). Arch-Paket 2 (Fachplan §13.3.3, §13.8): the den is one
    // persistent place with a told inside; the slab (obstacle) and the overhang (hazard) are its features with their checks
    assert.deepEqual(Object.values(o.state.features || {}).filter((f) => f.at === at.id).map((f) => [f.kind, f.stat, f.status]), [['obstacle', 'AGI', 'active'], ['hazard', 'AGI', 'active']]);
    assert.ok(!Object.values(o.state.places).some((p) => p.parent === at.id), 'no room of the den');
});

test('A2a User25 M22 first version: he stays in the hunting ground with his standpoint, no line contradicts it', async () => { // .284 red, E1 green
    // .284 tells the player and the narrator that the place he stands at "was not reached" (the refused arrival names
    // his own place): AK3/AK4 red until the turn end record (Fachplan §4.9)
    const report = archivedReport(U25[22], 0);
    const { o } = await den(0);
    assert.equal(o.state.scene.at, HABITAT);
    assert.ok(o.state.scene.focus, 'his standpoint at the den mouth stays');
    hard(o, report);
});

test('A2b User25 M22: changing the swipe and back restores each version exactly', async () => {
    const { t } = await den(1);
    const chat = t.chat;
    const reply = chat[t.x];
    const first = JSON.stringify(foldChat(chat).state);
    // ST swipes: the reply keeps its versions, the active one carries the record
    reply.swipes = [reply.mes, proseOf(U25[22], 0)];
    reply.swipe_info = [{ extra: structuredClone(reply.extra) }, { extra: {} }];
    reply.swipe_id = 1; reply.mes = reply.swipes[1]; reply.extra = {};
    const { processReplyAny, runExtraction } = await import('../../src/v4/runtime.js');
    processReplyAny(chat, t.x, content, {});
    await runExtraction(chat, t.x, content, async () => JSON.stringify(archivedReport(U25[22], 0)));
    const second = foldChat(chat).state;
    assert.equal(second.scene.at, HABITAT);
    reply.swipe_id = 0; reply.mes = reply.swipes[0]; reply.extra = structuredClone(reply.swipe_info[0].extra);
    assert.equal(JSON.stringify(foldChat(chat).state), first, 'the first version folds exactly as before');
    assert.ok(!Object.values(second.places).some((p) => p.realizes), 'no anchor binding of the other version');
    // A13 (E1): the binding of the den mouth to its sign belongs to the chosen version only, and comes back with it
    const back = foldChat(chat).state;
    assert.ok(Object.values(back.places).some((p) => p.realizes === DEN_SIGN));
});

// ------------------------------------------------------------------------------------------------ User25 M17/M18 (A3)
const tracks = async (swipe, { extract = null, plan = null } = {}) => {
    const t = await playTurn(U25.slice(0, 17), U25[17], proseOf(U25[18], swipe), { plan, extract: extract ?? archivedAnswers(U25[18], swipe) });
    return { t, o: await observe(t.chat, t.x) };
};

test('A3a User25 M18 first version: the found den with its wolves is one reality (AK1–AK5)', async () => { // .284 red, E1 green
    // .284: the den is booked, its two wolves and their awareness are dropped for the reply's global scene (B3) while
    // the player reads them: a silent divergence (AK4)
    const report = archivedReport(U25[18], 0);
    const { o } = await tracks(0);
    hard(o, report);
    assert.equal(o.state.encounter, null, 'AK5: no fight from the wolves\' awareness alone');
});

test('A3a target: the den is the open discovery of his search, the wolves are there and aware of him', async () => { // .284 red, E1 green
    const before = foldChat(U25, 17).state;
    const { o } = await tracks(0);
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /wolf den/i);
    assert.equal(at.parent, HABITAT);
    const wolves = Object.keys(o.state.entities).filter((id) => newCreatures(before)(o.state.entities[id], id));
    assert.ok(wolves.length >= 1 && wolves.every((id) => o.state.scene.present.includes(id)));
});

test('A3b User25 M18 as chosen: the hunting ground with one wolf and its attack (AK1–AK5)', async () => {
    const report = archivedReport(U25[18], 1);
    const { o } = await tracks(1);
    hard(o, report);
    assert.equal(o.state.scene.at, HABITAT);
    assert.ok(o.state.encounter, 'the wolf attacks as in the original');
});

// ------------------------------------------------------------------------------------------------ T14 told, not booked
// User25 M15/M16: the HUD journey to the hunting ground, the original reply, and the extractor answering it wrongly.
const hunt = async (report, repairs = 0) => {
    const extract = [EXTRACT(report), ...Array.from({ length: repairs }, () => ({ purpose: 'extract_repair', content: JSON.stringify(report) }))];
    const t = await playTurn(U25.slice(0, 15), U25[15], U25[16].mes, { extract });
    return { t, o: await observe(t.chat, t.x) };
};
const huntReport = () => archivedReport(U25[16]);
/** The original answer without the arrival (the story still tells it). */
const withoutArrival = (expected) => { const r = huntReport(); r.deltas = r.deltas.filter((d) => d.type !== 'arrive'); r.expected = expected; return r; };
const toldHunt = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT }] };

test('T14 control: the original HUD journey arrives and nothing is to reconcile', async () => {
    const { o } = await hunt(huntReport());
    assert.equal(o.state.scene.at, HABITAT);
    hard(o, huntReport());
});

test('T14 (i) the extractor leaves the told arrival out entirely: the end state is said to player and narrator', async () => { // .284 red, E1 green
    const { o } = await hunt(withoutArrival({}), 2);
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

test('T14 (ii) the extractor answers "not arrived" against the story: the end state is said to player and narrator', async () => { // .284 red, E1 green
    const { o } = await hunt(withoutArrival({ 1: { arrived: false } }));
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

test('T14 (iii) only the receipt reports the arrival: the end state is said to player and narrator', async () => { // .284 red, E1 green
    const { o } = await hunt(withoutArrival({ 1: { arrived: true } }));
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

// ------------------------------------------------------------------------------------------------ User24 (A4, A15)
const glassmere = async (playerText, commands, prose, report) => {
    const t = await playTurn(U24.slice(0, 61), playerText, prose, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};

test('A4 User24 M61/M62 as played: inside the physiker\'s shop with the merchant (AK1–AK5)', async () => {
    const t = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { extract: archivedAnswers(U24[62]) });
    const o = await observe(t.chat, t.x);
    hard(o, archivedReport(U24[62]));
    assert.equal(o.state.scene.at, PHYSIKER);
});

test('A4 N2 target: an active search for a trade without a stated way out of the bath leads into an open business', async () => { // .285 E1 red, E2 green
    const search = { seq: 1, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at' };
    const { t, o } = await glassmere('*after the bath i look for a store to sell my loot at*', [search], U24[62].mes, archivedReport(U24[62]));
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    assert.equal(o.state.scene.at, PHYSIKER);
    assert.ok(o.state.scene.present.includes('npc.physiker_tanners_row'), 'the merchant is there');
    hard(o, archivedReport(U24[62]));
});

test('A4 protection: he stays in the bath and asks – the planner\'s stay frame keeps a search command from being a step (synthetic P)', async () => {
    const ask = { seq: 1, type: 'activity', kind: 'search', what: 'where i can sell my loot', minutes: null, until: null, quote: 'ask the worker where i can sell my loot' };
    const t = await playTurn(U24.slice(0, 61), '*i stay in the bath and ask the worker where i can sell my loot*', U24[62].mes,
        { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [ask], travel_frame: 'stay' }) }], extract: [EXTRACT(archivedReport(U24[62]))] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, BATH);
    hard(o, archivedReport(U24[62]), { notWithPc: ['npc.physiker_tanners_row'] });
});

test('A4 M59/M60 as played: paying for the private tub is no step – the private room the reply tells is not reached, reconciled', async () => {
    const t = await playTurn(U24.slice(0, 59), U24[59], U24[60].mes, { extract: archivedAnswers(U24[60]) });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, BATH);
    hard(o, archivedReport(U24[60]));
});

test('A15 a shop he chose and another shop the story took him into: .286 he is in that shop, the other choice kept as diagnosis (synthetic X)', async () => {
    const go = { seq: 1, type: 'go', to: LANTERN, quote: 'i go to the lantern stone seller' };
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const { o } = await glassmere('*i go to the lantern stone seller*', [go], 'He walked out along Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    // .285: another shop than the chosen one was no stop short of it (refused); .286: his own way ends where the story has him
    assert.equal(o.state.scene.at, PHYSIKER);
    opened(o, 'way');
    hard(o, report);
});

// ------------------------------------------------------------------------------------------------ User22 M7/M8 (A5, A8/T12)
const counter = async (report, prose = U22[8].mes) => {
    const t = await playTurn(U22.slice(0, 7), U22[7], prose, { extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};

test('A5 User22 M7/M8 the counter: a standpoint in the guild hall, the registration runs (AK1–AK5)', async () => {
    const before = foldChat(U22, 7).state;
    const { o } = await counter(archivedReport(U22[8]));
    hard(o, archivedReport(U22[8]));
    assert.equal(o.state.scene.at, before.scene.at, 'no place of its own for the counter');
    assert.ok(o.state.offers?.['offer.registration'], 'the registration runs');
});

test('A5 a back room the story took him into from the counter: Arch-Paket 2 the hall itself, no room of its own (synthetic X)', async () => {
    const before = foldChat(U22, 7).state;
    const report = archivedReport(U22[8]);
    report.deltas.unshift({ scene: null, seq: 7, type: 'arrive', at: { new: { name: 'the records room behind the counter', kind: 'interior', parent: before.scene.at } }, evidence: 'Ink first' });
    report.deltas.push({ scene: null, seq: 8, type: 'person.new', id: null, name: 'Archivist Pell', role: 'archivist', evidence: 'Ink first' });
    const { o } = await counter(report);
    // .285: not entered; .286: the records room made once inside the hall. Arch-Paket 2 (Fachplan §13.3.3, §13.8): a room
    // of an ordinary building is the story's, not a place: he is in the guild hall, no place is made, the registration
    // still runs (the synthetic archivist's person.new lacks its ref and is refused as schema under either rule)
    assert.equal(o.state.scene.at, before.scene.at);
    assert.equal(Object.keys(o.state.places).length, Object.keys(before.places).length, 'no place for the records room');
    assert.ok(o.state.offers?.['offer.registration'], 'the registration runs');
    hard(o, report);
});

test('A8/T12 protection: a standpoint approach does not become a newly invented market (synthetic X)', async () => { // .284 red, E1 green
    // .284 keeps him at the counter, but the parser refuses the arrival as `schema`: no NOT ARRIVED line, no WHERE note,
    // no history mark (B17) – the end state is consistent and silent (AK3/AK4)
    const before = foldChat(U22, 7).state;
    const town = before.places[before.scene.at]?.parent;
    const report = archivedReport(U22[8]);
    report.deltas.unshift({ scene: null, seq: 7, type: 'arrive', at: { new: { name: 'the lamp market', kind: 'site', parent: town, open: true } }, evidence: 'Ink first' });
    report.deltas.push({ scene: null, seq: 8, type: 'person.new', id: null, name: 'Oil-seller Dunn', role: 'merchant', evidence: 'Ink first' });
    const { o } = await counter(report);
    assert.equal(o.state.scene.at, before.scene.at, 'AK5: no PC position at the invented market');
    hard(o, report, { notWithPc: [(e) => /dunn/i.test(e.name || '')] });
});

// ------------------------------------------------------------------------------------------------ search (T3, A14, T13)
const SEARCH17 = () => JSON.parse(U25[17].extra.avereth.plan.raw[0]).commands;
const search = async (report, prose) => {
    const t = await playTurn(U25.slice(0, 17), U25[17], prose, { plan: [PLAN(SEARCH17())], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
const CAVE = (parent, name = 'a shallow cave under the ridge') => ({ seq: 2, type: 'arrive', at: { new: { name, kind: 'site', parent } }, evidence: 'came to a shallow cave under the ridge' });
const CAVE_PROSE = 'The tracks ran up the ridge. Alaric came to a shallow cave under the ridge, its floor scattered with old bones.';

test('T3 a first discovery of his search without a shown anchor is booked (synthetic X)', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 20, evidence: 'The tracks ran up the ridge' }, CAVE(HABITAT)] };
    const { o } = await search(report, CAVE_PROSE);
    assert.match(o.state.places[o.state.scene.at].name, /cave/i);
    assert.equal(o.state.places[o.state.scene.at].parent, HABITAT);
    hard(o, report);
});

test('A14/T3 protection: his search does not take him into another settlement – .286 a known third town stays binding under the open authority (synthetic X)', async () => { // .284 red, E1 green
    // .284: a search (auth.roam) lets any told arrival through (B12)
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 20, evidence: 'The tracks ran' },
        { seq: 2, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' },
        { seq: 3, type: 'person.new', id: null, name: 'Gate-warden Hollis', role: 'gate warden', evidence: 'came out at the gate of Alderwatch' }] };
    const { o } = await search(report, 'The tracks ran back along the road. Alaric came out at the gate of Alderwatch, where Gate-warden Hollis waved him through.');
    // .286: Alderwatch is a known town that is neither where he stood nor where his way went – a journey of its own (its road,
    // its PULSE): the end check stays binding there (world.js opensEnd)
    assert.equal(o.state.scene.at, HABITAT, 'AK5: no voluntary change into another settlement by a search');
    assert.deepEqual(openEnds(o), []);
    hard(o, report, { notWithPc: [(e) => /hollis/i.test(e.name || '')] });
});

test('T13 one end place per step: three new unbound places of one search, only the last is his (synthetic X)', async () => { // .284 red, E1 green
    const report = { scene: null, expected: {}, deltas: [
        CAVE(HABITAT, 'a fallen beech'), CAVE(HABITAT, 'a dry streambed'), CAVE(HABITAT, 'a shallow cave under the ridge'),
    ].map((d, i) => ({ ...d, seq: i + 1 })) };
    const { o } = await search(report, 'He passed a fallen beech, crossed a dry streambed and came to a shallow cave under the ridge.');
    assert.match(o.state.places[o.state.scene.at].name, /cave/i);
    assert.ok(!Object.values(o.state.places).some((p) => /fallen beech|dry streambed/i.test(p.name)), 'the passed unbound places are not made');
    hard(o, { expected: {}, deltas: [report.deltas[2]] });
});

// ------------------------------------------------------------------------------------------------ no movement (A16)
test('A16 original form: no planner command, the story walks him off – he stays, reconciled (synthetic X)', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch', evidence: 'walked back to Alderwatch' }] };
    const t = await playTurn(U25.slice(0, 21), '*i think about the wolves*', 'Alaric walked back to Alderwatch, thinking about the wolves.', { plan: [PLAN([])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, HABITAT, 'AK5: no movement without his choice');
    hard(o, report);
});

// ------------------------------------------------------------------------------------------------ later stages
// The contract cases need the stage's new fields; their answers are written with the stage (Soll before the code). The E3
// contract cases (A1b, T5, A16 and the planner's after, guide, alone) are in the section "E3: the planner contract" below.
// ------------------------------------------------------------------------------------------------ User17 M17/M18 (A9, A11)
// Prefix: the archived records of tests/replay/location/user17.json.gz up to M16 (on the road west of Alderwatch); M17 his own
// archived GO "i ignore it and continue onward to the catacombs" (reach by name); the reply's prose is M18's.
const U17 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./location/user17.json.gz', import.meta.url))));
const CATACOMBS = 'loc.old_crown_catacombs';
const U17_PLAN = U17.answers[17].map((a) => ({ purpose: a.purpose, content: a.content }));
const ossler = (at) => ({ seq: 2, type: 'person.new', ref: 'npc.ossler', name: 'Ossler', role: 'yard keeper', desc: ['older man with a bad back, trimming grass with a short hook-blade'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', ...(at ? { at } : {}) });
const SHRINE = { new: { name: 'Broken-towered shrine above the ford', kind: 'site', parent: 'realm.valedorn_crown' } };
const gateTurn = async (report, { prefix = U17.messages.slice(0, 17), prose = U17.messages[18].mes } = {}) => {
    const t = await playTurn(prefix, U17.messages[17], prose, { plan: U17_PLAN, extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};
const movesOf = (o) => (o.record?.events || []).find((e) => e.t === 'extract.applied')?.d?.moves ?? null;
const chapels = (o) => Object.values(o.state.places).filter((p) => /chapel|shrine/i.test(p.name));

test('A9 contract X: the chapel told in other words with at = the Dungeon is its gate – no second chapel, no repair (synthetic X)', async () => {
    const report = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] };
    const { t, o } = await gateTurn(report);
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no repair call');
    hard(o, report);
    assert.equal(o.state.scene.at, CATACOMBS);
    assert.deepEqual(chapels(o), [], 'no second chapel');
    assert.ok(o.state.scene.present.includes('npc.ossler'));
    assert.equal(movesOf(o), null, 'the gate by its id is no fallback');
});

test('A9 contract X: realizes = the Dungeon binds the shrine as described to the gate, in every reference (I3, synthetic X)', async () => {
    const report = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: SHRINE, realizes: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler({ new: SHRINE.new.name })] };
    const { t, o } = await gateTurn(report);
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no repair call (.284/E1: one extract_repair and a refusal)');
    hard(o, report);
    assert.equal(o.state.scene.at, CATACOMBS);
    assert.deepEqual(chapels(o), [], 'no second chapel');
    assert.ok(o.state.scene.present.includes('npc.ossler'));
});

test('A9 original M18: the chapel the report connects by its own way into the Dungeon is its gate – bound without its id by the gate\'s names, the fallback E4a keeps (§6.2; review parity-0), and counted (moves.gate_alias)', async () => {
    const report = JSON.parse(U17.answers[18][0].content);
    const { o } = await gateTurn(report);
    assert.equal(o.state.scene.at, CATACOMBS);
    assert.deepEqual(chapels(o), []);
    assert.deepEqual(movesOf(o), { gate_alias: 1 });
});

test('A9 protection: a foreign wayside shrine reported as not arrived is a real halt, never the gate (synthetic X)', async () => {
    const estate = { new: { name: 'Roadside shrine-chapel by the ford road', kind: 'site', parent: 'realm.valedorn_crown' } };
    const report = { expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: estate, evidence: 'The chapel ruin sat above the water on a low rise' }] };
    const { o } = await gateTurn(report);
    hard(o, report);
    assert.equal(o.state.places[o.state.scene.at].name, estate.new.name);
    assert.equal(o.state.scene.approaching, CATACOMBS);
});

test('A11 the gate full: a walk to the Dungeon the story carries inside ends at its gate; nothing of the inside is with him (V6, synthetic prose/X)', async () => {
    // precondition (as patch81 amendContract): the Catacombs hold nobody more, in the booking of their establishment
    const prefix = structuredClone(U17.messages.slice(0, 17));
    for (const e of prefix[15].extra.avereth.events) if (e.t === 'dungeon.established' && e.d.dungeon.id === CATACOMBS) e.d.dungeon.capacity = 0;
    const prose = 'Alaric walks on to the ruined chapel above the ford and goes straight down the stair beneath the altar slab into the first hall of the catacombs. A pale man in grey robes waits between the pillars.';
    const report = { expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: `${CATACOMBS}.l1_s1`, evidence: 'goes straight down the stair beneath the altar slab into the first hall of the catacombs' },
        { seq: 2, type: 'person.new', ref: 'npc.grey_man', name: null, role: 'pale man in grey robes', desc: ['pale man in grey robes'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT' }] };
    const { t, o } = await gateTurn(report, { prefix, prose });
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] });
    hard(o, report, { notWithPc: [(e) => /grey robes/.test([e.name, ...(e.descriptors || [])].join(' '))] });
    assert.equal(o.state.scene.at, CATACOMBS, 'he did reach the gate (.284/E1: back on the road)');
    assert.ok(!Object.keys(o.state.places).some((id) => id.startsWith(`${CATACOMBS}.`)), 'no part of it made');
    assert.ok(!(o.record?.events || []).some((e) => e.t === 'dungeon.part'));
    assert.ok((o.record?.corrections || []).some((l) => /^Alaric is at Old Crown Catacombs: .*he did not go in\.$/.test(l)));
    assert.ok(o.where.some((l) => /did not get to part 1 of level 1/.test(l)), 'the bridge names the inside he did not reach');
});
test('A13 the A1a turn with its anchor binding survives the save round trip; a compacted reply shows the same player line again', async () => {
    const { t, o } = await den(1);
    assertAK1(o);
    assert.ok(Object.values(o.state.places).some((p) => p.realizes === DEN_SIGN));
    // a reply whose display was compacted is drawn again from its record: the turn end gives the same line (§3.8, §4.9)
    // .286: a turn whose told arrival is not booked – the story walks him off without a step of his own (no_go; the search of
    // .285, whose end the open authority books now, no longer leaves one)
    const r = { t: await playTurn(U25.slice(0, 21), '*i think about the wolves*', 'Alaric came out at the gate of Alderwatch.',
        { plan: [PLAN([])], extract: [EXTRACT({ scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' }] })] }) };
    const { rec } = await import('../../src/host.js');
    const { restoreStoredReply } = await import('../../src/v4/runtime.js');
    const record = rec(r.t.chat[r.t.x]);
    const line = record.panel.split('\n').find((l) => l.includes('NOT ARRIVED'));
    assert.ok(line && record.end?.missed?.length);
    delete record.panel; delete record.hud;
    assert.ok(restoreStoredReply(r.t.chat, r.t.x, content, { before: (c, i) => foldChat(c, i) }));
    assert.ok(rec(r.t.chat[r.t.x]).panel.includes(line), 'the same NOT ARRIVED line from the stored turn end');
    assert.ok(t.chat.length);
});

test('T2 the outside actually reached; an inside reported against its parent only – Arch-Paket 2: that parent, made once (synthetic X)', async () => {
    const mouth = { new: { name: 'the den mouth', kind: 'site', parent: HABITAT } };
    // reached: the reply reports him at the mouth – it is booked as the sign's place, out in the open
    const at = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: mouth, open: true, evidence: 'The prints led him upslope' }] };
    const a = await den(1, { extract: [EXTRACT(at)] });
    assert.match(a.o.state.places[a.o.state.scene.at].name, /den mouth/);
    assert.equal(a.o.state.places[a.o.state.scene.at].realizes, DEN_SIGN);
    // parent only: the reply reports only the room inside, the mouth as its parent – no outside place is made up
    const inside = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the den\'s inner chamber', kind: 'interior', parent: mouth } }, evidence: 'The prints led him upslope' }] };
    const b = await den(1, { extract: [EXTRACT(inside)] });
    // .285: neither the room nor its parent was made, he stayed on the road; .286 ("i walk into the den"): his own step ended
    // in the inner chamber, its mouth made once as its parent. Arch-Paket 2 (Fachplan §13.3.3): the chamber is the den's told
    // inside – he is at the den mouth, made once, the sign's place
    assert.match(b.o.state.places[b.o.state.scene.at].name, /den mouth/);
    assert.equal(b.o.state.places[b.o.state.scene.at].realizes, DEN_SIGN);
    assert.equal(Object.values(b.o.state.places).filter((p) => /den mouth/.test(p.name)).length, 1, 'one den mouth');
    assert.ok(!Object.values(b.o.state.places).some((p) => /inner chamber/.test(p.name)), 'no room of the den');
    hard(b.o, inside);
});
test('T5 several anchors: back to the old den mouth by his words while newer signs are open; no second den mouth (synthetic P/X)', async () => {
    const first = await den(1);
    const mouth = first.o.state.scene.at;
    // he goes back down to the road (the known place around the den mouth: a way to it, his step's goal; an approach ends
    // at a standpoint or a sign's place, never in the place around it, §3.2); the reply shows two new signs there
    const signs = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back down' },
        { seq: 2, type: 'thread', id: null, kind: 'sign', status: 'open', text: 'Old smoke stains mark a cleft in the ridge above the road' },
        { seq: 3, type: 'thread', id: null, kind: 'sign', status: 'open', text: 'A trampled line of fern runs east toward the stream' }] };
    const down = await playTurn(first.t.chat, '*i climb back down to the road*', 'He climbed back down to the road. Old smoke stains marked a cleft in the ridge above the road, and a trampled line of fern ran east toward the stream.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }])], extract: [EXTRACT(signs)] });
    const d = await observe(down.chat, down.x);
    assert.equal(d.state.scene.at, HABITAT);
    const { marksOf } = await import('../../src/v4/movement.js');
    const open = marksOf(d.state, content).map((m) => m.id);
    assert.ok(open.length >= 2 && !open.includes(DEN_SIGN), `newer signs are open, the den sign is a place now: ${open.join(', ')}`);
    // back to the den mouth: the known place the old sign became
    const again = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: mouth, evidence: 'He went back up to the den mouth' }] };
    const back = await playTurn(down.chat, '*i go back up to the den mouth*', 'He went back up to the den mouth.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the den mouth' }, quote: 'i go back up to the den mouth' }])], extract: [EXTRACT(again)] });
    const o = await observe(back.chat, back.x);
    assert.equal(o.state.scene.at, mouth);
    assert.equal(Object.values(o.state.places).filter((p) => /den mouth/.test(p.name)).length, 1, 'no second den mouth');
    hard(o, again);
});

test('T6 an activity is no journey: no minimum time, no road halt, his told minutes stand (original P, synthetic X)', async () => {
    const report = { scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [{ seq: 1, type: 'time', during: 'travel', minutes: 20, evidence: 'The tracks ran up the ridge' }, CAVE(HABITAT)] };
    const before = foldChat(U25, 17).state;
    const { o } = await search(report, CAVE_PROSE);
    assert.deepEqual(rejectedRules(o).filter((r) => r.startsWith('time:')), [], 'no time refusal for the told minutes');
    assert.deepEqual(o.state.last.outcome.auth.gos, [], 'no way of travel');
    assert.ok(o.state.clock.minute - before.clock.minute <= content.rules.time.default_cap_min + 60, 'no travel minimum added');
    assert.ok(!o.record.events.some((e) => e.t === 'scene.moved' && /^On the way to/.test(e.d?.place || '')), 'no road stop');
});

test('T7 parser and persistence: realizes, step and expected.approach.at are read without a repair; an unknown realizes binds nothing (synthetic X)', async () => {
    const mouth = { new: { name: 'the den mouth', kind: 'site', parent: HABITAT } };
    const full = { scene: null, expected: { 1: { standpoint: null, at: mouth } }, deltas: [{ seq: 1, type: 'arrive', at: mouth, open: true, realizes: DEN_SIGN, step: 1, evidence: 'The prints led him upslope' }] };
    const a = await den(1, { extract: [EXTRACT(full)] });
    assert.deepEqual(a.t.asked.extract, ['extract'], 'no repair for the new fields');
    assert.equal(a.o.state.places[a.o.state.scene.at].realizes, DEN_SIGN);
    assertAK1(a.o);
    // a realizes that is no open sign of this area is no binding: the approach then has its one sign as before
    const wrong = { ...full, deltas: [{ ...full.deltas[0], realizes: 'thread.t99.9' }] };
    const b = await den(1, { extract: [EXTRACT(wrong)] });
    assert.equal(b.o.state.places[b.o.state.scene.at]?.realizes ?? null, DEN_SIGN);
    // without any new field the old answer stays whole (no repair)
    const plain = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: mouth, evidence: 'The prints led him upslope' }] };
    const c = await den(1, { extract: [EXTRACT(plain)] });
    assert.deepEqual(c.t.asked.extract, ['extract']);
});

test('4.8 invariant: on Ruleset 2 every movement form of the planner path and the HUD keeps auth.c; the log scan finds no step without it', async () => {
    const { messageEvents, rec } = await import('../../src/host.js');
    const { scanChat } = await import('../../src/validate.js');
    for (const [at, turn] of [[15, 'HUD journey'], [17, 'search'], [21, 'approach']]) {
        const t = await playTurn(U25.slice(0, at), U25[at], proseOf(U25[at + 1], at === 17 ? 1 : at === 21 ? 1 : null), { extract: archivedAnswers(U25[at + 1], at === 15 ? null : 1) });
        const o = foldChat(t.chat, t.u + 1).state.last.outcome;
        assert.equal(o.auth.c, true, `${turn}: auth.c`);
        assert.ok((o.auth.gos || []).length + (o.auth.local || []).length > 0, `${turn}: a step`);
        assert.deepEqual(scanChat(t.chat, { eventsOf: messageEvents, recordOf: rec }).filter((x) => /planner path/.test(x)), []);
    }
});
// T10 (R1, P1, N2): from the bath, an active search for a merchant without a stated way out (synthetic X)
const LOOK = { seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' };
const COPPER = { new: { name: 'The Copper Lantern', kind: 'site', parent: GLASSMERE } };
const LANTERN_PROSE = 'He asked the bath worker and followed her directions down Tanner\'s Row. He pushed open the door of the Copper Lantern and stepped inside. Behind the counter a merchant named Hesk looked up from his ledger.';
test('T10 (a) a generic new shop and its merchant introduced later in the reply: he is inside with the merchant (P1)', async () => {
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: COPPER, open: false, evidence: 'He pushed open the door of the Copper Lantern and stepped inside' },
        { seq: 2, type: 'person.new', ref: 'Hesk', name: 'Hesk', role: 'merchant', desc: ['a lean man with an ink-stained ledger'], present: true, evidence: 'a merchant named Hesk looked up from his ledger' }] };
    const { t, o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], LANTERN_PROSE, report);
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract'] }, 'AK5: no further provider call');
    assert.match(o.state.places[o.state.scene.at].name, /Copper Lantern/);
    assert.ok(o.state.scene.present.some((id) => /hesk/i.test(o.state.entities[id]?.name || '')), 'the merchant is there');
    hard(o, report);
});
test('T10 (b) a private house is no business (P1): .286 his search for a trade ends where the story has him, in the house, P1 kept as diagnosis', async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 2, type: 'person.new', ref: 'the widow', name: null, role: 'old widow', desc: ['an old widow in grey'], present: true, evidence: 'an old widow in grey' }] };
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], 'He walked down the lane. He knocked and stepped into a narrow private house, where an old widow in grey stared at him.', report);
    // .285: cut out into Glassmere, the widow not with him, the house named as missed; .286: the story's house stands, with her
    // (the unnamed widow nothing else deals with is scene colour, not kept, as anywhere)
    assert.match(o.state.places[o.state.scene.at].name, /private house/);
    assert.deepEqual(o.record.end.missed, []);
    opened(o, 'way');
    hard(o, report);
});
test('T10 (c) a question about a merchant is no step: an arrival the reply tells anyway is not his (planner gives no command)', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const { o } = await glassmere('*where can i find a merchant here?*', [], 'The worker pointed down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.equal(o.state.scene.at, BATH);
    hard(o, report);
    // the planner reads the question as a search anyway: the agency guard drops it (a question), no step
    const asked = await glassmere('*where can i find a merchant here?*', [{ ...LOOK, what: 'a merchant', quote: 'where can i find a merchant here?' }], 'The worker pointed down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.equal(asked.o.state.scene.at, BATH);
    hard(asked.o, report);
});
test('T10 (d) a business of another trade than the one he looks for is booked (N2: any open business)', async () => {
    const smith = { ...LOOK, what: 'a smith to sell my loot to', quote: 'i look for a smith to sell my loot to' };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door and stepped inside' }] };
    const { o } = await glassmere('*i look for a smith to sell my loot to*', [smith], 'He walked down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.equal(o.state.scene.at, PHYSIKER);
    hard(o, report);
});

// ------------------------------------------------------------------------------------------------ E1 review (independent)
// The findings of the independent review of the E1 diff, each as the case that showed it (synthetic answers unless noted).
const withFollower = (chat, at) => {
    const r = chat.at(-1).extra.avereth;
    r.events.push(
        { t: 'entity.created', d: { entity: { id: 'npc.bren', kind: 'npc', name: 'Bren', descriptors: ['porter with a pack frame'], traits: '', status: 'alive', at, created: { turn: 1, minute: 0 }, card: {} } } },
        { t: 'scene.entered', d: { id: 'npc.bren', band: 'SHORT' } },
        { t: 'party.member', d: { who: 'npc.bren', mode: 'follow', standard: true, combat: false, watch: false, at, previous: 0 } });
    return chat;
};

test('E1 review: a standard follower goes with him to where his local step ends (approach and search; canon .221/.245)', async () => {
    const a = await playTurn(withFollower(structuredClone(U25.slice(0, 21)), HABITAT), U25[21], proseOf(U25[22], 1), { extract: archivedAnswers(U25[22], 1) });
    const o = await observe(a.chat, a.x);
    assert.match(o.state.places[o.state.scene.at].name, /den mouth/i);
    assert.ok(o.state.scene.present.includes('npc.bren'), 'with him at the den mouth (approach)');
    const report = { scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [CAVE(HABITAT)] };
    const s = await playTurn(withFollower(structuredClone(U25.slice(0, 17)), HABITAT), U25[17], CAVE_PROSE, { plan: [PLAN(SEARCH17())], extract: [EXTRACT(report)] });
    const o2 = await observe(s.chat, s.x);
    assert.match(o2.state.places[o2.state.scene.at].name, /shallow cave/);
    assert.ok(o2.state.scene.present.includes('npc.bren'), 'with him at the cave (search)');
});

test('E1 review: the place around him is no end of a local step (.285) – .286 out of the guild hall into the town where the story has him, kept as diagnosis', async () => {
    const report = { scene: null, expected: { 1: { standpoint: 'the door' } }, deltas: [
        { seq: 1, type: 'arrive', at: 'loc.ashbridge', evidence: 'stepped out onto the street' },
        { seq: 2, type: 'person.new', ref: 'the carter', name: null, role: 'carter', desc: ['a red-faced carter'], present: true, band: 'SHORT', evidence: 'a carter shouted at his mule by the well' }] };
    const prose = 'Alaric crossed the hall to the door and stepped out onto the street. Ashbridge bustled around him; a carter shouted at his mule by the well.';
    const t = await playTurn(U22.slice(0, 7), '*i walk to the door and look out at the street*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the door' }, quote: 'i walk to the door and look out at the street' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    // .285: he stayed in the hall, Ashbridge missed as 'area'; .286: his step to the door ends out on the street, the carter there
    assert.equal(o.state.scene.at, 'loc.ashbridge');
    assert.deepEqual(o.record.end.missed, []);
    opened(o, 'area');
    hard(o, report);
});

test('E1 review: Ruleset 1 keeps its approach without authority – an arrival the story tells stays refused (no_go)', async () => {
    const chat = structuredClone(U22.slice(0, 7));
    chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.ruleset = 1;
    const report = { scene: null, expected: { 1: { standpoint: 'walked up to the counter' } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Drowned Mill', kind: 'site', parent: null } }, evidence: 'he walked the long road out to the Drowned Mill' }] };
    const t = await playTurn(chat, '*i walk up to the counter*', 'He walked up to the counter. The clerk shrugged him off, so he left and walked the long road out to the Drowned Mill.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the counter' }, quote: 'i walk up to the counter' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(o.state.last.outcome.auth.local, undefined, 'no local step outside the Ruleset-2 planner path');
    assert.ok(rejectedRules(o).includes('arrive:no_go'));
});

test('E1 review: after a refused arrival the reply\'s global scene saves nothing – the wolves of the den are not with him (§5.3; .286 a known third town stays binding)', async () => {
    const before = foldChat(U25, 17).state;
    const report = archivedReport(U25[18], 0); // the archived answer: global scene = his own place
    report.deltas.find((d) => d.type === 'arrive').at = 'loc.alderwatch';
    const t = await playTurn(U25.slice(0, 17), U25[17], proseOf(U25[18], 0), { extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    // the extractor's id of a known town his search never went to (a third town: binding under the open authority as well)
    assert.equal(o.state.scene.at, HABITAT);
    assert.ok(!Object.keys(o.state.entities).some((id) => newCreatures(before)(o.state.entities[id], id) && o.state.scene.present.includes(id)), 'no wolf of the den with him');
    assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [['loc.alderwatch', 'area']]);
    hard(o, report);
});

test('E1 review: a receipt that names the booked place by another name is no turn end; a sign is bound only by his words for it', async () => {
    const report = archivedReport(U25[22], 1);
    report.expected['1'].at = { new: { name: 'the den mouth', kind: 'site', parent: HABITAT } };
    const { o } = await den(1, { extract: [EXTRACT(report)] });
    assert.match(o.state.places[o.state.scene.at].name, /den mouth/i);
    assert.deepEqual(o.record.end.missed, []);
    assert.equal(o.panel.split('\n').some((l) => /NOT ARRIVED/.test(l)), false);
    // "the dead wolf" shares a word with the sign, not its meaning: no anchor, no way to the den mouth (T12, R3 note)
    const plan = [PLAN([{ seq: 1, type: 'go', to: { scene: 'the dead wolf' }, quote: 'i walk over to the dead wolf and look at it' }])];
    const t = await playTurn(U25.slice(0, 21), '*i walk over to the dead wolf and look at it*', proseOf(U25[22], 1), { plan, extract: archivedAnswers(U25[22], 1) });
    const w = await observe(t.chat, t.x);
    // .285: he stayed on the road; .286: his step to the dead wolf ends where the story has him, at the den mouth – still no
    // anchor of his step by a shared word (no mark)
    assert.match(w.state.places[w.state.scene.at].name, /den mouth/i);
    opened(w, 'identity');
    assert.equal(w.state.last.outcome.auth.local[0].mark, undefined);
    assert.equal(w.state.places[w.state.scene.at].realizes, undefined, 'the sign is bound only by his words for it');
});

test('E1 review: a journey still underway is no deviation – the card names the goal ahead, the narrator gets no correction', async () => {
    const report = { scene: null, expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'time', during: 'travel', minutes: 60, evidence: 'walked the Millbrook road for an hour' },
        { seq: 2, type: 'arrive', at: 'realm.valedorn_crown', evidence: 'walked the Millbrook road for an hour' }] };
    const prose = 'Alaric left Alderwatch by the east gate and walked the Millbrook road for an hour. A cart had lost a wheel across the road, and he stopped to help the carter lever it back on; the wooded bends were still ahead of him, a dark line of trees on the next rise.';
    const t = await playTurn(U25.slice(0, 15), U25[15], prose, { extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, 'realm.valedorn_crown');
    assert.ok(o.card.some((i) => /^Reise unterbrochen: .*nicht erreicht/.test(i.text)));
    assert.equal(o.panel.split('\n').some((l) => /NOT ARRIVED/.test(l)), false);
    assert.equal(o.historyMark, null);
    assert.ok(!o.where.some((l) => /did not get to/.test(l)));
});

test('E1 review: R4 counts no later arrival that could not end the step (.285: the cave stands, its inner chamber refused) – Arch-Paket 2 the inner chamber is the cave itself', async () => {
    const report = { scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [CAVE(HABITAT, 'a cave mouth under the ridge'),
        { seq: 3, type: 'arrive', at: { new: { name: 'the inner chamber', kind: 'interior', parent: { new: { name: 'a cave mouth under the ridge', kind: 'site', parent: HABITAT } } } }, evidence: 'went deeper into the inner chamber' }] };
    const { o } = await search(report, 'The tracks ran up the ridge. Alaric came to a shallow cave under the ridge and went deeper into the inner chamber.');
    // .286 booked the inner chamber inside the cave mouth (diagnosis "chosen"). Arch-Paket 2 (Fachplan §13.3.3: a cave
    // without Dungeon status is a persistent place with a told inside): he is in the one cave, no chamber of its own
    assert.match(o.state.places[o.state.scene.at].name, /cave mouth/);
    assert.equal(Object.values(o.state.places).filter((p) => /cave mouth/.test(p.name)).length, 1, 'one cave mouth');
    assert.ok(!Object.values(o.state.places).some((p) => /inner chamber/.test(p.name)), 'no place for the chamber');
    hard(o, report);
});

test('E1 review: local time – an engine-timed activity keeps its minutes; a local arrival takes no minimum (N1)', async () => {
    const { o } = await den(1);
    const before = foldChat(U25, 21).state;
    assert.ok(!o.record.events.some((e) => e.t === 'time.advanced' && e.d.why === 'travel'), 'no travel minimum for the approach');
    assert.ok(o.state.clock.minute - before.clock.minute < content.rules.time.engine_clock.go_min_same_settlement);
    const gather = { seq: 1, type: 'activity', kind: 'gather', what: 'firewood', minutes: 60, until: null, quote: 'i gather firewood for an hour' };
    const report = { scene: null, expected: { 1: { minutes: 120, done: true } }, deltas: [{ seq: 1, type: 'time', minutes: 120, evidence: 'two hours' }] };
    const t = await playTurn(U25.slice(0, 17), '*i gather firewood for an hour*', 'He gathered firewood for two hours.', { plan: [PLAN([gather])], extract: [EXTRACT(report)] });
    const g = await observe(t.chat, t.x);
    assert.ok(rejectedRules(g).includes('time:time_authority'), 'the minutes beyond the booked hour are not his');
});

test('E1 review: a System question between the turns keeps the WHERE bridge of the last story reply (AK3)', async () => {
    const { processReplyAny, prepareGenerationAsync } = await import('../../src/v4/runtime.js');
    const { scripted } = await import('../helpers/movement_chain.js');
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' }] };
    // .286: a told arrival without a step of his own (no_go) – his search's end, the open authority books it now
    const t = await playTurn(U25.slice(0, 17), '*i think about the tracks*', 'The tracks ran back along the road. Alaric came out at the gate of Alderwatch.', { plan: [PLAN([])], extract: [EXTRACT(report)] });
    const chat = structuredClone(t.chat);
    chat.push({ name: 'You', is_user: true, is_system: false, send_date: '', mes: '#system why am I not in Alderwatch?', extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], 'system').llm });
    chat.push({ name: 'Engine', is_user: false, is_system: false, send_date: '', mes: 'SYSTEM: The engine kept you at the wooded bends.', extra: {} });
    processReplyAny(chat, chat.length - 1, content, {});
    chat.push({ name: 'You', is_user: true, is_system: false, send_date: '', mes: '*i look around*', extra: {} });
    const prep = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([PLAN([])], 'next').llm });
    assert.match(prep.context.text, /WHERE — .*He did not get to Alderwatch/);
});

test('E1 review: V7 – a failed attempt another step needs is told as failed for this reply, no alternative carries him on', async () => {
    const den1 = await den(1);
    const { scores } = { scores: async (fn) => { const was = { ...content.rules.checks.difficulty_scores }; content.rules.checks.difficulty_scores.moderate = 1e9; try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } } };
    await scores(async () => {
        // Arch-Paket 2 (Fachplan §13.3.3): the den has no interior place to go into; the step that needs the slab passed is
        // his search of the den behind it (.286: a go into the interior)
        const plan = [PLAN([{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab' },
            { seq: 2, type: 'activity', kind: 'search', what: 'the den behind the slab for the cubs', minutes: null, until: null, needs: 1, quote: 'and search the den for the cubs' }])];
        const t = await playTurn(den1.t.chat, '*i squeeze past the slab and search the den for the cubs*', 'He tried to squeeze past the slab.', { plan, extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
        const lines = t.chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome.actions;
        assert.ok(lines.some((l) => /^1\. FAILS .*he does not get past it in this reply/.test(l)), lines.join(' | '));
        assert.ok(lines.some((l) => /^2\. NOT DONE .*which failed/.test(l)), lines.join(' | '));
    });
});

// ------------------------------------------------------------------------------------------------ E2: ways of his own
// Fachplan §4.2 (P2), §3.5 (thresholds, V6), §4.6 (V7): several steps, a step that builds on another, a building's threshold.
const pre24 = (bren = false) => (bren ? withFollower(structuredClone(U24.slice(0, 61)), BATH) : structuredClone(U24.slice(0, 61)));
const outcomeOf = (t) => t.chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome;
const timeOf = (o) => (o.record?.events || []).filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`);
const ways = async (prefix, player, prose, commands, report) => {
    const t = await playTurn(prefix, player, prose, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};

test('T4 two goals, two places: each step its own arrival, time and companion – with and without arrive.step (synthetic X)', async () => {
    const cmds = [{ seq: 1, type: 'go', to: LANTERN, quote: 'i walk with Bren to the lantern-stone seller' }, { seq: 2, type: 'go', to: PHYSIKER, quote: 'then i go on alone to the physiker' }];
    const prose = "Alaric walked with Bren up the lane to the lantern-stone seller's shop. He left Bren at the counter and went on alone down Tanner's Row to the physiker's shop, where a lean man in spectacles looked up from his mortar.";
    for (const step of [false, true]) {
        const report = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
            { seq: 1, type: 'arrive', at: LANTERN, with: ['Bren'], evidence: "walked with Bren up the lane to the lantern-stone seller's shop", ...(step ? { step: 1 } : {}) },
            { seq: 2, type: 'time', during: 'travel', minutes: 10, evidence: "went on alone down Tanner's Row" },
            { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "went on alone down Tanner's Row to the physiker's shop", ...(step ? { step: 2 } : {}) },
            { seq: 4, type: 'person.new', ref: 'the physiker', name: null, role: 'physiker', desc: ['lean man in spectacles'], present: true, evidence: 'a lean man in spectacles looked up from his mortar' }] };
        const { o } = await ways(pre24(true), '*i walk with Bren to the lantern-stone seller, then i go on alone to the physiker*', prose, cmds, report);
        assert.equal(o.state.scene.at, PHYSIKER, `step ${step}`);
        assert.equal(o.state.entities['npc.bren'].at, LANTERN, 'Bren stays where his step left him');
        assert.ok(!o.state.scene.present.includes('npc.bren'));
        assert.deepEqual(timeOf(o), ['10:travel', '5:travel'], 'the told minutes and the town standard once');
        assert.deepEqual(o.record.end.missed, []);
        hard(o, report);
    }
});

test('T4 protection: Arch-Paket 2 – the den\'s inside is the den: a told way past the slab passes no obstacle and makes no room (synthetic X)', async () => {
    // .285/.286: the slab barred the way into the den's interior (a room of its own), the cub told in there was not with
    // him. Arch-Paket 2 (Fachplan §13.3.3, §13.8): a cave without Dungeon status is a persistent place with a told inside;
    // the slab stays an obstacle with a check at the den, passed only by his attempt (T9/A1c)
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const CUB = { seq: 3, type: 'creature.new', ref: 'the cub', name: null, species: 'wolf', anchor: 'wolf', desc: ['a half-grown cub'], count: 1, present: true, band: 'SHORT', evidence: 'A half-grown cub cowered at the back' };
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: MOUTH } }, evidence: 'squeezed past the slab into the dark of the den' },
        { seq: 2, type: 'arrive', at: { new: { name: 'the inner chamber', kind: 'interior', parent: MOUTH } }, evidence: 'crawled on into the inner chamber' }, CUB] };
    const { o } = await ways(first.t.chat, '*i go into the den and on into its inner chamber*', 'He squeezed past the slab into the dark of the den and crawled on into the inner chamber. A half-grown cub cowered at the back.', [], report);
    assert.equal(o.state.scene.at, MOUTH, 'in the den');
    assert.equal(o.state.features['feat.1'].status, 'active', 'the told way passes no obstacle');
    assert.deepEqual(o.record.end.missed, []);
    assert.equal(Object.keys(o.state.places).length, Object.keys(first.o.state.places).length, 'no room of the den');
    hard(o, report);
});

test('T9/A1c an obstacle and the entry in one message: Arch-Paket 2 – his attempt decides the slab; past it or not, he is in the den (synthetic X)', async () => {
    // .285/.286: attempt + go into the den's interior with needs; failed → NOT DONE, no arrival. Arch-Paket 2 (Fachplan
    // §13.3.3, §13.8): the interior is the den itself (a told inside), the slab stays an obstacle with a check at the den:
    // his attempt rolls it and books its state and time; a failure is told as failed, the slab stays active
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const scores = content.rules.checks.difficulty_scores; const was = { ...scores };
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 2, evidence: 'He squeezed past the slab' }, { seq: 2, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: MOUTH } }, evidence: 'squeezed past the slab into the dark of the den' }] };
    const cmds = [{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab into the den' }];
    const prose = 'He squeezed past the slab into the dark of the den.';
    try {
        scores.moderate = -2; // sure to succeed
        const ok = await ways(first.t.chat, '*i squeeze past the slab into the den*', prose, cmds, report);
        assert.equal(ok.o.state.scene.at, MOUTH);
        assert.equal(ok.o.state.features['feat.1'].status, 'passed');
        assert.equal(ok.o.state.clock.minute - first.o.state.clock.minute, 2, 'the told minutes once');
        assert.deepEqual(ok.o.record.end.missed, []);
        hard(ok.o, report);
        scores.moderate = 1e9; // sure to fail
        const no = await ways(first.t.chat, '*i squeeze past the slab into the den*', 'He tried to squeeze past the slab.', cmds, { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 2, evidence: 'He tried to squeeze past the slab' }] });
        assert.equal(no.o.state.scene.at, MOUTH);
        assert.ok(outcomeOf(no.t).actions.some((l) => /^1\. FAILS — fallen slab .*→ FAILURE\..*It stays as it was/.test(l)), outcomeOf(no.t).actions.join(' | '));
        assert.equal(no.o.state.features['feat.1'].status, 'active');
        assert.equal(no.o.state.clock.minute - first.o.state.clock.minute, 2);
    } finally { Object.assign(scores, was); }
});

test('T8 a building threshold: out in the street, then inside – the seller only inside; only up to the door (his own limit) books no inside (synthetic X)', async () => {
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "Tanner's Row announced itself before any sign did" },
        { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" },
        { seq: 4, type: 'person.new', ref: 'the physiker', name: null, role: 'merchant', desc: ['lean man in spectacles'], present: true, evidence: 'a lean man in spectacles looked up' }] };
    const prose = "Tanner's Row announced itself before any sign did. He pushed open the physiker's door and stepped inside, and a lean man in spectacles looked up.";
    const { o } = await ways(pre24(), "*i go to the physiker's shop*", prose, [{ seq: 1, type: 'go', to: PHYSIKER, quote: "i go to the physiker's shop" }], report);
    assert.equal(o.state.scene.at, PHYSIKER);
    assert.deepEqual((o.record.events || []).filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), ['loc.glassmere.tanners_row', PHYSIKER]);
    hard(o, report);
    // only to the door (an approach from the bath): the shop is beyond its area, its seller not with him. .286: as the planner
    // chooses it (relation approach: his own limit) it stays so; in the form of before (no relation) the open authority books
    // the shop the story took him into, the area kept as diagnosis
    const door = { scene: null, expected: { 1: { standpoint: "at the physiker's door" } }, deltas: [report.deltas[1], report.deltas[2]] };
    const toDoor = (relation) => [{ seq: 1, type: 'go', to: { scene: "the physiker's door" }, ...(relation ? { relation } : {}), quote: "i walk only up to the physiker's door" }];
    const d = await ways(pre24(), "*i walk only up to the physiker's door*", "He pushed open the physiker's door and stepped inside, and a lean man in spectacles looked up.", toDoor('approach'), door);
    assert.equal(d.o.state.scene.at, BATH);
    assert.ok(!d.o.state.scene.present.some((id) => /spectacles/.test((d.o.state.entities[id]?.descriptors || []).join(' '))));
    hard(d.o, door);
    const e = await ways(pre24(), "*i walk only up to the physiker's door*", "He pushed open the physiker's door and stepped inside, and a lean man in spectacles looked up.", toDoor(null), door);
    assert.equal(e.o.state.scene.at, PHYSIKER);
    opened(e.o, 'area');
    hard(e.o, door);
});

test('T11 P2: two ways both take the place, one alone, one with Bren, no arrive.step – he arrives, no way is credited, Bren stays and is named', async () => {
    const cmds = [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere with Bren' }, { seq: 2, type: 'go', to: PHYSIKER, quote: 'then i go on alone to the physiker' }];
    const prose = "Alaric stepped out of the bathhouse with Bren and walked down to Tanner's Row, a street of low shopfronts smelling of hides and lye.";
    const report = (step) => ({ scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, with: ['Bren'], evidence: "walked down to Tanner's Row", ...(step ? { step } : {}) }] });
    const a = await ways(pre24(true), '*i step out into Glassmere with Bren, then i go on alone to the physiker*', prose, cmds, report(null));
    assert.equal(a.o.state.scene.at, 'loc.glassmere.tanners_row');
    assert.ok(!a.o.state.scene.present.includes('npc.bren'), 'not every way of the arrival brings Bren');
    assert.deepEqual(a.o.record.end.dropped.with, ['Bren']);
    assert.deepEqual(a.o.record.end.ambiguous, [{ seq: 1, ways: [1, 2] }]);
    assert.ok(!(a.o.record.rejected || []).some((x) => x.rule === 'arrival_evidence'), 'no receipt for an uncredited way');
    assert.deepEqual(timeOf(a.o), ['15:travel']);
    assert.ok(a.o.card.some((i) => /^Nicht mitgekommen: Bren/.test(i.text)));
    hard(a.o, report(null));
    // the report names the step: Bren goes with the way that brings him
    const b = await ways(pre24(true), '*i step out into Glassmere with Bren, then i go on alone to the physiker*', prose, cmds, report(1));
    assert.ok(b.o.state.scene.present.includes('npc.bren'));
    assert.equal(b.o.record.end.ambiguous, undefined);
});

test('A12 two legs: what happened at the origin and on the way stands; .286 leg 2 into another shop than he named ends where the story has him, kept as diagnosis (synthetic X)', async () => {
    const cmds = [{ seq: 1, type: 'go', to: PHYSIKER, quote: 'walk to the physiker' }, { seq: 2, type: 'go', to: LANTERN, quote: 'then on to the lantern-stone seller' }];
    const prose = "He left the bath. A lamplighter on a ladder across the lane watched him pass. He stopped at the physiker's shop on Tanner's Row and stepped inside, then went on and ducked into the smithy on the square, where a broad smith showed him a lamp-stone on the anvil.";
    const report = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
        { seq: 1, type: 'time', during: 'travel', minutes: 10, evidence: 'watched him pass' },
        { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "He stopped at the physiker's shop on Tanner's Row and stepped inside" },
        { seq: 4, type: 'arrive', at: { new: { name: 'the smithy on the square', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'ducked into the smithy on the square' },
        { seq: 5, type: 'person.new', ref: 'the smith', name: null, role: 'smith', desc: ['a broad smith'], present: true, evidence: 'a broad smith showed him a lamp-stone' }] };
    const { o } = await ways(pre24(), '*i walk to the physiker, then on to the lantern-stone seller*', prose, cmds, report);
    // .285: leg 1 stood, leg 2 made no place, the smithy and the lantern seller's shop missed. .286: leg 2 ends at the smithy the
    // story ducked him into (made once), leg 1's stop on the way stands; the lantern seller's shop he named is not reached
    assert.equal(o.state.places[o.state.scene.at].name, 'the smithy on the square');
    assert.deepEqual((o.record.events || []).filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), [PHYSIKER, o.state.scene.at]);
    assert.deepEqual(timeOf(o), ['10:travel', '5:travel']);
    assert.deepEqual(o.record.end.missed.map((m) => m.name), ["lantern-stone seller's shop"], 'his named goal, which the receipt claims, is not where he is');
    opened(o, 'way');
    hard(o, report);
});

test('V6 a way into the den from the road: Arch-Paket 2 – it ends in the den, its told inside is the den, the slab untouched (synthetic X)', async () => {
    // .285/.286: the way past the barred threshold was cut short at it (blocked, "he did not go in"). Arch-Paket 2 (Fachplan
    // §13.3.3, §13.8): the den has no interior place behind a passage; his way ends at the den, the slab stays an obstacle
    // with a check that only his attempt passes
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const down = await ways(first.t.chat, '*i climb back down to the road*', 'He climbed back down to the road.', [{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back down' }] });
    assert.equal(down.o.state.scene.at, HABITAT);
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: MOUTH } }, evidence: 'squeezed toward the dark of the den' }] };
    const prose = 'He climbed up to the den mouth and squeezed toward the dark of the den.';
    const go = await ways(down.t.chat, '*i go into the den*', prose, [{ seq: 1, type: 'go', to: MOUTH, quote: 'i go into the den' }], report);
    assert.equal(go.o.state.scene.at, MOUTH);
    assert.equal(go.o.state.features['feat.1'].status, 'active');
    assert.deepEqual(go.o.record.end.missed, []);
    assert.equal(Object.keys(go.o.state.places).length, Object.keys(first.o.state.places).length, 'no room of the den');
    hard(go.o, report);
});

test('E2 protection: an explicit GO out into the town with his search there stays a goal the turn end names when it is not reached', async () => {
    const cmds = [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i leave the bath' }, { seq: 2, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at' }];
    const report = { scene: null, expected: { 1: { arrived: false } }, deltas: [] };
    const { t, o } = await ways(pre24(), '*i leave the bath and look for a store to sell my loot at*', 'He finished dressing and stood by the door of the bathhouse, listening to the rain.', cmds, report);
    assert.deepEqual([outcomeOf(t).auth.gos[0].relation, outcomeOf(t).auth.gos[0].search?.seq], ['exit', 2]);
    assert.equal(o.state.scene.at, BATH);
    assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [[GLASSMERE, 'unconfirmed']]);
    hard(o, report);
});

// ------------------------------------------------------------------------------------------------ E2 review (independent)
// The verified findings of the independent review of the E2 diff, each as the case that showed it (synthetic answers).
const CUB2 = (seq) => ({ seq, type: 'creature.new', ref: 'the cub', species: 'wolf', anchor: 'wolf', population: 'independent', life_stage: 'young', threat: false, desc: ['a half-grown cub'], count: 1, present: true, band: 'SHORT', evidence: 'A half-grown cub cowered at the back' });
const HERMIT = (seq) => ({ seq, type: 'person.new', ref: 'the hermit', name: null, role: 'hermit', desc: ['a ragged hermit with a lantern'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'a ragged hermit with a lantern sat by the wall' });
const bornHere = (before) => (e, id) => ['npc', 'creature'].includes(e.kind) && !before.entities?.[id];
const backDown = (first) => ways(first.t.chat, '*i climb back down to the road*', 'He climbed back down to the road.', [{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }],
    { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back down' }] });
const OUT = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: 'He stepped out of the bathhouse into the streets of Glassmere' }] };
const outInGlassmere = () => ways(pre24(), '*i step out into Glassmere*', 'He stepped out of the bathhouse into the streets of Glassmere.', [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere' }], OUT);
const SHOP = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" }] };

test('E2 review: behind a V6 cut what the reply told inside falls – Arch-Paket 2: the den\'s told inside is the den, what is told there is with him (§13.3.3)', async () => {
    // .285/.286: cut at the barred threshold, the cub and the hermit told inside dropped. Arch-Paket 2 (Fachplan §13.3.3,
    // §13.8): the den is one persistent place with a told inside; whom the story has in it is with him there (S), the slab
    // stays an obstacle with a check (T9/A1c)
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const down = await backDown(first);
    const prose = 'He climbed up to the den mouth and squeezed past the slab into the dark of the den. A half-grown cub cowered at the back, and a ragged hermit with a lantern sat by the wall.';
    for (const [player, cmd, expected] of [
        ['*i go into the den*', { seq: 1, type: 'go', to: MOUTH, quote: 'i go into the den' }, {}],
        ['*i walk up to the den mouth*', { seq: 1, type: 'go', to: { scene: 'the wolf den mouth' }, quote: 'i walk up to the den mouth' }, { 1: { standpoint: null } }]]) {
        const report = { scene: null, expected, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: MOUTH } }, evidence: 'squeezed past the slab into the dark of the den' }, CUB2(2), HERMIT(3)] };
        const { o } = await ways(down.t.chat, player, prose, [cmd], report);
        assert.equal(o.state.scene.at, MOUTH, player);
        assert.equal(o.state.scene.present.filter((id) => bornHere(down.o.state)(o.state.entities[id], id)).length, 2, player);
        assert.equal(o.record.end.dropped, undefined, player);
        assert.equal(o.state.features['feat.1'].status, 'active', player);
        hard(o, report);
    }
});

test('E2 review: P1 reads the role, never the looks (T10 b) – .286 the trade search the story ends in a private house stands there with the widow, P1 kept as diagnosis', async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 2, type: 'person.new', ref: 'Marra', name: 'Marra', role: 'old widow', desc: ['an old widow in a grey cloak'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'an old widow named Marra stared at him' }] };
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], 'He walked down the lane. He knocked and stepped into a narrow private house, where an old widow named Marra stared at him.', report);
    // .285: cut back out into Glassmere (her grey cloak is no trade), Marra dropped, the cut said once in the WHERE bridge.
    // .286: his search ends where the story has him, in the house with Marra; P1 (no business) is the diagnosis
    assert.match(o.state.places[o.state.scene.at].name, /private house/);
    assert.ok(o.state.scene.present.some((id) => o.state.entities[id]?.name === 'Marra'), 'Marra is with him there');
    assert.equal(o.record.end.dropped, undefined);
    assert.ok(!o.record.corrections.some((l) => /Alaric is at Glassmere/.test(l)), o.record.corrections.join(' | '));
    opened(o, 'way');
    hard(o, report);
});

test('E2 review: a known merchant the reply has at a new shop makes it a business (P1: enter); a known non-trader does not – .286 kept as diagnosis', async () => {
    const known = (id, name, work) => (chat) => { chat.at(-1).extra.avereth.events.push({ t: 'entity.created', d: { entity: { id, kind: 'npc', name, descriptors: [work], traits: '', status: 'alive', at: GLASSMERE, created: { turn: 1, minute: 0 }, card: {} } } }); return chat; };
    const report = (who) => ({ scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'Odds and Ends', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'He pushed open the door of Odds and Ends and stepped inside' },
        { seq: 2, type: 'enter', who, evidence: 'looked up from behind the counter' }] });
    const prose = (name) => `He walked down the lane. He pushed open the door of Odds and Ends and stepped inside. ${name} looked up from behind the counter.`;
    const a = await playTurn(known('npc.hesk', 'Hesk', 'merchant with an ink-stained ledger')(structuredClone(U24.slice(0, 61))), '*i look for a merchant to sell my loot to*', prose('Hesk'), { plan: [PLAN([LOOK])], extract: [EXTRACT(report('npc.hesk'))] });
    const oa = await observe(a.chat, a.x);
    assert.equal(oa.state.places[oa.state.scene.at]?.name, 'Odds and Ends');
    assert.ok(oa.state.scene.present.includes('npc.hesk'), 'the merchant is there');
    hard(oa, report('npc.hesk'));
    const b = await playTurn(known('npc.tam', 'Tam', 'a stooped beggar')(structuredClone(U24.slice(0, 61))), '*i look for a merchant to sell my loot to*', prose('Tam'), { plan: [PLAN([LOOK])], extract: [EXTRACT(report('npc.tam'))] });
    const ob = await observe(b.chat, b.x);
    // .285: a known non-trader makes no business – he stayed out in Glassmere, Odds and Ends missed. .286: his search ends in
    // the shop the story has him in, with Tam; the business check is the diagnosis
    assert.equal(ob.state.places[ob.state.scene.at]?.name, 'Odds and Ends');
    assert.ok(ob.state.scene.present.includes('npc.tam'));
    assert.deepEqual(ob.record.end.missed, []);
    opened(ob, 'way');
    hard(ob, report('npc.tam'));
});

test('E2 review: every arrival of the trade walk is one of its ends (§4.3 d) – .286 from the business, on into the private house the story has him in, kept as diagnosis', async () => {
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" },
        { seq: 2, type: 'arrive', at: { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 3, type: 'person.new', ref: 'Old Mag', name: 'Old Mag', role: 'old woman', desc: ['a bent old woman'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'Old Mag stared at him' }] };
    const prose = "He pushed open the physiker's door and stepped inside. Then he went next door. He knocked and stepped into a narrow private house, where Old Mag stared at him.";
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], prose, report);
    // .285: he stayed in the physiker's shop, the house missed; .286: the walk ends where the story has him, with Old Mag
    assert.deepEqual((o.record.events || []).filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), [PHYSIKER, o.state.scene.at]);
    assert.match(o.state.places[o.state.scene.at].name, /private house/);
    assert.ok(o.state.scene.present.some((id) => /mag/i.test(o.state.entities[id]?.name || '')));
    assert.deepEqual(o.record.end.missed, []);
    opened(o, 'way');
    hard(o, report);
});

test('E2 review: standard followers go with his trade walk to the business and to the street it ends in (canon .221/.245, §6.2)', async () => {
    const a = await ways(pre24(true), '*i look for a merchant to sell my loot to*', "He asked the bath worker and walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", [LOOK], SHOP);
    assert.equal(a.o.state.scene.at, PHYSIKER);
    assert.ok(a.o.state.scene.present.includes('npc.bren'), 'with him in the shop');
    hard(a.o, SHOP);
    const street = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "walked down to Tanner's Row" }] };
    const b = await ways(pre24(true), '*i look for a merchant to sell my loot to*', "He left the bath and walked down to Tanner's Row, a street of low shopfronts.", [LOOK], street);
    assert.equal(b.o.state.scene.at, 'loc.glassmere.tanners_row');
    assert.ok(b.o.state.scene.present.includes('npc.bren'), 'with him in the street');
    hard(b.o, street);
});

test('E2 review: a find of his search the reply narrates is booked, whatever words frame the clause (no wording check, L10)', async () => {
    for (const [prose, evidence] of [
        ['The tracks ran up the ridge. He had nearly given up when the tracks led him to a shallow cave under the ridge.', 'the tracks led him to a shallow cave under the ridge'],
        ['He could smell the musk as he came to a shallow cave under the ridge.', 'he came to a shallow cave under the ridge']]) {
        const report = { scene: null, expected: {}, deltas: [{ ...CAVE(HABITAT), evidence }] };
        const { o } = await search(report, prose);
        assert.match(o.state.places[o.state.scene.at].name, /cave/i, prose);
        hard(o, report);
    }
});

test('E2 review: his local trade search ends on a new open square by the reply\'s open mark (§3.6), .286 also without it (diagnosis); a closed shop is barred (endClass)', async () => {
    const out = await outInGlassmere();
    assert.equal(out.o.state.scene.at, GLASSMERE);
    const knot = (open) => ({ scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Knot', kind: 'site', parent: GLASSMERE } }, open, evidence: 'He came out on the Knot, where five lanes met' }] });
    const prose = 'He came out on the Knot, where five lanes met, and looked at the shop signs.';
    const a = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(true));
    assert.match(a.t.prep.context.text, /TRAVEL THIS TURN — his search from Glassmere \(step 1\) may end where its SEARCHES or FINDS line under PLAYER ACTIONS says/);
    assert.equal(a.o.state.places[a.o.state.scene.at]?.name, 'the Knot');
    hard(a.o, knot(true));
    const b = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(null));
    // .285: without the mark a site of the town is a building, and one that is no business is no end (he stayed); .286: the
    // Knot the story has him on stands, the business check is the diagnosis; the closed shop below stays barred
    assert.equal(b.o.state.places[b.o.state.scene.at]?.name, 'the Knot');
    opened(b.o, 'chosen');
    hard(b.o, knot(null));
    // in the evening the physiker's shop is closed: on his local search it is barred, as on the trade walk
    const late = structuredClone(out.t.chat);
    late.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: 150, why: 'test' } });
    const c = await ways(late, '*i look for a merchant to sell my loot to*', "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", [LOOK], SHOP);
    assert.equal(c.o.state.scene.at, GLASSMERE);
    assert.deepEqual(c.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'blocked']]);
    hard(c.o, SHOP);
});

test('E2 review: a companion who stayed behind is named to the next narrator and in the history beside every other deviation (§4.9)', async () => {
    const cmds = [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere with Bren' }, { seq: 2, type: 'go', to: PHYSIKER, quote: 'then i go on alone to the physiker' }];
    const prose = "Alaric stepped out of the bathhouse with Bren and walked down to Tanner's Row, a street of low shopfronts. In the lantern-stone seller's shop a thin clerk was polishing a lamp.";
    const ROW = { seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, with: ['Bren'], evidence: "walked down to Tanner's Row" };
    // something told at a place he never set out for (it falls), and a told arrival the engine refuses
    for (const [more, told] of [
        [{ seq: 2, type: 'person.new', ref: 'the clerk', role: 'shop clerk', desc: ['a thin clerk polishing a lamp'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', at: LANTERN, evidence: 'a thin clerk was polishing a lamp' },
            " In the lantern-stone seller's shop a thin clerk was polishing a lamp."],
        [{ seq: 2, type: 'arrive', at: 'loc.old_crown_catacombs', evidence: 'took the old road out to the crown catacombs' }, ' From there the two of them took the old road out to the crown catacombs.']]) {
        const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [ROW, more] };
        const { o } = await ways(pre24(true), '*i step out into Glassmere with Bren, then i go on alone to the physiker*', prose.replace(/ In the lantern.*$/, told), cmds, report);
        assert.deepEqual(o.record.end.dropped.with, ['Bren'], more.type);
        assert.match(o.where[0], /Bren did not come along with him and is not here\./, more.type);
        assert.match(o.historyMark, /Bren did not come along with him\./, more.type);
        assert.ok(o.card.some((i) => /^Nicht mitgekommen: Bren/.test(i.text)), more.type);
        hard(o, report);
    }
});

test('E2 review: a fall into the den and the crawl back out – Arch-Paket 2: one place throughout, the slab untouched (B16)', async () => {
    // .285/.286: the fall put him in the den's interior, the active slab barred his way back out (blocked). Arch-Paket 2
    // (Fachplan §13.3.3, §13.8): the den has a told inside, no interior place and no threshold between them; the slab stays
    // an obstacle with a check (T9/A1c), a fall and a crawl inside the den move him nowhere
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const fell = await ways(first.t.chat, '*i lean in to look into the den*', 'He leaned in to look. The worn earth of the path crumbled under his boot, and Alaric slid feet first down into the wolf den interior, landing hard on old bones.', [],
        { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'wolf den interior', kind: 'interior', parent: MOUTH } }, forced_by: 'the path crumbled under his boot', evidence: 'Alaric slid feet first down into the wolf den interior' }] });
    assert.equal(fell.o.state.scene.at, MOUTH);
    assert.deepEqual(fell.o.record.end.missed, []);
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: MOUTH, evidence: 'He crawled back out to the den mouth' }] };
    const { o } = await ways(fell.t.chat, '*i crawl back out to the den mouth*', 'He crawled back out to the den mouth and stood in the daylight again.', [{ seq: 1, type: 'go', to: MOUTH, quote: 'i crawl back out to the den mouth' }], report);
    assert.equal(o.state.scene.at, MOUTH);
    assert.equal(o.state.features['feat.1'].status, 'active');
    assert.deepEqual(o.record.end.missed, []);
    assert.equal(Object.keys(o.state.places).length, Object.keys(first.o.state.places).length, 'no room of the den');
    hard(o, report);
});

test('E2 review: a rockfall told at the back of the den – Arch-Paket 2: an obstacle with its check at the den; inner chamber and side niche are its told inside (§13.3.3)', async () => {
    // .285/.286: the rockfall blocked a passage to an inner chamber (a room of its own), the side niche was a room reached
    // past it. Arch-Paket 2 (Fachplan §13.3.3, §13.8): a real obstacle with a check stays at the persistent place; no
    // passage and no room outside a Dungeon
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const rock = await ways(first.t.chat, '*i look around the den*', 'The den ran back into the hill. At the back a rockfall choked the low passage into an inner chamber.', [], { scene: null, expected: {}, deltas: [
        { seq: 1, type: 'feature', feature: 'rockfall', name: 'rockfall choking the inner passage', kind: 'obstacle', hidden: false, status: null, trigger: null, on: null, stat: 'STR', difficulty: 'hard', harm: null, evidence: 'a rockfall choked the low passage' },
        { seq: 2, type: 'passage', from: null, to: { new: { name: 'the inner chamber', kind: 'interior', parent: null } }, name: 'low passage', hidden: false, one_way: null, dir: null, feature: 'rockfall', evidence: 'the low passage into an inner chamber' }] });
    const rockfall = Object.values(rock.o.state.features).find((f) => /rockfall/.test(f.name));
    assert.deepEqual([rockfall?.at, rockfall?.kind, rockfall?.stat, rockfall?.difficulty, rockfall?.status], [MOUTH, 'obstacle', 'STR', 'hard', 'active'], 'an obstacle with its check at the den');
    assert.equal(Object.keys(rock.o.state.links || {}).length, Object.keys(first.o.state.links || {}).length, 'no passage');
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the side niche', kind: 'interior', parent: MOUTH } }, evidence: 'He crawled into a side niche of the den' }] };
    const { o } = await ways(rock.t.chat, '*i crawl into the side niche*', 'He crawled into a side niche of the den, a dry hollow in the rock.', [], report);
    assert.equal(o.state.scene.at, MOUTH);
    assert.equal(Object.keys(o.state.places).length, Object.keys(first.o.state.places).length, 'no chamber, no niche of its own');
    assert.deepEqual(o.record.end.missed, []);
    hard(o, report);
});

// ------------------------------------------------------------------------------------------------ E3: the planner contract
// Fachplan §7, §8 E3: contract P – the planner's relation, mark, after, guide and alone on its go – with contract X (realizes,
// at, arrived, after, with), each over the full data path with AK1–AK4 and the case's own protection (AK5). All answers in
// this section are synthetic (P and X); no provider is called, and none of them asks a repeat call.
const DEN_MOUTH = { new: { name: 'wolf den mouth in the hillside', kind: 'site', parent: HABITAT } };
const REACH_DEN = (extra = {}) => [PLAN([{ seq: 1, type: 'go', to: { scene: 'the den mouth upslope' }, relation: 'reach', mark: DEN_SIGN, quote: 'i walk into the den', ...extra }])];
const ONE_CALL = { plan: ['plan'], extract: ['extract'] };
// .287 GPT-287-01: the User22 prefix (built before .287) has him in the Ashbridge hall without the board of the day; on
// Ruleset 2 the engine asks for it once before the story there (runtime.js arrivalBoard, standing), here unscripted: it
// fails, is told not confirmed and is not asked again that day – the movement under test is the same
const HALL_CALL = { plan: ['plan', 'board'], extract: ['extract'] };
const blockOf = (t) => t.prep?.context?.text || '';

test('A1b contract: P reach + mark, X realizes / arrived:false / at – the den mouth with its slab and way in, a GOES line, no repeat call (synthetic P/X)', async () => {
    const report = archivedReport(U25[22], 1);
    report.expected = { 1: { arrived: false, at: DEN_MOUTH } };
    Object.assign(report.deltas.find((d) => d.type === 'arrive'), { realizes: DEN_SIGN, open: true });
    const before = foldChat(U25, 21).state;
    const { t, o } = await den(1, { plan: REACH_DEN(), extract: [EXTRACT(report)] });
    assert.deepEqual(t.asked, ONE_CALL, 'AK5: no repeat call for the new fields');
    hard(o, report, { notWithPc: [newCreatures(before)] });
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /den mouth/i);
    assert.equal(at.parent, HABITAT);
    assert.equal(at.realizes, DEN_SIGN);
    assert.deepEqual(rejectedRules(o), []);
    // Arch-Paket 2 (Fachplan §13.3.3): no way in to a room of the den (.286: a link barred by the slab); the slab and the
    // overhang stay the den's obstacle and hazard
    assert.deepEqual(Object.values(o.state.features || {}).filter((f) => f.at === at.id).map((f) => [f.kind, f.status]), [['obstacle', 'active'], ['hazard', 'active']], 'the slab and the overhang at the den');
    const out = outcomeOf(t);
    assert.deepEqual(out.auth.local.map((x) => [x.relation, x.mark]), [['reach', DEN_SIGN]]);
    assert.deepEqual(out.auth.gos, [], 'a way to something shown in the area is a local step');
    assert.ok(out.actions.some((l) => /^1\. GOES — to the den mouth upslope: show where he actually gets – up to what was shown before .*or in through its way if nothing stops him; no other place is reached/.test(l)), out.actions.join(' | '));
    assert.match(blockOf(t), /TRAVEL THIS TURN — GOES — to the den mouth upslope/);
    assert.equal(o.state.encounter, null);
});

test('A1b protection (i): only an inside reported, the den mouth only as its parent – Arch-Paket 2: the den\'s told inside is the den, his approach and his way in end there alike (GPT-ORT-02, E3 review B10, synthetic P/X)', async () => {
    // .286: the report's passage made the den mouth and the room as places of the report; his approach (his limit) stayed in
    // the hunting ground, his way in reached the room behind the den mouth. Arch-Paket 2 (Fachplan §13.3.3, §13.8): the den
    // is one persistent place with a told inside, the passage outside a Dungeon is told, not kept, and makes no place: the
    // inside reported is the den, which is up to the anchor (approach) and the anchor itself (reach); it realizes the sign
    const IN = { new: { name: 'wolf den interior', kind: 'interior', parent: DEN_MOUTH } };
    const report = (expected) => ({ scene: null, expected, deltas: [
        { seq: 1, type: 'passage', from: DEN_MOUTH, to: IN, name: 'low arch of tumbled rock', hidden: false, one_way: false, dir: null, feature: null },
        { seq: 2, type: 'arrive', at: IN, evidence: 'The dark inside breathed cool against his face' }] });
    for (const [relation, expected] of [['approach', { 1: { standpoint: null } }], [undefined, { 1: { arrived: true } }]]) {
        const { t, o } = await den(1, { plan: REACH_DEN(relation ? { relation } : {}), extract: [EXTRACT(report(expected))] });
        assert.deepEqual(t.asked, ONE_CALL);
        const at = o.state.places[o.state.scene.at];
        assert.match(at.name, /den mouth/, String(relation));
        assert.equal(at.parent, HABITAT);
        assert.equal(at.realizes, DEN_SIGN, String(relation));
        assert.ok(!Object.values(o.state.places).some((p) => /den interior/.test(p.name)), 'no room of the den');
        assert.deepEqual(Object.keys(o.state.links || {}), Object.keys(foldChat(U25, 21).state.links || {}), 'the passage is not kept');
        assert.deepEqual(o.record.end.missed, []);
        hard(o, report(expected));
    }
});

test('A1b protection (ii): the inside behind the anchor\'s place with an open way – Arch-Paket 2: the den is reached and realizes the sign, no room behind it (synthetic P/X)', async () => {
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'wolf den interior', kind: 'interior', parent: DEN_MOUTH } }, open: false, evidence: 'He ducked under the arch and went into the den' }] };
    const prose = 'The prints led him upslope through the bracken to the den mouth, a low arch of tumbled rock. He ducked under the arch and went into the den. The dark inside smelled of musk and old blood.';
    const t = await playTurn(U25.slice(0, 21), U25[21], prose, { plan: REACH_DEN(), extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    // .286: the room behind the den mouth reached, the den mouth made as its unvisited parent. Arch-Paket 2 (§13.3.3): the
    // den mouth is the place he reached, and the sign is that place
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /den mouth/);
    assert.equal(at.parent, HABITAT);
    assert.equal(at.realizes, DEN_SIGN);
    assert.ok(!Object.values(o.state.places).some((p) => /den interior/.test(p.name)), 'no room of the den');
    assert.deepEqual(o.record.end.missed, []);
    hard(o, report);
});

test('A1b contract, sneaking: the reach the planner chose with stealth is checked where it is booked, as a sneaking way is (synthetic P/X)', async () => {
    const report = archivedReport(U25[22], 1);
    report.expected = { 1: { arrived: false, at: DEN_MOUTH } };
    Object.assign(report.deltas.find((d) => d.type === 'arrive'), { realizes: DEN_SIGN, open: true });
    const t = await playTurn(U25.slice(0, 21), '*i sneak into the den*', proseOf(U25[22], 1), { plan: REACH_DEN({ manner: { kind: 'stealth', scope: 'action' }, quote: 'i sneak into the den' }), extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.ok(outcomeOf(t).actions.some((l) => /Detection awaits actual observers\. Do not decide concealment\./.test(l)));
    assert.match(o.state.places[o.state.scene.at].name, /den mouth/i);
    assert.ok((o.record.events || []).some((e) => e.t === 'check.recorded' && e.d.what === 'arrival stealth'), 'the line\'s promise is kept: the engine checks');
    hard(o, report);
});

test('A1b contract, T14: the extractor leaves the den mouth the reply tells unreported – his way\'s anchor is named as not reached, to player and narrator (synthetic P/X)', async () => {
    const report = archivedReport(U25[22], 1);
    report.deltas = report.deltas.filter((d) => d.type !== 'arrive');
    report.expected = { 1: { arrived: false } };
    const { t, o } = await den(1, { plan: REACH_DEN(), extract: [EXTRACT(report)] });
    assert.deepEqual(t.asked, ONE_CALL);
    assert.equal(o.state.scene.at, HABITAT);
    assert.deepEqual(o.record.end.missed.map((m) => [m.name, m.cls, m.told]), [['the den mouth upslope', 'unconfirmed', false]]);
    hard(o, { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: DEN_MOUTH }] });
});

// T5: two newer signs beside the den mouth of A1a (the setup of the T5 case above)
const twoSigns = async () => {
    const first = await den(1);
    const signs = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back down' },
        { seq: 2, type: 'thread', id: null, kind: 'sign', status: 'open', text: 'Old smoke stains mark a cleft in the ridge above the road' },
        { seq: 3, type: 'thread', id: null, kind: 'sign', status: 'open', text: 'A trampled line of fern runs east toward the stream' }] };
    const down = await playTurn(first.t.chat, '*i climb back down to the road*', 'He climbed back down to the road. Old smoke stains marked a cleft in the ridge above the road, and a trampled line of fern ran east toward the stream.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }])], extract: [EXTRACT(signs)] });
    const { marksOf } = await import('../../src/v4/movement.js');
    const open = marksOf(foldChat(down.chat).state, content);
    return { chat: down.chat, cleft: open.find((m) => /cleft/.test(m.text)).id, fern: open.find((m) => /fern/.test(m.text)).id, open: open.length };
};

test('T5 contract: the planner chose anchor A by mark, the reply realizes anchor B – .286 the arrival stands, the conflicting claim binds no anchor (diagnosis); realizing A is booked; a mark that is none binds nothing (synthetic P/X)', async () => {
    const { chat, cleft, fern, open } = await twoSigns();
    assert.ok(open >= 3, 'several open anchors: no one-anchor rule');
    const BEAR = { seq: 2, type: 'creature.new', ref: 'the bear', species: 'bear', anchor: 'bear', desc: ['brown bear asleep in the cleft'], count: 1, present: true, band: 'SHORT', life_stage: 'adult', population: 'independent', evidence: 'a brown bear slept' };
    const report = (realizes) => ({ scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'a smoke-blackened cleft', kind: 'site', parent: HABITAT } }, open: true, ...(realizes ? { realizes } : {}), evidence: 'He climbed to a smoke-blackened cleft' }, BEAR] });
    const climb = async (r, mark) => {
        const t = await playTurn(chat, '*i climb up to the smoky cleft*', 'He climbed to a smoke-blackened cleft in the ridge, where a brown bear slept.',
            { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the smoky cleft' }, relation: 'reach', mark, quote: 'i climb up to the smoky cleft' }])], extract: [EXTRACT(r)] });
        assert.deepEqual(t.asked, ONE_CALL);
        return { t, o: await observe(t.chat, t.x) };
    };
    const before = foldChat(chat).state;
    const b = await climb(report(fern), cleft);
    // .285: refused as another shown place than he chose, nothing of it made or with him. .286: his own step ends where the
    // story has him, the bear there with him; the report's claim that it is the other sign (fern) binds no anchor
    assert.equal(b.o.state.places[b.o.state.scene.at].name, 'a smoke-blackened cleft');
    assert.equal(b.o.state.places[b.o.state.scene.at].realizes, undefined, 'neither sign is bound by a conflicting claim');
    assert.ok(!Object.values(b.o.state.places).some((p) => p.realizes === fern), 'the fern is no place');
    assert.ok(b.o.state.scene.present.some((id) => newCreatures(before)(b.o.state.entities[id], id)), 'the bear is where he got');
    opened(b.o, 'chosen');
    hard(b.o, report(fern));
    const a = await climb(report(cleft), cleft);
    assert.equal(a.o.state.places[a.o.state.scene.at].realizes, cleft);
    assert.ok(a.o.state.scene.present.some((id) => newCreatures(before)(a.o.state.entities[id], id)), 'the bear is where he got');
    hard(a.o, report(cleft));
    // T7: a mark that is no open anchor of the area is ignored: among several anchors his focus binds none; the cleft is his find
    const x = await climb(report(null), 'thread.t99.9');
    assert.equal(outcomeOf(x.t).auth.local[0].mark, undefined);
    assert.equal(x.o.state.places[x.o.state.scene.at].realizes, undefined);
    hard(x.o, report(null));
});

// A16 (K3, U01 M73, U11 M17, U15 M125, U08 M63): the moves the original planner gave no command for, as the contract writes them
const WORKER = 'npc.bathhouse_worker';
const GUIDED_PROSE = "The worker dried her hands and walked ahead of him down Tanner's Row. The worker led him down Tanner's Row and into the physiker's shop, where a lean man in spectacles looked up.";
const toPhysiker = (extra = {}) => ({ scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "The worker led him down Tanner's Row and into the physiker's shop", ...extra }] });

test('A16 contract P – follow someone to a place (U11 M17): the go with guide arrives with her along; without her in the report he stays, said in the same turn (synthetic P/X)', async () => {
    const follow = [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide: WORKER, quote: 'i follow the bath worker to the physiker' }];
    const a = await ways(pre24(), '*i follow the bath worker to the physiker*', GUIDED_PROSE, follow, toPhysiker({ with: [WORKER] }));
    assert.deepEqual(a.t.asked, ONE_CALL);
    assert.ok(outcomeOf(a.t).actions.some((l) => /Only with the bathhouse worker leading him: if the bathhouse worker does not go with him in this reply, he stays at bathhouse by the old laundry weir\./.test(l)));
    assert.equal(a.o.state.scene.at, PHYSIKER);
    assert.ok(a.o.state.scene.present.includes(WORKER), 'she led him there');
    hard(a.o, toPhysiker({ with: [WORKER] }));
    const b = await ways(pre24(), '*i follow the bath worker to the physiker*', GUIDED_PROSE, follow, toPhysiker());
    assert.equal(b.o.state.scene.at, BATH, 'AK5: no arrival without his guide');
    assert.deepEqual(b.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'condition']]);
    assert.ok(b.o.card.some((i) => /^Nicht angekommen: physiker's shop on Tanner's Row \(Bedingung nicht erfüllt\)/.test(i.text)));
    hard(b.o, toPhysiker());
});

test('A16 contract P – leave a shop (U08 M63): exit out into the town, the merchant stays behind; .286 another shop the story takes him into stands, kept as diagnosis (§3.5/2, synthetic P/X)', async () => {
    const a4 = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { extract: archivedAnswers(U24[62]) });
    assert.ok(foldChat(a4.chat).state.scene.present.includes('npc.physiker_tanners_row'));
    // the form the relation rule asks for (exit, to: the place he comes out into); the engine takes the place around him
    const leave = [{ seq: 1, type: 'go', to: GLASSMERE, relation: 'exit', quote: 'i thank him and leave the shop' }];
    const row = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "He stepped out onto Tanner's Row" }] };
    const out = await ways(a4.chat, '*i thank him and leave the shop*', "He thanked the physiker and stepped out onto Tanner's Row. The street smelled of hides and lye.", leave, row);
    assert.deepEqual(out.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(out.t).auth.gos.map((g) => [g.to, g.relation]), [[GLASSMERE, 'exit']], 'a way out is a way (gos)');
    assert.equal(out.o.state.scene.at, 'loc.glassmere.tanners_row');
    assert.ok(!out.o.state.scene.present.includes('npc.physiker_tanners_row'), 'the merchant stays in his shop');
    assert.deepEqual(rejectedRules(out.o), []);
    hard(out.o, row);
    const shop = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: LANTERN, evidence: "He stepped out and into the lantern-stone seller's shop" }] };
    const no = await ways(a4.chat, '*i thank him and leave the shop*', "He thanked the physiker, stepped out and into the lantern-stone seller's shop.", leave, shop);
    assert.deepEqual(no.t.asked, ONE_CALL);
    // E3 review B7 ("bei exit die Siedlung"): .285 cut to the town he went out into, the shop refused and said. .286: his way out
    // ends where the story has him, in the lantern-stone seller's shop next door; the merchant stays in his shop
    assert.equal(no.o.state.scene.at, LANTERN);
    assert.ok(!no.o.state.scene.present.includes('npc.physiker_tanners_row'), 'the merchant stays in his shop');
    assert.deepEqual(no.o.record.end.missed, []);
    assert.ok(!no.o.panel.includes('Not reached'), no.o.panel);
    opened(no.o, 'way');
    hard(no.o, shop, { notWithPc: ['npc.physiker_tanners_row'] });
});

test('A16 contract P – the room he paid for (D3): Arch-Paket 2 – the bathhouse\'s told inside, with the planner\'s step and in the original form alike (synthetic P/X)', async () => {
    // .286: the planner's step into the paid room was booked as a room of its own, the original form (acceptance alone) kept
    // no_go. Arch-Paket 2 (Fachplan §13.3.3, §13.8: lodging as status, no room of an ordinary building): the private bath
    // room is the bathhouse he is in – no place, no refusal, nothing missed; the paid service stands
    const accept = JSON.parse(U24[59].extra.avereth.plan.raw[1]).commands[0];
    const room = { new: { name: 'private bath room at the back', kind: 'interior', parent: BATH } };
    const report = { scene: null, expected: { 2: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: room, evidence: "Last door. There's a bell-rope if you want more hot water.", with: [WORKER] }] };
    const places = Object.keys(foldChat(U24, 59).state.places).length;
    const t = await playTurn(U24.slice(0, 59), U24[59], U24[60].mes, { plan: [PLAN([accept, { seq: 2, type: 'go', to: { new: 'the private bath room' }, relation: 'enter', needs: 1, quote: 'ill take the private one then' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.equal(o.state.scene.at, BATH);
    assert.equal(Object.keys(o.state.places).length, places, 'no room of its own');
    assert.deepEqual(o.record.end.missed, []);
    hard(o, report);
    // the original form (the acceptance alone): the same end, the told room no refused arrival
    const orig = await playTurn(U24.slice(0, 59), U24[59], U24[60].mes, { extract: archivedAnswers(U24[60]) });
    const oo = await observe(orig.chat, orig.x);
    assert.equal(oo.state.scene.at, BATH);
    assert.equal(Object.keys(oo.state.places).length, places);
    assert.ok(!rejectedRules(oo).includes('arrive:no_go'));
});

test('A16 protection: a question and an NPC\'s consent are no step – the told walk is not his, said in the same turn (synthetic P/X)', async () => {
    const prose = "The worker pointed down Tanner's Row. He walked down Tanner's Row and into the physiker's shop.";
    const ask = await ways(pre24(), '*could you show me the way to the physiker?*', prose, [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', quote: 'could you show me the way to the physiker?' }], toPhysiker());
    assert.deepEqual(outcomeOf(ask.t).dropped.map((x) => x.rule), ['question']);
    assert.equal(ask.o.state.scene.at, BATH);
    assert.deepEqual(ask.o.record.end.missed.map((m) => m.cls), ['not_chosen']);
    hard(ask.o, toPhysiker());
    const consent = await ways(pre24(), '*the worker nods and says she will take me to the physiker*', prose, [], toPhysiker());
    assert.equal(consent.o.state.scene.at, BATH);
    assert.deepEqual(outcomeOf(consent.t).auth.gos, []);
    hard(consent.o, toPhysiker());
});

test('E3 after: its way is drawn as any before the reply; the arrival waits for its prerequisite in the report (arrive.after); without it he stays, said in the same turn – also where the prerequisite did not happen (synthetic P/X)', async () => {
    const go = [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', after: 'my boots', quote: 'once the worker brings my boots i walk to the physiker' }];
    const prose = "The worker came back with his boots, still warm from the stove. Once he had pulled them on he walked down Tanner's Row and into the physiker's shop.";
    const shown = toPhysiker({ after: 'The worker came back with his boots', evidence: "he walked down Tanner's Row and into the physiker's shop" });
    const a = await ways(pre24(), '*once the worker brings my boots i walk to the physiker*', prose, go, shown);
    assert.deepEqual(a.t.asked, ONE_CALL);
    const out = outcomeOf(a.t);
    assert.ok(out.actions.some((l) => /Only after what he waits for \(my boots\): unless the story shows it happen first, he stays at bathhouse by the old laundry weir\./.test(l)));
    assert.equal(out.auth.gos[0].after, 'my boots');
    // E3 review B1 (§4.6/1): before the reply the conditional way is drawn as any – the town's leg (PULSE), his goal; §4.6/6
    // gates only its arrival (until the review nothing of it was drawn: no leg, no goal)
    const plain = await ways(pre24(), '*i walk to the physiker*', prose, [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', quote: 'i walk to the physiker' }], shown);
    const leg = (t) => { const p = outcomeOf(t).auth.pulse; return [p?.exposure, p?.leg, p?.frame, p?.p]; };
    assert.deepEqual(leg(a.t), leg(plain.t));
    assert.equal(leg(a.t)[0], 'travel');
    const goal = (t) => t.chat[t.u].extra.avereth.events.filter((e) => e.t === 'intent.set').map((e) => e.d.intent.goal);
    assert.deepEqual(goal(a.t), goal(plain.t));
    assert.equal(a.o.state.scene.at, PHYSIKER);
    assert.equal(a.o.state.clock.minute, plain.o.state.clock.minute);
    hard(a.o, shown);
    for (const report of [toPhysiker({ evidence: "he walked down Tanner's Row and into the physiker's shop" }), toPhysiker({ after: 'the worker brought his boots' })]) {
        const b = await ways(pre24(), '*once the worker brings my boots i walk to the physiker*', report.deltas[0].after ? "He walked down Tanner's Row and into the physiker's shop." : prose, go, report);
        assert.equal(b.o.state.scene.at, BATH, 'AK5: no arrival without its prerequisite shown first');
        assert.deepEqual(b.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'condition']]);
        hard(b.o, report);
    }
    // the prerequisite does not happen, the reply keeps him at the bath: his way's goal is not reached, and that is said as for
    // any way (E3 review B4, §4.9 source 3: the same words whether it did not happen or the report left it out, T14)
    const wait = { scene: null, expected: { 1: { arrived: false } }, deltas: [] };
    const c = await ways(pre24(), '*once the worker brings my boots i walk to the physiker*', 'The worker had not come back with his boots yet; he waited by the warm pool.', go, wait);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.equal(c.o.state.scene.at, BATH);
    assert.deepEqual(c.o.record.end.missed.map((m) => [m.to, m.cls, m.told]), [[PHYSIKER, 'unconfirmed', false]]);
    assert.ok(c.o.panel.includes("Not reached: physiker's shop on Tanner's Row (his arrival there is not confirmed)"), c.o.panel);
    assert.ok(c.o.card.some((i) => /^Reise unterbrochen: physiker's shop on Tanner's Row nicht erreicht/.test(i.text)));
    assert.ok(c.o.where.some((l) => /^WHERE — bathhouse by the old laundry weir .*He did not get to physiker's shop on Tanner's Row/.test(l)));
    assert.match(c.o.historyMark, /did not reach physiker's shop on Tanner's Row/);
    hard(c.o, wait);
});

test('E3 alone: the planner\'s alone keeps his follower back where his words do not say it; without it the follower goes along (synthetic P/X)', async () => {
    const prose = "He left Bren by the bath and walked down Tanner's Row and into the physiker's shop.";
    const report = toPhysiker({ evidence: "walked down Tanner's Row and into the physiker's shop", with: ['npc.bren'] });
    const go = (alone) => [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', ...(alone ? { alone } : {}), quote: 'i leave Bren at the bath and walk to the physiker' }];
    const a = await ways(pre24(true), '*i leave Bren at the bath and walk to the physiker*', prose, go(true), report);
    assert.deepEqual(a.t.asked, ONE_CALL);
    assert.equal(outcomeOf(a.t).auth.gos[0].solo, true);
    assert.ok(outcomeOf(a.t).actions.some((l) => /He goes alone: whoever follows him stays at bathhouse by the old laundry weir\./.test(l)));
    assert.equal(a.o.state.scene.at, PHYSIKER);
    assert.ok(!a.o.state.scene.present.includes('npc.bren'), 'Bren stays at the bath');
    hard(a.o, report);
    const b = await ways(pre24(true), '*i leave Bren at the bath and walk to the physiker*', prose, go(null), report);
    assert.equal(outcomeOf(b.t).auth.gos[0].solo, false, 'his words alone ("leave Bren") are no "alone" of the old adapter');
    assert.ok(b.o.state.scene.present.includes('npc.bren'));
});

test('E3 an approach the planner chose stays a standpoint in the building (his own limit); a way he chose to a place out in the town gets there – .286 also another one the story has him at, kept as diagnosis (E3 review B8, synthetic P/X)', async () => {
    const well = { new: { name: 'the old well behind the hall', kind: 'site', parent: 'loc.ashbridge' } };
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: well, open: true, evidence: 'stood at the old well behind the hall' }] };
    const prose = 'Alaric crossed the hall, went out the side door and stood at the old well behind the hall.';
    const walk = (relation) => playTurn(U22.slice(0, 7), '*i walk over to the old well behind the hall*', prose,
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the old well behind the hall' }, relation, quote: 'i walk over to the old well behind the hall' }])], extract: [EXTRACT(report)] });
    const a = await walk('approach');
    const oa = await observe(a.chat, a.x);
    assert.equal(oa.state.scene.at, 'loc.ashbridge.guild_hall', 'AK5: an approach ends at a standpoint, never at another site');
    assert.ok(outcomeOf(a).actions.some((l) => /^1\. LOCAL APPROACH — the old well behind the hall\. Follow the chosen movement; he stays at /.test(l)), 'its line promises no site of the town');
    hard(oa, report);
    const r = await walk('reach');
    const or = await observe(r.chat, r.x);
    assert.match(or.state.places[or.state.scene.at].name, /old well/);
    assert.ok(outcomeOf(r).actions.some((l) => /^1\. GOES — to the old well behind the hall: .*or out to it where it lies in the open of Ashbridge; no other place of Ashbridge instead/.test(l)));
    hard(or, report);
    // §3.3 (the area of a step in a building is the building), R3/T12: the counter he went to is no market square the reply
    // invents out in the town – refused as beyond his way's area, its stall-keeper with it, as for his approach
    const market = { new: { name: 'the market square', kind: 'site', parent: 'loc.ashbridge' } };
    const keeper = { seq: 2, type: 'person.new', ref: 'the stall-keeper', name: null, role: 'stall-keeper', desc: ['stout stall-keeper'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'a stout stall-keeper' };
    const sub = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: market, open: true, evidence: 'he went out to the market square' }, keeper] };
    const m = await playTurn(U22.slice(0, 7), '*i go to the counter*', 'Alaric did not stop at the counter; he went out to the market square, where a stout stall-keeper was laying out his wares.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the counter' }, relation: 'reach', quote: 'i go to the counter' }])], extract: [EXTRACT(sub)] });
    const om = await observe(m.chat, m.x);
    assert.deepEqual(m.asked, HALL_CALL);
    // .285: no substitute place out in the town (refused, 'area'); .286: his own way (reach) ends where the story has him, on the
    // square with the stall-keeper – the area check is the diagnosis
    assert.equal(om.state.places[om.state.scene.at].name, 'the market square');
    assert.deepEqual(om.record.end.missed, []);
    opened(om, 'area');
    hard(om, sub);
});

test('A3a contract P – search (until E3 the within of CURRENT HABITAT): his go with relation search is the search of the hunting ground – one local step, the den found with its wolves (synthetic P, original X)', async () => {
    // the original P is an activity search; the contract writes the go the relation rule asks for, in his words or by the
    // place he is at: the same step, its check and its find
    const report = archivedReport(U25[18], 0);
    const before = foldChat(U25, 17).state;
    for (const to of [{ scene: 'the tracks in the ground' }, HABITAT]) {
        const { t, o } = await tracks(0, { plan: [PLAN([{ seq: 1, type: 'go', to, relation: 'search', quote: 'i follow the tracks in the ground' }])] });
        assert.deepEqual(t.asked, ONE_CALL);
        assert.deepEqual([outcomeOf(t).auth.local.map((x) => [x.relation, x.scope]), outcomeOf(t).auth.gos], [[['search', HABITAT]], []]);
        assert.match(o.state.places[o.state.scene.at].name, /wolf den/i);
        const wolves = Object.keys(o.state.entities).filter((id) => newCreatures(before)(o.state.entities[id], id));
        assert.ok(wolves.length >= 1 && wolves.every((id) => o.state.scene.present.includes(id)), 'the wolves are where he got');
        hard(o, report);
    }
});

test('E3 continue: his go with relation continue goes on along the way that stopped short where his words name its destination; another destination of his is his way there; waiting for a prerequisite it arrives only with it (E3 review B6, synthetic P/X)', async () => {
    // A9 protection: the way to the catacombs stopped short at a wayside shrine
    const shrine = { new: { name: 'Roadside shrine-chapel by the ford road', kind: 'site', parent: 'realm.valedorn_crown' } };
    const { t: short } = await gateTurn({ expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: shrine, evidence: 'The chapel ruin sat above the water on a low rise' }] });
    // the stored way where `to` names no destination of its own (to: null, the planner's parse) or names its destination – by
    // the identity a go reads his words with, no word list ("onward" would be a new place of that name)
    const on = (extra = {}) => [{ seq: 1, type: 'go', to: { new: 'the catacombs' }, relation: 'continue', quote: 'i continue onward', ...extra }];
    const report = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'He reached the chapel ruin above the ford' }] };
    const prose = 'Alaric walked on along the ford road. He reached the chapel ruin above the ford, the gate of the catacombs.';
    const a = await ways(short.chat, '*i continue onward*', prose, on(), report);
    assert.deepEqual(a.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(a.t).auth.gos.map((g) => g.to), [CATACOMBS], 'his stored way');
    assert.equal(a.o.state.scene.at, CATACOMBS);
    hard(a.o, report);
    // another destination of his own (L10: the planner's to stays his choice): his way there, never the stored one instead
    const MILL = { new: { name: 'Old watermill on the ford road', kind: 'site', parent: 'realm.valedorn_crown' } };
    const mill = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: MILL, evidence: 'he reached the old watermill on the ford road' }] };
    const quote = 'i continue on to the old watermill on the ford road instead';
    const c = await ways(short.chat, `*${quote}*`, 'Alaric turned his back on the catacombs road and walked downstream until he reached the old watermill on the ford road, its wheel still.',
        [{ seq: 1, type: 'go', to: { new: 'the old watermill on the ford road' }, relation: 'continue', quote }], mill);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(c.t).auth.gos.map((g) => [g.to, g.newName, g.relation]), [[null, 'the old watermill on the ford road', 'reach']]);
    assert.match(outcomeOf(c.t).actions[0], /^1\. GOES — to the old watermill on the ford road/);
    assert.match(c.o.state.places[c.o.state.scene.at].name, /watermill/i);
    assert.deepEqual(c.o.record.end.missed, []);
    hard(c.o, mill);
    const b = await ways(short.chat, '*once the rain stops i continue onward*', prose, on({ after: 'the rain stops' }), report);
    assert.ok(outcomeOf(b.t).actions.some((l) => /Only after what he waits for \(the rain stops\): unless the story shows it happen first, he stays at Roadside shrine-chapel by the ford road\./.test(l)));
    assert.notEqual(b.o.state.scene.at, CATACOMBS, 'AK5: no arrival without its prerequisite');
    assert.deepEqual(b.o.record.end.missed.map((m) => [m.to, m.cls]), [[CATACOMBS, 'condition']]);
    hard(b.o, report);
});

test('E3 gate or entry by the relation (§7.2): on the road an approach ends at the catacombs\' gate and an entry crosses it, whatever his words; at the gate an approach keeps him outside (synthetic P/X)', async () => {
    const step = async (prefix, relation, quote, report = { expected: { 1: { arrived: false } }, deltas: [] }, prose = 'He walked on.') => {
        const t = await playTurn(prefix, `*${quote}*`, prose, { plan: [PLAN([{ seq: 1, type: 'go', to: CATACOMBS, relation, quote }])], extract: [EXTRACT(report)] });
        assert.deepEqual(t.asked, ONE_CALL);
        const g = outcomeOf(t).auth.gos[0];
        return { t, g: g ? [g.relation, g.enter?.gate] : null };
    };
    // until E3 the words decided (GATE_WORDS, entersThisDungeon: the adapters of an answer without a relation)
    const road = U17.messages.slice(0, 17);
    assert.deepEqual((await step(road, 'approach', 'i go into the catacombs')).g, ['approach', true]);
    assert.deepEqual((await step(road, 'enter', 'i walk up to the catacombs gate')).g, ['enter', false]);
    // at the gate (A9 contract X): until E3 a go to the gate he stands at was the way in, whatever relation it had
    const { t: gate } = await gateTurn({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] });
    const stay = await step(gate.chat, 'approach', 'i step up to the gate and look at it', { expected: {}, deltas: [] }, 'He stood before the iron-banded door and looked at it.');
    assert.equal(stay.g, null);
    assert.match(outcomeOf(stay.t).actions[0], /^1\. NOTHING TO DO — he is already at Old Crown Catacombs\./);
    const o = await observe(stay.t.chat, stay.t.x);
    assert.equal(o.state.scene.at, CATACOMBS);
    hard(o, { expected: {}, deltas: [] });
    assert.deepEqual((await step(gate.chat, 'enter', 'i go in')).g, ['enter', false]);
});

test('E3 an approach the planner chose to a shop he knows goes up to it: the shop the reply takes him into is not entered, he is out in the town before it; inside its own building nothing moves him out (synthetic P/X)', async () => {
    const go = [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', quote: "i walk up to the physiker's door and wait outside" }];
    const report = toPhysiker({ evidence: "He walked down Tanner's Row and pushed open the physiker's door" });
    const a = await ways(pre24(), "*i walk up to the physiker's door and wait outside*", "He walked down Tanner's Row and pushed open the physiker's door. A lean man in spectacles looked up.", go, report);
    assert.deepEqual(a.t.asked, ONE_CALL);
    assert.equal(a.o.state.scene.at, GLASSMERE, 'AK5: up to it, not into it – out in the town before it (V6)');
    assert.ok(!a.o.state.scene.present.includes('npc.physiker_tanners_row'), 'the merchant inside is not with him');
    hard(a.o, report, { notWithPc: ['npc.physiker_tanners_row'] });
    // from inside the building a place belongs to, the town outside is not on his way: a refused entry leaves him there
    const { allowedArrival, stepFields } = await import('../../src/v4/movement.js');
    const s = foldChat(pre24()).state;
    const room = `${BATH}.back_room`;
    s.places[room] = { id: room, name: 'the back room', kind: 'interior', parent: BATH };
    const step = { seq: 1, to: room, relation: 'approach' };
    assert.deepEqual(allowedArrival(s, [{ ...step, ...stepFields(s, step) }], room, { content }), { why: 'he went up to the back room; going in is not this step', cls: 'limit', own: true }); // .286: his own limit (binding)
});

test('A4 contract P – his way out with his search (exit + activity search): the trade walk of E2 – inside the physiker\'s shop with the merchant, one call each; its receipt read as in E2 (E3 review B13, synthetic P, original X with a go receipt)', async () => {
    // the original P made the way out an approach ({scene: "out of the bathhouse, into Glassmere"}); the contract names its
    // relation – a way out (gos) that carries his search (R1): the same ends, the same booking
    const commands = JSON.parse(U24[61].extra.avereth.plan.raw[0]).commands.map((c) => (c.type === 'go' ? { ...c, to: GLASSMERE, relation: 'exit' } : c));
    const receipt = (arrived) => { const r = archivedReport(U24[62]); r.expected = { 1: { arrived } }; return r; };
    const run = (cmds, r) => playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { plan: [PLAN(cmds)], extract: [EXTRACT(r), EXTRACT(r)] });
    const t = await run(commands, receipt(false));
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(t).auth.gos.map((g) => [g.to, g.relation, g.search?.seq]), [[GLASSMERE, 'exit', 2]]);
    assert.equal(o.state.scene.at, PHYSIKER);
    assert.ok(o.state.scene.present.includes('npc.physiker_tanners_row'), 'the merchant is there');
    hard(o, receipt(false));
    // §2.1 (B13): the receipt of a trade walk is E2's – "reached" inside a business, not at the town his way out goes to, asks
    // E2's repair, in the contract's form as in the form of before (a go to the town and the search); the world is the same
    for (const cmds of [commands, commands.map(({ relation, ...c }) => c)]) {
        const r = await run(cmds, receipt(true));
        assert.deepEqual(r.asked, { plan: ['plan'], extract: ['extract', 'extract_repair'] });
        assert.equal((await observe(r.chat, r.x)).state.scene.at, PHYSIKER);
    }
});

test('A5 contract P – the counter as a way he chose (reach {scene}): reached where he is, at it – no repair for the receipt, no turn-end line, the registration runs (synthetic P/X)', async () => {
    const before = foldChat(U22, 7).state;
    const commands = JSON.parse(U22[7].extra.avereth.plan.raw.at(-1)).commands.map((c) => (c.type === 'go' ? { ...c, relation: 'reach' } : c));
    const report = archivedReport(U22[8]);
    report.expected = { ...report.expected, 1: { arrived: true } };
    const t = await playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, HALL_CALL, 'AK5: the receipt of a step to a focus he reached where he is asks no repair');
    assert.deepEqual(outcomeOf(t).auth.local.map((x) => [x.relation, x.focus]), [['reach', 'the counter']]);
    assert.equal(o.state.scene.at, before.scene.at, 'no place of its own for the counter');
    assert.deepEqual(o.record.end?.missed ?? [], []);
    assert.ok(o.state.offers?.['offer.registration'], 'the registration runs');
    // E3 review B9: reached where he is, at it – the receipt is answered (no arrival_evidence, no correction for the next
    // narrator) and his standpoint is the counter, as an approach books it; the refusals are the original's but its
    // standpoint_evidence (the approach's own standpoint, not narrated): one fewer (until the review: arrival_evidence instead)
    assert.equal(o.state.scene.focus, 'the counter');
    assert.ok(!o.corrections.some((l) => /arrival was reported without its arrive event/.test(l)), o.corrections.join(' | '));
    const orig = await playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { extract: archivedAnswers(U22[8]) });
    const oo = await observe(orig.chat, orig.x);
    assert.ok(rejectedRules(oo).includes('expected:standpoint_evidence'));
    assert.deepEqual(rejectedRules(o), rejectedRules(oo).filter((r) => r !== 'expected:standpoint_evidence'));
    hard(o, report);
});

test('A1c contract P – "I squeeze past the slab into the den": Arch-Paket 2 – attempt (pass) + a step that needs it: past the slab → the step runs; failed → NOT DONE, the slab stays, no double time; the told passage books nothing (B16, synthetic P/X)', async () => {
    // .286: attempt + the planner's go into the den's interior by its place id (enter, reach) with needs. Arch-Paket 2
    // (Fachplan §13.3.3, §13.8): the den has no interior place to go into; the step that needs the slab passed is his search
    // of the den behind it. The protection is the same: only his attempt passes the slab, a step that needs it waits for it
    const first = await den(1);
    const MOUTH = first.o.state.scene.at;
    const scores = content.rules.checks.difficulty_scores; const was = { ...scores };
    const CUB = { seq: 3, type: 'creature.new', ref: 'the cub', name: null, species: 'wolf', anchor: 'wolf', desc: ['a half-grown cub'], count: 1, present: true, band: 'SHORT', evidence: 'A half-grown cub cowered at the back' };
    const deltas = [{ seq: 1, type: 'time', minutes: 2, evidence: 'He squeezed past the slab' }, { seq: 2, type: 'arrive', at: { new: { name: 'the dark of the den', kind: 'interior', parent: MOUTH } }, evidence: 'squeezed past the slab into the dark of the den' }, CUB];
    const prose = 'He squeezed past the slab into the dark of the den. A half-grown cub cowered at the back.';
    const cmds = [{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab' },
        { seq: 2, type: 'activity', kind: 'search', what: 'the den behind the slab', minutes: null, until: null, needs: 1, quote: 'into the den' }];
    try {
        scores.moderate = -2; // sure to succeed
        const passed = { scene: null, expected: { 2: { minutes: 10, done: true } }, deltas };
        const ok = await ways(first.t.chat, '*i squeeze past the slab into the den*', prose, cmds, passed);
        assert.deepEqual(ok.t.asked, ONE_CALL, 'AK5, no repeat call');
        assert.equal(ok.o.state.scene.at, MOUTH);
        assert.equal(ok.o.state.features['feat.1'].status, 'passed');
        assert.ok(!outcomeOf(ok.t).actions.some((l) => /NOT DONE/.test(l)), outcomeOf(ok.t).actions.join(' | '));
        assert.deepEqual(ok.o.record.end?.missed ?? [], []);
        hard(ok.o, passed);
        scores.moderate = 1e9; // sure to fail: the reply still tells the passage (B16)
        const failed = { scene: null, expected: {}, deltas };
        const no = await ways(first.t.chat, '*i squeeze past the slab into the den*', prose, cmds, failed);
        assert.deepEqual(no.t.asked, ONE_CALL, 'AK5, no repeat call');
        assert.equal(no.o.state.scene.at, MOUTH);
        assert.equal(no.o.state.features['feat.1'].status, 'active', 'the told passage passes no obstacle');
        assert.ok(outcomeOf(no.t).actions.some((l) => /^2\. NOT DONE .*which failed/.test(l)), outcomeOf(no.t).actions.join(' | '));
        assert.equal(no.o.state.clock.minute - first.o.state.clock.minute, 2, 'no double time');
        hard(no.o, failed);
    } finally { Object.assign(scores, was); }
});

// ---------------------------------------------------------------------------------------- E3 review (independent): the engine
// The verified findings of the independent review of the E3 diff in the engine's part (groups B1–B15), each as the case that
// showed it (synthetic P/X; one planner and one extractor call each where the full chain runs).
const pulseOf = (t) => { const p = outcomeOf(t).auth.pulse; return { exposure: p?.exposure, leg: p?.leg ?? null, frame: p?.frame, p: p?.p }; };
const turnEvents = (t, ...types) => t.chat[t.u].extra.avereth.events.filter((e) => types.includes(e.t)).map((e) => e.t);
const forcePulse = async (force, fn) => { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } };

test('E3 review B1: a way that waits for a prerequisite is drawn as the same way without it – the road\'s leg, its roll and his goal; a Living Dungeon\'s encounter ahead; every line says the condition (synthetic P/X)', async () => {
    // the road out of Alderwatch (U25 M15/M16, the original reply after the prerequisite)
    const prose = `The clerk stamped his papers and handed them back. ${proseOf(U25[16])}`;
    const road = (after) => { const r = archivedReport(U25[16]); if (after) r.deltas.find((d) => d.type === 'arrive').after = 'The clerk stamped his papers and handed them back'; return r; };
    const go = (after) => [{ seq: 1, type: 'go', to: HABITAT, relation: 'reach', ...(after ? { after: 'the clerk stamps my papers' } : {}), quote: 'once the clerk stamps my papers i walk out to the wooded bends' }];
    const player = '*once the clerk stamps my papers i walk out to the wooded bends*';
    const plain = await ways(U25.slice(0, 15), player, prose, go(false), road(false));
    const cond = await ways(U25.slice(0, 15), player, prose, go(true), road(true));
    assert.deepEqual(cond.t.asked, ONE_CALL);
    assert.deepEqual(pulseOf(cond.t), pulseOf(plain.t));
    assert.equal(pulseOf(cond.t).exposure, 'travel', 'the leg of the road, not the hall\'s scene (until the review: scene, inside)');
    assert.deepEqual(turnEvents(cond.t, 'intent.set', 'pulse.rolled'), ['intent.set', 'pulse.rolled']);
    assert.ok(blockOf(cond.t).includes('THE ROAD — this leg toward the wooded bends'), 'its roll of the road');
    assert.ok(outcomeOf(cond.t).actions[0].endsWith("Only after what he waits for (the clerk stamps my papers): unless the story shows it happen first, he stays at Adventurers' Guild hall, Alderwatch."));
    assert.deepEqual([cond.o.state.scene.at, cond.o.state.clock.minute], [plain.o.state.scene.at, plain.o.state.clock.minute]);
    hard(cond.o, road(true));
    // into the catacombs from their gate (U17, A9 contract X): the first part's encounter placed ahead and met there
    const { t: gate } = await gateTurn({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] });
    const inProse = 'Ossler unlocked the iron-banded door and stepped aside. Alaric went down the worn stair into the first hall of the catacombs, cold air on his face.';
    const inReport = (after) => ({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: `${CATACOMBS}.l1_s1`, evidence: 'Alaric went down the worn stair into the first hall of the catacombs', ...(after ? { after: 'Ossler unlocked the iron-banded door' } : {}) }] });
    const enter = (after) => ways(gate.chat, '*once ossler unlocks the door i go down into the catacombs*', inProse,
        [{ seq: 1, type: 'go', to: CATACOMBS, relation: 'enter', ...(after ? { after: 'Ossler unlocks the door' } : {}), quote: 'once ossler unlocks the door i go down into the catacombs' }], inReport(after));
    const p = await enter(false), c = await enter(true);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.deepEqual(turnEvents(c.t, 'dungeon.ahead'), ['dungeon.ahead'], 'the engine\'s encounter ahead (until the review: none)');
    const foes = (o) => o.state.scene.present.filter((id) => o.state.entities[id]?.kind === 'creature').length;
    assert.deepEqual([c.o.state.scene.at, foes(c.o)], [p.o.state.scene.at, foes(p.o)]);
    assert.equal(foes(c.o), 2);
    assert.match(outcomeOf(c.t).actions[0], /^1\. GOES — on into part 1 of level 1 .*Only after what he waits for \(Ossler unlocks the door\): unless the story shows it happen first, he stays at Old Crown Catacombs\.$/);
    hard(c.o, inReport(true));
});

test('E3 review B1: a guided way out of the catacombs rolls the hidden trap on its way and claims its road leg, as the archived way (User20 M49, synthetic P, player turn)', async () => {
    const FX = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
    const { prepareGenerationAsync } = await import('../../src/v4/runtime.js');
    const { rec } = await import('../../src/host.js');
    const answers = FX.answers['49'];
    const planned = JSON.parse(answers[0].content);
    const guide = foldChat(structuredClone(FX.chat.slice(0, 49))).state.scene.present.find((id) => id !== 'pc');
    const turn = (extra) => forcePulse({ open: false }, async () => {
        const chat = structuredClone(FX.chat.slice(0, 50));
        delete chat[49].extra.avereth;
        const p = structuredClone(planned);
        for (const c of p.commands) if (c.type === 'go') Object.assign(c, extra);
        const queue = [{ content: JSON.stringify(p) }, ...answers.slice(1)];
        const calls = [];
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); return queue.shift().content; } });
        const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
        return { calls, springs: (o.conditionals || []).filter((k) => k.kind === 'spring').map((k) => [k.feature, k.at]), pulse: [o.auth.pulse?.exposure, o.auth.pulse?.leg], guides: o.auth.gos.map((g) => g.guide || null) };
    });
    const archived = await turn({}), guided = await turn({ guide });
    assert.deepEqual(guided.calls, ['plan']);
    assert.deepEqual(guided.guides, [guide, guide]);
    assert.deepEqual([guided.springs, guided.pulse], [archived.springs, archived.pulse], 'until the review: no trap rolled, no leg');
    assert.equal(guided.springs.length, 1);
    assert.deepEqual(guided.pulse, ['travel', 2]);
});

test('E3 review B1: a way that waited for a prerequisite the reply does not show sets him on no road – the engine\'s point on the way stands only on its evidence; his goal is said as for any way (synthetic P/X)', async () => {
    const report = { scene: null, expected: { 1: { arrived: false } }, deltas: [] };
    const prose = 'The clerk had not stamped his papers yet. Alaric waited by the counter while the clerk sorted slips.';
    const go = (after) => [{ seq: 1, type: 'go', to: HABITAT, relation: 'reach', ...(after ? { after: 'the clerk stamps my papers' } : {}), quote: 'once the clerk stamps my papers i walk out to the wooded bends' }];
    for (const kind of ['meeting', 'danger']) {
        // the same reply after the way without it: the engine's window books its point on the road (its own authority)
        const plain = await forcePulse({ open: true, kind }, () => ways(U25.slice(0, 15), '*once the clerk stamps my papers i walk out to the wooded bends*', prose, go(false), report));
        assert.equal(plain.o.state.places[plain.o.state.scene.at].kind, 'realm');
        const r = await forcePulse({ open: true, kind }, () => ways(U25.slice(0, 15), '*once the clerk stamps my papers i walk out to the wooded bends*', prose, go(true), report));
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(outcomeOf(r.t).auth.pulse?.[kind === 'danger' ? 'halt' : 'passing'], true);
        assert.equal(r.o.state.scene.at, 'loc.alderwatch.guild_hall', `AK1: he did not set out (${kind})`);
        assert.deepEqual(r.o.record.end.missed.map((m) => [m.to, m.cls, m.told, m.partial ?? null]), [[HABITAT, 'unconfirmed', false, null]]);
        assert.match(r.o.historyMark, /did not reach the wooded bends/);
        hard(r.o, { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: HABITAT }] });
    }
});

/** What the extractor is asked for a reply (its request's text), the turn played up to its extraction. */
async function extractorAsked(prefix, player, commands, prose) {
    const { prepareGenerationAsync, processReplyAny, runExtraction } = await import('../../src/v4/runtime.js');
    const chat = structuredClone(prefix);
    chat.push({ name: 'You', is_user: true, is_system: false, send_date: '', mes: player, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => JSON.stringify({ commands }) });
    chat.push({ name: 'Avereth Engine Test v4', is_user: false, is_system: false, send_date: '', mes: prose, extra: {} });
    processReplyAny(chat, chat.length - 1, content, {});
    let seen = '';
    await runExtraction(chat, chat.length - 1, content, async (req) => { seen = req.messages.map((m) => m.content).join('\n'); return JSON.stringify({ scene: null, expected: { 1: { arrived: false } }, deltas: [] }); });
    return seen;
}

test('E3 review B2: the guide is the one the record knows by the planner\'s words (her label), resolved when the step is authorized; words that name nobody known bind nothing – a plain way, no line names them (synthetic P/X)', async () => {
    const byLabel = await ways(pre24(), '*i follow the bath worker to the physiker*', GUIDED_PROSE, [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide: 'the bathhouse worker', quote: 'i follow the bath worker to the physiker' }], toPhysiker({ with: [WORKER] }));
    assert.deepEqual(byLabel.t.asked, ONE_CALL);
    assert.equal(outcomeOf(byLabel.t).auth.gos[0].guide, WORKER);
    assert.equal(byLabel.o.state.scene.at, PHYSIKER, 'until the review: refused, the label compared as text');
    hard(byLabel.o, toPhysiker({ with: [WORKER] }));
    assert.match(await extractorAsked(pre24(), '*i follow the bath worker to the physiker*', [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide: 'the bathhouse worker', quote: 'i follow the bath worker to the physiker' }], GUIDED_PROSE),
        /Step 1 waits for npc\.bathhouse_worker to lead him/, 'the extractor is told her id');
    // the boy the record does not know yet ({"new": …} or his description): no condition – the way as without a guide
    const boyProse = "A barefoot boy waved him along. Alaric followed the boy down Tanner's Row and into the physiker's shop, where a lean man in spectacles looked up.";
    const boy = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'person.new', ref: 'the boy', name: null, role: 'errand boy', desc: ['barefoot boy'], present: true, relevant: false, threat: false, armed: null, band: 'SHORT', evidence: 'A barefoot boy waved him along' },
        { seq: 2, type: 'arrive', at: PHYSIKER, with: ['the boy'], evidence: "Alaric followed the boy down Tanner's Row and into the physiker's shop" }] };
    for (const guide of [{ new: 'the boy' }, 'the boy']) {
        const r = await ways(pre24(), '*i follow the boy to the physiker*', boyProse, [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide, quote: 'i follow the boy to the physiker' }], boy);
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(outcomeOf(r.t).auth.gos[0].guide, undefined);
        assert.ok(!/Only with|leading him/.test(outcomeOf(r.t).actions[0]), outcomeOf(r.t).actions[0]);
        assert.ok(!(await extractorAsked(pre24(), '*i follow the boy to the physiker*', [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide, quote: 'i follow the boy to the physiker' }], boyProse)).includes('waits for'), 'no extractor line for a guide nobody knows');
        assert.equal(outcomeOf(r.t).auth.pulse?.exposure, 'travel');
        assert.equal(r.o.state.scene.at, PHYSIKER, 'until the review: refused (condition)');
        hard(r.o, boy);
    }
});

test('E3 review B3: the condition is the step\'s – met once an arrival of it carried the evidence (the row, then the shop); the prerequisite the report quotes as the reply tells it stands in other words, never told after the arrival (synthetic P/X)', async () => {
    const after = (a, quote) => [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', after: a, quote }];
    const ROW = { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } };
    const two = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: ROW, open: true, after: 'The worker came back with his boots', evidence: "stepped out onto Tanner's Row" },
        { seq: 2, type: 'arrive', at: PHYSIKER, evidence: "walked into the physiker's shop" }] };
    const c = await ways(pre24(), '*once the worker brings my boots i walk to the physiker*', "The worker came back with his boots. Alaric pulled them on, stepped out onto Tanner's Row and walked into the physiker's shop.",
        after('my boots', 'once the worker brings my boots i walk to the physiker'), two);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.equal(c.o.state.scene.at, PHYSIKER, 'until the review: the shop refused (condition) after the row was booked');
    assert.deepEqual(rejectedRules(c.o), []);
    hard(c.o, two);
    const rain = toPhysiker({ after: 'The downpour ended at last', evidence: "Alaric walked down Tanner's Row and into the physiker's shop" });
    for (const [prose, at] of [["The downpour ended at last. Alaric walked down Tanner's Row and into the physiker's shop.", PHYSIKER], ["Alaric walked down Tanner's Row and into the physiker's shop. The downpour ended at last.", BATH]]) {
        const b = await ways(pre24(), '*once the rain stops i walk to the physiker*', prose, after('the rain stops', 'once the rain stops i walk to the physiker'), rain);
        assert.deepEqual(b.t.asked, ONE_CALL);
        assert.equal(b.o.state.scene.at, at);
        assert.deepEqual(b.o.record.end.missed.map((m) => [m.to, m.cls]), at === BATH ? [[PHYSIKER, 'condition']] : []);
        hard(b.o, rain);
    }
});

test('E3 review B4: a told arrival on a guided or conditional way the report leaves out is said as for any way (T14, §4.9 source 3) – panel, card, WHERE bridge, history mark (synthetic P/X)', async () => {
    const prose = "The worker came back with his boots. She dried her hands and led him down Tanner's Row and into the physiker's shop, where a lean man in spectacles looked up from his mortar.";
    const report = { scene: null, expected: { 1: { arrived: false } }, deltas: [] };
    for (const extra of [{ guide: WORKER }, { after: 'the worker brings my boots' }]) {
        const r = await ways(pre24(), '*once the worker brings my boots i follow her to the physiker*', prose, [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', quote: 'once the worker brings my boots i follow her to the physiker', ...extra }], report);
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(r.o.state.scene.at, BATH);
        assert.deepEqual(r.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'unconfirmed']], 'until the review: no entry, a silent deviation');
        assert.ok(r.o.panel.includes("NOT ARRIVED — Alaric is at bathhouse by the old laundry weir. Not reached: physiker's shop on Tanner's Row"), r.o.panel);
        assert.ok(r.o.card.some((i) => /^Reise unterbrochen: physiker's shop on Tanner's Row nicht erreicht/.test(i.text)));
        assert.ok(r.o.where.some((l) => /He did not get to physiker's shop on Tanner's Row/.test(l)));
        assert.match(r.o.historyMark, /did not reach physiker's shop on Tanner's Row/);
        hard(r.o, { expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER }] });
    }
});

test('E3 review B5: his go with relation search carries the planner\'s prerequisite, guide and alone into the steps his search makes – the way out to a trade waits for them, his follower stays (synthetic P/X)', async () => {
    const prose = "The worker did not come back with his boots. Alaric walked out barefoot and down Tanner's Row. He pushed open the physiker's door and stepped inside.";
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" }] };
    const quote = 'once the worker brings my boots i look for a merchant to sell my loot to';
    for (const [extra, line] of [[{ after: 'the worker brings my boots' }, /Only after what he waits for \(the worker brings my boots\)/], [{ guide: WORKER }, /Only with the bathhouse worker leading him/]]) {
        const r = await ways(pre24(), `*${quote}*`, prose, [{ seq: 1, type: 'go', to: { scene: 'a merchant to sell my loot to' }, relation: 'search', quote, ...extra }], report);
        assert.deepEqual(r.t.asked, ONE_CALL);
        const out = outcomeOf(r.t);
        assert.deepEqual(out.auth.gos.map((g) => [g.to, g.relation, g.after || g.guide]), [[GLASSMERE, 'exit', extra.after || extra.guide]]);
        assert.match(out.actions[0], line);
        assert.equal(r.o.state.scene.at, BATH, 'AK5: no way into a shop without what he waited for (until the review: booked in the shop)');
        assert.deepEqual(r.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'condition']]);
        hard(r.o, report);
    }
    // alone (U25 M17, with his follower Bren): the search of the hunting ground leaves Bren where he told him to wait
    const CAVE = { seq: 2, type: 'arrive', at: { new: { name: 'a shallow cave under the ridge', kind: 'site', parent: HABITAT } }, evidence: 'came to a shallow cave under the ridge' };
    const cave = { scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [CAVE] };
    const t = await playTurn(withFollower(structuredClone(U25.slice(0, 17)), HABITAT), '*i tell bren to wait and follow the tracks*', 'Alaric told Bren to wait by the road and followed the tracks. The tracks ran up the ridge. Alaric came to a shallow cave under the ridge, its floor scattered with old bones.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the tracks in the ground' }, relation: 'search', alone: true, quote: 'i tell bren to wait and follow the tracks' }])], extract: [EXTRACT(cave)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(t).auth.local.map((x) => [x.relation, x.solo]), [['search', true]]);
    assert.match(outcomeOf(t).actions[0], /He goes alone: whoever follows him stays at the wooded bends/);
    assert.match(o.state.places[o.state.scene.at].name, /shallow cave/);
    assert.ok(!o.state.scene.present.includes('npc.bren'), 'Bren stays on the road (until the review: with him at the cave)');
    hard(o, cave, { notWithPc: ['npc.bren'] });
});

test('E3 review B6: an exit keeps the planner\'s to – out of the bath to the ferry shore, out of the hunting ground back to Alderwatch, out to the physiker are his ways there; with no destination of its own he goes out into the place around him (synthetic P/X)', async () => {
    const SHORE = 'realm.caelreth.the_reedy_ferry_shore_a_mile_downstream_of_glassmere';
    const cases = [
        [pre24(), 'i leave the bath and walk out to the ferry shore', SHORE, 'He paid, left the bathhouse and walked out of Glassmere along the river path to the reedy ferry shore a mile downstream.', 'walked out of Glassmere along the river path to the reedy ferry shore'],
        [U25.slice(0, 21), 'i leave the hunting ground and head back to alderwatch', 'loc.alderwatch', 'Alaric turned his back on the hunting ground and walked the Millbrook road west until the palisade of Alderwatch rose ahead. He passed the gate into the town.', 'He passed the gate into the town'],
        [pre24(), 'i leave the bathhouse and walk to the physiker', PHYSIKER, "Alaric left the bathhouse and walked down Tanner's Row into the physiker's shop.", "walked down Tanner's Row into the physiker's shop"],
    ];
    for (const [prefix, quote, to, prose, evidence] of cases) {
        const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: to, evidence }] };
        const r = await ways(prefix, `*${quote}*`, prose, [{ seq: 1, type: 'go', to, relation: 'exit', quote }], report);
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.deepEqual(outcomeOf(r.t).auth.gos.map((g) => [g.to, g.relation]), [[to, 'reach']], 'until the review: out into the town, or nothing to go out of');
        assert.equal(r.o.state.scene.at, to);
        assert.deepEqual(r.o.record.end.missed, []);
        hard(r.o, report);
    }
    // the place he comes out into, where the planner gave none of its own (to: null with the planner's parse; here his own place)
    const row = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "He stepped out onto Tanner's Row" }] };
    const out = await ways(pre24(), '*i leave the bathhouse*', "He paid and stepped out onto Tanner's Row.", [{ seq: 1, type: 'go', to: BATH, relation: 'exit', quote: 'i leave the bathhouse' }], row);
    assert.deepEqual(out.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(out.t).auth.gos.map((g) => [g.to, g.relation]), [[GLASSMERE, 'exit']]);
    assert.equal(out.o.state.scene.at, 'loc.glassmere.tanners_row');
    hard(out.o, row);
    // continue with no stored way and a destination of his own: his way there (until the review: nothing to depart on)
    const docks = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'River docks', kind: 'site', parent: GLASSMERE } }, open: true, evidence: 'He walked down to the river docks' }] };
    const cont = await ways(pre24(), '*i continue on to the river docks*', 'He walked down to the river docks, where barges rocked at their ropes.', [{ seq: 1, type: 'go', to: { new: 'the river docks' }, relation: 'continue', quote: 'i continue on to the river docks' }], docks);
    assert.deepEqual(cont.t.asked, ONE_CALL);
    assert.match(outcomeOf(cont.t).actions[0], /^1\. GOES — to the river docks/);
    assert.match(cont.o.state.places[cont.o.state.scene.at].name, /river docks/i);
    hard(cont.o, docks);
});

test('E3 review B9: his reach to a focus where he stands is his standpoint as an approach\'s – the old one replaced, his sneaking checked against the one who can see him, its receipt answered (synthetic P/X)', async () => {
    // the counter, then the notice board (U22 guild hall): the next narrator gets the notice board
    const step = (chat, relation, focus, prose, report) => playTurn(chat, `*i walk over to ${focus}*`, prose,
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: focus }, relation, quote: `i walk over to ${focus}` }])], extract: [EXTRACT(report)] });
    const a = await step(U22.slice(0, 7), 'approach', 'the counter', 'Alaric stepped up to the counter, where a clerk was sorting slips.', { scene: null, expected: { 1: { standpoint: 'stepped up to the counter' } }, deltas: [] });
    const board = { scene: null, expected: { 1: { arrived: true } }, deltas: [] };
    const b = await step(a.chat, 'reach', 'the notice board', 'Alaric left the counter and crossed the hall to the notice board by the far wall, where curling slips hung from iron pins.', board);
    const ob = await observe(b.chat, b.x);
    assert.deepEqual(b.asked, ONE_CALL);
    assert.equal(ob.state.scene.focus, 'the notice board', 'until the review: still "stepped up to the counter"');
    assert.ok(ob.block.split('\n').includes('Standpoint at this site: the notice board'));
    assert.deepEqual(rejectedRules(ob), []);
    hard(ob, board);
    // sneaking to the far end of the pool with the bathhouse worker there: the local stealth check of an approach
    const pool = await playTurn(pre24(), '*i sneak over to the far end of the pool*', 'Alaric slipped along the tiled wall, keeping low behind the steam, and crouched at the far end of the pool.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the far end of the pool' }, relation: 'reach', manner: { kind: 'stealth', scope: 'action' }, quote: 'i sneak over to the far end of the pool' }])], extract: [EXTRACT(board)] });
    const op = await observe(pool.chat, pool.x);
    assert.deepEqual(pool.asked, ONE_CALL);
    assert.deepEqual((op.record.events || []).filter((e) => e.t === 'check.recorded').map((e) => e.d.what), ['local stealth'], 'until the review: no check, an arrival_evidence refusal');
    assert.deepEqual(rejectedRules(op), []);
    assert.ok(!op.corrections.some((l) => /arrival was reported without its arrive event/.test(l)));
    hard(op, board);
});

test('E3 review B10: his way into the den (reach + mark) told in two stops – the den mouth, then the inside behind it – is booked to its end: Arch-Paket 2 the den mouth, its told inside (synthetic P/X)', async () => {
    const IN = { new: { name: 'wolf den interior', kind: 'interior', parent: DEN_MOUTH } };
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: DEN_MOUTH, realizes: DEN_SIGN, open: true, evidence: 'The prints led him upslope through the bracken to the den mouth' },
        { seq: 2, type: 'arrive', at: IN, open: false, evidence: 'He ducked under the arch and went into the den' }] };
    const prose = 'The prints led him upslope through the bracken to the den mouth, a low arch of tumbled rock. He ducked under the arch and went into the den. The dark inside smelled of musk and old blood.';
    for (const relation of ['reach', 'enter']) {
        const t = await playTurn(U25.slice(0, 21), U25[21], prose, { plan: REACH_DEN({ relation }), extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL);
        // until the review: refused at the mouth ("not the place he chose"); .286: booked into the interior behind it.
        // Arch-Paket 2 (Fachplan §13.3.3): the inside is the den's told inside – his way ends at the den mouth, the anchor
        const at = o.state.places[o.state.scene.at];
        assert.match(at.name, /den mouth/);
        assert.equal(at.realizes, DEN_SIGN);
        assert.ok(!Object.values(o.state.places).some((p) => /den interior/.test(p.name)), 'no room of the den');
        assert.deepEqual([rejectedRules(o), o.record.end.missed], [[], []]);
        hard(o, report);
    }
});

test('E3 review B11: a local search for a trade in the form of before keeps E2\'s binding – the shop the report names realizes the sign, never the new lane it lies in (synthetic X)', async () => {
    const SIGN = 'thread.t99.1';
    const out = await ways(pre24(), '*i step out into Glassmere*', 'He stepped out of the bathhouse into the streets of Glassmere.', [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: 'He stepped out of the bathhouse into the streets of Glassmere' }] });
    const chat = structuredClone(out.t.chat);
    const s = foldChat(chat).state;
    chat.at(-1).extra.avereth.events.push({ t: 'thread.set', d: { thread: { id: SIGN, text: 'A painted board of a mortar and pestle swings over a doorway down a side lane', kind: 'sign', status: 'open', since: { turn: s.turn, minute: s.clock.minute }, updated: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'narration', msg: chat.length - 1 }, at: GLASSMERE } } });
    const LANE = { new: { name: 'Pestle Lane', kind: 'site', parent: GLASSMERE } };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: 'the mortar and pestle shop', kind: 'site', parent: LANE } }, open: false, realizes: SIGN, evidence: 'He ducked under the painted board and went into the mortar and pestle shop' },
        { seq: 2, type: 'person.new', ref: 'the apothecary', name: null, role: 'merchant', desc: ['a stooped apothecary'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'a stooped apothecary looked up' }] };
    const t = await playTurn(chat, '*i look for a merchant to sell my loot to*', 'He followed the painted board of a mortar and pestle down Pestle Lane. He ducked under the painted board and went into the mortar and pestle shop, where a stooped apothecary looked up.',
        { plan: [PLAN([{ seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.match(o.state.places[o.state.scene.at].name, /mortar and pestle shop/);
    assert.equal(Object.values(o.state.places).find((p) => p.realizes === SIGN)?.id, o.state.scene.at, 'until the review: Pestle Lane realized it');
    hard(o, report);
});

test('E3 review B12: at a Living Dungeon\'s gate his reach to it is the way in, as an entry and as the form without a relation (synthetic P/X)', async () => {
    const { t: gate } = await gateTurn({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] });
    const report = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: `${CATACOMBS}.l1_s1`, evidence: 'Alaric went down the worn stair into the first hall' }] };
    const r = await ways(gate.chat, '*i go down into the catacombs*', 'Alaric went down the worn stair into the first hall, cold air on his face.', [{ seq: 1, type: 'go', to: CATACOMBS, relation: 'reach', quote: 'i go down into the catacombs' }], report);
    assert.deepEqual(r.t.asked, ONE_CALL);
    assert.match(outcomeOf(r.t).actions[0], /^1\. GOES — on into part 1 of level 1 of Old Crown Catacombs/, 'until the review: "GOES — to the way into Old Crown Catacombs"');
    assert.equal(r.o.state.scene.at, `${CATACOMBS}.l1_s1`);
    assert.equal(r.o.state.scene.present.filter((id) => r.o.state.entities[id]?.kind === 'creature').length, 2, 'the part\'s encounter');
    hard(r.o, report);
});

test('E3 review B14: an approach the planner chose to a shop he knows gets the line of an approach – up to it, at its door out in the town, going in is not this step (synthetic P/X)', async () => {
    // the receipt of an approach that stopped at the door: its target (the shop) not reached
    const report = { scene: null, expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "He walked down Tanner's Row to the physiker's door" }] };
    const r = await ways(pre24(), "*i walk up to the physiker's door and wait outside*", "He walked down Tanner's Row to the physiker's door and waited outside it.", [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', quote: "i walk up to the physiker's door and wait outside" }], report);
    assert.deepEqual(r.t.asked, ONE_CALL);
    assert.match(outcomeOf(r.t).actions[0], /^1\. GOES — up to physiker's shop on Tanner's Row: he may get to its door and stand at it, out in Glassmere; going in is not this step/, 'until the review: the line of a way in');
    assert.equal(r.o.state.scene.at, 'loc.glassmere.tanners_row');
    hard(r.o, report);
});

test('E3 review B15: the go handler takes the contract\'s to: null (search, continue, exit; a way to a MARKS anchor) and to = his own place with a mark as that anchor (the handler alone: the parse is the planner\'s, the integration adds the full turn)', async () => {
    const { resolveCommands } = await import('../../src/v4/commands.js');
    const { applyEvent } = await import('../../src/state.js');
    const run = (state, command) => {
        const s = structuredClone(state);
        const emit = (e) => applyEvent(s, e);
        emit({ t: 'turn.begun', d: { turn: s.turn + 1, input_hash: `b15.${s.turn}`, input: `*${command.quote}*` } });
        return resolveCommands(s, content, [command], emit, { c: true, msg: 1, text: `*${command.quote}*` });
    };
    const hunt = foldChat(U25, 21).state;
    for (const to of [null, HABITAT]) {
        const ctx = run(hunt, { seq: 1, type: 'go', to, relation: 'reach', mark: DEN_SIGN, quote: 'i walk into the den' });
        assert.deepEqual(ctx.auth.local.map((x) => [x.relation, x.mark]), [['reach', DEN_SIGN]], `to ${to}: until the review "already here"`);
        assert.match(ctx.actions[0], /^1\. GOES — to .*: show where he actually gets – up to what was shown before/);
    }
    const bath = foldChat(pre24()).state;
    assert.deepEqual(run(bath, { seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bathhouse' }).auth.gos.map((g) => [g.to, g.relation]), [[GLASSMERE, 'exit']]);
    const look = run(bath, { seq: 1, type: 'go', to: null, relation: 'search', quote: 'i look for a merchant to sell my loot to' });
    assert.deepEqual(look.auth.gos.map((g) => [g.to, g.relation, g.search?.seq]), [[GLASSMERE, 'exit', 1]]);
    assert.match(look.actions[0], /FINDS — Glassmere/);
    // no stored way to go on along: the journey's own answer, never a way to "somewhere"
    assert.match(run(bath, { seq: 1, type: 'go', to: null, relation: 'continue', quote: 'i continue on' }).actions[0], /^1\. NOTHING TO DEPART ON/);
    const { t: short } = await gateTurn({ expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'Roadside shrine-chapel by the ford road', kind: 'site', parent: 'realm.valedorn_crown' } }, evidence: 'The chapel ruin sat above the water on a low rise' }] });
    assert.deepEqual(run(foldChat(short.chat).state, { seq: 1, type: 'go', to: null, relation: 'continue', quote: 'i continue onward' }).auth.gos.map((g) => g.to), [CATACOMBS]);
});

// ------------------------------------------------------------------- E3 review: the contract and the engine together
// The cases that need both parts of the review (integration): the planner's parse (planner.js parsePlan: a go to null,
// journey.continue with the go's fields, 7d's travel_frame "stay") and the step the engine makes of it. Synthetic P/X; one
// planner and one extractor call each where the full chain runs, hard() AK1–AK4.
const endOf = (o) => { const at = o.state.places[o.state.scene.at]; return [at.name, at.kind, at.realizes ?? null, o.state.clock.minute, o.state.rng.n, rejectedRules(o)]; };
const shortOfCatacombs = () => gateTurn({ expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'Roadside shrine-chapel by the ford road', kind: 'site', parent: 'realm.valedorn_crown' } }, evidence: 'The chapel ruin sat above the water on a low rise' }] });

test('E3 integration: a go to null to a sign of MARKS – reach, or no relation (§7.1: the default reach) – is the A1b way, one call each; to his own place with the sign the same; a later step whose sign is not of the place it sets out from names no destination (synthetic P/X)', async () => {
    const report = archivedReport(U25[22], 1);
    report.expected = { 1: { arrived: false, at: DEN_MOUTH } };
    Object.assign(report.deltas.find((d) => d.type === 'arrive'), { realizes: DEN_SIGN, open: true });
    const before = foldChat(U25, 21).state;
    const a1b = await den(1, { plan: REACH_DEN(), extract: [EXTRACT(report)] });
    for (const extra of [{ to: null, relation: 'reach' }, { to: null }, { to: HABITAT, relation: 'reach' }, { to: HABITAT }]) {
        const { t, o } = await den(1, { plan: [PLAN([{ seq: 1, type: 'go', mark: DEN_SIGN, quote: 'i walk into the den', ...extra }])], extract: [EXTRACT(report)] });
        assert.deepEqual(t.asked, ONE_CALL, `${JSON.stringify(extra)}: no planner repair (until the review: one for to null)`);
        assert.deepEqual([outcomeOf(t).auth.local.map((x) => [x.relation, x.mark]), outcomeOf(t).auth.gos], [[['reach', DEN_SIGN]], []],
            'until the integration, without a relation: "GOES — to somewhere" (to null) or "already here" (his own place)');
        assert.match(outcomeOf(t).actions[0], /^1\. GOES — to .*: show where he actually gets – up to what was shown before/);
        assert.deepEqual(endOf(o), endOf(a1b.o), 'the den mouth realizing the sign, as A1b');
        hard(o, report, { notWithPc: [newCreatures(before)] });
    }
    // two steps: back to Alderwatch, then "into the den" – the sign is not of the place his second step sets out from: no
    // destination, nothing moved for it (until the integration: "2. GOES — to somewhere", a way to any new place)
    const back = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch', evidence: 'He passed the gate into the town' }] };
    const two = await playTurn(U25.slice(0, 21), '*i go back to alderwatch and into the den*', 'Alaric turned his back on the hunting ground and walked the Millbrook road west until the palisade of Alderwatch rose ahead. He passed the gate into the town.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: 'loc.alderwatch', quote: 'i go back to alderwatch' }, { seq: 2, type: 'go', to: null, relation: 'reach', mark: DEN_SIGN, quote: 'and into the den' }])], extract: [EXTRACT(back)] });
    const ot = await observe(two.chat, two.x);
    assert.deepEqual(two.asked, ONE_CALL);
    assert.equal(outcomeOf(two).actions[1], '2. CANNOT GO — this way names no destination here. Nothing moved.');
    assert.deepEqual(outcomeOf(two).auth.gos.map((g) => g.to), ['loc.alderwatch']);
    assert.equal(ot.state.scene.at, 'loc.alderwatch');
    hard(ot, back);
});

test('E3 integration: a go to null for search, exit and continue is the step of its relation, one call each – the search of the hunting ground (one check, the end of the activity search), the way out of the bath onto Tanner\'s Row, his stored way on from the shrine to the catacombs (synthetic P/X)', async () => {
    // search (User25 M17, the original X): the go to null ends as the original's activity search
    const report = archivedReport(U25[18], 0);
    const original = await tracks(0);
    const s = await tracks(0, { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'search', quote: 'i follow the tracks in the ground' }])] });
    assert.deepEqual(s.t.asked, ONE_CALL, 'until the review: one planner repair (".to: matches none of anyOf")');
    assert.deepEqual([outcomeOf(s.t).auth.local.map((x) => [x.relation, x.scope]), outcomeOf(s.t).auth.gos], [[['search', HABITAT]], []]);
    assert.equal(s.t.chat[s.t.u].extra.avereth.events.filter((e) => e.t === 'check.recorded').length, 1, 'one search, one check');
    assert.deepEqual(endOf(s.o), endOf(original.o));
    hard(s.o, report);
    // exit (User24 bath): out into the place around him, here Tanner's Row, a new open place of Glassmere
    const row = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "He stepped out onto Tanner's Row" }] };
    const x = await ways(pre24(), '*i leave the bathhouse*', "He paid and stepped out onto Tanner's Row.", [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bathhouse' }], row);
    assert.deepEqual(x.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(x.t).auth.gos.map((g) => [g.to, g.relation]), [[GLASSMERE, 'exit']]);
    assert.match(outcomeOf(x.t).actions[0], /^1\. GOES — out into Glassmere/);
    assert.equal(x.o.state.scene.at, 'loc.glassmere.tanners_row');
    hard(x.o, row);
    // continue (User17, the way to the catacombs that stopped short at a wayside shrine): on along that way
    const { t: short } = await shortOfCatacombs();
    const on = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'He reached the chapel ruin above the ford' }] };
    const c = await ways(short.chat, '*i continue onward*', 'Alaric walked on along the ford road. He reached the chapel ruin above the ford, the gate of the catacombs.', [{ seq: 1, type: 'go', to: null, relation: 'continue', quote: 'i continue onward' }], on);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(c.t).auth.gos.map((g) => g.to), [CATACOMBS]);
    assert.equal(c.o.state.scene.at, CATACOMBS);
    hard(c.o, on);
});

test('E3 integration: journey.continue carries the go\'s fields (A2) – on toward his goal alone, his follower stays; waiting for a prerequisite it arrives only where the reply shows it first, else he stays and it is said; one call each (synthetic P/X)', async () => {
    // User17 at the wayside shrine with his goal "reach Old Crown Catacombs" (his intent, as goSetsGoal writes it) and Bren
    const { t: short } = await shortOfCatacombs();
    const chat = structuredClone(short.chat);
    const s = foldChat(structuredClone(chat)).state, when = { turn: s.turn, minute: s.clock.minute }, SHRINE_AT = s.scene.at;
    chat.at(-1).extra.avereth.events.push({ t: 'intent.set', d: { intent: { id: 'intent.1', goal: 'reach Old Crown Catacombs', place: CATACOMBS, status: 'active', since: when, updated: when, quote: 'i ignore it and continue onward to the catacombs', why: 'he set off for it' } } });
    withFollower(chat, SHRINE_AT);
    const report = (after) => ({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'He reached the chapel ruin above the ford', ...(after ? { after: 'The rain stopped at last' } : {}) }] });
    const go = (extra, after = false) => ways(chat, '*i continue onward*', `${after ? 'The rain stopped at last. ' : ''}Alaric walked on along the ford road. He reached the chapel ruin above the ford, the gate of the catacombs.`,
        [{ seq: 1, type: 'journey.continue', quote: 'i continue onward', ...extra }], report(after));
    const plain = await go({});
    assert.deepEqual([plain.o.state.scene.at, plain.o.state.scene.present.includes('npc.bren')], [CATACOMBS, true], 'without alone his follower goes along');
    const alone = await go({ alone: true });
    assert.deepEqual(alone.t.asked, ONE_CALL, 'until the review: "unexpected property", one planner repair');
    assert.match(outcomeOf(alone.t).actions[0], /^1\. CONTINUES — toward Old Crown Catacombs, his own goal .*He goes alone: whoever follows him stays at Roadside shrine-chapel by the ford road\.$/);
    assert.equal(alone.o.state.scene.at, CATACOMBS);
    assert.ok(!alone.o.state.scene.present.includes('npc.bren'), 'Bren stays at the shrine');
    hard(alone.o, report(false), { notWithPc: ['npc.bren'] });
    for (const told of [false, true]) {
        const w = await go({ relation: 'continue', after: 'the rain stops' }, told);
        assert.deepEqual(w.t.asked, ONE_CALL);
        assert.match(outcomeOf(w.t).actions[0], /Only after what he waits for \(the rain stops\): unless the story shows it happen first, he stays at Roadside shrine-chapel by the ford road\.$/);
        assert.equal(w.o.state.scene.at, told ? CATACOMBS : SHRINE_AT, 'AK5: no arrival without its prerequisite');
        assert.deepEqual(w.o.record.end.missed.map((m) => [m.to, m.cls]), told ? [] : [[CATACOMBS, 'condition']]);
        hard(w.o, report(told));
    }
});

test('E3 integration: a walk he puts off, refuses or only asks about – the planner\'s travel_frame "stay" of rule 7d – books nothing: the told walk is refused and said, he stays out in Glassmere (until the review an empty plan let localApproach book it; synthetic P/X)', async () => {
    const out = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: 'He stepped out of the bathhouse into the streets of Glassmere' }] };
    const street = await playTurn(pre24(), '*i step out into Glassmere*', "He stepped out of the bathhouse into the streets of Glassmere. Down Tanner's Row he could see the physiker's shop, its window lit.",
        { plan: [PLAN([{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere' }])], extract: [EXTRACT(out)] });
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "pushed open the physiker's door" }] };
    for (const player of ["*Later, I go to the physiker's shop.*", "*Not yet. First I eat. Then, I go to the physiker's shop.*", "*Tomorrow morning, I go to the physiker's shop.*", "*No, I won't go to the physiker's shop now.*", "*Which way is the physiker's shop?*"]) {
        const t = await playTurn(street.chat, player, "Alaric walked down Tanner's Row and pushed open the physiker's door. A lean man in spectacles looked up from his mortar.",
            { plan: [{ purpose: 'plan', content: JSON.stringify({ commands: [], travel_frame: 'stay' }) }], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL, player);
        assert.match(outcomeOf(t).actions[0], /^NOTHING TO BOOK/, player);
        assert.deepEqual(outcomeOf(t).auth.gos, [], player);
        assert.equal(o.state.scene.at, GLASSMERE, `${player}: AK5, his own limit`);
        assert.deepEqual(rejectedRules(o), ['arrive:no_go'], player);
        assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'not_chosen']], player);
        hard(o, report);
    }
});

// --------------------------------------------------------------------------------------------- E3 review, round 2: the engine
// The verified findings of the second review round in the engine's part (F0–F7, P1, C1, C2, C4, C5 of its decisions), each as
// the case that showed it; synthetic P/X, one planner and one extractor call where the full chain runs, hard() AK1–AK4.
const HALL25 = 'loc.alderwatch.guild_hall';
const STAMP = '*once the clerk stamps my papers i walk out to the wooded bends*';
const stampWay = () => [{ seq: 1, type: 'go', to: HABITAT, relation: 'reach', after: 'the clerk stamps my papers', quote: 'once the clerk stamps my papers i walk out to the wooded bends' }];

test('E3 review round 2 (F1): a way that waits for what the reply does not show books nothing of its road – he stays at the hall with what it told there (halt or passing window); an arrival beyond the halt is refused for the condition and the halt\'s foes told on the road are not with him; with the prerequisite shown the road\'s point stands (synthetic P/X)', async () => {
    const prose = 'The clerk shook his head: the guild seal was locked away until the master came back. Alaric waited by the counter. A rain-soaked courier came in from the street and shook out his cloak by the door.';
    const wait = { scene: null, expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'fact', s: 'npc.guild_clerk', p: 'says', o: 'the guild seal is locked away until the master returns' },
        { seq: 2, type: 'person.new', ref: 'the courier', name: null, role: 'courier', desc: ['rain-soaked courier'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'A rain-soaked courier came in from the street' }] };
    for (const kind of ['danger', 'meeting']) {
        const r = await forcePulse({ open: true, kind }, () => ways(U25.slice(0, 15), STAMP, prose, stampWay(), wait));
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(outcomeOf(r.t).auth.pulse?.[kind === 'danger' ? 'halt' : 'passing'], true);
        assert.equal(r.o.state.scene.at, HALL25, `${kind}: until round 2 booked on the road (the hall's delta, the newcomer)`);
        assert.ok(['npc.guild_clerk', 'npc.the_courier'].every((id) => r.o.state.scene.present.includes(id)), 'what the reply told at the hall is there, with him');
        assert.deepEqual(r.o.record.end.missed.map((m) => [m.to, m.cls, m.told]), [[HABITAT, 'unconfirmed', false]]);
        assert.ok(r.o.panel.includes("NOT ARRIVED — Alaric is at Adventurers' Guild hall, Alderwatch."), r.o.panel);
        assert.ok(r.o.where.some((l) => /He did not get to the wooded bends/.test(l)));
        assert.match(r.o.historyMark, /did not reach the wooded bends/);
        hard(r.o, wait);
    }
    // he leaves without the stamp and the report has him arrive past the halt: refused for the condition, as without a window
    const beyond = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'walked out along the Millbrook road to the wooded bends' }] };
    const b = await forcePulse({ open: true, kind: 'danger' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk would not stamp his papers. Alaric left without them and walked out along the Millbrook road to the wooded bends.', stampWay(), beyond));
    assert.equal(b.o.state.scene.at, HALL25, 'until round 2: the halt booked its point on the road');
    assert.deepEqual(b.o.record.end.missed.map((m) => [m.to, m.cls]), [[HABITAT, 'condition']]);
    hard(b.o, beyond);
    // AK1: the halt's foes, told on the road after its stop, are nothing of his at the hall he stayed at (§5.3)
    const before = foldChat(U25, 15).state;
    const road = { scene: null, expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: 'realm.valedorn_crown', evidence: 'walked out along the Millbrook road' },
        { seq: 2, type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch' }] };
    const c = await forcePulse({ open: true, kind: 'danger' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk would not stamp his papers. Alaric left the hall without them and walked out along the Millbrook road. Half a mile on, two grey wolves came out of the ditch and blocked the road.', stampWay(), road));
    assert.equal(c.o.state.scene.at, HALL25);
    assert.deepEqual(rejectedRules(c.o), ['arrive:passage', 'creature.new:scene_context']);
    hard(c.o, road, { notWithPc: [newCreatures(before)] });
    // the prerequisite shown: the passing event's newcomer is met on the road, its point booked before the arrival
    const met = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'person.new', ref: 'the road warden', name: null, role: 'road warden', desc: ['road warden in a green cloak'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'a road warden in a green cloak stopped him' },
        { seq: 2, type: 'arrive', at: HABITAT, after: 'The clerk stamped his papers and handed them back', evidence: 'by midday he came to the wooded bends' }] };
    const d = await forcePulse({ open: true, kind: 'meeting' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk stamped his papers and handed them back. Alaric walked out along the Millbrook road. Halfway, a road warden in a green cloak stopped him, asked his business and waved him on, and by midday he came to the wooded bends.', stampWay(), met));
    assert.deepEqual(d.t.asked, ONE_CALL);
    assert.equal(d.o.state.scene.at, HABITAT);
    assert.equal(Object.values(d.o.state.entities).find((e) => /road warden/.test((e.descriptors || []).join(' ')))?.at, 'realm.valedorn_crown', 'met on the road');
    hard(d.o, met);
});

test('E3 review round 2 (C4, F6): a cut is an arrival of its step – the exit or approach that waits for a prerequisite or a guide the reply does not show cuts him nowhere: he stays, refused for the condition; an exit whose stop out on Tanner\'s Row stands – .286 the reply going on into another shop is booked, kept as diagnosis (§3.5/2 rule 1, synthetic P/X)', async () => {
    const a4 = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { extract: archivedAnswers(U24[62]) });
    const shop = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: LANTERN, evidence: "stepped out and into the lantern-stone seller's shop" }] };
    for (const extra of [{ after: 'the physiker wraps my salve' }, { guide: WORKER }]) {
        const r = await ways(a4.chat, '*once he wraps my salve i leave the shop*', "Without waiting for the salve, Alaric stepped out and into the lantern-stone seller's shop next door.",
            [{ seq: 1, type: 'go', to: GLASSMERE, relation: 'exit', quote: 'once he wraps my salve i leave the shop', ...extra }], shop);
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(r.o.state.scene.at, PHYSIKER, `${JSON.stringify(extra)}: until round 2 cut out into Glassmere (way)`);
        assert.equal(r.o.record.end.missed.find((m) => m.to === LANTERN)?.cls, 'condition');
        hard(r.o, shop);
    }
    const inside = toPhysiker({ evidence: "pushed open the physiker's door and went in" });
    const ap = await ways(pre24(), "*once the worker brings my boots i walk up to the physiker's door*", "Alaric did not wait for his boots. He walked barefoot down Tanner's Row, pushed open the physiker's door and went in.",
        [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', after: 'the worker brings my boots', quote: "once the worker brings my boots i walk up to the physiker's door" }], inside);
    assert.deepEqual(ap.t.asked, ONE_CALL);
    assert.equal(ap.o.state.scene.at, BATH, 'until round 2: cut to the front (limit), the prerequisite named nowhere');
    assert.deepEqual(ap.o.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'condition']]);
    hard(ap.o, inside);
    const two = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "He stepped out onto Tanner's Row" },
        { seq: 2, type: 'arrive', at: LANTERN, evidence: "walked on into the lantern-stone seller's shop" }] };
    const f = await ways(a4.chat, '*i thank him and leave the shop*', "He thanked the physiker and stepped out onto Tanner's Row. He walked on into the lantern-stone seller's shop.", [{ seq: 1, type: 'go', to: GLASSMERE, relation: 'exit', quote: 'i thank him and leave the shop' }], two);
    assert.deepEqual(f.t.asked, ONE_CALL);
    // .285: kept on Tanner's Row, the shop past it missed ('way'); .286: his way out ends where the story has him, in the shop
    assert.deepEqual((f.o.record.events || []).filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), ['loc.glassmere.tanners_row', LANTERN]);
    assert.deepEqual(f.o.record.end.missed, []);
    opened(f.o, 'way');
    hard(f.o, two, { notWithPc: ['npc.physiker_tanners_row'] });
});

test('E3 review round 2 (F2, C5): every local reach of a message is answered where it ended – two reaches in the hall, a reach and then a way out (with or without arrive.step); beside a way, his reach to a sign books its place bound to it with its receipt, nothing named as missed (synthetic P/X)', async () => {
    const reach = (seq, focus, quote = `i walk over to ${focus}`) => ({ seq, type: 'go', to: { scene: focus }, relation: 'reach', quote });
    const boards = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [] };
    const a = await ways(U22.slice(0, 7), '*i walk over to the counter and then to the notice board*', 'Alaric walked over to the counter and handed the clerk his slip. Then he crossed the hall to the notice board by the far wall.', [reach(1, 'the counter'), reach(2, 'the notice board', 'then to the notice board')], boards);
    assert.deepEqual(a.t.asked, HALL_CALL);
    assert.deepEqual(rejectedRules(a.o), [], 'until round 2: arrival_evidence for the counter');
    assert.equal(a.o.state.scene.focus, 'the notice board', 'the last one\'s standpoint');
    assert.ok(!a.o.corrections.some((l) => /arrival was reported without its arrive event/.test(l)));
    hard(a.o, boards);
    const hall = foldChat(U22, 7).state, town = hall.places[hall.scene.at].parent;
    for (const step of [2, null]) {
        const out = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: town, ...(step ? { step } : {}), evidence: `stepped out into ${hall.places[town].name}` }] };
        const b = await ways(U22.slice(0, 7), '*i walk over to the counter, then i head out into town*', `Alaric walked over to the counter and handed the clerk his slip. Then he pushed through the doors and stepped out into ${hall.places[town].name}.`,
            [reach(1, 'the counter'), { seq: 2, type: 'go', to: town, quote: 'then i head out into town' }], out);
        assert.deepEqual(b.t.asked, ONE_CALL, `step ${step}: until round 2 two extractor repairs`);
        assert.equal(b.o.state.scene.at, town);
        assert.deepEqual([rejectedRules(b.o), b.o.record.end.missed, b.o.corrections], [[], [], []]);
        hard(b.o, out);
    }
    const back = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: DEN_MOUTH, realizes: DEN_SIGN, open: true, step: 1, evidence: 'He climbed upslope to the den mouth' },
        { seq: 2, type: 'fact', s: 'pc', p: 'sees', o: 'old bones scattered inside the den mouth' },
        { seq: 3, type: 'arrive', at: 'loc.alderwatch', step: 2, evidence: 'He passed the gate into the town' }] };
    const c = await playTurn(U25.slice(0, 21), '*i walk up to the den mouth, look in, then head back to alderwatch*', 'He climbed upslope to the den mouth and peered in at old bones scattered in the dark. Then he turned back down the slope and walked the Millbrook road west until he passed the gate into the town.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'reach', mark: DEN_SIGN, quote: 'i walk up to the den mouth' }, { seq: 2, type: 'go', to: 'loc.alderwatch', quote: 'then head back to alderwatch' }])], extract: [EXTRACT(back)] });
    const oc = await observe(c.chat, c.x);
    assert.deepEqual(c.asked, ONE_CALL);
    assert.equal(oc.state.scene.at, 'loc.alderwatch');
    assert.match(Object.values(oc.state.places).find((p) => p.realizes === DEN_SIGN)?.name || '', /den mouth/, 'until round 2: booked by the way\'s proof, unbound, the sign left open beside it');
    assert.deepEqual([rejectedRules(oc), oc.record.end.missed], [[], []], 'until round 2: arrival_evidence and the anchor named as not reached');
    hard(oc, back);
});

test('E3 review round 2 (F3): an approach the planner chose to a shop he knows ends at its door – at its front or a new street of it the reply stops at, its receipt answered without a repair, no goal of the turn end, his standpoint at its door; out in the town already, the same without an arrive; the form without a relation keeps E2\'s repair (synthetic P/X)', async () => {
    const go = (relation = 'approach') => [{ seq: 1, type: 'go', to: PHYSIKER, ...(relation ? { relation } : {}), quote: "i walk up to the physiker's door and wait outside" }];
    const prose = "Alaric paid, stepped out of the bathhouse and walked down Tanner's Row to the physiker's door. He waited outside it, under the dripping eaves, and did not go in.";
    const ROW = { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } };
    const ev = "walked down Tanner's Row to the physiker's door";
    const DOOR = "the door of physiker's shop on Tanner's Row";
    for (const [at, arrived] of [[GLASSMERE, true], [GLASSMERE, false], [ROW, true], [ROW, false]]) {
        const report = { scene: null, expected: { 1: { arrived } }, deltas: [{ seq: 1, type: 'arrive', at, ...(at === ROW ? { open: true } : {}), evidence: ev }] };
        const r = await ways(pre24(), "*i walk up to the physiker's door and wait outside*", prose, go(), report);
        const label = `${at === ROW ? "Tanner's Row" : 'Glassmere'}, arrived ${arrived}`;
        assert.deepEqual(r.t.asked, ONE_CALL, `${label}: until round 2 two extractor repairs where arrived`);
        assert.equal(r.o.state.scene.at, at === ROW ? 'loc.glassmere.tanners_row' : GLASSMERE, label);
        assert.deepEqual([rejectedRules(r.o), r.o.record.end.missed], [[], []], `${label}: until round 2 "not reached" (and the row refused where arrived)`);
        assert.equal(r.o.state.scene.focus, arrived ? DOOR : undefined, label);
        hard(r.o, report);
    }
    const street = await outInGlassmere();
    for (const arrived of [true, false]) {
        const report = { scene: null, expected: { 1: { arrived } }, deltas: [] };
        const t = await playTurn(street.t.chat, "*i walk up to the physiker's door and wait outside*", "Alaric walked down Tanner's Row to the physiker's door and waited outside it, under the dripping eaves. He did not go in.", { plan: [PLAN(go())], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL);
        assert.equal(o.state.scene.at, GLASSMERE);
        assert.deepEqual([rejectedRules(o), o.record.end.missed], [[], []], 'until round 2: panel, card, WHERE and history said "not reached"');
        assert.equal(o.state.scene.focus, arrived ? DOOR : undefined);
        hard(o, report);
    }
    const e2 = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: ev }] };
    const n = await playTurn(pre24(), "*i walk up to the physiker's door and wait outside*", prose, { plan: [PLAN(go(null))], extract: [EXTRACT(e2), EXTRACT(e2)] });
    assert.deepEqual(n.asked, { plan: ['plan'], extract: ['extract', 'extract_repair'] }, 'his way to the shop (no relation): stopped in the town is E2\'s reading');
});

test('E3 review round 2 (C2, C5): the place the report says realizes the sign of his way is the anchor\'s place – a shop under the town he is in, through its open door, also two steps from the bath; a den mouth an earlier report made and left unbound (synthetic P/X)', async () => {
    const SIGN = 'thread.t99.1';
    const withSign = (chat) => {
        const s = foldChat(chat).state;
        chat.at(-1).extra.avereth.events.push({ t: 'thread.set', d: { thread: { id: SIGN, text: 'A painted board of a mortar and pestle swings over a doorway down a side lane', kind: 'sign', status: 'open', since: { turn: s.turn, minute: s.clock.minute }, updated: { turn: s.turn, minute: s.clock.minute }, source: { kind: 'narration', msg: chat.length - 1 }, at: GLASSMERE } } });
        return chat;
    };
    const SHOP_AT = { new: { name: 'the mortar and pestle shop', kind: 'site', parent: GLASSMERE } };
    const APOTHECARY = { type: 'person.new', ref: 'the apothecary', name: null, role: 'merchant', desc: ['a stooped apothecary'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'a stooped apothecary looked up' };
    const prose = 'He followed the painted board of a mortar and pestle down a side lane. He ducked under the board and went into the mortar and pestle shop, where a stooped apothecary looked up.';
    const apothecary = (o) => o.state.scene.present.some((id) => /apothecary/.test((o.state.entities[id]?.descriptors || []).join(' ')));
    const street = await outInGlassmere();
    for (const relation of ['enter', 'reach']) {
        const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: SHOP_AT, open: false, realizes: SIGN, evidence: 'went into the mortar and pestle shop' }, { seq: 2, ...APOTHECARY }] };
        const t = await playTurn(withSign(structuredClone(street.t.chat)), '*i go into the mortar and pestle shop*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation, mark: SIGN, quote: 'i go into the mortar and pestle shop' }])], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL);
        assert.equal(o.state.places[o.state.scene.at].name, 'the mortar and pestle shop', `${relation}: until round 2 refused as "only up to it"`);
        assert.equal(o.state.places[o.state.scene.at].realizes, SIGN);
        assert.ok(apothecary(o), 'the apothecary is where he got');
        assert.deepEqual([rejectedRules(o), o.record.end.missed], [[], []]);
        hard(o, report);
    }
    const two = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: GLASSMERE, step: 1, evidence: 'He paid and stepped out into the street' },
        { seq: 2, type: 'arrive', at: SHOP_AT, step: 2, open: false, realizes: SIGN, evidence: 'went into the mortar and pestle shop' }, { seq: 3, ...APOTHECARY }] };
    const b = await playTurn(withSign(structuredClone(pre24())), '*i leave the bathhouse and go into the mortar and pestle shop*', `He paid and stepped out into the street. ${prose}`,
        { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bathhouse' }, { seq: 2, type: 'go', to: { scene: 'the mortar and pestle shop' }, relation: 'enter', mark: SIGN, needs: 1, quote: 'and go into the mortar and pestle shop' }])], extract: [EXTRACT(two)] });
    const ob = await observe(b.chat, b.x);
    assert.deepEqual(b.asked, ONE_CALL);
    assert.equal(ob.state.places[ob.state.scene.at].realizes, SIGN, 'until round 2: cut back out into Glassmere (way), the sign left open');
    assert.ok(apothecary(ob));
    assert.deepEqual([rejectedRules(ob), ob.record.end.missed], [[], []]);
    hard(ob, two);
    // the den mouth an earlier report made and left bound to nothing: until Arch-Paket 2 the A1b protection (i) report (its
    // passage made it); since Arch-Paket 2 that report reaches the den and binds it (A1b protection (i)), so the unbound
    // den mouth is made here as such
    const mouth = { id: 'loc.wolf_den_mouth_in_the_hillside', name: 'wolf den mouth in the hillside', kind: 'site', parent: HABITAT, realm: 'realm.valedorn_crown', tags: [], by: 'reply' };
    const prefix = structuredClone(U25.slice(0, 21));
    prefix.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: mouth } });
    assert.ok(!foldChat(prefix).state.places[mouth.id].realizes, 'the den mouth made, bound to nothing');
    const up = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: mouth.id, realizes: DEN_SIGN, evidence: 'He climbed the last of the slope to the den mouth' }] };
    const t2 = await playTurn(prefix, '*i walk up to the den mouth*', 'Alaric climbed through the bracken. He climbed the last of the slope to the den mouth and stood under the low arch of tumbled rock.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'reach', mark: DEN_SIGN, quote: 'i walk up to the den mouth' }])], extract: [EXTRACT(up)] });
    const o2 = await observe(t2.chat, t2.x);
    assert.deepEqual(t2.asked, ONE_CALL);
    assert.equal(o2.state.scene.at, mouth.id, 'until round 2: refused as "not the place he chose", every later try the same');
    assert.equal(o2.state.places[mouth.id].realizes, DEN_SIGN);
    hard(o2, up);
});

test('E3 review round 2 (F0) and final check: at a Living Dungeon\'s gate his reach, continue or entry to another new place is his way there, as without a relation – never the step past the gate; the way in is his entry to the Dungeon itself or the catalog\'s form (synthetic P/X)', async () => {
    const { t: gate } = await gateTurn({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] });
    const mill = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the old watermill by the ford', kind: 'site', parent: 'realm.valedorn_crown' } }, evidence: 'walked back along the ford road to the old watermill' }] };
    // final check of E3: enter names how he goes into the place `to` names (the mill's door), not the Dungeon he stands at
    for (const relation of ['reach', 'continue', 'enter', null]) {
        const r = await ways(gate.chat, '*i walk back to the old watermill by the ford*', 'Alaric turned his back on the iron-banded door and walked back along the ford road to the old watermill, its wheel creaking in the shallows.',
            [{ seq: 1, type: 'go', to: { new: 'the old watermill by the ford' }, ...(relation ? { relation } : {}), quote: 'i walk back to the old watermill by the ford' }], mill);
        assert.deepEqual(r.t.asked, ONE_CALL, `${relation}: until round 2 two extractor repairs`);
        assert.match(outcomeOf(r.t).actions[0], /^1\. GOES — to the old watermill by the ford \(/, `${relation}: until round 2 "on into part 1 of level 1"`);
        assert.ok(!outcomeOf(r.t).auth.gos.some((g) => g.section), 'no part of the catacombs');
        assert.match(r.o.state.places[r.o.state.scene.at].name, /old watermill/);
        hard(r.o, mill);
    }
    const inReport = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: `${CATACOMBS}.l1_s1`, evidence: 'Alaric went down the worn stair into the first hall' }] };
    // the entry: the catalog's form from the threshold ({new:"on"}) or the Dungeon itself, with enter
    for (const to of [{ new: 'on' }, CATACOMBS]) {
        const e = await ways(gate.chat, '*i take the worn stair below the chapel*', 'Alaric went down the worn stair into the first hall, cold air on his face.', [{ seq: 1, type: 'go', to, relation: 'enter', quote: 'i take the worn stair below the chapel' }], inReport);
        assert.deepEqual(e.t.asked, ONE_CALL);
        assert.match(outcomeOf(e.t).actions[0], /^1\. GOES — on into part 1 of level 1 of Old Crown Catacombs/, JSON.stringify(to));
        assert.equal(e.o.state.scene.at, `${CATACOMBS}.l1_s1`);
        hard(e.o, inReport);
    }
});

test('E3 final check (F6): a PULSE passing on the road is no reported stop – the approach past its limit is cut to the front of the building as on a quiet road; a stop the report tells keeps him there (synthetic P/X)', async () => {
    const HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
    const quote = 'i walk back to alderwatch, up to the door of the guild hall';
    const warden = { type: 'person.new', ref: 'the road warden', name: null, role: 'road warden', desc: ['road warden in a green cloak'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'a road warden in a green cloak stopped him' };
    const inHall = { type: 'arrive', at: HALL, evidence: 'pushed open the door of the guild hall and went in' };
    const prose = 'Alaric walked back west along the Millbrook road. Halfway, a road warden in a green cloak stopped him, asked his business and waved him on. By noon he passed the gate of Alderwatch, crossed the square and pushed open the door of the guild hall and went in.';
    const quiet = 'Alaric walked back west along the Millbrook road. By noon he passed the gate of Alderwatch, crossed the square and pushed open the door of the guild hall and went in.';
    const play = (deltas, arrived, pulse = { open: true, kind: 'meeting' }, told = prose) => {
        const report = { scene: null, expected: { 1: { arrived } }, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) };
        return forcePulse(pulse, () => ways(U25.slice(0, 21), `*${quote}*`, told, [{ seq: 1, type: 'go', to: HALL, relation: 'approach', quote }], report)).then((r) => ({ ...r, report }));
    };
    const endOfWay = (o) => [o.state.scene.at, o.state.scene.focus ?? null, rejectedRules(o), o.record.end.missed.map((m) => [m.to, m.cls])];
    for (const arrived of [true, false]) {
        const control = await play([inHall], arrived, { open: false }, quiet);
        const r = await play([warden, inHall], arrived);
        assert.deepEqual(r.t.asked, ONE_CALL);
        assert.equal(r.o.state.scene.at, TOWN, `arrived ${arrived}: until the final check he was left on the road`);
        assert.deepEqual(endOfWay(r.o), endOfWay(control.o), 'as on a quiet road: the front, the hall named past his limit');
        assert.ok(!rejectedRules(r.o).includes('expected:arrival_evidence'));
        assert.deepEqual(r.o.record.end.missed.map((m) => m.cls), ['limit']);
        hard(r.o, r.report);
    }
    // rule 1: the report itself tells the stop on the road; the hall past his limit leaves him there
    const g = await play([{ type: 'arrive', at: 'realm.valedorn_crown', evidence: 'Halfway' }, warden, inHall], true);
    assert.equal(g.o.state.scene.at, 'realm.valedorn_crown');
    hard(g.o, g.report);
});

test('E3 review round 2 (F5, F7): his go with relation search keeps the planner\'s mark – .286 the find of another shown sign stands without binding a sign (diagnosis), the find of his sign realizes it (T5); continue to the place he is at is his stored way, as an exit reads it (synthetic P/X)', async () => {
    const { chat, cleft, fern } = await twoSigns();
    const find = (name, realizes) => ({ scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name, kind: 'site', parent: HABITAT } }, open: true, realizes, evidence: `He came to ${name}` }] });
    const search = (to, report, prose) => playTurn(chat, '*i follow the smoke stains up to the cleft*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to, relation: 'search', mark: cleft, quote: 'i follow the smoke stains up to the cleft' }])], extract: [EXTRACT(report)] });
    for (const to of [null, { scene: 'the smoke stains' }]) {
        const t = await search(to, find('a fern-choked gully by the stream', fern), 'He followed the trampled fern east instead. He came to a fern-choked gully by the stream.');
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL);
        assert.deepEqual(outcomeOf(t).auth.local.map((x) => [x.relation, x.mark]), [['search', cleft]], 'until round 2: the search step without the mark');
        // .285: refused as another shown place than he chose; .286: his search ends where the story has him, at the gully –
        // binding no sign (the report's claim conflicts with his mark: neither the fern nor the cleft becomes it)
        assert.equal(o.state.places[o.state.scene.at].name, 'a fern-choked gully by the stream');
        assert.equal(o.state.places[o.state.scene.at].realizes, undefined);
        opened(o, 'chosen');
        hard(o, find('a fern-choked gully by the stream', fern));
    }
    const t = await search(null, find('a smoke-blackened cleft', cleft), 'He followed the smoke stains up the ridge. He came to a smoke-blackened cleft.');
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.places[o.state.scene.at].realizes, cleft);
    hard(o, find('a smoke-blackened cleft', cleft));
    const { t: short } = await shortOfCatacombs();
    const on = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'He reached the chapel ruin above the ford' }] };
    const c = await ways(short.chat, '*i continue onward*', 'Alaric walked on along the ford road. He reached the chapel ruin above the ford, the gate of the catacombs.',
        [{ seq: 1, type: 'go', to: foldChat(short.chat).state.scene.at, relation: 'continue', quote: 'i continue onward' }], on);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.deepEqual(outcomeOf(c.t).auth.gos.map((g) => g.to), [CATACOMBS], 'until round 2: "NOTHING TO DO — he is already at …", the told arrival refused');
    assert.equal(c.o.state.scene.at, CATACOMBS);
    hard(c.o, on);
});

test('E3 review round 2 (P1): an answer without the new fields whose search and way share a seq is E2\'s – one way out with the trade search (FINDS), the go no second way; the search of the tracks beside a go of its seq makes no local search and keeps E2\'s receipt repairs (original and synthetic P/X)', async () => {
    const SEARCH = { type: 'activity', kind: 'search', minutes: null, until: null };
    const answer = (cmds) => [{ purpose: 'plan', content: JSON.stringify({ commands: cmds }) }];
    const trade = archivedReport(U24[62]);
    const t = await playTurn(U24.slice(0, 61), U24[61], proseOf(U24[62]), { plan: answer([{ seq: 1, ...SEARCH, what: 'a store to sell my loot at', quote: 'look for a store to sell my loot at' }, { seq: 1, type: 'go', to: GLASSMERE, quote: 'i leave the Bath' }]),
        extract: [EXTRACT(trade), EXTRACT(trade), EXTRACT(trade)] });
    const o = await observe(t.chat, t.x);
    const out = outcomeOf(t);
    assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract', 'extract_repair'] }, 'E2\'s calls');
    assert.deepEqual(out.auth.gos.map((g) => [g.seq, g.to, g.relation, g.search?.seq ?? null]), [[1, GLASSMERE, 'exit', 1]], 'until round 2: two ways of seq 1');
    assert.ok(out.actions.every((l) => /^1\. FINDS — Glassmere/.test(l)), 'until round 2: GOES lines, the FINDS of the trade walk gone');
    assert.equal(o.record.end.ambiguous, undefined);
    assert.equal(o.state.scene.at, PHYSIKER);
    const tracksAnswer = answer([{ seq: 1, ...SEARCH, what: 'the tracks in the ground', quote: 'i follow the tracks in the ground' }, { seq: 1, type: 'go', to: { new: 'the wolf den' }, quote: 'i follow the tracks in the ground to the den' }]);
    for (const report of [archivedReport(U25[18], 0), { scene: null, expected: { 1: { arrived: true } }, deltas: [] }]) {
        const u = await playTurn(U25.slice(0, 17), '*i follow the tracks in the ground to the den*', proseOf(U25[18], 0), { plan: tracksAnswer, extract: [EXTRACT(report), EXTRACT(report), EXTRACT(report)] });
        assert.deepEqual(u.asked, { plan: ['plan'], extract: ['extract', 'extract_repair'] }, 'E2\'s receipt repair (until round 2: none for the receipt alone)');
        assert.deepEqual(outcomeOf(u).auth.local || [], [], 'until round 2: a local search step E2 does not make');
    }
});

test('E3 review round 2 (C1): a search the planner made wait for a prerequisite is held – said in this turn to player and narrator; nothing rolled, found or recorded and no step; the next turn\'s search runs as any; with only a guide it runs now (synthetic P/X)', async () => {
    const chat = structuredClone(U25.slice(0, 17));
    const s0 = foldChat(chat).state;
    chat.at(-1).extra.avereth.events.push({ t: 'feature.set', d: { feature: { id: 'feat.snare', at: HABITAT, name: "a poacher's snare hidden in the bracken", kind: 'hazard', hidden: true, status: 'active', trigger: null, stat: 'AGI', difficulty: 'moderate', harm: null, on: null,
        since: { turn: s0.turn, minute: s0.clock.minute }, found: null, history: [{ turn: s0.turn, minute: s0.clock.minute, what: 'established' }], by: 'engine' } } });
    const quote = 'once the rain stops i search the bracken by the road';
    const wait = { scene: null, expected: {}, deltas: [] };
    const t = await playTurn(chat, `*${quote}*`, 'The rain did not let up. Alaric sheltered under a spruce by the road and waited.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the bracken by the road' }, relation: 'search', after: 'the rain stops', quote }])], extract: [EXTRACT(wait)] });
    const o = await observe(t.chat, t.x);
    const out = outcomeOf(t);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.equal(out.actions[0], '1. SEARCHES the bracken by the road only once the rain stops: not in this reply; nothing of it is found yet.');
    assert.deepEqual(out.resolutions.map((r) => [r.type, r.status, r.reason]), [['go', 'refused', 'waits for its prerequisite']]);
    assert.deepEqual([out.auth.local || [], out.auth.gos], [[], []]);
    assert.ok(!turnEvents(t, 'check.recorded').length, 'no check (until round 2: SUCCESS, the snare found before the reply)');
    assert.equal(o.state.features['feat.snare'].hidden, true);
    assert.equal((o.state.searches || []).length, (s0.searches || []).length, 'no search record');
    assert.ok(o.panel.includes(`UNDERSTOOD — "${quote}" → go (refused: waits for its prerequisite)`), o.panel);
    assert.ok(o.card.some((i) => i.text === `Weg nicht genommen: „${quote}“ – wartet auf seine Voraussetzung`), JSON.stringify(o.card));
    hard(o, wait);
    const next = await playTurn(t.chat, '*the rain has stopped. i search the bracken by the road*', 'The rain had stopped. Alaric searched the bracken by the road.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the bracken by the road' }, relation: 'search', quote: 'i search the bracken by the road' }])], extract: [EXTRACT({ scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [] })] });
    assert.deepEqual(turnEvents(next, 'check.recorded'), ['check.recorded'], 'his search now: rolled (until round 2 "SEARCHED ALREADY")');
    const guided = await playTurn(pre24(), '*i search the bath with the bath worker*', 'The worker led him round the pools while he searched.', { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the bath house' }, relation: 'search', guide: WORKER, quote: 'i search the bath with the bath worker' }])],
        extract: [EXTRACT({ scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [] })] });
    assert.deepEqual(guided.asked, ONE_CALL);
    assert.deepEqual(turnEvents(guided, 'check.recorded'), ['check.recorded'], 'only a guide: the search runs now');
});

// ------------------------------------------------------------------------------------ E3 review, round 2: the integration
test('E3 review round 2, integration (F3): the street at the physiker\'s door that an earlier turn made ends his approach as a new one does – from the bath and from that street, with either receipt: one call each, nothing refused or missed, his standpoint at its door where he reached it (synthetic P/X)', async () => {
    const ROW = { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } };
    const ROW_ID = 'loc.glassmere.tanners_row';
    const DOOR = "the door of physiker's shop on Tanner's Row";
    const go = [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'approach', quote: "i walk up to the physiker's door and wait outside" }];
    // he steps out onto Tanner's Row (made now) and goes back into the bath: the row stands, made by an earlier report
    const row = await ways(pre24(), "*i step out onto Tanner's Row*", "He stepped out of the bathhouse onto Tanner's Row.", [{ seq: 1, type: 'go', to: GLASSMERE, quote: "i step out onto Tanner's Row" }],
        { scene: null, expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: ROW, open: true, evidence: "He stepped out of the bathhouse onto Tanner's Row" }] });
    assert.equal(row.o.state.scene.at, ROW_ID);
    const bath = await ways(row.t.chat, '*i go back into the bath*', 'He went back into the bathhouse.', [{ seq: 1, type: 'go', to: BATH, quote: 'i go back into the bath' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: BATH, evidence: 'He went back into the bathhouse' }] });
    assert.equal(bath.o.state.scene.at, BATH);
    // from the bath (the row by its id or by its name) and from the row itself (no arrive, or the row again)
    for (const [from, chat, at] of [['bath', bath.t.chat, ROW_ID], ['bath', bath.t.chat, ROW], ['row', row.t.chat, null], ['row', row.t.chat, ROW_ID]]) for (const arrived of [true, false]) {
        const report = { scene: null, expected: { 1: { arrived } }, deltas: at ? [{ seq: 1, type: 'arrive', at, ...(typeof at === 'string' ? {} : { open: true }), evidence: "walked down Tanner's Row to the physiker's door" }] : [] };
        const r = await ways(chat, "*i walk up to the physiker's door and wait outside*", "Alaric walked down Tanner's Row to the physiker's door. He waited outside it and did not go in.", go, report);
        const label = `from the ${from}, arrive ${JSON.stringify(at)}, arrived ${arrived}`;
        assert.deepEqual(r.t.asked, ONE_CALL, `${label}: before the integration an extractor repair where arrived`);
        assert.equal(r.o.state.scene.at, ROW_ID, `${label}: before the integration he stayed in the bath where arrived (the row refused, way)`);
        assert.deepEqual([rejectedRules(r.o), r.o.record.end.missed, r.o.corrections], [[], [], []], `${label}: before the integration the shop "not reached"`);
        assert.equal(r.o.state.scene.focus, arrived ? DOOR : undefined, label);
        hard(r.o, report);
    }
});

// ---------------------------------------------------------------------------------------------------------- E4a: Rückbau
// Fachplan §6.2 (Rückbauregel), §8 E4a: the engine's own ways of before are gone – the trade walk's own end and its reading of
// the prose (tradeWalkEnd, metInside, auth.tradeWalk), the continuation adapter's approach limits and localDetail, newPlaceScope,
// the gate's names (the alias binding's gate.names, gateAlias's word list), localReach/localRestricted, the duplicate
// auth.approach of the planner path, and the place authority of the reply's global scene in a reply with an arrival. Each case
// runs over the step or rule that takes over, the protection beside the positive case; full data path, hard() AK1–AK4.
const { processReplyAny: replyOnly, runExtraction: extractOnly } = await import('../../src/v4/runtime.js');
const { scripted } = await import('../helpers/movement_chain.js');
/** The reply to a recorded player turn once more (a swipe or regenerate): the same record, a new reply and its report. */
const regenerate = async (chat, u, prose, report) => {
    const out = structuredClone(chat.slice(0, u + 1));
    const x = out.length;
    out.push({ name: 'Avereth Engine Test v4', is_user: false, is_system: false, send_date: '', mes: prose, extra: {} });
    replyOnly(out, x, content, {});
    const e = scripted([EXTRACT(report)], `M${x}`);
    await extractOnly(out, x, content, e.llm);
    return { chat: out, u, x, asked: e.asked, o: await observe(out, x) };
};
const ORIG61 = () => JSON.parse(U24[61].extra.avereth.plan.raw[0]).commands; // the approach form ({scene}) and the search (seq 2)
const goTown = (relation = null) => ORIG61().map((c) => (c.type === 'go' ? { seq: c.seq, type: 'go', to: GLASSMERE, quote: c.quote, ...(relation ? { relation } : {}) } : c));
const X62 = (expected = null) => { const r = archivedReport(U24[62]); if (expected) r.expected = expected; return r; };
const MERCHANT24 = 'npc.physiker_tanners_row';
const LATE = 160; // minutes after M61's 17:23: the physiker's shop is closed by 20:00 (r283 R3), the inns are open

test('E4a trade walk (§3.1, §3.9): the step carries its search in every form – no auth.tradeWalk; the open shop and its merchant are booked by the way out\'s own ends (approach form, GO form, exit, R1)', async () => {
    const forms = [
        ['approach form', ORIG61(), X62(), (out) => out.auth.local.find((x) => x.relation === 'approach'), 2],
        ['GO form', goTown(), X62({ 1: { arrived: false } }), (out) => out.auth.gos[0], 2],
        ['exit', goTown('exit'), X62({ 1: { arrived: false } }), (out) => out.auth.gos[0], 2],
        ['R1', [{ ...ORIG61()[1], seq: 1 }], X62(), (out) => out.auth.gos[0], 1],
    ];
    for (const [form, cmds, report, stepOf, seq] of forms) {
        const t = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { plan: [PLAN(cmds)], extract: [EXTRACT(report)] });
        const out = outcomeOf(t), o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ONE_CALL, form);
        assert.equal(out.auth.tradeWalk, undefined, `${form}: until E4a auth.tradeWalk beside the step`);
        const step = stepOf(out);
        assert.deepEqual([step.search?.seq, Array.isArray(step.search?.trades), Array.isArray(step.search?.open)], [seq, true, true], `${form}: the step carries its search`);
        assert.equal(o.state.scene.at, PHYSIKER, form);
        assert.ok(o.state.scene.present.includes(MERCHANT24), `${form}: the merchant is there`);
        hard(o, report);
    }
});

test('E4a trade walk protections over the step\'s ends (§3.2 P1, §3.5/2): a closed business is barred – cut out into Glassmere, named; .286 a private house and a known non-trader (no business) are the diagnosis of an end that stands, also as a second arrival; his follower goes with him; the approach form\'s standpoint out there stands (synthetic X)', async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const late = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: LATE, why: 'test' } }); return c; };
    const tam = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'entity.created', d: { entity: { id: 'npc.tam', kind: 'npc', name: 'Tam', descriptors: ['a stooped beggar'], traits: '', status: 'alive', at: GLASSMERE, created: { turn: 1, minute: 0 }, card: {} } } }); return c; };
    const cases = [
        ['closed now', late, SHOP, "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", PHYSIKER, 'blocked'],
        ['private house', pre24, { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' }] },
            'He walked down the lane. He knocked and stepped into a narrow private house.', 'a narrow private house', 'way'],
        ['known non-trader', tam, { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
            { seq: 1, type: 'arrive', at: { new: { name: 'Odds and Ends', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'He pushed open the door of Odds and Ends and stepped inside' },
            { seq: 2, type: 'enter', who: 'npc.tam', evidence: 'looked up from behind the counter' }] },
            'He walked down the lane. He pushed open the door of Odds and Ends and stepped inside. Tam looked up from behind the counter.', 'Odds and Ends', 'way'],
    ];
    for (const [label, chat, report, prose, missedAt, cls] of cases) {
        const { t, o } = await ways(chat(), '*i look for a merchant to sell my loot to*', prose, [LOOK], report);
        assert.deepEqual(t.asked, ONE_CALL, label);
        if (cls === 'blocked') {
            assert.equal(o.state.scene.at, GLASSMERE, `${label}: cut out into the town he went out into`);
            assert.deepEqual(o.record.end.missed.map((m) => [m.to === PHYSIKER ? PHYSIKER : m.name, m.cls]), [[missedAt, cls]], label);
            assert.ok(o.record.corrections.some((l) => l.startsWith('Alaric is at Glassmere: ')), `${label}: ${o.record.corrections.join(' | ')}`);
            hard(o, report, { notWithPc: ['npc.tam'] });
            continue;
        }
        // .286: no business (P1) is the diagnosis – his search ends where the story has him (a closed business stays barred)
        assert.equal(o.state.places[o.state.scene.at].name, missedAt, label);
        assert.deepEqual(o.record.end.missed, [], label);
        opened(o, cls);
        hard(o, report);
    }
    // the approach form (§3.9: approach + search = exit + search) in the evening: the same cut, named
    const evening = structuredClone(U24.slice(0, 61)); evening.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: LATE, why: 'test' } });
    const a = await playTurn(evening, U24[61], U24[62].mes, { plan: [PLAN(ORIG61())], extract: [EXTRACT(X62())] });
    const oa = await observe(a.chat, a.x);
    assert.equal(oa.state.scene.at, GLASSMERE);
    assert.ok(!oa.state.entities[MERCHANT24], 'nobody of the closed shop with him');
    assert.deepEqual(oa.record.end.missed.map((m) => [m.to, m.cls]), [[PHYSIKER, 'blocked']]);
    hard(oa, X62());
    // a second arrival of the same way from the business it ended in: .285 a private house was refused, he stayed in the shop
    // (§4.3 d); .286 it stands where the story has him, his follower with him
    const second = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [SHOP.deltas[0], { seq: 2, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' }] };
    const s2 = await ways(pre24(true), '*i look for a merchant to sell my loot to*', "He pushed open the physiker's door and stepped inside. Then he went next door. He knocked and stepped into a narrow private house.", [LOOK], second);
    assert.match(s2.o.state.places[s2.o.state.scene.at].name, /private house/);
    assert.ok(s2.o.state.scene.present.includes('npc.bren'), 'his follower went with him into the shop and on with him');
    assert.deepEqual(s2.o.record.end.missed, []);
    opened(s2.o, 'way');
    hard(s2.o, second);
    // the approach form's standpoint out in the town: kept where his arrival out there is booked
    const STAND = "Tanner's Row announced itself before any sign did: the smell of hides and lye, deep and sour, hanging over a street of low shopfronts";
    const outThere = { scene: null, expected: { 1: { standpoint: STAND } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: STAND }] };
    const st = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes.split('\n\n').slice(0, 2).join('\n\n'), { plan: [PLAN(ORIG61())], extract: [EXTRACT(outThere)] });
    const ost = await observe(st.chat, st.x);
    assert.equal(ost.state.scene.at, GLASSMERE);
    assert.equal(ost.state.scene.focus, STAND);
    hard(ost, outThere);
});

test('E4a exit (§3.3): a place of the town in a true Dungeon is another area than the one he went out into – never an end of his way out, also as a business; he is cut out into Glassmere, nothing of it with him; .286 a population\'s land is the diagnosis of an end that stands (synthetic X)', async () => {
    const RATS = { id: 'loc.glassmere.the_rat_warren_under_tanners_row', name: "the rat warren under Tanner's Row", kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', population: { anchor: 'rat', species: 'rat', levels: [1, 1] } };
    const CRYPT = { id: 'loc.glassmere.the_old_crypt_under_the_temple', name: 'the old crypt under the temple', kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', rooms: true, dungeon: { real: true, theme: 'crypt', rank: null, levels: {}, control: null, hidden: [], heard: [] } };
    const chat = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: RATS } }, { t: 'place.created', d: { place: CRYPT } }); return c; };
    const forms = [['his trade search (R1)', [LOOK], { 1: { minutes: 10, done: true } }], ['an exit of the planner', [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bath' }], { 1: { arrived: false } }]];
    for (const [form, cmds, expected] of forms) for (const place of [RATS, CRYPT]) {
        const report = { scene: null, expected, deltas: [{ seq: 1, type: 'arrive', at: place.id, evidence: `He went down into ${place.name}` },
            { seq: 2, type: 'person.new', ref: 'the ratcatcher', name: null, role: 'merchant', desc: ['a ratcatcher selling hides'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'a ratcatcher selling hides looked up' }] };
        const { t, o } = await ways(chat(), `*${cmds[0].quote}*`, `He left the bath. He went down into ${place.name}, where a ratcatcher selling hides looked up.`, cmds, report);
        const label = `${form}, ${place.name}`;
        assert.deepEqual(t.asked, ONE_CALL, label);
        if (place === CRYPT) {
            // a true Dungeon stays binding under the open authority (its parts, its gate)
            assert.equal(o.state.scene.at, GLASSMERE, `${label} (until E4a his trade search: he stayed in the bath)`);
            assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [[place.id, 'area']], label);
            hard(o, report, { notWithPc: [(e) => /ratcatcher/.test((e.descriptors || []).join(' '))] });
            continue;
        }
        // .286: a population's land is no Dungeon – his way out ends there as the story has him, the area check the diagnosis
        assert.equal(o.state.scene.at, place.id, label);
        assert.deepEqual(o.record.end.missed, [], label);
        opened(o, 'area');
        hard(o, report);
    }
    // review parity-1: his plain way out ends out in the open of such a place as in E3 (the open yard of a population, a Dungeon's
    // gate in the town: reaching a gate is not going in); his search for a trade does not (no business there: cut out, area)
    const openChat = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: { ...RATS, open: true } } }, { t: 'place.created', d: { place: { ...CRYPT, open: true } } }); return c; };
    for (const [form, cmds, expected] of forms) for (const place of [RATS, CRYPT]) {
        const report = { scene: null, expected, deltas: [{ seq: 1, type: 'arrive', at: place.id, evidence: `He walked out to ${place.name}` }] };
        const { o } = await ways(openChat(), `*${cmds[0].quote}*`, `He left the bath. He walked out to ${place.name} and stood looking at it.`, cmds, report);
        const plain = cmds[0].type === 'go';
        // .286: his search for a trade ends out at the population's open yard as the story has him (diagnosis); a Dungeon stays apart
        const stays = !plain && place === CRYPT;
        assert.equal(o.state.scene.at, stays ? GLASSMERE : place.id, `${form}, open ${place.name}${plain ? ' (until the review: cut out into Glassmere, area)' : ''}`);
        if (stays) assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [[place.id, 'area']]);
        if (!plain && !stays) opened(o, 'area');
        hard(o, report);
    }
});

test('E4a record reader: a trade turn stored before E4a (auth.tradeWalk) keeps the ends of its way out when its reply is regenerated – the open shop with its merchant; .286 a private house (P1) the diagnosis of an end that stands – approach form (.284, E1–E3) and GO form (.284)', async () => {
    const house = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'He knocked and stepped into a narrow private house' }] };
    const houseProse = 'He left the bath and walked down the lane. He knocked and stepped into a narrow private house.';
    const approach = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { plan: [PLAN(ORIG61())], extract: [EXTRACT(X62())] });
    const go = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes, { plan: [PLAN(goTown())], extract: [EXTRACT(X62({ 1: { arrived: false } }))] });
    const walkOf = (out) => { const s = (out.auth.local || []).find((x) => x.relation === 'approach')?.search || out.auth.gos[0]?.search; return { seq: 1, search: s.seq, town: GLASSMERE, trades: s.trades, open: s.open }; };
    const records = {
        // E1–E3: the approach as local step and as auth.approach, without its search; the walk apart
        'approach form, E1–E3': (out) => { const walk = walkOf(out); const { search, ...step } = out.auth.local.find((x) => x.relation === 'approach'); out.auth.local = [step]; out.auth.approach = { ...step }; out.auth.tradeWalk = walk; },
        // .284: no local step, the approach of before only
        'approach form, .284': (out) => { const walk = walkOf(out); const { seq, at, focus, stealth } = out.auth.local[0]; delete out.auth.local; out.auth.approach = { seq, at, focus, stealth }; out.auth.tradeWalk = walk; },
        // .284: a plain GO to the town, no relation, no search
        'GO form, .284': (out) => { const walk = walkOf(out); const { relation, search, ...g } = out.auth.gos[0]; out.auth.gos = [g]; out.auth.go = g; out.auth.tradeWalk = walk; },
    };
    for (const [label, edit] of Object.entries(records)) {
        const t = label.startsWith('GO') ? go : approach;
        const chat = structuredClone(t.chat.slice(0, t.u + 1));
        edit(chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome);
        const shop = await regenerate(chat, t.u, U24[62].mes, label.startsWith('GO') ? X62({ 1: { arrived: false } }) : X62());
        assert.deepEqual(shop.asked, ['extract'], label);
        assert.equal(shop.o.state.scene.at, PHYSIKER, label);
        assert.ok(shop.o.state.scene.present.includes(MERCHANT24), `${label}: the merchant is there`);
        hard(shop.o, X62());
        const cut = await regenerate(chat, t.u, houseProse, house);
        // .285: the house is no business – cut out into the town; .286: the end stands, no business is the diagnosis
        assert.match(cut.o.state.places[cut.o.state.scene.at].name, /private house/, label);
        assert.deepEqual(cut.o.record.end.missed, [], label);
        opened(cut.o, 'way');
        hard(cut.o, house);
    }
});

test('E4a records of before (review removal-3/continuity-1): an approach stored before E1 (auth.approach only, no local step) keeps the limit its LOCAL APPROACH line named as diagnosis when its reply is regenerated – User22 M7 (.277, the guild hall): a place of Ashbridge, .286 the toll counter out on the land the story has him at stands; s05 M17 (.264, open land): .286 so does the riverbank (settlementArea in place of localReach; archived records, synthetic prose/X)', async () => {
    const CLERK = { seq: 2, type: 'person.new', ref: 'the clerk', name: null, role: 'clerk', desc: ['a clerk with ink-stained fingers'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'A clerk with ink-stained fingers looked up' };
    const at = (name, parent) => ({ scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name, kind: 'site', parent } }, evidence: `he stood at ${name}` }, CLERK] });
    const toll = at('the toll counter at the ford', 'realm.duskreach');
    const a = await regenerate(U22, 7, 'Alaric left the hall, left Ashbridge by the east road and walked an hour until he stood at the toll counter at the ford. A clerk with ink-stained fingers looked up.', toll);
    assert.deepEqual(a.asked, ['extract']);
    // .285 (review removal-3): refused and named, the clerk not with him; .286: a step of his own (the approach of before), so its
    // end is where the story has him – out on the land at the ford; the LOCAL APPROACH limit is the diagnosis
    assert.equal(a.o.state.places[a.o.state.scene.at].name, 'the toll counter at the ford');
    assert.deepEqual(a.o.record.end.missed, []);
    opened(a.o, 'frame');
    hard(a.o, toll);
    // in Ashbridge its ends of before stand (E3): the money-changer's counter, a site of the town
    const changer = at("the money-changer's counter", 'loc.ashbridge');
    const b = await regenerate(U22, 7, "Alaric left the hall and crossed the square until he stood at the money-changer's counter. A clerk with ink-stained fingers looked up.", changer);
    assert.equal(b.o.state.scene.at, 'loc.ashbridge.the_money_changers_counter');
    hard(b.o, changer);
    const s05 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../ui/fixtures/scenarios.json.gz', import.meta.url))).toString()).scenarios.s05_pulse_halt.chat;
    const bank = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the riverbank', kind: 'site', parent: 'realm.valedorn_crown' } }, open: true, evidence: 'Alaric stood at the riverbank a while' }] };
    const c = await regenerate(s05, 17, s05[18].mes.replace('and drank', 'and drank. Alaric stood at the riverbank a while'), bank);
    // .285: refused and named; .286: the riverbank the story has him at stands (diagnosis)
    assert.equal(c.o.state.places[c.o.state.scene.at].name, 'the riverbank');
    opened(c.o, 'frame');
    hard(c.o, bank);
});

test('E4a room protection (§3.2, X rule §3.6/1, §5.3; review continuity-0) – Arch-Paket 2: a new interior the report has him arrive at inside the hall (the cellar by his approach or by the form of before, the records room he slipped into, the counter of the archived P) is the hall\'s told inside: he is in the hall, no room is made, nothing is missed, whom the story has there is with him (synthetic P/X)', async () => {
    // .285/.286: the cellar by the approach the planner chose was refused (limit, the rats not with him); the form of before,
    // the records room and the counter were booked as rooms of their own (diagnosis). Arch-Paket 2 (Fachplan §13.3.3, §13.8:
    // no rooms of an ordinary building): all of them are the hall
    const before = foldChat(U22, 7).state;
    const HALL = before.scene.at;
    const places = Object.keys(before.places).length;
    const room = async (go, prose, report) => {
        const t = await playTurn(U22.slice(0, 7), `*${go.quote}*`, prose, { plan: [PLAN([go])], extract: [EXTRACT(report)] });
        return observe(t.chat, t.x);
    };
    const inTheHall = (o, what) => {
        assert.equal(o.state.scene.at, HALL, what);
        assert.equal(Object.keys(o.state.places).length, places, `${what}: no room of its own`);
        assert.deepEqual(o.record.end?.missed ?? [], [], what);
    };
    const CELLAR = { new: { name: 'the cellar', kind: 'interior', parent: HALL } };
    const cellar = { scene: null, expected: { 1: { standpoint: null } }, deltas: [
        { seq: 1, type: 'arrive', at: CELLAR, evidence: 'went down the narrow steps into the cellar' },
        { seq: 2, type: 'creature.new', scene: null, ref: 'the rats', species: 'rat', anchor: 'rat', desc: ['two big rats, fat as cats'], count: 2, present: true, band: 'SHORT', life_stage: 'adult', population: 'independent', threat: true, evidence: 'Two big rats, fat as cats, scuttled out from behind a barrel' }] };
    for (const relation of ['approach', null]) {
        const o = await room({ seq: 1, type: 'go', to: { scene: 'the cellar' }, quote: 'i head down to the cellar', ...(relation ? { relation } : {}) },
            'Alaric crossed the hall and went down the narrow steps into the cellar. Two big rats, fat as cats, scuttled out from behind a barrel and bared their teeth at him.', cellar);
        inTheHall(o, `cellar ${relation}`);
        assert.ok(o.state.scene.present.some((id) => o.state.entities[id]?.kind === 'creature'), `${relation}: the rats are with him`);
        hard(o, cellar);
    }
    const ROOM = { new: { name: 'the records room', kind: 'interior', parent: HALL } };
    const records = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: ROOM, evidence: 'through the narrow door into the records room' },
        { seq: 2, type: 'person.new', scene: null, ref: 'Pell', name: 'Pell', role: 'archivist', desc: ['a stooped archivist in grey'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', at: null, evidence: 'A stooped archivist in grey, Pell, turned from the shelves' }] };
    const r = await room({ seq: 1, type: 'go', to: { scene: 'the records room' }, relation: 'enter', quote: 'i slip into the records room' },
        'Alaric slipped past the counter and through the narrow door into the records room. A stooped archivist in grey, Pell, turned from the shelves and frowned.', records);
    inTheHall(r, 'records room');
    assert.ok(r.state.scene.present.some((id) => /pell/i.test(r.state.entities[id]?.name || '')));
    hard(r, records);
    const report = archivedReport(U22[8]);
    const COUNTER = { new: { name: 'the counter', kind: 'interior', parent: HALL } };
    report.deltas.unshift({ scene: null, seq: 7, type: 'arrive', at: COUNTER, evidence: 'Ink first' });
    report.deltas.push({ scene: COUNTER, seq: 8, type: 'person.new', ref: 'Clerk Hobb', name: 'Clerk Hobb', role: 'clerk', desc: ['a young clerk'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', at: null });
    const c = await counter(report);
    inTheHall(c.o, 'counter');
    assert.ok(c.o.state.scene.present.some((id) => /hobb/i.test(c.o.state.entities[id]?.name || '')));
    hard(c.o, report);
});

test('E4a global scene (§5.1 strictly): in a reply of the planner path that reports an arrival the global scene decides no place – a narrated standpoint stands where he is though the scene names the town (Ruleset 1 unchanged: refused); a PULSE halt\'s wolves told without a place of their own are met at the stop on the road with him, not at the hall the scene names (synthetic X)', async () => {
    const before = foldChat(U22, 7).state;
    const STAND = 'slid a sheet across the counter before he\'d finished the sentence';
    for (const ruleset of [2, 1]) {
        const chat = structuredClone(U22.slice(0, 7));
        chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.ruleset = ruleset;
        const report = archivedReport(U22[8]);
        report.scene = 'loc.ashbridge';
        report.expected = { 1: { standpoint: STAND } };
        report.deltas = [{ scene: null, seq: 1, type: 'arrive', at: before.scene.at, evidence: 'Ink first' }, ...report.deltas.map((d) => ({ ...d, seq: d.seq + 1 }))];
        const t = await playTurn(chat, U22[7], U22[8].mes, { extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, ruleset === 2 ? HALL_CALL : ONE_CALL);
        assert.equal(o.state.scene.at, before.scene.at);
        assert.equal(o.state.scene.focus ?? null, ruleset === 2 ? STAND : null, `Ruleset ${ruleset} (until E4a: refused on both)`);
        assert.equal(rejectedRules(o).includes('expected:standpoint_evidence'), ruleset === 1);
        hard(o, report);
    }
    // PULSE (.270 G2, .280 F5): a halt on the way to the wooded bends; the reply's scene names the hall he set out from
    const hall = foldChat(U25, 15).state;
    const prose = 'Alaric left the guild hall and walked out along the Millbrook road. Half a mile on, two grey wolves came out of the ditch and blocked the road. He drove them off and by midday came to the wooded bends.';
    const wolves = { type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch' };
    const halt = (deltas) => ({ scene: HALL25, expected: { 1: { arrived: deltas.length > 1 } }, deltas: deltas.map((d, i) => ({ seq: i + 1, ...d })) });
    const run = (report) => forcePulse({ open: true, kind: 'danger' }, () => ways(U25.slice(0, 15), '*i walk out to the wooded bends*', prose, [{ seq: 1, type: 'go', to: HABITAT, quote: 'i walk out to the wooded bends' }], report));
    const pack = (o) => Object.values(o.state.entities).filter((e) => e.kind === 'creature' && !hall.entities[e.id]);
    const arrived = halt([wolves, { type: 'arrive', at: HABITAT, evidence: 'by midday came to the wooded bends' }]);
    const r = await run(arrived);
    assert.equal(outcomeOf(r.t).auth.pulse?.halt, true);
    assert.equal(r.o.state.scene.at, 'realm.valedorn_crown', 'stopped on the road');
    assert.ok(pack(r.o).length === 2 && pack(r.o).every((e) => r.o.state.scene.present.includes(e.id)), 'until E4a: put at the hall the scene names, not with him');
    assert.ok(rejectedRules(r.o).includes('arrive:road_halt'));
    hard(r.o, arrived);
    // without an arrival the reply's scene keeps its authority (§5.1: a remote observation, the engine's own stop): as before
    const quiet = halt([wolves]);
    const q = await run(quiet);
    assert.equal(q.o.state.scene.at, 'realm.valedorn_crown');
    assert.ok(pack(q.o).every((e) => !q.o.state.scene.present.includes(e.id)), 'as before E4a: told at the hall the scene names');
    hard(q.o, quiet);
});

test('E4a I5 for his local step in a population\'s land (§4.4, reportPlaces): the den the report declares in the realm lies in the hunting ground – found with its wolves by his search (original P) and by his go with relation search; a den declared in a settlement is never re-hung into it – .286 his search ends there, the area check the diagnosis (original X, its parent changed)', async () => {
    const before = foldChat(U25, 17).state;
    const declaredIn = (parent) => { const r = archivedReport(U25[18], 0); r.deltas.find((d) => d.type === 'arrive').at.new.parent = parent; return r; };
    const inRealm = declaredIn('realm.valedorn_crown');
    for (const [form, plan] of [['activity search', null], ['go relation search', [PLAN([{ seq: 1, type: 'go', to: null, relation: 'search', quote: 'i follow the tracks in the ground' }])]]]) {
        const { t, o } = await tracks(0, { plan, extract: [EXTRACT(inRealm)] });
        assert.deepEqual(t.asked, ONE_CALL, form);
        const at = o.state.places[o.state.scene.at];
        assert.match(at.name, /wolf den/i, `${form} (until E4a: refused as beyond the hunting ground)`);
        assert.equal(at.parent, HABITAT, form);
        const wolves = Object.values(o.state.entities).filter((e) => newCreatures(before)(e, e.id));
        assert.ok(wolves.length >= 2 && wolves.every((e) => o.state.scene.present.includes(e.id)), `${form}: the wolves are there`);
        hard(o, inRealm);
    }
    const inTown = declaredIn('loc.alderwatch');
    const { o } = await tracks(0, { extract: [EXTRACT(inTown)] });
    // .285: refused as beyond the hunting ground (area), its wolves not with him. .286: his search ends at the den the story has
    // him at, with its wolves; I5 still never re-hangs it from the settlement the report gives (the area check is the diagnosis)
    assert.match(o.state.places[o.state.scene.at].name, /wolf den/i);
    assert.notEqual(o.state.places[o.state.scene.at].parent, HABITAT, 'never re-hung from another settlement');
    assert.ok(Object.values(o.state.entities).filter((e) => newCreatures(before)(e, e.id)).every((e) => o.state.scene.present.includes(e.id)), 'the wolves are there');
    assert.deepEqual(o.record.end.missed, []);
    opened(o, 'area');
    hard(o, inTown);
    // review removal-1: I5 rewrites only an arrival of his local step (§4.2, localStepFor) – the end of a way of the same message
    // (reach to a new place out of the hunting ground) keeps the parent its report gives it, beside his approach in there
    const MILL = { new: { name: 'the old mill', kind: 'site', parent: 'realm.valedorn_crown' } };
    const toMill = { scene: null, expected: { 1: { standpoint: 'at the fallen oak above the bends' }, 2: { arrived: true, at: MILL } }, deltas: [{ seq: 1, type: 'arrive', at: MILL, open: true, step: 2, evidence: 'until he came to the old mill' }] };
    const w = await playTurn(U25.slice(0, 21), '*i step up to the fallen oak, then i walk on to the old mill*', 'Alaric stepped up to the fallen oak and looked out over the bends of the Millbrook road. Then he walked on west along the road, past the last of the trees and out of the wolf country, until he came to the old mill, its wheel long still.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the fallen oak' }, relation: 'approach', quote: 'i step up to the fallen oak' }, { seq: 2, type: 'go', to: { new: 'the old mill' }, relation: 'reach', quote: 'then i walk on to the old mill' }])], extract: [EXTRACT(toMill)] });
    const wo = await observe(w.chat, w.x);
    assert.equal(wo.state.places[wo.state.scene.at]?.name, 'the old mill');
    assert.equal(wo.state.places[wo.state.scene.at].parent, 'realm.valedorn_crown', 'until the review: re-hung into the hunting ground (its wolves, its hunt)');
    hard(wo, toMill);
});

test('E4a gate binding (§3.5, I3, §6.2 Rückbauregel; review parity-0): without its id the established gate is bound by its names only (the fallback stays, counted) – a foreign halt the reply narrates a side way into the Dungeon from (the watchtower, its cellar, a crack onto a burial vault of the catacombs) is a real halt with arrived:false, the side way refused, never the gate; the way back out from inside ends at the gate where its receipt names the place reached, not without it (synthetic X from the originals)', async () => {
    const prose = 'Rain came in hard from the west, and Alaric turned off the track to shelter in the old watchtower on the ridge, still a good mile short of the catacombs. He went down into the watchtower cellar to get out of the wind. In the corner a crack in the flagstones opened onto darkness: a burial vault, by the smell of it, part of the catacombs below. He did not go down; he sat and waited out the rain.';
    const TOWER = { new: { name: 'the old watchtower on the ridge', kind: 'site', parent: 'realm.valedorn_crown' } };
    const CELLAR = { new: { name: 'the watchtower cellar', kind: 'interior', parent: { new: 'the old watchtower on the ridge' } } };
    const side = { expected: { 1: { arrived: false } }, deltas: [
        { seq: 1, type: 'arrive', at: TOWER, open: false, evidence: 'turned off the track to shelter in the old watchtower on the ridge' },
        { seq: 2, type: 'arrive', at: CELLAR, evidence: 'He went down into the watchtower cellar' },
        { seq: 3, type: 'passage', from: { new: 'the watchtower cellar' }, to: { new: { name: 'a burial vault', kind: 'interior', parent: CATACOMBS } }, name: 'a crack in the flagstones', dir: 'down', hidden: null, one_way: null, feature: null }] };
    const a = await gateTurn(side, { prose });
    assert.deepEqual(a.t.asked, ONE_CALL);
    // until the review: the tower and its cellar bound as the catacombs' gate (moves.gate_alias); .286: in the cellar.
    // Arch-Paket 2 (Fachplan §13.3.3): the cellar is the tower's told inside – he is at the tower, no cellar place
    assert.match(a.o.state.places[a.o.state.scene.at].name, /old watchtower on the ridge/);
    assert.ok(!Object.values(a.o.state.places).some((p) => /watchtower cellar/.test(p.name)), 'no cellar of its own');
    assert.equal(a.o.state.scene.approaching, CATACOMBS, 'his way to the catacombs goes on');
    assert.equal(movesOf(a.o), null, 'no access bound');
    assert.ok(rejectedRules(a.o).includes('passage:dungeon_way'), 'the side way into the Dungeon is refused (its ways are the topology\'s)');
    hard(a.o, side);
    // inside the catacombs (the archived chain M17–M22), his way back out to the gate: the steps he climbs, told as the Dungeon's
    const ans = (i) => U17.answers[i].map((x) => ({ purpose: x.purpose, content: x.content }));
    let chat = U17.messages.slice(0, 17);
    for (const [u, x, extra] of [[17, 18, []], [19, 20, [{ purpose: 'extract_repair', content: JSON.stringify({ expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS }] }) }]], [21, 22, []]])
        chat = (await playTurn(chat, U17.messages[u], U17.messages[x].mes, { plan: ans(u), extract: [...ans(x), ...extra] })).chat;
    assert.equal(foldChat(chat).state.scene.at, `${CATACOMBS}.l1_s1`);
    const STEPS = { new: { name: 'the worn steps under the altar slab', kind: 'interior', parent: CATACOMBS } };
    for (const named of [true, false]) {
        const report = { scene: null, expected: { 1: { arrived: true, ...(named ? { at: STEPS } : {}) } }, deltas: [{ seq: 1, type: 'arrive', at: STEPS, evidence: 'He climbed the worn steps under the altar slab' }] };
        const t = await playTurn(chat, '*i go back up out of the catacombs*', 'Alaric turned back. He climbed the worn steps under the altar slab and stood in the grey light at the top, the catacombs behind him.',
            { plan: [PLAN([{ seq: 1, type: 'go', to: CATACOMBS, quote: 'i go back up out of the catacombs' }])], extract: [EXTRACT(report), { purpose: 'extract_repair', content: JSON.stringify(report) }] });
        const o = await observe(t.chat, t.x);
        assert.deepEqual(t.asked, { plan: ['plan'], extract: ['extract', 'extract_repair'] }, 'the parser asks its receipt repair as in E3');
        assert.equal(o.state.scene.at, named ? CATACOMBS : `${CATACOMBS}.l1_s1`, named ? 'until E4a: refused, no part of the catacombs' : 'the receipt names no place: no binding');
        assert.ok(!Object.values(o.state.places).some((p) => /worn steps/i.test(p.name)));
        assert.deepEqual(movesOf(o), named ? { gate_alias: 1 } : null);
        hard(o, named ? { ...report, expected: { 1: { arrived: true } }, deltas: [{ ...report.deltas[0], at: CATACOMBS }] } : report);
    }
});

test('E4a approachOf (§3.1): on the planner path of Ruleset 2 the approach is only his local step (no auth.approach beside it); a campaign of Ruleset 1 keeps its approach of before, without authority – read alike: the standpoint where he stands; a told walk elsewhere refused in Ruleset 1, .286 booked as the end of his own step on the planner path (diagnosis); the correction of a way of his own (synthetic X)', async () => {
    const counterOnly = { scene: null, expected: { 1: { standpoint: 'walked up to the counter' } }, deltas: [] };
    const mill = { ...counterOnly, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Drowned Mill', kind: 'site', parent: null } }, evidence: 'he walked the long road out to the Drowned Mill' }] };
    for (const ruleset of [2, 1]) for (const [report, prose] of [[counterOnly, 'He walked up to the counter. The clerk looked up.'], [mill, 'He walked up to the counter. The clerk shrugged him off, so he left and walked the long road out to the Drowned Mill.']]) {
        const chat = structuredClone(U22.slice(0, 7));
        chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.ruleset = ruleset;
        const t = await playTurn(chat, '*i walk up to the counter*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the counter' }, quote: 'i walk up to the counter' }])], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        const auth = outcomeOf(t).auth, label = `Ruleset ${ruleset}, ${report === mill ? 'a walk to the mill' : 'the counter'}`;
        assert.deepEqual(t.asked, ruleset === 2 ? HALL_CALL : ONE_CALL, label);
        if (ruleset === 2) {
            assert.equal(auth.approach, undefined, `${label}: until E4a the same step also as auth.approach`);
            assert.deepEqual(auth.local.map((x) => [x.relation, x.focus]), [['approach', 'the counter']], label);
        } else assert.deepEqual([auth.approach?.focus, auth.local], ['the counter', undefined], label);
        if (report === mill && ruleset === 2) {
            // .286: on the planner path his approach of the form of before is a step of his own – its end is where the story has him
            // (the walk to the mill); its limit is the diagnosis. Ruleset 1 keeps no authority for it (no_go, below)
            assert.equal(o.state.places[o.state.scene.at].name, 'the Drowned Mill', label);
            // (the report gives the mill no parent: it is hung where he stood, as for any new place without one – Arch-Paket 2
            // (Fachplan §13.3.1): in the one settlement of the hall, so the end check's diagnosis is the area of his step,
            // no longer his limit inside the hall; the end check goes with Paket 3)
            assert.equal(o.state.places[o.state.scene.at].parent, 'loc.ashbridge', label);
            assert.deepEqual(rejectedRules(o), [], label);
            opened(o, 'area');
            hard(o, report);
            continue;
        }
        assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall', label);
        if (report === mill) {
            assert.deepEqual(rejectedRules(o), ['arrive:no_go', 'expected:standpoint_evidence'], label);
            assert.ok(o.record.corrections.some((l) => /set out by his own choice in the last reply \(step 1: the counter\)/.test(l)), o.record.corrections.join(' | '));
        } else assert.equal(o.state.scene.focus, 'walked up to the counter', label);
        hard(o, report);
    }
});

test('E4a an approach of the form of before ends at the place of his settlement his words name (E1 deviation 3, until E4b; localEnd in place of the adapter\'s limits) – also where the reply\'s clause has no word of arriving; the approach the planner chose stops at its limit; .286 another place and an inside are the diagnosis of an end that stands (synthetic P/X)', async () => {
    const WELL = { new: { name: 'the old well behind the hall', kind: 'site', parent: 'loc.ashbridge' } };
    const well = (at, evidence = 'stood at the old well behind the hall') => ({ scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at, open: true, evidence }] });
    const go = (extra = {}) => [PLAN([{ seq: 1, type: 'go', to: { scene: 'the old well behind the hall' }, quote: 'i walk over to the old well behind the hall', ...extra }])];
    const play = (plan, report, prose = 'Alaric walked out through the back door and stood at the old well behind the hall.') =>
        playTurn(U22.slice(0, 7), '*i walk over to the old well behind the hall*', prose, { plan, extract: [EXTRACT(report)] }).then(async (t) => ({ t, o: await observe(t.chat, t.x) }));
    for (const [label, prose, evidence] of [['his arrival told', undefined, undefined], ['no word of arriving in its clause', 'Alaric went out through the back door. The old well behind the hall was cold and mossy, its rope frayed.', 'The old well behind the hall was cold and mossy']]) {
        const report = well(WELL, evidence);
        const { t, o } = await play(go(), report, prose);
        assert.deepEqual(t.asked, HALL_CALL, label);
        assert.equal(o.state.scene.at, 'loc.ashbridge.the_old_well_behind_the_hall', `${label}${evidence ? ' (until E4a: refused, the adapter\'s words of arriving)' : ''}`);
        hard(o, report);
    }
    for (const [label, plan, report, cls, own] of [
        ['another place than his words name', go(), well({ new: { name: 'the lamp market', kind: 'site', parent: 'loc.ashbridge' } }, 'stood at the lamp market'), 'area'],
        ['an inside', go(), well({ new: { name: 'the cellar under the old well behind the hall', kind: 'interior', parent: 'loc.ashbridge' } }, 'stood in the cellar under the old well behind the hall'), 'area'],
        ['the approach the planner chose', go({ relation: 'approach' }), well(WELL), 'area', true]]) {
        const { o } = await play(plan, report);
        if (own) {
            // his own limit (the relation the planner chose) stays binding under the open authority
            assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall', label);
            assert.deepEqual(o.record.end.missed.map((m) => m.cls), [cls], label);
        } else {
            // .286: refused until .285 – now the end of his own step where the story has him, the check the diagnosis
            assert.equal(o.state.places[o.state.scene.at].name, report.deltas[0].at.new.name, label);
            opened(o, cls);
        }
        hard(o, report);
    }
    // review removal-2: his words without a content word ("the inn") name a place only as they stand in its name – the old inn, never
    // the lamp market instead (covers would take every place of the town, T12), as the continuation adapter read them until E4a
    const innReport = (name) => well({ new: { name, kind: 'site', parent: 'loc.ashbridge' } }, `stood at ${name}`);
    const inn = (name, extra = {}) => playTurn(U22.slice(0, 7), '*i walk over to the inn*', `Alaric walked out of the hall and stood at ${name}.`,
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the inn' }, quote: 'i walk over to the inn', ...extra }])], extract: [EXTRACT(innReport(name))] }).then((t) => observe(t.chat, t.x));
    const market = await inn('the lamp market');
    // .286: the lamp market for "the inn" is no place his words name (the check, as diagnosis); the end stands where the story has him
    assert.equal(market.state.places[market.state.scene.at].name, 'the lamp market');
    opened(market, 'area');
    hard(market, innReport('the lamp market'));
    assert.equal((await inn('the old inn')).state.scene.at, 'loc.ashbridge.the_old_inn');
});
