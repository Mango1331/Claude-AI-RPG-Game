// .287 Paket A (main: recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md; User26, testrun_10b/user-20261207-020724-286;
// QUEST-06): the Guild board of the day is posted before the story tells his arrival, honest to the narrator, read
// without a second generation.
//   A1 (GPT-U26-01–04) the board of the hall this turn's authorized way leads to (outcome.auth.gos, free text, HUD and
//      #go alike) is generated before the narrator when today's is not posted yet and the way cannot pass midnight
//      (runtime.js arrivalBoard): world stock only (no board.shown, its places unknown, no notice in his knowledge); the
//      narrator learns that it is there, how many and of which kinds (context.js boardState), never a title, client,
//      goal or reward; a failed generation is "not confirmed", never an empty board; reading it later shows the
//      notices already posted (no second call) as known to him now, not as put up while he reads (commands.js READS).
//   A2 (User24, User26 M11) a habitat's copies of the hunting site and an empty or repeated species_id are dropped before
//      the schema check; a real error still refuses the listing.
//   A3 (V3) a counted board is not asked for task and end state (the engine writes them): the same quests.
//   A4 (V2) an edited message reads its board's recorded answers again where the request is the very same; swipe and
//      regenerate keep the record, also of a failed arrival board (the reading asks again).
// "until d847e975" marks a case red on the development head before .287.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import { content, playTurn, archivedAnswers, bare, scripted } from '../helpers/movement_chain.js';
import { campaign, say, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, rec } from '../../src/host.js';
import { prepareGenerationAsync, onEditedV4, arrivalBoard, boardFor, generateBoard } from '../../src/v4/runtime.js';
import { boardRequest, parseBoard } from '../../src/v4/guild.js';
import { today, boardKey } from '../../src/v4/domain.js';

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U24B = JSON.parse(fs.readFileSync(new URL('./fixtures/user24_283_board_answers.json', import.meta.url), 'utf8'));
const answer = (k) => F.answers[k].content;
const json = (text) => JSON.parse(text.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ''));
const BOARD = { purpose: 'board', content: answer(15) }; // U26 M11's first board answer (at .286 refused, repaired by 16)
const QUIET = { open: false };
const HALL = 'loc.alderwatch.guild_hall';
const VERGE = 'loc.alderwatch.verge';
const kinds = (r) => (r?.events || []).map((e) => e.t);
const titles = (r) => (r?.events || []).filter((e) => e.t === 'quest.created').map((e) => e.d.quest.title);
const boardLine = (text) => (text.match(/^- (?:TODAY'S )?\w+ BOARD at .*$/m) || [null])[0];
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_cp: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_cp: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });

async function quiet(fn) { const was = content.rules.pulse.force; content.rules.pulse.force = QUIET; try { return await fn(); } finally { content.rules.pulse.force = was; } }
/** A fresh campaign on the verge outside Alderwatch; every board answer the five notices below. */
async function verge() {
    const g = await campaign(content);
    g.listings = [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR];
    const ask = g.llm;
    g.log = [];
    g.llm = async (req) => { g.log.push(req.purpose); return ask(req); };
    return g;
}
/** The model calls of one step, by purpose. */
async function only(g, purposes, fn) {
    const n = g.log.length;
    const r = await fn();
    assert.deepEqual(g.log.slice(n), purposes, `model calls of this step: ${g.log.slice(n).join(', ') || 'none'}`);
    return r;
}
const goHall = (g, text = '*I walk to the Guild hall*') => say(g, text, GO(HALL, text.replace(/\*/g, '')));
const arrive = (g, prose = 'He walks into the Guild hall.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const readBoard = (g, text = '*I read the board*') => say(g, text, { type: 'board.read', rank: null, quote: text.replace(/\*/g, '') });

// ------------------------------------------------------------------------------------------------ A1, A2 as played
test('A1/A2 as played (U26 M5–M13): the HUD journey posts the board before the story, unread and honest to the narrator; the reading shows it without a second generation (until d847e975)', async () => {
    // M5 "Reise: Adventurers' Guild hall, Ashbridge": one generator call (A2: the first answer, refused at .286 for its
    // habitat copies, is valid), before the narrator
    const t5 = await playTurn(F.chat.slice(0, 5), F.chat[5], F.chat[6], { plan: [BOARD] });
    assert.deepEqual(t5.asked.plan, ['board'], 'until d847e975: no board on the way (and at .286 a repair call for the habitat copies)');
    const r5 = rec(t5.chat[5]);
    assert.equal(r5.board.arrival, true);
    assert.equal(titles(r5).length, 5);
    assert.ok(kinds(r5).includes('board.refreshed') && !kinds(r5).includes('board.shown'), 'world stock, not his reading');
    assert.ok(kinds(r5).indexOf('board.refreshed') < kinds(r5).indexOf('outcome.recorded'));
    let s = foldChat(t5.chat).state;
    assert.equal(s.scene.at, 'loc.ashbridge.guild_hall');
    assert.ok(Object.values(s.quests).every((q) => q.status === 'listed' && !q.shown), 'nobody has read them');
    assert.deepEqual(Object.values(s.places).filter((p) => p.by === 'guild').map((p) => p.known), ['unknown', 'unknown'], 'ENT-351: its hunting grounds stay unknown');
    // the narrator of the arrival knows the board is there, how many and which kinds, nothing of their content
    const told = t5.prep.context.text;
    assert.equal(boardLine(told), "- TODAY'S Novice BOARD at Adventurers' Guild hall, Ashbridge: 5 notices posted today (3 hunts, 1 Dungeon clearance, 1 other job); Alaric has read none of them yet. What an unread notice says is unknown to him until an engine READS line shows it: the board carries them, never empty, thin or picked over; name, word or invent no notice, title, client, goal or reward.");
    for (const q of Object.values(s.quests)) assert.ok(!told.includes(q.title), `no title before the reading: ${q.title}`);
    // M7, M9 registration at the desk: no generation; the narrator still knows the board is full (until d847e975: nothing)
    const t7 = await playTurn(t5.chat, F.chat[7], F.chat[8]);
    assert.match(boardLine(t7.prep.context.text) || '', /5 notices posted today .*read none of them yet/);
    const t9 = await playTurn(t7.chat, F.chat[9], F.chat[10]);
    assert.deepEqual([t7.asked.plan, t9.asked.plan], [['plan'], ['plan']]);
    assert.equal(foldChat(t9.chat).state.guild.membership.rank, 'Novice', 'registration keeps the board of his rank');
    // M11 "*i go look a the questbaord*": no generator call (until d847e975: board, board_repair – 167 s), the notices known now
    const t11 = await playTurn(t9.chat, F.chat[11], F.chat[12], { plan: archivedAnswers(F.chat[11]) });
    assert.deepEqual(t11.asked.plan, ['plan'], 'the board of the day is not generated again');
    const r11 = rec(t11.chat[11]);
    assert.equal(r11.board, undefined);
    assert.ok(kinds(r11).includes('board.shown') && !kinds(r11).includes('quest.created'));
    const reads = r11.events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions.join('\n');
    assert.match(reads, /these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads/);
    assert.doesNotMatch(reads, /become canonical|JUST become available/, 'GPT-U26-03');
    s = foldChat(t11.chat).state;
    assert.ok(Object.values(s.quests).every((q) => q.shown));
    assert.deepEqual(Object.values(s.places).filter((p) => p.by === 'guild').map((p) => p.known), ['reported', 'reported'], 'his reading makes its places known');
    // M13 the HUD acceptance of the serpent hunt, as played
    const t13 = await playTurn(t11.chat, F.chat[13], F.chat[14], { plan: [] });
    s = foldChat(t13.chat).state;
    assert.equal(s.quests['quest.thin_the_ditch_serpents_by_the_verge'].status, 'active');
    // save and reload
    assert.deepEqual(foldChat(JSON.parse(JSON.stringify(t13.chat))).state, s);
});

test('A2: habitat copies of the hunting site and an empty or repeated species_id are dropped; another site, species id or field still refuses (U26 M11, until d847e975)', async () => {
    const s = foldChat(F.chat, 5).state;
    const need = arrivalBoard(s, content, { auth: { gos: [{ seq: 1, to: 'loc.ashbridge.guild_hall', hall: true }], timeCap: 120 } });
    assert.ok(need);
    const original = json(answer(15));
    const habitats = original.listings.map((l) => l.habitat).filter(Boolean);
    assert.ok(habitats.some((h) => 'where' in h || 'species_id' in h), 'the archived answer carries the copies');
    const parsed = parseBoard(answer(15), content, need, s);
    assert.deepEqual(parsed.errors || [], [], 'until d847e975: the whole answer refused for habitat.where/species_id');
    assert.equal(parsed.listings.length, 4);
    assert.deepEqual(parsed.refused.map((x) => x.why), ['introductory habitat needs a weak ordinary level-1 individual (max HP 35, ATK 10)'], 'its real error is still found (the fallback hunt takes its place)');
    const change = (fn) => { const a = structuredClone(original); fn(a.listings.find((l) => l.habitat && 'where' in l.habitat).habitat, a); return JSON.stringify(a); };
    const refused = (text) => parseBoard(text, content, need, s);
    assert.equal(refused(change((h) => { h.where = 'the far side of the river'; })).listings, null, 'another site is no copy');
    assert.equal(refused(change((h) => { h.species_id = 'mon.something_else'; })).listings, null, 'another species id is no copy');
    assert.equal(refused(change((h) => { h.colour = 'grey'; })).listings, null, 'any other field still refuses');
});

test('A2 (User24 M11): the board answer refused for real errors still gets its one repair, now for those errors, and books as before (until d847e975: the repair named only the habitat copies)', async () => {
    const chat = U24.slice(0, 12).map((m, i) => (i === 11 ? bare(m) : m));
    const p = scripted([...archivedAnswers(U24[11]).filter((a) => a.purpose === 'plan'), ...U24B.answers]);
    const asked = [];
    const llm = async (req) => { asked.push(req); return p.llm(req); };
    await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm });
    assert.deepEqual(asked.map((r) => r.purpose), ['plan', 'board', 'board']);
    const why = String(asked[2].messages.at(-1).content);
    assert.match(why, /introductory habitat needs a weak ordinary level-1 individual/);
    assert.match(why, /habitat level window must be 1-1, 1-3, 4-7, 8-11 or 12-14/);
    assert.doesNotMatch(why, /additional propert|species_id|habitat\.where/i);
    assert.deepEqual(titles(rec(chat[11])), titles(rec(U24[11])), 'the same four notices as played');
});

