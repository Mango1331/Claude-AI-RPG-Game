// .281 Gegenreview 2, Gruppe 2 – Anker und Vertragsobjekt (Befunde 2/18, 4, 5, 7; Fachplan D §3.3, §6.2, §6.3, §8.4 N12,
// §9, §15; GPT-D-02; Fachplan G §2, §12; ENT-174, ENT-351). Played through the product's host path where it matters
// (tests/v4/patch8_lib.js: scripted planner, extractor and Board generator answers), no provider, no network.
//  1. (Nr. 2/18) A thing to recover that is gear and that he wears (equip: held as consumed 'equipped') is his: worn is
//     having it, never "gone for good"; the contract stays active and READY, the turn-in takes it off by the one return
//     path and the Guild takes it; the Prüfer refuses an impossibility whose cause is his wearing it.
//  2. (Nr. 4) The binding check knows where the thing is: in his hands, with a person here, or lying in its search area
//     where he is; a report of it at a place elsewhere or with someone away binds nothing (an ordinary thing of the
//     story, a correction); the Prüfer refuses a binding away from the area.
//  3. (Nr. 5) A new notice of the same thing refers to its anchor; once the Guild took the thing at a turn-in, or the
//     thing is gone for good, the notice is no valid offer: its slot takes the fallback hunt (no contract that cannot be
//     met); a thing sold or lying somewhere still can be recovered (GPT-D-02).
//  4. (Nr. 7) A listing he takes at the desk without a reading that showed it (the reply that was to read the board never
//     reached the hall) is the one the clerk hands him in writing: read with the acceptance, in event order before it is
//     his, its places known by that notice (ENT-351: no knowledge before, no loss of the board or of what he takes); on
//     arriving at the hall (a conditional acceptance) the same, after the arrival.
// Red on fdb3ae4c (with Gruppe 1 in the tree): 1 (quest.impossible/failed after he put it on), 2 (bound at the smithy),
// 3 (a second contract on the thing the Guild took), 4 (the place stays unknown although the contract is his).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, offeringRecover } from '../helpers.js';
import { campaign, say, hero, inject, outcomeOf, GO, lastUser } from './patch8_lib.js';
import { foldChat, messageEvents, rec } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { today } from '../../src/v4/domain.js';
import * as Guild from '../../src/v4/guild.js';
import * as Validate from '../../src/validate.js';
import { engineAt } from '../../tools/replay/replay.mjs';
import * as Pruefer from '../../tools/replay/mechanical_invariants.mjs';
import { boardListings } from './quest_fixture.js';

// N9-04: recover is paused on new boards; this file tests its mechanics (tests/helpers.js offeringRecover)
const content = offeringRecover(await loadProductContent());
const E = await engineAt();
const T = await import('../../src/v4/contract_terms.js');
const A = await import('../../src/v4/anchors.js');
const OB = await import('../../src/v4/objectives.js');
const HALL = 'loc.alderwatch.guild_hall';
const QUIET = { open: false };
async function withForce(force, fn) { const was = content.rules.pulse.force; content.rules.pulse.force = force; try { return await fn(); } finally { content.rules.pulse.force = was; } }
const hunt = (i) => ({ title: `Cull the wolf at Farm ${i}`, client: `Farmer ${i}`, rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 30, task: `Cull one wolf at Farm ${i}.`, desired_end_state: `The wolf at Farm ${i} is defeated.`, objectives: [{ verb: 'DEFEAT', what: 'wolf', qty: 1, unit: null, where: `Farm ${i}` }], proof: [], habitat: { species: 'wolf', anchor: 'wolf', min_level: 1, max_level: 1 } });
const CLEAR = { title: 'Skeletons in the Upper Galleries', client: 'Temple Wardens of Alderwatch', rank: 'Novice', level: 1, qtype: 'minor', payout_gold: 60, task: 'Clear level 1 of the Old Crown Catacombs.', desired_end_state: 'Level 1 of the Old Crown Catacombs is clear.', objectives: [{ verb: 'DEFEAT', what: 'restless skeletons', qty: null, unit: null, where: 'Old Crown Catacombs, level 1' }], proof: [] };
const recover = (title, thing, where) => ({ family: 'recover', title, client: 'The Miller of Alderwatch', rank: 'Novice', level: 3, qtype: 'standard', payout_gold: 90,
    task: `Recover ${thing} from ${where}.`, desired_end_state: `${thing} is back with its owner.`,
    anchors: [{ key: 'a1', kind: 'site', name: where, parent: null, desc: null, scope: null }, { key: 'a2', kind: 'object', name: thing, desc: 'an heirloom of the family', parent: null, scope: ['a1'] }],
    objectives: [{ id: 'o1', block: 'RECOVER', anchor: 'a2' }], partial: null });
