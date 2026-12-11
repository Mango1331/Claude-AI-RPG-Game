// .281 Etappe 12 Teil C – D1a: progress, partial settlement, pay and context (Fachplan D §7.2, §8.2–§8.5, §8.7, §9.4,
// §10, §14 D1a, §15 T09–T15/T17, §17 O4-C/O5-C/O7-A/O8-A; Fachplan E §D2; ENT-120, ENT-121, ENT-123–125).
// Played through the product's host path where it matters (tests/v4/patch8_lib.js: scripted planner, extractor and Board
// generator answers, seed 7), no provider, no network.
//  1. T10/T09/T11/T15: the partial tier is settled only on his explicit choice (the typed field partial of quest.turn_in);
//     without it the desk names the tier and its amount and settles nothing; the amounts are the ones fixed at
//     publication (a later content change computes nothing again); a partial result is no contract for promotion; a
//     revision of the reply that settled it books it once.
//  2. T12/T10 (N12): a world event that makes the goal impossible pays nothing; with the partial tier reached the contract
//     stays his and his turn-in is the authorized hand-over of the tier; without one it fails at once (no penalty, the
//     slip stays); a full tier met is settled in full also when he asked for the part; the story cannot fail a contract
//     v2; validation, log keys and the Prüfer.
//  3. O4-C: giving up settles nothing, also with the tier reached (the line names it); a clearly stated combined wish in
//     one message settles the tier, the abandonment is part of it.
//  4. T14 (K1.1, O5-C): a half agreement takes half of what the Guild actually paid; a fixed fee stays as agreed; the
//     ordinary shares split the rest of the paid amount (User21 fixture). §10.1: a latched objective is work of the
//     members actually with him (host path), the payout shares by it.
//  5. The context register: only the pursued contract's data in the scene core, every other as a short line, the rules
//     once, caps; the quest pane's goal lines with ✓ and the partial tier.
//  6. T17: the board prompt and the generator's answer measured (estimateTokens) against fixed upper bounds.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync, LLM } from '../../src/v4/runtime.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import * as Party from '../../src/party_rewards.js';
import { buildContext } from '../../src/context.js';
import { applyEvent } from '../../src/state.js';
import { today } from '../../src/v4/domain.js';
import { estimateTokens } from '../../src/util.js';
import { setFactEvents } from '../../src/knowledge.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const E = await engineAt();
const T = await import('../../src/v4/contract_terms.js').catch(() => null);
const REGISTER = (await import('../../src/context_sources.js').catch(() => null))?.REGISTER; // .281 Etappe 8
const built = () => assert.ok(T && typeof Guild.contractSettlement === 'function', 'the partial settlement of a contract v2 (guild.js contractSettlement) is not in this build');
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
const SOLE = { ...SEAL, partial: null };
const board = (variable) => ({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable, fallback_hunt: hunt(4) });
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);
const OBJ = { kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null };

