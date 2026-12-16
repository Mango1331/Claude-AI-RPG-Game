// .281 Etappe 3 Teil C and the acceptance of the whole Etappe 3 (Dungeonreview §7 Abnahmeschutz as the frame) – the credit
// of a clear and the ordinary contracts to clear a level (Dungeonreview B4, B6, V4; ENT-344, ENT-350; Kanon §6), played
// through the product's host path (tests/v4/patch8_lib.js: scripted planner and extractor answers, Old Crown Catacombs,
// seed 7), no provider, no network. A contract is taken at the Alderwatch desk from a board the generator fills.
//  - Credit (ENT-350): the clear he makes while the contract is his folds its credit on the contract (instance, turn); the
//    READY seal, every turn-in and the payout read it, never the record of clears (a display of the last 24): after more
//    than 24 later clears it is still there, it is paid once, and a revision that removes the clear removes it.
//  - Ordinary contracts (ENT-344): another company really clears the level (its own credit): an offer stays on its board
//    until the day's turnover, a contract he holds stays active over resets and he can clear the level himself once it
//    renews; a credit he earned stays when others clear a later instance. An offer leaves its board one way, with its
//    reason (guild.js listingsGone).
//  - Party work (ENT-348/350): the work of his party on a level he stands on at its reset is the work of that instance;
//    the renewed instance's work is its own (until .280 both had the calendar's key and the second was dropped).
// Covered in Teil A and B and only referenced here (the common §7 scenarios): flight and return, the wandering minion, the
// deferred and the forced reset (r281_dungeon_instance.test.js 1–5, with a swipe), the way there and back, the trap
// behind the halt and the Return Stone (r281_dungeon_way.test.js 1–4). "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, delve, hero, fightAll, living, inject, lastUser, CATA } from './patch8_lib.js';
import { contractReady, goalText } from '../../src/v4/guild.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';

const content = await loadProductContent();
const E = await engineAt();
const HALL = 'loc.alderwatch.guild_hall';
const Q = 'quest.skeletons_in_the_upper_galleries';
const SLIP = `obj.slip.${Q.replace(/^quest\./, '')}`;
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const QUIET = { open: false };
const days = (g, n) => inject(g, [{ t: 'time.advanced', d: { minutes: n * 1440, why: 'test' } }]);
const floor = (g, n = 1) => living(g).run.floors[n];
const of = (r, t) => (r?.record?.events || r?.events || []).filter((e) => e.t === t);
const since = (g, i) => g.chat.slice(i).flatMap((m) => rec(m)?.events || []);
const marks = (s) => (s.objects[SLIP]?.marks || []).filter((m) => m.by === 'guild').map((m) => m.text.split(' — ')[0]);
const ready = (s) => contractReady(s, content, s.quests[Q], { c: true });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const hunt = (i, farm = 'Farm') => ({ title: `Cull the wolf at ${farm} ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at ${farm} ${i}.`, desired_end_state: `The wolf at ${farm} ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `${farm} ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });

/** The whole chat: log keys (scanChat), the Prüfer from the end of the precondition, validateState at every player boundary, the fold. */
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
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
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
/** At the Alderwatch desk: the board of the day (the generator's listings), read. */
async function readBoard(g, listings) {
    // ADAPTED (research 09): the listings before the way there: his arrival posts the day's board (engine, no generator)
    g.listings = listings;
    if (g.state().scene.at !== HALL) await walk(g, HALL, { text: '*I go to the Guild hall*', prose: 'The Guild hall.' });
    await say(g, '*I read the board*', { type: 'board.read', rank: null, quote: 'I read the board' });
    await g.reply('The board hangs by the desk.', { expected: {}, deltas: [] });
}
async function take(g, id = Q) {
    await say(g, '*I take the skeletons contract*', { type: 'quest.accept', quest: id, quote: 'I take the skeletons contract' });
    return g.reply('The clerk logs it and hands him the slip.', { expected: {}, deltas: [] });
}
async function turnIn(g, id = Q) {
    const r = await say(g, '*I turn in the contract*', { type: 'quest.turn_in', quest: id, quote: 'I turn in the contract' });
    await g.reply('The clerk checks the slip.', { expected: {}, deltas: [] });
    return r;
}
async function wait(g, text = '*I wait*') {
    await say(g, text);
    return g.reply('Time passes.', { expected: {}, deltas: [] });
}
/** Delve on and fight until level n is cleared (quiet parts between). */
async function clearLevel(g, n = 1, name = 'Part') {
    for (let i = 0; i < 8 && !floor(g, n).cleared; i++) {
        await delve(g, `${name} ${i + 1}`);
        await fightAll(g);
    }
    assert.ok(floor(g, n).cleared, `level ${n} cleared`);
}
/**
 * A company deals with every encounter of level n that nobody met (the events its days book: src/v4/living.js
 * partyEvents, a test's precondition; patch8.test.js (3) plays the companies' own days); the next turn's sync clears the
 * level with their credit.
 */
