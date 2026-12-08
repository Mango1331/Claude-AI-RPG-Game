// .281 Etappe 12 Teil A – the prerequisites of D1a and the anchor core G-M0 (Fachplan D §3–§6, §9, §14 D1a, §17 and both
// supplements of 01.12.2026; Fachplan G §2, §12, §14 TG01–TG03; Dungeonreview R1, R2, R5, V3; ENT-117/118/120/121/123–125,
// ENT-174, ENT-287, ENT-351). Played through the product's host path where it matters (tests/v4/patch8_lib.js: scripted
// planner and extractor answers, seed 7), no provider, no network.
//  1. ENT-351 / R1: a board booked for a hall the reply never reached is the world's, not his knowledge: its hunting
//     grounds stay unknown, its notices are in no catalog or narrator listing as read; arrival and reading in one reply
//     (no extra turn) make them known in event order, as new notices, without a second generator call; revision.
//  2. R2: the reducer takes only the steps of a contract's status (QUEST_STEPS): it ends only from active, the same
//     status again is a repetition (nothing changes), any other step is refused there and by the Prüfer.
//  3. R5: a contract's thing and a thing bound to an anchor survive the generic reset of a Dungeon level; a real loss
//     stays a loss; an ordinary leftover still goes with the reset.
//  4. The anchor core (TG01–TG03): one stock for D and G, established once (a second one of the same thing is that one),
//     bound only under the shared rules (active contract, search area, a world event of the step, no halt, one identity),
//     the find interface (never by a report), the visibility filter per audience, ownership (the engine's alone),
//     validation, log keys, the Prüfer, save/reload and revision.
//  5. The one mixed reading of new rare draws (G-K4, TECH-18, ENT-284/295): uniform, its fields independent, existing
//     draws unchanged.
//  6. V3 and the stable exclusive key: run-time readers read the booked fields only; a contract booked without them gets
//     them once at its booking's fold; the exclusive key of a clearance (dungeon/level) is apart from the credit of the
//     clear (its instance, .281 Etappe 3).
// "until .280" marks a case red on 502b4c76 (the anchor core itself is new mechanics: a Sollnachweis).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, inject, lastUser, outcomeOf, linesOf, GO, CATA } from './patch8_lib.js';
import { foldChat, messageEvents, rec, turnBlock } from '../../src/host.js';
import { applyEvent, emptyState } from '../../src/state.js';
import { buildCatalog } from '../../src/v4/catalog.js';
import { activeClearConflict } from '../../src/v4/guild.js';
import { clearOf } from '../../src/v4/living.js';
import { eventKind, engineOwned, ownershipViolation, stateRegions, effectViolation } from '../../src/v4/ownership.js';
import { hash32 } from '../../src/util.js';
import * as Rng from '../../src/rng.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
// the anchor core is new in this stage: on an older build its tests say so (the other tests show their red cause)
const A = await import('../../src/v4/anchors.js').catch(() => null);
const core = () => { assert.ok(A, 'the anchor core (src/v4/anchors.js) is not in this build'); return A; };
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const days = (g, n) => inject(g, [{ t: 'time.advanced', d: { minutes: n * 1440, why: 'test' } }]);
const since = (g, i) => g.chat.slice(i).flatMap((m) => rec(m)?.events || []);
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });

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
/** A registered Alaric strong enough for the Catacombs (the precondition ends at message g.from). */
async function member() {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    return g;
}