/** A registered, strong Alaric whose Board generator answers g.boardAnswer (precondition ends at g.from). */
async function member(answer) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    g.boardAnswer = answer;
    const ask = g.llm;
    g.llm = async (req) => (req.purpose === 'board' ? JSON.stringify(g.boardAnswer) : ask(req));
    return g;
}
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const v2Of = (g) => Object.values(g.state().quests).find((q) => q.terms_v === 2);
/** He reads the board, takes the contract v2 and walks to its place: its REACH latches (the partial tier of SEAL). */
async function takenAndThere(g) {
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await atHall(g);
    const q = v2Of(g);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.a1].place;
    await say(g, '*I go to the collapsed tally hut*', GO(at, 'I go to the collapsed tally hut'));
    await g.reply('He reaches the hut.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { q: g.state().quests[q.id], at, ref: `obj.q.${q.id.replace(/^quest\./, '')}.a2` };
}
/** The extractor's typed find of the contract's thing in its search area (the shared binding check). */
const findSeal = (g, ref) => say(g, '*I look through the hut*', { type: 'activity', kind: 'other', what: 'look through the hut', quote: 'I look through the hut' })
    .then(() => g.reply('Under a fallen beam lies a brass seal with the Office crest.', { expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', ...OBJ, anchor: ref }] }));
const backAtHall = async (g) => { await say(g, '*I walk back to the Guild hall*', GO(HALL, 'I walk back to the Guild hall')); await atHall(g, 'He is back at the hall.'); };
const turnIn = (q, more = {}) => ({ type: 'quest.turn_in', quest: q.id, quote: 'I turn in the seal contract', ...more });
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
const coinOf = (g) => g.state().entities.pc.sheet.gold;
const eventsOf = (g, i = g.chat.length - 1) => rec(g.chat[i])?.events || [];

// ------------------------------------------------------------------------------------------------ 1. his choice
test('T10/T09/T11/T15 (ENT-120 O4-C, E-B2): the partial tier only on his explicit choice; without it the desk names the option and settles nothing; the amounts as fixed at publication; no promotion credit; a revision books it once', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q } = await takenAndThere(g);
        let s = g.state();
        assert.ok(s.quests[q.id].latched?.o2, 'the hut reached after he took the contract');
        assert.deepEqual(marks(s, q), [Guild.SLIP_PARTIAL('the hut reached')]);
        await backAtHall(g);
        // T10 R: the full goal is still possible; his plain turn-in settles nothing, the desk names the tier and its amount
        const coin = coinOf(g);
        await say(g, '*I turn in the seal contract*', turnIn(q));
        const plain = outcomeOf(g).actions[0];
        assert.match(plain, /the desk does not settle it, brass survey seal has not been found\. The clerk names his option: its partial tier "the hut reached" is reached; settled at his explicit choice it pays 45 gold and \d+ Quest XP and ends the contract as partially fulfilled/);
        assert.match(plain, /Nothing is settled now; the contract stays his and active\./);
        assert.deepEqual(eventsOf(g).filter((e) => e.t === 'proof.checked').map((e) => [e.d.ok, e.d.mode]), [[false, 'v2_open']]);
        assert.ok(!eventsOf(g).some((e) => ['coin.changed', 'xp.changed', 'quest.status'].includes(e.t)), 'no payment, no XP, no status');
        await g.reply('The clerk taps the slip and names the part.');
        assert.equal(coinOf(g), coin);
        assert.equal(g.state().quests[q.id].status, 'active');
        // T10 G, T09: his explicit choice (the typed field) settles the tier by the amounts fixed at publication: a content
        // change after the publication computes nothing again (floor 50 %, fixed)
        const fixed = structuredClone(g.state().quests[q.id].settle);
        assert.deepEqual(fixed.partial, { pay_gold: 45, xp: Math.floor(fixed.full.xp / 2) });
        const was = content.rules.xp.quest_base_per_level;
        content.rules.xp.quest_base_per_level = was * 3;
        try {
            await say(g, '*I settle for the part I did*', turnIn(q, { partial: true, quote: 'I settle for the part I did' }));
        } finally { content.rules.xp.quest_base_per_level = was; }
        assert.match(outcomeOf(g).actions[0], /the Guild settles its partial tier "the hut reached" \(his explicit choice\) and pays 45 gold, the amount fixed on its notice; the contract ends here as partially fulfilled: no full payout, no item, no promotion credit\..* The slip shows the partial tier reached; nothing is handed over\./);
        const ev = eventsOf(g);
        assert.deepEqual(ev.filter((e) => e.t === 'proof.checked').map((e) => [e.d.ok, e.d.mode]), [[true, 'v2_partial']]);
        assert.deepEqual(ev.filter((e) => e.t === 'xp.changed').map((e) => [e.d.amount, e.d.quest]), [[fixed.partial.xp, q.id]], 'the XP fixed at publication, never recomputed');
        assert.deepEqual(ev.filter((e) => e.t === 'transaction.completed' && e.d.from === 'guild').map((e) => e.d.gold), [45]);
        await g.reply('The clerk counts out the coins for the part.');
        s = g.state();
        const done = s.quests[q.id];
        assert.equal(done.status, 'completed');
        assert.deepEqual([done.result, done.tier, done.perf], ['partial', 'the hut reached', [q.latched.o2.perf]]);
        assert.equal(coinOf(g), coin + 45);
        assert.deepEqual(marks(s, done), [Guild.SLIP_PARTIAL('the hut reached'), Guild.SLIP_SETTLED_PARTIAL]);
        assert.ok(!marks(s, done).includes(Guild.SLIP_DONE));
        assert.ok(!s.objects[`obj.q.${q.id.replace(/^quest\./, '')}.a2`], 'no item, no thing of the contract handed out (O8-A)');
        // T11 (N14): a partial result is no contract for promotion; a full one is; a contract without a result as before
        const count = (st) => Number(/(\d+)\/\d+ Novice contracts/.exec(Guild.promotion(st, content).text)[1]);
        assert.equal(count(s), 0);
        const full = structuredClone(s);
        full.quests[q.id].result = 'full';
        assert.equal(count(full), 1);
        delete full.quests[q.id].result;
        assert.equal(count(full), 1, 'a contract completed before contract v2 counts as before');
        whole(g, 'r281_settle_choice');
    });
    // T15, T13: the turn-in on arriving at the hall in the reply, his report to the clerk there; a revision of that reply
    // books nothing, the new reply once
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at } = await takenAndThere(g);
        // what he knows (a test's precondition): a fact of the hut, a secret of it, a fact without a bearing on the contract
        const s0 = g.state();
        const fact = (id, s, o, more = {}) => setFactEvents(s0, { id, s, p: 'state', o, source: { kind: 'narration' }, importance: 0.5, ...more });
        inject(g, [...fact('f.hut.roof', at, 'its roof fell in'), ...fact('f.hut.cache', at, 'a cache under the floor', { visibility: 'secret' }), ...fact('f.town.mill', 'loc.alderwatch', 'the mill wheel is broken'),
            ...['f.hut.roof', 'f.hut.cache', 'f.town.mill'].map((about) => ({ t: 'knowledge.gained', d: { who: 'pc', about, stance: 'knows', source: 'witnessed', turn: s0.turn, minute: s0.clock.minute } }))]);
        const coin = coinOf(g);
        // Arch-P3/4 (§13.4.2): the partial turn-in waiting for his arrival ("TURNS IN, when he reaches the Guild hall … on actual
        // arrival the Guild pays 45 gold"), settled by the reply → a coupled travel: his way and the turn-in booked in their
        // order at the command, before the story; 45 gold once, as before; the reply discarded keeps it (the message's booking)
        await say(g, '*I go back to the Guild hall and settle for the part I did*', GO(HALL, 'I go back to the Guild hall'), turnIn(q, { partial: true, quote: 'settle for the part I did' }));
        assert.match(outcomeOf(g).actions[1], /^2\. TURNS IN — "The Lost Survey Seal": the Guild settles its partial tier "the hut reached" \(his explicit choice\) and pays 45 gold, the amount fixed on its notice/);
        assert.equal(g.state().quests[q.id].result, 'partial', 'booked at the command');
        assert.equal(coinOf(g), coin + 45, 'paid at the command');
        const clerk = { seq: 1, type: 'person.new', ref: 'hall_clerk', name: 'Hessa', role: 'clerk', desc: ['grey-haired clerk'], armed: null, present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null };
        const settle = () => g.reply('Hessa the clerk notes his report and pays the part.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [clerk] });
        await settle();
        assert.equal(g.state().quests[q.id].result, 'partial');
        assert.equal(coinOf(g), coin + 45);
        // T13 (N4): the report: no secret, nothing unrelated is told to anyone
        // Arch-P3/4 (§13.4.2): the clerk the reply shows learns f.hut.roof (the report on his arrival in the reply) → the report
        // is part of the booking at the command, for the desk staff known then (none here; world.js settledAt fills only for a
        // settlement in the reply): Hessa, introduced by the reply, is told nothing (FLAG in the ledger, knowledge, not P)
        const hessa = Object.values(g.state().entities).find((e) => e.name === 'Hessa').id;
        assert.ok(hessa);
        assert.deepEqual(g.chat.flatMap(messageEvents).filter((e) => e.t === 'knowledge.gained' && e.d.source === 'told:pc' && ['f.hut.cache', 'f.town.mill'].includes(e.d.about)), []);
        g.chat.pop();
        // Arch-P3/4 (§13.4.2): the reply discarded settled nothing ('active', coin) → the booking of his message stands
        assert.equal(g.state().quests[q.id].status, 'completed', 'the reply discarded: the booking of his message stands');
        assert.equal(coinOf(g), coin + 45);
        const before = structuredClone(g.state());
        await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
        assert.deepEqual(g.state(), before, 'regenerating books nothing of its own');
        await settle();
        assert.equal(g.state().quests[q.id].result, 'partial');
        assert.equal(coinOf(g), coin + 45, 'settled once');
        whole(g, 'r281_settle_revision');
    });
});