/** Time runs on to the next renewal of the Dungeon, not past it (no company has a day in the new instance yet). */
function toRenewal(g) {
    const x = living(g);
    inject(g, [{ t: 'time.advanced', d: { minutes: x.cycle_start + x.reset_min - g.state().clock.minute, why: 'test' } }]);
}
function companiesTake(g, n = 1) {
    const x = living(g), run = x.run.floors[n];
    inject(g, run.slots.filter((sl) => !sl.taken && !sl.entities.length).map((sl) => ({ t: 'dungeon.slot', d: { id: CATA, cycle: run.cycle, instance: run.instance, floor: n, slot: sl.id, set: { taken: { party: x.parties[0].id, minute: g.state().clock.minute } } } })));
}

test('ENT-350 B4: the clear he makes under his contract is its credit: READY, the turn-in and the payout read it after more than 24 later clears; paid once; a swipe keeps it, a refold without the clear has none', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        await readBoard(g, [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR]);
        await take(g);
        assert.equal(g.state().quests[Q].status, 'active');
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await clearLevel(g);
        let s = g.state();
        const at = g.chat.findIndex((m) => (rec(m)?.events || []).some((e) => e.t === 'dungeon.cleared' && e.d.floor === 1));
        const cleared = rec(g.chat[at]).events.find((e) => e.t === 'dungeon.cleared');
        assert.equal(cleared.d.credit, 'pc');
        // the credit is the contract's, from that clear (its instance, its turn)
        assert.deepEqual(s.quests[Q].clear_credit, { dungeon: CATA, floor: 1, instance: 'l1c1', cycle: 1, turn: cleared.d.turn, minute: cleared.d.minute }, 'until .280: no credit on the contract');
        assert.equal(ready(s).mode, 'v2_full'); // ADAPTED (research 09): the clearance is a contract v2 (CLEAR block), READY by its credit
        assert.deepEqual(marks(s), ['READY']);
        assert.match(goalText(s, content, s.quests[Q]), /level 1: cleared by him · READY for turn-in$/); // ADAPTED: the goal line marks READY (hud/guild regression fix)
        // the representative revision (patch 8 (8) pattern): a swipe of the reply that sealed READY books the same seal and
        // the same credit; the fold of the chat up to the clear holds neither (a revision that removes it removes both)
        const sealed = g.chat.findIndex((m, i) => i >= at && (rec(m)?.events || []).some((e) => e.t === 'object.marked' && e.d.id === SLIP));
        assert.equal(sealed, g.chat.length - 1, 'the last reply sealed it');
        const one = rec(g.chat[sealed]).events.filter((e) => e.t === 'object.marked');
        const before = JSON.stringify([s.quests, s.objects[SLIP], s.dungeons]);
        g.chat.pop();
        const two = await g.reply('The last bones fall still; the gallery is silent.', { expected: {}, deltas: [] });
        assert.deepEqual(of(two, 'object.marked'), one);
        assert.equal(JSON.stringify([g.state().quests, g.state().objects[SLIP], g.state().dungeons]), before);
        const prior = foldChat(structuredClone(g.chat), at).state;
        assert.deepEqual([prior.quests[Q].clear_credit, marks(prior), contractReady(prior, content, prior.quests[Q], { c: true }).ok], [undefined, [], false]);
        // more than 24 later clears (other instances of level 2 by others; the record of clears keeps 24): the credit stays
        inject(g, Array.from({ length: 25 }, (_, i) => ({ t: 'dungeon.cleared', d: { id: CATA, cycle: 100 + i, instance: `l2c${100 + i}`, floor: 2, credit: 'others', pc: 0, others: 2, total: 2, turn: g.state().turn, minute: g.state().clock.minute } })));
        s = g.state();
        assert.equal(s.dungeons[CATA].clears.length, 24);
        assert.ok(!s.dungeons[CATA].clears.some((c) => c.floor === 1), 'his own clear is gone from the record');
        assert.equal(ready(s).mode, 'v2_full', `until .280: ${ready(s).mode} — ${ready(s).reason}`);
        assert.match(goalText(s, content, s.quests[Q]), /level 1: cleared by him · READY for turn-in$/, 'until .280: "cleared by him before this contract"');
        // turned in at the desk: paid once by the credit; a second turn-in pays nothing
        await walk(g, CATA, { text: '*I go back up to the chapel*', prose: 'The chapel.' });
        await walk(g, HALL, { text: '*I go back to the Guild hall*', prose: 'The Guild hall.' });
        const coin = g.state().entities.pc.sheet.gold, xp = g.state().entities.pc.sheet.xp;
        await turnIn(g);
        s = g.state();
        const paid = lastUser(g).events;
        assert.deepEqual(paid.filter((e) => e.t === 'proof.checked').map((e) => [e.d.mode, e.d.ok]), [['v2_full', true]], `until .280: ${JSON.stringify(paid.filter((e) => e.t === 'proof.checked').map((e) => e.d.reason))}`);
        assert.equal(s.quests[Q].status, 'completed');
        assert.equal(s.entities.pc.sheet.gold, coin + s.quests[Q].payout_gold);
        assert.ok(s.entities.pc.sheet.xp > xp || s.entities.pc.sheet.level > 40);
        assert.equal(paid.filter((e) => e.t === 'transaction.completed' && e.d.from === 'guild').length, 1);
        await turnIn(g);
        assert.equal(g.state().entities.pc.sheet.gold, coin + g.state().quests[Q].payout_gold, 'never twice');
        assert.ok(!lastUser(g).events.some((e) => e.t === 'transaction.completed' || e.t === 'xp.changed' || e.t === 'quest.status'));
        whole(g, 'r281_credit');
        // the state region names a seal without its credit and a credit that is not its level's (src/validate.js credits)
        const t = structuredClone(g.state());
        t.quests[Q] = { ...t.quests[Q], status: 'active', clear_credit: undefined };
        delete t.quests[Q].clear_credit;
        t.objects[SLIP].marks = [{ by: 'guild', text: 'READY — the Guild seal shows the contract fulfilled', turn: 1 }];
        assert.ok(Validate.validateState(t, content).includes(`quest ${Q} shows READY without the credit of its clear`));
        t.quests[Q].clear_credit = { dungeon: CATA, floor: 2, instance: 'l2c1', cycle: 1, turn: 1, minute: 0 };
        assert.ok(Validate.validateState(t, content).some((p) => p.startsWith(`quest ${Q} holds the credit of ${CATA} level 2`)));
    });
});