const SWORD = recover('The Miller\'s Sword', 'the miller\'s heirloom sword', 'the old mill ruin');
const SEAL = recover('The Lost Survey Seal', 'brass survey seal', 'the collapsed tally hut');
const STONE = { family: 'reach', title: 'The Boundary Stone', client: 'Alderwatch Survey Office', rank: 'Novice', level: 2, qtype: 'minor', payout_gold: 40,
    task: 'Go to the boundary stone.', desired_end_state: 'Someone of the Guild has been at the boundary stone.',
    anchors: [{ key: 'a1', kind: 'site', name: 'the boundary stone', parent: null, desc: null, scope: null }], objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1' }], partial: null };
const board = (variable) => ({ listings: [hunt(1), hunt(2), hunt(3), CLEAR], variable, fallback_hunt: hunt(4) });
const OBJ = { kind: 'item', effect: null, qty: 1, unit: null, for_quest: null, in: null, equipment: null, teaches: null };
const slipOf = (s, q) => s.objects[`obj.slip.${q.id.replace(/^quest\./, '')}`];
const marks = (s, q) => (slipOf(s, q)?.marks || []).map((m) => m.text);
const eventsOf = (g) => rec(g.chat.at(-1))?.events || [];
const correctionsOf = (r, g) => [...(r?.record?.corrections || []), ...(rec(g.chat.at(-1))?.corrections || [])];

/** A registered, strong Alaric whose Board generator answers g.boardAnswer (precondition ends at g.from). */
async function member(answer) {
    const g = await campaign(content);
    inject(g, [{ t: 'guild.registered', d: { rank: 'Novice', branch: 'loc.alderwatch', power_rank: 'F' } }]);
    hero(g);
    g.from = g.chat.length - 1;
    g.boardAnswer = answer;
    const ask = g.llm;
    Object.defineProperty(g, 'listings', { get: () => boardListings(g.boardAnswer), configurable: true });
    return g;
}
const readBoard = (g) => say(g, '*I go to the Guild hall and read the board*', GO(HALL, 'I go to the Guild hall'), { type: 'board.read', rank: null, quote: 'read the board' });
const atHall = (g, prose = 'He reads the board.') => g.reply(prose, { expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [] });
const v2Of = (g, title) => Object.values(g.state().quests).find((q) => q.terms_v === 2 && (!title || q.title === title));
/** He reads the board, takes the recover contract and walks to its place; returns the contract, its place and the reserved id. */
async function takenAndThere(g, title) {
    await readBoard(g);
    await atHall(g);
    const q = v2Of(g, title);
    await say(g, '*I take that contract*', { type: 'quest.accept', quest: q.id, quote: 'I take that contract' });
    await g.reply('The clerk logs it.');
    const at = g.state().anchors[q.anchors.site].place;
    await say(g, '*I go there*', GO(at, 'I go there'));
    await g.reply('He reaches it.', { expected: { 1: { arrived: true, at, with: null } }, deltas: [] });
    return { q: g.state().quests[q.id], at, ref: g.state().anchors[q.anchors.thing].reserved };
}
/** He finds the thing where he stands (the extractor's typed field) and picks it up. */
async function foundAndTaken(g, name, ref) {
    await say(g, '*I search the ruin*');
    await g.reply(`Under a fallen beam lies ${name}.`, { expected: {}, deltas: [{ seq: 1, type: 'object.new', name, ...OBJ, holder: 'here', anchor: ref }] });
    await say(g, '*I pick it up*', { type: 'take', object: ref, quote: 'I pick it up' });
    await g.reply('He picks it up.', { expected: { 1: { taken: true } }, deltas: [] });
    assert.deepEqual(g.state().objects[ref].holder, { entity: 'pc' });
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

// ------------------------------------------------------------------------------------------------ 1. Nr. 2/18
test('Nr. 2/18 (§3.3, N12, GPT-D-02): the thing to recover he wears is his: the contract stays active and READY; the turn-in takes it off and the Guild takes it; the Prüfer refuses a worn thing as a cause of impossibility', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SWORD));
        const { q, ref } = await takenAndThere(g, SWORD.title);
        await foundAndTaken(g, 'the miller\'s heirloom sword', ref);
        // he puts it on: the equip handler holds it as consumed 'equipped'
        await say(g, '*I strap the heirloom sword on*', { type: 'equip', object: ref, slot: null, quote: 'I strap the heirloom sword on' });
        assert.match(outcomeOf(g).actions[0], /^1\. EQUIPS — the miller's heirloom sword \(weapon/);
        await g.reply('He straps the sword on.');
        let s = g.state();
        assert.deepEqual(s.objects[ref].holder, { consumed: 'equipped' });
        assert.ok(!eventsOf(g).some((e) => e.t === 'quest.impossible' || (e.t === 'quest.status' && e.d.id === q.id)),
            `until Gruppe 2: ${eventsOf(g).filter((e) => e.t.startsWith('quest.')).map((e) => `${e.t} ${e.d.why || e.d.to || ''}`).join(' | ')}`);
        assert.equal(s.quests[q.id].status, 'active');
        const st = OB.goalState(s, content, s.quests[q.id]);
        assert.deepEqual([st.ready, st.impossible, st.objectives.o1.met], [true, false, true], 'worn is having it');
        assert.ok(Guild.contractReady(s, content, s.quests[q.id], { c: true }).ok);
        assert.ok(marks(s, s.quests[q.id]).includes(Guild.SLIP_READY));
        assert.match(Guild.contractShortLine(s, content, s.quests[q.id]), /RECOVER the miller's heirloom sword \(found, he wears it\).*\| READY for turn-in$/);
        // the Prüfer: his wearing it is no cause of an impossibility (until Gruppe 2 it took any consumed but 'guild')
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(s), [{ t: 'quest.impossible', d: { id: q.id, objective: 'o1', cause: { t: 'object.consumed', id: ref, by: 'equipped' }, why: 'worn', turn: s.turn } }], 'worn'),
            /impossibility without its cause in the world/);
        // back at the hall: the turn-in takes it off by the one return path, then the Guild takes it; paid as fixed
        const coin = s.entities.pc.sheet.gold;
        await say(g, '*I go back to the Guild hall and turn in the sword contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the sword contract' });
        await atHall(g, 'He unbuckles the sword and hands it over.');
        s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.quests[q.id].result], ['completed', 'full']);
        assert.equal(s.entities.pc.sheet.gold, coin + s.quests[q.id].settle.full.pay_gold); // ADAPTED: the engine's terms (until then 90)
        assert.deepEqual(s.objects[ref].holder, { consumed: 'guild' });
        assert.ok(!Object.values(s.entities.pc.sheet.equipment || {}).some((p) => p?.object === ref), 'nothing of it stays worn');
        // Arch-P3/4 (§13.4.2): the turn-in of his GO to the hall is coupled travel: booked at the command, so its events are
        // the command's (then the reply's), no longer the reply's alone; order, amount and once-only unchanged
        const ev = [...lastUser(g).events, ...eventsOf(g)];
        assert.equal(ev.filter((e) => e.t === 'object.consumed' && e.d.id === ref && e.d.by === 'guild').length, 1);
        const off = ev.findIndex((e) => e.t === 'item.equipped' && e.d.item === null), back = ev.findIndex((e) => e.t === 'object.moved' && e.d.id === ref && e.d.to?.entity === 'pc'),
            taken = ev.findIndex((e) => e.t === 'object.consumed' && e.d.id === ref && e.d.by === 'guild');
        assert.ok(off >= 0 && back > off && taken > back, 'taken off, back in his hands, then the Guild takes it');
        whole(g, 'r281_gr2_worn');
    });
});