// ------------------------------------------------------------------------------------------------ 2. impossibility
test('T12/T10 (N12, ENT-120): an impossible goal pays nothing by itself; with the tier reached his turn-in hands it in; without one the contract fails at once, no penalty, the slip stays; a full tier is settled in full; the story cannot fail it', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, ref } = await takenAndThere(g);
        await findSeal(g, ref);
        await say(g, '*I pick up the seal*', { type: 'take', object: ref, quote: 'I pick up the seal' });
        await g.reply('He pockets the seal.', { expected: { 1: { taken: true } }, deltas: [] });
        // a full tier met is settled in full, also where he asked for the part (the choice is ignored)
        const s0 = structuredClone(g.state());
        const out = [];
        const full = Guild.completeContract(s0, content, s0.quests[q.id], (e) => { applyEvent(s0, e); out.push(e); }, { c: true, partial: true });
        assert.deepEqual([full.ok, full.result, full.pay], [true, 'full', 90]);
        assert.deepEqual(s0.objects[ref].holder, { consumed: 'guild' });
        // the seal burns in his pack (a world event of the engine's, a test's precondition): the next reply books the
        // impossibility with its cause, pays nothing; the tier is reached, so the contract stays his
        const coin = coinOf(g);
        inject(g, [{ t: 'object.consumed', d: { id: ref, by: 'fire' } }]);
        await say(g, '*I stare at the molten brass*', { type: 'activity', kind: 'other', what: 'stare at the brass', quote: 'I stare at the molten brass' });
        await g.reply('Only a lump of brass is left.', { expected: { 1: { minutes: 1, done: true } }, deltas: [] });
        let ev = eventsOf(g);
        assert.deepEqual(ev.filter((e) => e.t === 'quest.impossible').map((e) => [e.d.id, e.d.objective, e.d.cause]), [[q.id, 'o1', { t: 'object.consumed', id: ref, by: 'fire' }]]);
        assert.ok(!ev.some((e) => e.t === 'quest.status' || e.t === 'coin.changed' || e.t === 'xp.changed'), 'T12/O4-C: no payment and no end by the world event');
        let s = g.state();
        assert.equal(s.quests[q.id].status, 'active');
        assert.equal(coinOf(g), coin);
        assert.ok(marks(s, q).includes(Guild.SLIP_UNFULFILLABLE('brass survey seal is gone for good (fire)')));
        // his turn-in without the field: the authorized hand-over of the reached tier (N3)
        await say(g, '*I go back to the Guild hall and turn in the seal contract*', GO(HALL, 'I go back to the Guild hall'), turnIn(q));
        // Arch-P3/4 (§13.4.2): "is ready for settlement … on actual arrival the Guild pays 45 gold" → a coupled travel: the
        // hand-over of the tier booked at the command, 45 gold once (below, after the reply, unchanged)
        assert.match(outcomeOf(g).actions[1], /^2\. TURNS IN — "The Lost Survey Seal": the Guild settles its partial tier "the hut reached" \(the full goal can no longer be met; his turn-in hands in what was reached\) and pays 45 gold/);
        await atHall(g, 'He reports the loss at the desk.');
        s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.quests[q.id].result, s.quests[q.id].tier], ['completed', 'partial', 'the hut reached']);
        assert.equal(coinOf(g), coin + 45);
        whole(g, 'r281_settle_impossible_tier');
    });
    await withForce(QUIET, async () => {
        const g = await member(board(SOLE));
        const { q, ref } = await takenAndThere(g);
        await findSeal(g, ref);
        const coin = coinOf(g), rank = g.state().guild.membership.rank;
        inject(g, [{ t: 'object.consumed', d: { id: ref, by: 'fire' } }]);
        await say(g, '*I watch the hut burn*', { type: 'activity', kind: 'other', what: 'watch the hut burn', quote: 'I watch the hut burn' });
        await g.reply('The hut burns down with everything in it.', { expected: { 1: { minutes: 10, done: true } }, deltas: [] });
        const ev = eventsOf(g);
        const imp = ev.findIndex((e) => e.t === 'quest.impossible'), fail = ev.findIndex((e) => e.t === 'quest.status' && e.d.to === 'failed');
        assert.ok(imp >= 0 && fail > imp, 'N12: no partial tier: the impossibility, then failed at once');
        let s = g.state();
        assert.equal(s.quests[q.id].status, 'failed');
        assert.equal(coinOf(g), coin, 'T12 R: no money penalty');
        assert.equal(s.guild.membership.rank, rank, 'T12 R: no rank penalty');
        assert.deepEqual(slipOf(s, q).holder, { entity: 'pc' }, 'the slip stays with him as a reminder');
        assert.ok(marks(s, q).includes(Guild.SLIP_UNFULFILLABLE('brass survey seal is gone for good (fire)')));
        // T12 R: no completion after the destruction
        await backAtHall(g);
        // (a failed contract is no QUESTS id the planner may name any more: his words name none)
        await say(g, '*I turn in the seal contract*', turnIn(q, { quest: null }));
        assert.match(outcomeOf(g).actions[0], /CANNOT TURN IN — he has no active Guild contract\./);
        await g.reply('The clerk shakes his head.');
        assert.equal(g.state().quests[q.id].status, 'failed');
        // the story cannot fail a contract v2 (only the engine finds its goal impossible): refused with a correction
        s = g.state();
        whole(g, 'r281_settle_failed');
        // validation, log keys and the Prüfer
        const latch = eventsOf(g, g.chat.findIndex((m) => (rec(m)?.events || []).some((e) => e.t === 'quest.impossible'))).find((e) => e.t === 'quest.impossible');
        const scan = Validate.createLogScan();
        scan.events([latch], 'message 1');
        scan.events([latch], 'message 2');
        assert.match(scan.problems.join('\n'), /objective o1 of quest\.the_lost_survey_seal found impossible twice/);
        const alive = structuredClone(s);
        alive.quests[q.id].status = 'active';
        alive.quests[q.id].impossible = undefined;
        alive.objects[ref].holder = { entity: 'pc' };
        assert.throws(() => Pruefer.checkRecord(E, alive, [latch], 'no cause'), /impossibility without its cause in the world/);
        const unfounded = structuredClone(s);
        unfounded.quests[q.id].status = 'active';
        unfounded.quests[q.id].impossible = undefined;
        assert.throws(() => Pruefer.checkRecord(E, unfounded, [{ t: 'quest.status', d: { id: q.id, from: 'active', to: 'failed' } }], 'unfounded'), /contract v2 failed without an impossibility/);
        assert.match(T.termsProblems({ ...unfounded, quests: { ...unfounded.quests, [q.id]: { ...unfounded.quests[q.id], status: 'failed' } } }).join('\n'), /failed without an impossibility/);
    });
    // the story's quest.close failed of a contract v2 is refused (the engine finds the impossibility, N12)
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q } = await takenAndThere(g);
        await say(g, '*I search around*', { type: 'activity', kind: 'other', what: 'search around', quote: 'I search around' });
        const r = await g.reply('The seal must be lost forever.', { expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'quest.close', quest: q.id, status: 'failed', by: 'narration', depends_on: null }] });
        assert.ok((r.record.rejected || []).some((x) => x.rule === 'guild_failure'), JSON.stringify(r.record.rejected));
        assert.equal(g.state().quests[q.id].status, 'active');
        whole(g, 'r281_settle_story_failure');
    });
});

