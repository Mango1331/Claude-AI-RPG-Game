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
//
// Arch-P5 (Fachplan §13.4, §13.8; each test reconciled on its own, tests/replay/reference/arch5/replay_class_reconciliation.json):
// hard() keeps AK1/AK2 and no self-contradiction (AK3/AK4, the arrival correction, are gone with the arrival evidence and the
// endpoint checks); 64 tests that secured only removed restrictions (endpoint, chronology and scene refusals, standpoints and
// micro places, the .286 open authority's diagnosis, arrival corrections) and had no P assertion are deleted – each is listed
// there with its reason; the tests with P assertions keep them and are adapted where they also asserted removed behaviour.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {
    content, loadChat, playTurn, observe, archivedAnswers, archivedReport, proseOf,
    assertAK1, assertAK2, assertNoSelfContradiction, PLAN, EXTRACT,
} from '../helpers/movement_chain.js';
import { foldChat } from '../../src/host.js';
import { statusOf } from '../../src/knowledge.js';
import { areaChat } from '../helpers/area_model.js';

const U25 = loadChat(new URL('./movement/user25_284.jsonl.gz', import.meta.url));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U22 = loadChat(new URL('../v4/fixtures/user22_277.jsonl.gz', import.meta.url));

const HABITAT = 'realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch';
const DEN_SIGN = 'thread.t8.1';
const GLASSMERE = 'loc.glassmere';
const BATH = 'loc.glassmere.bathhouse_by_the_old_laundry_weir';
const PHYSIKER = 'loc.glassmere.physikers_shop_on_tanners_row';
const LANTERN = 'loc.glassmere.lantern_stone_sellers_shop';

/**
 * All hard criteria at once; AK5 is the case's own protection.
 * Arch-P5 (Fachplan §13.4, §13.8; category B, tests/replay/reference/arch5/replay_class_reconciliation.json): reduced to what
 * the plan keeps – AK1's one consistent end state (no fold error, the save round trip, his place in the place book, no second
 * place of one name) and AK2's next turn on it, and no line that says the place he stands at was not reached. AK3/AK4 (the
 * arrival correction: an unreached told place named in WHERE, CORRECTIONS, the history mark and a NOT ARRIVED line, the
 * scene_context drops) and AK1's "nothing of an unreached place is with him" encoded the removed arrival evidence, endpoint
 * checks and scene refusals (his ways arrive by default, a halt is the report's; who is there follows the narration, §13.1 V).
 */
function hard(o, report, { notWithPc = [] } = {}) { // eslint-disable-line no-unused-vars
    assertAK1(o);
    assertAK2(o);
    assertNoSelfContradiction(o);
}
/**
 * .286 the open movement authority (content/rules.json movement.authority "open", world.js opensEnd): an arrival of his own step
 * that the end check of .285 refused (another place than he chose, past his limit, beyond the area of his way, an adapter's
 * frame) is booked where the report puts him; the check stays as diagnosis (extract.applied c_open). A case that named such a
 * refusal names it as that diagnosis now, with the class .285 refused it by. Place identity, one new place per step, real
 * obstacles (blocked), a step's condition, Dungeon, PULSE, combat and no_go stay as they were.
 */
const openEnds = (o) => (o.record?.events || []).find((e) => e.t === 'extract.applied')?.d?.c_open || [];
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
    // Arch-P5 (category B): the den mouth booked as his place under the hunting ground, bound to the sign, was a standpoint and
    // anchor binding (a micro place of the area, removed); he stays in the hunting ground, where the story tells the den
    // Arch-P5 (category B): no arrive/time/feature/passage/thread refusal was the removed rejection bookkeeping
    // .286: the way into the den's interior was known (a link). Arch-Paket 2 (Fachplan §13.3.3, §13.8): the den is one
    // persistent place with a told inside; the slab (obstacle) and the overhang (hazard) are its features with their checks
    assert.deepEqual(Object.values(o.state.features || {}).filter((f) => f.at === at.id).map((f) => [f.kind, f.stat, f.status]), [['obstacle', 'AGI', 'active'], ['hazard', 'AGI', 'active']]);
    assert.ok(!Object.values(o.state.places).some((p) => p.parent === at.id), 'no room of the den');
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
    // Arch-P5 (category C): the den his search found is a micro place of the hunting ground (§13.3.3, micro places removed):
    // he stays in the hunting ground, the found den is told there (was: booked at "wolf den" under the hunting ground)
    assert.equal(o.state.scene.at, HABITAT);
    const wolves = Object.keys(o.state.entities).filter((id) => newCreatures(before)(o.state.entities[id], id));
    assert.ok(wolves.length >= 1 && wolves.every((id) => o.state.scene.present.includes(id)));
});

