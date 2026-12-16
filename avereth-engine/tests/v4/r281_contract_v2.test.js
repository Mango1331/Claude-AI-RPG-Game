// .281 Etappe 12 Teil B – D1a: the contract v2 and the board (Fachplan D §3–§10, §14 D1a, §15 T01/T03/T05–T08/T15,
// §17 O1-B/O2-B/O7-A, both supplements of 01.12.2026; Fachplan G §2; Fachplan E §D2; ENT-117/118/120/121/123–125).
// Played through the product's host path where it matters (tests/v4/patch8_lib.js: scripted planner, extractor and Board
// generator answers, seed 7), no provider, no network.
//  1. The board: the variable slot holds a valid contract v2 from the same answer; an invalid one gives its slot to the
//     fallback hunt of that answer; an invalid fallback leaves a board of four (.208); five notices beside a valid slot
//     are refused; an answer without the slot is the count board; one generator call; the profile switch chooses only
//     the profile of a new board (its prompt and shape); board-5.6.
//  2. Publication: the contract v2 is the existing contract object (no second stock), its anchors established or reused
//     in the one stock before the contract that names them, a site unknown until the notice is read (event order), a
//     thing only a reserved identity, the amounts fixed (T1 floor), level and type by the established danger (audit).
//  3. Play: REACH latches in event order only after he took the contract and only at its place (never before, never
//     elsewhere in the land, never behind a halt); the thing is bound only in its search area by the shared check (a
//     search, or the extractor's typed field anchor), never before he took it; the slip's marks read the goal; arrival
//     at the place and the turn-in at the hall in ONE reply (GPT-D-01); the turn-in pays the fixed amounts, takes the
//     thing, books result and performance keys; the same performance pays its Quest XP once (O7-A).
//  4. The reading of the goal: a sale is no impossibility (GPT-D-02), a thing burnt is (UNFULFILLABLE); the adapters of
//     the existing hunt and clearance read as the desk does; validation, log keys, the Prüfer, revision and reload.
//  5. The switch only for new offers: a contract v2 published with it on is turned in and paid after it was switched
//     off and a new count board was read; the count board's own contracts are unchanged.
// The contract v2 is new mechanics: a Sollnachweis (on an older build the tests say "not in this build").
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import * as Guild from '../../src/v4/guild.js';
import * as Runtime from '../../src/v4/runtime.js';
import * as Validate from '../../src/validate.js';
import { applyEvent } from '../../src/state.js';
import { today } from '../../src/v4/domain.js';
import { habitatOf } from '../../src/v4/population.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const E = await engineAt();
const T = await import('../../src/v4/contract_terms.js').catch(() => null);
const OB = await import('../../src/v4/objectives.js').catch(() => null);
const built = () => { assert.ok(T && OB, 'the contract v2 (src/v4/contract_terms.js, src/v4/objectives.js) is not in this build'); return { T, OB }; };
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i, more = {}) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 }, ...more });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const site = (name, parent = null) => ({ key: 'a1', kind: 'site', name, parent, desc: null, scope: null });
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'Alderwatch Survey Office', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover the brass survey seal lost in the collapsed tally hut.', desired_end_state: 'The survey seal is back with the Survey Office.',
    anchors: [site('the collapsed tally hut'), { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'a palm-sized brass seal with the Office crest', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'REACH', anchor: 'a1' }], partial: { name: 'the hut reached', needs: ['o2'] } };
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone at the hollow way and see whether it still stands.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [site('the boundary stone')], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const board = (variable, fallback = hunt(4), listings = [hunt(1), hunt(2), hunt(3), CLEAR]) => ({ listings, variable, fallback_hunt: fallback });
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);

