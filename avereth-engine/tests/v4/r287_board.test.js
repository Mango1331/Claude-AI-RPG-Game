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
import { prepareGenerationAsync, onEditedV4, arrivalBoard, boardFor } from '../../src/v4/runtime.js';
// (removed with the Board generator: boardRequest, parseBoard)
import { today, boardKey } from '../../src/v4/domain.js';
import { areaChat } from '../helpers/area_model.js';
import { offeringRecover } from '../helpers.js';
// N9-04: recover is paused on new boards; this file's recorded boards hold recover contracts (tests/helpers.js offeringRecover)
offeringRecover(content);
// ADAPTED (Questarchitektur): this file tests the day's board, when it is posted and read: its notices hang one day here
// (the product's rolling hold, rules guild.board.hold_days, is tested in quest_families); a board is the five notices of
// verge() below and the engine's manageable fight of his first board (N = 6: five hunts, one Dungeon clearance)
content.rules.guild.board.hold_days = { ...content.rules.guild.board.hold_days, Novice: 1 };
const N = 6;
// the second day's board: its five notices; the manageable fight of his first board is one of its wolves now (the wolf
// population its first board booked is the weakest body in reach, src/v4/quests/core.js planBoard rule 1)
const DAY2 = ['Cull the wolf at Farm 5', 'Cull the wolf at Farm 6', 'Cull the wolf at Farm 7', 'Cull the wolf at Farm 8', 'Skeletons Again'];
const titlesOf = (qs) => qs.map((q) => q.title).sort();

const F = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user26_286_originals.json.gz', import.meta.url))));
const U24 = JSON.parse(zlib.gunzipSync(fs.readFileSync(new URL('./fixtures/user24_originals.json.gz', import.meta.url)))).chat.slice(1);
const U24B = JSON.parse(fs.readFileSync(new URL('./fixtures/user24_283_board_answers.json', import.meta.url), 'utf8'));
const answer = (k) => F.answers[k].content;
const json = (text) => JSON.parse(text.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ''));
const BOARD = { purpose: 'board', content: answer(15) }; // U26 M11's first board answer (at .286 refused, repaired by 16)
// ADAPTED (Arch-P3, area model): User26 was recorded before the area model (no Umland around Ashbridge); its board is
// played on the recording carried over to it (tests/helpers/area_model.js), so the serpent hunt at the verge (a site of
// the town) hunts in Ashbridge's countryside
const F5 = areaChat(F.chat, (c) => foldChat(c), 5).slice(0, 5);
const QUIET = { open: false };
const HALL = 'loc.alderwatch.guild_hall';
const VERGE = 'loc.alderwatch.verge';
const kinds = (r) => (r?.events || []).map((e) => e.t);
const titles = (r) => (r?.events || []).filter((e) => e.t === 'quest.created').map((e) => e.d.quest.title);
const boardLine = (text) => (text.match(/^- (?:TODAY'S )?\w+ BOARD at .*$/m) || [null])[0];
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });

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
// ADAPTED MOCK (Arch-P3/4): "He lingers on the verge" was answered with the empty default answer, which no longer keeps him
// where he stood (his ways arrive by default, §13.4.1); the line contract reports a way the reply does not finish as its
// halt – the same answer with step 1 answered not arrived (the adapter's halt line), derived from the original
const lingers = (original = { expected: {}, deltas: [] }) => ({ ...original, expected: { ...original.expected, 1: { arrived: false, at: null, with: null } } });

// ------------------------------------------------------------------------------------------------ A1 paths and cases
test('A1: free text to the hall posts the board once; the next way there and the reading do not generate again; the narrator is told what he has read (GPT-U26-01)', () => quiet(async () => {
    const g = await verge();
    const go = await only(g, ['plan'], () => goHall(g));
    assert.match(boardLine(go.context.text), /^- TODAY'S Novice BOARD at .*: 6 notices posted today \(5 hunts, 1 Dungeon clearance\); Alaric has read none of them yet\./);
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
    await only(g, ['plan'], () => goHall(g));
    await g.reply('He lingers on the verge, watching the carts go by.', lingers()); // ADAPTED MOCK (Arch-P3/4): see lingers
    let s = g.state();
    assert.equal(s.scene.at, VERGE);
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'listed' && !q.shown).length, N, 'the board stays posted');
    const again = await only(g, ['plan'], () => goHall(g, '*I go to the Guild hall now*'));
    assert.match(boardLine(again.context.text), /6 notices posted today .*read none of them yet/);
    await arrive(g);
    await only(g, ['plan'], () => readBoard(g));
    s = g.state();
    assert.equal(Object.values(s.quests).filter((q) => q.shown).length, N);
}));

