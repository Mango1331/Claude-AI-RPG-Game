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

test('A9 original M18: the chapel by its gate names stays the fallback until E4a and is counted (moves.gate_alias)', async () => {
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
test('T10 (b) a private house is no business: he is out in Glassmere, the turn end names the house (P1)', async () => {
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

test('T4 protection: a step behind a barred threshold and its creature are not booked; nothing of the inside is with him (synthetic X)', async () => {
    const first = await den(1);
    const IN = `${first.o.state.scene.at}.wolf_den_interior`;
    const CUB = { seq: 3, type: 'creature.new', ref: 'the cub', name: null, species: 'wolf', anchor: 'wolf', desc: ['a half-grown cub'], count: 1, present: true, band: 'SHORT', evidence: 'A half-grown cub cowered at the back' };
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: IN, evidence: 'squeezed past the slab into the dark of the den' },
        { seq: 2, type: 'arrive', at: { new: { name: 'the inner chamber', kind: 'interior', parent: IN } }, evidence: 'crawled on into the inner chamber' }, CUB] };
    const before = first.o.state;
    const { o } = await ways(first.t.chat, '*i go into the den and on into its inner chamber*', 'He squeezed past the slab into the dark of the den and crawled on into the inner chamber. A half-grown cub cowered at the back.',
        [{ seq: 1, type: 'go', to: IN, quote: 'i go into the den' }, { seq: 2, type: 'go', to: { new: 'the inner chamber' }, quote: 'on into its inner chamber' }], report);
    assert.equal(o.state.scene.at, first.o.state.scene.at, 'at the den mouth: the slab bars the way in');
    assert.equal(o.state.features['feat.1'].status, 'active');
    assert.deepEqual(o.record.end.missed.map((m) => m.cls), ['blocked', 'blocked']);
    assert.ok(!Object.values(o.state.places).some((p) => /inner chamber/.test(p.name)));
    hard(o, report, { notWithPc: [newCreatures(before)] });
});

test('T9/A1c an obstacle and the entry in one message: past the slab → inside; failed → NOT DONE, no arrival, no double time (synthetic X)', async () => {
    const first = await den(1);
    const MOUTH = first.o.state.scene.at, IN = `${MOUTH}.wolf_den_interior`;
    const scores = content.rules.checks.difficulty_scores; const was = { ...scores };
    const CUB = { seq: 3, type: 'creature.new', ref: 'the cub', name: null, species: 'wolf', anchor: 'wolf', desc: ['a half-grown cub'], count: 1, present: true, band: 'SHORT', evidence: 'A half-grown cub cowered at the back' };
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'time', minutes: 2, evidence: 'He squeezed past the slab' }, { seq: 2, type: 'arrive', at: IN, evidence: 'squeezed past the slab into the dark of the den' }, CUB] };
    const cmds = [{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab' }, { seq: 2, type: 'go', to: IN, needs: 1, quote: 'into the den' }];
    const prose = 'He squeezed past the slab into the dark of the den. A half-grown cub cowered at the back.';
    try {
        scores.moderate = -2; // sure to succeed
        const ok = await ways(first.t.chat, '*i squeeze past the slab into the den*', prose, cmds, report);
        assert.equal(ok.o.state.scene.at, IN);
        assert.equal(ok.o.state.features['feat.1'].status, 'passed');
        assert.equal(ok.o.state.clock.minute - first.o.state.clock.minute, 15, 'the told minutes within the way\'s standard, once');
        hard(ok.o, report);
        scores.moderate = 1e9; // sure to fail
        const no = await ways(first.t.chat, '*i squeeze past the slab into the den*', prose, cmds, report);
        assert.equal(no.o.state.scene.at, MOUTH);
        assert.ok(outcomeOf(no.t).actions.some((l) => /^2\. NOT DONE .*which failed/.test(l)));
        assert.deepEqual(outcomeOf(no.t).auth.gos, []);
        assert.deepEqual(no.o.record.end.missed.map((m) => [m.to, m.cls]), [[IN, 'blocked']]);
        assert.ok(no.o.card.some((i) => /^Nicht angekommen: wolf den interior \(versperrt\)/.test(i.text)));
        assert.equal(no.o.state.clock.minute - first.o.state.clock.minute, 2);
        hard(no.o, report, { notWithPc: [newCreatures(first.o.state)] });
    } finally { Object.assign(scores, was); }
});