// ------------------------------------------------------------------------------------------------ 1. ENT-351 / R1
test('ENT-351 (R1): a board booked for a hall the reply never reached is no knowledge of his; arrival and reading in one reply make it known in event order, as new notices, without a second generator call', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        g.listings = [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR];
        // he sets off to read the board, and the reply leaves him on the verge
        await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        const first = g.chat.length - 1;
        assert.match(outcomeOf(g).actions[1], /^2\. READS the Novice board, when he reaches the Guild hall/);
        // this turn's own narrator listing carries the notices the reading shows if the reply reaches the hall (no extra turn)
        assert.match(turnBlock(g.chat, first, content).context.text, /quest\.cull_the_wolf_at_farm_1: Cull the wolf at Farm 1 \[listed\]/);
        await g.reply('He lingers on the verge, watching the carts go by.');
        let s = g.state();
        const listed = Object.values(s.quests).filter((q) => q.status === 'listed');
        assert.equal(listed.length, 5, 'the Guild\'s board stays as published: no board lost, no second generator call later');
        assert.equal(g.calls.filter((c) => c.purpose === 'board').length, 1);
        const hunts = listed.filter((q) => q.hunt);
        assert.equal(hunts.length, 4);
        // until .280: "reported" from the booking on, also without the reading
        for (const q of hunts) assert.equal(s.places[q.hunt.at].known, 'unknown', `until .280: ${q.hunt.at} known by report without any reading`);
        assert.ok(!since(g, first).some((e) => e.t === 'board.shown'));
        assert.ok(listed.every((q) => !q.shown));
        // the planner's catalog lists no notice as read on a board elsewhere (until .280: all five)
        assert.deepEqual((buildCatalog(s, content, { known: true, c: true }).known || []).map((x) => x.id), [], 'until .280: the five unread notices were listed as known');
        // the narrator of a later turn in town is not told them as official offers he knows (until .280 it was)
        await say(g, '*I wonder which contracts the Guild board holds today*');
        const ask = g.chat.length - 1;
        const told = turnBlock(g.chat, ask, content).context.text;
        assert.match(told, /OFFICIAL GUILD OFFERS/);
        assert.ok(!/Cull the wolf at Farm \d \[listed\]/.test(told), 'until .280: the unread notices were told as official listings');
        await g.reply('He wonders.');
        // arrival and reading in one reply: no extra turn, the same notices, new to him
        await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        assert.equal(g.calls.filter((c) => c.purpose === 'board').length, 1, 'no second generator call');
        assert.match(outcomeOf(g).actions[1], /these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up/, '.287 (GPT-U26-03): already posted, new to him only; until .280: "the notices posted earlier today, the same as before, nothing new"');
        const at = g.chat.length;
        const r = await g.reply('He walks into the hall and reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
        const t = r.record.events.map((e) => e.t);
        const moved = t.indexOf('scene.moved'), shown = t.indexOf('board.shown');
        assert.ok(moved >= 0 && moved < shown, 'arrival before the reading');
        const reported = r.record.events.map((e, i) => [e, i]).filter(([e]) => e.t === 'place.updated' && e.d.set?.known === 'reported');
        assert.equal(reported.length, 4);
        assert.ok(reported.every(([, i]) => i > shown), 'the hunting grounds known after the reading, in event order');
        s = g.state();
        for (const q of hunts) {
            assert.equal(s.places[q.hunt.at].known, 'reported');
            assert.match(s.places[q.hunt.at].reports.at(-1).where, /^the Guild's notice: Cull the wolf at Farm/);
            assert.ok(s.quests[q.id].shown);
        }
        // revision: without the reply that brought him there, nothing of it is known (the fold of what is left)
        const before = foldChat(g.chat.slice(0, at)).state;
        for (const q of hunts) assert.equal(before.places[q.hunt.at].known, 'unknown');
        assert.ok(hunts.every((q) => !before.quests[q.id].shown));
        whole(g, 'r281_board_knowledge');
    });
});