/** A registered, strong Alaric whose Board generator answers g.boardAnswer (precondition ends at g.from). */
async function member(answer) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    g.boardAnswer = answer;
    const ask = g.llm;
    g.llm = async (req) => {
        if (req.purpose !== 'board') return ask(req);
        g.calls.push({ purpose: 'board', messages: req.messages });
        return JSON.stringify(g.boardAnswer);
    };
    return g;
}
/** A player message with these settings (the switch). */
async function sayWith(g, settings, text, ...commands) {
    g.chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
    g.plans = [JSON.stringify({ commands: commands.map((c, i) => ({ seq: i + 1, ...c, quote: c.quote || text.replace(/\*/g, '') })) })];
    return prepareGenerationAsync(g.chat, g.content, { type: 'normal', settings: { planner: true, ...settings }, llm: g.llm });
}
const readBoard = (g) => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const v2Of = (g) => Object.values(g.state().quests).find((q) => q.terms_v === 2 && !!q.anchors?.site);
/** He reads the board, takes the contract v2 and walks to its place (the reply brings him there). */
async function takenAndThere(g) {
    await readBoard(g);
    await atHall(g);
    const q = v2Of(g);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.site].place;
    await say(g, '*I go there*', GO(at, 'I go there'));
    const r = await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { q: g.state().quests[q.id], at, r };
}
/** The whole chat: log keys, the Prüfer from the end of the precondition, validateState at every player boundary, the fold. */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        if (m.is_user && i > g.from) assert.deepEqual(Validate.validateState(s, content), [], `${label}#${i} state`);
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(Validate.validateState(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'save and reload: the fold of the chat is the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}

// ------------------------------------------------------------------------------------------------ 1. the board
test('T01 (ENT-117, O1-B): the variable slot holds a valid contract v2 of the same answer; else its fallback hunt; else a board of four; one call; the switch chooses only a new board\'s profile', async () => {
    const { T: terms } = built();
    assert.equal(Guild.BOARD_VERSION, 'board-5.9'); // .282 K3 (S14): the start board asks for its intro hunt; .287 A3: a counted board without task and end state User29 P31/P32: board-5.9 (recently completed work, shortened habitat copy).
    const g = await member(board(SEAL));
    const pre = g.state();
    await readBoard(g);
    const s = g.state();
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: terms.VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 };
    // the profile: by the switch, for a new board only (src/v4/runtime.js boardFor)
    const read = [{ seq: 1, type: 'board.read', rank: null, quote: 'read' }];
    const atHallState = { ...structuredClone(pre), scene: { ...pre.scene, at: HALL } };
    assert.equal(Runtime.boardFor(atHallState, content, read, { c: true }).profile, terms.VARIABLE_BOARD_PROFILE);
    assert.equal(Runtime.boardFor(atHallState, content, read, { c: true, variable: false }).profile, Guild.COUNT_BOARD_PROFILE);
    // the prompt: the variable rules and shape only under the variable profile (the count profile's text as before)
    const v = Guild.boardRequest(s, content, need).messages;
    const c = Guild.boardRequest(s, content, { ...need, profile: Guild.COUNT_BOARD_PROFILE }).messages;
    assert.match(v[0].content, /THE VARIABLE CONTRACT \("variable"\)/);
    assert.match(v[0].content, /"fallback_hunt": \{one hunt listing/);
    assert.match(v[0].content, /FIXED BOARD: 3 monster hunts, 0 deliveries, 1 Dungeon clearance in "listings", plus the variable contract/);
    assert.match(v[1].content, /PLACES OF THIS LAND \(a site of the variable contract/);
    assert.match(v[1].content, /WRITE: 4 new listings, the variable contract and the fallback hunt\./);
    assert.ok(!/variable/i.test(c[0].content) && !/PLACES OF THIS LAND/.test(c[1].content), 'the count profile\'s prompt has no slot');
    assert.match(c[0].content, /FIXED BOARD: 4 monster hunts, 0 deliveries, 1 Dungeon clearance\. /);
    // T17 (§5.5, §19): the slot's growth of the board's system prompt stays within the planned +500–800 tokens (chars/4),
    // the PLACES line of the user part within its cap of 16 places; no further call
    assert.ok((v[0].content.length - c[0].content.length) / 4 <= 800, `system prompt +${Math.round((v[0].content.length - c[0].content.length) / 4)} tokens`);
    assert.ok((v[1].content.length - c[1].content.length) / 4 <= 16 * 15, `user part +${Math.round((v[1].content.length - c[1].content.length) / 4)} tokens`);
    const parse = (answer) => Guild.parseBoard(JSON.stringify(answer), content, need, structuredClone(s));
    // a valid contract v2 takes the slot: 3 hunts + 1 clearance + 1 variable
    const ok = parse(board(SEAL));
    assert.deepEqual(ok.errors, []);
    assert.deepEqual(ok.listings.map((l) => l.title), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Skeletons in the Upper Galleries', 'The Lost Survey Seal']);
    assert.equal(ok.listings[4].terms_v, 2);
    // invalid slots (N13, T03): each gives the slot to the fallback hunt of the same answer
    const invalid = {
        'a reach with a RECOVER': { ...STONE, objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a1' }] },
        'a thing without its search area': { ...SEAL, anchors: [SEAL.anchors[0], { ...SEAL.anchors[1], scope: null }] },
        'the board\'s own town': { ...STONE, anchors: [site('Alderwatch')] },
        'a Dungeon': { ...STONE, anchors: [site('Old Crown Catacombs')] },
        'a person': { ...STONE, anchors: [{ ...site('the stone'), kind: 'person' }] },
        'a partial tier that is the whole goal': { ...SEAL, partial: { name: 'all of it', needs: ['o1', 'o2'] } },
        'a parent that is no place of the land': { ...STONE, anchors: [site('the stone', 'loc.nowhere')] },
        'another family': { ...STONE, family: 'rescue' },
        'two RECOVERs': { ...SEAL, objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'RECOVER', anchor: 'a2' }] },
        'no slot at all': null,
    };
    for (const [why, slot] of Object.entries(invalid)) {
        const p = parse(board(slot));
        assert.deepEqual(p.errors, [], why);
        assert.deepEqual(p.listings.map((l) => l.title), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Skeletons in the Upper Galleries', 'Cull the wolf at Farm 4'], `${why}: the fallback hunt takes the slot`);
        assert.ok(p.refused.some((r) => r.slot === 'variable'), `${why}: the slot's refusal is named`);
    }
    // an invalid fallback too: the board of four (.208), never a second call
    const four = parse(board(null, { ...hunt(4), rank: 'Proven' }));
    assert.deepEqual(four.listings.map((l) => l.title), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Skeletons in the Upper Galleries']);
    assert.ok(four.refused.some((r) => r.slot === 'fallback_hunt'));
    // a fallback that repeats a notice's targets is refused like any duplicate hunt of the board
    assert.equal(parse(board(null, hunt(1, { title: 'Wolf again at Farm 1' }))).listings.length, 4);
    // five notices beside a valid variable contract: no board of five hunts (T01 R)
    assert.deepEqual(parse(board(SEAL, hunt(5), [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR])).errors, ['ambiguous or oversized board']);
    // an answer of the count profile's shape (no slot fields): the count board as before
    const old = parse({ listings: [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR] });
    assert.deepEqual(old.listings.map((l) => l.title), ['Cull the wolf at Farm 1', 'Cull the wolf at Farm 2', 'Cull the wolf at Farm 3', 'Cull the wolf at Farm 4', 'Skeletons in the Upper Galleries']);
    // the host path: one generator call for the whole board, the contract v2 on it
    await atHall(g);
    assert.equal(g.calls.filter((x) => x.purpose === 'board').length, 1, 'no second call for the slot');
    const listed = Object.values(g.state().quests).filter((q) => q.status === 'listed');
    assert.equal(listed.length, 5);
    assert.equal(listed.filter((q) => q.terms_v === 2 && !!q.anchors?.site).length, 1);
    whole(g, 'r281_v2_board');
});

// ------------------------------------------------------------------------------------------------ 2. publication
test('T03/T05 (O2-B, N2, §5.4): the contract v2 is the existing contract object; its anchors are established or reused before it, a site unknown until read, a thing only reserved; amounts fixed (T1 floor); level and type by the danger there', async () => {
    const { T: terms } = built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        await readBoard(g);
        const posted = g.chat.length - 1;
        const ev = rec(g.chat[posted]).events;
        const qAt = ev.findIndex((e) => e.t === 'quest.created' && e.d.quest.terms_v === 2);
        const aAt = ev.map((e, i) => [e, i]).filter(([e]) => e.t === 'anchor.established').map(([, i]) => i);
        const pAt = ev.findIndex((e) => e.t === 'place.created' && e.d.place.name === 'the collapsed tally hut');
        assert.equal(aAt.length, 2, 'a site and a thing');
        assert.ok(pAt >= 0 && pAt < aAt[0] && aAt.every((i) => i < qAt), 'the place, then its anchors, then the contract that names them');
        let s = g.state();
        const q = v2Of(g);
        // one contract object, one anchor stock: no second store of contracts or anchors
        assert.equal(s.quests[q.id].kind, 'guild_contract');
        assert.deepEqual(Object.keys(q.anchors), ['a1', 'a2']);
        const a1 = s.anchors[q.anchors.site], a2 = s.anchors[q.anchors.thing];
        assert.equal(a1.kind, 'site');
        assert.equal(a2.kind, 'object');
        assert.equal(a2.reserved, `obj.q.${q.id.replace(/^quest\./, '')}.thing`);
        assert.ok(!s.objects[a2.reserved], 'a reserved identity is no thing of the world: no sight, no find ahead of the binding');
        // Arch-P3/4 (§13.4.2): the site still unknown after his turn, read on the reply's arrival → his GO with the board
        // reading is coupled travel: the board is posted and read in his own turn; the site is the world's until that
        // reading in event order (created unknown, reported after board.shown, all in his turn's record)
        assert.equal(ev[pAt].d.place.known, 'unknown', 'the site is the world\'s until he reads the notice');
        // amounts fixed at publication: T1 floor
        const xp = 3 * content.rules.xp.quest_base_per_level * content.rules.xp.quest_type.standard * (content.rules.xp.reward_multiplier ?? 1);
        assert.deepEqual(q.settle, { full: { pay_gold: 90, xp }, partial: { pay_gold: 45, xp: Math.floor(xp / 2) }, promotion: 'full_only' });
        assert.deepEqual(q.tiers, { full: [['o1', 'o2']], partial: { name: 'the hut reached', needs: ['o2'], share: 50 } });
        assert.deepEqual(q.proof, []);
        // reading it: the site known by the Guild's written notice, in event order after the reading (§6.2)
        await atHall(g);
        const shown = ev.findIndex((e) => e.t === 'board.shown');
        const reported = ev.findIndex((e) => e.t === 'place.updated' && e.d.id === a1.place && e.d.set?.known === 'reported');
        assert.ok(shown > qAt && reported > shown);
        assert.ok(!rec(g.chat.at(-1)).events.some((e) => e.t === 'board.shown' || e.t === 'place.updated'), 'the reply reads nothing again');
        s = g.state();
        assert.equal(s.places[a1.place].known, 'reported');
        assert.match(s.places[a1.place].reports.at(-1).where, /^the Guild's notice: The Lost Survey Seal/);
        // the board and the catalog show the goal (no XP, no partial amount of the generator)
        // Nutzertest D4 (ENT-431): the place is where the thing was lost, a hint; its REACH no condition of the full goal
        // (until D4: "RECOVER brass survey seal (search: the collapsed tally hut); REACH the collapsed tally hut")
        assert.match(Guild.goalText(s, content, s.quests[q.id], { board: true }), /RECOVER brass survey seal \(lost at: the collapsed tally hut; found anywhere, it counts\); REACH the collapsed tally hut \(not needed for the full goal\) \(part: the hut reached\)/);
        whole(g, 'r281_v2_publication');
        // §5.4 (E-W3): a site under an established population takes its level span (nearest bound, noted); a dangerous
        // type without an established danger is standard (noted); an existing place is that place (no duplicate)
        const farm = Object.values(s.places).find((p) => p.name === 'Farm 1');
        const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: terms.VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 };
        const under = terms.variableListingWhy(s, content, need, { ...STONE, level: 6, anchors: [site('the old sheepfold', farm.id)] });
        assert.equal(under.why, null);
        assert.equal(under.plan.level, 1);
        assert.match(under.plan.audit.join('\n'), /quest level 6 set to 1, the nearest bound of the established danger there \(levels 1–1\)/);
        const loose = terms.variableListingWhy(s, content, need, { ...STONE, qtype: 'dangerous' });
        assert.equal(loose.plan.qtype, 'standard');
        assert.match(loose.plan.audit.join('\n'), /qtype dangerous set to standard: no established danger there/);
        const known = terms.variableListingWhy(s, content, need, { ...STONE, anchors: [site('Farm 1')] });
        assert.equal(known.plan.sites.a1.place, farm.id, 'an existing place by its name: that place, no second one');
        // the same thing at the same place in a later notice is the same anchor (N2); only one active contract per thing
        const s2 = structuredClone(s);
        const emitted = [];
        const emit = (e) => { applyEvent(s2, e); emitted.push(e); };
        const plan = terms.variableListingWhy(s2, content, need, structuredClone(SEAL)).plan;
        const again = terms.bookTerms(s2, content, need, structuredClone(SEAL), plan, 'quest.the_lost_survey_seal_2', emit);
        assert.deepEqual(again.anchors, q.anchors, 'existing identities first: a second notice of the same matter refers to the same anchors');
        assert.ok(!emitted.some((e) => e.t === 'anchor.established' || e.t === 'place.created'));
        s2.quests[q.id].status = 'active';
        assert.match(terms.variableListingWhy(s2, content, need, structuredClone(SEAL)).why, /brass survey seal is the thing of an active contract of his already/);
        // T05: a quest.detail never changes the terms (they are no field of a note)
        const notes = Object.keys(s.quests[q.id]).filter((k) => ['anchors', 'anchor_terms', 'objectives', 'tiers', 'settle'].includes(k));
        assert.equal(notes.length, 5);
    });
});

// ------------------------------------------------------------------------------------------------ 3. play
test('T06/T07/T08 (GPT-D-01, O7-A): REACH latches in event order only after acceptance and only at its place; the thing is bound only in its search area; marks read the goal; the turn-in pays the fixed amounts once per performance', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        await readBoard(g);
        await atHall(g);
        let q = v2Of(g);
        const place = g.state().anchors[q.anchors.site].place;
        // before he took it: the extractor's typed find is no binding (an ordinary thing of the story, a correction)
        const early = await g.reply('He wanders.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null, anchor: 'obj.q.the_lost_survey_seal.thing' }] });
        assert.ok(!g.state().anchors[q.anchors.thing].bound?.self, 'T07 R: no binding before acceptance');
        assert.ok(!g.state().objects['obj.q.the_lost_survey_seal.thing']);
        assert.ok(early.record.corrections?.some((c) => /is not brass survey seal of the contract/.test(c)) || (rec(g.chat.at(-1)).corrections || []).some((c) => /is not brass survey seal of the contract/.test(c)));
        // REACH before acceptance: no latch (T06 R)
        await say(g, '*I walk out to the collapsed tally hut*', GO(place, 'I walk out'));
        await g.reply('He looks at the hut.', { expected: { 1: { arrived: true, at: place, with: null } }, deltas: [] });
        assert.deepEqual(g.state().quests[q.id].latched, undefined, 'T06 R: an arrival before he took the contract does not count');
        await say(g, '*I go back to the hall*', GO(HALL, 'I go back'));
        await atHall(g, 'He is back.');
        await say(g, '*I take the seal contract*', { type: 'quest.accept', quest: q.id, quote: 'I take the seal contract' });
        await g.reply('The clerk logs it.');
        // elsewhere in the land: no latch ("reached" at another place of the same town)
        await say(g, '*I go to the market*', GO({ new: 'the market square' }, 'I go to the market'));
        await g.reply('He crosses the market.', { expected: { 1: { arrived: true, at: { new: { name: 'the market square', kind: 'site', parent: 'loc.alderwatch' } }, with: null } }, deltas: [] });
        assert.deepEqual(g.state().quests[q.id].latched, undefined, 'T06 R: another place of the land is not its place');
        // at its place after acceptance: latched in event order (after the arrival), the partial tier shows on the slip
        await say(g, '*I go to the collapsed tally hut*', GO(place, 'I go to the hut'));
        const arrive = await g.reply('He reaches the hut.', { expected: { 1: { arrived: true, at: place, with: null } }, deltas: [] });
        const ev = arrive.record.events;
        const moved = ev.findIndex((e) => e.t === 'scene.moved' && e.d.at === place), latched = ev.findIndex((e) => e.t === 'quest.objective');
        assert.ok(moved >= 0 && latched > moved, 'T06 G: latched after the arrival that shows it');
        assert.deepEqual({ ...ev[latched].d, turn: null }, { id: q.id, objective: 'o2', state: 'met', turn: null, seq: moved, at: place, by: 'scene.moved', perf: `reach:${place}:${ev[latched].d.turn}.${moved}` });
        let s = g.state();
        q = s.quests[q.id];
        assert.deepEqual(marks(s, q), [Guild.SLIP_PARTIAL('the hut reached')]);
        assert.equal(Guild.contractReady(s, content, q, { c: true }).ok, false, 'not ready: the seal is not found');
        // out of its search area: the typed find binds nothing (T07 R); in it, his search finds it (the shared check)
        const ref = `obj.q.${q.id.replace(/^quest\./, '')}.thing`;
        for (const w of ['the hut for the seal', 'the rubble for the seal', 'under the beams for the seal', 'the floor for the seal', 'the hearth for the seal', 'the corners for the seal', 'the roof for the seal', 'the doorway for the seal']) {
            await say(g, `*I search ${w}*`, { type: 'activity', kind: 'search', what: w, quote: `I search ${w}` });
            await g.reply('He searches.', { expected: { 1: { minutes: 20, done: true } }, deltas: [] });
            if (g.state().anchors[q.anchors.thing].bound?.self) break;
        }
        s = g.state();
        assert.equal(s.anchors[q.anchors.thing].bound.self.ref, ref, 'T07 G: found by his search in its area, the reserved identity');
        assert.deepEqual(s.objects[ref].holder, { loc: place });
        assert.deepEqual(s.objects[ref].for_quests, [q.id]);
        const check = rec(g.chat.findLast((m) => m.is_user)).events.find((e) => e.t === 'check.recorded');
        assert.equal(check.d.found, ref);
        assert.match(outcomeOf(g).actions[0], /SUCCESS — he finds brass survey seal \(obj\.q\.the_lost_survey_seal\.a2\), the thing of the contract "The Lost Survey Seal"/);
        // a second report of it is that thing, never a second one
        const twice = await g.reply('He looks at the seal again.', { expected: { 1: { minutes: 1, done: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null, anchor: ref }] });
        assert.deepEqual(twice.record.rejected.map((x) => x.rule), ['object_identity']);
        assert.equal(Object.values(g.state().objects).filter((o) => o.name === 'brass survey seal' && o.holder?.loc === place).length, 1, 'no second seal');
        // he takes it; then the way back and the turn-in in one message and ONE reply (GPT-D-01)
        await say(g, '*I pick up the seal*', { type: 'take', object: ref, quote: 'I pick up the seal' });
        await g.reply('He pockets the seal.', { expected: { 1: { taken: true } }, deltas: [] });
        s = g.state();
        assert.deepEqual(s.objects[ref].holder, { entity: 'pc' });
        assert.ok(marks(s, s.quests[q.id]).includes(Guild.SLIP_READY), 'READY once the thing is in his hands');
        const coin = s.entities.pc.sheet.gold;
        await say(g, '*I go back to the Guild hall and turn in the seal contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the seal contract' });
        // Arch-P3/4 (§13.4.2): "TURNS IN, when he reaches the Guild hall … on actual arrival the Guild pays 90 gold", settled by
        // the reply → coupled travel: the turn-in is settled with his turn (the same 90 gold, the thing handed over)
        assert.match(outcomeOf(g).actions[1], /TURNS IN — "The Lost Survey Seal": the world has established the contract outcome; the Guild accepts the turn-in and pays 90 gold\..*He hands over brass survey seal; the Guild takes it for its client/);
        const turnIn = g.chat.length - 1;
        await atHall(g, 'He hands over the seal.');
        s = g.state();
        const done = s.quests[q.id];
        assert.equal(done.status, 'completed');
        assert.equal(done.result, 'full');
        assert.deepEqual(done.perf, [`recover:${ref}`, q.latched.o2.perf]);
        assert.equal(s.entities.pc.sheet.gold, coin + 90, 'the amount fixed at publication');
        assert.deepEqual(s.objects[ref].holder, { consumed: 'guild' }, 'the Guild takes the thing for its client');
        // Arch-P3/4 (§13.4.2): the Quest XP in the reply's record → in his turn's record (settled there), once in both
        const back = rec(g.chat[turnIn]).events;
        assert.deepEqual(back.filter((e) => e.t === 'xp.changed').map((e) => [e.d.amount, e.d.quest]), [[q.settle.full.xp, q.id]], 'the Quest XP fixed at publication');
        assert.ok(!rec(g.chat.at(-1)).events.some((e) => ['xp.changed', 'coin.changed'].includes(e.t)), 'nothing settled twice');
        assert.deepEqual(marks(s, done), [Guild.SLIP_PARTIAL('the hut reached'), Guild.SLIP_READY, Guild.SLIP_DONE]);
        assert.deepEqual(slipOf(s, done).holder, { consumed: 'guild' });
        whole(g, 'r281_v2_play');
        // revision: without the reply that brought him to the hut, no latch; without the search, no seal (the fold of what is left)
        const at = g.chat.indexOf(g.chat.find((m) => rec(m)?.events?.some((e) => e.t === 'quest.objective')));
        const before = foldChat(g.chat.slice(0, at)).state;
        assert.equal(before.quests[q.id].latched, undefined);
        assert.ok(!before.objects[ref] && !before.anchors[q.anchors.thing].bound.self);
    });
});

