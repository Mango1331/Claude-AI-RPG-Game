// .281 Gegenreview 2, Gruppe 1 – Vertrag v2: Abrechnung und Party (Befunde 1, 3, 6, 20; Fachplan D §3.6, §8.3, §10.2;
// ENT-120 O4-C, ENT-121 O5-C). No provider, no network.
//  1. (Nr. 1) The story's quest.ready of a contract v2 is only a reminder: it vests no party claim; a half agreement is
//     half of what the Guild actually paid at the settlement, also one that vested at the notice's payout when the member
//     left while the full goal was met (vestOnLeave) and the contract is then settled at its partial tier. A contract v1
//     as before.
//  2. (Nr. 3) "Settle the partial tier and give the contract up" in one message: the giving up waits for the settlement
//     only where that turn-in can settle the tier in this message (the desk here, or the hall an earlier GO leads to);
//     away from both the turn-in is refused and the contract is given up as asked, unpaid; the lines say what happened.
//  3. (Nr. 6) The HUD's turn-in of a contract v2 has the desk's gate: the reached partial tier with the full goal
//     impossible can be turned in (T1, N3), its own amount shown.
//  4. (Nr. 20) The narrator's rules of contracts v2 say what the desk does: the partial tier at his explicit choice or,
//     where the full goal can no longer be met, at his turn-in (as the short line and cmd-1.10 say).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import * as Guild from '../../src/v4/guild.js';
import { goalState } from '../../src/v4/objectives.js';
import * as Party from '../../src/party_rewards.js';
import * as Validate from '../../src/validate.js';
// ADAPTED (Arch-P3, area model): the recording's hunts predate areas (no migration of old saves); exactly they are excepted
import { validateRecorded } from '../helpers/area_model.js';
import { validateActionSelection } from '../../src/action_input.js';
import { questsModel } from '../../src/ui/model/panes.js';
import { questsHtml } from '../../src/ui/view/hub.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings, payBand, namedPlaces } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
// ADAPTED (Questarchitektur): the gold of this file's contracts by the engine's one reward rule, its L1-3 band at 90 (the
// recorded seal's 90, its partial tier 45)
payBand(content, 3, 90);
const E = await engineAt();

// ------------------------------------------------------------------------------------------------ User21 fixture (T14)
const chat21 = gunzipSync(fs.readFileSync(new URL('./fixtures/user21_276.jsonl.gz', import.meta.url))).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const Q = 'quest.clear_glimmerdeep_grotto_level_1', DORAN = 'npc.doran';
const base21 = foldChat(chat21, 43).state;
/** The fixture's contract as a contract v2 (50 cp, partial tier 25 cp), Doran with a half agreement; latched: its objectives met. */
function v2State(latched = ['o1']) {
    const s = structuredClone(base21);
    Object.assign(Object.values(s.party.agreements).find((x) => x.who === DORAN).terms, { half: true });
    const q = s.quests[Q];
    s.anchors = { 'anchor.q.clear_glimmerdeep_grotto_level_1.a1': { id: 'anchor.q.clear_glimmerdeep_grotto_level_1.a1', kind: 'site', origin: 'guild', place: s.scene.at, owner: { kind: 'quest', quest: Q, key: 'a1' }, established: {}, bound: {}, found: {} } };
    Object.assign(q, { terms_v: 2, family: 'reach', clear: undefined, payout_gold: 50, anchors: { a1: 'anchor.q.clear_glimmerdeep_grotto_level_1.a1' },
        objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1', what: 'x', status: 'open' }, { id: 'o2', block: 'REACH', anchor: 'a1', what: 'y', status: 'open' }],
        tiers: { full: [['o1', 'o2']], partial: { name: 'part', needs: ['o1'], share: 50 } }, settle: { full: { pay_gold: 50, xp: 100 }, partial: { pay_gold: 25, xp: 50 }, promotion: 'full_only' },
        latched: Object.fromEntries(latched.map((id) => [id, { turn: s.turn, perf: `reach:${id}:1.0` }])) });
    return s;
}
const doranRows = (s) => Object.values(s.party.claims).filter((x) => x.source === Q && x.who === DORAN);
const entitled = (s) => Party.questEntitlement(doranRows(s));
const paidTo = (s) => doranRows(s).reduce((n, x) => n + x.paid, 0);
const settlePartial = (s) => {
    const out = [];
    const r = Guild.completeContract(s, content, s.quests[Q], (e) => { applyEvent(s, e); out.push(e); }, { c: true, partial: true });
    assert.deepEqual([r.ok, r.pay, r.result], [true, 25, 'partial']);
    return out;
};

