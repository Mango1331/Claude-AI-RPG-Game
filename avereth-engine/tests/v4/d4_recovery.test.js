// Nutzertest D4 (recovery contracts, variant C with the user's precision; ENT-431): the thing is central, not the place.
// Originals of the Mechanik-Naturtest (10.12.2026, archive testrun_10b/openrouter-20261210-mechanik-naturtest):
//   M4-G-31012 #7/#8   the story's "Hessa's gutting knife" lying at the ford (no anchor field), his take of it: booked as
//                      his own thing, the contract's reserved knife never found ("has not been found" at the turn-in)
//   M3-R-32061-T1 #10  the find at a hut the story set beside the board's place (another place): an ordinary thing with
//                      for_quest, the contract blocked to the end (REACH of the board's hut never met either)
//   M3-R-32061 #18/#25 the story's billhook found by his search, a second one in the client's hands: neither the contract's
// Protection: a mere mention elsewhere, a thing merely like it, a bought one, a shut container, a failed search of his,
// copies, a double turn-in, the engine's own search outside the area, a reach contract (its REACH stays its goal).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import { goalState } from '../../src/v4/objectives.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings, namedPlaces } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const E = await engineAt();
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const site = (name) => ({ key: 'a1', kind: 'site', name, parent: null, desc: null, scope: null });
// the board's recover contract with the REACH of its place and the partial tier "the hut reached" (as the generator writes it)
const SEAL = { family: 'recover', title: 'The Lost Survey Seal', client: 'Alderwatch Survey Office', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: 'Recover the brass survey seal lost in the collapsed tally hut.', desired_end_state: 'The survey seal is back with the Survey Office.',
    anchors: [site('the collapsed tally hut'), { key: 'a2', kind: 'object', name: 'brass survey seal', desc: 'a palm-sized brass seal with the Office crest', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }, { id: 'o2', block: 'REACH', anchor: 'a1' }], partial: { name: 'the hut reached', needs: ['o2'] } };
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone at the hollow way and see whether it still stands.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [site('the boundary stone')], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const board = (variable) => ({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable, fallback_hunt: hunt(4) });
const OBJ = (name, holder, more = {}) => ({ seq: 1, type: 'object.new', name, kind: 'item', effect: null, qty: 1, unit: null, holder, for_quest: null, in: null, equipment: null, teaches: null, ...more });
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);
const seals = (s) => Object.values(s.objects).filter((o) => /seal/i.test(o.name) && !o.id.startsWith('obj.slip.') && !o.holder?.consumed);
const refused = (r) => (r.record.rejected || []).map((x) => `${x.type}:${x.rule}`);
const correctionsOf = (r, g) => [...(r.record.corrections || []), ...(rec(g.chat.at(-1)).corrections || [])];

async function member(variable = SEAL) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    const ask = g.llm;
    g.listings = boardListings(board(variable));
    namedPlaces(g, ['the collapsed tally hut', 'the boundary stone']); // ADAPTED (research 09): the places the fixture names, in the world
    return g;
}
/** He reads the board and takes the contract v2 at the hall; then he goes to the market square (not its place). */
async function takenElsewhere(g) {
    await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
    await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
    const q = Object.values(g.state().quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    await say(g, '*I go to the market*', GO({ new: 'the market square' }, 'I go to the market'));
    await g.reply('He crosses the market square.', { expected: { 1: { arrived: true, at: { new: { name: 'the market square', kind: 'site', parent: 'loc.alderwatch' } }, with: null } }, deltas: [] });
    const s = g.state();
    const place = s.anchors[q.anchors.site].place;
    assert.notEqual(s.scene.at, place, 'he is not at the contract\'s place');
    return { q: s.quests[q.id], a2: q.anchors.thing, ref: s.anchors[q.anchors.thing].reserved, place, at: s.scene.at };
}
/** The whole chat: the Prüfer from the end of the precondition, validateState at every player boundary, the fold. */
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
}
async function turnIn(g, q) {
    await say(g, '*I go back to the Guild hall and turn in the seal contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the seal contract' });
    return g.reply('He hands over the seal.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
}