// ------------------------------------------------------------------------------------------------ A3
test('A3: a counted board is not asked for task and end state; an answer without them books the same quests (V3)', async () => {
    const s = foldChat(F.chat, 5).state;
    const need = arrivalBoard(s, content, { auth: { gos: [{ seq: 1, to: 'loc.ashbridge.guild_hall', hall: true }], timeCap: 120 } });
    const req = boardRequest(s, content, need).messages.map((m) => m.content).join('\n');
    assert.match(req, /- The engine writes the task and end state of each listing in "listings" and of the fallback hunt from its objectives: write neither there/);
    assert.match(req, /- The variable contract keeps its own task and desired_end_state \(its shape below\)\./);
    assert.match(req, /\{"listings": \[\{"title": "\.\.\.", "client": "\.\.\.", "rank": "\.\.\.", "level": 1, "qtype": "\.\.\.", "payout_cp": 0, "objectives": \[\.\.\.\]/, 'until d847e975: task and desired_end_state asked of every listing');
    assert.doesNotMatch(req, /desired_end_state is the single semantic completion gate/);
    assert.match(req, /"variable": \{"family": .*"task": "\.\.\.", "desired_end_state": "\.\.\."/, 'the variable contract keeps its own');
    // the archived answer with and without the listings' task and end state: the same quests
    const lean = json(answer(15));
    for (const l of [...lean.listings, lean.fallback_hunt].filter(Boolean)) { delete l.task; delete l.desired_end_state; }
    const play = async (text) => rec((await playTurn(F.chat.slice(0, 5), F.chat[5], F.chat[6], { plan: [{ purpose: 'board', content: text }] })).chat[5]);
    const quests = (r) => r.events.filter((e) => e.t === 'quest.created').map((e) => e.d.quest);
    const [a, b] = [await play(answer(15)), await play(JSON.stringify(lean))];
    assert.deepEqual(quests(b), quests(a));
    assert.ok(JSON.stringify(lean).length < answer(15).length * 0.85, 'the answer is shorter');
});

// ------------------------------------------------------------------------------------------------ A1 paths and cases
test('A1: free text to the hall posts the board once; the next way there and the reading do not generate again; the narrator is told what he has read (GPT-U26-01)', () => quiet(async () => {
    const g = await verge();
    const go = await only(g, ['plan', 'board'], () => goHall(g));
    assert.match(boardLine(go.context.text), /^- TODAY'S Novice BOARD at .*: 5 notices posted today \(4 hunts, 1 Dungeon clearance\); Alaric has read none of them yet\./);
    await arrive(g);
    await only(g, ['plan'], () => readBoard(g));
    assert.ok(kinds(rec(g.chat.at(-1))).includes('board.shown'));
    await g.reply('He reads the notices.');
    // out and back the same day: no generation; read notices are the narrator's listing, no unread line
    await only(g, ['plan'], () => say(g, '*I step out onto the verge*', GO(VERGE, 'I step out onto the verge')));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [] });
    const back = await only(g, ['plan'], () => goHall(g, '*I go back into the Guild hall*'));
    assert.equal(boardLine(back.context.text), null);
    assert.match(back.context.text, /quest\.cull_the_wolf_at_farm_1: Cull the wolf at Farm 1 \[listed\]/);
}));

test('A1: a way that does not reach the hall leaves the posted board as world stock; the next way there does not generate again', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan', 'board'], () => goHall(g));
    await g.reply('He lingers on the verge, watching the carts go by.');
    let s = g.state();
    assert.equal(s.scene.at, VERGE);
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'listed' && !q.shown).length, 5, 'the board stays posted');
    const again = await only(g, ['plan'], () => goHall(g, '*I go to the Guild hall now*'));
    assert.match(boardLine(again.context.text), /5 notices posted today .*read none of them yet/);
    await arrive(g);
    await only(g, ['plan'], () => readBoard(g));
    s = g.state();
    assert.equal(Object.values(s.quests).filter((q) => q.shown).length, 5);
}));