test('GPT-D-01 and O7-A: arrival at the place and the turn-in at the hall in ONE reply; a second contract for the same performance pays its own wage, the Quest XP once; a halt stops the latch', async () => {
    const { OB: objectives } = built();
    await withForce(QUIET, async () => {
        const g = await member(board(STONE));
        const { q, at } = await (async () => {
            await readBoard(g);
            await atHall(g);
            const q = v2Of(g);
            await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
            await g.reply('The clerk logs it.');
            return { q, at: g.state().anchors[q.anchors.site].place };
        })();
        // one message: there and back, turned in on arrival; the reply shows both arrivals
        await say(g, '*I go to the boundary stone, come back to the Guild hall and turn in the contract*', GO(at, 'I go to the boundary stone'), GO(HALL, 'come back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the contract' });
        assert.match(outcomeOf(g).actions[2], /TURNS IN, when he reaches the Guild hall — "The Boundary Stone": the desk checks it on his arrival there \(now: he has not arrived at the boundary stone since he took the contract\); what this message's way shows before that counts/);
        const r = await g.reply('He sees the stone standing and walks back to the hall.', { expected: { 1: { arrived: true, at, with: null }, 2: { arrived: true, at: HALL, with: null } }, deltas: [] });
        const t = r.record.events.map((e) => e.t);
        assert.ok(t.indexOf('quest.objective') >= 0 && t.indexOf('quest.objective') < t.lastIndexOf('quest.status'), 'latched before the turn-in that depends on it, in the same reply');
        let s = g.state();
        assert.equal(s.quests[q.id].status, 'completed');
        assert.equal(s.quests[q.id].result, 'full');
        // O7-A: a later contract of another client for the same place pays its wage; the same performance no second Quest XP
        const s2 = structuredClone(s);
        const other = { ...structuredClone(s.quests[q.id]), id: 'quest.stone_again', title: 'The Stone Again', status: 'active', history: [{ turn: s.turn, status: 'active' }], result: undefined, perf: undefined, latched: { o1: { ...s.quests[q.id].latched.o1, turn: s.turn } } };
        s2.quests[other.id] = other;
        s2.scene.at = HALL;
        const out = [];
        const res = Guild.completeContract(s2, content, other, (e) => { applyEvent(s2, e); out.push(e); }, { c: true });
        assert.equal(res.ok, true);
        assert.equal(res.pay, 40);
        assert.equal(res.xp, 0, 'the same arrival at the same place: its Quest XP was paid already');
        assert.ok(!out.some((e) => e.t === 'xp.changed'));
        // the latch never behind a halt (D9, U1/U2): a PULSE halt or a trap that caught him, or the caller's halt position
        const l = { t: 'scene.moved', d: { at } };
        const fresh = structuredClone(s2);
        fresh.quests['quest.stone_again'].latched = undefined;
        fresh.quests['quest.stone_again'].status = 'active';
        assert.equal(objectives.latchEvents(fresh, [l]).length, 1);
        assert.equal(objectives.latchEvents(fresh, [{ t: 'pulse.rolled', d: { halt: true } }, l]).length, 0);
        assert.equal(objectives.latchEvents(fresh, [{ t: 'feature.set', d: { feature: { history: [{ what: 'sprung, it caught him' }] } } }, l]).length, 0);
        assert.equal(objectives.latchEvents(fresh, [{ t: 'pulse.rolled', d: { halt: false } }, l]).length, 1, 'a passing window is no halt');
        assert.equal(objectives.latchEvents(fresh, [l], { haltAt: 0 }).length, 0);
        // acceptance in the same record: by its position
        fresh.quests['quest.stone_again'].status = 'listed';
        assert.equal(objectives.latchEvents(fresh, [l, { t: 'quest.status', d: { id: 'quest.stone_again', from: 'listed', to: 'active', taker: 'pc' } }]).length, 0, 'an arrival before the acceptance');
        fresh.quests['quest.stone_again'].status = 'active';
        assert.equal(objectives.latchEvents(fresh, [{ t: 'quest.status', d: { id: 'quest.stone_again', from: 'listed', to: 'active', taker: 'pc' } }, l]).length, 1, 'an arrival after it');
        whole(g, 'r281_v2_one_reply');
    });
    // a halt on the road: the reply's claim to have got there is no arrival, nothing latches
    await withForce({ open: true, kind: 'danger' }, async () => {
        const g = await member(board(STONE));
        await withForce(QUIET, async () => {
            await readBoard(g);
            await atHall(g);
            await say(g, '*I take that contract*', { type: 'quest.accept', quest: v2Of(g).id, quote: 'I take that contract' });
            await g.reply('The clerk logs it.');
        });
        const q = v2Of(g);
        const at = g.state().anchors[q.anchors.site].place;
        await say(g, '*I go to the boundary stone*', GO(at, 'I go to the boundary stone'));
        await g.reply('Wolves block the road; he fights his way to the stone anyway.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        assert.equal(g.state().quests[q.id].latched, undefined, 'T06 R: nothing latches behind a halt');
    });
});

// ------------------------------------------------------------------------------------------------ 4. the goal's reading
test('§8.2/§8.4 (GPT-D-02, N12): a sale is no impossibility, a thing burnt is (UNFULFILLABLE, no payment); the adapters read the hunt and the clearance as the desk does; validation, log keys and the Prüfer guard the terms', async () => {
    const { T: terms, OB: objectives } = built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at } = await takenAndThere(g);
        // bound by the extractor's typed field in its search area (the shared check)
        const ref = `obj.q.${q.id.replace(/^quest\./, '')}.thing`;
        await say(g, '*I look through the hut*', { type: 'activity', kind: 'other', what: 'look through the hut', quote: 'I look through the hut' });
        await g.reply('Under a fallen beam lies a brass seal with the Office crest.', { expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null, anchor: ref }] });
        let s = g.state();
        assert.equal(s.anchors[q.anchors.thing].bound?.self?.ref, ref, 'bound through object.new anchor');
        assert.deepEqual(s.objects[ref].holder, { loc: at });
        // GPT-D-02: in another's hands it is no impossibility (he may get it back)
        const sold = structuredClone(s);
        sold.objects[ref].holder = { entity: 'pc' };
        assert.equal(Guild.contractReady(sold, content, sold.quests[q.id], { c: true }).ok, true);
        sold.objects[ref].holder = { entity: 'npc.someone' };
        const st = objectives.goalState(sold, content, sold.quests[q.id]);
        assert.equal(st.ready, false);
        assert.equal(st.impossible, false, 'a sale or a hand-over is no impossibility');
        // burnt: gone for good; UNFULFILLABLE on the slip, never a payment
        inject(g, [{ t: 'object.consumed', d: { id: ref, by: 'fire' } }]);
        s = g.state();
        const g2 = objectives.goalState(s, content, s.quests[q.id]);
        assert.equal(g2.impossible, true);
        const r = Guild.contractReady(s, content, s.quests[q.id], { c: true });
        assert.equal(r.ok, false);
        assert.equal(r.mode, 'v2_impossible');
        const m = [];
        Guild.slipMarks(s, content, (e) => m.push(e));
        assert.ok(m.some((e) => e.d.mark === Guild.SLIP_UNFULFILLABLE('brass survey seal is gone for good (fire)')));
        // validation: the terms by their formula, latches only after acceptance, a partial result only with a tier
        assert.deepEqual(terms.termsProblems(s, content), []);
        const bad = structuredClone(s);
        bad.quests[q.id].settle.partial.pay_gold = 46;
        assert.match(terms.termsProblems(bad, content).join('\n'), /settle is not the formula's/);
        const early = structuredClone(s);
        early.quests[q.id].latched.o2.turn = 0;
        assert.match(terms.termsProblems(early, content).join('\n'), /o2 latched before he took the contract/);
        const part = structuredClone(s);
        part.quests[q.id].tiers.partial = null;
        part.quests[q.id].settle.partial = null;
        part.quests[q.id].result = 'partial';
        assert.match(terms.termsProblems(part, content).join('\n'), /a partial result without a partial tier/);
        const lost = structuredClone(s);
        delete lost.anchors[q.anchors.site];
        assert.match(Validate.validateState(lost, content).join('\n'), /anchor a1 \(anchor\.q\.the_lost_survey_seal\.a1\) is in no stock/);
        // log keys and the Prüfer: an objective latches once, only of his active contract, only at its place
        const latch = rec(g.chat.find((x) => rec(x)?.events?.some((e) => e.t === 'quest.objective'))).events.find((e) => e.t === 'quest.objective');
        const scan = Validate.createLogScan();
        scan.events([latch], 'message 1');
        scan.events([latch], 'message 2');
        assert.match(scan.problems.join('\n'), /objective o2 of quest\.the_lost_survey_seal latched twice/);
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [latch], 'twice'), /objective latched twice/);
        const elsewhere = structuredClone(s);
        elsewhere.quests[q.id].latched = undefined;
        assert.throws(() => Pruefer.checkRecord(E, elsewhere, [{ ...latch, d: { ...latch.d, at: HALL } }], 'elsewhere'), /latched away from its place/);
        // the fold reads a latch for a contract that is not active as nothing (audit)
        const listed = structuredClone(s);
        listed.quests[q.id].status = 'listed';
        listed.quests[q.id].latched = undefined;
        applyEvent(listed, latch);
        assert.equal(listed.quests[q.id].latched, undefined);
        assert.match(listed.quests[q.id].audit.at(-1), /quest\.objective o2 refused/);
        whole(g, 'r281_v2_reading');
    });
    // the adapters (DEFEAT, CLEAR): the same reading as the desk's for the existing hunt and clearance
    const g = await member({ listings: [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR] });
    await readBoard(g);
    await atHall(g);
    const s = g.state();
    for (const q of Object.values(s.quests).filter((x) => x.status === 'listed')) {
        const a = structuredClone(s);
        a.quests[q.id].status = 'active';
        a.quests[q.id].taker = 'pc';
        a.quests[q.id].history.push({ turn: a.turn, status: 'active' });
        const blocks = objectives.blocksOf(a.quests[q.id]).map((o) => o.block);
        assert.deepEqual(blocks, q.clear ? ['CLEAR'] : ['DEFEAT']);
        assert.equal(objectives.goalState(a, content, a.quests[q.id]).ready, Guild.contractReady(a, content, a.quests[q.id], { c: true }).ok);
    }
});