// ------------------------------------------------------------------------------------------------ 3. giving up
test('O4-C: giving up settles nothing, also with the tier reached (named in the line); a combined wish in one message settles the tier and the abandonment is part of it', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q } = await takenAndThere(g);
        await backAtHall(g);
        const coin = coinOf(g);
        await say(g, '*I give up the seal contract*', { type: 'quest.abandon', quest: q.id, quote: 'I give up the seal contract' });
        assert.match(outcomeOf(g).actions[0], /GIVES UP — "The Lost Survey Seal" at the Guild desk.*No payout, no Quest XP, not completed\. Its partial tier "the hut reached" was reached but is not settled: giving up pays nothing/);
        assert.ok(!eventsOf(g).some((e) => ['coin.changed', 'xp.changed', 'transaction.completed'].includes(e.t)));
        await g.reply('The clerk strikes it.');
        assert.equal(g.state().quests[q.id].status, 'abandoned');
        assert.equal(coinOf(g), coin);
        whole(g, 'r281_settle_abandon');
    });
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q } = await takenAndThere(g);
        await backAtHall(g);
        const coin = coinOf(g);
        // the abandonment named first: it is part of the settlement he chose in the same message (no second turn); the
        // engine reads the typed field, never his words
        await say(g, '*I am done with this job; pay me for the part I did*', { type: 'quest.abandon', quest: q.id, quote: 'I am done with this job' }, turnIn(q, { partial: true, quote: 'pay me for the part I did' }));
        assert.match(outcomeOf(g).actions[0], /GIVES UP — "The Lost Survey Seal": part of settling its partial tier in this message; nothing is given up on its own\./);
        assert.match(outcomeOf(g).actions[1], /the Guild settles its partial tier "the hut reached" \(his explicit choice\)/);
        assert.ok(!eventsOf(g).some((e) => e.t === 'quest.status' && e.d.to === 'abandoned'));
        await g.reply('The clerk pays the part.');
        const s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.quests[q.id].result], ['completed', 'partial']);
        assert.equal(coinOf(g), coin + 45);
        whole(g, 'r281_settle_combined');
    });
});

