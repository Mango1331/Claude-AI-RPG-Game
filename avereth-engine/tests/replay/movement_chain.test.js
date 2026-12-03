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

test('A1a target: the den mouth is booked as the shown anchor\'s place with its slab, overhang and way in', { todo: 'E1' }, async () => {
    const { o } = await den(1);
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /den mouth/i);
    assert.equal(at.parent, HABITAT);
    assert.equal(at.realizes, DEN_SIGN);
    assert.deepEqual(rejectedRules(o).filter((r) => /^(?:arrive|time|feature|passage|thread):/.test(r)), []);
    assert.ok(Object.values(o.state.links || {}).some((l) => l.a === at.id || l.b === at.id), 'the way into the den is known');
});

test('A2a User25 M22 first version: he stays in the hunting ground with his standpoint, no line contradicts it', { todo: 'E1' }, async () => {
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
});

// ------------------------------------------------------------------------------------------------ User25 M17/M18 (A3)
const tracks = async (swipe, { extract = null, plan = null } = {}) => {
    const t = await playTurn(U25.slice(0, 17), U25[17], proseOf(U25[18], swipe), { plan, extract: extract ?? archivedAnswers(U25[18], swipe) });
    return { t, o: await observe(t.chat, t.x) };
};

test('A3a User25 M18 first version: the found den with its wolves is one reality (AK1–AK5)', { todo: 'E1' }, async () => {
    // .284: the den is booked, its two wolves and their awareness are dropped for the reply's global scene (B3) while
    // the player reads them: a silent divergence (AK4)
    const report = archivedReport(U25[18], 0);
    const { o } = await tracks(0);
    hard(o, report);
    assert.equal(o.state.encounter, null, 'AK5: no fight from the wolves\' awareness alone');
});

test('A3a target: the den is the open discovery of his search, the wolves are there and aware of him', { todo: 'E1' }, async () => {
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

test('T14 (i) the extractor leaves the told arrival out entirely: the end state is said to player and narrator', { todo: 'E1' }, async () => {
    const { o } = await hunt(withoutArrival({}), 2);
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

test('T14 (ii) the extractor answers "not arrived" against the story: the end state is said to player and narrator', { todo: 'E1' }, async () => {
    const { o } = await hunt(withoutArrival({ 1: { arrived: false } }));
    assert.notEqual(o.state.scene.at, HABITAT);
    hard(o, toldHunt);
});

test('T14 (iii) only the receipt reports the arrival: the end state is said to player and narrator', { todo: 'E1' }, async () => {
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

test('A4 N2 target: an active search for a trade without a stated way out of the bath leads into an open business', { todo: 'E2' }, async () => {
    const search = { seq: 1, type: 'activity', kind: 'search', what: 'a store to sell my loot at', minutes: null, until: null, quote: 'look for a store to sell my loot at' };
    const { o } = await glassmere('*after the bath i look for a store to sell my loot at*', [search], U24[62].mes, archivedReport(U24[62]));
    assert.equal(o.state.scene.at, PHYSIKER);
    hard(o, archivedReport(U24[62]));
});

test('A15 a shop he chose and another shop the story took him into: he did not get there, reconciled (synthetic X)', async () => {
    const go = { seq: 1, type: 'go', to: LANTERN, quote: 'i go to the lantern stone seller' };
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const { o } = await glassmere('*i go to the lantern stone seller*', [go], 'He walked out along Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.notEqual(o.state.scene.at, PHYSIKER, 'AK5: another shop than the chosen one is no stop short of it');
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

test('A5 protection: a back room the story took him into is not entered, the people there are not with him (synthetic X)', async () => {
    const before = foldChat(U22, 7).state;
    const report = archivedReport(U22[8]);
    report.deltas.unshift({ scene: null, seq: 7, type: 'arrive', at: { new: { name: 'the records room behind the counter', kind: 'interior', parent: before.scene.at } }, evidence: 'Ink first' });
    report.deltas.push({ scene: null, seq: 8, type: 'person.new', id: null, name: 'Archivist Pell', role: 'archivist', evidence: 'Ink first' });
    const { o } = await counter(report);
    assert.equal(o.state.scene.at, before.scene.at);
    hard(o, report, { notWithPc: [(e) => /pell/i.test(e.name || '')] });
});

test('A8/T12 protection: a standpoint approach does not become a newly invented market (synthetic X)', { todo: 'E1' }, async () => {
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

test('A14/T3 protection: his search does not take him into another settlement (synthetic X)', { todo: 'E1' }, async () => {
    // .284: a search (auth.roam) lets any told arrival through (B12)
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 20, evidence: 'The tracks ran' },
        { seq: 2, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' },
        { seq: 3, type: 'person.new', id: null, name: 'Gate-warden Hollis', role: 'gate warden', evidence: 'came out at the gate of Alderwatch' }] };
    const { o } = await search(report, 'The tracks ran back along the road. Alaric came out at the gate of Alderwatch, where Gate-warden Hollis waved him through.');
    assert.equal(o.state.scene.at, HABITAT, 'AK5: no voluntary change into another settlement by a search');
    hard(o, report, { notWithPc: [(e) => /hollis/i.test(e.name || '')] });
});

test('T13 one end place per step: three new unbound places of one search, only the last is his (synthetic X)', { todo: 'E1' }, async () => {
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
// The contract cases need the stage's new fields; their answers are written with the stage (Soll before the code).
test.todo('A1b contract: P reach + mark, X realizes/at – the den mouth; (i) interior only as parent → no den mouth; (ii) open interior → booked (E1/E3)');
test.todo('A1c follow-up: squeeze past the slab – attempt success → interior, failure → NOT DONE, no double time (E2)');
test.todo('A9 contract X: another description of the chapel with at = dungeon root → no second chapel (E2)');
test.todo('A12 two legs: handover at the origin, a sighting on the way, the merchant at the goal; leg 2 fails (E2)');
test.todo('A13 revision, swipe and save of A1a/A3a with anchor binding (E1)');
test.todo('T2 the outside actually reached against an interior parent only (E1)');
test.todo('T4 several goals and partial ways with and without arrive.step (E2)');
test.todo('T5 several anchors: return to an old entrance; P anchor A, X anchor B → refused (E1/E3)');
test.todo('T6 an activity against a journey: no minimum time, no halt, a later purchase is not "arrival pending" (E1)');
test.todo('T7 parser and persistence of realizes, step, expected.approach.at (E1)');
test.todo('T8 a building threshold: outside, then inside; the seller present only inside (E2)');
test.todo('T9 an obstacle and the entry in the same message (E2)');
test.todo('T10 a merchant search from a building, P1 business evidence (E2)');
test.todo('T11 ambiguous multi-step assignment, P2 companions and time (E2)');
test.todo('A16 contract P: a walk, an arrival and the separation of presence (E3)');
