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

test('A1a target: the den mouth is booked as the shown anchor\'s place with its slab, overhang and way in', async () => { // .284 red, E1 green
    const { o } = await den(1);
    const at = o.state.places[o.state.scene.at];
    assert.match(at.name, /den mouth/i);
    assert.equal(at.parent, HABITAT);
    assert.equal(at.realizes, DEN_SIGN);
    assert.deepEqual(rejectedRules(o).filter((r) => /^(?:arrive|time|feature|passage|thread):/.test(r)), []);
    assert.ok(Object.values(o.state.links || {}).some((l) => l.a === at.id || l.b === at.id), 'the way into the den is known');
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

test('A14/T3 protection: his search does not take him into another settlement (synthetic X)', async () => { // .284 red, E1 green
    // .284: a search (auth.roam) lets any told arrival through (B12)
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 20, evidence: 'The tracks ran' },
        { seq: 2, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' },
        { seq: 3, type: 'person.new', id: null, name: 'Gate-warden Hollis', role: 'gate warden', evidence: 'came out at the gate of Alderwatch' }] };
    const { o } = await search(report, 'The tracks ran back along the road. Alaric came out at the gate of Alderwatch, where Gate-warden Hollis waved him through.');
    assert.equal(o.state.scene.at, HABITAT, 'AK5: no voluntary change into another settlement by a search');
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
// The contract cases need the stage's new fields; their answers are written with the stage (Soll before the code).
test.todo('A1b contract: P reach + mark, X realizes/at – the den mouth; (i) interior only as parent → no den mouth; (ii) open interior → booked (E1/E3)');
test.todo('A1c follow-up: squeeze past the slab – attempt success → interior, failure → NOT DONE, no double time (E2)');
test.todo('A9 contract X: another description of the chapel with at = dungeon root → no second chapel (E2)');
test.todo('A12 two legs: handover at the origin, a sighting on the way, the merchant at the goal; leg 2 fails (E2)');
test('A13 the A1a turn with its anchor binding survives the save round trip; a compacted reply shows the same player line again', async () => {
    const { t, o } = await den(1);
    assertAK1(o);
    assert.ok(Object.values(o.state.places).some((p) => p.realizes === DEN_SIGN));
    // a reply whose display was compacted is drawn again from its record: the turn end gives the same line (§3.8, §4.9)
    const r = await search({ scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: 'loc.alderwatch', evidence: 'came out at the gate of Alderwatch' }] }, 'Alaric came out at the gate of Alderwatch.');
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

test('T2 the outside actually reached against an interior parent only (synthetic X)', async () => {
    const mouth = { new: { name: 'the den mouth', kind: 'site', parent: HABITAT } };
    // reached: the reply reports him at the mouth – it is booked as the sign's place, out in the open
    const at = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: mouth, open: true, evidence: 'The prints led him upslope' }] };
    const a = await den(1, { extract: [EXTRACT(at)] });
    assert.match(a.o.state.places[a.o.state.scene.at].name, /den mouth/);
    assert.equal(a.o.state.places[a.o.state.scene.at].realizes, DEN_SIGN);
    // parent only: the reply reports only the room inside, the mouth as its parent – no outside place is made up
    const inside = { scene: null, expected: { 1: { standpoint: null } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the den\'s inner chamber', kind: 'interior', parent: mouth } }, evidence: 'The prints led him upslope' }] };
    const b = await den(1, { extract: [EXTRACT(inside)] });
    assert.equal(b.o.state.scene.at, HABITAT);
    assert.ok(!Object.values(b.o.state.places).some((p) => /den mouth|inner chamber/.test(p.name)), 'neither the room nor its parent is made');
    hard(b.o, inside);
});
test.todo('T4 several goals and partial ways with and without arrive.step (E2)');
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
test.todo('T5 contract: the planner chooses anchor A (mark), the reply realizes anchor B → refused (E3)');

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
test.todo('T8 a building threshold: outside, then inside; the seller present only inside (E2)');
test.todo('T9 an obstacle and the entry in the same message (E2)');
// T10 (R1, P1, N2): from the bath, an active search for a merchant without a stated way out (synthetic X)
const LOOK = { seq: 1, type: 'activity', kind: 'search', what: 'a merchant to sell my loot to', minutes: null, until: null, quote: 'i look for a merchant to sell my loot to' };
const COPPER = { new: { name: 'The Copper Lantern', kind: 'site', parent: GLASSMERE } };
const LANTERN_PROSE = 'He asked the bath worker and followed her directions down Tanner\'s Row. He pushed open the door of the Copper Lantern and stepped inside. Behind the counter a merchant named Hesk looked up from his ledger.';
test('T10 (a) a generic new shop and its merchant introduced later in the reply: he is inside with the merchant (P1)', { todo: 'E2' }, async () => {
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: COPPER, open: false, evidence: 'He pushed open the door of the Copper Lantern and stepped inside' },
        { seq: 2, type: 'person.new', ref: 'Hesk', name: 'Hesk', role: 'merchant', desc: ['a lean man with an ink-stained ledger'], present: true, evidence: 'a merchant named Hesk looked up from his ledger' }] };
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], LANTERN_PROSE, report);
    assert.match(o.state.places[o.state.scene.at].name, /Copper Lantern/);
    assert.ok(o.state.scene.present.some((id) => /hesk/i.test(o.state.entities[id]?.name || '')), 'the merchant is there');
    hard(o, report);
});
test('T10 (b) a private house is no business: he is out in Glassmere, the turn end names the house (P1)', { todo: 'E2' }, async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 2, type: 'person.new', ref: 'the widow', name: null, role: 'old widow', desc: ['an old widow in grey'], present: true, evidence: 'an old widow in grey' }] };
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], 'He walked down the lane. He knocked and stepped into a narrow private house, where an old widow in grey stared at him.', report);
    assert.equal(o.state.scene.at, GLASSMERE);
    assert.ok(!o.state.scene.present.some((id) => /widow/i.test(o.state.entities[id]?.descriptors?.join(' ') || o.state.entities[id]?.name || '')));
    assert.ok(o.record.end.missed.some((m) => /private house/.test(m.name)));
    hard(o, report);
});
test('T10 (c) a question about a merchant is no step: an arrival the reply tells anyway is not his (planner gives no command)', async () => {
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door' }] };
    const { o } = await glassmere('*where can i find a merchant here?*', [], 'The worker pointed down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.equal(o.state.scene.at, BATH);
    hard(o, report);
});
test('T10 (d) a business of another trade than the one he looks for is booked (N2: any open business)', { todo: 'E2' }, async () => {
    const smith = { ...LOOK, what: 'a smith to sell my loot to', quote: 'i look for a smith to sell my loot to' };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: PHYSIKER, evidence: 'He pushed open the physiker\'s door and stepped inside' }] };
    const { o } = await glassmere('*i look for a smith to sell my loot to*', [smith], 'He walked down Tanner\'s Row. He pushed open the physiker\'s door and stepped inside.', report);
    assert.equal(o.state.scene.at, PHYSIKER);
    hard(o, report);
});
test.todo('T11 ambiguous multi-step assignment, P2 companions and time (E2)');
test.todo('A16 contract P: a walk, an arrival and the separation of presence (E3)');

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