// ------------------------------------------------------------------------------------------------ 5. the switch
test('The board profile switch only for new offers: a contract v2 published with it on is turned in and paid after it was switched off and a new count board was read', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await member(board(STONE));
        await readBoard(g);
        await atHall(g);
        const q = v2Of(g);
        await sayWith(g, { boardVariable: false }, '*I take that contract*', { type: 'quest.accept', quest: q.id });
        await g.reply('The clerk logs it.');
        // the next day, the switch off: a count board of the old shape, and its prompt without the slot
        inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test' } }]);
        g.boardAnswer = { listings: [hunt(6), hunt(7), hunt(8), hunt(9), CLEAR] };
        await sayWith(g, { boardVariable: false }, '*I read the board*', { type: 'board.read', rank: null });
        await g.reply('He reads the board.');
        const sys = g.calls.filter((c) => c.purpose === 'board').at(-1).messages[0].content;
        assert.ok(!/THE VARIABLE CONTRACT/.test(sys), 'switched off: the count profile\'s prompt');
        let s = g.state();
        assert.equal(Object.values(s.quests).filter((x) => x.status === 'listed' && x.source?.listed?.day === today(s)).length, 5);
        assert.ok(Object.values(s.quests).filter((x) => x.status === 'listed' && x.source?.listed?.day === today(s)).every((x) => x.terms_v !== 2));
        // the contract v2 stays his and is turned in and paid by the same handlers
        const at = s.anchors[q.anchors.site].place;
        await sayWith(g, { boardVariable: false }, '*I go to the boundary stone*', GO(at, 'I go to the boundary stone'));
        await g.reply('He reaches the stone.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        await sayWith(g, { boardVariable: false }, '*I go back and turn it in*', GO(HALL, 'I go back'), { type: 'quest.turn_in', quest: q.id });
        await atHall(g, 'He turns it in.');
        s = g.state();
        assert.equal(s.quests[q.id].status, 'completed');
        assert.equal(s.quests[q.id].result, 'full');
        assert.equal(s.quests[q.id].settle.full.pay_gold, 40);
        whole(g, 'r281_v2_switch');
    });
});