// ------------------------------------------------------------------------------------------------ 2. R2
test('R2: the reducer takes only the steps of a status; a contract ends only from active; the same status again changes nothing; the Prüfer refuses any other step', () => {
    const s = emptyState();
    const q = { id: 'quest.r2', title: 'R2 contract', kind: 'guild_contract', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, objectives: [], proof: [], status: 'listed', taker: null, history: [{ turn: 0, status: 'listed' }], details: [], notes: [], source: { branch: 'loc.alderwatch' } };
    applyEvent(s, { t: 'quest.created', d: { quest: q } });
    const step = (from, to, more = {}) => applyEvent(s, { t: 'quest.status', d: { id: q.id, from, to, ...more } });
    step('listed', 'completed');
    assert.equal(s.quests[q.id].status, 'listed', 'until .280: a listing completed without ever being his');
    assert.match(s.quests[q.id].audit.at(-1), /quest\.status listed → completed refused/);
    step('listed', 'active', { taker: 'pc' });
    assert.equal(s.quests[q.id].status, 'active');
    const n = s.quests[q.id].history.length;
    step('active', 'active', { taker: 'pc' });
    assert.equal(s.quests[q.id].history.length, n, 'until .280: the same status again was a second history entry');
    step('active', 'completed');
    assert.equal(s.quests[q.id].status, 'completed');
    const done = s.quests[q.id].history.length;
    step('completed', 'completed');
    assert.equal(s.quests[q.id].history.length, done, 'a second completion is a repetition, nothing more');
    step('completed', 'failed');
    step('completed', 'active');
    assert.equal(s.quests[q.id].status, 'completed', 'until .280: a completed contract failed or became active again');
    // private work keeps the steps it always had (its giver may close an offered job)
    const p = { id: 'quest.p', title: 'Mend the fence', kind: 'private', status: 'offered', history: [], details: [], notes: [] };
    applyEvent(s, { t: 'quest.created', d: { quest: p } });
    applyEvent(s, { t: 'quest.status', d: { id: p.id, from: 'offered', to: 'completed' } });
    assert.equal(s.quests[p.id].status, 'completed');
    // the Prüfer refuses the step in a record
    assert.ok(E.validate.questStepAllowed, 'the step check is not in this build');
    const t = emptyState();
    applyEvent(t, { t: 'quest.created', d: { quest: q } });
    assert.throws(() => Pruefer.checkRecord(E, t, [{ t: 'quest.status', d: { id: q.id, from: 'listed', to: 'completed' } }], 'r2'), /quest status step listed → completed/);
    Pruefer.checkRecord(E, t, [{ t: 'quest.status', d: { id: q.id, from: 'listed', to: 'active', taker: 'pc' } }], 'r2');
    assert.throws(() => Pruefer.checkRecord(E, t, [{ t: 'quest.status', d: { id: q.id, from: 'active', to: 'active' } }], 'r2'), /quest status step active → active/);
});

// ------------------------------------------------------------------------------------------------ 3. R5
test('R5: a contract\'s thing and a thing bound to an anchor survive the generic reset of the level; a real loss stays a loss; an ordinary leftover goes with the reset', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        const S1 = g.state().scene.at;
        const thing = (id, name, more = {}) => ({ t: 'object.created', d: { object: { id, name, kind: 'item', stack: false, qty: 1, unit: null, holder: { loc: S1 }, marks: [], for_quests: [], source: { turn: g.state().turn, how: 'story' }, ...more } } });
        const job = { id: 'quest.ledger', title: 'Fetch the tally ledger', kind: 'private', status: 'active', taker: 'pc', history: [], details: [], notes: [] };
        inject(g, [{ t: 'quest.created', d: { quest: job } }, thing('obj.test.urn', 'cracked urn'), thing('obj.test.ledger', 'tally ledger', { for_quests: [job.id] })]);
        let bound = null;
        if (A) {
            // two things of the world's anchors, found here (a world anchor needs no contract), one of them burnt since
            const s = g.state();
            for (const [slug, name] of [['bronze_censer', 'bronze censer'], ['wax_tablet', 'wax tablet']]) {
                const id = `anchor.w.valedorn_crown.${slug}`;
                const est = A.establishAnchorEvents(s, { id, owner: { kind: 'world' }, kind: 'object', origin: 'content', place: CATA, spec: { name } }, { by: 'content' });
                assert.equal(est.error, undefined);
                inject(g, est.events);
                const b = A.bindAnchorEvents(g.state(), id, { how: 'object.new', at: S1, evidence: `a ${name} in the niche` });
                assert.equal(b.error, undefined, b.error);
                inject(g, b.events);
            }
            bound = ['obj.w.valedorn_crown.bronze_censer', 'obj.w.valedorn_crown.wax_tablet'];
            inject(g, [{ t: 'object.consumed', d: { id: bound[1], by: 'fire' } }]);
        }
        await walk(g, CATA, { text: '*I go up to the chapel*', prose: 'The chapel.' });
        await walk(g, 'loc.alderwatch', { text: '*I go back to Alderwatch*', prose: 'Alderwatch.' });
        days(g, 4);
        const i = g.chat.length;
        await walk(g, CATA, { text: '*I go to the catacombs again*', prose: 'The chapel again.' });
        assert.equal(since(g, i).filter((e) => e.t === 'dungeon.reset').length, 1, 'the level renewed');
        const s = g.state();
        assert.deepEqual(s.objects['obj.test.urn'].holder, { consumed: 'dungeon_reset' }, 'an ordinary leftover goes with the reset');
        assert.deepEqual(s.objects['obj.test.ledger'].holder, { loc: S1 }, 'until .280: the contract\'s ledger was consumed by the reset');
        const A2 = core();
        assert.deepEqual(s.objects[bound[0]].holder, { loc: S1 }, 'the anchored censer survives the reset');
        assert.deepEqual(s.objects[bound[1]].holder, { consumed: 'fire' }, 'a real loss stays a loss');
        assert.ok(!since(g, i).some((e) => e.t === 'object.consumed' && [bound[0], 'obj.test.ledger'].includes(e.d.id)));
        // the burnt tablet is never made again: the binding stays, establishing it anew is the same anchor
        assert.deepEqual(A2.bindAnchorEvents(s, 'anchor.w.valedorn_crown.wax_tablet', { how: 'search', at: CATA }), { events: [], ref: bound[1], already: true });
        assert.equal(A2.establishAnchorEvents(s, { id: 'anchor.w.valedorn_crown.wax_tablet', owner: { kind: 'world' }, kind: 'object', origin: 'content', place: CATA, spec: { name: 'wax tablet' } }).events.length, 0);
        whole(g, 'r281_r5');
    });
});