// ------------------------------------------------------------------------------------------------ 2. Nr. 4
test('Nr. 4 (§6.3, GPT-FG-01, O2-B): the thing is bound only where he finds it: with him, with a person here, or lying in its search area where he is; a report of it elsewhere binds nothing; the Prüfer refuses a binding away from the area', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SWORD));
        const { q, at, ref } = await takenAndThere(g, SWORD.title);
        const a2 = q.anchors.thing;
        // the story says it lies at the Guild hall in town: no find of his (until Gruppe 2: bound there)
        await say(g, '*I ask around about the sword*');
        const far = await g.reply('A carter says the sword was taken to the Guild hall in town.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'the miller\'s heirloom sword', ...OBJ, holder: HALL, anchor: ref }] });
        let s = g.state();
        assert.ok(!s.anchors[a2].bound?.self, `until Gruppe 2: bound at ${JSON.stringify(s.objects[ref]?.holder)}`);
        assert.ok(!s.objects[ref], 'the reserved identity stays unused');
        // Nutzertest D4 (ENT-431): found where he is, anywhere (until D4: "where he searches for it", in its search area)
        assert.ok(correctionsOf(far, g).some((c) => /is not the miller's heirloom sword of the contract \(the miller's heirloom sword is found where he is, not at /.test(c)));
        // the shared check on its own: a place outside, a person away; with him, a person here, its place or one within it
        const probe = (holder) => A.bindAnchorEvents(structuredClone(s), a2, { how: 'object.new', holder, contract: s.quests[q.id] });
        assert.match(probe({ loc: HALL }).error, /is found where he is, not at /);
        assert.ok(!s.scene.present.includes('npc.miller'));
        assert.match(probe({ entity: 'npc.miller' }).error, /is found only with him or with someone here with him/, 'a person away');
        for (const ok of [{ entity: 'pc' }, { loc: at }, null]) assert.equal(probe(ok).error, undefined, JSON.stringify(ok));
        const here = structuredClone(s);
        here.scene.present.push('npc.miller');
        assert.equal(A.bindAnchorEvents(here, a2, { how: 'object.new', holder: { entity: 'npc.miller' }, contract: s.quests[q.id] }).error, undefined, 'a person here with him');
        // where he stands: bound, lying where he found it
        await say(g, '*I search the ruin*');
        await g.reply('Under a fallen beam lies an old sword.', { expected: {}, deltas: [{ seq: 1, type: 'object.new', name: 'the miller\'s heirloom sword', ...OBJ, holder: 'here', anchor: ref }] });
        s = g.state();
        assert.equal(s.anchors[a2].bound.self.ref, ref);
        assert.deepEqual(s.objects[ref].holder, { loc: at });
        whole(g, 'r281_gr2_holder');
        // the Prüfer: a binding of a thing made at a place outside its area is refused
        const before = foldChat(g.chat.slice(0, g.chat.length - 1)).state;
        const made = { ...structuredClone(s.objects[ref]), holder: { loc: HALL } };
        assert.throws(() => Pruefer.checkRecord(E, structuredClone(before), [{ t: 'object.created', d: { object: made } }, { t: 'anchor.bound', d: { id: a2, key: 'self', ref, at, turn: before.turn, seq: 0, how: 'object.new' } }], 'away'),
            /anchor bound to a thing away from its search area or with someone not there/);
    });
});

