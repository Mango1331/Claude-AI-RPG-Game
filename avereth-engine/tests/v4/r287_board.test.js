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
//   GPT-287-01 where the day of his arrival is not certain, his confirmed arrival decides: the hall he stands in gets the
//      day's board before the story goes on there (no reading needed, none shown); a way and a reading in one message that
//      may pass midnight show no notice of the day he set out (section at the end).
// "until d847e975" marks a case red on the development head before .287, "until fc7a5c4d" one red on the .287 head.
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

// ------------------------------------------------------------------------------------------------ GPT-287-01
// The board at every regular arrival: before the story of the arrival where its day is certain (above), otherwise on his
// confirmed arrival, before the story goes on in the hall (runtime.js arrivalBoard); a way and a reading in one message
// that may pass midnight show no notice of the day he set out (runtime.js boardFor, commands.js board.read).
// "until fc7a5c4d" marks a case red on the .287 head before these corrections.
const ASHBRIDGE_HALL = 'loc.ashbridge.guild_hall';
const SECOND_DAY = [hunt(5), hunt(6), hunt(7), hunt(8), { ...CLEAR, title: 'Skeletons Again' }];
/** Half an hour before midnight of his day. */
function lateEvening(g) {
    const s = g.state();
    inject(g, [{ t: 'time.advanced', d: { minutes: (today(s) * 1440 - 30) - s.clock.minute, why: 'test: half an hour before midnight' } }]);
    return today(s);
}
/** The story has him reach the hall an hour later, past midnight (the extractor books the hour). */
const arriveLate = (g, at = HALL, prose = 'Past midnight he walks into the Guild hall.') => g.reply(prose, { expected: { 1: { arrived: true, at, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 60 }] });

test('GPT-287-01: over midnight his confirmed arrival decides: his next turn in the hall posts that day\'s board before its story, without a reading and unread; later turns and the reading generate nothing (until fc7a5c4d)', () => quiet(async () => {
    const g = await verge();
    const day1 = lateEvening(g);
    const way = await only(g, ['plan'], () => goHall(g));
    assert.match(boardLine(way.context.text), /on the day he gets there: not confirmed by the engine\./);
    await arriveLate(g);
    let s = g.state();
    assert.deepEqual([s.scene.at, today(s)], [HALL, day1 + 1]);
    assert.equal(Object.keys(s.quests).length, 0, 'nothing posted on the way');
    // whatever he does there next: the day's board first, as world stock
    const next = await only(g, ['plan', 'board'], () => say(g, '*I look around the hall*'));
    const r = rec(g.chat.at(-1));
    assert.deepEqual([r.board.arrival, r.board.standing, r.board.listings], [true, true, 5]);
    assert.ok(kinds(r).includes('board.refreshed') && !kinds(r).includes('board.shown'), 'world stock, not his reading');
    assert.ok(kinds(r).indexOf('board.refreshed') < kinds(r).indexOf('outcome.recorded'), 'before the story');
    s = g.state();
    const listed = Object.values(s.quests).filter((q) => q.status === 'listed');
    assert.equal(listed.length, 5);
    assert.ok(listed.every((q) => q.source.listed.day === day1 + 1 && !q.shown), 'the day he is there, unread');
    assert.ok(Object.values(s.places).filter((p) => p.by === 'guild').every((p) => p.known === 'unknown'), 'ENT-351');
    assert.match(boardLine(next.context.text), /^- TODAY'S Novice BOARD at .*: 5 notices posted today \(4 hunts, 1 Dungeon clearance\); Alaric has read none of them yet\./);
    await g.reply('He looks around the hall.');
    // the board stands: no other call that day, the reading shows it
    await only(g, ['plan'], () => say(g, '*I nod to the clerk*'));
    await g.reply('He nods to the clerk.');
    await only(g, ['plan'], () => readBoard(g));
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, 5);
}));