test('ENT-344 B6/V4: another company\'s clear before and after he takes the contract: the offer stays on its board, the contract stays active over resets, he clears the renewed level himself; his earned credit outlasts a later clear by others; the day\'s turnover takes the old offers down, one way, with its reason', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        await readBoard(g, [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR]);
        const board = () => g.state().guild.boards['loc.alderwatch|Novice'];
        // before he takes it: a company clears level 1 (their credit); the offer stays listed on its board
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        companiesTake(g);
        await wait(g, '*I wait at the chapel*');
        let s = g.state();
        assert.deepEqual([floor(g).instance, floor(g).cleared?.credit], ['l1c1', 'others']);
        const statuses = since(g, g.chat.length - 2).filter((e) => e.t === 'quest.status');
        assert.deepEqual(statuses, [], `until .280: ${JSON.stringify(statuses.map((e) => e.d))}`);
        assert.equal(s.quests[Q].status, 'listed');
        assert.ok(board().listings.includes(Q), 'still on its board for this Guild day');
        // he takes it the same day: it is his, not yet earned, and he is told why and what he can do
        await walk(g, HALL, { text: '*I go back to the Guild hall*', prose: 'The Guild hall.' });
        await take(g);
        s = g.state();
        assert.equal(s.quests[Q].status, 'active');
        assert.equal(ready(s).ok, false);
        // ADAPTED (research 09): the reason of the contract v2's CLEAR objective (its level is named by the objective)
        assert.match(ready(s).reason, /cleared by another company; the contract stays his: once the level renews, his clear of it counts for this contract/);
        assert.deepEqual(marks(s), []);
        // after he took it: the level renews, a company clears it again; the contract stays active (until .280: failed)
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel.' });
        toRenewal(g);
        await wait(g, '*I wait at the chapel*');
        assert.equal(floor(g).instance, 'l1c2');
        companiesTake(g);
        await wait(g, '*I wait at the chapel*');
        s = g.state();
        assert.equal(floor(g).cleared?.credit, 'others');
        assert.equal(s.quests[Q].status, 'active', `until .280: ${s.quests[Q].status} (${JSON.stringify(s.quests[Q].history.at(-1))})`);
        assert.ok(!s.quests[Q].clear_credit && !ready(s).ok, 'their clear is never his');
        // the next renewal: he clears the level himself; that clear is the contract's credit
        toRenewal(g);
        await wait(g, '*I wait at the chapel*');
        const mine = floor(g).instance;
        assert.equal(mine, 'l1c3');
        await clearLevel(g);
        s = g.state();
        assert.equal(floor(g).cleared.credit, 'pc');
        assert.equal(s.quests[Q].clear_credit.instance, mine);
        assert.deepEqual([ready(s).mode, marks(s)], ['v2_full', ['READY']]);
        // a later instance cleared by others leaves the credit he earned (ENT-350) and its seal
        await walk(g, CATA, { text: '*I go back up to the chapel*', prose: 'The chapel.' });
        toRenewal(g);
        await wait(g, '*I wait at the chapel*');
        assert.equal(floor(g).instance, 'l1c4');
        companiesTake(g);
        await wait(g, '*I wait at the chapel*');
        s = g.state();
        assert.equal(floor(g).cleared?.credit, 'others');
        assert.deepEqual([s.quests[Q].status, s.quests[Q].clear_credit.instance, ready(s).mode, marks(s)], ['active', mine, 'v2_full', ['READY']]);
        // the day's turnover: the first reading of the later day takes down the offers nobody took, with their reason,
        // through the one way (listingsGone), and files the new day's board; his contract is untouched
        const old = board().listings.filter((id) => id !== Q);
        assert.equal(old.length, 5); // ADAPTED: four fixture notices and the engine's start fight
        const at = g.chat.length;
        await readBoard(g, [hunt(1, 'Mill'), hunt(2, 'Mill'), hunt(3, 'Mill'), hunt(4, 'Mill'), { ...CLEAR, title: 'Bones Below the Chapel' }]);
        s = g.state();
        const gone = since(g, at).filter((e) => e.t === 'quest.status');
        assert.deepEqual(gone.map((e) => [e.d.id, e.d.from, e.d.to, e.d.by]), old.map((id) => [id, 'listed', 'expired', 'board']));
        for (const id of old) assert.equal(s.quests[id].history.at(-1).by, 'board');
        assert.ok(!board().listings.some((id) => old.includes(id)) && board().day > 1);
        assert.equal(s.quests[Q].status, 'active');
        // turned in: paid once
        const coin = s.entities.pc.sheet.gold;
        await turnIn(g);
        assert.deepEqual([g.state().quests[Q].status, g.state().entities.pc.sheet.gold], ['completed', coin + g.state().quests[Q].payout_gold]);
        whole(g, 'r281_offers');
    });
});