// ------------------------------------------------------------------------------------------------ 4. the party
test('T14 (K1.1, ENT-121 O5-C): a half agreement takes half of what the Guild actually paid; a fixed fee stays as agreed; the ordinary shares split the rest (User21 fixture)', () => {
    const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
    const Q = 'quest.clear_glimmerdeep_grotto_level_1', DORAN = 'npc.doran', OTHERS = ['npc.brenna', 'npc.sera', 'npc.tam'];
    const base = foldChat(chat, 43).state;
    const terms = (s, t) => Object.assign(Object.values(s.party.agreements).find((x) => x.who === DORAN).terms, t);
    const settle = (t, pool) => {
        const s = structuredClone(base);
        terms(s, t);
        const coin = s.entities.pc.sheet.gold;
        s.entities.pc.sheet.gold = coin + pool; // what the Guild paid him
        Party.settleQuest(s, (e) => applyEvent(s, e), s.quests[Q], pool);
        const paid = (who) => Object.values(s.party.claims).filter((r) => r.source === Q && r.who === who).reduce((n, r) => n + r.paid, 0);
        return { paid, kept: s.entities.pc.sheet.gold - coin };
    };
    // T14 R/G: half of the paid 25 cp (the partial tier of a 50 cp contract), never half of the notice's 50
    const half = settle({ half: true }, 25);
    assert.equal(half.paid(DORAN), 12);
    assert.equal(OTHERS.map(half.paid).reduce((a, b) => a + b, 0) + half.kept, 13, 'the ordinary shares split the rest of what was paid');
    assert.equal(Party.questFee(base.quests[Q], { half: true }, 25), 12);
    assert.equal(Party.questFee(base.quests[Q], { half: true }), 25, 'the agreement\'s own terms: half of the notice\'s payout');
    // the full payout: as before (.277 K1.1)
    assert.equal(settle({ half: true }, 50).paid(DORAN), 25);
    // O5-C: a fixed fee stays as agreed, also above the partial amount; nothing is cut afterwards
    const fee = settle({ gold: 20 }, 25);
    assert.equal(fee.paid(DORAN), 20);
    assert.equal(OTHERS.map(fee.paid).reduce((a, b) => a + b, 0) + fee.kept, 5);
    // the product path: a partial settlement of a contract v2 shares out its paid partial amount (completeContract)
    const s = structuredClone(base);
    terms(s, { half: true });
    const q = s.quests[Q];
    s.anchors = { 'anchor.q.clear_glimmerdeep_grotto_level_1.a1': { id: 'anchor.q.clear_glimmerdeep_grotto_level_1.a1', kind: 'site', origin: 'guild', place: s.scene.at, owner: { kind: 'quest', quest: Q, key: 'a1' } } };
    Object.assign(q, { terms_v: 2, family: 'reach', clear: undefined, anchors: { a1: 'anchor.q.clear_glimmerdeep_grotto_level_1.a1' },
        objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1', what: 'x', status: 'open' }, { id: 'o2', block: 'REACH', anchor: 'a1', what: 'y', status: 'open' }],
        tiers: { full: [['o1', 'o2']], partial: { name: 'part', needs: ['o1'], share: 50 } }, settle: { full: { pay_gold: 50, xp: 100 }, partial: { pay_gold: 25, xp: 50 }, promotion: 'full_only' },
        latched: { o1: { turn: s.turn, perf: 'reach:x:1.0' } } });
    const out = [];
    const r = Guild.completeContract(s, content, q, (e) => { applyEvent(s, e); out.push(e); }, { c: true, partial: true });
    assert.deepEqual([r.ok, r.pay, r.result], [true, 25, 'partial']);
    assert.equal(Object.values(s.party.claims).filter((x) => x.source === Q && x.who === DORAN).reduce((n, x) => n + x.paid, 0), 12);
});