test('GPT-287-01: "go to the Guild hall and read the board" over midnight shows no notice of the day he set out; at the hall the reading shows that day\'s board (until fc7a5c4d: the notices of the day before)', () => quiet(async () => {
    const g = await verge();
    // the day's board is up from an earlier way there he did not finish (unread)
    await only(g, ['plan', 'board'], () => goHall(g));
    await g.reply('He lingers on the verge, watching the carts go by.');
    const day1 = lateEvening(g);
    const both = await only(g, ['plan'], () => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' }));
    const o = outcomeOf(g);
    assert.match(o.actions[1], /READS the board, when he reaches the Guild hall — NOT CONFIRMED: his way may end on a later day/);
    assert.ok(!(o.conditionals || []).some((k) => k.kind === 'board'), 'nothing to show on his arrival');
    assert.match(boardLine(both.context.text), /on the day he gets there: not confirmed by the engine/);
    assert.doesNotMatch(both.context.text, /Cull the wolf at Farm|Skeletons in the Upper Galleries/, 'no notice of the day he set out');
    await arriveLate(g, HALL, 'Past midnight he walks into the Guild hall and steps up to the board.');
    let s = g.state();
    assert.equal(today(s), day1 + 1);
    assert.equal(Object.values(s.quests).filter((q) => q.shown).length, 0, 'none of the day before became his');
    // at the hall: the reading of that day generates its board and shows it; the notices of the day before come down
    g.listings = SECOND_DAY;
    await only(g, ['plan', 'board'], () => readBoard(g));
    s = g.state();
    const shown = Object.values(s.quests).filter((q) => q.shown);
    assert.deepEqual(shown.map((q) => q.title).sort(), SECOND_DAY.map((l) => l.title).sort());
    assert.ok(shown.every((q) => q.source.listed.day === day1 + 1));
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'expired' && !q.shown).length, 5);
}));

test('GPT-287-01: the hall of another settlement – its way may last days: no board on the way, none shown with a reading; his first turn there posts that day\'s (until fc7a5c4d)', () => quiet(async () => {
    const at = (g) => g.state();
    const read = { seq: 2, type: 'board.read', rank: null };
    const g = await verge();
    const s = at(g);
    // the prediction of the reading's own call (runtime.js boardFor): the GO handler's caps
    assert.equal(boardFor(s, content, [{ seq: 1, type: 'go', to: ASHBRIDGE_HALL }, read], { c: true }), null, 'until fc7a5c4d: the board of the day he sets out');
    assert.equal(boardFor(s, content, [{ seq: 1, type: 'go', to: HALL }, read], { c: true }).day, today(s), 'in his own settlement by day: as before');
    const late = structuredClone(s);
    late.clock.minute = today(s) * 1440 - 30;
    assert.equal(boardFor(late, content, [{ seq: 1, type: 'go', to: HALL }, read], { c: true }), null);
    // played: the way and the reading in one message
    await only(g, ['plan'], () => say(g, '*I travel to the Guild hall in Ashbridge and read the board*', GO(ASHBRIDGE_HALL, 'I travel to the Guild hall in Ashbridge'), { type: 'board.read', rank: null, quote: 'read the board' }));
    assert.match(outcomeOf(g).actions[1], /NOT CONFIRMED/);
    await g.reply('By late afternoon he walks into the Guild hall of Ashbridge.', { expected: { 1: { arrived: true, at: ASHBRIDGE_HALL, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 420 }] });
    assert.equal(at(g).scene.at, ASHBRIDGE_HALL);
    assert.equal(Object.keys(at(g).quests).length, 0);
    g.listings = json(answer(15)).listings; // U26 M5's board of Ashbridge
    await only(g, ['plan', 'board'], () => say(g, '*I look for the clerk*'));
    const listed = Object.values(at(g).quests).filter((q) => q.status === 'listed');
    assert.ok(listed.length >= 4 && listed.length === rec(g.chat.at(-1)).board.listings, 'a board of the day (four at least)');
    assert.ok(listed.every((q) => q.source.branch === 'loc.ashbridge' && q.source.listed.day === today(at(g)) && !q.shown));
}));