test('A3b User25 M18 as chosen: the hunting ground with one wolf and its attack (AK1–AK5)', async () => {
    const report = archivedReport(U25[18], 1);
    // ADAPTED MOCK – Arch-P5 (category D): User25 was recorded before Arch-Paket 3 (§13.4.5): its hunting ground holds the old
    // `population` field, which the engine no longer reads (no migration of old saves, tests/helpers/area_model.js); the
    // recorded state is carried over to the area model here (areaChat), as every hunt of an old recording is
    const t = await playTurn(areaChat(U25.slice(0, 17), foldChat), U25[17], proseOf(U25[18], 1), { extract: archivedAnswers(U25[18], 1) });
    const o = await observe(t.chat, t.x);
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

test('T14 (ii) the extractor answers "not arrived" against the story: the end state is said to player and narrator', async () => { // .284 red, E1 green
    const { o } = await hunt(withoutArrival({ 1: { arrived: false } }));
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

// ------------------------------------------------------------------------------------------------ User24 (A4, A15)
const glassmere = async (playerText, commands, prose, report) => {
    const t = await playTurn(U24.slice(0, 61), playerText, prose, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    return { t, o: await observe(t.chat, t.x) };
};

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
    // Arch-P5 (category B): the correction "he did not go in" and the WHERE bridge "did not get to part 1 of level 1" were
    // arrival correction texts (removed); the capacity protection above stays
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

test('4.8 invariant: on Ruleset 2 every movement form of the planner path and the HUD keeps auth.c; the log scan finds no step without it', async () => {
    const { messageEvents, rec } = await import('../../src/host.js');
    const { scanChat } = await import('../../src/validate.js');
    for (const [at, turn] of [[15, 'HUD journey'], [17, 'search'], [21, 'approach']]) {
        const t = await playTurn(U25.slice(0, at), U25[at], proseOf(U25[at + 1], at === 17 ? 1 : at === 21 ? 1 : null), { extract: archivedAnswers(U25[at + 1], at === 15 ? null : 1) });
        const o = foldChat(t.chat, t.u + 1).state.last.outcome;
        assert.equal(o.auth.c, true, `${turn}: auth.c`);
        // Arch-P5 (category B): for the M21 approach "a step" was the local approach to the den-mouth standpoint (removed: a way
        // within the place he is in books nothing); the HUD journey keeps the check unchanged
        if (turn === 'HUD journey') assert.ok((o.auth.gos || []).length > 0, `${turn}: a step`);
        // Arch-P5 (category B): for the M17 search "a step" was its local search step (auth.local, not stored since Arch-Paket 3,
        // src/v4/turn.js: a search is his activity, no step within the place); its P content – the search is his, under auth.c,
        // and the engine rolls it – is checked here: the search check is booked with the turn
        if (turn === 'search') assert.ok((rec(t.chat[t.u])?.events || []).some((e) => e.t === 'check.recorded'), `${turn}: the engine rolls his search`);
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

test('E1 review: Ruleset 1 keeps its approach without authority – an arrival the story tells stays refused (no_go)', async () => {
    const chat = structuredClone(U22.slice(0, 7));
    chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.ruleset = 1;
    const report = { scene: null, expected: { 1: { standpoint: 'walked up to the counter' } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Drowned Mill', kind: 'site', parent: null } }, evidence: 'he walked the long road out to the Drowned Mill' }] };
    const t = await playTurn(chat, '*i walk up to the counter*', 'He walked up to the counter. The clerk shrugged him off, so he left and walked the long road out to the Drowned Mill.',
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the counter' }, quote: 'i walk up to the counter' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(o.state.last.outcome.auth.local, undefined, 'no local step outside the Ruleset-2 planner path');
    // Arch-P5 (category B): the refusal name arrive:no_go is removed; that the told walk is not booked is checked above
});

test('E1 review: after a refused arrival the reply\'s global scene saves nothing – the wolves of the den are not with him (§5.3; .286 a known third town stays binding)', async () => {
    const report = archivedReport(U25[18], 0); // the archived answer: global scene = his own place
    report.deltas.find((d) => d.type === 'arrive').at = 'loc.alderwatch';
    const t = await playTurn(U25.slice(0, 17), U25[17], proseOf(U25[18], 0), { extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    // the extractor's id of a known town his search never went to (a third town: binding under the open authority as well)
    assert.equal(o.state.scene.at, HABITAT);
    // Arch-P5 (category B): "no wolf of the den with him" was the global-scene attribution behind a refused arrival (removed:
    // who is present follows the narration, §13.1 V)
    // Arch-P5 (category B): end.missed "area" was the removed endpoint check's bookkeeping
    hard(o, report);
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
        // Arch-P5 (category C): time is still booked exactly once per leg, but by the plan's rule (§13.4.4: in a travel turn the
        // engine's travel time per edge replaces the told way time) each local leg books the town's flat way time (15), the told
        // 10 minutes are not added (was: the told 10 and the town standard's remaining 5)
        assert.deepEqual(timeOf(o), ['15:travel', '15:travel'], 'each leg its flat way time once, the told minutes not again');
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

test('T11 P2: two ways both take the place, one alone, one with Bren, no arrive.step – he arrives, no way is credited, Bren stays and is named', async () => {
    const cmds = [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere with Bren' }, { seq: 2, type: 'go', to: PHYSIKER, quote: 'then i go on alone to the physiker' }];
    const prose = "Alaric stepped out of the bathhouse with Bren and walked down to Tanner's Row, a street of low shopfronts smelling of hides and lye.";
    const report = (step) => ({ scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, with: ['Bren'], evidence: "walked down to Tanner's Row", ...(step ? { step } : {}) }] });
    // ADAPTED MOCK – Arch-P5 (category D): the old answer credited only step 1 (expected {1: arrived}) and left step 2 – the way on
    // to the physiker the story never takes – unanswered: the removed arrival crediting. In JSON Lines his ways arrive by default
    // (§13.4.1), so the story's "walked down to Tanner's Row" and not on to the physiker is the halt of step 2, with the place
    // line of where he stopped (the converted old answer without it books an arrival at the physiker he never made)
    const L = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
    const told = L({ type: 'answer', step: '1' }, { type: 'halt', step: 2 }, { type: 'place', ref: "Tanner's Row", name: "Tanner's Row", kind: 'site', known: 'here', parent: GLASSMERE, alaric_here: true });
    const a = await ways(pre24(true), '*i step out into Glassmere with Bren, then i go on alone to the physiker*', prose, cmds, told);
    assert.equal(a.o.state.scene.at, 'loc.glassmere.tanners_row');
    assert.ok(!a.o.state.scene.present.includes('npc.bren'), 'not every way of the arrival brings Bren');
    // Arch-P5 (category B): end.dropped.with and end.ambiguous were the removed arrival crediting (arrival chronology)
    assert.ok(!(a.o.record.rejected || []).some((x) => x.rule === 'arrival_evidence'), 'no receipt for an uncredited way');
    // Arch-P5 (category C, §13.4.4): the way out into Glassmere at the town's flat time (15), the halted way on a share of it
    // (7, up to where he stopped); the place line of the stop books nothing more (Arch-P5 fix: was a third 15)
    assert.deepEqual(timeOf(a.o), ['15:travel', '7:travel']);
    // Arch-P5 (category B): the card line "Nicht mitgekommen: Bren" was the arrival crediting's companion line (removed; who is
    // present follows the narration, §13.1 V)
    hard(a.o, told);
    // the report names the step: Bren goes with the way that brings him
    // ADAPTED MOCK – Arch-P5 (category D): arrive.step/with of the old envelope are gone; in the JSON Lines contract the story's
    // "with Bren" is his person line here (§13.1 V)
    const withBren = [JSON.stringify({ type: 'place', ref: "Tanner's Row", name: "Tanner's Row", kind: 'site', known: 'here', parent: GLASSMERE, alaric_here: true }),
        JSON.stringify({ type: 'person', id: 'npc.bren', here: true }), JSON.stringify({ type: 'answer', step: '1' })].join('\n');
    const b = await ways(pre24(true), '*i step out into Glassmere with Bren, then i go on alone to the physiker*', prose, cmds, withBren);
    assert.ok(b.o.state.scene.present.includes('npc.bren'));
    assert.equal(b.o.record.end.ambiguous, undefined);
});

test('Arch-P5 a further anonymous span of a travel turn is no way time, also before the engine timed the way (batch b16-rogue-sale#80)', async () => {
    // Arch-P5 fix (category A, §13.4.4): sell here, then go to the Ferryman's Rest, buy a bed and sleep – the way waits for the
    // sale (an Arch-P3/4 waiting way), so the reply's spans come before the engine timed it. The first anonymous span (15) is
    // the way's; the second (600, the night's sleep the unpriced bed never allowed) needs an activity of its own: refused as at
    // ca87eeba. Before the fix it was way time too: 15 + 105 travel minutes (capped at 120)
    const { engineAt, loadCorpus, replayRun, goldEngine, DEFAULT_CORPUS } = await import('../../tools/replay/replay.mjs');
    const E = await engineAt(new URL('../..', import.meta.url).pathname);
    const run = loadCorpus(DEFAULT_CORPUS, { gold: goldEngine(E.content) }).find((r) => r.source.label === 'b16-rogue-sale');
    const id = 'b16-rogue-sale#80';
    const c = (await replayRun(E, run, { only: new Set([id]) })).cases[id];
    const ev = c.events || [];
    assert.deepEqual(ev.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`), ['15:travel']);
    assert.ok(ev.some((e) => e.t === 'delta.rejected' && e.d.rule === 'time_authority' && e.d.item?.minutes === 600), 'the unbooked night is refused');
    assert.ok(ev.some((e) => e.t === 'scene.moved' && e.d.at === 'loc.glassmere.ferrymans_rest'), 'his way still arrives');
});

test('Arch-P5 an activity\'s answered minutes stand beside the travel time of his way (batch b19-warrior#310)', async () => {
    // Arch-P5 fix (category A, §13.4.4 "Handlungszeit je Typ (unverändert)"): field-dress the boar, then back to the Guild hall to
    // turn in the contract. The reply answers the field-dressing with 150 minutes; the way's default arrival books its travel
    // time before the report (Arch-P3), which until now kept the activity's minutes out (!timeUsed): 150 minutes lost
    const { engineAt, loadCorpus, replayRun, goldEngine, DEFAULT_CORPUS } = await import('../../tools/replay/replay.mjs');
    const E = await engineAt(new URL('../..', import.meta.url).pathname);
    const run = loadCorpus(DEFAULT_CORPUS, { gold: goldEngine(E.content) }).find((r) => r.source.label === 'b19-warrior');
    const id = 'b19-warrior#310';
    const ev = (await replayRun(E, run, { only: new Set([id]) })).cases[id].events || [];
    const times = ev.filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`);
    assert.ok(times.includes('60:travel'), times.join(' '));
    assert.ok(times.some((x) => /^\d+:activity$/.test(x) && Number(x.split(':')[0]) > 0), `the field-dressing is booked: ${times.join(' ')}`);
});

test('Arch-P5 a span the answer gives to an activity is that activity\'s time, not credited against his way (batch b17-rogue#22, b18-rogue#120)', async () => {
    // Arch-P5 fix (category A, §13.4.4 "Handlungszeit je Typ (unverändert)", "nie doppelt"): skin the snake (no minutes said),
    // then back to the Guild hall; the reply tells 120 minutes and answers the skinning with 120. The way's default arrival books
    // its 60 travel minutes before the report (Arch-P3); the 120 went against them until now: 60 + 60 instead of 60 + 120 (as at
    // ca87eeba). b18-rogue#120: gather from the dead turtles (answered 120), then on to the mill – the 120 were taken as the
    // walk of a search nearby (localWay): 120 instead of 120 + the arrival's 60
    const { engineAt, loadCorpus, replayRun, goldEngine, DEFAULT_CORPUS } = await import('../../tools/replay/replay.mjs');
    const E = await engineAt(new URL('../..', import.meta.url).pathname);
    const runs = loadCorpus(DEFAULT_CORPUS, { gold: goldEngine(E.content) });
    const timesOf = async (label, id) => ((await replayRun(E, runs.find((r) => r.source.label === label), { only: new Set([id]) })).cases[id].events || [])
        .filter((e) => e.t === 'time.advanced').map((e) => `${e.d.minutes}:${e.d.why}`);
    assert.deepEqual(await timesOf('b17-rogue', 'b17-rogue#22'), ['60:travel', '120:narration']);
    assert.deepEqual(await timesOf('b18-rogue', 'b18-rogue#120'), ['120:narration', '60:travel']);
});

test('Arch-P5 halt with 0 minutes on the way: he never set out – the halted way books no time (§13.4.4 share up to the stop)', async () => {
    // Arch-P5 fix (category A; Modern ak-235#71 and Batch b16-rogue-sale#58 showed the half flat time for a way the story never
    // begins): the halt line's minutes is how long he was on the way (schema min 0); 0 is a share of nothing, not "not told"
    const cmds = [{ seq: 1, type: 'go', to: GLASSMERE, quote: 'i step out into Glassmere' }];
    const prose = 'Alaric lingered at the bathhouse door a while longer, watching the rain, and did not go out after all.';
    const L = (...xs) => xs.map((x) => JSON.stringify(x)).join('\n');
    const none = await ways(pre24(), '*i step out into Glassmere*', prose, cmds, L({ type: 'halt', step: 1, reason: 'stayed in', minutes: 0 }));
    assert.deepEqual(timeOf(none.o), [], 'a halt of 0 minutes on the way books no travel time');
    // the counter-check: a halt without minutes keeps the engine's share (half the way's flat time), one with minutes books them
    const half = await ways(pre24(), '*i step out into Glassmere*', prose, cmds, L({ type: 'halt', step: 1, reason: 'stayed in' }));
    assert.deepEqual(timeOf(half.o), ['7:travel']);
    const told = await ways(pre24(), '*i step out into Glassmere*', prose, cmds, L({ type: 'halt', step: 1, reason: 'turned back', minutes: 5 }));
    assert.deepEqual(timeOf(told.o), ['5:travel']);
});

test('A12 two legs: what happened at the origin and on the way stands; .286 leg 2 into another shop than he named ends where the story has him, kept as diagnosis (synthetic X)', async () => {
    const cmds = [{ seq: 1, type: 'go', to: PHYSIKER, quote: 'walk to the physiker' }, { seq: 2, type: 'go', to: LANTERN, quote: 'then on to the lantern-stone seller' }];
    const prose = "He left the bath. A lamplighter on a ladder across the lane watched him pass. He stopped at the physiker's shop on Tanner's Row and stepped inside, then went on and ducked into the smithy on the square, where a broad smith showed him a lamp-stone on the anvil.";
    const report = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
        { seq: 1, type: 'time', during: 'travel', minutes: 10, evidence: 'watched him pass' },
        { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "He stopped at the physiker's shop on Tanner's Row and stepped inside" },
        { seq: 4, type: 'arrive', at: { new: { name: 'the smithy on the square', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'ducked into the smithy on the square' },
        { seq: 5, type: 'person.new', ref: 'the smith', name: null, role: 'smith', desc: ['a broad smith'], present: true, evidence: 'a broad smith showed him a lamp-stone' }] };
    // ADAPTED MOCK – Arch-P5 (category D): the old answer credited step 2 ({2: arrived}) beside an arrive at another shop; in JSON
    // Lines his ways arrive by default (§13.4.1), so the lantern-stone seller he never reached is the halt of step 2 (the converted
    // old answer without it books an arrival there he never made: 15 + 15 + 15)
    const { toJsonLines } = await import('../../tools/extract_adapter.mjs');
    const told = `${toJsonLines(JSON.stringify(report)).split('\n').filter((l) => JSON.parse(l).step !== '2').join('\n')}\n${JSON.stringify({ type: 'halt', step: 2 })}`;
    const { o } = await ways(pre24(), '*i walk to the physiker, then on to the lantern-stone seller*', prose, cmds, told);
    // .285: leg 1 stood, leg 2 made no place, the smithy and the lantern seller's shop missed. .286: leg 2 ends at the smithy the
    // story ducked him into (made once), leg 1's stop on the way stands; the lantern seller's shop he named is not reached
    // Arch-P5 (open, reported): from inside a place (leg 1 ended in the physiker's shop) a place line beside the halt is known by
    // report, not his position (Arch-P4 snapping) – the line contract has no form for "went into another shop instead"; his
    // position is left unasserted here and is put to the owner (Paket-5 report); the smithy is made once, the seller not reached
    assert.equal(Object.values(o.state.places).filter((p) => p.name === 'the smithy on the square').length, 1);
    assert.notEqual(o.state.scene.at, LANTERN);
    // Arch-P5 (category C, §13.4.4): leg 1 at the town's flat time (15), the halted leg 2 a share of it (7; the told 10 minutes on
    // the way are within the 15 already booked); was the told 10 + 5 of the removed arrival chronology
    assert.deepEqual(timeOf(o), ['15:travel', '7:travel']);
    // Arch-P5 (category B): end.missed naming his unreached goal was the removed endpoint check
    // Arch-P5 (category B): opened(o, 'way') was the .286 open authority's c_open diagnosis (removed)
    hard(o, told);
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

test('E2 review: his local trade search ends on a new open square by the reply\'s open mark (§3.6), .286 also without it (diagnosis)', async () => {
    const out = await outInGlassmere();
    assert.equal(out.o.state.scene.at, GLASSMERE);
    const knot = (open) => ({ scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Knot', kind: 'site', parent: GLASSMERE } }, open, evidence: 'He came out on the Knot, where five lanes met' }] });
    const prose = 'He came out on the Knot, where five lanes met, and looked at the shop signs.';
    const a = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(true));
    // Arch-P5 (category B): the TRAVEL THIS TURN line on where his search may end was the removed endpoint frame
    assert.equal(a.o.state.places[a.o.state.scene.at]?.name, 'the Knot');
    hard(a.o, knot(true));
    const b = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(null));
    // .285: without the mark a site of the town is a building, and one that is no business is no end (he stayed); .286: the
    // Knot the story has him on stands, the business check is the diagnosis
    assert.equal(b.o.state.places[b.o.state.scene.at]?.name, 'the Knot');
    // Arch-P5 (category B): opened(b.o, 'chosen') was the .286 open authority's c_open diagnosis (removed)
    hard(b.o, knot(null));
    // Korrekturrunde 1 (K1-08, CLAUDE-ARCH-R07): "in the evening the physiker's shop is closed: on his local search it is
    // barred" is struck. Its report (the old envelope SHOP: an arrive at the known shop and an activity answer) left no line the
    // engine reads (the arrive at a known id is the default arrival, the answer dropped as answer:schema), so he stayed in
    // Glassmere by day and by night alike and the assertion checked nothing; with a valid place line he is in the shop by day
    // and by night. No binding P rule bars a closed business (Fachplan §13; opening hours are a user question, §14 of the
    // Korrekturrunde) and none is introduced; the P content – no trade, no money without his own step – is E4a's below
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
    // Arch-P5 (category B): the den mouth booked as his place under the hunting ground, bound to the sign (realizes), was the
    // removed standpoint/anchor binding (a micro place of the area): his step within the hunting ground leaves him there
    // Arch-P5 (category B): "no refusals" was the old rejection bookkeeping of the old envelope's den-mouth arrival
    // Arch-Paket 2 (Fachplan §13.3.3): no way in to a room of the den (.286: a link barred by the slab); the slab and the
    // overhang stay the den's obstacle and hazard
    assert.deepEqual(Object.values(o.state.features || {}).filter((f) => f.at === at.id).map((f) => [f.kind, f.status]), [['obstacle', 'active'], ['hazard', 'active']], 'the slab and the overhang at the den');
    const out = outcomeOf(t);
    // Arch-P5 (category B): the local step (auth.local reach with its mark) was the removed local approach to a standpoint
    assert.deepEqual(out.auth.gos, [], 'a way to something shown in the area is a local step');
    // Arch-P5 (category B): the GOES line and TRAVEL THIS TURN "up to what was shown before … or in through its way" were the
    // removed local approach's endpoint frame
    assert.equal(o.state.encounter, null);
});

test('A1b contract, sneaking: the reach the planner chose with stealth is checked where it is booked, as a sneaking way is (synthetic P/X)', async () => {
    const report = archivedReport(U25[22], 1);
    report.expected = { 1: { arrived: false, at: DEN_MOUTH } };
    Object.assign(report.deltas.find((d) => d.type === 'arrive'), { realizes: DEN_SIGN, open: true });
    const t = await playTurn(U25.slice(0, 21), '*i sneak into the den*', proseOf(U25[22], 1), { plan: REACH_DEN({ manner: { kind: 'stealth', scope: 'action' }, quote: 'i sneak into the den' }), extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, ONE_CALL);
    assert.ok(outcomeOf(t).actions.some((l) => /Detection awaits actual observers\. Do not decide concealment\./.test(l)));
    // Arch-P5 (category B): the den mouth booked as his place was the removed standpoint/micro place of the hunting ground (its
    // 'arrival stealth' needed no observer: a new place was arrived at). His sneaking reach now stays within the place he is at
    // (auth.sneak), and its opposed Stealth check is the local one against the actual observers there (world.js local stealth,
    // as before Arch-Paket 3): the only one present, the sentinel wolf, is dead – no observer, no check; the story decides no
    // concealment either. The positive case (a living observer present) is B9 below
    assert.deepEqual(outcomeOf(t).auth.sneak, { seq: 1, at: o.state.scene.at }, 'his sneaking step is held for the observers there');
    assert.ok(o.state.scene.present.filter((id) => id !== 'pc').every((id) => statusOf(o.state, id) === 'dead'), 'no living observer');
    assert.ok(!(o.record.events || []).some((e) => e.t === 'check.recorded' && /stealth/.test(e.d.what || '')), 'no observer alive there: no Stealth check');
    hard(o, report);
});

// A16 (K3, U01 M73, U11 M17, U15 M125, U08 M63): the moves the original planner gave no command for, as the contract writes them
const WORKER = 'npc.bathhouse_worker';
const GUIDED_PROSE = "The worker dried her hands and walked ahead of him down Tanner's Row. The worker led him down Tanner's Row and into the physiker's shop, where a lean man in spectacles looked up.";
const toPhysiker = (extra = {}) => ({ scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: "The worker led him down Tanner's Row and into the physiker's shop", ...extra }] });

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
    // Arch-P5 (category B): end.missed "not_chosen" was the removed endpoint check's refusal name; that he stays is checked above
    hard(ask.o, toPhysiker());
    const consent = await ways(pre24(), '*the worker nods and says she will take me to the physiker*', prose, [], toPhysiker());
    assert.equal(consent.o.state.scene.at, BATH);
    assert.deepEqual(outcomeOf(consent.t).auth.gos, []);
    hard(consent.o, toPhysiker());
});

// Korrekturrunde 1 (K1-08; GPT-P5-03, CLAUDE-ARCH-R01): "A16 contract P – follow someone to a place" (U11 M17) was deleted
// with Arch-P5 – its "without her he stays" was the removed arrival gate of a step's condition. What it protected, under the
// contract of K1-01 (Fachplan §13.4.2, last paragraph; tests/v4/k1_korrektur.test.js for the Guild chain): following a
// non-party guide is an open way – her lead said to the story, nothing of it booked before it, its arrival the reply's (with
// her; without her and no halt the default arrival; a halt keeps him) – and what he does there on top is a P step of his next
// turn (NOT DONE, also with her shown at the physiker's). A limit he chose himself (relation approach, "up to the door") keeps
// him outside the shop on the place level, whatever the report tells; no standpoint or micro place is asserted.
const FOLLOW = 'i follow the bath worker to the physiker';
const followWorker = (extra = {}) => ({ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', guide: WORKER, quote: FOLLOW, ...extra });
// the reply's report in the line contract (SYNTHETIC): step 1 answered (his way arrives by default) and the worker there with him
// (who is there follows the story's person line, §13.1; an old envelope's arrive.with of a non-party person is no presence)
const WITH_HER = [JSON.stringify({ type: 'answer', step: '1' }), JSON.stringify({ type: 'person', ref: 'the worker', id: WORKER, name: null, role: 'bathhouse worker', desc: null, here: true, away: null, home: null, home_change: null, armed: null, individual_rank: null, threat: false, relevant: true, unseen: false })].join('\n');

test('A16 contract P – follow someone to a place (U11 M17), Korrekturrunde 1 (K1-01/K1-08): an open way, her lead said; its arrival the reply\'s – with her, without her and no halt, a halt (synthetic P/X)', async () => {
    const a = await ways(pre24(), `*${FOLLOW}*`, GUIDED_PROSE, [followWorker()], WITH_HER);
    assert.deepEqual(a.t.asked, ONE_CALL);
    const out = outcomeOf(a.t);
    assert.ok(out.actions.some((l) => /Only with the bathhouse worker leading him: if the bathhouse worker does not go with him in this reply, he stays at bathhouse by the old laundry weir\./.test(l)), out.actions.join(' | '));
    assert.ok(!out.auth.gos[0].booked, 'an open way: nothing of it booked before the story');
    assert.equal(a.o.state.scene.at, PHYSIKER);
    assert.ok(a.o.state.scene.present.includes(WORKER), 'she led him there');
    hard(a.o, WITH_HER);
    // without her in the report and no halt: the open way's default arrival (§13.4.1); she is not moved by his way
    const alone = "He walked down Tanner's Row and into the physiker's shop.";
    const b = await ways(pre24(), `*${FOLLOW}*`, alone, [followWorker()], toPhysiker({ evidence: alone }));
    assert.equal(b.o.state.scene.at, PHYSIKER);
    assert.ok(!b.o.state.scene.present.includes(WORKER), 'she stays where she was');
    hard(b.o, toPhysiker({ evidence: alone }));
    // a halt: she would not lead him, he never set out
    const halt = JSON.stringify({ type: 'halt', step: 1, reason: 'the worker would not leave her pools', minutes: 0 });
    const c = await ways(pre24(), `*${FOLLOW}*`, 'The worker shook her head; she could not leave the pools. Alaric stayed by the warm water.', [followWorker()], halt);
    assert.equal(c.o.state.scene.at, BATH);
    assert.deepEqual(timeOf(c.o), []);
});

test('A16 contract P, what he does there (K1-01/K1-08): his payment at the physiker\'s on top of following her stays NOT DONE – also with her shown there; no coin moves (synthetic P/X)', async () => {
    const cmds = [followWorker(), { seq: 2, type: 'pay', to: WORKER, amount_gold: 2, for: 'the way', money: { quote: '2 gold' }, recipient_quote: 'her', quote: 'pay her 2 gold there for the way' }];
    const coin = foldChat(pre24()).state.entities.pc.sheet.gold;
    const a = await ways(pre24(), `*${FOLLOW} and pay her 2 gold there for the way*`, GUIDED_PROSE, cmds, WITH_HER);
    assert.deepEqual(a.t.asked, ONE_CALL);
    const out = outcomeOf(a.t);
    assert.deepEqual(out.resolutions.map((r) => [r.seq, r.type, r.status, r.reason ?? null]), [[1, 'go', 'authorized', null], [2, 'pay', 'refused', 'way conditional']]);
    assert.ok(out.actions.some((l) => /^2\. NOT DONE — "pay her 2 gold there for the way"/.test(l)), out.actions.join(' | '));
    assert.equal(a.o.state.scene.at, PHYSIKER, 'the arrival is taken over');
    assert.ok(a.o.state.scene.present.includes(WORKER));
    assert.equal(a.o.state.entities.pc.sheet.gold, coin, 'her lead shown at the physiker\'s books nothing of his payment');
    assert.ok(!(a.o.record.events || []).some((e) => ['coin.changed', 'transaction.completed'].includes(e.t)));
    hard(a.o, WITH_HER);
});

test('A16 contract P, his own limit (K1-08): "up to the physiker\'s door, I wait outside" – the approach keeps him out of the shop on the place level, also where the story has him led in (synthetic P/X)', async () => {
    const quote = "i follow the bath worker up to the physiker's door and wait outside";
    const a = await ways(pre24(), `*${quote}*`, GUIDED_PROSE, [followWorker({ relation: 'approach', quote })], WITH_HER);
    assert.deepEqual(a.t.asked, ONE_CALL);
    assert.equal(outcomeOf(a.t).auth.gos[0].relation, 'approach');
    assert.equal(a.o.state.scene.at, GLASSMERE, 'outside the shop he did not choose to enter');
    hard(a.o, WITH_HER);
    // the counter-check: the same way without his limit (reach) takes him in
    const b = await ways(pre24(), `*${FOLLOW}*`, GUIDED_PROSE, [followWorker()], WITH_HER);
    assert.equal(b.o.state.scene.at, PHYSIKER);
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
        // Arch-P5 (category B): "no arrival without its prerequisite shown first" and end.missed "condition" were the removed
        // arrival gate of the step's condition (his way arrives by default unless the report has a halt, §13.4.1)
        hard(b.o, report);
    }
    // the prerequisite does not happen, the reply keeps him at the bath: his way's goal is not reached, and that is said as for
    // any way (E3 review B4, §4.9 source 3: the same words whether it did not happen or the report left it out, T14)
    const wait = { scene: null, expected: { 1: { arrived: false } }, deltas: [] };
    const c = await ways(pre24(), '*once the worker brings my boots i walk to the physiker*', 'The worker had not come back with his boots yet; he waited by the warm pool.', go, wait);
    assert.deepEqual(c.t.asked, ONE_CALL);
    assert.equal(c.o.state.scene.at, BATH);
    // Arch-P5 (category B): end.missed "unconfirmed" and the panel's "Not reached … (his arrival there is not confirmed)" were the
    // removed endpoint check and its arrival correction text (the report's halt is said as a stop on the way now)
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

// Korrekturrunde 1 (K1-08, CLAUDE-ARCH-R09): the check of journey.continue {alone:true} ran only over the planner's parsing and
// was deleted with Arch-P5; the product's behaviour was right (review counter-check). Its behaviour, over the full data path:
// he takes his way up again alone – Bren, whom he leaves at the bath, stays there; with alone false she goes with him
test('E3 alone, continued (K1-08): journey.continue {alone:true} takes his halted way up again without his follower – she stays at the bath; with alone false she goes along (synthetic P/X)', async () => {
    const halt = JSON.stringify({ type: 'halt', step: 1, reason: 'the rain', minutes: 0 });
    const first = await ways(pre24(true), '*i walk to the physiker*', 'Alaric lingered at the bathhouse door with Bren, watching the rain, and did not go out yet.', [{ seq: 1, type: 'go', to: PHYSIKER, relation: 'reach', quote: 'i walk to the physiker' }], halt);
    assert.equal(first.o.state.scene.at, BATH, 'the halt keeps him at the bath');
    assert.ok(first.o.state.scene.present.includes('npc.bren'));
    const go = (alone) => ways(first.t.chat, '*i go on to the physiker alone, Bren stays at the bath*', "He left Bren by the bath and walked down Tanner's Row and into the physiker's shop.",
        [{ seq: 1, type: 'journey.continue', relation: 'continue', alone, quote: 'i go on to the physiker alone' }], JSON.stringify({ type: 'answer', step: '1' }));
    const a = await go(true);
    assert.deepEqual(a.t.asked, ONE_CALL);
    const out = outcomeOf(a.t);
    assert.deepEqual(out.resolutions.map((r) => [r.type, r.status]), [['journey.continue', 'authorized']]);
    assert.equal(out.auth.gos[0].solo, true, 'he goes alone');
    assert.equal(a.o.state.scene.at, PHYSIKER, 'he arrives');
    assert.ok(!a.o.state.scene.present.includes('npc.bren'), 'Bren is not with him');
    assert.equal(a.o.state.entities['npc.bren'].at, BATH, 'Bren stays at the bath');
    hard(a.o, null);
    // the counter-check: the planner's alone false (the field decides, not the word "alone" of his quote) takes his follower along
    const b = await go(false);
    assert.equal(outcomeOf(b.t).auth.gos[0].solo, false);
    assert.equal(b.o.state.scene.at, PHYSIKER);
    assert.ok(b.o.state.scene.present.includes('npc.bren'), 'without alone she goes with him');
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

test('A5 contract P – the counter as a way he chose (reach {scene}): reached where he is, at it – no repair for the receipt, no turn-end line, the registration runs (synthetic P/X)', async () => {
    const before = foldChat(U22, 7).state;
    const commands = JSON.parse(U22[7].extra.avereth.plan.raw.at(-1)).commands.map((c) => (c.type === 'go' ? { ...c, relation: 'reach' } : c));
    const report = archivedReport(U22[8]);
    report.expected = { ...report.expected, 1: { arrived: true } };
    const t = await playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { plan: [PLAN(commands)], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.deepEqual(t.asked, HALL_CALL, 'AK5: the receipt of a step to a focus he reached where he is asks no repair');
    // Arch-P5 (category B): the local step (auth.local reach with the focus "the counter") was the removed local approach
    assert.equal(o.state.scene.at, before.scene.at, 'no place of its own for the counter');
    assert.deepEqual(o.record.end?.missed ?? [], []);
    assert.ok(o.state.offers?.['offer.registration'], 'the registration runs');
    // E3 review B9: reached where he is, at it – the receipt is answered (no arrival_evidence, no correction for the next
    // narrator) and his standpoint is the counter, as an approach books it; the refusals are the original's but its
    // standpoint_evidence (the approach's own standpoint, not narrated): one fewer (until the review: arrival_evidence instead)
    // Arch-P5 (category B): his standpoint "the counter" (scene.focus) was the removed standpoint inside the hall
    assert.ok(!o.corrections.some((l) => /arrival was reported without its arrive event/.test(l)), o.corrections.join(' | '));
    const orig = await playTurn(U22.slice(0, 7), U22[7], U22[8].mes, { extract: archivedAnswers(U22[8]) });
    const oo = await observe(orig.chat, orig.x);
    // Arch-P5 (category B): the original form's standpoint_evidence refusal belonged to the removed standpoints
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

test('E3 review B1: a guided way out of the catacombs rolls the hidden trap on its way and claims its road leg, as the archived way; Korrekturrunde 1 (K1-01): what was to follow at its end – the turn-in, a way on – waits (User20 M49, synthetic P, player turn)', async () => {
    const FX = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url))));
    const { prepareGenerationAsync } = await import('../../src/v4/runtime.js');
    const { rec } = await import('../../src/host.js');
    const answers = FX.answers['49'];
    const planned = JSON.parse(answers[0].content);
    const guide = foldChat(structuredClone(FX.chat.slice(0, 49))).state.scene.present.find((id) => id !== 'pc');
    const turn = (extra, only = null) => forcePulse({ open: false }, async () => {
        const chat = structuredClone(FX.chat.slice(0, 50));
        delete chat[49].extra.avereth;
        const p = structuredClone(planned);
        for (const c of p.commands) if (c.type === 'go' && (only === null || c.seq === only)) Object.assign(c, extra);
        const queue = [{ content: JSON.stringify(p) }, ...answers.slice(1)];
        const calls = [];
        await prepareGenerationAsync(chat, content, { type: 'normal', llm: async ({ purpose }) => { calls.push(purpose); return queue.shift().content; } });
        const o = rec(chat[49]).events.findLast((e) => e.t === 'outcome.recorded').d.outcome;
        return { calls, springs: (o.conditionals || []).filter((k) => k.kind === 'spring').map((k) => [k.feature, k.at]), pulse: [o.auth.pulse?.exposure, o.auth.pulse?.leg], guides: o.auth.gos.map((g) => g.guide || null), res: o.resolutions.map((r) => [r.seq, r.type ?? null, r.status, r.reason || null]) };
    });
    // the way out of the catacombs is step 2 (step 1 goes back to the room before the stair); its trap and its road leg
    const archived = await turn({}), guided = await turn({ guide }, 2);
    assert.deepEqual(archived.res, [[1, 'go', 'authorized', null], [2, 'go', 'authorized', null], [3, 'quest.turn_in', 'conditional', null]]);
    assert.deepEqual(guided.calls, ['plan']);
    assert.deepEqual(guided.guides, [null, guide]);
    assert.deepEqual([guided.springs, guided.pulse], [archived.springs, archived.pulse], 'until the review: no trap rolled, no leg');
    assert.equal(guided.springs.length, 1);
    assert.deepEqual(guided.pulse, ['travel', 2]);
    // Korrekturrunde 1 (K1-01, Fachplan §13.4.2 last paragraph): the way out goes only with someone of no party of his leading
    // him – an open journey; the turn-in at its end is his own decision of the next turn, not done now (until K1: conditional
    // on the arrival, booked with it). Until K1 this test set the guide on both ways: the way on from the end of a way he is
    // led on is such a step too (below), so its trap and its leg are no longer rolled in this turn
    assert.deepEqual(guided.res, [[1, 'go', 'authorized', null], [2, 'go', 'authorized', null], [3, 'quest.turn_in', 'refused', 'way conditional']]);
    const both = await turn({ guide });
    assert.deepEqual(both.res, [[1, 'go', 'authorized', null], [2, 'go', 'refused', 'way conditional'], [3, 'quest.turn_in', 'refused', 'way conditional']]);
    assert.deepEqual([both.springs, both.pulse], [[], ['scene', undefined]]);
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
        // Arch-P5 (category B): "he did not set out" rested on the removed arrival gate of the step's condition (his way is drawn
        // and the report's halt leaves him on the realm road, §13.4.1); end.missed "unconfirmed" and the history mark "did not
        // reach" were the removed endpoint check and arrival correction text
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

test('E3 review B9: his reach to a focus where he stands is his standpoint as an approach\'s – the old one replaced, his sneaking checked against the one who can see him, its receipt answered (synthetic P/X)', async () => {
    // the counter, then the notice board (U22 guild hall): the next narrator gets the notice board
    const step = (chat, relation, focus, prose, report) => playTurn(chat, `*i walk over to ${focus}*`, prose,
        { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: focus }, relation, quote: `i walk over to ${focus}` }])], extract: [EXTRACT(report)] });
    // ADAPTED MOCK – Arch-P5 (category D): the old envelopes ({1: {standpoint}} and the receipt {1: {arrived: true}}) told only a
    // removed standpoint and an arrival, which is the default now; converted they became an answer to a step the planner did not
    // ask (a step within the place he is in is no way), refused as schema with the emergency retry. In JSON Lines the report of
    // such a reply is the explicit nothing (§13.7.1)
    const NOTHING = JSON.stringify({ type: 'nothing' });
    const a = await step(U22.slice(0, 7), 'approach', 'the counter', 'Alaric stepped up to the counter, where a clerk was sorting slips.', NOTHING);
    const board = NOTHING;
    const b = await step(a.chat, 'reach', 'the notice board', 'Alaric left the counter and crossed the hall to the notice board by the far wall, where curling slips hung from iron pins.', board);
    const ob = await observe(b.chat, b.x);
    assert.deepEqual(b.asked, ONE_CALL);
    // Arch-P5 (category B): his standpoint "the notice board" (scene.focus) and the block's "Standpoint at this site" line were the
    // removed standpoints inside the hall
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

// ------------------------------------------------------------------- E3 review: the contract and the engine together
// The cases that need both parts of the review (integration): the planner's parse (planner.js parsePlan: a go to null,
// journey.continue with the go's fields, 7d's travel_frame "stay") and the step the engine makes of it. Synthetic P/X; one
// planner and one extractor call each where the full chain runs, hard() AK1–AK4.
const endOf = (o) => { const at = o.state.places[o.state.scene.at]; return [at.name, at.kind, at.realizes ?? null, o.state.clock.minute, o.state.rng.n, rejectedRules(o)]; };
const shortOfCatacombs = () => gateTurn({ expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'Roadside shrine-chapel by the ford road', kind: 'site', parent: 'realm.valedorn_crown' } }, evidence: 'The chapel ruin sat above the water on a low rise' }] });

test('E3 integration: a go to null for search, exit and continue is the step of its relation, one call each – the search of the hunting ground (one check, the end of the activity search), the way out of the bath onto Tanner\'s Row, his stored way on from the shrine to the catacombs (synthetic P/X)', async () => {
    // search (User25 M17, the original X): the go to null ends as the original's activity search
    const report = archivedReport(U25[18], 0);
    const original = await tracks(0);
    const s = await tracks(0, { plan: [PLAN([{ seq: 1, type: 'go', to: null, relation: 'search', quote: 'i follow the tracks in the ground' }])] });
    assert.deepEqual(s.t.asked, ONE_CALL, 'until the review: one planner repair (".to: matches none of anyOf")');
    // Arch-P5 (category C): the go to null for search is his search of the hunting ground he is in, authorized and told as a search
    // (SEARCHES, its one check below), no way; the local step entry it was booked as (auth.local search) went with the removed
    // local steps (was: auth.local [['search', HABITAT]])
    assert.deepEqual([outcomeOf(s.t).resolutions.map((r) => [r.type, r.status]), outcomeOf(s.t).auth.gos], [[['go', 'authorized']], []]);
    assert.match(outcomeOf(s.t).actions[0], /^1\. SEARCHES /);
    assert.equal(s.t.chat[s.t.u].extra.avereth.events.filter((e) => e.t === 'check.recorded').length, 1, 'one search, one check');
    // Arch-P5 (category B): the end compared without the refusal list – the refusals were the old rejection bookkeeping (the told
    // way time of the old answer is refused as time authority on this path); place, realizes, clock and dice stay compared
    assert.deepEqual(endOf(s.o).slice(0, 5), endOf(original.o).slice(0, 5));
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
        // Arch-P5 (category B): the refusal name arrive:no_go and end.missed "not_chosen" are removed; that the told walk is not
        // booked is checked above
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
        // Arch-P5 (category C): the step's condition no longer holds him at the hall (its arrival gate is removed): his way is drawn,
        // and the report's halt leaves him on the realm road, "on the way" (§13.4.1) (was: HALL25)
        assert.equal(r.o.state.scene.at, 'realm.valedorn_crown', `${kind}: the report's halt leaves him on the realm road`);
        // Arch-P5 (category B): "what the reply told at the hall is there, with him" rested on the removed condition gate keeping him
        // at the hall; end.missed "unconfirmed", NOT ARRIVED, the WHERE "He did not get to" and the history mark were the removed
        // endpoint check and arrival correction texts
        hard(r.o, wait);
    }
    // he leaves without the stamp and the report has him arrive past the halt: refused for the condition, as without a window
    const beyond = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'walked out along the Millbrook road to the wooded bends' }] };
    const b = await forcePulse({ open: true, kind: 'danger' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk would not stamp his papers. Alaric left without them and walked out along the Millbrook road to the wooded bends.', stampWay(), beyond));
    // Arch-P5 (category C): no condition refusal any more – the danger halt PULSE decided at authorization stops him on the realm
    // road although the report tells the arrival past it (was: HALL25, refused for the condition)
    assert.equal(b.o.state.scene.at, 'realm.valedorn_crown', 'the halt decided before the reply stops him on the road');
    // Arch-P5 (category B): end.missed "condition" was the removed endpoint check of the step's condition
    hard(b.o, beyond);
    // AK1: the halt's foes, told on the road after its stop, are nothing of his at the hall he stayed at (§5.3)
    const before = foldChat(U25, 15).state;
    const road = { scene: null, expected: { 1: { arrived: false } }, deltas: [{ seq: 1, type: 'arrive', at: 'realm.valedorn_crown', evidence: 'walked out along the Millbrook road' },
        { seq: 2, type: 'creature.new', ref: 'the wolves', species: 'wolf', anchor: 'wolf', desc: ['two grey wolves'], count: 2, present: true, band: 'MEDIUM', life_stage: 'adult', population: 'independent', threat: true, evidence: 'two grey wolves came out of the ditch' }] };
    const c = await forcePulse({ open: true, kind: 'danger' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk would not stamp his papers. Alaric left the hall without them and walked out along the Millbrook road. Half a mile on, two grey wolves came out of the ditch and blocked the road.', stampWay(), road));
    // Arch-P5 (category C): the condition no longer holds him at the hall: the report's halt leaves him on the realm road at the
    // halt (was: HALL25)
    assert.equal(c.o.state.scene.at, 'realm.valedorn_crown');
    // Arch-P5 (category B): the refusals arrive:passage and creature.new:scene_context are removed (who is present follows the
    // narration, §13.1 V)
    hard(c.o, road, { notWithPc: [newCreatures(before)] });
    // the prerequisite shown: the passing event's newcomer is met on the road, its point booked before the arrival
    const met = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'person.new', ref: 'the road warden', name: null, role: 'road warden', desc: ['road warden in a green cloak'], armed: null, present: true, relevant: true, threat: false, band: 'SHORT', evidence: 'a road warden in a green cloak stopped him' },
        { seq: 2, type: 'arrive', at: HABITAT, after: 'The clerk stamped his papers and handed them back', evidence: 'by midday he came to the wooded bends' }] };
    const d = await forcePulse({ open: true, kind: 'meeting' }, () => ways(U25.slice(0, 15), STAMP, 'The clerk stamped his papers and handed them back. Alaric walked out along the Millbrook road. Halfway, a road warden in a green cloak stopped him, asked his business and waved him on, and by midday he came to the wooded bends.', stampWay(), met));
    assert.deepEqual(d.t.asked, ONE_CALL);
    assert.equal(d.o.state.scene.at, HABITAT);
    // Arch-P5 (category B): "met on the road" (the newcomer's point booked on the road before the arrival) was the removed arrival
    // chronology; who is with him follows the narration (§13.1 V)
    hard(d.o, met);
});

test('E3 review round 2 (F0) and final check: at a Living Dungeon\'s gate his reach, continue or entry to another new place is his way there, as without a relation – never the step past the gate; the way in is his entry to the Dungeon itself or the catalog\'s form (synthetic P/X)', async () => {
    const { t: gate } = await gateTurn({ expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: CATACOMBS, evidence: 'The chapel ruin sat above the water on a low rise' }, ossler(null)] });
    const mill = { expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the old watermill by the ford', kind: 'site', parent: 'realm.valedorn_crown' } }, evidence: 'walked back along the ford road to the old watermill' }] };
    // final check of E3: enter names how he goes into the place `to` names (the mill's door), not the Dungeon he stands at
    for (const relation of ['reach', 'continue', 'enter', null]) {
        const r = await ways(gate.chat, '*i walk back to the old watermill by the ford*', 'Alaric turned his back on the iron-banded door and walked back along the ford road to the old watermill, its wheel creaking in the shallows.',
            [{ seq: 1, type: 'go', to: { new: 'the old watermill by the ford' }, ...(relation ? { relation } : {}), quote: 'i walk back to the old watermill by the ford' }], mill);
        assert.deepEqual(r.t.asked, ONE_CALL, `${relation}: until round 2 two extractor repairs`);
        // Arch-P5 (category C): the default arrival's wording (§13.4.4): a way to a place not known yet is told as his finding it
        // (was "to the old watermill by the ford (…"); still his way there, never "on into part 1 of level 1"
        // Mechanikrunde N7 A (ENT-423): the way to a place not known yet nearby reads as an ordinary way ("GOES — to find …, here in …: where the story shows him get there …" until then)
        assert.match(outcomeOf(r.t).actions[0], /^1\. GOES — to the old watermill by the ford, a place not known yet/, `${relation}: until round 2 "on into part 1 of level 1"`);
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
        // Arch-P5 (category B): endpoint check removed (end.missed "limit" of the approach)
        hard(r.o, r.report);
    }
    // rule 1: the report itself tells the stop on the road; the hall past his limit leaves him there
    // Arch-P5 (category C): a stop the report tells is its halt line now (an arrive at the realm road beside the hall's
    // arrive is no stop any more: the default arrival); the report says arrived false at the stop on the road, which the
    // adapter makes the halt line (ADAPTED MOCK via toJsonLines); was: [stop, warden, inHall] with arrived true
    const g = await play([{ type: 'arrive', at: 'realm.valedorn_crown', evidence: 'Halfway' }, warden], false);
    assert.equal(g.o.state.scene.at, 'realm.valedorn_crown');
    hard(g.o, g.report);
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
// ---------------------------------------------------------------------------------------------------------- E4a: Rückbau
// Fachplan §6.2 (Rückbauregel), §8 E4a: the engine's own ways of before are gone – the trade walk's own end and its reading of
// the prose (tradeWalkEnd, metInside, auth.tradeWalk), the continuation adapter's approach limits and localDetail, newPlaceScope,
// the gate's names (the alias binding's gate.names, gateAlias's word list), localReach/localRestricted, the duplicate
// auth.approach of the planner path, and the place authority of the reply's global scene in a reply with an arrival. Each case
// runs over the step or rule that takes over, the protection beside the positive case; full data path, hard() AK1–AK4.
const ORIG61 = () => JSON.parse(U24[61].extra.avereth.plan.raw[0]).commands; // the approach form ({scene}) and the search (seq 2)
const X62 = (expected = null) => { const r = archivedReport(U24[62]); if (expected) r.expected = expected; return r; };
const LATE = 160; // minutes after M61's 17:23: the physiker's shop is closed by 20:00 (r283 R3), the inns are open

test('E4a trade walk protections over the step\'s ends (§3.2 P1, §3.5/2): at night the story\'s place line has him in the closed shop – no trade, no money, nothing taken without his own step (no bar on a closed business, K1-08); .286 a private house and a known non-trader (no business) are the diagnosis of an end that stands, also as a second arrival; his follower goes with him; the approach form\'s standpoint out there stands (synthetic X)', async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const late = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: LATE, why: 'test' } }); return c; };
    const tam = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'entity.created', d: { entity: { id: 'npc.tam', kind: 'npc', name: 'Tam', descriptors: ['a stooped beggar'], traits: '', status: 'alive', at: GLASSMERE, created: { turn: 1, minute: 0 }, card: {} } } }); return c; };
    // ADAPTED MOCK – Arch-P5 (category D): the old envelope SHOP (the arrive at the known shop and an answer to step 1) became
    // only an answer to a step the planner did not ask (his trade search is an activity), refused as schema with the emergency
    // retry; in JSON Lines the report of his being told inside the shop is its place line (presence follows the narration)
    const shopLines = JSON.stringify({ type: 'place', ref: PHYSIKER, name: "physiker's shop on Tanner's Row", known: 'here', alaric_here: true });
    const cases = [
        ['closed now', late, shopLines, "He walked down Tanner's Row. He pushed open the physiker's door and stepped inside.", PHYSIKER, 'blocked'],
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
            // Arch-P5 (category B, §13.8: endpoint checks removed; the closed business's bar on his position went with the trade
            // walk's end check in Arch-Paket 3 and stands as text for the narrator): the story's place line puts him inside the
            // physiker's shop at night (was: cut out into Glassmere). Trade itself never read the opening hours (neither at
            // ca87eeba nor now: settlement.js tradeOpenNow serves the search's FINDS line only); the P content – no trade, no
            // money, nothing taken – is what hard() checks
            assert.equal(o.state.scene.at, PHYSIKER, `${label}: where the story has him`);
            assert.ok(!(o.record.events || []).some((e) => ['coin.changed', 'transaction.completed', 'object.moved'].includes(e.t)), `${label}: no trade`);
            // Arch-P5 (category B): endpoint check (end.missed "blocked") and the arrival correction text "Alaric is at Glassmere"
            // removed
            hard(o, report, { notWithPc: ['npc.tam'] });
            continue;
        }
        // .286: no business (P1) is the diagnosis – his search ends where the story has him (a closed business stays barred)
        assert.equal(o.state.places[o.state.scene.at].name, missedAt, label);
        assert.deepEqual(o.record.end.missed, [], label);
        // Arch-P5 (category B): the .286 opened() diagnosis (c_open) removed
        hard(o, report);
    }
    // the approach form (§3.9: approach + search = exit + search) in the evening: the same cut, named
    const evening = structuredClone(U24.slice(0, 61)); evening.at(-1).extra.avereth.events.push({ t: 'time.advanced', d: { minutes: LATE, why: 'test' } });
    const a = await playTurn(evening, U24[61], U24[62].mes, { plan: [PLAN(ORIG61())], extract: [EXTRACT(X62())] });
    const oa = await observe(a.chat, a.x);
    // Arch-P5 (category B, §13.4.3/§13.8): the approach form of before ({scene} with his search, E4a §3.9 "approach + search =
    // exit + search") is a step within the place since Arch-Paket 3 – he stays in the bath, and the cut out into Glassmere (an
    // end check of the trade walk) is gone with it (was: at Glassmere); the P content stays: no trade, no money, nothing taken
    assert.equal(oa.state.scene.at, BATH);
    assert.ok(!(oa.record.events || []).some((e) => ['coin.changed', 'transaction.completed', 'object.moved'].includes(e.t)), 'evening approach form: no trade');
    // Arch-P5 (category B): what the reply told behind the removed cut no longer falls (presence follows the narration,
    // §13.3.3), and the endpoint check (end.missed "blocked") is removed
    hard(oa, X62());
    // a second arrival of the same way from the business it ended in: .285 a private house was refused, he stayed in the shop
    // (§4.3 d); .286 it stands where the story has him, his follower with him
    const second = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [SHOP.deltas[0], { seq: 2, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' }] };
    const s2 = await ways(pre24(true), '*i look for a merchant to sell my loot to*', "He pushed open the physiker's door and stepped inside. Then he went next door. He knocked and stepped into a narrow private house.", [LOOK], second);
    assert.match(s2.o.state.places[s2.o.state.scene.at].name, /private house/);
    assert.ok(s2.o.state.scene.present.includes('npc.bren'), 'his follower went with him into the shop and on with him');
    assert.deepEqual(s2.o.record.end.missed, []);
    // Arch-P5 (category B): the .286 opened() diagnosis (c_open) removed
    hard(s2.o, second);
    // the approach form's standpoint out in the town: kept where his arrival out there is booked
    const STAND = "Tanner's Row announced itself before any sign did: the smell of hides and lye, deep and sour, hanging over a street of low shopfronts";
    const outThere = { scene: null, expected: { 1: { standpoint: STAND } }, deltas: [{ seq: 1, type: 'arrive', at: GLASSMERE, evidence: STAND }] };
    const st = await playTurn(U24.slice(0, 61), U24[61], U24[62].mes.split('\n\n').slice(0, 2).join('\n\n'), { plan: [PLAN(ORIG61())], extract: [EXTRACT(outThere)] });
    const ost = await observe(st.chat, st.x);
    // Arch-P5 (category B): the approach form's standpoint out in the town (its place and scene.focus) – standpoints removed
    // (§13.3.3); his {scene} way is within the place he is in
    hard(ost, outThere);
});

test('E4a exit (§3.3): a place of the town in a true Dungeon is another area than the one he went out into – never an end of his way out, also as a business; he is cut out into Glassmere, nothing of it with him; .286 a population\'s land is the diagnosis of an end that stands (synthetic X)', async () => {
    const RATS = { id: 'loc.glassmere.the_rat_warren_under_tanners_row', name: "the rat warren under Tanner's Row", kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', population: { anchor: 'rat', species: 'rat', levels: [1, 1] } };
    const CRYPT = { id: 'loc.glassmere.the_old_crypt_under_the_temple', name: 'the old crypt under the temple', kind: 'site', parent: GLASSMERE, realm: 'realm.caelreth', tags: [], by: 'reply', rooms: true, dungeon: { real: true, theme: 'crypt', rank: null, levels: {}, control: null, hidden: [], heard: [] } };
    const chat = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: RATS } }, { t: 'place.created', d: { place: CRYPT } }); return c; };
    const forms = [['his trade search (R1)', [LOOK]], ['an exit of the planner', [{ seq: 1, type: 'go', to: null, relation: 'exit', quote: 'i leave the bath' }]]];
    // ADAPTED MOCK – Arch-P5 (category D): the old envelopes ({1: {minutes, done}} / {1: {arrived: false}} beside an arrive at
    // the known place) told where the story has him as an arrive at a known place id, which the adapter reads as the default
    // arrival of his own way (nothing: he was left in the bath or in Glassmere); in JSON Lines the report of his being told
    // at that place is its place line (presence follows the narration), and only his go is an asked step (his trade search is
    // an activity: no answer)
    const told = (place, cmds, ...more) => [{ type: 'place', ref: place.id, name: place.name, known: 'here', alaric_here: true }, ...more,
        ...(cmds[0].type === 'go' ? [{ type: 'answer', step: '1' }] : [])].map((l) => JSON.stringify(l)).join('\n');
    for (const [form, cmds] of forms) for (const place of [RATS, CRYPT]) {
        const report = told(place, cmds, { type: 'person', ref: 'the ratcatcher', role: 'merchant', desc: ['a ratcatcher selling hides'], here: true, relevant: true, threat: false },
            { type: 'position', who: 'the ratcatcher', band: 'SHORT' });
        const { t, o } = await ways(chat(), `*${cmds[0].quote}*`, `He left the bath. He went down into ${place.name}, where a ratcatcher selling hides looked up.`, cmds, report);
        const label = `${form}, ${place.name}`;
        assert.deepEqual(t.asked, ONE_CALL, label);
        if (place === CRYPT) {
            // a true Dungeon stays binding under the open authority (its parts, its gate)
            // Arch-P5 (category B, §13.8: the endpoint and area checks of his way out are removed): the story's place line puts him
            // at the crypt's own place, its gate (reaching a gate is not going in, as below); the P content – Dungeon access – stays:
            // no part of it is entered and nobody of it is with him (was: cut out into Glassmere)
            assert.ok([GLASSMERE, CRYPT.id].includes(o.state.scene.at), `${label}: at most at its gate (${o.state.scene.at})`);
            assert.ok(!Object.values(o.state.places).some((p) => p.parent === CRYPT.id && p.visited), `${label}: no part of the crypt entered`);
            // Arch-P5 (category B): endpoint check (end.missed "area") removed
            hard(o, report, { notWithPc: [(e) => /ratcatcher/.test((e.descriptors || []).join(' '))] });
            continue;
        }
        // .286: a population's land is no Dungeon – his way out ends there as the story has him, the area check the diagnosis
        assert.equal(o.state.scene.at, place.id, label);
        assert.deepEqual(o.record.end.missed, [], label);
        // Arch-P5 (category B): the .286 opened() diagnosis (c_open "area") removed
        hard(o, report);
    }
    // review parity-1: his plain way out ends out in the open of such a place as in E3 (the open yard of a population, a Dungeon's
    // gate in the town: reaching a gate is not going in); his search for a trade does not (no business there: cut out, area)
    const openChat = () => { const c = pre24(); c.at(-1).extra.avereth.events.push({ t: 'place.created', d: { place: { ...RATS, open: true } } }, { t: 'place.created', d: { place: { ...CRYPT, open: true } } }); return c; };
    for (const [form, cmds] of forms) for (const place of [RATS, CRYPT]) {
        const report = told(place, cmds); // ADAPTED MOCK – Arch-P5 (category D): as above (was the arrive at place.id)
        const { o } = await ways(openChat(), `*${cmds[0].quote}*`, `He left the bath. He walked out to ${place.name} and stood looking at it.`, cmds, report);
        const plain = cmds[0].type === 'go';
        // .286: his search for a trade ends out at the population's open yard as the story has him (diagnosis); a Dungeon stays apart
        const stays = !plain && place === CRYPT;
        // Arch-P5 (category B, §13.8: the area check of his way out is removed): his search's way out also ends at the crypt's own
        // place, its gate, as the plain way does – no part of it entered (Dungeon access, the P content); was: cut out into Glassmere
        assert.equal(o.state.scene.at, place.id, `${form}, open ${place.name}${plain ? ' (until the review: cut out into Glassmere, area)' : ''}`);
        if (stays) assert.ok(!Object.values(o.state.places).some((p) => p.parent === CRYPT.id && p.visited), `${form}: no part of the crypt entered`);
        // Arch-P5 (category B): endpoint check (end.missed "area") and the .286 opened() diagnosis (c_open "area") removed
        hard(o, report);
    }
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
        // Arch-P5 (category B): the narrated standpoint (scene.focus) and its refusal expected:standpoint_evidence in Ruleset 1 –
        // standpoints removed (§13.3.3)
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
    // Arch-P5 (category B): the refusal name arrive:road_halt (arrival refusals removed; the halt itself is checked above)
    hard(r.o, arrived);
    // without an arrival the reply's scene keeps its authority (§5.1: a remote observation, the engine's own stop): as before
    const quiet = halt([wolves]);
    const q = await run(quiet);
    assert.equal(q.o.state.scene.at, 'realm.valedorn_crown');
    // Arch-P5 (category B): the reply's global scene no longer places what it tells (presence follows the narration): the
    // wolves told at the halt are with him at the stop (was: told at the hall the scene names)
    hard(q.o, quiet);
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
    // Arch-P5 (category B): his place at the tower (the arrive beside arrived:false is the halt line now: he stopped on the realm
    // road, the tower told there)
    assert.ok(!Object.values(a.o.state.places).some((p) => /watchtower cellar/.test(p.name)), 'no cellar of its own');
    assert.equal(a.o.state.scene.approaching, CATACOMBS, 'his way to the catacombs goes on');
    // Arch-P5 (category B): the gate_alias binding counter ("no access bound") – the binding by the gate's names is removed
    // Arch-P5 (category C): the P protection without the removed refusal name passage:dungeon_way – the side way the story tells
    // into the Dungeon makes nothing of it: no part of the catacombs and no link from what the reply told
    const madeByReply = Object.values(a.o.state.places).filter((p) => p.by === 'reply');
    assert.ok(!madeByReply.some((p) => p.parent === CATACOMBS || /burial vault/i.test(p.name))
        && !Object.values(a.o.state.links || {}).some((l) => madeByReply.some((p) => p.id === l.a || p.id === l.b)), 'the side way into the Dungeon is refused (its ways are the topology\'s)');
    hard(a.o, side);
    // inside the catacombs (the archived chain M17–M22), his way back out to the gate: the steps he climbs, told as the Dungeon's
    const ans = (i) => U17.answers[i].map((x) => ({ purpose: x.purpose, content: x.content }));
    let chat = U17.messages.slice(0, 17);
    // Arch-P5 (category C): M19's go down from the gate is his default arrival in part 1 now (the receipt repair that held him at
    // the gate, extract_repair, is no longer asked: removed); the chain reaches l1_s1 at M20 (M21/M22 would take him on to part 2)
    for (const [u, x] of [[17, 18], [19, 20]])
        chat = (await playTurn(chat, U17.messages[u], U17.messages[x].mes, { plan: ans(u), extract: ans(x) })).chat;
    assert.equal(foldChat(chat).state.scene.at, `${CATACOMBS}.l1_s1`);
    const STEPS = { new: { name: 'the worn steps under the altar slab', kind: 'interior', parent: CATACOMBS } };
    for (const named of [true, false]) {
        const report = { scene: null, expected: { 1: { arrived: true, ...(named ? { at: STEPS } : {}) } }, deltas: [{ seq: 1, type: 'arrive', at: STEPS, evidence: 'He climbed the worn steps under the altar slab' }] };
        const t = await playTurn(chat, '*i go back up out of the catacombs*', 'Alaric turned back. He climbed the worn steps under the altar slab and stood in the grey light at the top, the catacombs behind him.',
            { plan: [PLAN([{ seq: 1, type: 'go', to: CATACOMBS, quote: 'i go back up out of the catacombs' }])], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        // Arch-P5 (category B): the receipt repair call (extract_repair) – arrival evidence removed; its scripted answer dropped
        // Arch-P5 (category C): his way back out ends at the gate by default arrival (§13.4.4), whether the receipt names the place
        // or not (was: l1_s1 where the receipt named no place)
        assert.equal(o.state.scene.at, CATACOMBS, named ? 'until E4a: refused, no part of the catacombs' : 'the receipt names no place: no binding');
        assert.ok(!Object.values(o.state.places).some((p) => /worn steps/i.test(p.name)));
        // Arch-P5 (category B): the gate_alias binding counter – the binding by the gate's names is removed
        hard(o, named ? { ...report, expected: { 1: { arrived: true } }, deltas: [{ ...report.deltas[0], at: CATACOMBS }] } : report);
    }
});

test('E4a approachOf (§3.1): on the planner path of Ruleset 2 the approach is only his local step (no auth.approach beside it); a campaign of Ruleset 1 keeps its approach of before, without authority – read alike: the standpoint where he stands; a told walk elsewhere refused in Ruleset 1, .286 booked as the end of his own step on the planner path (diagnosis); the correction of a way of his own (synthetic X)', async () => {
    // ADAPTED MOCK – Arch-P5 (category D): the old envelopes told the removed standpoint ({1: {standpoint}}), which converted
    // became an answer to a step the planner did not ask (a step within the place he is in is no way): refused as schema with the
    // emergency retry. In JSON Lines the counter's report is the explicit nothing, the walk to the mill its place line
    const counterOnly = JSON.stringify({ type: 'nothing' });
    const mill = JSON.stringify({ type: 'place', ref: 'the Drowned Mill', name: 'the Drowned Mill', kind: 'site', known: 'here', alaric_here: true });
    for (const ruleset of [2, 1]) for (const [report, prose] of [[counterOnly, 'He walked up to the counter. The clerk looked up.'], [mill, 'He walked up to the counter. The clerk shrugged him off, so he left and walked the long road out to the Drowned Mill.']]) {
        const chat = structuredClone(U22.slice(0, 7));
        chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.ruleset = ruleset;
        const t = await playTurn(chat, '*i walk up to the counter*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the counter' }, quote: 'i walk up to the counter' }])], extract: [EXTRACT(report)] });
        const o = await observe(t.chat, t.x);
        const auth = outcomeOf(t).auth, label = `Ruleset ${ruleset}, ${report === mill ? 'a walk to the mill' : 'the counter'}`;
        assert.deepEqual(t.asked, ruleset === 2 ? HALL_CALL : ONE_CALL, label);
        if (ruleset === 2) assert.equal(auth.approach, undefined, `${label}: until E4a the same step also as auth.approach`);
        // Arch-P5 (category B): Ruleset 2's local approach to the counter's standpoint (auth.local) – no longer recorded (Paket 3: a
        // way within the place he is in books nothing, standpoints removed); Ruleset 1's approach of before (auth.approach.focus
        // "the counter", a standpoint) – removed
        if (report === mill && ruleset === 2) {
            // .286: on the planner path his approach of the form of before is a step of his own – its end is where the story has him
            // (the walk to the mill); its limit is the diagnosis. Ruleset 1 keeps no authority for it (no_go, below)
            // Arch-P5 (category C): a way within the place he is in books nothing (§13.4.3) and the open authority's end of his step
            // is removed: the walk the story tells away from the counter is not his – he stays in the hall (was: at the Drowned Mill)
            assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall', label);
            // (the report gives the mill no parent: it is hung where he stood, as for any new place without one – Arch-Paket 2
            // (Fachplan §13.3.1): in the one settlement of the hall, so the end check's diagnosis is the area of his step,
            // no longer his limit inside the hall; the end check goes with Paket 3)
            // Arch-P5 (category C): the mill is the place the story told, not where he is (was: the parent of his place)
            assert.equal(Object.values(o.state.places).find((p) => p.name === 'the Drowned Mill')?.parent, 'loc.ashbridge', label);
            assert.deepEqual(rejectedRules(o), [], label);
            // Arch-P5 (category B): the .286 opened() diagnosis (c_open "area") removed
            hard(o, report);
            continue;
        }
        assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall', label);
        // Arch-P5 (category B): the refusals arrive:no_go / expected:standpoint_evidence, the correction text of his way and the
        // standpoint "walked up to the counter" (scene.focus) – arrival refusals, correction texts and standpoints removed
        hard(o, report);
    }
});