// ------------------------------------------------------------------------------------------------ 4. the anchor core
test('Ankerkern (G-M0, TG01–TG03): one stock, established once, bound under the shared rules, found never by a report, seen by audience, the engine\'s alone, validated, revised with its message', async () => {
    const { establishAnchorEvents, bindAnchorEvents, foundEvents, anchorsHere, inScope, anchorScope, questAnchorId, reservedObjectId, anchorProblems, SITE } = core();
    await withForce(QUIET, async () => {
        const g = await member();
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        const Q = 'quest.the_lost_survey_seal';
        const OW = 'realm.valedorn_crown.old_workings';
        // a place of the world he has not learned of (as a Guild hunting ground before its reading) and a contract
        inject(g, [
            { t: 'place.created', d: { place: { id: OW, name: 'the old workings', kind: 'site', parent: 'realm.valedorn_crown', realm: 'realm.valedorn_crown', tags: [], known: 'unknown', reports: [], by: 'guild' } } },
            { t: 'quest.created', d: { quest: { id: Q, title: 'The Lost Survey Seal', kind: 'guild_contract', client: 'Survey Office', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 40, objectives: [], proof: [], status: 'listed', taker: null, history: [], details: [], notes: [], source: { branch: 'loc.alderwatch' } } } },
            { t: 'board.refreshed', d: { key: 'loc.alderwatch|Novice', branch: 'loc.alderwatch', rank: 'Novice', day: 1, listings: [Q] } },
        ]);
        let s = g.state();
        // the world's own site anchor of the Catacombs comes first; the contract's site of the same place is that anchor (TG03)
        const W = 'anchor.w.valedorn_crown.old_crown_catacombs';
        const w = establishAnchorEvents(s, { id: W, owner: { kind: 'world' }, kind: SITE, origin: 'content', place: CATA }, { by: 'content' });
        assert.deepEqual(w.events.map((e) => e.t), ['anchor.established']);
        inject(g, w.events);
        s = g.state();
        const a1 = establishAnchorEvents(s, { id: questAnchorId(Q, 'a1'), owner: { kind: 'quest', quest: Q, key: 'a1' }, kind: SITE, origin: 'guild', place: CATA });
        assert.deepEqual([a1.events.length, a1.id, a1.reused], [0, W, true], 'TG03: the contract references the world anchor, no duplicate');
        const a2id = questAnchorId(Q, 'a2');
        const a2 = establishAnchorEvents(s, { id: a2id, owner: { kind: 'quest', quest: Q, key: 'a2' }, kind: 'object', origin: 'guild', place: CATA, spec: { name: 'brass survey seal', desc: 'a palm-sized seal with the Office mark' } });
        assert.equal(a2.id, a2id);
        const hidden = establishAnchorEvents(s, { id: 'anchor.w.valedorn_crown.old_workings', owner: { kind: 'world' }, kind: SITE, origin: 'content', place: OW });
        inject(g, [...a2.events, ...hidden.events]);
        s = g.state();
        assert.equal(s.anchors[a2id].reserved, reservedObjectId(a2id));
        assert.equal(s.anchors[a2id].reserved, 'obj.q.the_lost_survey_seal.a2');
        assert.ok(!s.objects['obj.q.the_lost_survey_seal.a2'], 'a reserved identity is no thing of the world before its binding (O2-B)');
        // TG01: established once; the same again books nothing, the fold reads a repetition as nothing
        assert.equal(establishAnchorEvents(s, s.anchors[a2id]).events.length, 0);
        const once = structuredClone(s);
        applyEvent(once, a2.events[0]);
        assert.deepEqual(once.anchors, s.anchors);
        // invalid records stay out of the stock
        for (const [bad, why] of [
            [{ id: 'anchor.q.other.a1', owner: { kind: 'quest', quest: Q, key: 'a1' }, kind: SITE, origin: 'guild', place: 'loc.alderwatch' }, /a contract's anchor is anchor\.q\.the_lost_survey_seal\.a1/],
            [{ id: 'anchor.w.valedorn_crown.ilsa', owner: { kind: 'world' }, kind: 'person', origin: 'content', place: CATA }, /anchor kind person is not built/],
            [{ id: 'anchor.w.valedorn_crown.nowhere', owner: { kind: 'world' }, kind: SITE, origin: 'content', place: 'realm.nowhere' }, /no place of the world/],
            [{ id: 'anchor.w.valedorn_crown.lamp', owner: { kind: 'world' }, kind: 'object', origin: 'content', place: CATA, spec: { name: 'lamp' }, reserved: 'obj.x' }, /reserved identity/],
        ]) assert.match(establishAnchorEvents(s, bad).error, why);
        // the search area: the anchor's place and every place under it
        assert.ok(anchorScope(s, a2id).includes(CATA));
        assert.ok(inScope(s, a2id, CATA) && !inScope(s, a2id, 'loc.alderwatch'));
        // visibility before acceptance: the player and the planner see no reserved thing; the narrator and the extractor
        // see it only once it may be bound (his active contract); a site only where its place is known to him
        const ids = (audience, at = CATA) => anchorsHere(s, at, { audience }).map((x) => x.id).sort();
        assert.deepEqual(ids('player'), [W]);
        assert.deepEqual(ids('narrator'), [W]);
        assert.deepEqual(ids('player', OW), [], 'S09: an anchor of a place he has not learned of is never shown');
        assert.deepEqual(ids('engine'), [a2id, W]);
        // TG02: the binding rules
        assert.match(bindAnchorEvents(s, a2id, { how: 'object.new', at: CATA }).error, /not his active one/, 'a contract\'s own anchor before he took it');
        inject(g, [{ t: 'quest.status', d: { id: Q, from: 'listed', to: 'active', taker: 'pc' } }]);
        s = g.state();
        assert.deepEqual(anchorsHere(s, CATA, { audience: 'extractor' }).find((x) => x.id === a2id).reserved, 'obj.q.the_lost_survey_seal.a2');
        assert.ok(anchorsHere(s, CATA, { audience: 'narrator' }).some((x) => x.id === a2id && !x.reserved));
        assert.ok(!anchorsHere(s, CATA, { audience: 'planner' }).some((x) => x.id === a2id));
        assert.match(bindAnchorEvents(s, a2id, { how: 'object.new', at: 'loc.alderwatch' }).error, /not to be found at/);
        assert.match(bindAnchorEvents(s, a2id, { how: 'object.new', at: CATA, halted: true }).error, /a halt came before it/);
        assert.match(bindAnchorEvents(s, a2id, { how: 'narration', at: CATA }).error, /needs a world event of the step/);
        assert.match(bindAnchorEvents(s, W, { how: 'search', at: CATA }).error, /a place of the world: nothing to bind/);
        const contract = { anchors: { a1: W, a2: a2id }, anchor_terms: { a2: { disclose: 'spec', scope: ['a1'] } } };
        assert.ok(inScope(s, a2id, CATA, { contract }));
        // the find is a message of its own (the revision below takes it back alone)
        await say(g, '*I search the ash by the altar*');
        await g.reply('He sifts the ash by the altar.');
        const k = g.chat.length - 1;
        s = g.state();
        const bind = bindAnchorEvents(s, a2id, { how: 'object.new', at: CATA, seq: 2, evidence: 'a brass seal in the ash', contract });
        assert.deepEqual(bind.events.map((e) => e.t), ['object.created', 'anchor.bound']);
        assert.deepEqual(bind.events[0].d.object.for_quests, [Q]);
        assert.deepEqual(bind.events[0].d.object.holder, { loc: CATA });
        assert.equal(bind.events[0].d.object.source.how, 'anchor');
        inject(g, bind.events);
        s = g.state();
        assert.equal(s.anchors[a2id].bound.self.ref, 'obj.q.the_lost_survey_seal.a2');
        assert.deepEqual(bindAnchorEvents(s, a2id, { how: 'search', at: CATA }), { events: [], ref: 'obj.q.the_lost_survey_seal.a2', already: true }, 'bound once');
        assert.ok(anchorsHere(s, CATA, { audience: 'player' }).some((x) => x.id === a2id && x.bound), 'once bound, a thing of the world like any other');
        // one identity each: the seal is no other anchor's thing
        const other = establishAnchorEvents(s, { id: 'anchor.w.valedorn_crown.office_seal', owner: { kind: 'world' }, kind: 'object', origin: 'content', place: CATA, spec: { name: 'office seal' } });
        inject(g, other.events);
        s = g.state();
        assert.match(bindAnchorEvents(s, 'anchor.w.valedorn_crown.office_seal', { how: 'search', at: CATA, ref: 'obj.q.the_lost_survey_seal.a2' }).error, /is already brass survey seal/);
        // a thing the story showed before, identified now as an anchor's: bound to it, its reserved identity stays unused
        const lampAnchor = establishAnchorEvents(s, { id: 'anchor.w.valedorn_crown.brass_lamp', owner: { kind: 'world' }, kind: 'object', origin: 'content', place: CATA, spec: { name: 'brass lamp' } });
        inject(g, [...lampAnchor.events, { t: 'object.created', d: { object: { id: 'obj.test.lamp', name: 'brass lamp', kind: 'item', stack: false, qty: 1, unit: null, holder: { loc: CATA }, marks: [], for_quests: [], source: { turn: s.turn, how: 'story' } } } }]);
        s = g.state();
        const lamp = bindAnchorEvents(s, 'anchor.w.valedorn_crown.brass_lamp', { how: 'search', at: CATA, ref: 'obj.test.lamp' });
        assert.deepEqual(lamp.events.map((e) => [e.t, e.d.ref]), [['anchor.bound', 'obj.test.lamp']]);
        inject(g, lamp.events);
        s = g.state();
        assert.ok(!s.objects['obj.w.valedorn_crown.brass_lamp'], 'its reserved identity stays unused');
        // the find interface (GPT-FG-01): a report is no find of his own; a find once per stage
        assert.match(foundEvents(s, W, { stage: 'located', how: 'report' }).error, /a report is no find of his own/);
        const found = foundEvents(s, W, { stage: 'located', how: 'search', at: CATA });
        assert.deepEqual(found.events.map((e) => e.t), ['anchor.found']);
        inject(g, found.events);
        assert.deepEqual(foundEvents(g.state(), W, { stage: 'located', how: 'search', at: CATA }), { events: [], already: true });
        // ownership: the engine's alone; no extractor delta writes it
        assert.equal(eventKind(bind.events[1], s), 'anchors');
        assert.equal(engineOwned('anchors'), true);
        // .281 Etappe 12 Teil B (D1a; Fachplan D §6.3, §7.3): object.new reaches the stock only through the gate of the
        // engine's binding check (its typed field anchor, world.js bindReported); until Teil B it had no gate at all. A
        // delta that did not pass the check still writes nothing there
        assert.match(ownershipViolation({ kind: 'delta', type: 'object.new', granted: new Set() }, bind.events[1], s), /object\.new wrote anchors \(anchor\.bound\) without passing its gate anchor\.bind/);
        assert.equal(ownershipViolation({ kind: 'delta', type: 'object.new', granted: new Set(['anchor.bind']) }, bind.events[1], s), null);
        assert.match(ownershipViolation({ kind: 'delta', type: 'fact', granted: new Set(['anchor.bind']) }, bind.events[1], s), /fact wrote anchors \(anchor\.bound\), which it does not own/);
        const was = structuredClone(foldChat(g.chat.slice(0, k)).state);
        const after = structuredClone(was);
        for (const e of bind.events) applyEvent(after, e);
        assert.match(effectViolation({ kind: 'delta', type: 'object.new', granted: new Set() }, bind.events[1], stateRegions(was), stateRegions(after)), /anchors/);
        // validation: the whole fold holds none of the forbidden shapes; each corruption is named
        s = g.state();
        assert.deepEqual(anchorProblems(s), []);
        const twice = structuredClone(s);
        twice.anchors['anchor.w.valedorn_crown.office_seal'].bound.self = { ref: 'obj.q.the_lost_survey_seal.a2', how: 'existing' };
        assert.match(anchorProblems(twice).join('\n'), /obj\.q\.the_lost_survey_seal\.a2 is bound to two anchors/);
        const loose = structuredClone(s);
        loose.objects['obj.w.valedorn_crown.office_seal'] = { ...loose.objects['obj.q.the_lost_survey_seal.a2'], id: 'obj.w.valedorn_crown.office_seal' };
        assert.match(anchorProblems(loose).join('\n'), /obj\.w\.valedorn_crown\.office_seal is a thing of the world without the binding/);
        const orphan = structuredClone(s);
        delete orphan.quests[Q];
        assert.match(Validate.validateState(orphan, content).join('\n'), /anchor anchor\.q\.the_lost_survey_seal\.a2 belongs to no contract/);
        // log keys and the Prüfer: established, bound and found once in the whole log
        const scan = Validate.createLogScan();
        scan.events([a2.events[0]], 'message 1');
        scan.events([a2.events[0]], 'message 2');
        assert.match(scan.problems.join('\n'), /anchor anchor\.q\.the_lost_survey_seal\.a2 established twice \(first at message 1\)/);
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [bind.events[1]], 'twice'), /anchor bound twice/);
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [{ t: 'anchor.found', d: { id: 'anchor.w.valedorn_crown.old_workings', stage: 'located', how: 'report' } }], 'report'), /by a report/);
        // revision: without the message of the binding the seal is no thing of the world and the anchor unbound; reload
        const prefix = foldChat(g.chat.slice(0, k)).state;
        assert.ok(!prefix.objects['obj.q.the_lost_survey_seal.a2'] && !prefix.anchors[a2id].bound.self);
        whole(g, 'r281_anchor_core');
    });
});