test('T8 a building threshold: out in the street, then inside – the seller only inside; only up to the door books no inside (synthetic X)', async () => {
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [
        { seq: 1, type: 'arrive', at: { new: { name: "Tanner's Row", kind: 'site', parent: GLASSMERE } }, open: true, evidence: "Tanner's Row announced itself before any sign did" },
        { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" },
        { seq: 4, type: 'person.new', ref: 'the physiker', name: null, role: 'merchant', desc: ['lean man in spectacles'], present: true, evidence: 'a lean man in spectacles looked up' }] };
    const prose = "Tanner's Row announced itself before any sign did. He pushed open the physiker's door and stepped inside, and a lean man in spectacles looked up.";
    const { o } = await ways(pre24(), "*i go to the physiker's shop*", prose, [{ seq: 1, type: 'go', to: PHYSIKER, quote: "i go to the physiker's shop" }], report);
    assert.equal(o.state.scene.at, PHYSIKER);
    assert.deepEqual((o.record.events || []).filter((e) => e.t === 'scene.moved' && e.d.at).map((e) => e.d.at), ['loc.glassmere.tanners_row', PHYSIKER]);
    hard(o, report);
    // only to the door (an approach from the bath): the shop is beyond its area, its seller not with him
    const door = { scene: null, expected: { 1: { standpoint: "at the physiker's door" } }, deltas: [report.deltas[1], report.deltas[2]] };
    const d = await ways(pre24(), "*i walk only up to the physiker's door*", "He pushed open the physiker's door and stepped inside, and a lean man in spectacles looked up.",
        [{ seq: 1, type: 'go', to: { scene: "the physiker's door" }, quote: "i walk only up to the physiker's door" }], door);
    assert.equal(d.o.state.scene.at, BATH);
    assert.ok(!d.o.state.scene.present.some((id) => /spectacles/.test((d.o.state.entities[id]?.descriptors || []).join(' '))));
    hard(d.o, door);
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

test('A12 two legs: what happened at the origin and on the way stands; leg 2 into another shop fails, its people are not with him (synthetic X)', async () => {
    const cmds = [{ seq: 1, type: 'go', to: PHYSIKER, quote: 'walk to the physiker' }, { seq: 2, type: 'go', to: LANTERN, quote: 'then on to the lantern-stone seller' }];
    const prose = "He left the bath. A lamplighter on a ladder across the lane watched him pass. He stopped at the physiker's shop on Tanner's Row and stepped inside, then went on and ducked into the smithy on the square, where a broad smith showed him a lamp-stone on the anvil.";
    const report = { scene: null, expected: { 1: { arrived: true }, 2: { arrived: true } }, deltas: [
        { seq: 1, type: 'time', during: 'travel', minutes: 10, evidence: 'watched him pass' },
        { seq: 3, type: 'arrive', at: PHYSIKER, evidence: "He stopped at the physiker's shop on Tanner's Row and stepped inside" },
        { seq: 4, type: 'arrive', at: { new: { name: 'the smithy on the square', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'ducked into the smithy on the square' },
        { seq: 5, type: 'person.new', ref: 'the smith', name: null, role: 'smith', desc: ['a broad smith'], present: true, evidence: 'a broad smith showed him a lamp-stone' }] };
    const { o } = await ways(pre24(), '*i walk to the physiker, then on to the lantern-stone seller*', prose, cmds, report);
    assert.equal(o.state.scene.at, PHYSIKER, 'leg 1 stands');
    assert.deepEqual(timeOf(o), ['10:travel', '5:travel']);
    assert.ok(!Object.values(o.state.places).some((p) => /smithy/.test(p.name)), 'leg 2 made no place');
    assert.deepEqual(o.record.end.missed.map((m) => m.name), ['the smithy on the square', "lantern-stone seller's shop"]);
    hard(o, report);
});

test('V6 a way the reply takes past a barred threshold is cut short at it: he is at the den mouth, not back where he was (synthetic X)', async () => {
    const first = await den(1);
    const MOUTH = first.o.state.scene.at, IN = `${MOUTH}.wolf_den_interior`;
    const down = await ways(first.t.chat, '*i climb back down to the road*', 'He climbed back down to the road.', [{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back down' }] });
    assert.equal(down.o.state.scene.at, HABITAT);
    const report = { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: IN, evidence: 'squeezed toward the dark of the den' }] };
    const prose = 'He climbed up to the den mouth and squeezed toward the dark of the den.';
    const go = await ways(down.t.chat, '*i go into the den*', prose, [{ seq: 1, type: 'go', to: IN, quote: 'i go into the den' }], report);
    assert.equal(go.o.state.scene.at, MOUTH);
    assert.ok((go.o.record.corrections || []).some((l) => /^Alaric is at wolf den mouth in the hillside: .*he did not go in\.$/.test(l)));
    assert.deepEqual(go.o.record.end.missed.map((m) => [m.to, m.cls]), [[IN, 'blocked']]);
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

test('E2 review: behind a V6 cut what the reply told inside falls – the barred threshold and the door he went up to (§3.5/4, §5.3)', async () => {
    const first = await den(1);
    const MOUTH = first.o.state.scene.at, IN = `${MOUTH}.wolf_den_interior`;
    const down = await backDown(first);
    const prose = 'He climbed up to the den mouth and squeezed past the slab into the dark of the den. A half-grown cub cowered at the back, and a ragged hermit with a lantern sat by the wall.';
    for (const [player, cmd, expected] of [
        ['*i go into the den*', { seq: 1, type: 'go', to: IN, quote: 'i go into the den' }, {}],
        ['*i walk up to the den mouth*', { seq: 1, type: 'go', to: { scene: 'the wolf den mouth' }, quote: 'i walk up to the den mouth' }, { 1: { standpoint: null } }]]) {
        const report = { scene: null, expected, deltas: [{ seq: 1, type: 'arrive', at: IN, evidence: 'squeezed past the slab into the dark of the den' }, CUB2(2), HERMIT(3)] };
        const { o } = await ways(down.t.chat, player, prose, [cmd], report);
        assert.equal(o.state.scene.at, MOUTH, player);
        assert.deepEqual(o.state.scene.present, ['pc'], player);
        assert.deepEqual(o.record.end.dropped, { 'creature.new': 1, 'person.new': 1 }, player);
        hard(o, report, { notWithPc: [bornHere(down.o.state)] });
    }
});

test('E2 review: a trade search cut back to the town keeps nobody of the house he did not enter; P1 reads the role, never the looks (T10 b)', async () => {
    const house = { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } };
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: house, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 2, type: 'person.new', ref: 'Marra', name: 'Marra', role: 'old widow', desc: ['an old widow in a grey cloak'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'an old widow named Marra stared at him' }] };
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], 'He walked down the lane. He knocked and stepped into a narrow private house, where an old widow named Marra stared at him.', report);
    assert.equal(o.state.scene.at, GLASSMERE, 'her grey cloak is no trade');
    assert.deepEqual(o.state.scene.present, ['pc']);
    assert.deepEqual(o.record.end.dropped, { 'person.new': 1 });
    assert.ok(o.record.corrections.some((l) => l.startsWith('Alaric is out in Glassmere, not inside a narrow private house: ')), o.record.corrections.join(' | '));
    assert.deepEqual(o.corrections.filter((l) => /Alaric is out in/.test(l)), [], 'the WHERE bridge says it; CORRECTIONS does not repeat it');
    hard(o, report);
});

test('E2 review: a known merchant the reply has at a new shop makes it a business (P1: enter); a known non-trader does not', async () => {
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
    assert.equal(ob.state.scene.at, GLASSMERE);
    assert.deepEqual(ob.record.end.missed.map((m) => m.name), ['Odds and Ends']);
    hard(ob, report('npc.tam'));
});

test('E2 review: every arrival of the trade walk is one of its ends – from the business it ended in, a private house is refused (§4.3 d)', async () => {
    const report = { scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [
        { seq: 1, type: 'arrive', at: PHYSIKER, evidence: "He pushed open the physiker's door and stepped inside" },
        { seq: 2, type: 'arrive', at: { new: { name: 'a narrow private house', kind: 'site', parent: GLASSMERE } }, open: false, evidence: 'He knocked and stepped into a narrow private house' },
        { seq: 3, type: 'person.new', ref: 'Old Mag', name: 'Old Mag', role: 'old woman', desc: ['a bent old woman'], present: true, relevant: true, threat: false, armed: null, band: 'SHORT', evidence: 'Old Mag stared at him' }] };
    const prose = "He pushed open the physiker's door and stepped inside. Then he went next door. He knocked and stepped into a narrow private house, where Old Mag stared at him.";
    const { o } = await glassmere('*i look for a merchant to sell my loot to*', [LOOK], prose, report);
    assert.equal(o.state.scene.at, PHYSIKER);
    assert.ok(!o.state.scene.present.some((id) => /mag/i.test(o.state.entities[id]?.name || '')));
    assert.deepEqual(o.record.end.missed.map((m) => m.name), ['a narrow private house']);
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

test('E2 review: his local trade search ends on a new open square by the reply\'s open mark (§3.6); a closed shop is barred (endClass)', async () => {
    const out = await outInGlassmere();
    assert.equal(out.o.state.scene.at, GLASSMERE);
    const knot = (open) => ({ scene: null, expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the Knot', kind: 'site', parent: GLASSMERE } }, open, evidence: 'He came out on the Knot, where five lanes met' }] });
    const prose = 'He came out on the Knot, where five lanes met, and looked at the shop signs.';
    const a = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(true));
    assert.match(a.t.prep.context.text, /TRAVEL THIS TURN — his search from Glassmere \(step 1\) may end where its SEARCHES or FINDS line under PLAYER ACTIONS says/);
    assert.equal(a.o.state.places[a.o.state.scene.at]?.name, 'the Knot');
    hard(a.o, knot(true));
    const b = await ways(out.t.chat, '*i look for a merchant to sell my loot to*', prose, [LOOK], knot(null));
    assert.equal(b.o.state.scene.at, GLASSMERE, 'without the mark a site of the town is a building, and one that is no business is no end');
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

test('E2 review: an active obstacle on the threshold bars his way out as well – inside the den the slab holds him (B16)', async () => {
    const first = await den(1);
    const MOUTH = first.o.state.scene.at, IN = `${MOUTH}.wolf_den_interior`;
    const fell = await ways(first.t.chat, '*i lean in to look into the den*', 'He leaned in to look. The worn earth of the path crumbled under his boot, and Alaric slid feet first down into the wolf den interior, landing hard on old bones.', [],
        { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: IN, forced_by: 'the path crumbled under his boot', evidence: 'Alaric slid feet first down into the wolf den interior' }] });
    assert.equal(fell.o.state.scene.at, IN);
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: MOUTH, evidence: 'He crawled back out to the den mouth' }] };
    const { o } = await ways(fell.t.chat, '*i crawl back out to the den mouth*', 'He crawled back out to the den mouth and stood in the daylight again.', [{ seq: 1, type: 'go', to: MOUTH, quote: 'i crawl back out to the den mouth' }], report);
    assert.equal(o.state.scene.at, IN);
    assert.equal(o.state.features['feat.1'].status, 'active');
    assert.deepEqual(o.record.end.missed.map((m) => [m.to, m.cls]), [[MOUTH, 'blocked']]);
    hard(o, report);
});

test('E2 review: a blocked inner passage bars only the room behind it – from the road the side niche of the den is reached (§3.5)', async () => {
    const first = await den(1);
    const IN = `${first.o.state.scene.at}.wolf_den_interior`;
    const scores = content.rules.checks.difficulty_scores; const was = { ...scores };
    let inside;
    try {
        scores.moderate = -2; // sure to get past the slab
        inside = await ways(first.t.chat, '*i squeeze past the slab into the den*', 'He squeezed past the slab into the dark of the den.',
            [{ seq: 1, type: 'attempt', aim: 'pass', feature: 'feat.1', quote: 'squeeze past the slab' }, { seq: 2, type: 'go', to: IN, needs: 1, quote: 'into the den' }],
            { scene: null, expected: {}, deltas: [{ seq: 1, type: 'arrive', at: IN, evidence: 'squeezed past the slab into the dark of the den' }] });
    } finally { Object.assign(scores, was); }
    const rock = await ways(inside.t.chat, '*i look around the den*', 'The den ran back into the hill. At the back a rockfall choked the low passage into an inner chamber.', [], { scene: null, expected: {}, deltas: [
        { seq: 1, type: 'feature', feature: 'rockfall', name: 'rockfall choking the inner passage', kind: 'obstacle', hidden: false, status: null, trigger: null, on: null, stat: 'STR', difficulty: 'hard', harm: null, evidence: 'a rockfall choked the low passage' },
        { seq: 2, type: 'passage', from: null, to: { new: { name: 'the inner chamber', kind: 'interior', parent: null } }, name: 'low passage', hidden: false, one_way: null, dir: null, feature: 'rockfall', evidence: 'the low passage into an inner chamber' }] });
    const niche = await ways(rock.t.chat, '*i crawl into the side niche*', 'He crawled into a side niche of the den, a dry hollow in the rock.', [{ seq: 1, type: 'go', to: { new: 'the side niche' }, quote: 'i crawl into the side niche' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: { new: { name: 'the side niche', kind: 'interior', parent: IN } }, evidence: 'He crawled into a side niche of the den' }] });
    const NICHE = niche.o.state.scene.at;
    const road = await ways(niche.t.chat, '*i climb back down to the road*', 'He climbed back out of the den and down to the road.', [{ seq: 1, type: 'go', to: HABITAT, quote: 'i climb back down to the road' }],
        { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: HABITAT, evidence: 'He climbed back out of the den and down to the road' }] });
    assert.ok(Object.values(road.o.state.links).some((l) => /inner_chamber/.test(l.b) && road.o.state.features[l.feature]?.status === 'active'), 'the inner passage is blocked');
    const report = { scene: null, expected: { 1: { arrived: true } }, deltas: [{ seq: 1, type: 'arrive', at: NICHE, evidence: 'crawled into the side niche' }] };
    const { o } = await ways(road.t.chat, '*crawl into the side niche of the den*', 'He climbed up to the den, squeezed past the slab and crawled into the side niche.', [{ seq: 1, type: 'go', to: NICHE, quote: 'crawl into the side niche of the den' }], report);
    assert.equal(o.state.scene.at, NICHE);
    hard(o, report);
});