test('A1: arrival and reading in one message: one generation, by the reading, shown on his arrival', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan'], () => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' }));
    const r = rec(g.chat.at(-1));
    assert.equal(r.board.arrival, undefined, 'the reading\'s own board');
    // Arch-P3/4 (§13.4.2): "READS the Novice board, when he reaches the Guild hall", shown on the reply's arrival → his GO
    // with the reading is coupled travel: the arrival is booked with his turn and the reading shows the board there, in his
    // turn (one generation, by the reading); the reply shows nothing again
    assert.match(outcomeOf(g).actions[1], /^2\. READS the Novice board — BOARD /);
    assert.ok(kinds(r).indexOf('scene.moved') < kinds(r).indexOf('board.shown'));
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, N);
    await arrive(g, 'He walks into the hall and reads the board.');
    assert.ok(!kinds(rec(g.chat.at(-1))).includes('board.shown'));
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, N);
}));

test('A1: a way that can pass midnight generates nothing and is told no board of the day he left; the reading on the day of arrival generates once (GPT-U26-04)', () => quiet(async () => {
    const g = await verge();
    // today's board went up on an earlier way there; he left again
    await only(g, ['plan'], () => goHall(g));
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
    await only(g, ['plan'], () => readBoard(g));
    const listed = Object.values(g.state().quests).filter((q) => q.status === 'listed');
    assert.deepEqual(titlesOf(listed), DAY2);
    assert.ok(listed.every((q) => q.source.listed.day === day && q.shown));
}));

test('A1: the next day the way posts that day\'s board; yesterday\'s unread notices come down', () => quiet(async () => {
    const g = await verge();
    await only(g, ['plan'], () => goHall(g));
    await arrive(g);
    await only(g, ['plan'], () => say(g, '*I step out onto the verge*', GO(VERGE, 'I step out onto the verge')));
    await g.reply('He steps out.', { expected: { 1: { arrived: true, at: VERGE, with: null } }, deltas: [] });
    inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test: a day' } }]);
    g.listings = [hunt(5), hunt(6), hunt(7), hunt(8), { ...CLEAR, title: 'Skeletons Again' }];
    await only(g, ['plan'], () => goHall(g));
    const s = g.state();
    assert.deepEqual(titlesOf(Object.values(s.quests).filter((q) => q.status === 'expired' && !q.source.start)), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Cull the wolf at Farm 4', 'Skeletons in the Upper Galleries']);
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'expired').length, N, 'and the first board\'s fight');
    assert.deepEqual(titlesOf(Object.values(s.quests).filter((q) => q.status === 'listed')), DAY2);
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
    const next = await only(g, ['plan'], () => say(g, '*I look around the hall*'));
    const r = rec(g.chat.at(-1));
    assert.deepEqual([r.board.arrival, r.board.standing, r.board.listings], [true, true, N]);
    assert.ok(kinds(r).includes('board.refreshed') && !kinds(r).includes('board.shown'), 'world stock, not his reading');
    assert.ok(kinds(r).indexOf('board.refreshed') < kinds(r).indexOf('outcome.recorded'), 'before the story');
    s = g.state();
    const listed = Object.values(s.quests).filter((q) => q.status === 'listed');
    assert.equal(listed.length, N);
    assert.ok(listed.every((q) => q.source.listed.day === day1 + 1 && !q.shown), 'the day he is there, unread');
    assert.ok(Object.values(s.places).filter((p) => p.by === 'guild').every((p) => p.known === 'unknown'), 'ENT-351');
    assert.match(boardLine(next.context.text), /^- TODAY'S Novice BOARD at .*: 6 notices posted today \(5 hunts, 1 Dungeon clearance\); Alaric has read none of them yet\./);
    await g.reply('He looks around the hall.');
    // the board stands: no other call that day, the reading shows it
    await only(g, ['plan'], () => say(g, '*I nod to the clerk*'));
    await g.reply('He nods to the clerk.');
    await only(g, ['plan'], () => readBoard(g));
    assert.equal(Object.values(g.state().quests).filter((q) => q.shown).length, N);
}));