test('D4 (M4-G-31012 #7/#8): the story\'s seal lying at another place, taken by his take, is the contract\'s thing; READY without the REACH of its place; paid once, no copy', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        const { q, a2, ref, at } = await takenElsewhere(g);
        // the reply shows the seal on a pedlar's tray here (no anchor field, no for_quest: an ordinary thing of the story)
        await say(g, '*I look at the pedlar\'s tray*', { type: 'activity', kind: 'observe', what: 'the pedlar\'s tray', minutes: 1, quote: 'I look at the pedlar\'s tray' });
        await g.reply('Among the pedlar\'s trinkets lies a brass survey seal with the Office crest.', { expected: { 1: { minutes: 1, done: true } }, deltas: [OBJ('brass survey seal', 'here')] });
        let s = g.state();
        const found = seals(s);
        assert.equal(found.length, 1);
        assert.deepEqual(found[0].holder, { loc: at });
        assert.ok(!s.anchors[a2].bound?.self, 'lying there, a thing of the story: not his find yet (a mere sight)');
        // his take: the thing comes into his hands, the contract's thing (its own identity, no copy, the reserved id unused)
        await say(g, '*I pick up the brass survey seal*', { type: 'take', object: found[0].id, quote: 'I pick up the brass survey seal' });
        await g.reply('He pockets the seal.', { expected: { 1: { taken: true } }, deltas: [] });
        s = g.state();
        assert.equal(s.anchors[a2].bound?.self?.ref, found[0].id, `until D4: never bound (the contract's thing "has not been found")`);
        assert.equal(s.anchors[a2].bound.self.how, 'held');
        assert.ok(!s.objects[ref], 'no second identity of it');
        assert.deepEqual(s.objects[found[0].id].holder, { entity: 'pc' });
        const g0 = goalState(s, content, s.quests[q.id]);
        assert.equal(g0.ready, true, `READY without the REACH of the collapsed tally hut (until D4: ${JSON.stringify(Object.values(g0.objectives).map((x) => x.why))})`);
        assert.ok(!g0.objectives.o2.met, 'he never reached the hut');
        assert.ok(marks(s, s.quests[q.id]).includes(Guild.SLIP_READY));
        assert.equal(seals(s).length, 1, 'one seal');
        // the turn-in pays the fixed amount once; the Guild takes the thing; a second turn-in pays nothing
        const coin = s.entities.pc.sheet.gold;
        await turnIn(g, q);
        s = g.state();
        assert.equal(s.quests[q.id].status, 'completed');
        assert.equal(s.quests[q.id].result, 'full');
        assert.equal(s.entities.pc.sheet.gold, coin + s.quests[q.id].settle.full.pay_gold); // ADAPTED: the engine's terms (until then 90)
        assert.deepEqual(s.objects[found[0].id].holder, { consumed: 'guild' });
        await say(g, '*I turn in the seal contract again*', { type: 'quest.turn_in', quest: q.id, quote: 'I turn in the seal contract again' });
        await g.reply('The clerk shakes her head.');
        s = g.state();
        assert.equal(s.entities.pc.sheet.gold, coin + s.quests[q.id].settle.full.pay_gold, 'no double payout');
        whole(g, 'd4_held');
    });
});

