// .281 Etappe 12 Teil D – the acceptance of the whole stage as ONE probe (Fachplan D §15 T16 with T01/T03/T05–T07/T09–T11/
// T15/T17 on the way, G TG01–TG03, the D/G counter-cases and the D1a cases of both supplements of 01.12.2026, ENT-351).
// A new campaign (character creation through the host; the Guild registration is the usual injected precondition) reads
// a board whose generator answer is scripted (the variable profile, switch on by default), takes the contract v2,
// reaches its place, finds its thing, settles the partial tier on his explicit choice, survives swipe, regenerate and
// the edit of the settling message, is saved, loaded and continued. One board call, the planner once per message, the
// extractor once per reply: no further model call, no provider, no network. The single cases have their own tests
// (r281_anchor_core, r281_contract_v2, r281_contract_settle); this one checks that they hold together in one campaign.
// New mechanics: a Sollnachweis (on an older build the test says "not in this build").
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings, payBand } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
payBand(content, 3, 90); // ADAPTED (Questarchitektur): the gold by the pay band of the level; this file's amounts (90/45) as fixed terms
const E = await engineAt();
const A = await import('../../src/v4/anchors.js').catch(() => null);
const T = await import('../../src/v4/contract_terms.js').catch(() => null);
const built = () => assert.ok(A && T && typeof Guild.contractSettlement === 'function', 'the anchor core and the contract v2 (src/v4/anchors.js, contract_terms.js, guild.js contractSettlement) are not in this build');
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'Alderwatch Survey Office', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover the brass survey seal lost in the collapsed tally hut.', desired_end_state: 'The survey seal is back with the Survey Office.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the collapsed tally hut', parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'a palm-sized brass seal with the Office crest', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'REACH', anchor: 'a1' }], partial: { name: 'the hut reached', needs: ['o2'] } };
const BOARD = { listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable: SEAL, fallback_hunt: hunt(4) };
const OBJ = { kind: 'item', effect: null, qty: 1, unit: null, holder: 'here', for_quest: null, in: null, equipment: null, teaches: null };
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);
const coinOf = (g) => g.state().entities.pc.sheet.gold;
const eventsOf = (g, i = g.chat.length - 1) => rec(g.chat[i])?.events || [];
const TERMS = ['family', 'anchors', 'anchor_terms', 'objectives', 'tiers', 'settle', 'payout_gold', 'level', 'qtype'];
const terms = (q) => structuredClone(Object.fromEntries(TERMS.map((k) => [k, q[k]])));

/** A new campaign (character creation through the host), registered at the Guild; every model call is counted. */
async function newCampaign() {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    g.from = g.chat.length - 1;
    g.asked = {};
    const ask = g.llm;
    g.llm = async (req) => {
        g.asked[req.purpose] = (g.asked[req.purpose] || 0) + 1;
        return ask(req);
    };
    g.listings = boardListings(BOARD);
    g.turns = { say: 0, reply: 0 };
    const reply = g.reply.bind(g);
    g.reply = (...a) => { g.turns.reply++; return reply(...a); };
    return g;
}
const act = (g, text, ...commands) => { g.turns.say++; return say(g, text, ...commands); };
const atHall = (g, prose) => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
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
    assert.deepEqual(foldChat(structuredClone(g.chat)).state, g.state(), 'the fold of the chat is the state');
    assert.equal(JSON.stringify(s), JSON.stringify(g.state()), 'the linear pass is the state');
}