test('ENT-348/350 party work on the level he stands on at its reset is that instance\'s work; the renewed instance\'s work is its own; the contract\'s credit is the clear of the kept instance; settled once', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        // Mara is of his party (a test's precondition); what she does in his fights is the combat's record of it
        // (entity.updated party_resolution, src/engine.js), stated here after each fight
        inject(g, [
            { t: 'entity.created', d: { entity: { id: 'npc.mara', kind: 'npc', name: 'Mara', descriptors: ['lantern-bearer'], traits: '', status: 'alive', at: g.state().scene.at, created: { turn: 1, minute: 0 }, card: {} } } },
            { t: 'party.member', d: { who: 'npc.mara', mode: 'wait', standard: true, combat: false, watch: false, at: HALL, previous: 0 } }]);
        g.from = g.chat.length - 1;
        await readBoard(g, [hunt(1), hunt(2), hunt(3), hunt(4), CLEAR]);
        await take(g);
        const withMara = () => {
            const s = g.state();
            const dead = Object.values(s.dungeons[CATA].run.floors[1].slots).flatMap((sl) => sl.entities).filter((id) => s.entities[id].status === 'dead' && !s.entities[id].party_resolution);
            inject(g, dead.map((id) => ({ t: 'entity.updated', d: { id, set: { party_resolution: { encounter: 'enc.test', actor: 'pc', members: ['pc', 'npc.mara'] } } } })));
        };
        await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
        await delve(g, 'First gallery');
        await fightAll(g);
        withMara();
        // the reset falls due while he stands on level 1: it keeps its instance (Teil A, r281_dungeon_instance 4)
        days(g, 4);
        await wait(g);
        const C2 = living(g).cycle;
        assert.deepEqual([living(g).deferred, floor(g).instance], [[1], 'l1c1']);
        for (let i = 0; i < 8 && !floor(g).cleared; i++) { await delve(g, `Kept part ${i + 1}`); await fightAll(g); withMara(); }
        await wait(g);
        let s = g.state();
        assert.deepEqual([floor(g).cleared.credit, s.quests[Q].clear_credit.instance], ['pc', 'l1c1']);
        const kept = floor(g).slots.filter((sl) => sl.entities.length).map((sl) => `${CATA}/1/1/${sl.id}`);
        assert.deepEqual(Object.keys(s.quests[Q].party_work).sort(), kept.sort(), `until .280: ${JSON.stringify(Object.keys(s.quests[Q].party_work))}`);
        // out: renewed as a new instance; its clear by him (with Mara) is that instance's work, recorded beside the first
        await walk(g, CATA, { text: '*I walk back to the chapel*', prose: 'Back at the chapel.' });
        assert.equal(floor(g).instance, `l1c${C2}`);
        for (let i = 0; i < 8 && !floor(g).cleared; i++) { await delve(g, `New part ${i + 1}`); await fightAll(g); withMara(); }
        await wait(g);
        s = g.state();
        const renewed = floor(g).slots.filter((sl) => sl.entities.length).map((sl) => `${CATA}/${C2}/1/${sl.id}`);
        assert.ok(renewed.length > 0);
        assert.deepEqual(Object.keys(s.quests[Q].party_work).sort(), [...kept, ...renewed].sort(), 'until .280: the renewed instance\'s work had the kept one\'s key and was dropped');
        assert.equal(s.quests[Q].clear_credit.instance, 'l1c1', 'the first credit stays');
        // turned in once: one payout, Mara's share once
        await walk(g, CATA, { text: '*I go back up to the chapel*', prose: 'The chapel.' });
        await walk(g, HALL, { text: '*I go back to the Guild hall*', prose: 'The Guild hall; Mara waits there.' });
        const coin = g.state().entities.pc.sheet.gold;
        await turnIn(g);
        s = g.state();
        const paid = lastUser(g).events;
        assert.equal(s.quests[Q].status, 'completed');
        assert.equal(paid.filter((e) => e.t === 'transaction.completed' && e.d.from === 'guild').length, 1);
        assert.equal(Object.values(s.party.claims).filter((c) => c.who === 'npc.mara' && c.source === Q).length, 1, 'her share once');
        assert.ok(s.entities.pc.sheet.gold >= coin && s.entities.pc.sheet.gold <= coin + s.quests[Q].payout_gold); // ADAPTED: the engine's pay (until then 60)
        whole(g, 'r281_party_work');
    });
});