test('D4 (M3-R-32061-T1 #10): the reply ties a find at another place to the contract (for_quest): bound where it lies; his take then makes it READY; another report of it is that thing', async () => {
    await withForce(QUIET, async () => {
        const g = await member();
        const { q, a2, ref, at } = await takenElsewhere(g);
        await say(g, '*I search the stall for anything brass*', { type: 'activity', kind: 'observe', what: 'the stall', minutes: 5, quote: 'I search the stall for anything brass' });
        const r = await g.reply('Under a heap of buckles lies the survey seal the Office lost.', { expected: { 1: { minutes: 5, done: true } }, deltas: [OBJ('brass survey seal', 'here', { for_quest: q.id })] });
        let s = g.state();
        assert.equal(s.anchors[a2].bound?.self?.ref, ref, `until D4: an ordinary seal with for_quests, the anchor unbound (${JSON.stringify(seals(s).map((o) => o.id))})`);
        assert.deepEqual(s.objects[ref].holder, { loc: at });
        assert.deepEqual(refused(r), []);
        assert.equal(seals(s).length, 1, 'no ordinary seal beside it');
        // the next reply reports it again for the contract: that thing, never a second one
        await say(g, '*I look at it again*', { type: 'activity', kind: 'observe', what: 'the seal', minutes: 1, quote: 'I look at it again' });
        const twice = await g.reply('The seal gleams.', { expected: { 1: { minutes: 1, done: true } }, deltas: [OBJ('brass survey seal', 'here', { for_quest: q.id })] });
        assert.deepEqual(refused(twice), ['object.new:object_identity']);
        assert.equal(seals(g.state()).length, 1, 'no copy');
        await say(g, '*I pick up the seal*', { type: 'take', object: ref, quote: 'I pick up the seal' });
        await g.reply('He pockets the seal.', { expected: { 1: { taken: true } }, deltas: [] });
        s = g.state();
        assert.deepEqual(s.objects[ref].holder, { entity: 'pc' });
        assert.equal(Guild.contractReady(s, content, s.quests[q.id], { c: true }).ok, true);
        whole(g, 'd4_tagged');
    });
});

test('D4: the extractor\'s anchor field for a find away from the search area binds it (his TAKE of it puts it in his hands); a report of it elsewhere, with someone away or lying away from him binds nothing', async () => {
    await withForce(QUIET, async () => {
        let g = await member();
        let { q, a2, ref } = await takenElsewhere(g);
        await g.reply('A pedlar here holds up a brass survey seal for sale.', { expected: {}, deltas: [] });
        await say(g, '*I take the brass survey seal from the tray*', { type: 'take', object: { new: 'brass survey seal' }, unlisted: { kind: 'object', name: 'brass survey seal', here: true }, quote: 'I take the brass survey seal from the tray' });
        const took = await g.reply('He takes the brass survey seal from the tray.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref })] });
        let s = g.state();
        assert.equal(s.anchors[a2].bound?.self?.ref, ref, `until D4: "not to be found at the market square" (${JSON.stringify(correctionsOf(took, g))})`);
        assert.deepEqual(s.objects[ref].holder, { entity: 'pc' });
        assert.equal(Guild.contractReady(s, content, s.quests[q.id], { c: true }).ok, true);
        whole(g, 'd4_anchor_elsewhere');

        // protection: a mere mention of it elsewhere (lying at the Guild hall, with the miller away): nothing bound or made his
        g = await member();
        ({ q, a2, ref } = await takenElsewhere(g));
        await say(g, '*I ask the pedlar about brass seals*', { type: 'activity', kind: 'talk', what: 'the pedlar', minutes: 5, quote: 'I ask the pedlar about brass seals' });
        const far = await g.reply('The pedlar says the survey seal lies at the Guild hall now.', { expected: { 1: { minutes: 5, done: true } }, deltas: [OBJ('brass survey seal', HALL, { anchor: ref })] });
        s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, 'a report of it elsewhere is no find');
        assert.ok(!seals(s).some((o) => o.holder?.entity === 'pc'));
        assert.ok(correctionsOf(far, g).some((c) => /found where he is, not at /.test(c)));
    });
});