// ------------------------------------------------------------------------------------------------ 5. the mixed reading
test('G-K4 (TECH-18, ENT-284/295): the one mixed reading of new draws is uniform and its fields independent; hash32 and the Dice read as before', () => {
    assert.ok(Rng.mixedIndex, 'the mixed reading is not in this build');
    const chi2 = (counts, n) => { const exp = n / counts.length; return counts.reduce((a, c) => a + (c - exp) ** 2 / exp, 0); };
    // keys that differ only at their end (the case where FNV-1a read by its low bits fails, Fachplan I Probe P1)
    const N = 20000, K = 16;
    const one = Array(K).fill(0), seeds = Array(K).fill(0);
    for (let i = 0; i < N; i++) one[Rng.mixedIndex(`12345|realm.duskreach.place_${i}|specialty`, K)]++;
    for (let s = 0; s < N; s++) seeds[Rng.mixedIndex(`${s}|realm.duskreach.millford|custom`, K)]++;
    // chi-square, 15 degrees of freedom: 37.7 is p = 0.001
    assert.ok(chi2(one, N) < 37.7, `uniform over ids: chi2 ${chi2(one, N).toFixed(1)}`);
    assert.ok(chi2(seeds, N) < 37.7, `uniform over seeds: chi2 ${chi2(seeds, N).toFixed(1)}`);
    // two fields of the same key are independent (256 cells, 255 degrees of freedom: 330.5 is p = 0.001)
    const pairs = Array(K * K).fill(0), plain = Array(K * K).fill(0);
    const low = (key) => parseInt(hash32(key), 16) % K;
    for (let i = 0; i < N; i++) {
        const id = `7|realm.duskreach.organic_${i}`;
        pairs[Rng.mixedIndex(`${id}|specialty`, K) * K + Rng.mixedIndex(`${id}|custom`, K)]++;
        plain[low(`${id}|specialty`) * K + low(`${id}|custom`)]++;
    }
    assert.ok(chi2(pairs, N) < 330.5, `independent fields: chi2 ${chi2(pairs, N).toFixed(1)}`);
    assert.ok(chi2(plain, N) > 10 * 330.5, 'the reason: the plain low-bit reading couples the fields');
    // weights and a rare chance (1–5 %)
    const w = [0, 0, 0];
    for (let i = 0; i < N; i++) w[Rng.mixedWeighted(`w|${i}`, [2, 1, 1])]++;
    assert.ok(Math.abs(w[0] / N - 0.5) < 0.02 && Math.abs(w[1] / N - 0.25) < 0.02, JSON.stringify(w));
    for (const pct of [1, 3, 5]) {
        let hits = 0;
        for (let i = 0; i < N; i++) if (Rng.mixedChance(`rare|anchor.w.duskreach.pool|${i}`, pct)) hits++;
        assert.ok(Math.abs(hits / N * 100 - pct) < 0.5, `${pct} %: ${hits}`);
    }
    assert.equal(Rng.mixedIndex('same key', 7), Rng.mixedIndex('same key', 7), 'deterministic');
    // the existing draws are untouched: hash32 and the Dice give what they gave on 502b4c76
    assert.equal(hash32('abc'), '1a47e90b');
    assert.equal(hash32('board quest.cull_the_wolf'), hash32('board quest.cull_the_wolf'));
    const d = new Rng.Dice(7, 0);
    assert.deepEqual([d.d100('x'), d.d100('y'), d.int(1, 6, 'z')], [98, 81, 5]);
    assert.equal(Rng.uniform(7, 0), 0.9733221032656729);
});