test('A1: arrival and reading in one message: one generation, by the reading, shown on his arrival', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan', 'board'], () => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' }));
    const r = rec(g.chat.at(-1));
    assert.equal(r.board.arrival, undefined, 'the reading\'s own board');
    assert.match(outcomeOf(g).actions[1], /^2\. READS the Novice board, when he reaches the Guild hall/);
    await arrive(g, 'He walks into the hall and reads the board.');
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, 5);
}));

test('A1: a failed generation on the way is told as not confirmed, never empty; swipe and regenerate keep it; the reading asks again (until d847e975: swipe re-planned)', () => quiet(async () => {
    const g = await verge();
    g.boardFails = true;
    const go = await only(g, ['plan', 'board', 'board'], () => goHall(g));
    const r = rec(g.chat.at(-1));
    assert.ok(r.board.failed && r.board.arrival);
    assert.ok(kinds(r).includes('board.failed') && !kinds(r).includes('quest.created'));
    assert.match(boardLine(go.context.text), /: not confirmed by the engine\. Do not describe it as empty, thin, cleared, picked over or closed, and invent no notice on it; he can read it\.$/);
    // a new generation of the same message: no model call (nobody asked for the board)
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
    await arrive(g);
    g.boardFails = false;
    await only(g, ['plan', 'board'], () => readBoard(g));
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, 5);
}));