test('GPT-287-01: a failed board at his first turn there is not confirmed, never empty; swipe and regenerate keep the turn; the engine tries once that day, the reading asks again; a turn that leads him out of the hall asks for none (until fc7a5c4d)', () => quiet(async () => {
    const g = await verge();
    lateEvening(g);
    await only(g, ['plan'], () => goHall(g));
    await arriveLate(g);
    g.boardFails = true;
    const failed = await only(g, ['plan', 'board', 'board'], () => say(g, '*I look around the hall*'));
    const r = rec(g.chat.at(-1));
    assert.ok(r.board.failed && r.board.standing);
    assert.ok(kinds(r).includes('board.failed') && !kinds(r).includes('quest.created'));
    assert.match(boardLine(failed.context.text), /^- TODAY'S Novice BOARD at .*: not confirmed by the engine\. Do not describe it as empty/);
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm }));
    await only(g, [], () => prepareGenerationAsync(g.chat, content, { type: 'swipe', settings: { planner: true }, llm: g.llm }));
    await g.reply('He looks around the hall.');
    g.boardFails = false;
    // tried once that day: no other call of the engine's own; his reading asks again and shows it
    await only(g, ['plan'], () => say(g, '*I nod to the clerk*'));
    await g.reply('He nods to the clerk.');
    await only(g, ['plan', 'board'], () => readBoard(g));
    await g.reply('He reads the notices.');
    assert.equal(Object.values(g.state().quests).filter((q) => q.status === 'listed' && q.shown).length, 5);
    // a day turns while he is there; this turn leads him out: no board of a hall he leaves
    inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test: a day' } }]);
    await only(g, ['plan'], () => say(g, '*I step out onto the verge*', GO(VERGE, 'I step out onto the verge')));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [] });
    // the way back by day posts it before the story of his arrival, as before
    g.listings = SECOND_DAY;
    await only(g, ['plan', 'board'], () => goHall(g, '*I go back into the Guild hall*'));
    assert.equal(rec(g.chat.at(-1)).board.standing, undefined);
}));

test('GPT-287-01: the hall he stands in decides, however he got there (a hall known only on his arrival, a day turning there): its board once a day, none for a hall he leaves (until fc7a5c4d)', async () => {
    // U26 M6: in the hall at Ashbridge before any board of the day
    const hall = foldChat(F.chat, 7).state;
    assert.equal(hall.scene.at, 'loc.ashbridge.guild_hall');
    const none = { auth: { gos: [], timeCap: 120 } };
    const need = arrivalBoard(hall, content, none);
    assert.deepEqual([need.branch, need.rank, need.day, need.standing, need.arrival], ['loc.ashbridge', 'Novice', today(hall), true, true]);
    // a step within the hall keeps him there; a way out of it, or to a place not yet known, does not
    assert.equal(arrivalBoard(hall, content, { auth: { gos: [{ seq: 1, to: 'loc.ashbridge.guild_hall', hall: true }], timeCap: 120 } }).standing, true);
    assert.equal(arrivalBoard(hall, content, { auth: { gos: [{ seq: 1, to: 'loc.ashbridge', hall: false }], timeCap: 120 } }), null);
    assert.equal(arrivalBoard(hall, content, { auth: { gos: [{ seq: 1, to: null, hall: false, newName: 'the back yard' }], timeCap: 120 } }), null);
    // today's stands: none; the next day: that day's
    hall.guild.boards[boardKey('loc.ashbridge', 'Novice')] = { branch: 'loc.ashbridge', rank: 'Novice', day: today(hall), listings: [] };
    assert.equal(arrivalBoard(hall, content, none), null);
    hall.clock.minute += 1440;
    assert.equal(arrivalBoard(hall, content, none).day, today(hall));
    // a premises the GO handler could not resolve yet (a candidate): nothing on the way; once he stands in it as a hall, its board
    const way = foldChat(F.chat, 5).state;
    assert.notEqual(way.scene.at, 'loc.ashbridge.guild_hall');
    assert.equal(arrivalBoard(way, content, { auth: { gos: [{ seq: 1, to: null, hall: true, guild_candidate: true }], timeCap: 120 } }), null);
    way.scene.at = 'loc.ashbridge.guild_hall';
    assert.equal(arrivalBoard(way, content, none).standing, true);
});