test('§10.1 (K1.1, GPT-D-03): a latched objective is work of Alaric and of the members actually with him; the payout shares by that work', async () => {
    built();
    const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
        task: 'Go to the boundary stone and see whether it still stands.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
        anchors: [site('the boundary stone')], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
    await withForce(QUIET, async () => {
        const g = await member(board(STONE));
        await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        await g.reply('He reads the board; Brenna waits by the door.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 2, type: 'person.new', ref: 'brenna', name: 'Brenna', role: 'adventurer', desc: ['a sword-hand'], armed: 'a sword', present: true, relevant: true, threat: false, at: HALL, band: 'SHORT', distinct_from: null }] });
        const s = g.state();
        const q = v2Of(g);
        const brenna = Object.values(s.entities).find((e) => e.name === 'Brenna').id;
        // she follows him (a test's precondition: the party's own booking is tested elsewhere)
        inject(g, [{ t: 'party.member', d: { who: brenna, mode: 'follow', at: HALL, source: { actor: 'pc', quote: 'join me', turn: s.turn, at: HALL }, previous: 0, combat: true } }]);
        await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
        await g.reply('The clerk logs it.');
        const at = g.state().anchors[q.anchors.a1].place;
        await say(g, '*We go to the boundary stone*', GO(at, 'We go to the boundary stone'));
        await g.reply('They reach the stone together.', { expected: { 1: { arrived: true, at, with: [brenna] } }, deltas: [] });
        const ev = eventsOf(g);
        const latched = ev.find((e) => e.t === 'quest.objective');
        assert.deepEqual(ev.filter((e) => e.t === 'quest.party_work').map((e) => [e.d.source, e.d.members]), [[latched.d.perf, ['pc', brenna]]], 'the work of those actually with him, by its performance key');
        await say(g, '*We walk back to the Guild hall and I turn in the stone contract*', GO(HALL, 'We walk back to the Guild hall'), turnIn(q, { quote: 'I turn in the stone contract' }));
        await g.reply('The clerk pays out.', { expected: { 1: { arrived: true, at: HALL, with: [brenna] } }, deltas: [] });
        const done = g.state();
        assert.equal(done.quests[q.id].result, 'full');
        assert.deepEqual(Object.values(done.party.claims).filter((x) => x.source === q.id).map((x) => [x.who, x.amount]), [[brenna, 20]], 'her ordinary share of the 40 gold');
        whole(g, 'r281_settle_party_work');
    });
});

// ------------------------------------------------------------------------------------------------ 5. context and pane
test('Context register (Fachplan D §7.2): the pursued contract\'s data in the scene core, every other as a short line, the rules once, caps; the quest pane\'s goal lines', async () => {
    built();
    const { questsModel } = await import('../../src/ui/model/panes.js');
    const { questsHtml } = await import('../../src/ui/view/hub.js');
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, at } = await takenAndThere(g);
        const s = structuredClone(g.state());
        // a second active contract v2 elsewhere in the land (not pursued here)
        const farm = Object.values(s.places).find((p) => p.name === 'Farm 1');
        s.anchors['anchor.q.the_boundary_stone.a1'] = { ...structuredClone(s.anchors[q.anchors.a1]), id: 'anchor.q.the_boundary_stone.a1', place: farm.id, owner: { kind: 'quest', quest: 'quest.the_boundary_stone', key: 'a1' } };
        s.quests['quest.the_boundary_stone'] = { ...structuredClone(s.quests[q.id]), id: 'quest.the_boundary_stone', title: 'The Boundary Stone', family: 'reach', anchors: { a1: 'anchor.q.the_boundary_stone.a1' },
            objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1', what: 'Farm 1', status: 'open' }], tiers: { full: [['o1']], partial: null }, settle: { full: { pay_gold: 40, xp: 10 }, partial: null, promotion: 'full_only' }, latched: undefined };
        for (const plan of [true, false]) {
            const c = buildContext(s, content, { input: 'I look around the hut.', outcome: null, contextPlan: plan });
            const scene = c.sections.find((x) => x.name === 'contract_scene');
            assert.ok(scene, `the scene core holds the pursued contract (plan ${plan})`);
            assert.match(c.text, /CONTRACT "The Lost Survey Seal" \(ACTIVE, pursued in this scene\): its client wants: The survey seal is back with the Survey Office\. RECOVER brass survey seal \(search area: the collapsed tally hut\): not yet found; REACH the collapsed tally hut: reached\. Partial tier "the hut reached": reached\./);
            assert.match(c.text, /SEARCH AREA here: brass survey seal \(a palm-sized brass seal with the Office crest\) of this contract may be found here; where and in what state is open\./);
            assert.ok(!/CONTRACT "The Boundary Stone" \(ACTIVE, pursued/.test(c.text), 'the other contract: no scene data');
            assert.match(c.text, /- CONTRACT "The Boundary Stone" \(ACTIVE\): REACH Farm 1 \(not yet reached since he took the contract\) — partial tier: none \| payout 40 gold for the full goal; paid only by the Guild at his turn-in/);
            assert.match(c.text, /- CONTRACT "The Lost Survey Seal" \(ACTIVE\): RECOVER brass survey seal \(not yet found\); REACH the collapsed tally hut \(reached\) — partial tier: the hut reached \(reached\) \| payout 90 gold for the full goal, 45 gold for its partial tier only at his explicit choice or with the full goal impossible/);
            assert.equal(c.text.split('CONTRACTS (engine):').length - 1, 1, 'the rules once');
            assert.ok(scene.tokens <= REGISTER.get('contract_scene').kappe.tokens, `scene core within its cap (${scene.tokens})`);
        }
        // away from its sites the contract is no scene core, only its short line
        const away = structuredClone(s);
        away.scene.at = HALL;
        const c = buildContext(away, content, { input: 'I wait.', outcome: null });
        assert.ok(!c.sections.some((x) => x.name === 'contract_scene'));
        assert.match(c.text, /- CONTRACT "The Lost Survey Seal" \(ACTIVE\)/);
        assert.equal(REGISTER.get('contract_scene').kappe.entries, 2);
        // the quest pane and the HUD: each objective with ✓ once met, the partial tier and its amount
        const pane = questsModel(g.state(), content).find((x) => x.id === q.id);
        // Nutzertest D4 (ENT-431): lost at a place, found anywhere; the REACH no condition of the full goal (until D4:
        // "Bergen: brass survey seal (Suchgebiet: the collapsed tally hut)", "Aufsuchen: the collapsed tally hut")
        assert.deepEqual(pane.goals.map((x) => [x.text, x.done]), [['Bergen: brass survey seal (verloren bei: the collapsed tally hut; ein Fund anderswo zählt auch)', false], ['Aufsuchen: the collapsed tally hut (für das volle Ziel nicht nötig)', true]]);
        assert.deepEqual(pane.partial, { name: 'the hut reached', reached: true, pay: 45 });
        const html = questsHtml([pane]);
        assert.match(html, /<li>✓ Aufsuchen: the collapsed tally hut \(für das volle Ziel nicht nötig\)<\/li>/);
        assert.match(html, /Teilstufe: the hut reached — erreicht; auf ausdrücklichen Wunsch abrechenbar \(45 gold\)/);
        assert.match(Guild.goalText(g.state(), content, g.state().quests[q.id]), /REACH the collapsed tally hut \(not needed for the full goal\): done ✓ \(part: the hut reached ✓ reached — settles for 45 gold if he chooses\)/);
        assert.ok(at);
    });
});