test('A1: a way that can pass midnight generates nothing and is told no board of the day he left; the reading on the day of arrival generates once (GPT-U26-04)', () => quiet(async () => {
    const g = await verge();
    // today's board went up on an earlier way there; he left again
    await only(g, ['plan', 'board'], () => goHall(g));
    await arrive(g);
    await only(g, ['plan'], () => say(g, '*I step out onto the verge*', GO(VERGE, 'I step out onto the verge')));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [] });
    const s0 = g.state();
    inject(g, [{ t: 'time.advanced', d: { minutes: (today(s0) * 1440 - 30) - s0.clock.minute, why: 'test: half an hour before midnight' } }]);
    const go = await only(g, ['plan'], () => goHall(g));
    assert.equal(boardLine(go.context.text), "- Novice BOARD at Adventurers' Guild hall, Alderwatch on the day he gets there: not confirmed by the engine. Do not describe it as empty, thin, cleared, picked over or closed, and invent no notice on it; he can read it.", 'not the five notices of the day he left');
    await arrive(g);
    inject(g, [{ t: 'time.advanced', d: { minutes: 60, why: 'test: past midnight' } }]);
    const day = today(g.state());
    assert.equal(day, today(s0) + 1);
    g.listings = [hunt(5), hunt(6), hunt(7), hunt(8), { ...CLEAR, title: 'Skeletons Again' }];
    await only(g, ['plan', 'board'], () => readBoard(g));
    const listed = Object.values(g.state().quests).filter((q) => q.status === 'listed');
    assert.equal(listed.length, 5);
    assert.ok(listed.every((q) => q.source.listed.day === day && q.shown));
}));

test('A1: the next day the way posts that day\'s board; yesterday\'s unread notices come down', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan', 'board'], () => goHall(g));
    await arrive(g);
    await only(g, ['plan'], () => say(g, '*I step out onto the verge*', GO(VERGE, 'I step out onto the verge')));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [] });
    inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test: a day' } }]);
    g.listings = [hunt(5), hunt(6), hunt(7), hunt(8), { ...CLEAR, title: 'Skeletons Again' }];
    await only(g, ['plan', 'board'], () => goHall(g));
    const s = g.state();
    assert.deepEqual(Object.values(s.quests).filter((q) => q.status === 'expired').map((q) => q.title).sort(), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Cull the wolf at Farm 4', 'Skeletons in the Upper Galleries']);
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'listed').length, 5);
}));