test('GPT-287-01: "go to the Guild hall and read the board" over midnight shows no notice of the day he set out; at the hall the reading shows that day\'s board (until fc7a5c4d: the notices of the day before)', () => quiet(async () => {
    const g = await verge();
    // the day's board is up from an earlier way there he did not finish (unread)
    await only(g, ['plan'], () => goHall(g));
    await g.reply('He lingers on the verge, watching the carts go by.', lingers()); // ADAPTED MOCK (Arch-P3/4): see lingers
    const day1 = lateEvening(g);
    // Arch-P3/4 (§13.4.2, §13.4.4): "READS the board, when he reaches the Guild hall — NOT CONFIRMED: his way may end on a
    // later day", nothing shown, his arrival past midnight from the reply → his GO with the reading is coupled travel: the
    // arrival is booked with his turn at the engine's own time for the way (before midnight, the day he set out), so the
    // day of the reading is certain: it shows that day's posted notices (no second generation); the reply's later hour
    // moves no reading. The next day's reading generates that day's board; the notices of the day before come down
    const both = await only(g, ['plan'], () => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' }));
    const o = outcomeOf(g);
    let s = g.state();
    assert.deepEqual([s.scene.at, today(s)], [HALL, day1]);
    assert.match(o.actions[1], /^2\. READS the Novice board — BOARD .*these notices already hang on today's board, posted before this reading/); // ADAPTED: notices hang for days (hold_days), the wording names no day
    assert.ok(!(o.conditionals || []).some((k) => k.kind === 'board'), 'nothing left to show on his arrival');
    assert.equal(boardLine(both.context.text), null);
    assert.deepEqual(Object.values(s.quests).filter((q) => q.shown).map((q) => q.source.listed.day), Array(N).fill(day1));
    await arriveLate(g, HALL, 'Past midnight he walks into the Guild hall and steps up to the board.');
    s = g.state();
    assert.equal(today(s), day1 + 1);
    assert.equal(Object.values(s.quests).filter((q) => q.shown).length, N, 'the notices he read the day before, nothing more');
    // at the hall: the reading of that day generates its board and shows it; the notices of the day before come down
    g.listings = SECOND_DAY;
    await only(g, ['plan'], () => readBoard(g));
    s = g.state();
    const shown = Object.values(s.quests).filter((q) => q.shown && q.status === 'listed');
    assert.deepEqual(shown.map((q) => q.title).sort(), SECOND_DAY.map((l) => l.title).sort());
    assert.ok(shown.every((q) => q.source.listed.day === day1 + 1));
    assert.equal(Object.values(s.quests).filter((q) => q.status === 'expired' && q.source.listed.day === day1).length, N);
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
    // Arch-P3/4 (§13.4.2): no board on the way, the reading NOT CONFIRMED, the reply's arrival, his first turn there posting
    // the day's board → his GO with the reading is coupled travel: the arrival at the Ashbridge hall is booked with his
    // turn, and the hall he then stands in gets that day's board in that turn, as world stock (unread, one generation; the
    // scripted generator answer U26 M5 is given for that turn now); the reading of the message still shows no notice
    // (unconfirmed); the reply and his next turn there generate nothing more
    g.listings = json(answer(15)).listings; // U26 M5's board of Ashbridge
    await only(g, ['plan'], () => say(g, '*I travel to the Guild hall in Ashbridge and read the board*', GO(ASHBRIDGE_HALL, 'I travel to the Guild hall in Ashbridge'), { type: 'board.read', rank: null, quote: 'read the board' }));
    assert.match(outcomeOf(g).actions[1], /UNCONFIRMED/);
    assert.equal(at(g).scene.at, ASHBRIDGE_HALL);
    const board = rec(g.chat.at(-1)).board;
    assert.deepEqual([board.arrival, board.standing], [true, true]);
    const listed = Object.values(at(g).quests).filter((q) => q.status === 'listed');
    assert.ok(listed.length >= 4 && listed.length === board.listings, 'a board of the day (four at least)');
    assert.ok(listed.every((q) => q.source.branch === 'loc.ashbridge' && q.source.listed.day === today(at(g)) && !q.shown), 'none shown with the reading');
    await g.reply('By late afternoon he walks into the Guild hall of Ashbridge.', { expected: { 1: { arrived: true, at: ASHBRIDGE_HALL, with: null } }, deltas: [{ seq: 1, type: 'time', minutes: 420 }] });
    assert.equal(at(g).scene.at, ASHBRIDGE_HALL);
    assert.equal(Object.keys(at(g).quests).length, listed.length);
    await only(g, ['plan'], () => say(g, '*I look for the clerk*'));
    assert.equal(Object.values(at(g).quests).filter((q) => q.status === 'listed').length, listed.length);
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