test('D4 protection: a thing merely like it, a bought one, a failed search of his, a shut chest: no find; the engine\'s search finds it only in its area', async () => {
    await withForce(QUIET, async () => {
        // a wax seal in his hands is no brass survey seal
        let g = await member();
        let { q, a2, at } = await takenElsewhere(g);
        await g.reply('A scribe\'s stall here sells wax seals.', { expected: {}, deltas: [] });
        await say(g, '*I pick up a wax seal from the stall*', { type: 'take', object: { new: 'wax seal' }, unlisted: { kind: 'object', name: 'wax seal', here: true }, quote: 'I pick up a wax seal from the stall' });
        await g.reply('He picks up a wax seal.', { expected: { 1: { taken: true } }, deltas: [OBJ('wax seal', 'pc')] });
        let s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, 'another thing by its head word alone is not the contract\'s');
        // a bought brass survey seal (the shop's goods) is no find of the client's seal
        inject(g, [{ t: 'object.created', d: { object: { id: 'obj.k_bought_seal', name: 'brass survey seal', kind: 'item', stack: false, qty: 1, unit: null, holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: s.turn, how: 'bought', from: 'npc.x' } } } }]);
        const { heldEvents } = await import('../../src/v4/recovery.js');
        s = g.state();
        assert.deepEqual(heldEvents(s, [{ t: 'object.created', d: { object: s.objects['obj.k_bought_seal'] } }]), [], 'bought: no binding');

        // a failed search of his this turn: the reply's find of it is refused (neither bound nor a copy)
        g = await member();
        ({ q, a2, at } = await takenElsewhere(g));
        let failed = null;
        for (const w of ['the gutter', 'the cobbles', 'the well', 'the steps', 'the bench', 'the cart', 'the barrels', 'the awning', 'the drain', 'the trough']) {
            await say(g, `*I search ${w} for the seal*`, { type: 'activity', kind: 'search', what: `${w} for the seal`, quote: `I search ${w} for the seal` });
            const st = g.state();
            const miss = (st.searches || []).filter((x) => x.turn === st.turn);
            // ADAPTED N10.1 (ENT-446): the search itself always succeeds; its roll for the contract's thing is what misses
            if (miss.length && !miss.some((x) => x.success && !x.missed)) {
                failed = await g.reply('He finds the seal under the bench.', { expected: { 1: { minutes: 20, done: true } }, deltas: [OBJ('brass survey seal', 'here', { for_quest: q.id })] });
                break;
            }
            await g.reply('He searches.', { expected: { 1: { minutes: 20, done: true } }, deltas: [] });
        }
        assert.ok(failed, 'a failed search came up');
        s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, 'a failed search check is not bypassed');
        assert.equal(seals(s).length, 0, 'no copy either');
        assert.deepEqual(refused(failed), ['object.new:search_failed']);

        // a seal in a chest that is still locked, elsewhere: neither found in his hands nor bound
        g = await member();
        ({ q, a2, at } = await takenElsewhere(g));
        const ref = g.state().anchors[a2].reserved;
        inject(g, [{ t: 'feature.set', d: { feature: { id: 'feat.d4_chest', name: 'locked chest', at, kind: 'obstacle', status: 'active', hidden: false } } }]);
        await say(g, '*I take the brass seal*', { type: 'take', object: { new: 'brass seal' }, quote: 'I take the brass seal' });
        const shut = await g.reply('The seal lies in the locked chest.', { expected: { 1: { taken: true } }, deltas: [OBJ('brass survey seal', 'pc', { anchor: ref, in: 'locked chest' })] });
        s = g.state();
        assert.ok(!s.anchors[a2].bound?.self);
        assert.deepEqual(refused(shut), ['object.new:shut_in']);

        // the engine's own search outside the search area places nothing of the contract (the story's find counts, above)
        const A = await import('../../src/v4/anchors.js');
        assert.match(A.bindAnchorEvents(g.state(), a2, { how: 'search', at }).error, /not to be found at/);
    });
});

test('D4: a reach contract keeps its REACH as its goal; the recover contract\'s partial tier "the hut reached" stays its option', async () => {
    await withForce(QUIET, async () => {
        const g = await member(STONE);
        await say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
        await g.reply('He reads the board.', { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
        const q = Object.values(g.state().quests).find((x) => x.terms_v === 2 && !!x.anchors?.site);
        await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
        await g.reply('The clerk logs it.');
        const s = g.state();
        const st = goalState(s, content, s.quests[q.id]);
        assert.equal(st.ready, false, 'not reached: not ready');
        assert.match(Guild.goalText(s, content, s.quests[q.id], { board: true }), /^ — REACH the boundary stone$/);
        // the recover contract: the REACH alone is its partial tier, never the full goal
        const g2 = await member();
        const { q: q2, place } = await takenElsewhere(g2);
        await say(g2, '*I go to the collapsed tally hut*', GO(place, 'I go to the hut'));
        await g2.reply('He reaches the hut.', { expected: { 1: { arrived: true, at: place, with: null } }, deltas: [] });
        const s2 = g2.state();
        const st2 = goalState(s2, content, s2.quests[q2.id]);
        assert.deepEqual([st2.ready, st2.partial], [false, true]);
        assert.ok(outcomeOf(g2));
    });
});