// ------------------------------------------------------------------------------------------------ 6. V3, the stable key
test('V3 and the stable exclusive key: run-time readers read the booked fields only; a contract booked without them gets them once at its booking; the exclusive key is apart from the credit of the clear', async () => {
    const g = await member();
    const s = g.state();
    const words = { id: 'quest.old_clear', title: 'Clear the upper level', kind: 'guild_contract', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, status: 'active', taker: 'pc', history: [], details: [], notes: [], source: { branch: 'loc.alderwatch' },
        objectives: [{ id: 'o1', verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1', status: 'open' }], proof: [] };
    // the reader itself reads no words (until .280 it read the level from them at every call)
    assert.equal(clearOf(s, words), null, 'until .280: the level read from the contract\'s words at run time');
    // a contract booked without the field (an older campaign's) gets it once, at the fold of its booking
    const t = structuredClone(s);
    applyEvent(t, { t: 'quest.created', d: { quest: words } });
    assert.deepEqual(t.quests[words.id].clear, { dungeon: CATA, floor: 1 });
    assert.deepEqual(clearOf(t, t.quests[words.id]), { dungeon: CATA, floor: 1 });
    // its booked field decides, whatever its words say later
    t.quests[words.id].objectives[0].where = 'Old Crown Catacombs, level 2';
    assert.deepEqual(clearOf(t, t.quests[words.id]), { dungeon: CATA, floor: 1 });
    // the stable exclusive key is the level's, the credit is the instance's
    assert.ok(Guild.clearKey, 'the stable key is not in this build');
    assert.equal(Guild.clearKey(t.quests[words.id]), `clear:${CATA}:1`);
    assert.equal(Guild.clearCreditKey(t.quests[words.id]), null, 'no clear yet');
    const credited = { ...t.quests[words.id], clear_credit: { dungeon: CATA, floor: 1, instance: 'l1c2', cycle: 2, turn: 9, minute: 100 } };
    assert.equal(Guild.clearCreditKey(credited), `clear:${CATA}:1:l1c2`);
    assert.equal(Guild.clearKey(credited), `clear:${CATA}:1`, 'the renewal of the level changes the credit, never the key');
    const second = { ...words, id: 'quest.second_clear', status: 'listed', taker: null, clear: { dungeon: CATA, floor: 1 } };
    applyEvent(t, { t: 'quest.created', d: { quest: second } });
    t.meta.ruleset = 2;
    assert.equal(activeClearConflict(t, t.quests[second.id])?.id, words.id, 'one active contract per level, by its key');
});