test('Nr. 1 (Fachplan D §3.6, §10.2; ENT-121 O5-C): a story quest.ready of a contract v2 vests no party claim; a half agreement is half of the paid amount, also one vested on leaving; a contract v1 as before', () => {
    assert.ok(base21.quests[Q].party_work, 'precondition: party work on the contract');
    // R/G: the story's "as good as done" on a contract v2 whose partial tier only is reached: a reminder, no claim
    let s = v2State();
    s.last = { ...(s.last || {}), outcome: { ...(s.last?.outcome || {}), c: true, auth: { ...(s.last?.outcome?.auth || {}), c: true } } };
    const r = applyWorld(s, content, { expected: {}, deltas: [{ seq: 1, type: 'quest.ready', quest: Q, note: 'The job is as good as done.', alternative: null, depends_on: null }] }, { prose: 'The job is as good as done.' });
    s = r.state || s;
    assert.ok(!(r.events || []).some((e) => e.t === 'party.claim'), `no party claim from quest.ready of a contract v2: ${(r.events || []).map((e) => e.t).join(', ')}`);
    assert.deepEqual(doranRows(s), []);
    // the settlement of the partial tier: half of the 25 cp paid (12), never of the notice's 50
    settlePartial(s);
    assert.equal(entitled(s), 12);
    assert.ok(paidTo(s) <= 12, `Doran paid ${paidTo(s)} gold`);

    // R/G (vestOnLeave, .280 ENT-305/315): Doran leaves while the full goal is met: his half vests (at the notice's
    // payout); the full goal is lost again (a RECOVER thing is read at the turn-in); the settlement of the partial tier
    // fixes it at half of the 25 cp paid
    s = v2State(['o1', 'o2']);
    const emit = (e) => applyEvent(s, e);
    Party.vestOnLeave(s, content, emit, Guild.contractReady);
    assert.equal(entitled(s), 25, 'precondition: vested on leaving while the full goal was met');
    s.party.members[DORAN].mode = 'left';
    delete s.quests[Q].latched.o2; // the test's precondition: the full goal no longer met, the partial tier still reached
    settlePartial(s);
    assert.equal(entitled(s), 12, 'half of what the Guild actually paid');
    // the full settlement: the vested half stays as it is (half of the 50 cp paid)
    s = v2State(['o1', 'o2']);
    Party.vestOnLeave(s, content, (e) => applyEvent(s, e), Guild.contractReady);
    s.party.members[DORAN].mode = 'left';
    const out = [];
    const full = Guild.completeContract(s, content, s.quests[Q], (e) => { applyEvent(s, e); out.push(e); }, { c: true });
    assert.deepEqual([full.ok, full.pay, full.result], [true, 50, 'full']);
    assert.equal(entitled(s), 25);

    // a contract v1: a claim vested earlier stays as it is (unchanged behaviour)
    const v1 = structuredClone(base21);
    Object.assign(Object.values(v1.party.agreements).find((x) => x.who === DORAN).terms, { half: true });
    Party.vestQuest(v1, (e) => applyEvent(v1, e), v1.quests[Q]);
    const was = Party.questEntitlement(Object.values(v1.party.claims).filter((x) => x.source === Q && x.who === DORAN));
    Party.settleQuest(v1, (e) => applyEvent(v1, e), v1.quests[Q], 25);
    assert.equal(Party.questEntitlement(Object.values(v1.party.claims).filter((x) => x.source === Q && x.who === DORAN)), was);
    assert.deepEqual(validateRecorded(v1, content), []);
});