// ------------------------------------------------------------------------------------------------ 6. T17
test('T17 (Fachplan D §5.5, §19): the board prompt and the generator\'s answer measured against fixed upper bounds; no further call', async () => {
    built();
    const g = await member(board(SEAL));
    const s = g.state();
    const need = { branch: 'loc.alderwatch', rank: 'Novice', missing: 5, day: today(s), have: [], c: true, profile: T.VARIABLE_BOARD_PROFILE, progression: true, minimum: 4 };
    const v = Guild.boardRequest(s, content, need).messages;
    const c = Guild.boardRequest(s, content, { ...need, profile: Guild.COUNT_BOARD_PROFILE }).messages;
    // the plan's own measure (§19: characters / 4): system 2,400–2,550 today plus at most 800 for the slot
    assert.ok(v[0].content.length / 4 <= 2550 + 800, `board system prompt ${Math.round(v[0].content.length / 4)} tokens (chars/4)`);
    assert.ok(estimateTokens(v[0].content) <= 3200 && estimateTokens(v[1].content) <= 600, `estimateTokens: system ${estimateTokens(v[0].content)}, user ${estimateTokens(v[1].content)}`);
    assert.ok(estimateTokens(v[0].content) - estimateTokens(c[0].content) <= 800);
    // the answer: the whole board of the variable profile (four notices, the variable contract, the fallback hunt), as
    // the fixtures write it and with long texts and three anchors, within a fixed bound far below the call's cap
    const pad = (t, n) => `${t} ${'The client adds that the road has been quiet but the weather turned bad last week.'.repeat(4)}`.slice(0, n);
    const long = (l) => ({ ...l, title: pad(l.title, 48), task: pad(l.task, 220), desired_end_state: pad(l.desired_end_state, 140) });
    const SEAL3 = { ...long(SEAL), anchors: [SEAL.anchors[0], { ...SEAL.anchors[1], desc: pad(SEAL.anchors[1].desc, 200) }, { key: 'a3', kind: 'site', name: 'the old charcoal-burner\'s clearing', parent: null, desc: null, scope: null }] };
    const plain = estimateTokens(JSON.stringify(board(SEAL)));
    const big = estimateTokens(JSON.stringify({ listings: [hunt(1), hunt(2), hunt(3), CLEAR].map(long), variable: SEAL3, fallback_hunt: long(hunt(4)) }, null, 2));
    assert.ok(plain <= 1000, `answer ${plain} tokens`);
    assert.ok(big <= 1600, `long answer ${big} tokens`);
    assert.ok(1600 <= LLM.board.maxTokens / 1.8, 'the bound leaves the call room');
    // the parse of the answer the generator writes: one call, the variable slot from the same answer
    const parsed = Guild.parseBoard(JSON.stringify(board(SEAL)), content, need, structuredClone(s));
    assert.deepEqual(parsed.errors, []);
    assert.equal(parsed.listings.filter((l) => l.terms_v === 2).length, 1);
});