test('E1 review: the place around him is no end of a local step – out of the guild hall into the town is refused and named', async () => {
    const report = { scene: null, expected: { 1: { standpoint: 'the door' } }, deltas: [
        { seq: 1, type: 'arrive', at: 'loc.ashbridge', evidence: 'stepped out onto the street' },
        { seq: 2, type: 'person.new', ref: 'the carter', name: null, role: 'carter', desc: ['a red-faced carter'], present: true, band: 'SHORT', evidence: 'a carter shouted at his mule by the well' }] };
    const prose = 'Alaric crossed the hall to the door and stepped out onto the street. Ashbridge bustled around him; a carter shouted at his mule by the well.';
    const t = await playTurn(U22.slice(0, 7), '*i walk to the door and look out at the street*', prose, { plan: [PLAN([{ seq: 1, type: 'go', to: { scene: 'the door' }, quote: 'i walk to the door and look out at the street' }])], extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
    assert.equal(o.state.scene.at, 'loc.ashbridge.guild_hall');
    assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [['loc.ashbridge', 'area']]);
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

test('E1 review: after a refused arrival the reply\'s global scene saves nothing – the wolves of the den are not with him (§5.3)', async () => {
    const before = foldChat(U25, 17).state;
    const report = archivedReport(U25[18], 0); // the archived answer: global scene = his own place
    report.deltas.find((d) => d.type === 'arrive').at = 'loc.alderwatch';
    const t = await playTurn(U25.slice(0, 17), U25[17], proseOf(U25[18], 0), { extract: [EXTRACT(report)] });
    const o = await observe(t.chat, t.x);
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
    assert.equal(w.state.scene.at, HABITAT);
    assert.equal(w.state.last.outcome.auth.local[0].mark, undefined);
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

test('E1 review: R4 counts no later arrival that could not end the step – the cave stands, its inner chamber is refused', async () => {
    const report = { scene: null, expected: { 1: { minutes: 20, done: true } }, deltas: [CAVE(HABITAT, 'a cave mouth under the ridge'),
        { seq: 3, type: 'arrive', at: { new: { name: 'the inner chamber', kind: 'interior', parent: { new: { name: 'a cave mouth under the ridge', kind: 'site', parent: HABITAT } } } }, evidence: 'went deeper into the inner chamber' }] };
    const { o } = await search(report, 'The tracks ran up the ridge. Alaric came to a shallow cave under the ridge and went deeper into the inner chamber.');
    assert.match(o.state.places[o.state.scene.at].name, /cave mouth/);
    assert.deepEqual(o.record.end.missed.map((m) => m.name), ['the inner chamber']);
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
    const t = await playTurn(U25.slice(0, 17), U25[17], 'The tracks ran back along the road. Alaric came out at the gate of Alderwatch.', { plan: [PLAN(SEARCH17())], extract: [EXTRACT(report)] });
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
        const plan = [PLAN([{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab' },
            { seq: 2, type: 'go', to: Object.keys(den1.o.state.places).find((id) => /interior/.test(id)), needs: 1, quote: 'into the den' }])];
        const t = await playTurn(den1.t.chat, '*i squeeze past the slab into the den*', 'He tried to squeeze past the slab.', { plan, extract: [EXTRACT({ scene: null, expected: {}, deltas: [] })] });
        const lines = t.chat[t.u].extra.avereth.events.find((e) => e.t === 'outcome.recorded').d.outcome.actions;
        assert.ok(lines.some((l) => /^1\. FAILS .*he does not get past it in this reply/.test(l)), lines.join(' | '));
        assert.ok(lines.some((l) => /^2\. NOT DONE .*which failed/.test(l)), lines.join(' | '));
    });
});