// ------------------------------------------------------------------------------------------------ host path (seal contract)
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'Alderwatch Survey Office', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover the brass survey seal lost in the collapsed tally hut.', desired_end_state: 'The survey seal is back with the Survey Office.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'a palm-sized brass seal with the Office crest', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'REACH', anchor: 'a1' }], partial: { name: 'the hut reached', needs: ['o2'] } };
const OBJ = { kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null };

async function member() {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    const ask = g.llm;
    g.listings = boardListings({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) });
    return g;
}
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
/** He takes the seal contract and walks to the hut: its REACH latches (the partial tier). */
async function takenAndThere(g) {
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await atHall(g);
    const q = Object.values(g.state().quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.site].place;
    await say(g, '*I go to the collapsed tally hut*', GO(at, 'I go to the collapsed tally hut'));
    await g.reply('He reaches the hut.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { q: g.state().quests[q.id], ref: `obj.q.${q.id.replace(/^quest\./, '')}.thing` };
}
const turnIn = (q, more = {}) => ({ type: 'quest.turn_in', quest: q.id, quote: 'I turn in the seal contract', ...more });
const coinOf = (g) => g.state().entities.pc.sheet.gold;
const eventsOf = (g, i = g.chat.length - 1) => rec(g.chat[i])?.events || [];
/** The whole chat: log keys, the Prüfer from the end of the precondition, validateState, the fold. */
function whole(g, label) {
    assert.deepEqual(Validate.scanChat(g.chat, { eventsOf: messageEvents, recordOf: rec }), []);
    const s = E.state.emptyState();
    for (const [i, m] of g.chat.entries()) {
        const events = messageEvents(m);
        if (i <= g.from) for (const e of events) E.state.applyEvent(s, e);
        else Pruefer.checkRecord(E, s, events, `${label}#${i}`);
    }
    assert.deepEqual(validateRecorded(g.state(), content), []);
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'save and reload: the fold of the chat is the state');
}

test('Nr. 3 (ENT-120 O4-C): settle the partial tier and give the contract up in one message: away from a hall it is given up as asked, unpaid; with the hall ahead both wait for the arrival and the tier is settled', async () => {
    // R/G: at the hut (no Guild hall, no GO to one): the turn-in is refused, the giving up he asked for is booked
    await withForce(QUIET, async () => {
        const g = await member();
        const { q } = await takenAndThere(g);
        const coin = coinOf(g);
        await say(g, '*I settle for the part I did and give the contract up*', turnIn(q, { partial: true, quote: 'I settle for the part I did' }), { type: 'quest.abandon', quest: q.id, quote: 'give the contract up' });
        const lines = outcomeOf(g).actions;
        assert.match(lines[0], /CANNOT TURN IN — "The Lost Survey Seal": contracts are turned in at a Guild hall\./);
        assert.match(lines[1], /^2\. GIVES UP — "The Lost Survey Seal"\. No payout, no Quest XP\. Its partial tier "the hut reached" was reached but is not settled/);
        assert.ok(!/part of settling/.test(lines[1]), 'the line does not claim a settlement that does not happen');
        assert.deepEqual(eventsOf(g).filter((e) => e.t === 'quest.status').map((e) => e.d.to), ['abandoned']);
        await g.reply('He tears up the slip in his mind; the job is not his any more.');
        assert.equal(g.state().quests[q.id].status, 'abandoned');
        assert.equal(coinOf(g), coin, 'unpaid');
        whole(g, 'r281_gr2_combined_away');
    });
    // the hall ahead (an earlier GO of the message): the giving up is part of the settlement on arrival
    await withForce(QUIET, async () => {
        const g = await member();
        const { q } = await takenAndThere(g);
        const coin = coinOf(g);
        await say(g, '*I go back to the Guild hall, settle for the part I did and give the contract up*', GO(HALL, 'I go back to the Guild hall'),
            turnIn(q, { partial: true, quote: 'settle for the part I did' }), { type: 'quest.abandon', quest: q.id, quote: 'give the contract up' });
        const lines = outcomeOf(g).actions;
        // Arch-P3/4 (§13.4.2): the turn-in waits for the arrival and the giving up waits with it → coupled travel: the GO is
        // booked and the partial tier is settled before the story (45 gold, once); the giving up then finds the contract
        // completed and does nothing (never abandoned, nothing paid or taken back)
        assert.match(lines[0], /^1\. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch \(booked\)/);
        assert.match(lines[1], /^2\. TURNS IN — "The Lost Survey Seal": the Guild settles its partial tier "the hut reached" \(his explicit choice\) and pays 45 gold/);
        assert.match(lines[2], /^3\. NOTHING TO DO — "The Lost Survey Seal" is completed\./);
        assert.deepEqual(eventsOf(g).filter((e) => e.t === 'quest.status' && e.d.id === q.id).map((e) => e.d.to), ['completed']);
        assert.equal(eventsOf(g).filter((e) => e.t === 'transaction.completed').length, 1);
        await atHall(g, 'He is back at the hall and the clerk pays the part.');
        const s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.quests[q.id].result], ['completed', 'partial']);
        assert.equal(coinOf(g), coin + 45);
        assert.ok(!eventsOf(g).some((e) => ['coin.changed', 'transaction.completed', 'quest.status'].includes(e.t)), 'the reply pays nothing again');
        whole(g, 'r281_gr2_combined_ahead');
    });
});