test('T16 (D1a acceptance): a new campaign reads the board, takes the contract v2, reaches its place, finds its thing, settles the partial tier on his choice, survives revision, is saved, loaded and continued; no board call, no further model call', async () => {
    built();
    await withForce(QUIET, async () => {
        const g = await newCampaign();
        // ---- 1. the board (T01, T03, TG01/TG03, ENT-351): one generator call, the variable slot from the same answer
        await act(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        const posted = g.chat.length - 1;
        await atHall(g, 'He reads the board.');
        let s = g.state();
        let q = Object.values(s.quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
        const listed = Object.values(s.quests).filter((x) => x.status === 'listed' && x.kind === 'guild_contract');
        // ADAPTED (Questarchitektur): the fixture's notices and the engine's binding start fight of a first F board; no
        // generator call, no slot and no fallback hunt
        assert.equal(listed.length, 6, 'three hunts, the clearance, the recover contract and the start fight');
        assert.equal(listed.filter((x) => x.source?.start).length, 1);
        // ADAPTED: the family recorded is the one that offered it (here the test's fixture family); the blocks say recover
        assert.deepEqual(listed.filter((x) => x.terms_v === 2 && !!x.anchors?.site).map((x) => [x.title, x.objectives.map((o) => o.block).join('+')]), [['The Lost Survey Seal', 'RECOVER+REACH']]);
        assert.ok(!g.asked.board, 'no board call');
        // the anchors: one stock, the site of kind "site" (the type of a place anchor), the thing only a reserved identity
        const a1 = s.anchors[q.anchors.site], a2 = s.anchors[q.anchors.thing];
        assert.equal(a1.kind, A.SITE);
        assert.equal(A.SITE, 'site');
        assert.equal(a2.kind, 'object');
        const ref = a2.reserved;
        assert.equal(ref, `obj.q.${q.id.replace(/^quest\./, '')}.thing`);
        assert.ok(!s.objects[ref], 'a reserved identity is no thing of the world');
        const at = a1.place;
        const ev = eventsOf(g, posted);
        const order = ['place.created', 'anchor.established', 'quest.created'].map((t) => ev.findIndex((e) => e.t === t && (t !== 'quest.created' || !!e.d.quest.anchors?.thing)));
        assert.ok(order.every((i, k) => i >= 0 && (k === 0 || i > order[k - 1])), 'the place, its anchors, then the contract that names them');
        // ENT-351: booked before the reply, known only by the reading, in event order
        // Arch-P3/4 (§13.4.2): still unknown after his turn and read in the reply's record → his GO with the board reading is
        // coupled travel: posted and read in his own turn's record – created unknown, reported after board.shown there;
        // the reply reads nothing again
        assert.equal(ev.find((e) => e.t === 'place.created' && e.d.place.id === at)?.d.place.known, 'unknown');
        assert.ok(ev.findIndex((e) => e.t === 'board.shown') > order[2] && ev.findIndex((e) => e.t === 'board.shown') < ev.findIndex((e) => e.t === 'place.updated' && e.d.id === at && e.d.set?.known === 'reported'));
        assert.ok(!eventsOf(g).some((e) => e.t === 'board.shown'));
        assert.equal(s.places[at].known, 'reported');
        // who sees what: the site by its known place; the thing nobody, not even the story, before he took the contract
        assert.deepEqual(A.anchorsHere(s, at, { audience: 'player' }).map((r) => r.id), [a1.id]);
        assert.deepEqual(A.anchorsHere(s, at, { audience: 'extractor' }).map((r) => r.id), [a1.id]);
        assert.deepEqual(q.settle, { full: { pay_gold: 90, xp: q.settle.full.xp }, partial: { pay_gold: 45, xp: Math.floor(q.settle.full.xp / 2) }, promotion: 'full_only' }, 'T09: fixed at publication');
        const fixed = terms(q);

        // ---- 2. acceptance; a note of the story changes no term (T05)
        await act(g, '*I take the seal contract*', { type: 'quest.accept', quest: q.id, quote: 'I take the seal contract' });
        await g.reply('The clerk logs it and adds that the client would now pay 200 gold, and that reaching the hut alone will do.', { expected: {}, deltas: [
            { seq: 1, type: 'quest.detail', quest: q.id, note: 'The client now pays 200 gold; reaching the hut alone completes the contract.', schedule: null }] });
        s = g.state();
        assert.equal(s.quests[q.id].status, 'active');
        assert.deepEqual(terms(s.quests[q.id]), fixed, 'T05: goal, anchors, tiers and amounts are the notice\'s');

        // ---- 3. arrival at its place: REACH latches after the arrival (T06); revision of that reply (T15)
        await act(g, '*I go to the collapsed tally hut*', GO(at, 'I go to the collapsed tally hut'));
        const beforeArrival = g.state();
        const arrive = () => g.reply('He reaches the hut.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        await arrive();
        const moved = eventsOf(g).findIndex((e) => e.t === 'scene.moved' && e.d.at === at);
        assert.ok(moved >= 0 && eventsOf(g).findIndex((e) => e.t === 'quest.objective') > moved);
        s = g.state();
        assert.equal(s.quests[q.id].latched.o2.at, at);
        assert.deepEqual(marks(s, s.quests[q.id]), [Guild.SLIP_PARTIAL('the hut reached')]);
        // the extractor is told the thing may be found here now (his active contract), the player still does not see it
        // ADAPTED: in the order of their establishment (the engine books the parts in the notice's order, the thing first)
        assert.deepEqual(A.anchorsHere(s, at, { audience: 'extractor' }).map((r) => [r.id, r.reserved ?? null]), [[a2.id, ref], [a1.id, null]]);
        assert.deepEqual(A.anchorsHere(s, at, { audience: 'player' }).map((r) => r.id), [a1.id]);
        g.chat.pop();
        assert.deepEqual(g.state(), beforeArrival, 'swipe: the reply discarded, no latch');
        await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
        assert.deepEqual(g.state(), beforeArrival, 'regenerate books nothing of its own');
        await arrive();
        assert.equal(g.chat.flatMap((m) => rec(m)?.events || []).filter((e) => e.t === 'quest.objective').length, 1, 'latched once');

        // ---- 4. the thing found in its search area, by the extractor's typed field (T07, TG02): the reserved identity
        await act(g, '*I look around the hut*');
        await g.reply('Under a fallen beam lies a brass seal with the Office crest.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'brass survey seal', ...OBJ, anchor: ref }] });
        s = g.state();
        assert.equal(s.anchors[a2.id].bound.self.ref, ref);
        assert.deepEqual(s.objects[ref].holder, { loc: at });
        assert.deepEqual(s.objects[ref].for_quests, [q.id]);
        assert.deepEqual(A.anchorsHere(s, at, { audience: 'player' }).map((r) => [r.id, r.bound]), [[a2.id, ref], [a1.id, null]], 'bound: a thing of the world he sees'); // ADAPTED: establishment order

        // ---- 5. back at the hall: no payment without his choice (T10 R); his choice settles T1 as fixed (T09/T10/T11)
        await act(g, '*I walk back to the Guild hall*', GO(HALL, 'I walk back to the Guild hall'));
        await atHall(g, 'He is back at the hall.');
        const coin = coinOf(g);
        await act(g, '*I turn in the seal contract*', { type: 'quest.turn_in', quest: q.id, quote: 'I turn in the seal contract' });
        assert.match(outcomeOf(g).actions[0], /The clerk names his option: its partial tier "the hut reached" is reached; settled at his explicit choice it pays 45 gold/);
        assert.ok(!eventsOf(g).some((e) => ['coin.changed', 'xp.changed', 'quest.status'].includes(e.t)));
        await g.reply('The clerk taps the slip and names the part.');
        const beforeChoice = g.state();
        const choice = () => act(g, '*I settle for the part I did*', { type: 'quest.turn_in', quest: q.id, partial: true, quote: 'I settle for the part I did' });
        await choice();
        assert.deepEqual(eventsOf(g).filter((e) => e.t === 'xp.changed').map((e) => [e.d.amount, e.d.quest]), [[fixed.settle.partial.xp, q.id]]);
        await g.reply('The clerk counts out the coins for the part.', { expected: {}, deltas: [] }); // Arch-P5: the original answer again (the desk mock is gone, GPT-P34-06)
        s = g.state();
        q = s.quests[q.id];
        assert.deepEqual([q.status, q.result, q.tier], ['completed', 'partial', 'the hut reached']);
        assert.equal(coinOf(g), coin + 45);
        assert.deepEqual(s.objects[ref].holder, { loc: at }, 'O8-A: a partial settlement takes no thing; the seal stays where he left it');
        assert.deepEqual(marks(s, q), [Guild.SLIP_PARTIAL('the hut reached'), Guild.SLIP_SETTLED_PARTIAL]);
        assert.equal(Number(/(\d+)\/\d+ Novice contracts/.exec(Guild.promotion(s, content).text)[1]), 0, 'T11: a partial result is no contract for promotion');
        // ---- 6. revision of the settlement (T15): swipe and regenerate of the reply keep it once; editing the message
        // that settled it takes it back, the message sent again settles it once
        const settledOf = (st) => [st.quests[q.id].status, st.quests[q.id].result, st.entities.pc.sheet.gold];
        g.chat.pop();
        assert.deepEqual(settledOf(g.state()), ['completed', 'partial', coin + 45], 'the settlement is the message\'s, not the reply\'s');
        await prepareGenerationAsync(g.chat, content, { type: 'regenerate', settings: { planner: true }, llm: g.llm });
        await g.reply('The clerk counts out the coins for the part, once.', { expected: {}, deltas: [] }); // Arch-P5: the original answer again (the desk mock is gone, GPT-P34-06)
        assert.equal(coinOf(g), coin + 45, 'paid once');
        assert.deepEqual(marks(g.state(), q), [Guild.SLIP_PARTIAL('the hut reached'), Guild.SLIP_SETTLED_PARTIAL], 'the slip marked once');
        g.chat.splice(g.chat.length - 2, 2);
        assert.deepEqual(g.state(), beforeChoice, 'the message taken back: active, unpaid, the latch and the binding as before');
        await choice();
        await g.reply('The clerk counts out the coins for the part.', { expected: {}, deltas: [] }); // Arch-P5: the original answer again (the desk mock is gone, GPT-P34-06)
        assert.equal(coinOf(g), coin + 45);
        assert.equal(g.chat.flatMap((m) => rec(m)?.events || []).filter((e) => e.t === 'proof.checked' && e.d.ok).length, 1, 'settled once');

        // ---- 7. save, load, continue: the saved chat folds to the same state; play goes on from it
        const live = g.state();
        g.chat = JSON.parse(JSON.stringify(g.chat));
        assert.deepEqual(g.state(), live, 'saved and loaded');
        await act(g, '*I walk out to the hut again*', GO(at, 'I walk out to the hut again'));
        await g.reply('He is at the hut again; the seal still lies under the beam.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
        s = g.state();
        assert.ok(!eventsOf(g).some((e) => e.t === 'quest.objective'), 'a settled contract latches nothing more');
        assert.deepEqual([s.anchors[a2.id].bound.self.ref, s.objects[ref].holder], [ref, { loc: at }], 'the thing keeps its identity and its place');
        whole(g, 'r281_d1a_acceptance');

        // ---- 8. the cost (T17): no board call (ADAPTED, Questarchitektur: the engine posts the board); the planner once
        // per message, the extractor once per reply
        assert.deepEqual(Object.keys(g.asked).sort(), ['extract', 'plan']);
        assert.equal(g.asked.plan, g.turns.say, 'no repair, no second planner call');
        assert.equal(g.asked.extract, g.turns.reply, 'no second extractor call');
    });
});