test('A direct full title binds the chosen board notice even when P selects another valid ID', async () => {
    const prefix = F.chat.slice(0, 13);
    const listed = Object.values(foldChat(prefix).state.quests).filter(q=>q.status === 'listed');
    const [serpents, boars] = listed;
    async function choose(text, refs, quote = text) {
        const c = structuredClone(prefix);
        c.push({is_user:true,is_system:false,mes:text,extra:{}});
        const commands = refs.map((quest,i)=>({seq:i+1,type:'quest.accept',quest,quote:Array.isArray(quote) ? quote[i] : quote}));
        const role = scripted([{purpose:'plan',content:JSON.stringify({commands})}]);
        await prepareGenerationAsync(c,content,{llm:role.llm});
        const active = s => Object.values(s.quests).filter(q=>q.status==='active').map(q=>q.id);
        const ids = active(foldChat(c).state);
        assert.deepEqual(active(foldChat(JSON.parse(JSON.stringify(c))).state),ids);
        return ids;
    }
    const explicit = 'I take the notice titled "'+boars.title+'".';
    assert.deepEqual(await choose(explicit,[serpents.id]),[boars.id]);
    assert.deepEqual(await choose(explicit,[null]),[boars.id]);
    assert.deepEqual(await choose('I accept '+boars.title+', not '+serpents.title+'.',[serpents.id]),[boars.id]);
    assert.deepEqual(await choose('I want to compare '+boars.title+' with '+serpents.title+'.',[serpents.id]),[]);
    assert.deepEqual(await choose('I take any job except '+boars.title+'.',[boars.id]),[]);
    assert.deepEqual(await choose('Should I take '+boars.title+'?',[serpents.id]),[]);
    assert.deepEqual(await choose('If we can reach the millpond, I take '+boars.title+'.',[serpents.id]),[]);
    const counter = 'I accept '+boars.title+' at the guild counter';
    const dispatch = counter+' and take any dispatch the job requires.';
    assert.deepEqual(await choose(dispatch,[boars.id],counter),[boars.id]);
    assert.deepEqual(await choose(dispatch,[serpents.id],counter),[boars.id]);
    assert.deepEqual(await choose(counter+' and ask if I need a dispatch.',[serpents.id],counter),[boars.id]);
    const slip = 'I take the notice for '+boars.title+' at the counter';
    assert.deepEqual(await choose(slip+'. Ossen and I will keep travelling together.',[serpents.id],slip),[boars.id]);
    assert.deepEqual(await choose('The quarry boars, please — book '+boars.title+' out for me.',[boars.id]),[boars.id]);
    assert.deepEqual(await choose('I accept '+boars.title+' or '+serpents.title+'.',[boars.id]),[]);
    assert.deepEqual(await choose('I take '+boars.title+' only if the clerk raises the fee.',[boars.id]),[]);
    assert.deepEqual(await choose('I take any job except '+boars.title+'.',[serpents.id]),[]);
    assert.deepEqual(await choose('I want to compare '+boars.title+' with the village work.',[boars.id]),[]);
    assert.deepEqual(await choose('I read the notice for '+boars.title+'.',[boars.id]),[]);
    assert.deepEqual(await choose(slip+'. Ossen and I will keep travelling together.',[serpents.id]),[boars.id]);
    const twoSentences = 'I read the notice for '+serpents.title+'. I accept '+boars.title+' at the desk.';
    assert.deepEqual(await choose(twoSentences,[serpents.id]),[boars.id]);
    const request = "I'd like to accept the "+boars.title+' contract';
    const afterthought = request+' — and what does '+serpents.title+' pay?';
    assert.deepEqual(await choose(afterthought,[serpents.id],request),[boars.id]);
    assert.deepEqual(await choose(afterthought,[serpents.id]),[boars.id]);
    assert.deepEqual(await choose('Could I accept '+boars.title+' — and what does it pay?',[boars.id]),[]);
    assert.deepEqual(await choose('I wonder whether to accept '+boars.title+' — or should I take '+serpents.title+'?',[boars.id]),[]);
    const first = 'I take '+boars.title+' contract', second = 'the serpents contract';
    const refs = [boars.id,serpents.id], quotes = [first,second];
    assert.deepEqual((await choose(first+' and '+second+'.',refs,quotes)).sort(),[...refs].sort());
    assert.deepEqual(await choose(first+' and not '+second+'.',refs,quotes),[boars.id]);
    const both = 'I accept '+serpents.title+' and '+boars.title+'.';
    assert.deepEqual((await choose(both,[serpents.id,boars.id])).sort(),[serpents.id,boars.id].sort());
});