test('A1: a new rank has its own board, generated at its reading and on the way; a rank without a board here is none', async () => {
    const read = (st) => boardFor(st, content, [{ seq: 1, type: 'board.read', rank: null }], { c: true });
    const post = (st, rank) => { st.guild.boards[boardKey('loc.ashbridge', rank)] = { day: today(st), listings: [] }; };
    // in the hall (M6, before any board of the day): the reading's need
    const hall = foldChat(F.chat, 7).state;
    assert.equal(hall.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(read(hall).rank, 'Novice');
    post(hall, 'Novice');
    assert.equal(read(hall), null, 'today\'s Novice board stands');
    hall.guild.membership = { registered_name: 'Alaric Red', rank: 'Proven', branch: 'loc.ashbridge' };
    assert.deepEqual([read(hall).branch, read(hall).rank, read(hall).day], ['loc.ashbridge', 'Proven', today(hall)], 'another rank is another board');
    hall.guild.membership.rank = 'Elite';
    assert.equal(read(hall), null, 'no Elite board at Ashbridge');
    // on the way (M5): the same keys
    const way = foldChat(F.chat, 5).state;
    const gos = { auth: { gos: [{ seq: 1, to: 'loc.ashbridge.guild_hall', hall: true }], timeCap: 120 } };
    assert.equal(arrivalBoard(way, content, gos).rank, 'Novice');
    post(way, 'Novice');
    assert.equal(arrivalBoard(way, content, gos), null, 'today\'s is posted');
    way.guild.membership = { registered_name: 'Alaric Red', rank: 'Proven', branch: 'loc.ashbridge' };
    assert.equal(arrivalBoard(way, content, gos).rank, 'Proven');
    way.guild.membership.rank = 'Elite';
    assert.equal(arrivalBoard(way, content, gos), null);
    // a guild the GO handler could not resolve (a candidate) and a way that may pass midnight: nothing on the way
    const fresh = foldChat(F.chat, 5).state;
    assert.equal(arrivalBoard(fresh, content, { auth: { gos: [{ seq: 1, to: null, hall: true, guild_candidate: 'the guild' }], timeCap: 120 } }), null);
    assert.equal(arrivalBoard(fresh, content, { auth: { gos: [{ seq: 1, to: 'loc.ashbridge.guild_hall', hall: true }], timeCap: 10080 } }), null);
});

// ------------------------------------------------------------------------------------------------ A4
test('A4: an edited message reads its board\'s answers again where the request is the same; a changed precondition asks the generator (V2, until d847e975)', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan', 'board'], () => goHall(g));
    const u = g.chat.length - 1;
    const first = rec(g.chat[u]);
    assert.ok(first.board.answers.length === 1 && /^[0-9a-f]{8}$/.test(first.board.req));
    // the same way in other words: the planner is asked, the generator is not
    g.chat[u].mes = '*I head over to the Guild hall*';
    onEditedV4(g.chat, u, content);
    g.plans = [JSON.stringify({ commands: [{ seq: 1, ...GO(HALL, 'I head over to the Guild hall') }] })];
    await only(g, ['plan'], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
    const again = rec(g.chat[u]);
    assert.equal(again.board.reused, true, 'until d847e975: generated again');
    assert.deepEqual(titles(again), titles(first));
    assert.deepEqual(again.events.filter((e) => e.t === 'quest.created'), first.events.filter((e) => e.t === 'quest.created'));
    // the request is not the one answered (the generator's own answers on another day): asked
    const s = foldChat(g.chat, u).state;
    const need = arrivalBoard(s, content, { auth: { gos: [{ seq: 1, to: HALL, hall: true }], timeCap: 120 } });
    const calls = [];
    const llm = async (req) => { calls.push(req.purpose); return g.llm(req); };
    assert.equal((await generateBoard(llm, s, content, need, again.board)).reused, true);
    assert.deepEqual(calls, []);
    const later = structuredClone(s);
    later.clock.minute += 1440;
    const other = await generateBoard(llm, later, content, arrivalBoard(later, content, { auth: { gos: [{ seq: 1, to: HALL, hall: true }], timeCap: 120 } }), again.board);
    assert.deepEqual(calls, ['board']);
    assert.equal(other.reused, undefined);
    // swipe and regenerate keep the record: no call
    await arrive(g);
    g.chat.pop();
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
}));