test('Nr. 6 (Fachplan D §8.3 N3, ENT-120 O4-C): the HUD turn-in of a contract v2 has the desk\'s gate: the reached partial tier with the full goal impossible is turned in (T1), its amount shown', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        const { q, ref } = await takenAndThere(g);
        await say(g, '*I look through the hut*', { type: 'activity', kind: 'other', what: 'look through the hut', quote: 'I look through the hut' });
        await g.reply('Under a fallen beam lies a brass seal with the Office crest.', { expected: { 1: { minutes: 10, done: true } }, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', ...OBJ, anchor: ref }] });
        // the seal burns (a world event of the engine's, the test's precondition): the full goal is impossible
        inject(g, [{ t: 'object.consumed', d: { id: ref, by: 'fire' } }]);
        await say(g, '*I walk back to the Guild hall*', GO(HALL, 'I walk back to the Guild hall'));
        await atHall(g, 'He is back at the hall.');
        const s = g.state();
        assert.ok(goalState(s, content, s.quests[q.id]).impossible, 'precondition: the full goal is impossible');
        assert.equal(Guild.contractReady(s, content, s.quests[q.id], { c: true }).ok, false, 'READY stays the full goal');
        // R/G: the typed HUD turn-in, the same gate as the desk (contractSettlement): T1
        const v = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: q.id }, s, content);
        assert.equal(v.ok, true, v.reason);
        assert.deepEqual(v.mapped.commands, [{ seq: 1, type: 'quest.turn_in', quest: q.id }]);
        assert.deepEqual([v.preview.pay, v.preview.net], [45, 45]);
        const pane = questsModel(s, content).find((x) => x.id === q.id);
        assert.deepEqual(pane.turnIn, { ok: true, pay: 45 });
        assert.equal(pane.ready, false);
        assert.deepEqual(pane.partial, { name: 'the hut reached', reached: true, pay: 45, impossible: true });
        const html = questsHtml([pane]);
        assert.match(html, /Abgeben \(45 gold\)/);
        assert.match(html, /Teilstufe: the hut reached — erreicht; Vollziel unerfüllbar, bei der Abgabe abgerechnet \(45 gold\)/);
    });
});

test('Nr. 20 (ENT-120 O4-C): the narrator\'s rules of contracts v2 name the partial tier as the desk settles it, as the short line and cmd-1.10 do', () => {
    assert.match(Guild.CONTRACT_V2_RULES, /a partial tier only at his explicit choice or, where the full goal can no longer be met, at his turn-in\./);
    assert.ok(!/a partial tier only at his explicit choice\.$/.test(Guild.CONTRACT_V2_RULES));
    assert.match(JSON.parse(fs.readFileSync(new URL('../../content/commands.json', import.meta.url), 'utf8')).note,
        /the engine settles the tier only on this field or where the full goal can no longer be met/);
});