// ------------------------------------------------------------------------------------------------ 3. Nr. 5
test('Nr. 5 (§8.4, §5.3; ENT-174, ENT-117): a new notice of a thing the Guild already took, or of one gone for good, is no valid offer: its slot takes the fallback hunt; a thing sold or lying somewhere can still be recovered', async () => {
    await withForce(QUIET, async () => {
        const g = await member(board(SEAL));
        const { q, ref } = await takenAndThere(g, SEAL.title);
        await foundAndTaken(g, 'brass survey seal', ref);
        await say(g, '*I go back to the Guild hall and turn in the seal contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.turn_in', quest: q.id, quote: 'turn in the seal contract' });
        await atHall(g, 'He hands over the seal.');
        let s = g.state();
        assert.deepEqual([s.quests[q.id].status, s.objects[ref].holder], ['completed', { consumed: 'guild' }]);
        // the next day the generator posts the same matter again: no second contract on the thing the Guild has
        inject(g, [{ t: 'time.advanced', d: { minutes: 1440, why: 'test' } }]);
        await say(g, '*I read the board*', { type: 'board.read', rank: null, quote: 'I read the board' });
        await g.reply('He reads the board.');
        s = g.state();
        const posted = Object.values(s.quests).filter((x) => x.status === 'listed' && x.source?.listed?.day === today(s));
        assert.ok(!posted.some((x) => x.terms_v === 2 && !!x.anchors?.site), `until Gruppe 2: ${posted.filter((x) => x.terms_v === 2 && !!x.anchors?.site).map((x) => `${x.id} → ${x.anchors.thing}`).join(', ')}`);
        whole(g, 'r281_gr2_repost');
        // ADAPTED (Questarchitektur): no variable slot and no fallback hunt any more (the board's other notices hang); the
        // check itself (src/v4/quests/core.js offerWhy through contract_terms.js recoverableWhy): with the Guild, gone for
        // good: refused; with another or lying somewhere: the same thing again
        const why = (holder) => { const x = structuredClone(s); x.objects[ref].holder = holder; return T.recoverableWhy(x, x.anchors[q.anchors.thing]); };
        assert.match(why({ consumed: 'guild' }), /brass survey seal was handed to the Guild already: it cannot be recovered again/);
        assert.match(why({ consumed: 'fire' }), /brass survey seal is gone for good: it cannot be recovered again/);
        const npc = Object.keys(s.entities).find((id) => id !== 'pc');
        assert.equal(why({ entity: npc }), null, 'sold or given away: he may get it back (GPT-D-02)');
        assert.equal(why({ loc: s.anchors[q.anchors.site].place }), null);
    });
});