// ------------------------------------------------------------------------------------------------ .287 GPT-287-03
test('.287 GPT-287-03: a hunt at the place of a contract thing finds the beings it seeks, not the thing, from its first try; a search that names the thing beside them still finds it (until fc7a5c4d: the hunt found the seal)', async () => {
    built();
    await withForce(QUIET, async () => {
        // ADAPTED (Arch-P3, area model): a population hangs on an area, never on a place of its own; the hut of this notice
        // lies in Alderwatch's countryside (its Umland), where the serpents live (the notice names that parent)
        const g = await member(board({ ...SEAL, anchors: [site('the collapsed tally hut', 'loc.alderwatch.umland'), SEAL.anchors[1]] }));
        const { q, at } = await takenAndThere(g);
        // ditch serpents live in the ruin of the hut (a population of this place)
        const area = habitatOf(g.state(), at);
        assert.equal(area, 'loc.alderwatch.umland');
        inject(g, [{ t: 'place.updated', d: { id: area, set: { populations: [...(g.state().places[area].populations || []), { anchor: 'serpent', species: 'ditch serpent', levels: [1, 3] }] } } }]);
        const was = content.rules.checks.difficulty_scores.moderate;
        content.rules.checks.difficulty_scores.moderate = 0.0001; // every search succeeds
        try {
            await say(g, '*I search the hut for ditch serpents*', { type: 'activity', kind: 'search', what: 'the hut for ditch serpents', quote: 'I search the hut for ditch serpents' });
            // ADAPTED (N10-01, ENT-443): an ordinary hunt, no roll, the hunt's own line
            assert.match(outcomeOf(g).actions[0], /HUNT — an ordinary hunt, no roll → SUCCESS — he finds ditch serpent here/);
            assert.doesNotMatch(outcomeOf(g).actions[0], /seal/);
            await g.reply('He searches the rubble for serpents.', { expected: { 1: { minutes: 20, done: true } }, deltas: [] });
            assert.ok(!g.state().anchors[q.anchors.thing].bound?.self, 'the seal stays unfound');
            // the combined search names it beside them: found, the thing of the contract
            await say(g, '*I search the hut for ditch serpents and the seal*', { type: 'activity', kind: 'search', what: 'the hut for ditch serpents and the seal', quote: 'I search the hut for ditch serpents and the seal' });
            assert.match(outcomeOf(g).actions[0], /SUCCESS — he finds brass survey seal \(obj\.q\.the_lost_survey_seal\.a2\), the thing of the contract "The Lost Survey Seal"/);
            await g.reply('Under a beam lies the brass seal.', { expected: { 1: { minutes: 20, done: true } }, deltas: [] });
            assert.ok(g.state().anchors[q.anchors.thing].bound?.self);
        } finally { content.rules.checks.difficulty_scores.moderate = was; }
    });
});