test('F4a Etappe 3 credit rules: a level instance cleared twice and a contract completed twice are second bookings of the log; the Prüfer accepts a turn-in by the clear only with its credit', () => {
    const scan = Validate.createLogScan();
    const clear = { t: 'dungeon.cleared', d: { id: CATA, cycle: 1, instance: 'l1c1', floor: 1, credit: 'pc', pc: 3, others: 0, total: 3, turn: 5, minute: 0 } };
    const done = { t: 'quest.status', d: { id: Q, from: 'active', to: 'completed' } };
    scan.events([clear, done], 'message 4');
    scan.events([clear, done], 'message 9');
    assert.deepEqual(scan.problems, [
        `message 9: level instance l1c1 of ${CATA} cleared twice (first at message 4)`,
        `message 9: contract ${Q} completed twice (first at message 4)`,
    ]);
    // an older save's clear names no instance: no key (its clears are read as before)
    const old = Validate.createLogScan();
    old.events([{ t: 'dungeon.cleared', d: { id: CATA, cycle: 1, floor: 1, credit: 'pc' } }], 'message 1');
    old.events([{ t: 'dungeon.cleared', d: { id: CATA, cycle: 1, floor: 1, credit: 'pc' } }], 'message 2');
    assert.deepEqual(old.problems, []);
    // the Prüfer: a turn-in accepted by the clear on a contract that holds no credit (a record that read the old log)
    const s = E.state.emptyState();
    s.quests[Q] = { id: Q, kind: 'guild_contract', status: 'active', clear: { dungeon: CATA, floor: 1 } };
    const proof = { t: 'proof.checked', d: { quest: Q, ok: true, reason: null, mode: 'dungeon_clear' } };
    assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [proof], 'r281#1'), /clear accepted without its credit/);
    s.quests[Q].clear_credit = { dungeon: CATA, floor: 1, instance: 'l1c1', cycle: 1, turn: 5, minute: 0 };
    Pruefer.checkRecord(E, s, [proof], 'r281#2');
});