// ------------------------------------------------------------------------------------------------ 4. Nr. 7
test('Nr. 7 (ENT-351, §4, §6.2): a listing he takes without having read it is read with the acceptance, in event order before it is his; its places are known by that written notice; on arriving at the hall after the arrival', async () => {
    await withForce(QUIET, async () => {
        // ADAPTED (Questarchitektur): two hunts of one population share their counted targets (src/v4/guild.js
        // activeConflict refuses the second while the first is his), so the third notice hunts another population
        const slime = { ...hunt(2), title: 'Cull the slime at Farm 2', task: 'Cull one river slime at Farm 2.', desired_end_state: 'The slime at Farm 2 is defeated.',
            objectives: [{ verb: 'DEFEAT', what: 'river slime', qty: 1, unit: null, where: 'Farm 2' }], habitat: { species: 'river slime', anchor: 'slime', min_level: 1, max_level: 1 } };
        const g = await member({ ...board(STONE), listings: [hunt(1), slime, hunt(3), CLEAR] });
        // Arch-P3/4 (§13.4.2): "the reading never reaches the hall" (GO + board.read, the reply stops short) is gone: a coupled
        // read is booked with the arrival at the command. The unread board is the one hanging in the hall he walks into
        // without reading it: nothing of it is his knowledge
        await say(g, '*I go to the Guild hall*', GO(HALL, 'I go to the Guild hall'));
        await atHall(g, 'He walks into the hall.');
        let s = g.state();
        const farm1 = Object.values(s.quests).find((x) => x.title === 'Cull the wolf at Farm 1');
        const stone = v2Of(g, STONE.title);
        const farm2 = Object.values(s.quests).find((x) => x.title === 'Cull the slime at Farm 2');
        const site = s.anchors[stone.anchors.site].place;
        // ADAPTED (Questarchitektur): an engine hunt lies in the countryside of the hall's town (a content place he knows,
        // no place the notice creates); the knowledge by the written notice is checked at the place the notice reports
        // (the boundary stone); the hunts keep the order reading → acceptance
        for (const x of [farm1, stone, farm2]) assert.equal(!!x.shown, false);
        assert.equal(s.places[site].known, 'unknown');
        assert.notEqual(s.places[farm1.hunt.at].known, 'unknown');
        // at the hall he names two of them at the desk without reading the board
        for (const [x, at] of [[farm1, null], [stone, site]]) {
            const at0 = g.chat.length;
            await say(g, '*I take that contract*', { type: 'quest.accept', quest: x.id, quote: 'I take that contract' });
            assert.match(outcomeOf(g).actions[0], /^1\. ACCEPTS — /);
            const ev = eventsOf(g);
            const shown = ev.findIndex((e) => e.t === 'board.shown' && e.d.listings.includes(x.id)), known = ev.findIndex((e) => e.t === 'place.updated' && e.d.id === at && e.d.set?.known === 'reported'),
                active = ev.findIndex((e) => e.t === 'quest.status' && e.d.id === x.id && e.d.to === 'active');
            if (at) assert.ok(shown >= 0 && known > shown && active > known, `until Gruppe 2: ${ev.map((e) => e.t).join(', ')}`);
            else assert.ok(shown >= 0 && active > shown, ev.map((e) => e.t).join(', '));
            await g.reply('The clerk logs it and hands him the slip.');
            s = g.state();
            assert.deepEqual([s.quests[x.id].status, !!s.quests[x.id].shown], ['active', true]);
            if (at) {
                assert.equal(s.places[at].known, 'reported');
                assert.match(s.places[at].reports.at(-1).where, new RegExp(`^the Guild's notice: ${x.title}`));
            }
            // revision: without that message nothing of it is known
            const before = foldChat(g.chat.slice(0, at0)).state;
            assert.deepEqual([before.quests[x.id].status, !!before.quests[x.id].shown], ['listed', false]);
            if (at) assert.equal(before.places[at].known, 'unknown');
        }
        // a listing he took is read; a listing he did not take stays unread
        assert.equal(!!s.quests[farm2.id].shown, false);
        // conditional: away from the hall, "I go to the hall and take Farm 2" (by its title: no catalog lists an unread
        // notice by id away from its board): read on arrival, after the arrival
        await say(g, '*I step out into the street*', GO({ new: 'the market square' }, 'I step out'));
        await g.reply('He steps out onto the market square.', { expected: { 1: { arrived: true, at: { new: { name: 'the market square', kind: 'site', parent: 'loc.alderwatch' } }, with: null } }, deltas: [] });
        // Arch-P3/4 (§13.4.2): "ACCEPTS, when he reaches the Guild hall", read and accepted in the reply after its arrival →
        // coupled travel: arrival, reading and acceptance booked at the command in this order; the reply books none again
        await say(g, '*I go back to the Guild hall and take the Farm 2 contract*', GO(HALL, 'I go back to the Guild hall'), { type: 'quest.accept', quest: { new: farm2.title }, quote: 'take the Farm 2 contract' });
        assert.match(outcomeOf(g).actions[1], /^2\. ACCEPTS — /);
        const r = await atHall(g, 'He is back at the desk and takes it.');
        assert.ok(!r.record.events.some((e) => ['board.shown', 'quest.status', 'scene.moved'].includes(e.t)), 'nothing booked twice');
        const ev = lastUser(g).events;
        const moved = ev.findIndex((e) => e.t === 'scene.moved' && e.d.at === HALL), shown = ev.findIndex((e) => e.t === 'board.shown' && e.d.listings.includes(farm2.id)),
            active = ev.findIndex((e) => e.t === 'quest.status' && e.d.id === farm2.id && e.d.to === 'active');
        assert.ok(moved >= 0 && shown > moved && active > shown, ev.map((e) => e.t).join(', '));
        s = g.state();
        assert.deepEqual([s.quests[farm2.id].status, !!s.quests[farm2.id].shown], ['active', true]);
        whole(g, 'r281_gr2_unread');
    });
});
